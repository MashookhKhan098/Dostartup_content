"use client";

import { useState, useEffect } from "react";
import { useParams, useRouter } from "next/navigation";
import Navbar from "../../components/Navbar";
import Footer from "../../components/Footer";
import { CheckCircle, FileText, Users, BookOpen, ExternalLink, Plus, ArrowLeft } from "lucide-react";

const COCKPIT_URL = process.env.NEXT_PUBLIC_COCKPIT_URL;
const TOKEN = process.env.NEXT_PUBLIC_COCKPIT_API_KEY;

export default function ApprovalDetailsPage() {
  const params = useParams();
  const router = useRouter();
  const slug = params.slug as string;
  
  const [data, setData] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [approvalInfo, setApprovalInfo] = useState<any>(null);

  useEffect(() => {
    async function init() {
      try {
        // Fetch all approvals to find the one matching the slug
        const listUrl = `${COCKPIT_URL}/api/content/items/centralapproval?token=${TOKEN}`;
        const listRes = await fetch(listUrl, { cache: "no-store" });
        const listJson = await listRes.json();
        
        const items = Array.isArray(listJson) ? listJson : (listJson.entries || []);
        
        if (items) {
          // Rebrand all content from IndiaFilings to DoStartup
          const cleanItems = JSON.parse(JSON.stringify(items).replace(/IndiaFilings/gi, "DoStartup"));
          
          const found = cleanItems.find((a: any) => 
            (a.title || "").toLowerCase().replace(/[^a-z0-9]+/g, '-') === slug
          );
          
          if (found) {
            setApprovalInfo(found);
            setData(found); 
          }
        }
      } catch (error) {
        console.error("Error initializing approval details:", error);
      } finally {
        setLoading(false);
      }
    }
    
    if (slug) {
      init();
    }
  }, [slug]);

  if (loading) {
    return (
      <main className="min-h-screen bg-[#F4F3EE]">
        <Navbar />
        <div className="max-w-7xl mx-auto px-4 py-20 text-center">
          <div className="w-12 h-12 border-4 border-[#C15F3C] border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-[#6F6B63]">Loading details...</p>
        </div>
        <Footer />
      </main>
    );
  }

  if (!approvalInfo) {
    return (
      <main className="min-h-screen bg-[#F4F3EE]">
        <Navbar />
        <div className="max-w-7xl mx-auto px-4 py-20 text-center">
          <h2 className="text-2xl font-bold text-[#2F2E2B] mb-4">Approval Not Found</h2>
          <button 
            onClick={() => router.push("/central-approvals")}
            className="text-[#C15F3C] hover:underline flex items-center justify-center gap-2 mx-auto"
          >
            <ArrowLeft className="w-4 h-4" /> Back to Central Approvals
          </button>
        </div>
        <Footer />
      </main>
    );
  }

  const tabs = [
    { id: 0, label: data?.tile1 || "About this Approval", icon: <FileText className="w-4 h-4" /> },
    { id: 1, label: data?.tile2 || "Who Can Apply", icon: <Users className="w-4 h-4" /> },
    { id: 2, label: data?.tile3 || "Documents Required", icon: <BookOpen className="w-4 h-4" /> },
    { id: 3, label: data?.tile4 || "Acts and Rules", icon: <ExternalLink className="w-4 h-4" /> },
  ];

  const descriptions = [
    (data?.description1 || approvalInfo.description || "").replace(/<a\b[^>]*>(.*?)<\/a>/gi, '$1'),
    (data?.description2 || "Information not available for this section yet.").replace(/<a\b[^>]*>(.*?)<\/a>/gi, '$1'),
    (data?.description3 || "Information not available for this section yet.").replace(/<a\b[^>]*>(.*?)<\/a>/gi, '$1'),
    (data?.description4 || "Information not available for this section yet.").replace(/<a\b[^>]*>(.*?)<\/a>/gi, '$1'),
  ];

  return (
    <main className="min-h-screen bg-[#F4F3EE]">
      <Navbar />

      {/* Breadcrumbs / Back button */}
      <div className="bg-[#F4F3EE] pt-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <button 
            onClick={() => router.push("/central-approvals")}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-white border border-[#E5E2DA] text-[#6F6B63] text-sm font-bold hover:border-[#C15F3C] hover:text-[#C15F3C] hover:shadow-lg hover:shadow-[#C15F3C]/10 transition-all duration-300"
          >
            <ArrowLeft className="w-4 h-4" /> Back to Central Approvals
          </button>
        </div>
      </div>

      {/* Hero Section */}
      <section className="bg-[#F4F3EE] pt-8 pb-4">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="bg-[#C15F3C] rounded-3xl p-8 md:p-12 shadow-xl shadow-[#C15F3C]/20">
            <div className="space-y-4">
              <div className="inline-flex items-center gap-2 bg-white/20 border border-white/30 rounded-full px-3 py-1">
                <div className="w-2 h-2 bg-white rounded-full" />
                <span className="text-xs font-bold text-white uppercase tracking-widest">
                  {(approvalInfo.category || approvalInfo.ministry || "").trim()}
                </span>
              </div>
              <h1 className="text-3xl md:text-5xl font-bold max-w-4xl text-white tracking-tight">{approvalInfo.title}</h1>
            </div>
          </div>
        </div>
      </section>

      {/* Content Section */}
      <section className="py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="flex flex-col lg:flex-row gap-8">
            
            {/* Main Content Area */}
            <div className="flex-1 space-y-12">
              {tabs.map((tab, idx) => (
                <div 
                  key={tab.id}
                  id={`section-${tab.id}`}
                  className="bg-white rounded-3xl border border-[#E5E2DA] p-8 md:p-10 shadow-sm"
                >
                  <h2 className="text-2xl font-bold text-[#2F2E2B] mb-6 flex items-center gap-3">
                    <span className="w-1.5 h-8 bg-[#C15F3C] rounded-full"></span>
                    {tab.label}
                  </h2>
                  
                  <div className="prose prose-orange max-w-none">
                    <div 
                      className="text-[#6F6B63] leading-relaxed text-lg"
                      dangerouslySetInnerHTML={{ __html: descriptions[idx] }}
                    />
                  </div>

                  {/* Special Documents Grid (Only in Documents section) */}
                  {idx === 2 && data?.documents && Array.isArray(data.documents) && data.documents.length > 0 && (
                    <div className="mt-12 space-y-6 pt-8 border-t border-[#F4F3EE]">
                      <h3 className="text-xl font-bold text-[#2F2E2B]">Required Document Checklist</h3>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        {data.documents.map((doc: any, i: number) => (
                          <div
                            key={i}
                            className="flex items-center gap-4 p-5 bg-[#F9F8F6] rounded-2xl border border-[#E5E2DA] group hover:border-[#C15F3C] transition-all"
                          >
                            <div className="w-10 h-10 rounded-full bg-white border border-[#E5E2DA] flex items-center justify-center text-green-600 group-hover:bg-[#C15F3C] group-hover:text-white transition-all">
                              <CheckCircle className="w-5 h-5" />
                            </div>
                            <span className="text-[#2F2E2B] font-semibold">
                              {typeof doc === 'string' ? doc : doc.value}
                            </span>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              ))}
            </div>

            {/* Sidebar Sticky Panel */}
            <div className="lg:w-[350px]">
              <div className="sticky top-24 space-y-6">
                
                {/* Action Card */}
                <div className="bg-white rounded-3xl border border-[#E5E2DA] overflow-hidden shadow-sm">
                  <div className="bg-gradient-to-r from-[#C15F3C] to-[#A94E30] p-6 text-white text-center">
                    <p className="text-white/80 text-xs font-bold uppercase tracking-widest mb-1">Application Fee</p>
                    <h3 className="text-2xl font-bold">{data?.fee || "Variable fee"}</h3>
                  </div>
                  <div className="p-6 space-y-6">
                    <div className="space-y-4">
                      <div className="flex items-center justify-between py-2 border-b border-[#F4F3EE]">
                        <span className="text-[#6F6B63] text-sm font-medium">Validity</span>
                        <span className="font-bold text-[#2F2E2B] text-sm">{data?.validity || "1 year"}</span>
                      </div>
                      <div className="flex items-center justify-between py-2 border-b border-[#F4F3EE]">
                        <span className="text-[#6F6B63] text-sm font-medium leading-tight">Can be applied through NSWS</span>
                        <span className="font-bold text-[#C15F3C] text-sm">Yes</span>
                      </div>
                    </div>

                    <a 
                      href="/login"
                      className="w-full bg-[#C15F3C] text-white font-bold py-4 rounded-2xl flex items-center justify-center gap-3 hover:bg-[#A94E30] transition-all shadow-xl shadow-[#C15F3C]/20 active:scale-[0.98]"
                    >
                      <Plus className="w-5 h-5" />
                      ADD TO DASHBOARD
                    </a>
                  </div>
                </div>

              </div>
            </div>

          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
