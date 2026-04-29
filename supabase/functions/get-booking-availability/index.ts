// @ts-nocheck — Supabase Edge Functions run in Deno; URL imports and Deno globals are valid at runtime.
/// <reference path="../deno.d.ts" />
import { serve } from "https://deno.land/std@0.190.0/http/server.ts";
import { createClient } from "https://esm.sh/@supabase/supabase-js@2.49.1";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Methods": "POST, OPTIONS",
  "Access-Control-Allow-Headers":
    "authorization, x-client-info, apikey, content-type",
  "Access-Control-Max-Age": "86400",
};

const handler = async (req: Request): Promise<Response> => {
  if (req.method === "OPTIONS") {
    return new Response("ok", { headers: corsHeaders });
  }

  try {
    const body = await req.json().catch(() => ({}));
    const date = typeof body?.date === "string" ? body.date.trim().slice(0, 10) : null;

    const dateRegex = /^\d{4}-\d{2}-\d{2}$/;
    if (!date || !dateRegex.test(date)) {
      return new Response(
        JSON.stringify({ error: "Valid date (YYYY-MM-DD) is required" }),
        { status: 400, headers: { "Content-Type": "application/json", ...corsHeaders } }
      );
    }

    const supabaseUrl = Deno.env.get("SUPABASE_URL")!;
    const supabaseServiceKey = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!;
    const supabase = createClient(supabaseUrl, supabaseServiceKey);

    const { data: rows, error } = await supabase
      .from("capability_call_bookings")
      .select("selected_time")
      .eq("selected_date", date);

    if (error) {
      console.error("Availability fetch error:", error);
      return new Response(
        JSON.stringify({
          error: "Failed to fetch availability",
          details: error.message,
        }),
        {
          status: 500,
          headers: { "Content-Type": "application/json", ...corsHeaders },
        }
      );
    }

    const bookedTimes: string[] = (rows ?? [])
      .map((r: { selected_time?: string }) => r.selected_time)
      .filter((t): t is string => typeof t === "string" && t.length > 0);

    return new Response(
      JSON.stringify({ date, bookedTimes }),
      { status: 200, headers: { "Content-Type": "application/json", ...corsHeaders } }
    );
  } catch (err) {
    console.error("Error in get-booking-availability:", err);
    return new Response(
      JSON.stringify({ error: "An error occurred" }),
      { status: 500, headers: { "Content-Type": "application/json", ...corsHeaders } }
    );
  }
};

serve(handler);
