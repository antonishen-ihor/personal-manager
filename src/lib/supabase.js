import { createClient } from '@supabase/supabase-js'

// Publishable-ключ безпечний для браузера — дані захищає RLS у Supabase.
const SUPABASE_URL = 'https://yrvzyttmmfkoegjcdeox.supabase.co'
const SUPABASE_KEY = 'sb_publishable_waJV0pn_ea0mmaNTIk2lbA_GidGc23j'

export const supabase = createClient(SUPABASE_URL, SUPABASE_KEY)
