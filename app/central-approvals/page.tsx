"use client";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import { FiSearch, FiChevronLeft, FiChevronRight } from "react-icons/fi";
import { useState, useEffect } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";

const COCKPIT_URL = process.env.NEXT_PUBLIC_COCKPIT_URL;
const TOKEN = process.env.NEXT_PUBLIC_COCKPIT_API_KEY;



export default function CentralApprovals() {
  const router = useRouter();
  const [approvals, setApprovals] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedMinistry, setSelectedMinistry] = useState<string | null>(null);
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 6;

  const slugify = (text: string) => {
    return text.toLowerCase().replace(/[^a-z0-9]+/g, '-');
  };

  useEffect(() => {
    async function fetchApprovals() {
      try {
        const url = `${COCKPIT_URL}/api/content/items/centralapproval?token=${TOKEN}`;
        const res = await fetch(url, { cache: "no-store" });
        const json = await res.json();
        
        // Handle both direct array and {entries: []} response formats
        const items = Array.isArray(json) ? json : (json.entries || []);
        if (items) {
          // Rebrand all content from IndiaFilings to DoStartup
          const cleanItems = JSON.parse(JSON.stringify(items).replace(/IndiaFilings/gi, "DoStartup"));
          setApprovals(cleanItems);
        }
      } catch (error) {
        console.error("Error fetching approvals:", error);
      } finally {
        setLoading(false);
      }
    }
    fetchApprovals();
  }, []);

  const filteredApprovals = approvals.filter((approval) => {
    const title = approval.title || "";
    const description = approval.description || approval.description1 || "";
    let ministry = approval.category || approval.ministry || "";
    if (typeof ministry === "string") ministry = ministry.trim();

    const matchesSearch =
      title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      description.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesMinistry =
      !selectedMinistry || ministry === selectedMinistry;
    return matchesSearch && matchesMinistry;
  });

  const totalPages = Math.ceil(filteredApprovals.length / itemsPerPage);
  const paginatedApprovals = filteredApprovals.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  );

  // Dynamic Ministries Count
  const dynamicMinistries = approvals.reduce((acc: any, curr: any) => {
    let m = curr.category || curr.ministry || "Other";
    if (typeof m === "string") m = m.trim();
    acc[m] = (acc[m] || 0) + 1;
    return acc;
  }, {});

  const ministryList = Object.entries(dynamicMinistries).map(([name, count]) => ({
    name,
    count: count as number,
  })).sort((a, b) => b.count - a.count);

  return (
    <main className="min-h-screen bg-[#F4F3EE]">
      <Navbar />

      {/* Hero Section */}
      <section className="bg-[#F4F3EE] pt-8 pb-4">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="bg-[#C15F3C] rounded-3xl p-8 md:p-12 shadow-xl shadow-[#C15F3C]/20">
            <h1 className="text-4xl md:text-5xl font-bold mb-3 text-white tracking-tight">Central Approvals</h1>
            <p className="text-white/90 text-lg md:text-xl font-medium">
              Issued by Ministries of Govt. of India
            </p>
          </div>
        </div>
      </section>

      {/* Search Bar */}
      <section className="bg-[#F4F3EE] border-b border-[#E5E2DA] py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="relative">
            <FiSearch className="absolute left-4 top-1/2 -translate-y-1/2 text-[#B1ADA1] w-5 h-5" />
            <input
              type="text"
              placeholder="Search for Approvals and Registrations"
              value={searchQuery}
              onChange={(e) => {
                setSearchQuery(e.target.value);
                setCurrentPage(1);
              }}
              className="w-full pl-12 pr-6 py-4 border border-[#E5E2DA] rounded-xl focus:outline-none focus:ring-2 focus:ring-[#C15F3C] text-[#2F2E2B] placeholder-[#B1ADA1]"
            />
          </div>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="flex gap-8">
            {/* Sidebar Filters */}
            <div className="w-64 flex-shrink-0">
              <div className="bg-[#F4F3EE] rounded-xl border border-[#E5E2DA] p-6 sticky top-24 max-h-[calc(100vh-120px)] overflow-y-auto scrollbar-hide">
                <h3 className="text-lg font-bold text-[#2F2E2B] mb-6 flex items-center gap-2">
                  <FiSearch className="w-5 h-5 text-[#C15F3C]" />
                  FILTERS
                </h3>

                {/* Ministries */}
                <div className="mb-8">
                  <h4 className="font-semibold text-[#2F2E2B] mb-4 text-sm uppercase tracking-wide">
                    Ministries
                  </h4>
                  <div className="space-y-3">
                    {ministryList.map((ministry) => (
                      <label
                        key={ministry.name}
                        className="flex items-center gap-3 cursor-pointer group"
                      >
                        <input
                          type="checkbox"
                          checked={selectedMinistry === ministry.name}
                          onChange={() =>
                            setSelectedMinistry(
                              selectedMinistry === ministry.name
                                ? null
                                : ministry.name
                            )
                          }
                          className="w-5 h-5 rounded border-[#E5E2DA] text-[#C15F3C] cursor-pointer accent-[#C15F3C]"
                        />
                        <span className="text-sm text-[#6F6B63] group-hover:text-[#2F2E2B] transition-colors flex-1">
                          {ministry.name}
                        </span>
                        <span className="text-xs bg-[#F4F3EE] text-[#9D9690] px-2 py-1 rounded font-medium">
                          {ministry.count}
                        </span>
                      </label>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Main Content Grid */}
            <div className="flex-1">
              <div className="mb-6">
                <p className="text-[#6F6B63] font-medium">
                  <span className="font-bold text-[#2F2E2B]">
                    {filteredApprovals.length}
                  </span>{" "}
                  Approvals Found
                </p>
              </div>

              {/* Approval Cards Grid */}
              {loading ? (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
                  {[...Array(6)].map((_, i) => (
                    <div key={i} className="bg-white rounded-lg border border-[#E5E2DA] p-6 h-[200px] animate-pulse">
                      <div className="h-2 bg-gray-100 rounded w-1/4 mb-4"></div>
                      <div className="h-4 bg-gray-100 rounded w-3/4 mb-4"></div>
                      <div className="h-3 bg-gray-100 rounded w-full mb-2"></div>
                      <div className="h-3 bg-gray-100 rounded w-5/6"></div>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
                  {paginatedApprovals.map((approval, idx) => (
                    <div
                      key={idx}
                      onClick={() => router.push(`/central-approvals/${slugify(approval.title)}`)}
                      className="relative bg-white rounded-lg border border-[#E5E2DA] p-6 hover:bg-[#C15F3C] hover:shadow-xl transition-all duration-300 group cursor-pointer min-h-[200px] flex flex-col"
                    >
                      <p className="text-[#C15F3C] group-hover:text-white/90 text-[10px] font-bold uppercase tracking-wider mb-2 transition-colors">
                        {(approval.category || approval.ministry || "").trim()}
                      </p>
                      <h3 className="text-[#2F2E2B] group-hover:text-white font-bold text-base mb-3 transition-colors line-clamp-2 leading-snug">
                        {approval.title}
                      </h3>
                      
                      <p className="text-[#6F6B63] group-hover:hidden text-sm line-clamp-3 transition-all">
                        {(approval.description || approval.description1 || "").replace(/<a\b[^>]*>(.*?)<\/a>/gi, '$1').replace(/<[^>]*>/g, '')}
                      </p>

                      {/* Hover Actions */}
                      <div className="mt-auto pt-4 opacity-0 group-hover:opacity-100 flex items-center gap-3 transition-all duration-300">
                        <div className="px-4 py-2 bg-white text-[#C15F3C] text-[11px] font-bold rounded shadow-sm hover:bg-gray-100 transition-colors whitespace-nowrap">
                          View details
                        </div>
                        <a 
                          href="/login"
                          onClick={(e) => {
                            e.stopPropagation();
                          }}
                          className="px-4 py-2 border border-white text-white text-[11px] font-bold rounded hover:bg-white/10 transition-colors whitespace-nowrap uppercase tracking-wider"
                        >
                          ADD TO DASHBOARD
                        </a>
                      </div>
                    </div>
                  ))}
                </div>
              )}

              {/* Pagination */}
              {totalPages > 1 && (
                <div className="flex items-center justify-center gap-4 mb-12">
                  <button
                    onClick={() => setCurrentPage(Math.max(1, currentPage - 1))}
                    disabled={currentPage === 1}
                    className="flex items-center gap-2 px-4 py-2 rounded-lg border border-[#E5E2DA] text-[#C15F3C] hover:bg-[#F4F3EE] disabled:opacity-50 disabled:cursor-not-allowed transition-all"
                  >
                    <FiChevronLeft className="w-4 h-4" />
                    PREV
                  </button>

                  <div className="flex gap-2">
                    {Array.from({ length: totalPages }, (_, i) => i + 1).map(
                      (page) => (
                        <button
                          key={page}
                          onClick={() => setCurrentPage(page)}
                          className={`w-10 h-10 rounded-lg font-semibold transition-all ${
                            currentPage === page
                              ? "bg-[#C15F3C] text-white"
                              : "border border-[#E5E2DA] text-[#2F2E2B] hover:border-[#C15F3C]"
                          }`}
                        >
                          {page}
                        </button>
                      )
                    )}
                  </div>

                  <button
                    onClick={() =>
                      setCurrentPage(Math.min(totalPages, currentPage + 1))
                    }
                    disabled={currentPage === totalPages}
                    className="flex items-center gap-2 px-4 py-2 rounded-lg border border-[#E5E2DA] text-[#C15F3C] hover:bg-[#F4F3EE] disabled:opacity-50 disabled:cursor-not-allowed transition-all"
                  >
                    NEXT
                    <FiChevronRight className="w-4 h-4" />
                  </button>
                </div>
              )}

              {/* CTA Section */}
              <div className="bg-gradient-to-r from-[#C15F3C]/10 to-[#C15F3C]/5 border-2 border-[#C15F3C] rounded-xl p-8 text-center">
                <h3 className="text-xl font-bold text-[#2F2E2B] mb-2">
                  Don't know which approvals you need?
                </h3>
                <p className="text-[#6F6B63] mb-6">
                  Answer a few simple questions and we will guide you
                </p>
                <button className="px-8 py-3 bg-[#C15F3C] text-white rounded-xl font-semibold hover:bg-[#A94E30] transition-all">
                  Know Your Approvals
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
