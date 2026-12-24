
// MyStyle AI - Supabase Connection

const SUPABASE_URL = "https://mqpbjkysstqscygmhvog.supabase.co";

const SUPABASE_PUBLISHABLE_KEY = "sb_publishable_n5JhgB3B-zaZMNTxc5InfA_jS0Q82tR";

const supabaseClient = window.supabase.createClient(
    SUPABASE_URL,
    SUPABASE_PUBLISHABLE_KEY
);

window.MyStyleSupabase = supabaseClient;
