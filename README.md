# Team Task Tracker (Mini Project 1)

A modern, full-stack task management application built with **Astro**, **Cloudflare Workers (SSR)**, and **Cloudflare KV storage**.

## Core Features

### For Users
- **Create Tasks:** Title, description (min 10 chars), priority (low, medium, high), and due date (validation for past dates).
- **Task List:** View all tasks with real-time filtering (status, priority) and sorting (latest, due date).
- **Task Details:** View and update task information.
- **Status Management:** Mark tasks as Pending, In-Progress, or Completed.

### For Admin
- **Dashboard Statistics:** View total tasks, completion rates, and pending counts.
- **Task Management:** Centralized table to view and delete any task in the system.

## Technology Stack
- **Frontend:** Astro 5.0 (Server-Side Rendering)
- **Backend:** Cloudflare Workers (Platform Proxy)
- **Database:** Cloudflare KV (Key-Value Storage)
- **Styling:** Vanilla CSS with Glassmorphism and rich aesthetics.

## Project Structure
- `src/pages/` - Astro pages and API routes (SSR).
- `src/layouts/` - Shared UI layout.
- `src/styles/` - Global CSS theme.
- `src/types/` - TypeScript interfaces.
- `wrangler.toml` - Cloudflare configuration.

## Getting Started

1. **Install Dependencies:**
   ```bash
   npm install
   ```

2. **Run Locally:**
   ```bash
   npm run dev
   ```
   *Note: This uses the Cloudflare platform proxy to simulate KV storage locally.*

3. **Deploy to Cloudflare:**
   ```bash
   npm run build
   npx wrangler pages deploy ./dist
   ```

## Development Requirements
- Node.js (Latest LTS)
- Cloudflare Account (for deployment)
