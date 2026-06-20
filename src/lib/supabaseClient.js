import { createClient } from '@supabase/supabase-js'

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL || 'https://oedjeuduqeagsbfirkrd.supabase.co'
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY || 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Im9lZGpldWR1cWVhZ3NiZmlya3JkIiwicm9sZSI6ImFub24iLCJpYXQiOjE3ODE3OTc5NDIsImV4cCI6MjA5NzM3Mzk0Mn0.L_K9tmVVyppKmXMbSDy3S1vZvks2v-2MwjZ4nwjSioA'

export const supabase = createClient(supabaseUrl, supabaseAnonKey)

export const WHATSAPP_NUMBER = import.meta.env.VITE_WHATSAPP_NUMBER || '923154901455'