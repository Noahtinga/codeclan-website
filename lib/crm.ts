import "server-only";
import { createClient } from "@supabase/supabase-js";

// Verbinding met de Codeclan-CRM (Supabase), alleen aan de serverkant.
// Gebruikt de service-role-sleutel (omzeilt de beveiligingsregels), dus dit
// bestand mag nooit in een component voor de browser terechtkomen.
// Geeft null terug als de CRM niet is ingesteld.
export function crmClient() {
  // Alleen het basisadres (https://xxx.supabase.co): een geplakte /rest/v1/ of schuine streep erachter halen we weg
  const url = process.env.CRM_SUPABASE_URL?.trim().replace(/\/+$/, "").replace(/\/rest\/v1$/, "");
  const key = process.env.CRM_SUPABASE_SERVICE_ROLE_KEY?.trim();
  if (!url || !key) return null;
  return createClient(url, key, { auth: { persistSession: false, autoRefreshToken: false } });
}
