import { supabase } from './supabaseClient.js';

async function testConnection() {
  try {
    const { data, error } = await supabase.from('david').select('*');

    if (error) {
      console.error('❌ Connection failed:', error.message);
    } else {
      console.log('✅ Connected successfully to Supabase!');
      console.log('Fetched data:', data);
    }
  } catch (err) {
    console.error('⚠ Unexpected error:', err.message);
  }
}

testConnection();