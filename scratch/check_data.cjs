
const { createClient } = require('@supabase/supabase-js');
require('dotenv').config({ path: '.env.local' });

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
const supabaseKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

const supabase = createClient(supabaseUrl, supabaseKey);

async function checkData() {
    const userEmail = 'maheshmetre2005@gmail.com';
    const tables = ['design_registration', 'design_objection', 'copyright_registration', 'copyright_objection'];
    for (const table of tables) {
        const { data, error } = await supabase.from(table).select('*').eq('email', userEmail);
        if (error) {
            console.log(`Table ${table} error:`, error.message);
        } else if (data && data.length > 0) {
            console.log(`Table ${table} count for ${userEmail}:`, data.length);
            console.log(`Sample row:`, data[0]);
        } else {
            console.log(`Table ${table} has no data for ${userEmail}`);
        }
    }
}

checkData();
