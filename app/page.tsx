"use client";

import Link from "next/link";
import { useState, useEffect, useRef } from "react";
import {
  Zap, ArrowRight, BookOpen, Brain, Users, BarChart3,
  CheckCircle2, Star, ChevronRight, Flame, Trophy,
  Sparkles, Target, Clock, Shield, Cpu, Lightbulb, GraduationCap,
  Play, MousePointer2,
} from "lucide-react";
import { ThemeToggle } from "@/components/ThemeToggle";

/* ── Animated Counter Hook ───────────────────────────────── */
function useCounter(target: number, duration = 1800) {
  const [count, setCount] = useState(0);
  const ref = useRef<HTMLDivElement>(null);
  const started = useRef(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !started.current) {
          started.current = true;
          const startTime = performance.now();
          const tick = (now: number) => {
            const progress = Math.min((now - startTime) / duration, 1);
            const ease = 1 - Math.pow(1 - progress, 3);
            setCount(Math.round(ease * target));
            if (progress < 1) requestAnimationFrame(tick);
          };
          requestAnimationFrame(tick);
        }
      },
      { threshold: 0.5 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [target, duration]);

  return { count, ref };
}

/* ── Floating Particle ──────────────────────────────────── */
function FloatingDot({ style }: { style: React.CSSProperties }) {
  return (
    <div
      className="absolute rounded-full bg-orange-500/25 pointer-events-none"
      style={style}
    />
  );
}

/* ── Stat Counter Card ──────────────────────────────────── */
function StatCard({ value, suffix, label, icon: Icon }: {
  value: number;
  suffix: string;
  label: string;
  icon: React.ElementType;
}) {
  const { count, ref } = useCounter(value, 1600);
  return (
    <div ref={ref} className="text-center">
      <div className="text-3xl md:text-4xl font-black gradient-text count-up">
        {count.toLocaleString()}{suffix}
      </div>
      <div className="text-xs text-[--fg-muted] mt-1.5 flex items-center justify-center gap-1.5">
        <Icon size={11} className="text-orange-400" />
        {label}
      </div>
    </div>
  );
}

/* ── Data ──────────────────────────────────────────────────── */
const EXAMS = [
  { name: "JEE Mains/Advanced", icon: "⚛️", category: "Engineering", border: "hover:border-blue-500/30" },
  { name: "NEET", icon: "🏥", category: "Medical", border: "hover:border-green-500/30" },
  { name: "UPSC CSE", icon: "🏛️", category: "Civil Services", border: "hover:border-purple-500/30" },
  { name: "CAT / MBA", icon: "📊", category: "Management", border: "hover:border-yellow-500/30" },
  { name: "GATE", icon: "⚙️", category: "PG Engg.", border: "hover:border-cyan-500/30" },
  { name: "Class 10 Boards", icon: "📚", category: "Secondary", border: "hover:border-pink-500/30" },
  { name: "Class 12 Boards", icon: "🎓", category: "Higher Sec.", border: "hover:border-indigo-500/30" },
  { name: "SSC / Banking", icon: "🏦", category: "Govt. Jobs", border: "hover:border-orange-500/30" },
];

const AI_AGENTS = [
  { value: "socrates", name: "Socrates", tagline: "The Challenger", desc: "Asks thought-provoking questions so you discover answers yourself.", iq: "IQ 130+ · Conceptual", icon: "🦉", badgeColor: "border-violet-500/20 text-violet-400 bg-violet-500/8", bestFor: "Deep conceptual understanding" },
  { value: "arjun", name: "Arjun", tagline: "The Strategist", desc: "Military-precision scheduling and performance analytics for exam cracking.", iq: "IQ 120+ · Exam-focused", icon: "🎯", badgeColor: "border-orange-500/20 text-orange-400 bg-orange-500/8", bestFor: "Competitive exam cracking" },
  { value: "nova", name: "Nova", tagline: "The Explainer", desc: "Breaks complex topics into analogies, visuals, and step-by-step walkthroughs.", iq: "Adaptive · Beginner-friendly", icon: "⭐", badgeColor: "border-cyan-500/20 text-cyan-400 bg-cyan-500/8", bestFor: "Building from scratch" },
  { value: "asha", name: "Asha", tagline: "The Motivator", desc: "Emotional intelligence coaching — keeps your streak alive on tough days.", iq: "EQ-focused · All levels", icon: "💪", badgeColor: "border-pink-500/20 text-pink-400 bg-pink-500/8", bestFor: "Staying consistent" },
];

const FEATURES = [
  { icon: Brain, title: "AI Agentic Teacher", desc: "4 specialised AI mentors — each tuned to your IQ and learning style.", color: "text-orange-400", bg: "bg-orange-500/8" },
  { icon: BarChart3, title: "Progress Analytics", desc: "Live charts, streaks, and heatmaps across every subject.", color: "text-cyan-400", bg: "bg-cyan-500/8" },
  { icon: Target, title: "Exam Goal Tracker", desc: "Set exam + date → get your personalised roadmap instantly.", color: "text-green-400", bg: "bg-green-500/8" },
  { icon: Users, title: "Peer Community", desc: "Match with students at your exact level. Compete on leaderboards.", color: "text-purple-400", bg: "bg-purple-500/8" },
  { icon: BookOpen, title: "Smart Library", desc: "AI-curated notes and videos tailored to your syllabus.", color: "text-yellow-400", bg: "bg-yellow-500/8" },
  { icon: Flame, title: "Streaks & Gamification", desc: "XP, badges, and weekly leaderboards to make habits stick.", color: "text-red-400", bg: "bg-red-500/8" },
];



/* ── Floating particles (static positions for SSR safety) ── */
const DOTS = [
  { w: 6, h: 6, top: "12%", left: "8%", animDuration: "8s", animDelay: "0s" },
  { w: 4, h: 4, top: "25%", left: "92%", animDuration: "11s", animDelay: "1.5s" },
  { w: 8, h: 8, top: "62%", left: "5%", animDuration: "14s", animDelay: "3s" },
  { w: 5, h: 5, top: "80%", left: "88%", animDuration: "9s", animDelay: "0.8s" },
  { w: 3, h: 3, top: "42%", left: "95%", animDuration: "12s", animDelay: "2.2s" },
  { w: 7, h: 7, top: "18%", left: "50%", animDuration: "16s", animDelay: "1s" },
  { w: 4, h: 4, top: "75%", left: "30%", animDuration: "10s", animDelay: "4s" },
];

/* ── Navbar ───────────────────────────────────────────────── */
function Navbar() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 px-4 sm:px-6">
      <div className={`max-w-7xl mx-auto transition-all duration-500 ${scrolled ? "mt-2" : "mt-3"}`}>
        <div className={`flex items-center justify-between h-15 px-4 rounded-2xl transition-all duration-500 ${scrolled ? "glass shadow-xl shadow-black/20" : "bg-transparent"}`}>

          <Link href="/" className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-xl bg-orange-500 flex items-center justify-center orange-glow flex-shrink-0">
              <Zap size={16} className="text-white" />
            </div>
            <span className="font-bold text-lg" style={{ color: "var(--fg)" }}>AlchPrep</span>
          </Link>

          <div className="hidden md:flex items-center gap-6 text-sm font-medium" style={{ color: "var(--fg-muted)" }}>
            {["#features", "#exams", "#ai-agents"].map((href, i) => (
              <a key={href} href={href} className="nav-hover hover:text-[--fg] transition-colors">
                {["Features", "Exams", "AI Agents"][i]}
              </a>
            ))}
          </div>

          <div className="flex items-center gap-3">
            <ThemeToggle />
            <Link href="/login" className="hidden sm:block text-sm font-medium transition-colors px-3 py-1.5 rounded-lg hover:bg-[--surface]" style={{ color: "var(--fg-muted)" }}>
              Log in
            </Link>
            <Link href="/signup" className="text-sm bg-orange-500 hover:bg-orange-600 text-white font-semibold px-4 py-2 rounded-xl transition-all orange-glow active:scale-95">
              Get Started →
            </Link>
          </div>
        </div>
      </div>
    </nav>
  );
}

/* ── Main ────────────────────────────────────────────────── */
export default function LandingPage() {
  const [selectedExam, setSelectedExam] = useState("");

  return (
    <div className="min-h-screen overflow-x-hidden" style={{ background: "var(--bg)" }}>
      <Navbar />

      {/* ══ HERO ══════════════════════════════════════════ */}
      <section className="hero-bg hero-grid relative min-h-screen flex flex-col items-center justify-center text-center px-4 pt-28 pb-20 overflow-hidden">

        {/* Floating ambient orbs */}
        <div className="orb-a absolute top-1/4 left-[12%] w-80 h-80 rounded-full blur-[120px] pointer-events-none bg-orange-500/10" />
        <div className="orb-b absolute bottom-1/4 right-[10%] w-96 h-96 rounded-full blur-[140px] pointer-events-none bg-orange-600/7" />
        <div className="orb-a absolute top-[60%] left-[50%] w-64 h-64 rounded-full blur-[100px] pointer-events-none bg-orange-400/5" style={{ animationDelay: "4s" }} />

        {/* Floating dots */}
        {DOTS.map((d, i) => (
          <FloatingDot key={i} style={{
            width: d.w, height: d.h,
            top: d.top, left: d.left,
            animation: `floatA ${d.animDuration} ease-in-out infinite`,
            animationDelay: d.animDelay,
            opacity: 0.35,
          }} />
        ))}

        {/* Hackathon badge */}
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border text-xs font-semibold mb-4 animate-fade-up" style={{ animationDelay: "0s", background: "rgba(249,115,22,0.06)", borderColor: "rgba(249,115,22,0.18)", color: "#fb923c" }}>
          <span>🏆</span>
          Backed by <span className="font-black">DSU DevHack</span> · AMD Slingshot Hackathon
        </div>

        {/* Badge */}
        <div className="relative inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-orange-500/20 bg-orange-500/8 text-orange-400 text-sm font-medium mb-8 animate-fade-up overflow-hidden" style={{ animationDelay: "0.05s" }}>
          <div className="shimmer absolute inset-0 rounded-full" />
          <span className="relative flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-orange-400 animate-pulse" />
            India&apos;s first Gamified Learning Platform with Dynamic Roadmaps
            <span className="w-2 h-2 rounded-full bg-orange-400 animate-pulse" />
          </span>
        </div>

        {/* Headline — staggered lines */}
        <h1 className="text-4xl sm:text-5xl md:text-7xl font-black max-w-5xl leading-[1.08] mb-6" style={{ color: "var(--fg)" }}>
          <span className="block animate-fade-up" style={{ animationDelay: "0.1s" }}>Study Smarter with</span>
          <span className="block gradient-text animate-fade-up" style={{ animationDelay: "0.22s" }}>Your Personal</span>
          <span className="block animate-fade-up" style={{ animationDelay: "0.34s" }}>AI Teacher</span>
        </h1>

        <p className="text-lg md:text-xl max-w-2xl leading-relaxed mb-10 animate-fade-up" style={{ color: "var(--fg-muted)", animationDelay: "0.46s" }}>
          Not built for the masses — built for <span style={{ color: "var(--fg)", fontWeight: 600 }}>you</span>. AlchPrep adapts a live roadmap to your unique learning trajectory, wraps it in XP &amp; streaks, and makes exam prep something every Indian student can access — regardless of budget.
        </p>

        {/* CTA row */}
        <div className="flex flex-col sm:flex-row gap-4 items-center animate-fade-up" style={{ animationDelay: "0.58s" }}>
          <Link href="/signup"
            className="relative group flex items-center gap-2 bg-orange-500 hover:bg-orange-600 text-white font-bold px-9 py-4 rounded-2xl text-base transition-all orange-glow hover:scale-105 active:scale-100 overflow-hidden"
          >
            {/* Shimmer sweep */}
            <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
              style={{ background: "linear-gradient(90deg,transparent 0%,rgba(255,255,255,0.15) 50%,transparent 100%)", backgroundSize: "200% 100%", animation: "shimmer 1.5s infinite" }} />
            <Zap size={18} className="relative z-10" />
            <span className="relative z-10">Start Learning Free</span>
          </Link>
          <Link href="/home"
            className="flex items-center gap-2 px-8 py-4 rounded-2xl border border-[--border] font-semibold text-base hover:border-orange-500/30 transition-all backdrop-blur-sm group"
            style={{ background: "var(--surface-2)", color: "var(--fg)" }}
          >
            <Play size={15} className="text-orange-400 group-hover:translate-x-0.5 transition-transform" />
            Quick Preview
          </Link>
        </div>

        {/* Scroll hint */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 animate-fade-up" style={{ animationDelay: "1.2s" }}>
          <div className="text-[10px] uppercase tracking-widest" style={{ color: "var(--fg-muted)" }}>Scroll to explore</div>
          <div className="w-5 h-8 rounded-full border flex items-center justify-center" style={{ borderColor: "var(--border)" }}>
            <div className="w-1.5 h-1.5 rounded-full bg-orange-400 animate-bounce" />
          </div>
        </div>

        {/* ── Stats ── */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-12 mt-24 max-w-3xl w-full animate-fade-up" style={{ animationDelay: "0.7s" }}>
          <StatCard value={10000} suffix="+" label="Active Students" icon={Users} />
          <StatCard value={50000} suffix="+" label="Study Hours Logged" icon={Clock} />
          <StatCard value={8} suffix="" label="Exam Categories" icon={Trophy} />
          <StatCard value={34} suffix="%" label="Avg. Score Boost" icon={BarChart3} />
        </div>

        {/* ── Dashboard Preview ── */}
        <div className="mt-20 w-full max-w-5xl mx-auto relative animate-fade-up" style={{ animationDelay: "0.85s" }}>
          <div className="rounded-2xl border overflow-hidden shadow-2xl shadow-orange-500/10 rotating-border">
            {/* Browser chrome */}
            <div className="flex items-center gap-2 px-4 py-3 border-b" style={{ background: "var(--bg)", borderColor: "var(--border)" }}>
              <div className="flex gap-1.5">
                <div className="w-3 h-3 rounded-full bg-red-500/70" />
                <div className="w-3 h-3 rounded-full bg-yellow-500/70" />
                <div className="w-3 h-3 rounded-full bg-green-500/70" />
              </div>
              <div className="flex-1 mx-4 rounded-lg px-3 py-1 text-xs" style={{ background: "var(--surface-2)", color: "var(--fg-muted)" }}>
                alchprep.in/home
              </div>
              <MousePointer2 size={12} className="text-orange-400 animate-pulse" />
            </div>
            {/* Mock dashboard */}
            <div className="flex h-60 md:h-76" style={{ background: "var(--surface)" }}>
              {/* Sidebar mock */}
              <div className="w-14 md:w-52 hidden sm:flex flex-col justify-between p-3 border-r" style={{ background: "var(--bg)", borderColor: "var(--border)" }}>
                <div className="space-y-1">
                  {["Home", "Tasks", "Library", "Community"].map((item, i) => (
                    <div key={item} className={`flex items-center gap-2 px-2 py-2 rounded-lg text-xs ${i === 0 ? "bg-orange-500/15 text-orange-400" : ""}`} style={{ color: i !== 0 ? "var(--fg-muted)" : "" }}>
                      <div className={`w-2 h-2 rounded-full ${i === 0 ? "bg-orange-400" : ""}`} style={{ background: i !== 0 ? "var(--border)" : "" }} />
                      <span className="hidden md:block">{item}</span>
                    </div>
                  ))}
                </div>
                <div className="flex items-center gap-2 px-2">
                  <div className="w-6 h-6 rounded-full border-2 border-orange-500/30 bg-orange-500/15" />
                  <div className="hidden md:block space-y-1">
                    <div className="w-16 h-2 rounded" style={{ background: "var(--border)" }} />
                    <div className="w-10 h-1.5 rounded" style={{ background: "var(--border)" }} />
                  </div>
                </div>
              </div>
              {/* Content mock */}
              <div className="flex-1 p-4 space-y-3">
                <div className="flex gap-3">
                  <div className="flex-1 rounded-xl border p-3" style={{ background: "linear-gradient(135deg,rgba(255,107,0,0.06),transparent)", borderColor: "rgba(255,107,0,0.15)" }}>
                    <div className="flex items-center gap-2 mb-2">
                      <div className="w-8 h-8 rounded-full  border-2 border-orange-500/30 bg-orange-500/15 flex items-center justify-center">
                        <span className="text-sm">🎯</span>
                      </div>
                      <div>
                        <div className="text-[10px] text-orange-400 font-semibold">Arjun · Strategist AI</div>
                        <div className="w-20 h-1.5 rounded mt-1" style={{ background: "var(--border)" }} />
                      </div>
                    </div>
                    <div className="space-y-1.5">
                      <div className="w-full h-2 rounded" style={{ background: "var(--surface-2)" }} />
                      <div className="w-3/4 h-2 rounded" style={{ background: "var(--surface-2)" }} />
                    </div>
                  </div>
                  <div className="grid grid-cols-2 gap-2 w-36">
                    {["3h 20m", "22.3h", "18 topics", "67%"].map(v => (
                      <div key={v} className="rounded-lg p-2 border" style={{ background: "var(--surface-2)", borderColor: "var(--border)" }}>
                        <div className="text-[10px] text-orange-400 font-bold">{v}</div>
                        <div className="w-full h-1 rounded mt-1" style={{ background: "var(--border)" }} />
                      </div>
                    ))}
                  </div>
                </div>
                {/* Chart bars */}
                <div className="rounded-xl p-3 border" style={{ background: "var(--bg)", borderColor: "var(--border)" }}>
                  <div className="text-[10px] mb-2" style={{ color: "var(--fg-muted)" }}>Study Progress</div>
                  <div className="flex items-end gap-1 h-10">
                    {[40, 70, 50, 90, 65, 85, 75].map((h, i) => (
                      <div key={i} className="flex-1 rounded-t-sm bg-gradient-to-t from-orange-500 to-orange-400/30"
                        style={{ height: `${h}%`, opacity: 0.65 + i * 0.05, animationDelay: `${i * 0.1}s` }} />
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
          {/* Halo glow under card */}
          <div className="absolute -bottom-8 left-1/2 -translate-x-1/2 w-3/4 h-10 bg-orange-500/20 rounded-full blur-3xl" />
        </div>
      </section>

      {/* ══ FEATURES ═══════════════════════════════════════ */}
      <section id="features" className="py-24 px-4 relative" style={{ background: "var(--bg-alt)" }}>
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <div className="inline-flex items-center gap-2 text-orange-400 text-sm font-semibold uppercase tracking-widest mb-4">
              <Sparkles size={14} /> Everything You Need
            </div>
            <h2 className="text-3xl md:text-5xl font-black leading-tight" style={{ color: "var(--fg)" }}>
              Built for India&apos;s <span className="gradient-text">300M students</span>
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {FEATURES.map(({ icon: Icon, title, desc, color, bg }) => (
              <div key={title} className="dark-card p-6 card-hover glow-border group">
                <div className={`w-11 h-11 rounded-xl ${bg} flex items-center justify-center mb-4 transition-transform group-hover:scale-110 duration-300`}>
                  <Icon size={22} className={color} />
                </div>
                <h3 className="font-bold text-base mb-2" style={{ color: "var(--fg)" }}>{title}</h3>
                <p className="text-sm leading-relaxed" style={{ color: "var(--fg-muted)" }}>{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ══ EXAM SELECTOR ══════════════════════════════════ */}
      <section id="exams" className="py-24 px-4" style={{ background: "var(--bg)" }}>
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-14">
            <div className="inline-flex items-center gap-2 text-orange-400 text-sm font-semibold uppercase tracking-widest mb-4">
              <GraduationCap size={14} /> Exam Categories
            </div>
            <h2 className="text-3xl md:text-5xl font-black" style={{ color: "var(--fg)" }}>
              Which exam are you <span className="gradient-text">preparing for?</span>
            </h2>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            {EXAMS.map((exam) => (
              <button key={exam.name} onClick={() => setSelectedExam(exam.name)}
                className={`relative dark-card p-5 text-left transition-all duration-200 card-hover glow-border rounded-2xl border
                  ${selectedExam === exam.name ? "ring-2 ring-orange-500 ring-offset-1 scale-[1.03]" : `border-[--card-border] ${exam.border}`}`}
              >
                <div className="text-3xl mb-3">{exam.icon}</div>
                <div className="font-bold text-sm leading-tight" style={{ color: "var(--fg)" }}>{exam.name}</div>
                <div className="text-xs mt-1" style={{ color: "var(--fg-muted)" }}>{exam.category}</div>
                {selectedExam === exam.name && (
                  <div className="absolute top-3 right-3"><CheckCircle2 size={15} className="text-orange-400" /></div>
                )}
              </button>
            ))}
          </div>
          {selectedExam && (
            <div className="mt-8 rounded-2xl bg-orange-500/8 border border-orange-500/20 p-5 flex items-center justify-between flex-wrap gap-4 animate-fade-up">
              <div>
                <p className="text-orange-300 font-semibold text-lg">{EXAMS.find(e => e.name === selectedExam)?.icon} {selectedExam} selected!</p>
                <p className="text-sm mt-1" style={{ color: "var(--fg-muted)" }}>We'll create your personalised AI roadmap instantly.</p>
              </div>
              <Link href={`/signup?exam=${encodeURIComponent(selectedExam)}`}
                className="flex items-center gap-2 bg-orange-500 hover:bg-orange-600 text-white font-bold px-6 py-3 rounded-xl transition-all orange-glow">
                Start Preparing <ArrowRight size={16} />
              </Link>
            </div>
          )}
        </div>
      </section>

      {/* ══ AI AGENTS ══════════════════════════════════════ */}
      <section id="ai-agents" className="py-24 px-4" style={{ background: "var(--bg-alt)" }}>
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-14">
            <div className="inline-flex items-center gap-2 text-orange-400 text-sm font-semibold uppercase tracking-widest mb-4"><Cpu size={14} /> AI Agents</div>
            <h2 className="text-3xl md:text-5xl font-black" style={{ color: "var(--fg)" }}>Choose your <span className="gradient-text">AI mentor</span></h2>
            <p className="mt-4 max-w-xl mx-auto text-sm" style={{ color: "var(--fg-muted)" }}>Each has a unique personality and teaching approach tuned to a different IQ level.</p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {AI_AGENTS.map((agent) => (
              <div key={agent.value} className="dark-card p-5 card-hover glow-border transition-all duration-200 flex flex-col">
                <div className="text-4xl mb-4">{agent.icon}</div>
                <div className={`inline-block text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full border mb-3 ${agent.badgeColor}`}>{agent.iq}</div>
                <h3 className="font-black text-xl" style={{ color: "var(--fg)" }}>{agent.name}</h3>
                <p className="text-orange-400/80 text-xs font-semibold italic mb-2">&ldquo;{agent.tagline}&rdquo;</p>
                <p className="text-sm leading-relaxed flex-1" style={{ color: "var(--fg-muted)" }}>{agent.desc}</p>
                <div className="mt-4 pt-4 border-t space-y-1.5" style={{ borderColor: "var(--border)" }}>
                  <div className="flex items-center gap-1.5 text-xs" style={{ color: "var(--fg-muted)" }}>
                    <Lightbulb size={11} className="text-orange-400" /> Best for: <span style={{ color: "var(--fg)" }}>{agent.bestFor}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
          <div className="mt-10 text-center">
            <Link href="/signup" className="inline-flex items-center gap-2 text-orange-400 hover:text-orange-300 font-semibold text-sm border border-orange-500/20 px-5 py-2.5 rounded-xl hover:bg-orange-500/5 transition-colors">
              Take the IQ Quiz — we&apos;ll assign the perfect agent <ChevronRight size={14} />
            </Link>
          </div>
        </div>
      </section>

      {/* ══ HOW IT WORKS ═══════════════════════════════════ */}
      <section className="py-24 px-4" style={{ background: "var(--bg)" }}>
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-14">
            <h2 className="text-3xl md:text-5xl font-black" style={{ color: "var(--fg)" }}>Get started in <span className="gradient-text">60 seconds</span></h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { n: "01", title: "Quick Signup", desc: "Tell us your exam and style. Use Quick Start to jump in instantly.", icon: Zap },
              { n: "02", title: "Meet Your AI", desc: "Your agent analyses your baseline and builds a day-by-day roadmap to your exam date.", icon: Brain },
              { n: "03", title: "Track & Win", desc: "Streak, leaderboard, progress charts — watch yourself improve in real time.", icon: Trophy },
            ].map(({ n, title, desc, icon: Icon }) => (
              <div key={n} className="relative text-center">
                <div className="w-16 h-16 rounded-2xl bg-orange-500/10 border border-orange-500/20 flex items-center justify-center mx-auto mb-5">
                  <Icon size={26} className="text-orange-400" />
                </div>
                <div className="text-5xl font-black absolute top-0 left-1/2 -translate-x-1/2 select-none" style={{ color: "var(--surface-2)", opacity: 0.6 }}>{n}</div>
                <h3 className="font-bold text-lg mb-2" style={{ color: "var(--fg)" }}>{title}</h3>
                <p className="text-sm leading-relaxed" style={{ color: "var(--fg-muted)" }}>{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>



      {/* ══ CTA ════════════════════════════════════════════ */}
      <section className="py-24 px-4 relative overflow-hidden" style={{ background: "var(--bg)" }}>
        <div className="absolute inset-0 pointer-events-none" style={{ background: "radial-gradient(ellipse 60% 60% at 50% 50%, rgba(255,107,0,0.06), transparent)" }} />
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-3/4 h-px bg-gradient-to-r from-transparent via-orange-500/40 to-transparent" />
        <div className="max-w-3xl mx-auto text-center relative z-10">
          <div className="text-6xl mb-6 animate-bounce">🔥</div>
          <h2 className="text-3xl md:text-5xl font-black mb-4" style={{ color: "var(--fg)" }}>
            Your topper journey<br />starts <span className="gradient-text">today</span>
          </h2>
          <p className="text-lg mb-10 max-w-xl mx-auto" style={{ color: "var(--fg-muted)" }}>
            Join 10,000+ Indian students already using AlchPrep to crush their exams. Free forever for basic access.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/signup" className="relative flex items-center justify-center gap-2 bg-orange-500 hover:bg-orange-600 text-white font-bold px-10 py-4 rounded-2xl text-base transition-all orange-glow hover:scale-105 active:scale-100 overflow-hidden group">
              <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity" style={{ background: "linear-gradient(90deg,transparent,rgba(255,255,255,0.1),transparent)", animation: "shimmer 1.5s infinite" }} />
              <Zap size={18} className="relative z-10" />
              <span className="relative z-10">Create Free Account</span>
            </Link>
            <Link href="/home" className="flex items-center justify-center gap-2 px-8 py-4 rounded-2xl border font-semibold text-base hover:border-orange-500/30 transition-all" style={{ borderColor: "var(--border)", background: "var(--surface)", color: "var(--fg)" }}>
              <Play size={15} className="text-orange-400" /> Explore Dashboard
            </Link>
          </div>
          <p className="text-xs mt-6 flex items-center justify-center gap-1.5" style={{ color: "var(--fg-muted)" }}>
            <Shield size={11} /> No credit card · Free tier forever · Cancel anytime
          </p>
        </div>
      </section>

      {/* ══ FOOTER ═════════════════════════════════════════ */}
      <footer className="border-t py-10 px-4" style={{ background: "var(--bg-alt)", borderColor: "var(--border)" }}>
        <div className="max-w-6xl mx-auto flex flex-col items-center gap-5">
          <div className="flex items-center gap-4 flex-wrap justify-center">
            <div className="flex items-center gap-2">
              <div className="w-7 h-7 rounded-lg bg-orange-500 flex items-center justify-center"><Zap size={14} className="text-white" /></div>
              <span className="font-bold" style={{ color: "var(--fg)" }}>AlchPrep</span>
            </div>
            <div className="text-xs px-3 py-1 rounded-full flex items-center gap-1.5 font-semibold"
              style={{ background: "rgba(249,115,22,0.08)", border: "1px solid rgba(249,115,22,0.18)", color: "#fb923c" }}>
              🏆 Backed by <strong>DSU DevHack</strong> · AMD Slingshot Hackathon
            </div>
          </div>
          <p className="text-xs text-center" style={{ color: "var(--fg-muted)" }}>Built with ❤️ for India&apos;s 300M students · © 2026 AlchPrep</p>
          <div className="flex items-center gap-4 text-xs" style={{ color: "var(--fg-muted)" }}>
            {["Privacy", "Terms", "Contact"].map(l => <a key={l} href="#" className="hover:text-orange-400 transition-colors">{l}</a>)}
          </div>
        </div>
      </footer>
    </div>
  );
}
