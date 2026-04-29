/**
 * Invoke a Supabase Edge Function.
 * In development, uses the Vite proxy (/functions/v1) so the request is same-origin and CORS is avoided.
 * In production, uses the Supabase client as usual.
 */
import { supabase } from "@/integrations/supabase/client";

const SUPABASE_URL = import.meta.env.VITE_SUPABASE_URL;
const SUPABASE_ANON_KEY = import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY;

export async function invokeEdgeFunction<T = unknown>(
  name: string,
  body: Record<string, unknown>
): Promise<{ data: T | null; error: Error | null }> {
  if (import.meta.env.DEV) {
    // Same-origin request via Vite proxy → no CORS preflight
    const url = `${window.location.origin}/functions/v1/${name}`;
    try {
      const res = await fetch(url, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${SUPABASE_ANON_KEY}`,
        },
        body: JSON.stringify(body),
      });
      const data = await res.json().catch(() => null);
      if (!res.ok) {
        const details = (data as { details?: string })?.details;
        const err = (data as { error?: string })?.error ?? res.statusText;
        if (res.status === 404) {
          return {
            data: null,
            error: new Error(
              `Form service not deployed (404). Deploy the "${name}" Edge Function to your Supabase project. See supabase/functions/README.md or Supabase Dashboard → Edge Functions.`
            ),
          };
        }
        return { data: null, error: new Error(details || err) };
      }
      return { data: data as T, error: null };
    } catch (e) {
      return { data: null, error: e instanceof Error ? e : new Error(String(e)) };
    }
  }

  const { data, error } = await supabase.functions.invoke(name, { body });
  return {
    data,
    error: error ? new Error(error.message ?? "Edge function failed") : null,
  };
}
