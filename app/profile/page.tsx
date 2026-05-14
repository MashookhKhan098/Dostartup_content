'use client'

import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import { supabase } from '@/lib/supabase'
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'
import { FiUser, FiMail, FiLogOut, FiArrowLeft, FiPhone } from 'react-icons/fi'

export default function ProfilePage() {
  const [user, setUser] = useState<any>(null)
  const [profile, setProfile] = useState<any>(null)
  const [payments, setPayments] = useState<any[]>([])
  const [loading, setLoading] = useState(true)
  const router = useRouter()

  useEffect(() => {
    const fetchUser = async () => {
      let user: any = null;
      try {
        const { data } = await supabase.auth.getUser();
        user = data.user;
      } catch {
        const { data: sessionData } = await supabase.auth.getSession();
        user = sessionData.session?.user ?? null;
      }

      if (!user) {
        router.push('/login')
        return
      }
      setUser(user)

      const { data: profileData } = await supabase.from('profiles').select('*').eq('id', user.id).single()
      if (profileData) setProfile(profileData)
      else setProfile({ name: user.user_metadata?.full_name || user.email?.split('@')[0], email: user.email, id: user.id })

      const { data: paymentsData } = await supabase.from('payments').select('*').eq('email', user.email)
      const paymentMap = new Map()
      if (paymentsData) {
        paymentsData.forEach(p => {
          const info = { created_at: p.created_at, db_id: p.id, reg_id: p.registration_id, amount: p.amount, package: p.package }
          if (p.razorpay_payment_id) paymentMap.set(p.razorpay_payment_id, info)
          if (p.razorpay_order_id) paymentMap.set(p.razorpay_order_id, info)
          if (p.registration_id) paymentMap.set(p.registration_id, info)
          if (p.id) paymentMap.set(String(p.id), info)
        })
      }

      const extractPrice = (str: string) => {
        if (!str) return 0;
        const match = str.match(/₹\s*([\d,]+)/);
        return match && match[1] ? parseInt(match[1].replace(/,/g, ''), 10) : 0;
      }

      const enrich = (reg: any) => {
        const pId = reg.payment_id || reg.razorpay_payment_id || reg.razorpay_order_id
        const regId = reg.id
        let enriched = { ...reg }
        const masterInfo = paymentMap.get(pId) || paymentMap.get(regId) || paymentMap.get(String(regId))
        if (masterInfo) {
          enriched.id = reg.id || masterInfo.reg_id || masterInfo.db_id
          enriched.created_at = reg.created_at || masterInfo.created_at
          if (!enriched.amount || Number(enriched.amount) === 0) enriched.amount = masterInfo.amount
          if (!enriched.package || enriched.package === 'Standard Plan') enriched.package = masterInfo.package
        }
        if (!enriched.amount || Number(enriched.amount) === 0) enriched.amount = extractPrice(enriched.package);
        if (!enriched.id && reg.id) enriched.id = reg.id
        if (!enriched.created_at && reg.created_at) enriched.created_at = reg.created_at
        return enriched
      }

      const fetchReg = async (table: string, type: string, extra: any = {}) => {
        const { data, error } = await supabase.from(table).select('*').eq(extra.useEmail ? 'email' : 'user_id', extra.useEmail ? user.email : user.id).order('created_at', { ascending: false });
        if (error) return [];
        return data.map(r => enrich({ ...r, registration_type: type, status: r.status || r.payment_state || 'paid' }));
      }

      const results = await Promise.all([
        fetchReg('gst_registrations', 'GST Registration'),
        fetchReg('gst_returns', 'GST Return Filing'),
        fetchReg('proprietorship', 'Proprietorship Registration'),
        fetchReg('parternership', 'Partnership Registration'),
        fetchReg('one_person_company', 'OPC Registration'),
        fetchReg('limited_liability_partnership', 'LLP Registration'),
        fetchReg('private_limited_company', 'Private Limited Company'),
        fetchReg('section_8_company', 'Section 8 Company'),
        fetchReg('trust_registration', 'Trust Registration'),
        fetchReg('public_limited_company', 'Public Limited Company'),
        fetchReg('indian_subsidiary', 'Indian Subsidiary'),
        fetchReg('producer_company', 'Producer Company'),
        fetchReg('startup_india', 'Startup India Registration', { useEmail: true }),
        fetchReg('trade_license', 'Trade License Registration', { useEmail: true }),
        fetchReg('fssai_registration', 'FSSAI Registration', { useEmail: true }),
        fetchReg('fssai_license', 'FSSAI License', { useEmail: true }),
        fetchReg('halal_certificate', 'Halal Certification', { useEmail: true }),
        fetchReg('icegate_registration', 'ICEGATE Registration', { useEmail: true }),
        fetchReg('import_export_code', 'Import Export Code', { useEmail: true }),
        fetchReg('legal_entity_identifier_code', 'LEI Code Registration', { useEmail: true }),
        fetchReg('iso_registration', 'ISO Registration', { useEmail: true }),
        fetchReg('pf_registration', 'PF Registration', { useEmail: true }),
        fetchReg('esi_registration', 'ESI Registration', { useEmail: true }),
        fetchReg('professional_tax_registration', 'Professional Tax Registration', { useEmail: true }),
        fetchReg('rcmc_registration', 'RCMC Registration', { useEmail: true }),
        fetchReg('tn_rera_registration', 'RERA Agent Registration', { useEmail: true }),
        fetchReg('a12_registration', '12A Registration', { useEmail: true }),
        fetchReg('registration_80g', '80G Registration', { useEmail: true }),
        fetchReg('a12_80g_registration', '12A & 80G Registration', { useEmail: true }),
        fetchReg('barcode_registration', 'Barcode Registration', { useEmail: true }),
        fetchReg('darpan_registration', 'NGO Darpan Registration', { useEmail: true }),
        fetchReg('shop_establishment_act_registration', 'Shop & Establishment Act Registration', { useEmail: true }),
        fetchReg('apeda_registration', 'APEDA Registration', { useEmail: true }),
        fetchReg('trademark_registration', 'Trademark Registration', { useEmail: true }),
        fetchReg('fire_license', 'Fire License', { useEmail: true }),
        fetchReg('incumbency_certificate', 'Certificate of Incumbency', { useEmail: true }),
        fetchReg('drug_license', 'Drug License', { useEmail: true }),
        fetchReg('udyam_registration', 'Udyam Registration', { useEmail: true }),
        fetchReg('bis_registration', 'BIS Certification', { useEmail: true }),
        fetchReg('fcra_registration', 'FCRA Registration', { useEmail: true }),
        fetchReg('digital_signature', 'Digital Signature', { useEmail: true }),
        fetchReg('trademar_objection', 'Trademark Objection Reply', { useEmail: true }),
        fetchReg('trademark_certificate', 'Trademark Registration Certificate', { useEmail: true }),
        fetchReg('trademark_opposition', 'Trademark Opposition Filing', { useEmail: true }),
        fetchReg('trademark_hearing', 'Trademark Hearing Representation', { useEmail: true }),
        fetchReg('trademark_rectification', 'Trademark Rectification', { useEmail: true }),
        fetchReg('trademark_infringement_notice', 'Trademark Infringement Notice', { useEmail: true }),
        fetchReg('trademark_renewal', 'Trademark Renewal', { useEmail: true }),
        fetchReg('trademark_transfer', 'Trademark Transfer', { useEmail: true }),
        fetchReg('expedited_trademark_registration', 'Expedited Trademark Registration', { useEmail: true }),
        fetchReg('logo_design', 'Logo Design', { useEmail: true }),
        fetchReg('design_registration', 'Design Registration', { useEmail: true }),
        fetchReg('design_objection', 'Design Objection Reply', { useEmail: true }),
        fetchReg('copyright_registration', 'Copyright Registration', { useEmail: true }),
        fetchReg('copyright_objection', 'Copyright Objection Reply', { useEmail: true }),
        fetchReg('patent_registration', 'Patent Registration', { useEmail: true }),
        fetchReg('trademark_protection', 'Trademark Protection', { useEmail: true }),
        fetchReg('income_tax_filing', 'Income Tax E-Filing', { useEmail: true }),
        fetchReg('bussiness_tax_filing', 'Business Tax Filing', { useEmail: true }),
        fetchReg('itr1_return', 'ITR-1 Return Filing', { useEmail: true }),
        fetchReg('itr2_return', 'ITR-2 Return Filing', { useEmail: true }),
        fetchReg('itr3_return', 'ITR-3 Return Filing', { useEmail: true }),
        fetchReg('itr4_return', 'ITR-4 Return Filing', { useEmail: true }),
        fetchReg('itr5_return', 'ITR-5 Return Filing', { useEmail: true }),
        fetchReg('itr6_return', 'ITR-6 Return Filing', { useEmail: true }),
        fetchReg('itr7_return', 'ITR-7 Return Filing', { useEmail: true }),
        fetchReg('ca15_cb15_filing', '15CA-15CB Filing', { useEmail: true }),
        fetchReg('tan_registration', 'TAN Registration', { useEmail: true }),
        fetchReg('tds_return_filing', 'TDS Return Filing', { useEmail: true }),
        fetchReg('income_tax_notic', 'Income Tax Notice Response', { useEmail: true }),
        fetchReg('bookkeeping', 'Bookkeeping Service', { useEmail: true }),
        fetchReg('esi_return_filing', 'ESI Return Filing', { useEmail: true }),
        fetchReg('fssai_renewal', 'FSSAI Renewal', { useEmail: true }),
        fetchReg('partnership_compliance', 'Partnership Compliance', { useEmail: true }),
        fetchReg('proprietorship_compliance', 'Proprietorship Compliance', { useEmail: true }),
        fetchReg('bussiness_plan', 'Business Plan', { useEmail: true }),
        fetchReg('fdi_filing_rbi', 'FDI Filing (RBI)', { useEmail: true }),
        fetchReg('fssai_return_filing', 'FSSAI Return Filing', { useEmail: true }),
        fetchReg('pf_return_filing', 'PF Return Filing', { useEmail: true }),
        fetchReg('ca_support', 'CA Support', { useEmail: true }),
        fetchReg('fla_return_filing', 'FLA Return Filing', { useEmail: true }),
        fetchReg('hr_payroll', 'HR & Payroll', { useEmail: true }),
        fetchReg('professional_tax_return_filing', 'PT Return Filing', { useEmail: true }),
        fetchReg('adt_1_filing', 'ADT-1 Filing', { useEmail: true }),
        fetchReg('commencment_inc_20a', 'INC-20A Filing', { useEmail: true }),
        fetchReg('din_e_kyc', 'DIN e-KYC Filing', { useEmail: true }),
        fetchReg('dormant_status_filing', 'Dormant Status Filing', { useEmail: true }),
        fetchReg('llp_form_11_filing', 'LLP Form 11 Filing', { useEmail: true }),
        fetchReg('opc_compliance', 'OPC Compliance', { useEmail: true }),
        fetchReg('share_transfer', 'Share Transfer', { useEmail: true }),
        fetchReg('aoa_amendment', 'AOA Amendment', { useEmail: true }),
        fetchReg('company_compliance', 'Company Compliance', { useEmail: true }),
        fetchReg('din_reactivation', 'DIN Reactivation', { useEmail: true }),
        fetchReg('dpt_3_filing', 'DPT-3 Filing', { useEmail: true }),
        fetchReg('moa_amendment', 'MOA Amendment', { useEmail: true }),
        fetchReg('registered_office_change', 'Registered Office Change', { useEmail: true }),
        fetchReg('winding_up_llp', 'Winding Up - LLP', { useEmail: true }),
        fetchReg('authorized_capital_increase', 'Authorized Capital Increase', { useEmail: true }),
        fetchReg('demat_of_shares', 'Demat of Shares', { useEmail: true }),
        fetchReg('director_change', 'Director Change', { useEmail: true }),
        fetchReg('llp_compliance', 'LLP Compliance', { useEmail: true }),
        fetchReg('name_change_company', 'Name Change Company', { useEmail: true }),
        fetchReg('remove_director', 'Remove Director', { useEmail: true }),
        fetchReg('windup_company', 'Windup Company', { useEmail: true })
      ]);

      setPayments(results.flat().filter(Boolean))
      setLoading(false)
    }
    fetchUser()
  }, [router])

  const handleLogout = async () => {
    try {
      await supabase.auth.signOut()
      setUser(null)
      window.location.href = "/login"
    } catch {
      window.location.href = "/login"
    }
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-[#F4F3EE] flex flex-col">
        <Navbar />
        <div className="flex-grow flex items-center justify-center">
          <div className="animate-spin rounded-full h-8 w-8 border-t-2 border-b-2 border-[#C15F3C]"></div>
        </div>
        <Footer />
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-[#F4F3EE] flex flex-col">
      <Navbar />
      <div className="flex-grow py-12 px-4 sm:px-6">
        <div className="max-w-3xl mx-auto space-y-6">
          <div className="flex items-center gap-2 text-sm text-[#6F6B63] hover:text-[#C15F3C] cursor-pointer mb-4 w-fit" onClick={() => router.push('/')}>
            <FiArrowLeft /> Back to Home
          </div>
          <div className="bg-white rounded-2xl shadow-sm border border-[#E5E2DA] overflow-hidden">
            <div className="bg-gradient-to-r from-[#C15F3C] to-[#A94E30] h-32 relative"></div>
            <div className="px-8 pb-8 relative">
              <div className="absolute -top-12 bg-white p-2 rounded-full border border-[#E5E2DA] shadow-sm">
                <div className="w-20 h-20 bg-[#Fdf1ec] text-[#C15F3C] rounded-full flex items-center justify-center text-3xl font-semibold">
                  {profile?.name?.charAt(0) || user?.email?.charAt(0) || <FiUser />}
                </div>
              </div>
              <div className="pt-14 mt-2">
                <h1 className="text-2xl font-bold text-[#2F2E2B]">{profile?.name || 'My Profile'}</h1>
                <p className="text-[#6F6B63] flex items-center gap-2 mt-1"><FiMail className="w-4 h-4" /> {user?.email}</p>
                {profile?.phone && <p className="text-[#6F6B63] flex items-center gap-2 mt-1"><FiPhone className="w-4 h-4" /> {profile.phone}</p>}
              </div>
              <div className="mt-8 border-t border-[#E5E2DA] pt-8">
                <h2 className="text-lg font-semibold text-[#2F2E2B] mb-4">Account Details</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="bg-[#F4F3EE] p-4 rounded-xl border border-[#E5E2DA]">
                    <p className="text-xs text-[#B1ADA1] uppercase font-semibold mb-1">Account ID</p>
                    <p className="text-sm text-[#2F2E2B] font-mono">{user.id}</p>
                  </div>
                  <div className="bg-[#F4F3EE] p-4 rounded-xl border border-[#E5E2DA]">
                    <p className="text-xs text-[#B1ADA1] uppercase font-semibold mb-1">Joined On</p>
                    <p className="text-sm text-[#2F2E2B]">{new Date(user.created_at).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}</p>
                  </div>
                </div>
              </div>
              <div className="mt-10 border-t border-[#E5E2DA] pt-8">
                <h2 className="text-lg font-semibold text-[#2F2E2B] mb-4">My Registrations & Payments</h2>
                {payments.length === 0 ? (
                  <div className="bg-[#F4F3EE] p-8 rounded-xl border border-[#E5E2DA] text-center">
                    <p className="text-[#6F6B63] mb-4">You have not completed any payments yet.</p>
                    <Link href="/" className="px-5 py-2.5 bg-white border border-[#E5E2DA] rounded-lg text-sm font-medium text-[#2F2E2B] hover:bg-[#F5F5F5] transition-colors">Browse Services</Link>
                  </div>
                ) : (
                  <div className="space-y-4">
                    {payments.map((reg, idx) => (
                      <div key={idx} className="bg-white p-6 rounded-2xl border border-[#E5E2DA] shadow-sm hover:shadow-md transition-all flex flex-col md:flex-row md:items-center justify-between gap-6">
                        <div className="space-y-1.5 flex-1">
                          <h3 className="font-bold text-[#2F2E2B] text-lg leading-tight">{reg.registration_type}</h3>
                          <div className="flex items-center gap-3">
                            <span className={`text-[10px] px-2 py-0.5 font-bold rounded-full uppercase tracking-wider ${reg.status?.toLowerCase() === 'paid' ? 'bg-green-100 text-green-700' : 'bg-orange-100 text-orange-700'}`}>
                              {reg.status || 'PAID'}
                            </span>
                            <span className="text-[11px] text-[#B1ADA1] font-mono">Reg ID: {reg.id ? String(reg.id).slice(0, 8) : ((reg.payment_id || reg.razorpay_payment_id || reg.razorpay_order_id) ? String(reg.payment_id || reg.razorpay_payment_id || reg.razorpay_order_id).replace('pay_', '').slice(0, 8) : 'N/A')}</span>
                          </div>
                          <p className="text-xs text-[#6F6B63] pt-0.5">Date: {reg.created_at ? new Date(reg.created_at).toLocaleDateString() : 'Confirmed'}</p>
                        </div>
                        <div className="text-left md:text-right flex flex-col md:items-end gap-1 min-w-[180px]">
                          <p className="text-sm font-semibold text-[#6F6B63]">{reg.package || 'Standard Plan'}</p>
                          <p className="text-2xl font-bold text-[#C15F3C]">₹{(Number(reg.amount) || 0).toLocaleString('en-IN')}</p>
                          
                          {/* UNIVERSAL METADATA DISPLAY: Intelligent search across all common field names */}
                          <div className="pt-2 space-y-1">
                            {/* 1. Identifiers (PAN/GST/TAN/CIN) */}
                            {(reg.pan || reg.pan_no || reg.pan_card) && <p className="text-[11px] font-medium text-[#6F6B63]">PAN: <span className="text-[#2F2E2B] font-mono">{reg.pan || reg.pan_no || reg.pan_card}</span></p>}
                            {(reg.gstin || reg.gst_no || reg.cin_gstin) && <p className="text-[11px] font-medium text-[#6F6B63]">GSTIN: <span className="text-[#2F2E2B] font-mono">{reg.gstin || reg.gst_no || reg.cin_gstin}</span></p>}
                            {(reg.tan || reg.tan_number || reg.tan_no) && <p className="text-[11px] font-medium text-[#6F6B63]">TAN: <span className="text-[#2F2E2B] font-mono">{reg.tan || reg.tan_number || reg.tan_no}</span></p>}
                            
                            {/* 2. Contact & Location */}
                            {(reg.phone || reg.phone_no || reg.mobile) && <p className="text-[11px] font-medium text-[#6F6B63]">Phone: <span className="text-[#2F2E2B]">{reg.phone || reg.phone_no || reg.mobile}</span></p>}
                            {(reg.state || reg.state_region || reg.location || reg.state_ut) && <p className="text-[11px] font-medium text-[#6F6B63]">State: <span className="text-[#2F2E2B]">{reg.state || reg.state_region || reg.location || reg.state_ut}</span></p>}
                            
                            {/* 3. Business Details */}
                            {(reg.brand_name || reg.company_name) && <p className="text-[11px] font-medium text-[#6F6B63]">Business/Company: <span className="text-[#2F2E2B]">{reg.brand_name || reg.company_name}</span></p>}
                            {(reg.pan_gstin || reg.company_pan) && <p className="text-[11px] font-medium text-[#6F6B63]">Company PAN/GSTIN: <span className="text-[#2F2E2B] font-mono">{reg.pan_gstin || reg.company_pan}</span></p>}
                            {reg.existing_license_number && <p className="text-[11px] font-medium text-[#6F6B63]">License: <span className="text-[#2F2E2B] font-mono">{reg.existing_license_number}</span></p>}
                            {reg.employees && <p className="text-[11px] font-medium text-[#6F6B63]">Employees: <span className="text-[#2F2E2B]">{reg.employees}</span></p>}
                            {reg.company_registered_office_address && <p className="text-[11px] font-medium text-[#6F6B63]">Old Address: <span className="text-[#2F2E2B]">{reg.company_registered_office_address}</span></p>}
                            {reg.new_registered_office_address && <p className="text-[11px] font-medium text-[#6F6B63]">New Address: <span className="text-[#2F2E2B]">{reg.new_registered_office_address}</span></p>}
                            {reg.existing_authorized_capital && <p className="text-[11px] font-medium text-[#6F6B63]">Existing Capital: <span className="text-[#2F2E2B]">{reg.existing_authorized_capital}</span></p>}
                            {reg.proposed_new_authorized_capital && <p className="text-[11px] font-medium text-[#6F6B63]">Proposed Capital: <span className="text-[#2F2E2B]">{reg.proposed_new_authorized_capital}</span></p>}
                            {reg.llp_name && <p className="text-[11px] font-medium text-[#6F6B63]">LLP Name: <span className="text-[#2F2E2B]">{reg.llp_name}</span></p>}
                            {reg.proposed_name1 && (
                              <div className="text-[11px] text-[#6F6B63]">
                                <span className="block font-bold text-[#B1ADA1] uppercase text-[9px] mb-0.5">Proposed Names</span>
                                <p>1. {reg.proposed_name1}</p>
                                {reg.proposed_name2 && <p>2. {reg.proposed_name2}</p>}
                              </div>
                            )}
                            
                            {/* 4. Notice Specifics */}
                            {(reg.notice_no || reg.notice_number) && <p className="text-[11px] font-medium text-[#6F6B63]">Notice No: <span className="text-[#2F2E2B] font-mono">{reg.notice_no || reg.notice_number}</span></p>}
                            {reg.Notice_file && <p className="text-[11px] font-medium text-[#C15F3C]">📄 {reg.Notice_file}</p>}
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
              <div className="mt-10 pt-6 border-t border-[#E5E2DA] flex justify-end">
                <button onClick={handleLogout} className="flex items-center gap-2 px-6 py-2.5 rounded-lg border border-red-200 text-red-600 hover:bg-red-50 hover:border-red-300 font-medium transition-all"><FiLogOut /> Logout</button>
              </div>
            </div>
          </div>
        </div>
      </div>
      <Footer />
    </div>
  )
}
