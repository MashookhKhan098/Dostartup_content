
const { createClient } = require('@supabase/supabase-js');
require('dotenv').config({ path: '.env.local' });

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
const supabaseKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

const supabase = createClient(supabaseUrl, supabaseKey);

async function checkPayments() {
    const userEmail = 'maheshmetre2005@gmail.com';
    const { data, error } = await supabase.from('payments').select('*').eq('email', userEmail);
    if (error) {
        console.log(`Payments error:`, error.message);
    } else {
        console.log(`Payments for ${userEmail}:`, data.length);
        data.forEach(p => console.log(p.razorpay_payment_id, p.created_at));
    }
}

checkPayments();
