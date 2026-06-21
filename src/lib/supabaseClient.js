import { createClient } from '@supabase/supabase-js'

const supabaseUrl = 'https://oedjeuduqeagsbfirkrd.supabase.co'
const supabaseAnonKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Im9lZGpldWR1cWVhZ3NiZmlya3JkIiwicm9sZSI6ImFub24iLCJpYXQiOjE3ODE3OTc5NDIsImV4cCI6MjA5NzM3Mzk0Mn0.L_K9tmVVyppKmXMbSDy3S1vZvks2v-2MwjZ4nwjSioA'

export const supabase = createClient(supabaseUrl, supabaseAnonKey)

export const WHATSAPP_NUMBER = '923154901455'
