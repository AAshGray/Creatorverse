import { createClient } from "@supabase/supabase-js";

const URL = "https://clxoxzydtkqnwdqyoaba.supabase.co";
const API_KEY = "sb_publishable_EbqWenO_HV8I75yCF7RPMw_h_ldbFPx";

export const supabase = createClient(URL, API_KEY);