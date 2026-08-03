// Server-only Supabase clients.
// Never import this module from a client component or expose the service-role key.

import { createClient, type SupabaseClient } from "@supabase/supabase-js";

function requiredEnv(name: string): string {
  const value = process.env[name];
  if (!value) {
    throw new Error(`${name} is required to use Supabase on the server`);
  }
  return value;
}

let serverClient: SupabaseClient | undefined;
let serviceClient: SupabaseClient | undefined;

/**
 * Supabase client using the publishable/anon key. Use this for server-side
 * operations that should respect Supabase Row Level Security.
 */
export function getSupabaseServerClient(): SupabaseClient {
  if (!serverClient) {
    serverClient = createClient(
      requiredEnv("SUPABASE_URL"),
      requiredEnv("SUPABASE_ANON_KEY"),
      {
        auth: {
          persistSession: false,
          autoRefreshToken: false,
          detectSessionInUrl: false,
        },
      }
    );
  }
  return serverClient;
}

/**
 * Privileged Supabase client for trusted server-only jobs.
 * Keep this in server modules and never return this client or its credentials
 * to browser code. Callers remain responsible for authorization and input
 * validation because the service-role key bypasses Row Level Security.
 */
export function getSupabaseServiceClient(): SupabaseClient {
  if (!serviceClient) {
    serviceClient = createClient(
      requiredEnv("SUPABASE_URL"),
      requiredEnv("SUPABASE_SERVICE_ROLE_KEY"),
      {
        auth: {
          persistSession: false,
          autoRefreshToken: false,
          detectSessionInUrl: false,
        },
      }
    );
  }
  return serviceClient;
}
