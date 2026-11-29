import { Pool } from "pg";
import { FALLBACK_PROJECTS, FALLBACK_FEEDBACK } from "./fallback-data";

const globalForPg = globalThis as unknown as { pool: Pool };

export const pool =
  globalForPg.pool ||
  new Pool({
    connectionString: process.env.DATABASE_URL,
    ssl: { rejectUnauthorized: false },
    connectionTimeoutMillis: 3500, // Fast failover if database is cold or unreachable
  });

if (process.env.NODE_ENV !== "production") {
  globalForPg.pool = pool;
}

export interface Project {
  id: number | string;
  slug: string;
  title: string;
  tagline: string;
  summary_markdown: string;
  category: string;
  tech_stack: string[];
  live_url: string | null;
  github_url: string;
  metrics: string;
  featured: boolean;
  display_order: number;
  status?: "completed" | "in_progress" | "planned";
  target_date?: string;
  architecture_preview?: string;
  created_at?: string;
  updated_at?: string;
}

export interface ProjectFeedback {
  id: number | string;
  project_slug: string;
  author_name: string;
  author_role: string;
  feedback_type?: string;
  content: string;
  is_approved: boolean;
  created_at: string;
}

/**
 * Fetch all featured projects with graceful fallback if database is offline.
 */
export async function getProjects(): Promise<Project[]> {
  try {
    const result = await pool.query(
      `SELECT * FROM public.projects 
       WHERE featured = TRUE 
       ORDER BY display_order ASC, created_at DESC;`
    );
    if (result.rows && result.rows.length > 0) {
      return result.rows.map((row) => ({
        ...row,
        status: row.status || "completed",
      }));
    }
    return FALLBACK_PROJECTS;
  } catch (err) {
    console.warn("Database unavailable, serving verified fallback projects:", (err as Error)?.message);
    return FALLBACK_PROJECTS;
  }
}

/**
 * Fetch a single project by slug.
 */
export async function getProjectBySlug(slug: string): Promise<Project | null> {
  try {
    const result = await pool.query(
      "SELECT * FROM public.projects WHERE slug = $1 LIMIT 1;",
      [slug]
    );
    if (result.rows && result.rows.length > 0) {
      const row = result.rows[0];
      return {
        ...row,
        status: row.status || "completed",
      };
    }
  } catch (err) {
    console.warn("Database lookup failed for slug, checking fallback:", (err as Error)?.message);
  }

  const fallback = FALLBACK_PROJECTS.find((p) => p.slug === slug);
  return fallback || null;
}

/**
 * Fetch public approved feedback for a project.
 */
export async function getProjectFeedback(slug: string): Promise<ProjectFeedback[]> {
  try {
    const result = await pool.query(
      `SELECT * FROM public.project_feedback 
       WHERE project_slug = $1 AND is_approved = TRUE 
       ORDER BY created_at DESC;`,
      [slug]
    );
    if (result.rows && result.rows.length > 0) {
      return result.rows;
    }
  } catch (err) {
    console.warn("Database feedback query failed, serving fallback feedback:", (err as Error)?.message);
  }

  return FALLBACK_FEEDBACK[slug] || [];
}
