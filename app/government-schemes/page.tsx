import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import { FiArrowRight, FiCheckCircle, FiGift } from "react-icons/fi";

const SCHEME_MAP: Record<string, string> = {
  "ethanol": "Ethanol Policy and Helpdesk",
  "ifldp": "Indian Footwear and Leather Development Programme",
  "hydrogen": "National Green Hydrogen Mission",
  "solar-pv": "National Programme on High Efficiency Solar PV Modules",
  "vehicle-scrapping": "Vehicle Scrapping Policy",
};

interface CentralSchemeData {
  scheme?: string;
  about?: string;
  objective?: string;
  "who can apply"?: string;
  doucements?: string;
  features?: string;
  "act and rules"?: string;
}

async function getSchemeData(schemeCode?: string): Promise<CentralSchemeData | null> {
  if (!schemeCode) return null;
  const targetScheme = SCHEME_MAP[schemeCode.toLowerCase()];
  if (!targetScheme) return null;

  try {
    const CMS_URL = process.env.NEXT_PUBLIC_COCKPIT_URL || "https://cms.dostartup.in";
    const TOKEN = process.env.NEXT_PUBLIC_COCKPIT_API_KEY || "API-217623942d11b9d6bc4576ea8b24b3809bea14eb";

    const res = await fetch(`${CMS_URL}/api/content/items/centralscheme?token=${TOKEN}`, {
      cache: "no-store",
    });

    if (!res.ok) return null;

    const data = await res.json();
    const entries = Array.isArray(data) ? data : (data?.entries || []);
    
    const matchedEntry = entries.find((entry: any) => 
      entry.scheme?.toLowerCase().includes(targetScheme.toLowerCase())
    );

    return matchedEntry || null;
  } catch (error) {
    console.error("Error fetching central scheme:", error);
    return null;
  }
}

export default async function GovernmentSchemes({
  searchParams,
}: {
  searchParams: { scheme?: string | string[] };
}) {
  const schemeParam = Array.isArray(searchParams?.scheme) ? searchParams.scheme[0] : searchParams?.scheme;
  const schemeData = await getSchemeData(schemeParam);
  
  const displayTitle = schemeParam && SCHEME_MAP[schemeParam.toLowerCase()] 
    ? SCHEME_MAP[schemeParam.toLowerCase()] 
    : "Government Schemes";

  return (
    <main className="min-h-screen bg-[#F4F3EE]">
      <Navbar />
      
      {/* Hero Section */}
      <section className="py-20 px-4">
        <div className="max-w-6xl mx-auto">
          <div className="flex flex-col md:flex-row items-center gap-12">
            <div className="flex-1 space-y-6">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#C15F3C]/10 border border-[#C15F3C]/20 text-[#C15F3C] text-sm font-medium">
                <FiGift size={14} /> NSWS Benefits Section
              </div>
              <h1 className="text-4xl md:text-5xl font-bold text-[#2F2E2B] leading-tight">
                {schemeData ? displayTitle : "Government Schemes"} <br />
                {!schemeData && <span className="text-[#C15F3C]">for Businesses</span>}
              </h1>
              <p className="text-lg text-[#6F6B63] max-w-xl">
                {schemeData 
                  ? "Avail the benefits of this central government scheme easily via the NSWS portal."
                  : "Explore various central and state government schemes designed to support startups and SMEs in India. Avail benefits easily via the NSWS portal."}
              </p>
              <div className="flex flex-wrap gap-4 pt-4">
                <button className="px-8 py-4 bg-[#C15F3C] text-white rounded-xl font-semibold hover:bg-[#A94E30] transition-all shadow-lg flex items-center gap-2 group">
                  {schemeData ? "Apply for Scheme" : "Explore Schemes"} <FiArrowRight className="group-hover:translate-x-1 transition-transform" />
                </button>
              </div>
            </div>
            <div className="flex-1 relative">
              <div className="w-full h-[400px] bg-[#F4F3EE] rounded-3xl shadow-2xl overflow-hidden border border-[#E5E2DA] flex items-center justify-center p-8">
                <img 
                  src="https://www.nsws.gov.in/assets/images/logo.png" 
                  alt="Government Schemes"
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
          {schemeData ? (
            <>
              <h2 className="text-3xl font-bold text-[#2F2E2B] mb-8">Scheme Details</h2>
              
              <div className="space-y-8">
                {/* Basic Details / Authority */}
                {schemeData.scheme && (
                  <div className="bg-white p-8 rounded-2xl shadow-sm border border-[#E5E2DA]">
                    <div 
                      className="prose text-black max-w-none text-[15px] leading-relaxed font-medium"
                      dangerouslySetInnerHTML={{ __html: schemeData.scheme }}
                    />
                  </div>
                )}
                
                {/* About */}
                {schemeData.about && (
                  <div className="bg-white p-8 rounded-2xl shadow-sm border border-[#E5E2DA]">
                    <h3 className="text-xl font-bold text-[#C15F3C] mb-4">About</h3>
                    <div 
                      className="prose text-black max-w-none text-[15px] leading-relaxed [&>ul]:list-disc [&>ul]:pl-5 [&>ul>li]:mb-2"
                      dangerouslySetInnerHTML={{ __html: schemeData.about }}
                    />
                  </div>
                )}

                {/* Objective */}
                {schemeData.objective && (
                  <div className="bg-white p-8 rounded-2xl shadow-sm border border-[#E5E2DA]">
                    <h3 className="text-xl font-bold text-[#C15F3C] mb-4">Objective</h3>
                    <div 
                      className="prose text-black max-w-none text-[15px] leading-relaxed [&>ul]:list-disc [&>ul]:pl-5 [&>ul>li]:mb-2"
                      dangerouslySetInnerHTML={{ __html: schemeData.objective }}
                    />
                  </div>
                )}

                {/* Who can apply */}
                {schemeData["who can apply"] && (
                  <div className="bg-white p-8 rounded-2xl shadow-sm border border-[#E5E2DA]">
                    <h3 className="text-xl font-bold text-[#C15F3C] mb-4">Who Can Apply</h3>
                    <div 
                      className="prose text-black max-w-none text-[15px] leading-relaxed [&>ul]:list-disc [&>ul]:pl-5 [&>ul>li]:mb-2"
                      dangerouslySetInnerHTML={{ __html: schemeData["who can apply"] }}
                    />
                  </div>
                )}

                {/* Documents */}
                {schemeData.doucements && (
                  <div className="bg-white p-8 rounded-2xl shadow-sm border border-[#E5E2DA]">
                    <h3 className="text-xl font-bold text-[#C15F3C] mb-4">Documents Required</h3>
                    <div 
                      className="prose text-black max-w-none text-[15px] leading-relaxed [&>ul]:list-disc [&>ul]:pl-5 [&>ul>li]:mb-2"
                      dangerouslySetInnerHTML={{ __html: schemeData.doucements }}
                    />
                  </div>
                )}

                {/* Features */}
                {schemeData.features && (
                  <div className="bg-white p-8 rounded-2xl shadow-sm border border-[#E5E2DA]">
                    <h3 className="text-xl font-bold text-[#C15F3C] mb-4">Features</h3>
                    <div 
                      className="prose text-black max-w-none text-[15px] leading-relaxed [&>ul]:list-disc [&>ul]:pl-5 [&>ul>li]:mb-2"
                      dangerouslySetInnerHTML={{ __html: schemeData.features }}
                    />
                  </div>
                )}

                {/* Act and Rules */}
                {schemeData["act and rules"] && (
                  <div className="bg-white p-8 rounded-2xl shadow-sm border border-[#E5E2DA]">
                    <h3 className="text-xl font-bold text-[#C15F3C] mb-4">Act and Rules</h3>
                    <div 
                      className="prose text-black max-w-none text-[15px] leading-relaxed [&>ul]:list-disc [&>ul]:pl-5 [&>ul>li]:mb-2"
                      dangerouslySetInnerHTML={{ __html: schemeData["act and rules"] }}
                    />
                  </div>
                )}
              </div>
            </>
          ) : (
            <>
              <h2 className="text-3xl font-bold text-[#2F2E2B] mb-8">About Government Schemes</h2>
              <div className="space-y-6 text-[#6F6B63] leading-relaxed">
                <p>
                  The Government of India and various state governments offer attractive schemes, subsidies, and incentives to promote entrepreneurship and innovation.
                </p>
                <p>
                  Through the National Single Window System, identifying relevant schemes for your business category and sector has become significantly easier. Our platform helps you navigate these opportunities effectively.
                </p>
                <p className="font-medium text-[#C15F3C]">
                  Please select a scheme from the "Government Schemes" menu above to view specific details.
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
