# Saif Alam — Portfolio

Executive-grade, editorial portfolio for **Saif Alam** (Data Science & Applied Machine Learning).

Built with **Next.js 16 (App Router)**, **Tailwind CSS v4**, **`motion/react`**, and **`lucide-react`**, powered by **PostgreSQL** and styled with the clean engineering aesthetics of Stripe, Linear, and Vercel.

---

## Tech Stack & Architecture

- **Framework**: Next.js 16.4.6 (App Router with Cache Components & Partial Prerendering)
- **Styling**: Tailwind CSS v4 & PostCSS
- **Typography**: `Bricolage_Grotesque` (Display), `Inter` (Sans), `JetBrains_Mono` (Monospace)
- **Animation**: `motion/react` (snappy spring physics & scroll-triggered reveals)
- **Database**: PostgreSQL (connection pooling via `pg` + resilient zero-downtime offline fallback)
- **Icons**: `lucide-react` & custom SVG brand icons

---

## Core Features

- **Strict Editorial Light Mode**: `#FAFAFA` canvas and `#09090B` typography with subtle architectural dot-grid textures.
- **Interactive Live ML Pipeline**: Animated 3-stage visual pipeline (`Data Ingestion` $\rightarrow$ `Feature Engineering & Scikit-learn` $\rightarrow$ `Production Deploy · AWS / Streamlit`).
- **Dynamic Case Studies**: Deep-dive `/projects/[slug]` route with metric callouts, formatted problem/architecture writeups, and external GitHub/Live demo links.
- **Interviewer & Peer Feedback Thread (Live)**:
  - Frictionless, zero-auth public review section at the bottom of each project page.
  - Honeypot anti-spam protection (catches automated bots silently).
  - Webhook alert dispatcher notifying you immediately via Discord, Slack, or Telegram when an interviewer leaves feedback.
  - Optimistic UI updates ensuring submitted comments appear instantly.
- **Upcoming Projects & Architecture Roadmaps**:
  - Filterable tabs on the homepage (`All Projects`, `Completed Systems`, `Upcoming & Active Development`).
  - Clear roadmap badges (`In Active Development`, `Roadmap RFC`) and target release milestones.
- **Experience Timeline**: Production track record at Zalima Development Pvt. Ltd. (Data preprocessing, Scikit-learn pipelines, cross-functional ML delivery).

---

## Database Setup & Migrations

If using Supabase or any standard PostgreSQL instance, run the migration script located in [`database/schema.sql`](file:///Users/saif/portfolio/database/schema.sql) in your SQL editor:

```sql
-- Creates project_feedback table with indexes & RLS policies
\i database/schema.sql
```

---

## Environment Variables

Create a `.env.local` file:

```env
# PostgreSQL connection string (Supabase pooler or direct)
DATABASE_URL="postgresql://user:password@host:5432/dbname"

# Optional: Instant notification webhook (Discord, Slack, or Telegram)
FEEDBACK_WEBHOOK_URL="https://discord.com/api/webhooks/your-webhook-id/token"
```

---

## Running Locally

1. **Install dependencies**:
   ```bash
   npm install
   ```

2. **Run development server**:
   ```bash
   npm run dev
   ```

3. **Build for production**:
   ```bash
   npm run build
   ```
