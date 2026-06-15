"use client";

import React, { useState, useMemo, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import {
  Layout,
  Database,
  Cloud,
  Brain,
  ShieldAlert,
  Compass,
  Paintbrush,
  Megaphone,
  Users,
  FileText,
  TrendingUp,
  Sparkles,
  Search,
  ArrowRight,
  Check,
  Loader2,
  HelpCircle,
  Send,
  RefreshCw,
  Briefcase,
  Award,
  Milestone,
  DollarSign,
  X,
  ChevronRight,
  TrendingUp as TrendIcon,
  Layers,
  GraduationCap,
  BookOpen,
  Shuffle
} from "lucide-react";
import { cn } from "@/lib/utils";
import { careersData, quizQuestions, Career } from "@/lib/careersData";

// Helper component to render Lucide Icons dynamically
function CareerIcon({ name, className = "w-6 h-6" }: { name: string; className?: string }) {
  switch (name) {
    case "Layout":
      return <Layout className={className} />;
    case "Database":
      return <Database className={className} />;
    case "Cloud":
      return <Cloud className={className} />;
    case "Brain":
      return <Brain className={className} />;
    case "ShieldAlert":
      return <ShieldAlert className={className} />;
    case "Compass":
      return <Compass className={className} />;
    case "Paintbrush":
      return <Paintbrush className={className} />;
    case "Megaphone":
      return <Megaphone className={className} />;
    case "Users":
      return <Users className={className} />;
    case "FileText":
      return <FileText className={className} />;
    case "TrendingUp":
      return <TrendingUp className={className} />;
    default:
      return <Briefcase className={className} />;
  }
}

// Custom simple parser to render basic markdown in server-side AI messages
function parseInlineFormatting(text: string) {
  const parts = text.split(/(\*\*.*?\*\*)/g);
  return parts.map((part, index) => {
    if (part.startsWith("**") && part.endsWith("**")) {
      return (
        <strong key={index} className="font-semibold text-blue-400">
          {part.slice(2, -2)}
        </strong>
      );
    }
    return part;
  });
}

function renderMarkdown(text: string) {
  if (!text) return null;
  const lines = text.split("\n");
  return (
    <div className="space-y-2">
      {lines.map((line, idx) => {
        const trimmed = line.trim();
        // Bullet points
        if (trimmed.startsWith("* ") || trimmed.startsWith("- ")) {
          const content = trimmed.substring(2);
          return (
            <div key={idx} className="flex items-start gap-2 ml-4 text-sm text-zinc-300 leading-relaxed mb-1 pl-1">
              <span className="text-blue-500 shrink-0 select-none mt-1.5">•</span>
              <span className="flex-1">{parseInlineFormatting(content)}</span>
            </div>
          );
        }
        // Subheadings
        if (trimmed.startsWith("### ")) {
          return (
            <h4 key={idx} className="text-sm font-semibold text-zinc-200 mt-4 mb-2 tracking-tight flex items-center gap-1.5 border-l-2 border-blue-500 pl-2">
              {parseInlineFormatting(trimmed.substring(4))}
            </h4>
          );
        }
        if (trimmed.startsWith("## ")) {
          return (
            <h3 key={idx} className="text-base font-bold text-zinc-100 mt-5 mb-2 tracking-tight border-b border-zinc-800 pb-1">
              {parseInlineFormatting(trimmed.substring(3))}
            </h3>
          );
        }
        if (trimmed.startsWith("# ")) {
          return (
            <h2 key={idx} className="text-lg font-extrabold text-white mt-6 mb-3 tracking-tight">
              {parseInlineFormatting(trimmed.substring(2))}
            </h2>
          );
        }
        // Normal empty text block
        if (trimmed === "") {
          return <div key={idx} className="h-1" />;
        }
        // Standard paragraph
        return (
          <p key={idx} className="text-sm text-zinc-350 leading-relaxed mb-2">
            {parseInlineFormatting(line)}
          </p>
        );
      })}
    </div>
  );
}

export default function TechCareersExplorer() {
  const [isMounted, setIsMounted] = useState(false);
  useEffect(() => {
    setIsMounted(true);
  }, []);

  // Navigation & Filtering
  const [selectedCareerId, setSelectedCareerId] = useState<string>("frontend-engineer");
  const [searchQuery, setSearchQuery] = useState<string>("");
  const [categoryFilter, setCategoryFilter] = useState<"All" | "Technical" | "Non-Technical / Hybrid">("All");
  
  // Custom Detail Tabs (Overview, Required Skills, Paths to Entry, Outlook)
  const [activeDetailTab, setActiveDetailTab] = useState<"overview" | "skills" | "paths" | "outlook">("overview");

  // Interest Matcher Quiz State
  const [quizStarted, setQuizStarted] = useState<boolean>(false);
  const [quizCurrentIndex, setQuizCurrentIndex] = useState<number>(0);
  const [quizAnswers, setQuizAnswers] = useState<Record<number, string>>({});
  const [quizResults, setQuizResults] = useState<Career[] | null>(null);

  // AI Career Counselor Chat State
  const [chatMessages, setChatMessages] = useState<Array<{ id: string; role: "user" | "assistant"; content: string }>>([
    {
      id: "welcome",
      role: "assistant",
      content: "Hello! I am your AI Tech Career Counselor. Ask me anything about engineering roles, business positions, learning roadmaps, self-training, or transitioning into tech from other sectors! How can I help you realize your potential today?"
    }
  ]);
  const [userInput, setUserInput] = useState<string>("");
  const [isChatLoading, setIsChatLoading] = useState<boolean>(false);
  const chatBottomRef = useRef<HTMLDivElement>(null);

  // Find currently selected career object
  const selectedCareer = useMemo(() => {
    return careersData.find((c) => c.id === selectedCareerId) || careersData[0];
  }, [selectedCareerId]);

  // Filter careers list based on search and selected category
  const filteredCareers = useMemo(() => {
    return careersData.filter((career) => {
      const matchesCategory = categoryFilter === "All" || career.category === categoryFilter;
      const matchesSearch =
        career.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        career.shortDescription.toLowerCase().includes(searchQuery.toLowerCase()) ||
        career.skills.hard.some((s) => s.toLowerCase().includes(searchQuery.toLowerCase())) ||
        career.skills.soft.some((s) => s.toLowerCase().includes(searchQuery.toLowerCase()));
      return matchesCategory && matchesSearch;
    });
  }, [categoryFilter, searchQuery]);

  // Automatic scroll helper for chat
  useEffect(() => {
    if (chatBottomRef.current) {
      chatBottomRef.current.scrollIntoView({ behavior: "smooth" });
    }
  }, [chatMessages, isChatLoading]);

  if (!isMounted) {
    return (
      <div className="min-h-screen bg-[#0A0A0B] text-[#E4E4E7] font-sans flex items-center justify-center">
        <div className="flex flex-col items-center gap-3">
          <Loader2 className="w-8 h-8 text-blue-500 animate-spin" />
          <p className="text-[10px] font-mono text-zinc-500 uppercase tracking-widest">Loading Tech Career Atlas...</p>
        </div>
      </div>
    );
  }

  // Handle active question selects in the quiz
  const handleQuizAnswer = (trait: string) => {
    const updatedAnswers = { ...quizAnswers, [quizCurrentIndex]: trait };
    setQuizAnswers(updatedAnswers);

    if (quizCurrentIndex < quizQuestions.length - 1) {
      setQuizCurrentIndex(quizCurrentIndex + 1);
    } else {
      // Calculate final recommended careers
      // Tally traits selected
      const traitTally: Record<string, number> = {};
      Object.values(updatedAnswers).forEach((t) => {
        traitTally[t] = (traitTally[t] || 0) + 1;
      });

      // Score each career based on matched traits
      const scoredCareers = careersData.map((career) => {
        let score = 0;
        career.matchesQuizTraits.forEach((trait) => {
          if (traitTally[trait]) {
            score += traitTally[trait];
          }
        });
        return { career, score };
      });

      // Sort careers by highest match score
      const sorted = scoredCareers
        .filter((item) => item.score > 0)
        .sort((a, b) => b.score - a.score)
        .map((item) => item.career);

      // Take top 3 careers (fallback to first three if none scored)
      const finalRecommendations = sorted.length > 0 ? sorted.slice(0, 3) : careersData.slice(0, 3);
      setQuizResults(finalRecommendations);
    }
  };

  // Reset Career Quiz
  const handleResetQuiz = () => {
    setQuizCurrentIndex(0);
    setQuizAnswers({});
    setQuizResults(null);
    setQuizStarted(false);
  };

  // Pre-load prompt into AI Counselor
  const handleAskAICounselor = async (promptText: string) => {
    // Add message
    const userMsg = { id: Date.now().toString(), role: "user" as const, content: promptText };
    const updatedMessages = [...chatMessages, userMsg];
    setChatMessages(updatedMessages);
    setIsChatLoading(true);

    try {
      const response = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ messages: updatedMessages.map(m => ({ role: m.role, content: m.content })) })
      });

      if (!response.ok) {
        throw new Error("Failed to connect with AI model endpoint.");
      }

      const data = await response.json();
      setChatMessages((prev) => [
        ...prev,
        {
          id: (Date.now() + 1).toString(),
          role: "assistant",
          content: data.text || "I apologize, but I could not formulate a path recommendation right now."
        }
      ]);
    } catch (err: any) {
      setChatMessages((prev) => [
        ...prev,
        {
          id: (Date.now() + 1).toString(),
          role: "assistant",
          content: `⚠️ Sorry, unable to answer at this time. Error details: ${err?.message || "Internal server error"}`
        }
      ]);
    } finally {
      setIsChatLoading(false);
    }
  };

  // Chat message submit handler
  const handleSendChatMessage = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!userInput.trim() || isChatLoading) return;
    const userPrompt = userInput;
    setUserInput("");
    await handleAskAICounselor(userPrompt);
  };

  // Recommended quick topics for the prompt blocks
  const quickTopics = [
    { label: "Transitioning to PM", query: "Can you outline practical steps to transition from software development or other non-tech jobs into Technical Product Management?" },
    { label: "Succeeding Self-Taught", query: "What are the absolute best free resources, portfolios, and code habits to get hired as a self-taught Frontend React programmer?" },
    { label: "Demand For Cybersecurity", query: "Why is cybersecurity in such high demand, and what entry-level certifications (like Security+ or CEH) carry the most weight?" },
    { label: "Coding vs No-Coding", query: "Compare the day-to-day stress, creativity, and salary prospects of UX UI Design vs Backend Engineering." }
  ];

  return (
    <div className="min-h-screen bg-[#0A0A0B] text-[#E4E4E7] font-sans selection:bg-blue-600 selection:text-white">
      {/* Decorative Top Accent glow banner */}
      <div className="absolute top-0 left-0 right-0 h-96 bg-gradient-to-b from-blue-600/10 via-indigo-500/5 to-transparent pointer-events-none" />

      {/* Main Header / Navigation Area */}
      <header className="relative h-20 border-b border-[#27272A] bg-[#0E0E10]/95 backdrop-blur sticky top-0 z-40 px-6 flex items-center justify-between">
        <div className="max-w-7xl mx-auto w-full flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 bg-gradient-to-tr from-blue-600 to-indigo-400 rounded-sm rotate-45 flex items-center justify-center text-slate-950 shadow-lg shadow-blue-500/10 shrink-0">
              <Compass className="-rotate-45 w-4.5 h-4.5 text-[#0A0A0B]" />
            </div>
            <div>
              <h1 className="text-xl font-serif italic tracking-tight font-medium text-white flex items-center gap-1">
                Tech Career Atlas
              </h1>
              <p className="text-[10px] text-zinc-500 uppercase tracking-widest font-mono">
                Explore pathways, master skillsets, and pinpoint your fit
              </p>
            </div>
          </div>

          {/* Central Nav Links matching Design HTML */}
          <nav className="hidden md:flex gap-8 text-xs uppercase tracking-[0.2em] font-semibold text-zinc-400">
            <a href="#careers-browser" className="hover:text-blue-400 transition-colors">Directory</a>
            <a href="#quiz-section" className="hover:text-blue-400 transition-colors">Pathways</a>
            <a href="#counselor-chat" className="hover:text-blue-400 transition-colors font-medium">AI Counselor</a>
          </nav>

          <div className="flex items-center gap-4">
            <span className="hidden lg:inline-flex items-center gap-1.5 text-[10px] text-zinc-500 font-mono bg-[#18181B] border border-[#27272A] px-2.5 py-1 rounded-sm">
              <span className="h-1.5 w-1.5 rounded-full bg-blue-500 animate-pulse" />
              11 Careers Mapped
            </span>
            <a 
              href="#quiz-section" 
              className="text-xs text-white border border-[#27272A] hover:border-zinc-500 bg-[#18181B]/80 px-3.5 py-1.5 rounded-sm uppercase tracking-wider transition-all"
            >
              Fit Quiz
            </a>
          </div>
        </div>
      </header>

      {/* Main Body */}
      <main className="max-w-7xl mx-auto px-6 py-10 space-y-12 relative z-10">
        
        {/* Intro Hero Section */}
        <section id="welcome-banner" className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center bg-[#0E0E10] border border-[#27272A] rounded-sm p-6 sm:p-8">
          <div className="lg:col-span-7 space-y-4">
            <span className="text-[10px] font-mono tracking-[0.2em] text-blue-400 uppercase bg-[#18181B] border border-[#27272A] px-2.5 py-1 rounded-sm">
              Interactive Guidance System
            </span>
            <h2 className="text-3xl sm:text-4xl font-serif italic text-white leading-tight font-medium">
              Demystifying the Tech Industry
            </h2>
            <p className="text-zinc-400 text-base leading-relaxed max-w-2xl">
              From writing high-performance backend algorithms to drafting intuitive user interfaces or organizing product pipelines, there is a place for everyone in technology. Click any career archetype below to explore day-to-day work, entry paths, salary benchmarks, and demand profiles.
            </p>
            <div className="flex flex-wrap gap-3 pt-2 text-[10px] uppercase tracking-wider font-mono text-zinc-500">
              <span className="flex items-center gap-1.5 bg-[#18181B] px-3 py-1.5 rounded-sm border border-[#27272A]">
                <Check className="w-3.5 h-3.5 text-blue-500" /> Coding Roles Included
              </span>
              <span className="flex items-center gap-1.5 bg-[#18181B] px-3 py-1.5 rounded-sm border border-[#27272A]">
                <Check className="w-3.5 h-3.5 text-blue-500" /> Non-Coding & Creative Roles
              </span>
              <span className="flex items-center gap-1.5 bg-[#18181B] px-3 py-1.5 rounded-sm border border-[#27272A]">
                <Check className="w-3.5 h-3.5 text-blue-500" /> Live AI Counselor
              </span>
            </div>
          </div>
          <div className="lg:col-span-5 bg-[#18181B] border border-[#27272A] rounded-sm p-5 shadow-inner space-y-4">
            <h3 className="font-bold text-white flex items-center gap-2">
              <Sparkles className="w-5 h-5 text-amber-400" /> Not sure where to start?
            </h3>
            <p className="text-sm text-slate-400 leading-relaxed">
              Answer 5 quick situational preference questions to map out your core traits and see matching technical or creative career paths instantly.
            </p>
            <a
              href="#quiz-section"
              className="w-full inline-flex items-center justify-center gap-2 bg-gradient-to-r from-teal-500 to-emerald-500 hover:from-teal-400 hover:to-emerald-400 text-slate-950 text-sm font-bold py-2.5 px-4 rounded-lg transform active:scale-95 transition-all shadow-lg shadow-teal-500/10"
            >
              Start Tech Fit Quiz <ArrowRight className="w-4 h-4" />
            </a>
          </div>
        </section>

        {/* Career Browser Section */}
        <section id="careers-browser" className="space-y-6">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4 pb-2 border-b border-[#27272A]">
            <div>
              <h2 className="text-lg font-serif italic tracking-wide text-white flex items-center gap-2">
                <Layers className="w-4 h-4 text-blue-400" /> Career Archetypes Directory
              </h2>
              <p className="text-xs text-zinc-500 mt-1">
                Select a role card to analyze descriptions, skill sets, and paths to entry.
              </p>
            </div>

            {/* Filter controls */}
            <div className="flex flex-wrap items-center gap-2 w-full md:w-auto">
              {/* Category selector */}
              <div className="flex items-center bg-[#0E0E10] border border-[#27272A] rounded-sm p-1 text-[11px] font-mono tracking-widest uppercase">
                {(["All", "Technical", "Non-Technical / Hybrid"] as const).map((filter) => (
                  <button
                    key={filter}
                    onClick={() => {
                      setCategoryFilter(filter);
                    }}
                    className={cn(
                      "px-3 py-1 rounded-sm text-[10px] font-bold transition-all cursor-pointer",
                      categoryFilter === filter
                        ? "bg-[#18181B] text-white border border-[#27272A]"
                        : "text-zinc-500 hover:text-zinc-350"
                    )}
                  >
                    {filter === "All" ? "ALL" : filter === "Technical" ? "TECH" : "NON-TECH"}
                  </button>
                ))}
              </div>

              {/* Search input */}
              <div className="relative flex-1 md:flex-initial">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-zinc-500" />
                <input
                  type="text"
                  placeholder="Filter skills, names..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="bg-[#0E0E10] border border-[#27272A] rounded-sm pl-9 pr-4 py-1 text-xs text-[#E4E4E7] focus:outline-none focus:border-zinc-700 w-full placeholder-zinc-600"
                />
                {searchQuery && (
                  <button 
                    onClick={() => setSearchQuery("")} 
                    className="absolute right-2.5 top-1/2 -translate-y-1/2 text-zinc-500 hover:text-zinc-300"
                  >
                    <X className="w-3.5 h-3.5" />
                  </button>
                )}
              </div>
            </div>
          </div>

          <div id="showcase-view" className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            
            {/* LEFT PANEL: Careers Grid Selectors */}
            <div className="lg:col-span-5 space-y-2 max-h-[640px] overflow-y-auto pr-2 custom-scrollbar">
              {filteredCareers.length === 0 ? (
                <div className="border border-dashed border-[#27272A] bg-[#0E0E10] rounded-sm p-8 text-center text-zinc-500">
                  <Briefcase className="w-8 h-8 mx-auto mb-2 opacity-40" />
                  <p className="text-sm">No role profiles match your filters or search.</p>
                  <button 
                    onClick={() => { setSearchQuery(""); setCategoryFilter("All"); }}
                    className="text-xs text-blue-400 hover:underline mt-2 font-mono uppercase tracking-widest"
                  >
                    Reset filters
                  </button>
                </div>
              ) : (
                filteredCareers.map((career) => {
                  const isSelected = career.id === selectedCareerId;
                  return (
                    <div
                      key={career.id}
                      id={`career-card-${career.id}`}
                      onClick={() => {
                        setSelectedCareerId(career.id);
                        if (window.innerWidth < 1024) {
                          document.getElementById("detail-examiner")?.scrollIntoView({ behavior: "smooth" });
                        }
                      }}
                      className={cn(
                        "group border rounded-sm p-4 cursor-pointer text-left transition-all duration-300 relative overflow-hidden",
                        isSelected
                          ? "bg-[#18181B] border-[#27272A] border-l-2 border-l-blue-500 shadow-sm"
                          : "bg-[#0E0E10]/90 border-[#27272A]/70 hover:border-[#27272A] hover:bg-[#18181B]/40"
                      )}
                    >
                      <div className="flex items-start gap-3.5">
                        <div className={cn(
                          "p-2 rounded-sm transition-colors",
                          isSelected
                            ? "bg-blue-600 text-white"
                            : "bg-[#18181B] text-zinc-400 group-hover:text-zinc-200"
                        )}>
                          <CareerIcon name={career.icon} className="w-4 h-4" />
                        </div>

                        <div className="space-y-1 pr-4">
                          <div className="flex flex-wrap items-center gap-2">
                            <h3 className="font-semibold text-sm text-[#E4E4E7] transition-colors group-hover:text-white">
                              {career.title}
                            </h3>
                            <span className={cn(
                              "text-[9px] uppercase tracking-wide font-mono px-2 py-0.5 rounded-sm border",
                              career.category === "Technical"
                                ? "bg-blue-950/20 text-blue-400 border-blue-900/30"
                                : "bg-purple-950/20 text-purple-400 border-purple-900/20"
                            )}>
                              {career.category === "Technical" ? "Technical" : "Non-Tech"}
                            </span>
                          </div>
                          <p className="text-xs text-zinc-550 leading-relaxed group-hover:text-zinc-400 line-clamp-2">
                            {career.shortDescription}
                          </p>
                        </div>
                      </div>

                      {/* Spark decorator */}
                      <ChevronRight className={cn(
                        "absolute right-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-650 transition-all",
                        isSelected ? "text-blue-500 translate-x-0.5" : "group-hover:text-zinc-500 group-hover:translate-x-0.5"
                      )} />
                    </div>
                  );
                })
              )}
            </div>

            {/* RIGHT PANEL: Complete Profile Examiner Card */}
            <div id="detail-examiner" className="lg:col-span-7 bg-[#0E0E10] border border-[#27272A] rounded-sm relative overflow-hidden shadow-xl p-8 min-h-[580px]">
              
              {/* Dynamic entry animations for selection switches */}
              <AnimatePresence mode="wait">
                <motion.div
                  key={selectedCareer.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.2 }}
                  className="space-y-6"
                >
                  {/* Top Name Card banner */}
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-[#27272A] pb-5">
                    <div className="flex items-center gap-3.5">
                      <div className="h-12 w-12 rounded-sm bg-blue-600/10 text-blue-450 border border-blue-500/20 flex items-center justify-center shrink-0">
                        <CareerIcon name={selectedCareer.icon} className="w-5 h-5" />
                      </div>
                      <div>
                        <div className="flex flex-wrap items-center gap-2">
                          <h2 className="text-xl sm:text-2xl font-serif italic font-medium text-white">
                            {selectedCareer.title}
                          </h2>
                          <span className="text-[9px] uppercase tracking-wider font-mono font-bold px-2 py-0.5 rounded-sm bg-[#18181B] border border-[#27272A] text-blue-400">
                            {selectedCareer.category === "Technical" ? "Technical" : "Non-Tech"}
                          </span>
                        </div>
                        <p className="text-[10px] text-zinc-500 uppercase tracking-widest font-mono mt-0.5">
                          Professional Role Blueprint
                        </p>
                      </div>
                    </div>

                    <button
                      onClick={() => handleAskAICounselor(`Tell me more about becoming a ${selectedCareer.title}. What are the latest trends, and are there specific mock challenges I can try to prepare?`)}
                      className="inline-flex items-center justify-center gap-1.5 bg-blue-600 hover:bg-blue-500 text-white text-[11px] font-bold uppercase tracking-wider px-3.5 py-2 rounded-sm active:scale-95 transition-all text-center shrink-0 shadow-lg shadow-blue-500/10"
                    >
                      <Sparkles className="w-3.5 h-3.5 text-amber-300" /> Consult Advisor
                    </button>
                  </div>

                  {/* Tab Selector Links */}
                  <div className="flex border-b border-[#27272A] text-xs overflow-x-auto scrollbar-none gap-2 bg-[#18181B]/40 p-1.5 rounded-sm">
                    {[
                      { id: "overview", label: "Overview & Day" },
                      { id: "skills", label: "Required Skills" },
                      { id: "paths", label: "Gateways to Entry" },
                      { id: "outlook", label: "Market & Outlook" }
                    ].map((tab) => (
                      <button
                        key={tab.id}
                        id={`tab-button-${tab.id}`}
                        onClick={() => setActiveDetailTab(tab.id as any)}
                        className={cn(
                          "px-3 py-2 font-medium tracking-wide uppercase text-[10px] rounded-sm whitespace-nowrap transition-all duration-200 cursor-pointer flex-1 text-center font-mono",
                          activeDetailTab === tab.id
                            ? "bg-[#18181B] text-white font-bold border-b-2 border-b-blue-500"
                            : "text-zinc-500 hover:text-zinc-300"
                        )}
                      >
                        {tab.label}
                      </button>
                    ))}
                  </div>

                  {/* Tab Contents */}
                  <div id="tab-content-container" className="pt-2 min-h-[300px]">
                    
                    {/* OVERVIEW & DAY IN LIFE TAB */}
                    {activeDetailTab === "overview" && (
                      <div className="space-y-5 animate-fadeIn">
                        <div className="space-y-3">
                          <h4 className="text-[10px] font-bold text-zinc-500 font-mono uppercase tracking-widest">
                            Role Description
                          </h4>
                          <p className="text-sm text-zinc-300 leading-relaxed">
                            {selectedCareer.description}
                          </p>
                        </div>

                        <div className="bg-[#18181B] rounded-sm p-4.5 border border-[#27272A] relative">
                          <span className="absolute -top-2 left-4 px-2 bg-[#0E0E10] border border-[#27272A] rounded-sm text-[9px] font-mono text-blue-400 uppercase tracking-widest font-bold">
                            Day in the Life Focus
                          </span>
                          <p className="text-sm italic text-zinc-300 mt-1 leading-relaxed">
                            &ldquo;{selectedCareer.dayInTheLife}&rdquo;
                          </p>
                        </div>

                        <div className="grid grid-cols-2 gap-4 pt-2">
                          <div className="bg-[#18181B]/50 border border-[#27272A] p-4 rounded-sm space-y-1">
                            <span className="text-[9px] text-zinc-500 font-mono uppercase tracking-wider">Avg Entry Point</span>
                            <p className="text-xs font-bold text-white flex items-center gap-1.5 font-mono uppercase">
                              <Milestone className="w-3.5 h-3.5 text-blue-500" /> Junior Associate
                            </p>
                          </div>
                          <div className="bg-[#18181B]/50 border border-[#27272A] p-4 rounded-sm space-y-1">
                            <span className="text-[9px] text-zinc-500 font-mono uppercase tracking-wider">Interface Partner</span>
                            <p className="text-xs font-bold text-white flex items-center gap-1.5 font-mono uppercase">
                              <Users className="w-3.5 h-3.5 text-blue-500" /> Cross Functions
                            </p>
                          </div>
                        </div>
                      </div>
                    )}

                    {/* REQUIRED SKILLS TAB */}
                    {activeDetailTab === "skills" && (
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 animate-fadeIn">
                        {/* Hard Technical Skills */}
                        <div className="space-y-4">
                          <div className="flex items-center gap-1.5 text-[10px] font-bold text-zinc-500 font-mono uppercase tracking-widest">
                            <div className="w-1.5 h-1.5 rounded-full bg-blue-500" /> Specialist Hard Skills
                          </div>
                          <div className="space-y-2">
                            {selectedCareer.skills.hard.map((skill, index) => (
                              <div
                                key={index}
                                className="flex items-center gap-2.5 bg-[#18181B]/60 hover:bg-[#18181B] border border-[#27272A] p-3 rounded-sm text-xs text-zinc-300 transition-colors"
                              >
                                <Check className="w-3.5 h-3.5 text-blue-500 shrink-0" />
                                <span>{skill}</span>
                              </div>
                            ))}
                          </div>
                        </div>

                        {/* Soft Core Skills */}
                        <div className="space-y-4">
                          <div className="flex items-center gap-1.5 text-[10px] font-bold text-zinc-500 font-mono uppercase tracking-widest">
                            <div className="w-1.5 h-1.5 rounded-full bg-indigo-400" /> Synergy Soft Skills
                          </div>
                          <div className="space-y-2">
                            {selectedCareer.skills.soft.map((skill, index) => (
                              <div
                                key={index}
                                className="flex items-center gap-2.5 bg-[#18181B]/60 hover:bg-[#18181B] border border-[#27272A] p-3 rounded-sm text-xs text-zinc-300 transition-colors"
                              >
                                <Check className="w-3.5 h-3.5 text-indigo-400 shrink-0" />
                                <span>{skill}</span>
                              </div>
                            ))}
                          </div>
                        </div>
                      </div>
                    )}

                    {/* PATHS TO ENTRY TAB */}
                    {activeDetailTab === "paths" && (
                      <div className="space-y-4 animate-fadeIn">
                        <h4 className="text-[10px] font-bold text-zinc-500 font-mono uppercase tracking-widest mb-2">
                          Available Career Gateways
                        </h4>

                        {/* Gateway 1: Academic */}
                        <div className="flex gap-4 items-start bg-[#18181B]/55 rounded-sm p-4 border border-[#27272A]">
                          <div className="p-2 bg-blue-500/10 text-blue-400 rounded-sm shrink-0 border border-blue-550/20">
                            <GraduationCap className="w-4.5 h-4.5" />
                          </div>
                          <div>
                            <h5 className="text-[10px] font-bold font-mono tracking-wider uppercase text-zinc-300">
                              Traditional Academic Route
                            </h5>
                            <p className="text-xs text-zinc-400 mt-1 leading-relaxed">
                              {selectedCareer.paths.academic}
                            </p>
                          </div>
                        </div>

                        {/* Gateway 2: Bootcamp & Self Taught */}
                        <div className="flex gap-4 items-start bg-[#18181B]/55 rounded-sm p-4 border border-[#27272A]">
                          <div className="p-2 bg-purple-500/10 text-purple-400 rounded-sm shrink-0 border border-purple-550/10">
                            <BookOpen className="w-4.5 h-4.5" />
                          </div>
                          <div>
                            <h5 className="text-[10px] font-bold font-mono tracking-wider uppercase text-zinc-300">
                              Alternative Bootcamps & Self-Study
                            </h5>
                            <p className="text-xs text-zinc-400 mt-1 leading-relaxed">
                              {selectedCareer.paths.bootcampSelfTaught}
                            </p>
                          </div>
                        </div>

                        {/* Gateway 3: Lateral Transition */}
                        <div className="flex gap-4 items-start bg-[#18181B]/55 rounded-sm p-4 border border-[#27272A]">
                          <div className="p-2 bg-zinc-500/10 text-zinc-400 rounded-sm shrink-0 border border-zinc-700/20">
                            <Shuffle className="w-4.5 h-4.5" />
                          </div>
                          <div>
                            <h5 className="text-[10px] font-bold font-mono tracking-wider uppercase text-zinc-300">
                              Sectors / Lateral Switch Path
                            </h5>
                            <p className="text-xs text-zinc-400 mt-1 leading-relaxed">
                              {selectedCareer.paths.transitionPath}
                            </p>
                          </div>
                        </div>
                      </div>
                    )}

                    {/* OUTLOOK & MARKET VALUE TAB */}
                    {activeDetailTab === "outlook" && (
                      <div className="space-y-6 animate-fadeIn">
                        
                        {/* Salary bento widget */}
                        <div className="bg-[#18181B] rounded-sm p-5 border border-[#27272A] space-y-4">
                          <div className="flex items-center justify-between">
                            <h4 className="text-[10px] font-mono tracking-wider uppercase text-zinc-500 font-bold">
                              Annual US Compensation Range
                            </h4>
                            <span className="text-[9px] text-blue-400 font-mono font-bold uppercase tracking-wider flex items-center gap-1 bg-[#0E0E10] border border-[#27272A] px-2 py-0.5 rounded-sm">
                              <DollarSign className="w-3 h-3 text-blue-500" /> High Margin Role
                            </span>
                          </div>

                          <div className="grid grid-cols-3 gap-3 text-center pt-2">
                            <div className="bg-[#0E0E10] p-3 rounded-sm border border-[#27272A]/70">
                              <span className="text-[9px] uppercase tracking-wider text-zinc-500 font-mono">Entry Min</span>
                              <p className="text-base font-extrabold text-zinc-200 mt-1 font-serif italic">{selectedCareer.salaryRange.min}</p>
                            </div>
                            <div className="bg-[#18181B] p-3 rounded-sm border border-blue-500/20 relative">
                              <div className="absolute -top-2 left-1/2 -translate-x-1/2 bg-blue-600 text-white text-[8px] font-bold px-1.5 py-0.5 rounded-sm uppercase tracking-wide">
                                Median
                              </div>
                              <span className="text-[9px] uppercase tracking-wider text-zinc-450 font-mono">National Avg</span>
                              <p className="text-lg font-black text-blue-400 mt-1 font-serif italic">{selectedCareer.salaryRange.avg}</p>
                            </div>
                            <div className="bg-[#0E0E10] p-3 rounded-sm border border-[#27272A]/70">
                              <span className="text-[9px] uppercase tracking-wider text-zinc-500 font-mono">Senior Max</span>
                              <p className="text-base font-extrabold text-zinc-200 mt-1 font-serif italic">{selectedCareer.salaryRange.max}</p>
                            </div>
                          </div>
                        </div>

                        {/* Demand & Growth details */}
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                          <div className="bg-[#18181B]/50 hover:bg-[#18181B]/70 border border-[#27272A] p-4.5 rounded-sm space-y-1">
                            <span className="text-[9px] text-zinc-500 font-mono uppercase tracking-wider">10-Year Growth Outlook</span>
                            <p className="text-lg font-extrabold text-white mt-1 flex items-center gap-1.5 font-serif italic font-medium">
                              <TrendIcon className="w-4 h-4 text-emerald-400" />
                              {selectedCareer.jobOutlook.growth}
                            </p>
                          </div>
                          
                          <div className="bg-[#18181B]/50 hover:bg-[#18181B]/70 border border-[#27272A] p-4.5 rounded-sm space-y-1">
                            <span className="text-[9px] text-zinc-500 font-mono uppercase tracking-wider">National Market Demand</span>
                            <div className="mt-1 flex items-center gap-2">
                              <span className={cn(
                                "h-2 w-2 rounded-full inline-block animate-ping",
                                selectedCareer.jobOutlook.demand === "Extremely High" ? "bg-blue-500" : "bg-emerald-400"
                              )} />
                              <p className="text-lg font-black text-white font-serif italic font-medium">
                                {selectedCareer.jobOutlook.demand}
                              </p>
                            </div>
                          </div>
                        </div>

                        <p className="text-[10px] text-zinc-650 leading-relaxed text-center font-mono italic">
                          Disclaimer: Salary range insights align with standard US statistics. Absolute metrics fluctuate based on locality, company size, and individual background.
                        </p>
                      </div>
                    )}

                  </div>
                </motion.div>
              </AnimatePresence>

            </div>
          </div>
        </section>

        {/* Section 2: Fit Quiz Matcher Section */}
        <section id="quiz-section" className="bg-[#0E0E10] border border-[#27272A] rounded-sm overflow-hidden relative shadow-lg">
          <div className="absolute inset-0 bg-gradient-to-r from-blue-600/5 via-transparent to-indigo-500/5 pointer-events-none" />
          
          <div className="p-6 sm:p-8 space-y-6 relative z-10">
            <div className="border-b border-[#27272A] pb-4">
              <span className="text-[10px] text-blue-400 font-mono uppercase font-bold tracking-widest bg-[#18181B] border border-[#27272A] px-2.5 py-1 rounded-sm">
                Interest Alignment Matcher
              </span>
              <h2 className="text-2xl font-serif italic font-medium text-white mt-2">
                Find Your Ideal Technology Pathway
              </h2>
              <p className="text-zinc-500 text-xs mt-1">
                Pinpoint your traits and matching technical or creative career models.
              </p>
            </div>

            {!quizStarted ? (
              <div id="quiz-intro" className="mx-auto max-w-xl text-center py-6 space-y-4">
                <div className="h-12 w-12 rounded-sm bg-blue-600/10 text-blue-400 flex items-center justify-center mx-auto border border-blue-550/20">
                  <Sparkles className="w-5 h-5" />
                </div>
                <h3 className="text-base font-serif italic text-white font-medium">
                  A 5-Question Adaptive Fit Journey
                </h3>
                <p className="text-zinc-450 text-xs leading-relaxed">
                  Our system aligns your cognitive solving approaches, design aesthetic values, leadership traits, and programming readiness to rank custom role fits instantly.
                </p>
                <button
                  id="start-quiz-btn"
                  onClick={() => setQuizStarted(true)}
                  className="bg-white hover:bg-zinc-200 text-black text-[11px] font-bold uppercase tracking-widest py-2.5 px-6 rounded-sm transition-all shadow-md active:scale-95 cursor-pointer"
                >
                  Launch Finder Tool
                </button>
              </div>
            ) : quizResults ? (
              <div id="quiz-results" className="space-y-6 animate-fadeIn">
                <div className="text-center py-2 space-y-1">
                  <div className="text-blue-400 font-mono text-[10px] uppercase font-bold tracking-widest">Analysis Complete</div>
                  <h3 className="text-xl font-serif italic text-white font-medium">Your Best Synced Career Matches</h3>
                  <p className="text-zinc-500 text-xs max-w-lg mx-auto">
                    We weighed your preferences against standard professional requirements. Click on any recommendation to examine it in full detail, or dispatch a custom scenario into our counselor database!
                  </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  {quizResults.map((career, i) => (
                    <div
                      key={career.id}
                      onClick={() => {
                        setSelectedCareerId(career.id);
                        document.getElementById("careers-browser")?.scrollIntoView({ behavior: "smooth" });
                      }}
                      className="border border-[#27272A] bg-[#18181B]/40 hover:bg-[#18181B] p-5 rounded-sm cursor-pointer hover:border-blue-500/50 transition-all text-left relative overflow-hidden flex flex-col justify-between"
                    >
                      <div className="absolute top-0 right-0 p-3 text-[9px] font-mono text-blue-400 font-bold uppercase tracking-wide">
                        MatchRank #0{i + 1}
                      </div>

                      <div className="space-y-3 pt-2">
                        <div className="h-9 w-9 text-blue-450 bg-blue-600/10 border border-blue-550/20 rounded-sm flex items-center justify-center">
                          <CareerIcon name={career.icon} className="w-4 h-4" />
                        </div>
                        <div>
                          <h4 className="font-semibold text-sm text-[#E4E4E7] group-hover:text-white">{career.title}</h4>
                          <span className="text-[9px] font-mono uppercase tracking-wide bg-[#0E0E10] py-0.5 px-1.5 border border-[#27272A] rounded-sm inline-block mt-1">
                            {career.category === "Technical" ? "Technical" : "Non-Tech"}
                          </span>
                        </div>
                        <p className="text-xs text-zinc-400 leading-relaxed">
                          {career.shortDescription}
                        </p>
                      </div>

                      <div className="flex gap-2 pt-4">
                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            setSelectedCareerId(career.id);
                            setActiveDetailTab("paths");
                            document.getElementById("careers-browser")?.scrollIntoView({ behavior: "smooth" });
                          }}
                          className="text-[10px] text-blue-400 flex items-center gap-1 hover:underline font-bold uppercase tracking-wider font-mono"
                        >
                          View Pathways <ArrowRight className="w-3 h-3" />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-4">
                  <button
                    onClick={() => {
                      const list = quizResults.map((c) => c.title).join(", ");
                      handleAskAICounselor(`In my Career Fit quiz, my top matching careers were: ${list}. Can you explain exactly why these careers fit well together, and what a 6-month master plan would look like to explore these options?`);
                    }}
                    className="w-full sm:w-auto text-[11px] bg-blue-600 hover:bg-blue-500 text-white font-bold uppercase tracking-wider px-5 py-2.5 rounded-sm active:scale-95 transition-all flex items-center justify-center gap-1.5 shadow-lg shadow-blue-500/15 cursor-pointer"
                  >
                    <Sparkles className="w-3.5 h-3.5 text-amber-300 animate-pulse" /> Send Profile to Advisor
                  </button>
                  <button
                    onClick={handleResetQuiz}
                    className="w-full sm:w-auto text-[10px] text-zinc-400 hover:text-white border border-[#27272A] hover:border-zinc-700 px-4 py-2.5 rounded-sm uppercase tracking-wider transition-all flex items-center justify-center gap-1 font-mono"
                  >
                    <RefreshCw className="w-3 h-3" /> Restart Quiz
                  </button>
                </div>
              </div>
            ) : (
              <div id="quiz-question-card" className="mx-auto max-w-xl bg-[#18181B]/55 p-6 rounded-sm border border-[#27272A] space-y-6">
                
                {/* Score progress Tracker */}
                <div className="flex items-center justify-between border-b border-[#27272A]/80 pb-3">
                  <span className="text-[10px] font-mono text-zinc-550 font-bold uppercase tracking-wider">
                    Question {quizCurrentIndex + 1} of {quizQuestions.length}
                  </span>
                  <div className="h-1.5 w-32 bg-[#0E0E10] rounded-sm overflow-hidden">
                    <div 
                      className="bg-blue-600 h-full transition-all duration-300 shadow-lg shadow-blue-500/50" 
                      style={{ width: `${((quizCurrentIndex + 1) / quizQuestions.length) * 100}%` }}
                    />
                  </div>
                </div>

                <h3 className="text-base sm:text-lg font-serif italic text-white font-medium tracking-tight">
                  {quizQuestions[quizCurrentIndex].question}
                </h3>

                <div className="space-y-2.5">
                  {quizQuestions[quizCurrentIndex].options.map((opt, i) => (
                    <button
                      key={i}
                      onClick={() => handleQuizAnswer(opt.trait)}
                      className="w-full text-left bg-[#0E0E10] hover:bg-[#18181B] border border-[#27272A]/70 hover:border-blue-500/30 p-4 rounded-sm text-xs sm:text-sm text-zinc-300 hover:text-white transition-all cursor-pointer select-none active:scale-[0.99] flex items-center gap-3 group"
                    >
                      <span className="h-6 w-6 rounded-sm bg-[#18181B] border border-[#27272A] group-hover:border-blue-400/50 flex items-center justify-center text-[10px] text-zinc-550 shrink-0 uppercase font-mono font-bold">
                        {String.fromCharCode(65 + i)}
                      </span>
                      <span>{opt.text}</span>
                    </button>
                  ))}
                </div>

                <div className="flex justify-between text-[11px] text-zinc-500 mt-2">
                  <span>Choose option to proceed automatically</span>
                  <button 
                    onClick={handleResetQuiz} 
                    className="hover:text-zinc-200 underline font-mono flex items-center gap-1 uppercase tracking-wider text-[10px]"
                  >
                    Cancel Quiz
                  </button>
                </div>

              </div>
            )}

          </div>
        </section>
        <section id="counselor-chat" className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-4 space-y-4">
            <div className="space-y-2">
              <span className="text-[10px] font-mono font-bold tracking-widest text-blue-400 uppercase bg-[#18181B] border border-[#27272A] px-2.5 py-1 rounded-sm">
                Personalized AI Consulting
              </span>
              <h2 className="text-2xl font-serif italic font-medium text-white tracking-tight mt-2">
                AI Tech Career Counselor
              </h2>
              <p className="text-zinc-450 text-xs leading-relaxed">
                Connect live with our pre-conditioned AI Career Guide! Powered by server-secure <strong>Gemini 3.5 Flash</strong>, it builds custom transition paths and outlines detailed skill progression systems tailored exactly to your circumstances.
              </p>
            </div>

            <div className="bg-[#18181B]/55 border border-[#27272A] rounded-sm p-4 space-y-3">
              <h4 className="text-[10px] font-bold text-zinc-400 font-mono uppercase tracking-wider flex items-center gap-1.5">
                <Layers className="w-3.5 h-3.5 text-blue-500" /> Recommended Scenarios
              </h4>
              <div className="flex flex-col gap-2">
                {quickTopics.map((topic, id) => (
                  <button
                    key={id}
                    onClick={() => handleAskAICounselor(topic.query)}
                    className="w-full text-left bg-[#0E0E10] hover:bg-[#18181B] border border-[#27272A]/70 hover:border-blue-500/20 text-[10px] font-mono p-2.5 rounded-sm text-zinc-400 hover:text-blue-400 transition-all leading-relaxed cursor-pointer"
                  >
                    &ldquo;{topic.label}&rdquo;
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div id="chat-interface" className="lg:col-span-8 bg-[#0E0E10] border border-[#27272A] rounded-sm flex flex-col h-[520px] shadow-lg overflow-hidden">
            
            {/* Terminal prompt header */}
            <div className="bg-[#18181B] py-3.5 px-4 border-b border-[#27272A] flex items-center justify-between">
              <div className="flex items-center gap-2">
                <div className="h-2 w-2 rounded-full bg-blue-500 animate-pulse" />
                <span className="text-[10px] font-mono text-zinc-400 font-bold uppercase tracking-wider">
                  SESSION CONSOLE // SECURE_SOCKET_LIVE
                </span>
              </div>
              <button
                onClick={() => setChatMessages([
                  {
                    id: "welcome",
                    role: "assistant",
                    content: "Hello! I am your AI Tech Career Counselor. Ask me anything about engineering roles, business positions, learning roadmaps, self-training, or transitioning into tech from other sectors!"
                  }
                ])}
                className="text-[9px] text-zinc-500 hover:text-zinc-300 font-mono uppercase tracking-wider font-bold flex items-center gap-1 cursor-pointer"
                title="Wipe Chat History"
              >
                <RefreshCw className="w-2.5 h-2.5" /> Reset Log
              </button>
            </div>

            {/* Chat Body messages list */}
            <div className="flex-1 overflow-y-auto p-4 space-y-4 max-h-[400px]">
              {chatMessages.map((msg) => {
                const isAI = msg.role === "assistant";
                return (
                  <div
                    key={msg.id}
                    className={cn(
                      "flex flex-col gap-1 max-w-[85%] rounded-sm p-4 text-xs leading-relaxed",
                      isAI
                        ? "bg-[#18181B]/80 border border-[#27272A] rounded-tl-none text-zinc-300 mr-auto"
                        : "bg-blue-600/10 border border-blue-550/15 rounded-tr-none text-zinc-200 ml-auto"
                    )}
                  >
                    {!isAI && (
                      <div className="text-[9px] font-mono font-bold text-blue-400 uppercase tracking-widest shrink-0 pb-1 border-b border-[#27272A]/40 mb-1">
                        You
                      </div>
                    )}
                    {isAI && (
                      <div className="flex items-center gap-1.5 text-[9px] font-mono font-bold text-blue-400 uppercase tracking-widest shrink-0 mb-2 border-b border-[#27272A]/75 pb-1">
                        <Sparkles className="w-3.5 h-3.5 text-amber-300" /> Advisor AI
                      </div>
                    )}
                    <div className="w-full text-zinc-300">
                      {isAI ? renderMarkdown(msg.content) : <p>{msg.content}</p>}
                    </div>
                  </div>
                );
              })}

              {/* Loader visual feedback item */}
              {isChatLoading && (
                <div className="flex gap-2 bg-[#18181B]/55 border border-[#27272A] rounded-sm rounded-tl-none p-3.5 max-w-[65%] mr-auto items-center text-[10px] font-mono text-zinc-400">
                  <Loader2 className="w-4 h-4 text-blue-500 animate-spin" />
                  <span>AI Advisor is charting paths...</span>
                </div>
              )}

              <div ref={chatBottomRef} />
            </div>

            {/* Bottom prompt Input Form */}
            <form onSubmit={handleSendChatMessage} className="bg-[#18181B] p-3 border-t border-[#27272A] flex items-center gap-3">
              <input
                type="text"
                placeholder="Ask about bootcamps, entry roadmaps, salary trends..."
                value={userInput}
                onChange={(e) => setUserInput(e.target.value)}
                disabled={isChatLoading}
                className="flex-1 bg-[#0E0E10] border border-[#27272A] rounded-sm px-4 py-3 text-xs text-zinc-100 placeholder-zinc-500 focus:outline-none focus:border-blue-500 disabled:opacity-50"
              />
              <button
                type="submit"
                disabled={!userInput.trim() || isChatLoading}
                className="h-11 w-11 rounded-sm bg-blue-600 hover:bg-blue-500 text-white flex items-center justify-center shrink-0 active:scale-95 transition-all disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer shadow-lg shadow-blue-500/10"
              >
                <Send className="w-4 h-4" />
              </button>
            </form>

          </div>
        </section>

      </main>

      {/* Footer system specs indicators */}
      <footer className="border-t border-[#27272A] bg-[#0E0E10] py-10 px-4 text-center mt-12 relative z-10 text-zinc-550 text-xs">
        <div className="max-w-7xl mx-auto space-y-2">
          <p className="font-serif italic text-[#E4E4E7] text-sm">
            Tech Career Atlas &copy; 2026. All rights research curated locally.
          </p>
          <p className="max-w-xl mx-auto leading-relaxed text-zinc-500 text-[11px]">
            Designed for aspiring professionals seeking targeted learning roadmaps, self-training recommendations, and realistic transitions. Integrates secure on-demand deep modeling using Google Gemini.
          </p>
          <div className="pt-2 flex justify-center gap-4 text-[8px] font-mono text-zinc-650 tracking-widest uppercase">
            <span>VERSION: 1.2.0</span>
            <span>&bull;</span>
            <span>PLATFORM: COGNITIVE_UI</span>
            <span>&bull;</span>
            <span>SECURE SYSTEM</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
