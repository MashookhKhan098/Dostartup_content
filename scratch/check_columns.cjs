
const { createClient } = require('@supabase/supabase-js');
require('dotenv').config({ path: '.env.local' });

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
const supabaseKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

const supabase = createClient(supabaseUrl, supabaseKey);

async function checkColumns() {
    const tables = ['design_registration', 'design_objection', 'copyright_registration', 'copyright_objection', 'trademark_registration'];
    for (const table of tables) {
        const { data, error } = await supabase.from(table).select('*').limit(1);
        if (error) {
            console.log(`Table ${table} error:`, error.message);
        } else if (data && data.length > 0) {
            console.log(`Table ${table} columns:`, Object.keys(data[0]));
        } else {
            console.log(`Table ${table} is empty`);
        }
    }
}

checkColumns();
