import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import { FiArrowRight, FiCheckCircle } from "react-icons/fi";

const STATE_CODE_MAP: Record<string, string> = {
  an: "ANDAMAN & NICOBAR ISLANDS",
  ap: "ANDHRA PRADESH",
  ar: "ARUNACHAL PRADESH",
  as: "ASSAM",
  br: "BIHAR",
  ch: "CHANDIGARH",
  cg: "CHHATTISGARH",
  dn: "DNHDD (Dadra & Nagar Haveli and Daman & Diu)",
  dd: "DNHDD (Dadra & Nagar Haveli and Daman & Diu)",
  dl: "DELHI",
  ga: "GOA",
  gj: "GUJARAT",
  hr: "HARYANA",
  hp: "HIMACHAL PRADESH",
  jk: "JAMMU & KASHMIR",
  jh: "JHARKHAND",
  ka: "KARNATAKA",
  kl: "KERALA",
  ld: "LAKSHADWEEP",
  mp: "MADHYA PRADESH",
  mh: "MAHARASHTRA",
  mn: "MANIPUR",
  ml: "MEGHALAYA",
  mz: "MIZORAM",
  nl: "NAGALAND",
  or: "ODISHA",
  py: "PUDUCHERRY",
  pb: "PUNJAB",
  rj: "RAJASTHAN",
  sk: "SIKKIM",
  tn: "TAMIL NADU",
  tg: "TELANGANA",
  tr: "TRIPURA",
  up: "UTTAR PRADESH",
  uk: "UTTARAKHAND",
  wb: "WEST BENGAL",
};

interface StateApprovalData {
  state: string;
  TItle1?: string;
  Description1?: string;
  TItle2?: string;
  Description2?: string;
  TItle3?: string;
  Description3?: string;
  TItle4?: string;
  Description4?: string;
}

async function getStateApprovalData(stateCode?: string): Promise<StateApprovalData | null> {
  if (!stateCode) return null;
  const targetState = STATE_CODE_MAP[stateCode.toLowerCase()];
  if (!targetState) return null;

  try {
    const CMS_URL = process.env.NEXT_PUBLIC_COCKPIT_URL || "https://cms.dostartup.in";
    const TOKEN = process.env.NEXT_PUBLIC_COCKPIT_API_KEY || "API-217623942d11b9d6bc4576ea8b24b3809bea14eb";

    const res = await fetch(`${CMS_URL}/api/content/items/StateAprroval?token=${TOKEN}`, {
      cache: "no-store",
    });

    if (!res.ok) return null;

    const data = await res.json();
    const entries = Array.isArray(data) ? data : (data?.entries || []);
    
    const matchedEntry = entries.find((entry: any) => 
      entry.state?.trim().toLowerCase() === targetState.toLowerCase()
    );

    return matchedEntry || null;
  } catch (error) {
    console.error("Error fetching state approvals:", error);
    return null;
  }
}

export default async function StateApprovals({
  searchParams,
}: {
  searchParams: { state?: string | string[] };
}) {
  const stateParam = Array.isArray(searchParams?.state) ? searchParams.state[0] : searchParams?.state;
  const stateData = await getStateApprovalData(stateParam);

  return (
    <main className="min-h-screen bg-[#F4F3EE]">
      <Navbar />
      
      {/* Hero Section */}
      <section className="py-20 px-4">
        <div className="max-w-6xl mx-auto">
          <div className="flex flex-col md:flex-row items-center gap-12">
            <div className="flex-1 space-y-6">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#C15F3C]/10 border border-[#C15F3C]/20 text-[#C15F3C] text-sm font-medium">
                <FiCheckCircle size={14} /> NSWS State Section
              </div>
              <h1 className="text-4xl md:text-5xl font-bold text-[#2F2E2B] leading-tight">
                {stateData ? `State Approvals in ${stateData.state.trim()}` : "State Approvals"} <br />
                <span className="text-[#C15F3C]">through NSWS</span>
              </h1>
              <p className="text-lg text-black max-w-xl">
                Get all necessary approvals and registrations across various States and Union Territories of India. 
                Single Window clearance for all state-level compliance.
              </p>
              <div className="flex flex-wrap gap-4 pt-4">
                <button className="px-8 py-4 bg-[#C15F3C] text-white rounded-xl font-semibold hover:bg-[#A94E30] transition-all shadow-lg flex items-center gap-2 group">
                  Apply Now <FiArrowRight className="group-hover:translate-x-1 transition-transform" />
                </button>
              </div>
            </div>
            <div className="flex-1 relative">
              <div className="w-full h-[400px] bg-[#F4F3EE] rounded-3xl shadow-2xl overflow-hidden border border-[#E5E2DA] flex items-center justify-center p-8">
                <img 
                  src="https://www.nsws.gov.in/assets/images/logo.png" 
                  alt="NSWS State Approvals"
                  className="max-w-full h-auto object-contain opacity-80"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Content Section */}
      <section className="py-16 bg-[#F4F3EE]">
        <div className="max-w-4xl mx-auto px-4">
          {stateData ? (
            <>
              <h2 className="text-3xl font-bold text-[#2F2E2B] mb-8">
                Details for {stateData.state.trim()}
              </h2>
              
              <div className="space-y-8">
                {[1, 2, 3, 4].map((i) => {
                  const title = stateData[`TItle${i}` as keyof StateApprovalData];
                  const desc = stateData[`Description${i}` as keyof StateApprovalData];
                  if (!title && !desc) return null;
                  return (
                    <div key={i} className="bg-white p-8 rounded-2xl shadow-sm border border-[#E5E2DA]">
                      {title && <h3 className="text-xl font-bold text-[#C15F3C] mb-4">{title as string}</h3>}
                      {desc && (
                        <div 
                          className="prose text-black max-w-none text-[15px] leading-relaxed [&>ul]:list-disc [&>ul]:pl-5 [&>ul>li]:mb-2"
                          dangerouslySetInnerHTML={{ __html: desc as string }}
                        />
                      )}
                    </div>
                  );
                })}
              </div>
            </>
          ) : (
            <>
              <h2 className="text-3xl font-bold text-[#2F2E2B] mb-8">About State Approvals</h2>
              <div className="space-y-6 text-black leading-relaxed">
                <p>
                  The National Single Window System (NSWS) serves as a digital platform for investors to identify and apply for various state-level approvals across 20+ States/UTs in India.
                </p>
                <p>
                  State Approvals cover various aspects including environmental clearances, land approvals, and commercial licenses. Our platform provides a smooth interface for all your state-level business needs.
                </p>
                <p className="font-medium text-[#C15F3C]">
                  Please select a state from the "State Approvals" menu above to view specific details.
                </p>
              </div>
            </>
          )}
        </div>
      </section>

      <Footer />
    </main>
  );
}
