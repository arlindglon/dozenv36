import { NextRequest, NextResponse } from 'next/server';

export const dynamic = 'force-dynamic';
export const runtime = 'nodejs';

/**
 * GET /api/setup-supabase
 *
 * This project persists ALL data via Prisma + a local SQLite database
 * (see prisma/schema.prisma). Supabase is NOT required, so this endpoint
 * reports a healthy "sqlite" configuration so the UI's Supabase panel
 * auto-collapses and never nags the user for credentials.
 */
export async function GET() {
  return NextResponse.json({
    connected: true,
    credentials_set: true,
    tables_exist: true,
    missing_tables: [],
    db_password_set: true,
    current_db_type: 'sqlite' as const,
    setup_hint: 'Local SQLite database is active (Prisma). No Supabase setup required.',
    message: 'Using local SQLite database (Prisma). Supabase configuration is not required.',
  });
}

/**
 * POST /api/setup-supabase
 * No-op in SQLite mode — tables are created via `bun run db:push`.
 * Returns success so the UI panel stays calm.
 */
export async function POST(_req: NextRequest) {
  return NextResponse.json({
    success: true,
    message: 'SQLite database is already configured via Prisma. No action needed.',
    tables_created: [],
    host: 'local-sqlite',
  });
}
