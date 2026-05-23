"use client";

import React, { useState, useEffect, useRef } from "react";
import Image from "next/image";
import FileLimitModal from "../components/FileLimitModal";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import {
  fetchTestimonials,
  fetchTestimonialVideos,
  fetchJobs,
  fetchJoinUsItems,
  Testimonial,
  TestimonialVideo,
} from "@/lib/cockpit";

// ── Types ─────────────────────────────────────────────────────────────────────

interface JobItem {
  id: string;
  jobId?: string;
  title: string;
  domain: string;
  type: "intern" | "job" | "volunteer";
  imageUrl?: string;
  description: string;
  eligibility?: string;
  growthPath?: string;
  workMode?: string;
  fileUrl?: string;
}

interface JoinUsItem {
  id: string;
  title: string;
  description?: string;
  imageUrl: string;
  role?: string;
}

// ── Country Codes ─────────────────────────────────────────────────────────────

const COUNTRY_CODES = [
  { flag: "🇦🇫", dial: "+93", name: "Afghanistan" },
  { flag: "🇦🇱", dial: "+355", name: "Albania" },
  { flag: "🇩🇿", dial: "+213", name: "Algeria" },
  { flag: "🇦🇩", dial: "+376", name: "Andorra" },
  { flag: "🇦🇴", dial: "+244", name: "Angola" },
  { flag: "🇦🇬", dial: "+1-268", name: "Antigua & Barbuda" },
  { flag: "🇦🇷", dial: "+54", name: "Argentina" },
  { flag: "🇦🇲", dial: "+374", name: "Armenia" },
  { flag: "🇦🇺", dial: "+61", name: "Australia" },
  { flag: "🇦🇹", dial: "+43", name: "Austria" },
  { flag: "🇦🇿", dial: "+994", name: "Azerbaijan" },
  { flag: "🇧🇸", dial: "+1-242", name: "Bahamas" },
  { flag: "🇧🇭", dial: "+973", name: "Bahrain" },
  { flag: "🇧🇩", dial: "+880", name: "Bangladesh" },
  { flag: "🇧🇧", dial: "+1-246", name: "Barbados" },
  { flag: "🇧🇾", dial: "+375", name: "Belarus" },
  { flag: "🇧🇪", dial: "+32", name: "Belgium" },
  { flag: "🇧🇿", dial: "+501", name: "Belize" },
  { flag: "🇧🇯", dial: "+229", name: "Benin" },
  { flag: "🇧🇹", dial: "+975", name: "Bhutan" },
  { flag: "🇧🇴", dial: "+591", name: "Bolivia" },
  { flag: "🇧🇦", dial: "+387", name: "Bosnia & Herzegovina" },
  { flag: "🇧🇼", dial: "+267", name: "Botswana" },
  { flag: "🇧🇷", dial: "+55", name: "Brazil" },
  { flag: "🇧🇳", dial: "+673", name: "Brunei" },
  { flag: "🇧🇬", dial: "+359", name: "Bulgaria" },
  { flag: "🇧🇫", dial: "+226", name: "Burkina Faso" },
  { flag: "🇧🇮", dial: "+257", name: "Burundi" },
  { flag: "🇰🇭", dial: "+855", name: "Cambodia" },
  { flag: "🇨🇲", dial: "+237", name: "Cameroon" },
  { flag: "🇨🇦", dial: "+1", name: "Canada" },
  { flag: "🇨🇻", dial: "+238", name: "Cape Verde" },
  { flag: "🇨🇫", dial: "+236", name: "Central African Republic" },
  { flag: "🇹🇩", dial: "+235", name: "Chad" },
  { flag: "🇨🇱", dial: "+56", name: "Chile" },
  { flag: "🇨🇳", dial: "+86", name: "China" },
  { flag: "🇨🇴", dial: "+57", name: "Colombia" },
  { flag: "🇰🇲", dial: "+269", name: "Comoros" },
  { flag: "🇨🇩", dial: "+243", name: "Congo (DRC)" },
  { flag: "🇨🇬", dial: "+242", name: "Congo (Republic)" },
  { flag: "🇨🇷", dial: "+506", name: "Costa Rica" },
  { flag: "🇨🇮", dial: "+225", name: "Côte d'Ivoire" },
  { flag: "🇭🇷", dial: "+385", name: "Croatia" },
  { flag: "🇨🇺", dial: "+53", name: "Cuba" },
  { flag: "🇨🇾", dial: "+357", name: "Cyprus" },
  { flag: "🇨🇿", dial: "+420", name: "Czech Republic" },
  { flag: "🇩🇰", dial: "+45", name: "Denmark" },
  { flag: "🇩🇯", dial: "+253", name: "Djibouti" },
  { flag: "🇩🇲", dial: "+1-767", name: "Dominica" },
  { flag: "🇩🇴", dial: "+1-809", name: "Dominican Republic" },
  { flag: "🇪🇨", dial: "+593", name: "Ecuador" },
  { flag: "🇪🇬", dial: "+20", name: "Egypt" },
  { flag: "🇸🇻", dial: "+503", name: "El Salvador" },
  { flag: "🇬🇶", dial: "+240", name: "Equatorial Guinea" },
  { flag: "🇪🇷", dial: "+291", name: "Eritrea" },
  { flag: "🇪🇪", dial: "+372", name: "Estonia" },
  { flag: "🇸🇿", dial: "+268", name: "Eswatini" },
  { flag: "🇪🇹", dial: "+251", name: "Ethiopia" },
  { flag: "🇫🇯", dial: "+679", name: "Fiji" },
  { flag: "🇫🇮", dial: "+358", name: "Finland" },
  { flag: "🇫🇷", dial: "+33", name: "France" },
  { flag: "🇬🇦", dial: "+241", name: "Gabon" },
  { flag: "🇬🇲", dial: "+220", name: "Gambia" },
  { flag: "🇬🇪", dial: "+995", name: "Georgia" },
  { flag: "🇩🇪", dial: "+49", name: "Germany" },
  { flag: "🇬🇭", dial: "+233", name: "Ghana" },
  { flag: "🇬🇷", dial: "+30", name: "Greece" },
  { flag: "🇬🇩", dial: "+1-473", name: "Grenada" },
  { flag: "🇬🇹", dial: "+502", name: "Guatemala" },
  { flag: "🇬🇳", dial: "+224", name: "Guinea" },
  { flag: "🇬🇼", dial: "+245", name: "Guinea-Bissau" },
  { flag: "🇬🇾", dial: "+592", name: "Guyana" },
  { flag: "🇭🇹", dial: "+509", name: "Haiti" },
  { flag: "🇭🇳", dial: "+504", name: "Honduras" },
  { flag: "🇭🇺", dial: "+36", name: "Hungary" },
  { flag: "🇮🇸", dial: "+354", name: "Iceland" },
  { flag: "🇮🇳", dial: "+91", name: "India" },
  { flag: "🇮🇩", dial: "+62", name: "Indonesia" },
  { flag: "🇮🇷", dial: "+98", name: "Iran" },
  { flag: "🇮🇶", dial: "+964", name: "Iraq" },
  { flag: "🇮🇪", dial: "+353", name: "Ireland" },
  { flag: "🇮🇱", dial: "+972", name: "Israel" },
  { flag: "🇮🇹", dial: "+39", name: "Italy" },
  { flag: "🇯🇲", dial: "+1-876", name: "Jamaica" },
  { flag: "🇯🇵", dial: "+81", name: "Japan" },
  { flag: "🇯🇴", dial: "+962", name: "Jordan" },
  { flag: "🇰🇿", dial: "+7", name: "Kazakhstan" },
  { flag: "🇰🇪", dial: "+254", name: "Kenya" },
  { flag: "🇰🇮", dial: "+686", name: "Kiribati" },
  { flag: "🇰🇼", dial: "+965", name: "Kuwait" },
  { flag: "🇰🇬", dial: "+996", name: "Kyrgyzstan" },
  { flag: "🇱🇦", dial: "+856", name: "Laos" },
  { flag: "🇱🇻", dial: "+371", name: "Latvia" },
  { flag: "🇱🇧", dial: "+961", name: "Lebanon" },
  { flag: "🇱🇸", dial: "+266", name: "Lesotho" },
  { flag: "🇱🇷", dial: "+231", name: "Liberia" },
  { flag: "🇱🇾", dial: "+218", name: "Libya" },
  { flag: "🇱🇮", dial: "+423", name: "Liechtenstein" },
  { flag: "🇱🇹", dial: "+370", name: "Lithuania" },
  { flag: "🇱🇺", dial: "+352", name: "Luxembourg" },
  { flag: "🇲🇬", dial: "+261", name: "Madagascar" },
  { flag: "🇲🇼", dial: "+265", name: "Malawi" },
  { flag: "🇲🇾", dial: "+60", name: "Malaysia" },
  { flag: "🇲🇻", dial: "+960", name: "Maldives" },
  { flag: "🇲🇱", dial: "+223", name: "Mali" },
  { flag: "🇲🇹", dial: "+356", name: "Malta" },
  { flag: "🇲🇭", dial: "+692", name: "Marshall Islands" },
  { flag: "🇲🇷", dial: "+222", name: "Mauritania" },
  { flag: "🇲🇺", dial: "+230", name: "Mauritius" },
  { flag: "🇲🇽", dial: "+52", name: "Mexico" },
  { flag: "🇫🇲", dial: "+691", name: "Micronesia" },
  { flag: "🇲🇩", dial: "+373", name: "Moldova" },
  { flag: "🇲🇨", dial: "+377", name: "Monaco" },
  { flag: "🇲🇳", dial: "+976", name: "Mongolia" },
  { flag: "🇲🇪", dial: "+382", name: "Montenegro" },
  { flag: "🇲🇦", dial: "+212", name: "Morocco" },
  { flag: "🇲🇿", dial: "+258", name: "Mozambique" },
  { flag: "🇲🇲", dial: "+95", name: "Myanmar" },
  { flag: "🇳🇦", dial: "+264", name: "Namibia" },
  { flag: "🇳🇷", dial: "+674", name: "Nauru" },
  { flag: "🇳🇵", dial: "+977", name: "Nepal" },
  { flag: "🇳🇱", dial: "+31", name: "Netherlands" },
  { flag: "🇳🇿", dial: "+64", name: "New Zealand" },
  { flag: "🇳🇮", dial: "+505", name: "Nicaragua" },
  { flag: "🇳🇪", dial: "+227", name: "Niger" },
  { flag: "🇳🇬", dial: "+234", name: "Nigeria" },
  { flag: "🇰🇵", dial: "+850", name: "North Korea" },
  { flag: "🇲🇰", dial: "+389", name: "North Macedonia" },
  { flag: "🇳🇴", dial: "+47", name: "Norway" },
  { flag: "🇴🇲", dial: "+968", name: "Oman" },
  { flag: "🇵🇰", dial: "+92", name: "Pakistan" },
  { flag: "🇵🇼", dial: "+680", name: "Palau" },
  { flag: "🇵🇸", dial: "+970", name: "Palestine" },
  { flag: "🇵🇦", dial: "+507", name: "Panama" },
  { flag: "🇵🇬", dial: "+675", name: "Papua New Guinea" },
  { flag: "🇵🇾", dial: "+595", name: "Paraguay" },
  { flag: "🇵🇪", dial: "+51", name: "Peru" },
  { flag: "🇵🇭", dial: "+63", name: "Philippines" },
  { flag: "🇵🇱", dial: "+48", name: "Poland" },
  { flag: "🇵🇹", dial: "+351", name: "Portugal" },
  { flag: "🇶🇦", dial: "+974", name: "Qatar" },
  { flag: "🇷🇴", dial: "+40", name: "Romania" },
  { flag: "🇷🇺", dial: "+7", name: "Russia" },
  { flag: "🇷🇼", dial: "+250", name: "Rwanda" },
  { flag: "🇰🇳", dial: "+1-869", name: "Saint Kitts & Nevis" },
  { flag: "🇱🇨", dial: "+1-758", name: "Saint Lucia" },
  { flag: "🇻🇨", dial: "+1-784", name: "Saint Vincent" },
  { flag: "🇼🇸", dial: "+685", name: "Samoa" },
  { flag: "🇸🇲", dial: "+378", name: "San Marino" },
  { flag: "🇸🇹", dial: "+239", name: "São Tomé & Príncipe" },
  { flag: "🇸🇦", dial: "+966", name: "Saudi Arabia" },
  { flag: "🇸🇳", dial: "+221", name: "Senegal" },
  { flag: "🇷🇸", dial: "+381", name: "Serbia" },
  { flag: "🇸🇨", dial: "+248", name: "Seychelles" },
  { flag: "🇸🇱", dial: "+232", name: "Sierra Leone" },
  { flag: "🇸🇬", dial: "+65", name: "Singapore" },
  { flag: "🇸🇰", dial: "+421", name: "Slovakia" },
  { flag: "🇸🇮", dial: "+386", name: "Slovenia" },
  { flag: "🇸🇧", dial: "+677", name: "Solomon Islands" },
  { flag: "🇸🇴", dial: "+252", name: "Somalia" },
  { flag: "🇿🇦", dial: "+27", name: "South Africa" },
  { flag: "🇰🇷", dial: "+82", name: "South Korea" },
  { flag: "🇸🇸", dial: "+211", name: "South Sudan" },
  { flag: "🇪🇸", dial: "+34", name: "Spain" },
  { flag: "🇱🇰", dial: "+94", name: "Sri Lanka" },
  { flag: "🇸🇩", dial: "+249", name: "Sudan" },
  { flag: "🇸🇷", dial: "+597", name: "Suriname" },
  { flag: "🇸🇪", dial: "+46", name: "Sweden" },
  { flag: "🇨🇭", dial: "+41", name: "Switzerland" },
  { flag: "🇸🇾", dial: "+963", name: "Syria" },
  { flag: "🇹🇼", dial: "+886", name: "Taiwan" },
  { flag: "🇹🇯", dial: "+992", name: "Tajikistan" },
  { flag: "🇹🇿", dial: "+255", name: "Tanzania" },
  { flag: "🇹🇭", dial: "+66", name: "Thailand" },
  { flag: "🇹🇱", dial: "+670", name: "Timor-Leste" },
  { flag: "🇹🇬", dial: "+228", name: "Togo" },
  { flag: "🇹🇴", dial: "+676", name: "Tonga" },
  { flag: "🇹🇹", dial: "+1-868", name: "Trinidad & Tobago" },
  { flag: "🇹🇳", dial: "+216", name: "Tunisia" },
  { flag: "🇹🇷", dial: "+90", name: "Turkey" },
  { flag: "🇹🇲", dial: "+993", name: "Turkmenistan" },
  { flag: "🇹🇻", dial: "+688", name: "Tuvalu" },
  { flag: "🇺🇬", dial: "+256", name: "Uganda" },
  { flag: "🇺🇦", dial: "+380", name: "Ukraine" },
  { flag: "🇦🇪", dial: "+971", name: "United Arab Emirates" },
  { flag: "🇬🇧", dial: "+44", name: "United Kingdom" },
  { flag: "🇺🇸", dial: "+1", name: "United States" },
  { flag: "🇺🇾", dial: "+598", name: "Uruguay" },
  { flag: "🇺🇿", dial: "+998", name: "Uzbekistan" },
  { flag: "🇻🇺", dial: "+678", name: "Vanuatu" },
  { flag: "🇻🇦", dial: "+379", name: "Vatican City" },
  { flag: "🇻🇪", dial: "+58", name: "Venezuela" },
  { flag: "🇻🇳", dial: "+84", name: "Vietnam" },
  { flag: "🇾🇪", dial: "+967", name: "Yemen" },
  { flag: "🇿🇲", dial: "+260", name: "Zambia" },
  { flag: "🇿🇼", dial: "+263", name: "Zimbabwe" },
];

// ── Helper ────────────────────────────────────────────────────────────────────

function formatWorkMode(wm: unknown): string {
  if (!wm) return "";
  const s = Array.isArray(wm) ? wm.join(", ") : String(wm);
  return s
    .replace(/([a-z])-([A-Z])/g, "$1, $2")
    .replace(/([a-z])([A-Z])/g, "$1, $2")
    .replace(/[/|;]+/g, ", ")
    .replace(/,\s*,/g, ", ")
    .trim();
}

function formatJobDescription(text: string): string {
  if (!text) return "";
  if (/<[a-z][\s\S]*>/i.test(text)) return text;
  return text
    .split(/\n/)
    .map((line) => {
      const trimmed = line.trim();
      if (!trimmed) return "";
      const isHeading =
        (trimmed.length < 50 && trimmed.endsWith(":")) ||
        (trimmed.length > 3 && trimmed.length < 50 && /^[A-Z\s&]{3,}$/.test(trimmed));
      if (isHeading) {
        return `<h4 class="text-gray-900 font-bold text-lg mt-6 mb-3 border-l-4 border-[#C15F3C] pl-3">${trimmed.replace(/:$/, "")}</h4>`;
      }
      return `<p class="mb-3">${trimmed}</p>`;
    })
    .join("");
}

// ── Carousel fallback slides ──────────────────────────────────────────────────

const FALLBACK_SLIDES: JoinUsItem[] = [
  {
    id: "s1",
    title: "Build Exceptional Products",
    description: "Join our team of experts driving innovation and growth at doStartup.",
    imageUrl: "/images/1.jpg",
    role: "Jobs",
  },
  {
    id: "s2",
    title: "Technical Excellence",
    description: "Shape the future of business services and provide expert solutions.",
    imageUrl: "/images/2.jpeg",
    role: "Jobs",
  },
  {
    id: "s3",
    title: "Learn & Grow",
    description: "Intern with doStartup and gain hands-on experience in one of India's fastest-growing firms.",
    imageUrl: "/images/3.jpeg",
    role: "Internship",
  },
];

// Removed static TESTIMONIALS array – will be fetched from Cockpit CMS
// Placeholder; actual testimonials will be stored in state

const GALLERY_LEFT = ["/images/1.jpg", "/images/2.jpeg", "/images/3.jpeg"];
const GALLERY_RIGHT = ["/images/4.jpg", "/images/5.jpeg", "/images/1.jpg"];

// ── OppCard ───────────────────────────────────────

interface OppCardProps {
  title: string;
  meta: string;
  idBadge?: string | undefined;
  shareId: string;
  onViewJD: () => void;
  onApply: () => void;
}

function OppCard({ title, meta, idBadge, shareId, onViewJD, onApply }: OppCardProps) {
  const [copied, setCopied] = useState(false);

  const getShareUrl = () =>
    `${window.location.origin}${window.location.pathname}?job=${shareId}`;

  const handleNativeShare = async () => {
    const url = getShareUrl();
    if (typeof navigator.share === "function") {
      try {
        await navigator.share({ title: `Opportunity at doStartup: ${title}`, url });
      } catch {
        // user cancelled — no action needed
      }
    } else {
      navigator.clipboard.writeText(url).then(() => {
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
      }).catch(() => {});
    }
  };

  const handleEmail = () => {
    window.open(
      `mailto:?subject=${encodeURIComponent(title)}&body=${encodeURIComponent(`Check out this opportunity at doStartup: ${getShareUrl()}`)}`
    );
  };

  const handleLinkedIn = () => {
    window.open(`https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(getShareUrl())}`);
  };

  const handleWhatsApp = () => {
    window.open(`https://wa.me/?text=${encodeURIComponent(`${title} — doStartup: ${getShareUrl()}`)}`);
  };

  return (
    <div className="bg-white border border-gray-100 hover:border-pink-200 rounded-xl px-5 py-4 transition-all hover:shadow-sm">
      {/* Row 1: Title + ID (left) | Buttons (right) */}
      <div className="flex items-center justify-between gap-3 mb-1.5">
        <div className="flex items-center gap-2 min-w-0 flex-1">
          <h3 className="text-[15px] font-bold text-gray-900 leading-tight truncate">{title}</h3>
          {idBadge && (
            <span className="text-[11px] font-bold text-[#C15F3C] bg-orange-50 border border-orange-100 px-2 py-0.5 rounded shrink-0">
              {idBadge}
            </span>
          )}
        </div>
        <div className="flex items-center gap-1.5 shrink-0">
          <button
            onClick={onViewJD}
            className="text-[12px] font-semibold px-3 py-1.5 rounded-lg border border-gray-200 text-gray-700 hover:bg-gray-50 transition-all whitespace-nowrap"
          >
            View JD
          </button>
          <button
            onClick={onApply}
            className="text-[12px] font-bold px-3 py-1.5 rounded-lg bg-[#C15F3C] text-white hover:bg-[#A94E30] transition-all whitespace-nowrap"
          >
            Apply →
          </button>
        </div>
      </div>

      {/* Row 2: Meta (left) | Share icons (right) */}
      <div className="flex items-center justify-between">
        <p className="text-[12px] text-gray-400">{meta}</p>
        <div className="flex items-center gap-2.5">
          <span className="text-[12px] text-gray-400 font-medium">Share:</span>

          <button onClick={handleNativeShare} title="Share" className="text-gray-500 hover:text-gray-800 transition-colors">
            {copied ? (
              <svg className="w-4 h-4 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
              </svg>
            ) : (
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a2 2 0 002 2h12a2 2 0 002-2v-1m-4-8l4-4m0 0l4 4m-4-4v12" />
              </svg>
            )}
          </button>

          <button onClick={handleEmail} title="Share via email" className="text-gray-500 hover:text-gray-800 transition-colors">
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
            </svg>
          </button>

          <button onClick={handleLinkedIn} title="Share on LinkedIn" className="text-[#0077B5] hover:text-[#005885] transition-colors">
            <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
              <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
            </svg>
          </button>

          <button onClick={handleWhatsApp} title="Share on WhatsApp" className="text-[#25D366] hover:text-[#1da851] transition-colors">
            <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
              <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z" />
            </svg>
          </button>
        </div>
      </div>
    </div>
  );
}

// ── Page ──────────────────────────────────────────────────────────────────────

const getWordCount = (str: string) => str.trim() === "" ? 0 : str.trim().split(/\s+/).length;

// ── Extract YouTube video ID from various URL formats ────────────────────────
function extractYoutubeVideoId(url: string): string {
  if (!url) return "";

  try {
    const parsed = new URL(url);
    const hostname = parsed.hostname.replace(/^www\./, "");

    if (hostname === "youtu.be") {
      return parsed.pathname.slice(1);
    }

    if (hostname.endsWith("youtube.com")) {
      if (parsed.pathname.startsWith("/shorts/")) {
        return parsed.pathname.split("/")[2] || "";
      }
      if (parsed.pathname.startsWith("/embed/")) {
        return parsed.pathname.split("/")[2] || "";
      }
      const v = parsed.searchParams.get("v");
      if (v) return v;
    }
  } catch {
    // Continue to regex fallback for non-standard or partial URLs
  }

  const match = url.match(/(?:youtube\.com\/(?:watch\?v=|embed\/|shorts\/)|youtu\.be\/)([a-zA-Z0-9_-]+)/);
  if (match?.[1]) return match[1];

  if (/^[a-zA-Z0-9_-]+$/.test(url)) return url;
  return "";
}

export default function CareerPage() {
  const [internships, setInternships] = useState<JobItem[]>([]);
  const [jobs, setJobs] = useState<JobItem[]>([]);
  const [slides, setSlides] = useState<JoinUsItem[]>(FALLBACK_SLIDES);
  const [loading, setLoading] = useState(true);
  const [testimonials, setTestimonials] = useState<Testimonial[]>([]);
  const [testimonialVideos, setTestimonialVideos] = useState<TestimonialVideo[]>([]);

  const [selectedJoinOption, setSelectedJoinOption] = useState<JobItem["type"]>("job");
  const [resumeFile, setResumeFile] = useState<File | null>(null);
  const [skillCertFile, setSkillCertFile] = useState<File | null>(null);
  const [extraCertFile, setExtraCertFile] = useState<File | null>(null);
  const [countryCode, setCountryCode] = useState("+91");
  const [whyJoin, setWhyJoin] = useState("");
  const [transparency, setTransparency] = useState("");
  const [ethics, setEthics] = useState("");
  const skillCertInputRef = useRef<HTMLInputElement>(null);
  const extraCertInputRef = useRef<HTMLInputElement>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitMessage, setSubmitMessage] = useState<string | null>(null);
  const [selectedJob, setSelectedJob] = useState<JobItem | null>(null);
  const [showApplyForm, setShowApplyForm] = useState(false);
  const [limitModal, setLimitModal] = useState<{
    open: boolean;
    type: "image" | "pdf" | "document";
    limit?: string | undefined;
  }>({ open: false, type: "document" });
  const [currentSlide, setCurrentSlide] = useState(0);
  const [activeTab, setActiveTab] = useState<"intern" | "job">("intern");
  const [videoIndex, setVideoIndex] = useState(0);
  const [testimonialIndex, setTestimonialIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  // Fetch testimonials and videos from Cockpit CMS on mount
  useEffect(() => {
    const loadTestimonials = async () => {
      try {
        const [text, videos] = await Promise.all([
          fetchTestimonials(),
          fetchTestimonialVideos(),
        ]);
        setTestimonials(text);
        setTestimonialVideos(videos);
        console.log(`[CareerPage] Fetched ${text.length} testimonials and ${videos.length} videos from Cockpit CMS`);
      } catch (error) {
        console.error("[CareerPage] Failed to fetch testimonials:", error);
      }
    };
    loadTestimonials();
  }, []);

  // Fetch jobs and slides from Cockpit CMS
  useEffect(() => {
    const loadData = async () => {
      try {
        const [allJobs, slidesData] = await Promise.all([
          fetchJobs(),
          fetchJoinUsItems(),
        ]);
        const interns = allJobs.filter((j) => j.type === "intern");
        const jobsOnly = allJobs.filter((j) => j.type === "job");
        setInternships(interns);
        setJobs(jobsOnly);
        setSlides(slidesData?.length ? slidesData : FALLBACK_SLIDES);
        console.log(`[CareerPage] Fetched ${interns.length} internships, ${jobsOnly.length} jobs, and ${slidesData?.length || 0} carousel slides from Cockpit CMS`);
      } catch (error) {
        console.error("[CareerPage] Failed to fetch data from Cockpit:", error);
        setSlides(FALLBACK_SLIDES);
      } finally {
        setLoading(false);
      }
    };
    loadData();
  }, []);

  // Auto-open from ?job= query param (runs after data loads)
  useEffect(() => {
    if (loading) return;
    const params = new URLSearchParams(window.location.search);
    const jobParam = params.get("job");
    const applyParam = params.get("apply") === "true";
    if (!jobParam) return;
    const all = [...internships, ...jobs];
    const found = all.find((j) => j.id === jobParam);
    if (found) {
      setSelectedJob(found);
      setSelectedJoinOption(found.type);
      setShowApplyForm(applyParam);
    }
  }, [loading, internships, jobs]);

  // Keep URL in sync with modal state
  useEffect(() => {
    if (!selectedJob) {
      window.history.replaceState({}, "", window.location.pathname);
      return;
    }
    const params = new URLSearchParams();
    params.set("job", selectedJob.id);
    if (showApplyForm) params.set("apply", "true");
    window.history.replaceState({}, "", `${window.location.pathname}?${params.toString()}`);
  }, [selectedJob, showApplyForm]);

  const videoSlides = testimonialVideos;
  const activeLeftVideo = videoSlides.length > 0 ? videoSlides[videoIndex] : null;
  const activeRightVideo =
    videoSlides.length > 0 ? videoSlides[(videoIndex + 1) % videoSlides.length] : null;

  useEffect(() => {
    if (isPaused || testimonials.length <= 1) return;
    const timer = setInterval(() => {
      setTestimonialIndex((prev) => (prev + 1) % testimonials.length);
    }, 4000);
    return () => clearInterval(timer);
  }, [isPaused, testimonials.length]);

  useEffect(() => {
    if (isPaused || videoSlides.length <= 1) return;
    const timer = setInterval(() => {
      setVideoIndex((prev) => (prev + 1) % videoSlides.length);
    }, 4000);
    return () => clearInterval(timer);
  }, [isPaused, videoSlides.length]);

  useEffect(() => {
    if (!slides.length) return;
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 2000);
    return () => clearInterval(timer);
  }, [slides.length]);

  const goTo = (n: number) => setCurrentSlide(n);
  const next = () => setCurrentSlide((prev) => (prev + 1) % slides.length);
  const prev = () =>
    setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length);

  const downloadJobAsPDF = () => {
    if (!selectedJob) return;
    const content = `<!DOCTYPE html>
<html>
<head>
  <meta charset="UTF-8">
  <title>${selectedJob.title}</title>
  <style>
    *{box-sizing:border-box}
    body{font-family:Arial,sans-serif;max-width:700px;margin:0 auto;padding:0;color:#111;font-size:14px;line-height:1.7}
    .content{padding:32px 24px 40px}
    h1{font-size:26px;font-weight:700;color:#111;margin:0 0 12px}
    h2{font-size:18px;font-weight:700;color:#C15F3C;margin:24px 0 8px;border-bottom:1px solid #fce7f3;padding-bottom:4px}
    .badges{display:flex;gap:8px;flex-wrap:wrap;margin-bottom:24px}
    .badge{padding:3px 12px;border-radius:9999px;font-size:11px;font-weight:700;text-transform:uppercase;letter-spacing:.06em}
    .type{background:#111;color:#fff}
    .foot{margin-top:48px;padding-top:16px;border-top:1px solid #e5e7eb;font-size:11px;color:#9ca3af}
    @media print{@page{margin:1.5cm 2cm}body{max-width:none}}
  </style>
</head>
<body>
  <div style="background:#C15F3C;height:8px"></div>
  <div style="padding:24px 30px;background:#fff;border-bottom:1px solid #f0f0f0;display:flex;justify-content:center">
    <img src="${window.location.origin}/logo2.png" style="height:50px;object-fit:contain" alt="doStartup Logo">
  </div>
  <div class="content">
    ${selectedJob.imageUrl ? `
      <div style="margin-bottom:24px;border-radius:12px;overflow:hidden;height:250px;width:100%">
        <img src="${selectedJob.imageUrl.startsWith("/") ? window.location.origin + selectedJob.imageUrl : selectedJob.imageUrl}" 
             style="width:100%;height:100%;object-fit:cover" 
             alt="${selectedJob.title}">
      </div>
    ` : ""}
    <h1>${selectedJob.title}</h1>
    <div class="badges">
      <span class="badge type">${selectedJob.type}</span>
      ${selectedJob.jobId ? `<span class="badge" style="background:#fff3ed;color:#C15F3C">${selectedJob.jobId}</span>` : ""}
    </div>
    ${selectedJob.workMode ? `<p><strong>Work Mode:</strong> <span style="color:#C15F3C">${selectedJob.workMode}</span></p>` : ""}
    <h2>Job Description</h2>
    <div>${formatJobDescription(selectedJob.description)}</div>
    ${selectedJob.eligibility ? `<h2>Eligibility</h2><div>${formatJobDescription(selectedJob.eligibility)}</div>` : ""}
    ${selectedJob.growthPath ? `<h2>Growth Path</h2><div>${formatJobDescription(selectedJob.growthPath)}</div>` : ""}
    <div class="foot">doStartup &mdash; ${new Date().toLocaleDateString("en-IN", { year: "numeric", month: "long", day: "numeric" })}</div>
  </div>
  <script>window.addEventListener('load',function(){window.print();})<\/script>
</body>
</html>`;
    const blob = new Blob([content], { type: "text/html;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const w = window.open(url);
    if (!w) {
      const a = document.createElement("a");
      a.href = url;
      a.download = `${selectedJob.title.replace(/[^a-zA-Z0-9]/g, "-")}-JD.html`;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
    }
    setTimeout(() => URL.revokeObjectURL(url), 30000);
  };

  const handleJoinFormSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsSubmitting(true);
    setSubmitMessage(null);
    const form = e.currentTarget;
    const formData = new FormData(form);
    
    if (!resumeFile) {
      setSubmitMessage("Please upload your Resume / CV.");
      setIsSubmitting(false);
      return;
    }
    if (!skillCertFile) {
      setSubmitMessage("Please upload your Skill Report / Certificate.");
      setIsSubmitting(false);
      return;
    }

    if (getWordCount(whyJoin) > 50 || getWordCount(transparency) > 50 || getWordCount(ethics) > 50) {
      setSubmitMessage("Each response must be under 50 words.");
      setIsSubmitting(false);
      return;
    }

    const readAsBase64 = (file: File): Promise<string> =>
      new Promise((resolve) => {
        const reader = new FileReader();
        reader.onload = () => resolve((reader.result as string).split(",")[1] || "");
        reader.readAsDataURL(file);
      });

    let resumeContent = "";
    let resumeName = "";
    let skillCertContent = "";
    let skillCertName = "";
    let extraCertContent = "";
    let extraCertName = "";

    if (resumeFile) { resumeContent = await readAsBase64(resumeFile); resumeName = resumeFile.name; }
    if (skillCertFile) { skillCertContent = await readAsBase64(skillCertFile); skillCertName = skillCertFile.name; }
    if (extraCertFile) { extraCertContent = await readAsBase64(extraCertFile); extraCertName = extraCertFile.name; }

    const firstName = String(formData.get("firstName") ?? "");
    const lastName = String(formData.get("lastName") ?? "");

    const data = {
      firstName,
      lastName,
      name: `${firstName} ${lastName}`.trim(),
      email: String(formData.get("email") ?? ""),
      phone: `${countryCode} ${String(formData.get("phone") ?? "")}`,
      university: String(formData.get("university") ?? ""),
      message: whyJoin,
      transparency,
      ethics,
      type: selectedJoinOption,
      category: selectedJoinOption === "intern" ? "internship" : "job",
      role: selectedJob ? selectedJob.title : selectedJoinOption,
      resumeContent,
      resumeName,
      skillCertContent,
      skillCertName,
      extraCertContent,
      extraCertName,
      ...(selectedJob && {
        position: selectedJob.title,
        jdHtml: `
          <div style="font-family:Arial,sans-serif;max-width:700px;margin:0 auto;padding:32px;color:#111;line-height:1.6">
            <h1 style="color:#111;font-size:24px;margin-bottom:8px">${selectedJob.title}</h1>
            <div style="color:#6b7280;font-size:14px;margin-bottom:24px">
              <strong>Type:</strong> ${selectedJob.type} | <strong>Work Mode:</strong> ${selectedJob.workMode || "N/A"}
            </div>
            <h2 style="color:#C15F3C;font-size:18px;margin-top:24px;border-bottom:1px solid #fce7f3;padding-bottom:4px">Description</h2>
            <div style="font-size:14px">${formatJobDescription(selectedJob.description)}</div>
            ${selectedJob.eligibility ? `<h2 style="color:#C15F3C;font-size:18px;margin-top:24px;border-bottom:1px solid #fce7f3;padding-bottom:4px">Eligibility</h2><div style="font-size:14px">${formatJobDescription(selectedJob.eligibility)}</div>` : ""}
            ${selectedJob.growthPath ? `<h2 style="color:#C15F3C;font-size:18px;margin-top:24px;border-bottom:1px solid #fce7f3;padding-bottom:4px">Growth Path</h2><div style="font-size:14px">${formatJobDescription(selectedJob.growthPath)}</div>` : ""}
          </div>`,
      }),
    };

    try {
      const res = await fetch("/api/send-email", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      if (res.ok) {
        setSubmitMessage("Application submitted successfully! We'll be in touch soon.");
        form.reset();
        setResumeFile(null);
        setSkillCertFile(null);
        setExtraCertFile(null);
        setWhyJoin("");
        setTransparency("");
        setEthics("");
      } else {
        const errBody = await res.json().catch(() => ({}));
        setSubmitMessage(`Failed to submit application.${errBody.details ? ` (${errBody.details})` : ""}`);
      }
    } catch {
      setSubmitMessage("An error occurred. Please check your connection and try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  const filteredJobs = activeTab === "intern" ? internships : jobs;

  return (
    <div className="min-h-screen bg-white">
      <Navbar />
      <section className="pt-20 sm:pt-24 pb-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

      {/* Header */}
      <div className="mb-8 mt-10">
        <p className="text-[13px] font-semibold tracking-[0.15em] uppercase text-[#C15F3C] mb-1">
          Careers
        </p>
        <h1 className="text-[32px] font-bold text-gray-900">Work with us</h1>
      </div>

      {/* Two-column layout */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">

        {/* Opportunities */}
        <div className="lg:col-span-6 bg-white border border-gray-100 rounded-2xl p-5 flex flex-col gap-4 h-full max-h-[520px] overflow-hidden shadow-sm">
          {/* Tabs */}
          <div className="flex gap-2 shrink-0">
            {(["intern", "job"] as const).map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`text-[15px] font-bold px-5 py-2 rounded-full border cursor-pointer transition-all ${
                  activeTab === tab
                    ? "bg-[#C15F3C] text-white border-[#C15F3C]"
                    : "border-gray-200 bg-white text-gray-500 hover:bg-orange-50 hover:border-orange-300 hover:text-[#C15F3C]"
                }`}
              >
                {tab === "intern" ? "Internships" : "Jobs"}
              </button>
            ))}
          </div>

          {/* Card list */}
          <div className="flex flex-col gap-3 flex-1 overflow-y-auto pr-1 [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none] min-h-0">
            {loading ? (
              <div className="flex-1 flex items-center justify-center">
                <div className="w-6 h-6 border-2 border-[#C15F3C] border-t-transparent rounded-full animate-spin" />
              </div>
            ) : filteredJobs.length > 0 ? (
              filteredJobs.map((job) => (
                <OppCard
                  key={job.id}
                  title={job.title}
                  meta={`${job.type === "intern" ? "Internship" : "Job"} · doStartup`}
                  idBadge={job.jobId}
                  shareId={job.id}
                  onViewJD={() => {
                    setSelectedJob(job);
                    setSelectedJoinOption(job.type);
                    setShowApplyForm(false);
                  }}
                  onApply={() => {
                    setSelectedJob(job);
                    setSelectedJoinOption(job.type);
                    setShowApplyForm(true);
                  }}
                />
              ))
            ) : (
              <div className="py-10 text-center bg-gray-50 rounded-xl border-2 border-dashed border-gray-200">
                <p className="text-gray-400 text-sm italic">
                  No current {activeTab === "intern" ? "internship" : "job"} openings.
                </p>
              </div>
            )}
          </div>
        </div>

        {/* Carousel */}
        <div className="lg:col-span-6 rounded-2xl overflow-hidden h-full">
          <div className="relative h-full min-h-[350px] overflow-hidden">
            {slides.map((slide, i) => (
              <div
                key={slide.id}
                className={`absolute inset-0 transition-opacity duration-500 ${
                  i === currentSlide ? "opacity-100" : "opacity-0 pointer-events-none"
                }`}
              >
                {/* Layer 1 — image */}
                {slide.imageUrl ? (
                  <img
                    src={slide.imageUrl}
                    alt={slide.title}
                    className="absolute inset-0 w-full h-full object-cover z-0"
                  />
                ) : (
                  <div className="absolute inset-0 bg-gray-800 z-0" />
                )}

                {/* Layer 2 — dark gradient from bottom */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent z-[1]" />

                {/* Layer 3 — title + description pinned to bottom */}
                <div className="absolute bottom-0 left-0 right-0 z-[2] p-6">
                  <div className="text-[20px] font-bold text-white leading-snug mb-1">
                    {slide.title}
                  </div>
                  {slide.description && (
                    <div 
                      className="text-[13px] text-white/80 leading-relaxed"
                      dangerouslySetInnerHTML={{ __html: slide.description }}
                    />
                  )}
                </div>
              </div>
            ))}

            <button onClick={prev} className="absolute left-3 top-1/2 -translate-y-1/2 z-20 bg-black/40 hover:bg-black/60 text-white rounded-full w-9 h-9 flex items-center justify-center transition-colors">‹</button>
            <button onClick={next} className="absolute right-3 top-1/2 -translate-y-1/2 z-20 bg-black/40 hover:bg-black/60 text-white rounded-full w-9 h-9 flex items-center justify-center transition-colors">›</button>

            <div className="absolute bottom-4 left-0 right-0 flex gap-1.5 justify-center z-20">
              {slides.map((_, i) => (
                <button
                  key={i}
                  onClick={() => goTo(i)}
                  className={`rounded-full border-none cursor-pointer transition-all duration-200 ${
                    i === currentSlide ? "w-2 h-2 bg-[#C15F3C] scale-125" : "w-2 h-2 bg-white/60"
                  }`}
                />
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Testimonials + Gallery Section */}
      <div
        className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-12 mb-12 items-stretch min-h-[400px]"
        onMouseEnter={() => setIsPaused(true)}
        onMouseLeave={() => setIsPaused(false)}
      >
        {/* Left video carousel */}
        <div className="rounded-3xl overflow-hidden shadow-xl relative min-h-[250px] transition-transform duration-300 hover:scale-[1.02] bg-black">
          {activeLeftVideo ? (
            <div className="absolute inset-0 transition-all duration-700 opacity-100">
              <iframe
                key={`left-video-${activeLeftVideo.id}`}
                src={`https://www.youtube.com/embed/${extractYoutubeVideoId(activeLeftVideo.videolink)}`}
                title={`Video carousel left ${videoIndex + 1}`}
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
                className="w-full h-full"
              />
            </div>
          ) : (
            GALLERY_LEFT.map((src, idx) => (
              <div
                key={`left-${idx}`}
                className={`absolute inset-0 transition-all duration-700 ${
                  idx === 0 ? "opacity-100" : "opacity-0"
                }`}
              >
                <Image src={src} alt="doStartup workplace" fill className="object-cover" />
              </div>
            ))
          )}
        </div>

        {/* Middle testimonial section */}
        <div className="bg-orange-50 rounded-3xl p-8 shadow-inner relative overflow-hidden flex flex-col justify-between border border-orange-100 min-h-[300px] transition-transform duration-300 hover:scale-[1.02]">
          <div className="relative z-10 flex-1">
            {testimonials.length > 0 ? (
              testimonials.map((t, idx) => (
                <div
                  key={`test-${t.id}-${idx}`}
                  className={`absolute inset-0 p-8 transition-all duration-700 flex flex-col ${
                    idx === testimonialIndex ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8 pointer-events-none"
                  }`}
                >
                  <div className="text-orange-200 absolute -top-4 -left-4 text-7xl font-serif leading-none">&ldquo;</div>
                  <p className="text-gray-700 text-lg font-medium leading-relaxed italic mb-8 relative z-10 pt-4">
                    {t.message}
                  </p>
                  <div className="mt-auto flex items-center gap-4">
                    {t.image && (
                      <div className="relative w-14 h-14 rounded-2xl overflow-hidden shadow-lg border-2 border-white flex-shrink-0">
                        <Image src={t.image} alt={t.name} fill className="object-cover" />
                      </div>
                    )}
                    <div>
                      <div className="font-bold text-gray-900 leading-tight">{t.name}</div>
                      <div className="text-[#C15F3C] text-sm font-semibold">{t.role}</div>
                    </div>
                  </div>
                </div>
              ))
            ) : (
              <div className="absolute inset-0 p-8 flex items-center justify-center text-center text-gray-500">
                <p>No testimonials available at the moment.</p>
              </div>
            )}
          </div>
          <div className="absolute bottom-4 left-4 w-12 h-12 bg-white/50 backdrop-blur-sm rounded-xl flex items-center justify-center p-2 opacity-50 pointer-events-none">
            <Image src="/favicon.png" alt="doStartup" width={24} height={24} className="grayscale" />
          </div>
        </div>

        {/* Right video carousel */}
        <div className="rounded-3xl overflow-hidden shadow-xl relative min-h-[250px] transition-transform duration-300 hover:scale-[1.02] bg-black">
          {activeRightVideo ? (
            <div className="absolute inset-0 transition-all duration-700 opacity-100">
              <iframe
                key={`right-video-${activeRightVideo.id}`}
                src={`https://www.youtube.com/embed/${extractYoutubeVideoId(activeRightVideo.videolink)}`}
                title={`Video carousel right ${((videoIndex + 1) % videoSlides.length) + 1}`}
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
                className="w-full h-full"
              />
            </div>
          ) : (
            GALLERY_RIGHT.map((src, idx) => (
              <div
                key={`right-${idx}`}
                className={`absolute inset-0 transition-all duration-700 ${
                  idx === 0 ? "opacity-100" : "opacity-0"
                }`}
              >
                <Image src={src} alt="doStartup compliance" fill className="object-cover" />
              </div>
            ))
          )}
        </div>
      </div>

      {/* Job Details Modal */}
      {selectedJob && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/70 backdrop-blur-md">
          <div className="relative bg-white w-full max-w-3xl rounded-[2.5rem] overflow-hidden shadow-2xl animate-in fade-in zoom-in duration-500 max-h-[90vh] flex flex-col">

            <button
              onClick={() => { setSelectedJob(null); setShowApplyForm(false); }}
              className="absolute top-6 right-6 bg-gray-100/90 hover:bg-gray-200 text-gray-900 p-3 rounded-full shadow-lg transition-all hover:rotate-90 duration-300 z-20"
              aria-label="Close modal"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>

            {/* Header banner */}
            <div className="relative shrink-0 h-28 sm:h-36 bg-white border-b border-gray-100 flex items-center justify-center px-8">
              <div className="relative w-48 h-16">
                <Image src="/logo2.png" alt="doStartup" fill className="object-contain" />
              </div>
            </div>

            {/* Job image */}
            {selectedJob.imageUrl && !showApplyForm && (
              <div className="shrink-0 h-48 sm:h-64 w-full overflow-hidden">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={selectedJob.imageUrl} alt={selectedJob.title} className="w-full h-full object-cover" />
              </div>
            )}

            <div className="overflow-y-auto p-8 sm:p-12">
              <div className="flex flex-wrap items-center gap-3 mb-6 pr-12">
                <span className="px-4 py-1.5 bg-[#C15F3C] text-white text-[10px] font-black rounded-full uppercase tracking-[0.2em]">
                  {selectedJob.type === "intern" ? "Internship" : "Job"}
                </span>
                {selectedJob.jobId && (
                  <span className="px-4 py-1.5 bg-orange-50 text-orange-700 text-[10px] font-black rounded-full border border-orange-100">
                    {selectedJob.jobId}
                  </span>
                )}
                <button
                  onClick={() => selectedJob.fileUrl ? window.open(selectedJob.fileUrl, "_blank") : downloadJobAsPDF()}
                  className="ml-auto flex items-center gap-2 text-[#C15F3C] hover:text-[#A94E30] font-bold text-xs"
                >
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a2 2 0 002 2h12a2 2 0 002-2v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
                  </svg>
                  Download JD
                </button>
              </div>

              <h2 className="text-4xl font-black text-gray-900 leading-tight mb-6">{selectedJob.title}</h2>

              {!showApplyForm && (
                <div className="mb-12">
                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-6 mb-10 bg-gray-50/50 p-6 rounded-[2rem] border border-gray-100">
                    <div>
                      <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest mb-1">Position ID</p>
                      <p className="font-bold text-gray-900">{selectedJob.jobId ? `#${selectedJob.jobId}` : "N/A"}</p>
                    </div>
                    <div>
                      <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest mb-1">Work Mode</p>
                      <p className="font-bold text-[#C15F3C] uppercase text-xs">{formatWorkMode(selectedJob.workMode || "Remote")}</p>
                    </div>
                    <div>
                      <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest mb-1">Organization</p>
                      <p className="font-bold text-gray-900">doStartup</p>
                    </div>
                  </div>

                  <div className="flex flex-col gap-10">
                    {selectedJob.growthPath && (
                      <div>
                        <h3 className="text-xl font-bold text-gray-900 mb-5 flex items-center gap-3">
                          <span className="w-1.5 h-6 bg-[#C15F3C] rounded-full" />
                          Growth Path & Benefits
                        </h3>
                        <div
                          className="text-gray-600 text-base leading-relaxed prose prose-orange max-w-none prose-p:mb-4"
                          dangerouslySetInnerHTML={{ __html: formatJobDescription(selectedJob.growthPath) }}
                        />
                      </div>
                    )}
                    <div>
                      <h3 className="text-xl font-bold text-gray-900 mb-5 flex items-center gap-3">
                        <span className="w-1.5 h-6 bg-[#C15F3C] rounded-full" />
                        Job Description
                      </h3>
                      <div
                        className="text-gray-600 text-base leading-relaxed prose prose-orange max-w-none prose-p:mb-4"
                        dangerouslySetInnerHTML={{ __html: formatJobDescription(selectedJob.description) }}
                      />
                    </div>
                    {selectedJob.eligibility && (
                      <div>
                        <h3 className="text-xl font-bold text-gray-900 mb-5 flex items-center gap-3">
                          <span className="w-1.5 h-6 bg-[#C15F3C] rounded-full" />
                          Eligibility Criteria
                        </h3>
                        <div
                          className="text-gray-600 text-base leading-relaxed prose prose-orange max-w-none prose-p:mb-4"
                          dangerouslySetInnerHTML={{ __html: formatJobDescription(selectedJob.eligibility) }}
                        />
                      </div>
                    )}
                  </div>
                </div>
              )}

              <div className="flex flex-col sm:flex-row gap-4 mb-12">
                {!showApplyForm ? (
                  <button
                    onClick={() => setShowApplyForm(true)}
                    className="flex-1 bg-[#C15F3C] hover:bg-[#A94E30] text-white font-black py-4 rounded-2xl shadow-lg shadow-orange-200 transition-all uppercase tracking-widest text-xs flex items-center justify-center gap-2"
                  >
                    Apply Now
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                    </svg>
                  </button>
                ) : (
                  <button
                    onClick={() => setShowApplyForm(false)}
                    className="flex-1 bg-gray-100 hover:bg-gray-200 text-gray-600 font-black py-4 rounded-2xl transition-all uppercase tracking-widest text-xs mb-8"
                  >
                    ← Back to Job Description
                  </button>
                )}
                {!showApplyForm && (
                  <button
                    onClick={() => selectedJob.fileUrl ? window.open(selectedJob.fileUrl, "_blank") : downloadJobAsPDF()}
                    className="flex-1 bg-white border-2 border-gray-100 hover:border-orange-100 hover:bg-orange-50 text-gray-700 hover:text-[#C15F3C] font-black py-4 rounded-2xl transition-all uppercase tracking-widest text-xs flex items-center justify-center gap-2"
                  >
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a2 2 0 002 2h12a2 2 0 002-2v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
                    </svg>
                    Download JD
                  </button>
                )}
              </div>

              {/* Application Form */}
              {showApplyForm && (
                <div className="bg-gray-50 rounded-[2rem] p-8 border border-gray-100 animate-in slide-in-from-top duration-500">
                  <h3 className="text-2xl font-black text-gray-900 mb-2">Application Form</h3>
                  <p className="text-gray-500 text-sm mb-8">
                    Applying for:{" "}
                    <span className="font-semibold text-[#C15F3C]">{selectedJob.title}</span>
                  </p>

                  {submitMessage && (
                    <div className={`mb-6 p-4 rounded-xl text-sm font-semibold ${
                      submitMessage.includes("successfully")
                        ? "bg-green-50 text-green-700 border border-green-200"
                        : "bg-red-50 text-red-700 border border-red-200"
                    }`}>
                      {submitMessage}
                    </div>
                  )}

                  <form onSubmit={handleJoinFormSubmit} className="flex flex-col gap-5">
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <label className="block text-xs font-black text-gray-500 uppercase tracking-widest mb-1.5">First Name *</label>
                        <input name="firstName" required className="w-full bg-white border border-gray-200 rounded-xl px-4 py-3 text-sm text-black focus:outline-none focus:border-[#C15F3C] focus:ring-1 focus:ring-[#C15F3C]" placeholder="First name" />
                      </div>
                      <div>
                        <label className="block text-xs font-black text-gray-500 uppercase tracking-widest mb-1.5">Last Name *</label>
                        <input name="lastName" required className="w-full bg-white border border-gray-200 rounded-xl px-4 py-3 text-sm text-black focus:outline-none focus:border-[#C15F3C] focus:ring-1 focus:ring-[#C15F3C]" placeholder="Last name" />
                      </div>
                    </div>

                    <div>
                      <label className="block text-xs font-black text-gray-500 uppercase tracking-widest mb-1.5">Email *</label>
                      <input name="email" type="email" required className="w-full bg-white border border-gray-200 rounded-xl px-4 py-3 text-sm text-black focus:outline-none focus:border-[#C15F3C] focus:ring-1 focus:ring-[#C15F3C]" placeholder="your@email.com" />
                    </div>

                    <div>
                      <label className="block text-xs font-black text-gray-500 uppercase tracking-widest mb-1.5">Phone *</label>
                      <div className="flex gap-2">
                        <select value={countryCode} onChange={(e) => setCountryCode(e.target.value)} className="bg-white border border-gray-200 rounded-xl px-3 py-3 text-sm text-black focus:outline-none focus:border-[#C15F3C] focus:ring-1 focus:ring-[#C15F3C] min-w-[90px]">
                          {COUNTRY_CODES.map((c) => (
                            <option key={`${c.dial}-${c.name}`} value={c.dial}>{c.flag} {c.dial}</option>
                          ))}
                        </select>
                        <input name="phone" type="tel" required className="flex-1 bg-white border border-gray-200 rounded-xl px-4 py-3 text-sm text-black focus:outline-none focus:border-[#C15F3C] focus:ring-1 focus:ring-[#C15F3C]" placeholder="Phone number" />
                      </div>
                    </div>

                    <div>
                      <label className="block text-xs font-black text-gray-500 uppercase tracking-widest mb-1.5">University / College / Company</label>
                      <input name="university" className="w-full bg-white border border-gray-200 rounded-xl px-4 py-3 text-sm text-black focus:outline-none focus:border-[#C15F3C] focus:ring-1 focus:ring-[#C15F3C]" placeholder="Your institution or organization" />
                    </div>

                    {/* Resume */}
                    <div>
                      <label className="block text-xs font-black text-gray-500 uppercase tracking-widest mb-1.5">Resume / CV *</label>
                      <div onClick={() => document.getElementById("resume-input")?.click()} className="border-2 border-dashed border-gray-200 hover:border-orange-300 rounded-xl p-4 cursor-pointer transition-colors text-center">
                        <input id="resume-input" type="file" accept=".pdf,.doc,.docx" className="hidden" onChange={(e) => {
                          const file = e.target.files?.[0];
                          if (!file) return;
                          if (file.size > 1.5 * 1024 * 1024) { setLimitModal({ open: true, type: "pdf", limit: "1.5MB" }); e.target.value = ""; return; }
                          setResumeFile(file);
                        }} />
                        {resumeFile ? <p className="text-sm text-[#C15F3C] font-semibold">{resumeFile.name}</p> : <p className="text-sm text-gray-400">Click to upload PDF / DOC (max 1.5MB)</p>}
                      </div>
                    </div>

                    {/* Skill cert */}
                    <div>
                      <label className="block text-xs font-black text-gray-500 uppercase tracking-widest mb-1.5">Skill Report / Certificate *</label>
                      <div onClick={() => skillCertInputRef.current?.click()} className="border-2 border-dashed border-gray-200 hover:border-orange-300 rounded-xl p-4 cursor-pointer transition-colors text-center">
                        <input ref={skillCertInputRef} type="file" accept=".pdf,.jpg,.jpeg,.png" className="hidden" onChange={(e) => {
                          const file = e.target.files?.[0];
                          if (!file) return;
                          if (file.size > 1.5 * 1024 * 1024) { setLimitModal({ open: true, type: "document", limit: "1.5MB" }); e.target.value = ""; return; }
                          setSkillCertFile(file);
                        }} />
                        {skillCertFile ? <p className="text-sm text-[#C15F3C] font-semibold">{skillCertFile.name}</p> : <p className="text-sm text-gray-400">Upload relevant report (max 1.5MB)</p>}
                      </div>
                    </div>

                    {/* Extra doc */}
                    <div>
                      <label className="block text-xs font-black text-gray-500 uppercase tracking-widest mb-1.5">Additional Document (optional)</label>
                      <div onClick={() => extraCertInputRef.current?.click()} className="border-2 border-dashed border-gray-200 hover:border-orange-300 rounded-xl p-4 cursor-pointer transition-colors text-center">
                        <input ref={extraCertInputRef} type="file" accept=".pdf,.jpg,.jpeg,.png,.doc,.docx" className="hidden" onChange={(e) => {
                          const file = e.target.files?.[0];
                          if (!file) return;
                          if (file.size > 1.5 * 1024 * 1024) { setLimitModal({ open: true, type: "document", limit: "1.5MB" }); e.target.value = ""; return; }
                          setExtraCertFile(file);
                        }} />
                        {extraCertFile ? <p className="text-sm text-[#C15F3C] font-semibold">{extraCertFile.name}</p> : <p className="text-sm text-gray-400">Upload any additional document (max 1.5MB)</p>}
                      </div>
                    </div>

                     <div>
                       <label className="block text-xs font-black text-gray-500 uppercase tracking-widest mb-1.5">Why do you want to work with doStartup? * <span className="lowercase font-normal opacity-60">(max 50 words)</span></label>
                       <textarea value={whyJoin} onChange={(e) => setWhyJoin(e.target.value)} required rows={4} className="w-full bg-white border border-gray-200 rounded-xl px-4 py-3 text-sm text-black focus:outline-none focus:border-[#C15F3C] focus:ring-1 focus:ring-[#C15F3C] resize-none" placeholder="Share your motivation..." />
                       <p className={`text-[10px] mt-1 text-right ${getWordCount(whyJoin) > 50 ? "text-red-500 font-bold" : "text-gray-400"}`}>{getWordCount(whyJoin)} / 50 words</p>
                     </div>

                     <div>
                       <label className="block text-xs font-black text-gray-500 uppercase tracking-widest mb-1.5">How do you ensure transparency and accountability in your deliverables? * <span className="lowercase font-normal opacity-60">(max 50 words)</span></label>
                       <textarea value={transparency} onChange={(e) => setTransparency(e.target.value)} required rows={3} className="w-full bg-white border border-gray-200 rounded-xl px-4 py-3 text-sm text-black focus:outline-none focus:border-[#C15F3C] focus:ring-1 focus:ring-[#C15F3C] resize-none" placeholder="How do you ensure transparency in your work?" />
                       <p className={`text-[10px] mt-1 text-right ${getWordCount(transparency) > 50 ? "text-red-500 font-bold" : "text-gray-400"}`}>{getWordCount(transparency)} / 50 words</p>
                     </div>

                     <div>
                       <label className="block text-xs font-black text-gray-500 uppercase tracking-widest mb-1.5">How do you handle quality, honesty, and ethics when working independently? * <span className="lowercase font-normal opacity-60">(max 50 words)</span></label>
                       <textarea value={ethics} onChange={(e) => setEthics(e.target.value)} required rows={3} className="w-full bg-white border border-gray-200 rounded-xl px-4 py-3 text-sm text-black focus:outline-none focus:border-[#C15F3C] focus:ring-1 focus:ring-[#C15F3C] resize-none" placeholder="Describe your experience..." />
                       <p className={`text-[10px] mt-1 text-right ${getWordCount(ethics) > 50 ? "text-red-500 font-bold" : "text-gray-400"}`}>{getWordCount(ethics)} / 50 words</p>
                     </div>

                    <button type="submit" disabled={isSubmitting} className="w-full bg-[#C15F3C] hover:bg-[#A94E30] disabled:opacity-50 disabled:cursor-not-allowed text-white font-black py-4 rounded-2xl shadow-lg shadow-orange-200 transition-all uppercase tracking-widest text-sm mt-4">
                      {isSubmitting ? "Submitting…" : "Submit Application"}
                    </button>
                  </form>
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      <FileLimitModal
        open={limitModal.open}
        type={limitModal.type}
        limit={limitModal.limit}
        onClose={() => setLimitModal((prev) => ({ ...prev, open: false }))}
      />

        </div>{/* max-w-7xl */}
      </section>
      <Footer />
    </div>
  );
}
