"use client";

import { useState } from "react";
import {
    AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip,
    ResponsiveContainer, RadarChart, Radar, PolarGrid,
    PolarAngleAxis, PolarRadiusAxis,
} from "recharts";
import {
    Sparkles, Flame, TrendingUp, Clock, BookOpen, Target, Send,
    ChevronRight, Trophy, Star, Zap, Bell, Calendar,
    GraduationCap, CheckSquare, Brain, ArrowUpRight,
    BatteryCharging, Cpu, Layers, Activity, BarChart3,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { toast } from "sonner";

/* ── Mock Data ──────────────────────────────────────────── */
const progressData = [
    { day: "Mon", hours: 1.5, target: 3 },
    { day: "Tue", hours: 3.2, target: 3 },
    { day: "Wed", hours: 2.1, target: 3 },
    { day: "Thu", hours: 4.0, target: 3 },
    { day: "Fri", hours: 2.8, target: 3 },
    { day: "Sat", hours: 5.1, target: 3 },
    { day: "Sun", hours: 3.6, target: 3 },
];

const radarData = [
    { subject: "Maths", score: 78 },
    { subject: "Physics", score: 60 },
    { subject: "Chem", score: 82 },
    { subject: "Speed", score: 70 },
    { subject: "Accuracy", score: 74 },
];

const LEADERBOARD = [
    { rank: 1, name: "Anjali R.", score: 4280, avatar: "A", delta: "+120", badge: "🥇" },
    { rank: 2, name: "Karan M.", score: 4105, avatar: "K", delta: "+80", badge: "🥈" },
    { rank: 3, name: "Rahul V.", score: 3990, avatar: "R", delta: "+60", badge: "🥉", isMe: true },
    { rank: 4, name: "Priya S.", score: 3850, avatar: "P", delta: "+45", badge: "4th" },
    { rank: 5, name: "Siddharth P.", score: 3700, avatar: "S", delta: "+30", badge: "5th" },
];

const UPCOMING_EXAMS = [
    { name: "JEE Mock Test #9", date: "Mar 1", daysLeft: 2, subject: "Full Syllabus", urgency: "high" as const },
    { name: "Chemistry Weekly Quiz", date: "Mar 5", daysLeft: 5, subject: "Organic Chem", urgency: "medium" as const },
    { name: "JEE Mains 2026", date: "Apr 12", daysLeft: 43, subject: "Full Syllabus", urgency: "low" as const },
];

const AGENTS = [
    { id: "arjun", name: "Arjun", icon: "🎯", desc: "Strategist", color: "text-orange-400", ring: "ring-orange-500/30" },
    { id: "socrates", name: "Socrates", icon: "🦉", desc: "Challenger", color: "text-violet-400", ring: "ring-violet-500/30" },
    { id: "nova", name: "Nova", icon: "⭐", desc: "Explainer", color: "text-cyan-400", ring: "ring-cyan-500/30" },
    { id: "asha", name: "Asha", icon: "💪", desc: "Motivator", color: "text-pink-400", ring: "ring-pink-500/30" },
];

/* ── Heatmap ─────────────────────────────────────────────── */
function generateHeatmap() {
    const data: { date: string; count: number }[] = [];
    const today = new Date();
    for (let i = 364; i >= 0; i--) {
        const d = new Date(today);
        d.setDate(today.getDate() - i);
        const r = Math.random();
        data.push({ date: d.toISOString().slice(0, 10), count: r < 0.3 ? 0 : r < 0.55 ? 1 : r < 0.75 ? 2 : r < 0.88 ? 3 : 4 });
    }
    return data;
}
const heatmapData = generateHeatmap();

function StudyHeatmap() {
    const [hovered, setHovered] = useState<null | { date: string; count: number }>(null);
    const weeks: { date: string; count: number }[][] = [];
    let week: { date: string; count: number }[] = [];
    const today = new Date();
    const first = new Date(today);
    first.setDate(today.getDate() - 364);
    for (let p = 0; p < first.getDay(); p++) week.push({ date: "", count: -1 });
    heatmapData.forEach(d => {
        week.push(d);
        if (week.length === 7) { weeks.push(week); week = []; }
    });
    if (week.length) weeks.push(week);

    const color = (n: number) => {
        if (n === -1) return "transparent";
        if (n === 0) return "var(--surface-2)";
        if (n === 1) return "#7C3010";
        if (n === 2) return "#C2410C";
        if (n === 3) return "#EA580C";
        return "#FF6B00";
    };

    return (
        <div className="space-y-2">
            <div className="overflow-x-auto pb-1">
                <div className="flex gap-[3px] min-w-max">
                    {weeks.map((w, wi) => (
                        <div key={wi} className="flex flex-col gap-[3px]">
                            {w.map((cell, di) => (
                                <div key={di}
                                    onMouseEnter={() => cell.count >= 0 && setHovered(cell)}
                                    onMouseLeave={() => setHovered(null)}
                                    className="w-[10px] h-[10px] rounded-[2px] transition-transform hover:scale-125 cursor-default"
                                    style={{ backgroundColor: color(cell.count) }} />
                            ))}
                        </div>
                    ))}
                </div>
            </div>
            <div className="flex items-center justify-between text-[10px]">
                <div className="flex items-center gap-1" style={{ color: "var(--fg-muted)" }}>
                    <span>Less</span>
                    {[0, 1, 2, 3, 4].map(v => <div key={v} className="w-2.5 h-2.5 rounded-[2px]" style={{ backgroundColor: color(v) }} />)}
                    <span>More</span>
                </div>
                {hovered && hovered.count >= 0 && (
                    <span style={{ color: "var(--fg-muted)" }}>{hovered.count === 0 ? "No activity" : `${hovered.count} session${hovered.count > 1 ? "s" : ""}`} · {hovered.date}</span>
                )}
            </div>
        </div>
    );
}

/* ── Custom Tooltip ─────────────────────────────────────── */
const ChartTooltip = ({ active, payload, label }: any) => {
    if (active && payload?.length) {
        return (
            <div className="rounded-xl px-3 py-2 text-xs shadow-xl border" style={{ background: "var(--surface)", borderColor: "var(--border)" }}>
                <p style={{ color: "var(--fg-muted)" }}>{label}</p>
                <p className="text-orange-400 font-bold">{payload[0].value}h studied</p>
            </div>
        );
    }
    return null;
};

/* ── Circular XP Ring ────────────────────────────────────── */
function XPRing({ xp, maxXP, level }: { xp: number; maxXP: number; level: number }) {
    const pct = (xp / maxXP) * 100;
    const r = 42;
    const circ = 2 * Math.PI * r;
    const dashOffset = circ - (pct / 100) * circ;
    return (
        <div className="relative w-24 h-24 mx-auto">
            <svg viewBox="0 0 100 100" className="w-full h-full -rotate-90">
                <circle cx="50" cy="50" r={r} fill="none" stroke="var(--surface-2)" strokeWidth="8" />
                <circle cx="50" cy="50" r={r} fill="none" stroke="url(#xpGrad)" strokeWidth="8"
                    strokeDasharray={circ} strokeDashoffset={dashOffset} strokeLinecap="round" className="transition-all duration-1000" />
                <defs>
                    <linearGradient id="xpGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                        <stop offset="0%" stopColor="#FF6B00" />
                        <stop offset="100%" stopColor="#FFB347" />
                    </linearGradient>
                </defs>
            </svg>
            <div className="absolute inset-0 flex flex-col items-center justify-center">
                <div className="text-xs font-black text-orange-400">Lv.{level}</div>
                <div className="text-[9px]" style={{ color: "var(--fg-muted)" }}>{xp}/{maxXP}</div>
                <div className="text-[8px] text-orange-400/60">XP</div>
            </div>
        </div>
    );
}

/* ── Main ───────────────────────────────────────────────── */
export default function HomePage() {
    const [aiMessage, setAiMessage] = useState("");
    const [activeAgent, setActiveAgent] = useState("arjun");

    const handleAsk = () => {
        if (!aiMessage.trim()) return;
        toast.info(`${AGENTS.find(a => a.id === activeAgent)?.name} is thinking...`, { duration: 2000 });
        setAiMessage("");
    };

    const urgencyConfig = {
        high: { bg: "rgba(239,68,68,0.08)", border: "rgba(239,68,68,0.2)", color: "#f87171" },
        medium: { bg: "rgba(249,115,22,0.08)", border: "rgba(249,115,22,0.2)", color: "#fb923c" },
        low: { bg: "transparent", border: "var(--border)", color: "var(--fg-muted)" },
    } as const;

    return (
        <div className="space-y-5">

            {/* ── Top Bar ───────────────────────────────────── */}
            <div className="flex items-center justify-between flex-wrap gap-3">
                <div>
                    <h1 className="text-xl md:text-2xl font-black" style={{ color: "var(--fg)" }}>
                        Good evening, <span className="gradient-text">Rahul</span> 👋
                    </h1>
                    <p className="text-sm mt-0.5" style={{ color: "var(--fg-muted)" }}>Sat · 28 Feb 2026 · JEE Advanced prep — Day 58 of 335</p>
                </div>
                <div className="flex items-center gap-2">
                    <button className="w-9 h-9 rounded-xl flex items-center justify-center hover:border-orange-500/30 transition-colors relative"
                        style={{ background: "var(--surface)", border: "1px solid var(--border)" }}>
                        <Bell size={15} style={{ color: "var(--fg-muted)" }} />
                        <span className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full bg-orange-500" />
                    </button>
                    <Badge className="bg-orange-500/10 text-orange-400 border border-orange-500/20 hover:bg-orange-500/10 text-xs px-2.5 py-1">
                        <Flame size={12} className="mr-1" /> 14-day streak
                    </Badge>
                </div>
            </div>

            {/* ── Hero Stats Row ────────────────────────────── */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                {([
                    { label: "Today", value: "3h 20m", sub: "+45m vs yesterday", icon: Clock, up: true, glow: "rgba(249,115,22,0.35)", iconBg: "rgba(249,115,22,0.08)", iconBorder: "rgba(249,115,22,0.18)", iconColor: "#fb923c" },
                    { label: "This Week", value: "22.3h", sub: "+12% vs last week", icon: TrendingUp, up: true, glow: "rgba(34,211,238,0.30)", iconBg: "rgba(34,211,238,0.08)", iconBorder: "rgba(34,211,238,0.18)", iconColor: "#22d3ee" },
                    { label: "Topics Done", value: "18 / 24", sub: "5 topics left", icon: BookOpen, up: false, glow: "rgba(74,222,128,0.30)", iconBg: "rgba(74,222,128,0.08)", iconBorder: "rgba(74,222,128,0.18)", iconColor: "#4ade80" },
                    { label: "Goal", value: "67%", sub: "On track ✓", icon: Target, up: true, glow: "rgba(168,85,247,0.30)", iconBg: "rgba(168,85,247,0.08)", iconBorder: "rgba(168,85,247,0.18)", iconColor: "#c084fc" },
                ] as const).map(({ label, value, icon: Icon, sub, up, glow, iconBg, iconBorder, iconColor }) => (
                    <div key={label} className="dark-card p-4 card-hover relative overflow-hidden">
                        <div className="absolute -right-4 -top-4 w-16 h-16 rounded-full blur-2xl opacity-30"
                            style={{ background: glow }} />
                        <div className="flex items-start justify-between mb-2 relative z-10">
                            <span className="text-xs" style={{ color: "var(--fg-muted)" }}>{label}</span>
                            <div className="w-7 h-7 rounded-lg flex items-center justify-center"
                                style={{ background: iconBg, border: `1px solid ${iconBorder}` }}>
                                <Icon size={13} style={{ color: iconColor }} />
                            </div>
                        </div>
                        <div className="text-2xl font-black relative z-10" style={{ color: "var(--fg)" }}>{value}</div>
                        <div className="text-xs mt-1 relative z-10 flex items-center gap-1"
                            style={{ color: up ? "#4ade80" : "var(--fg-muted)" }}>
                            {up && <ArrowUpRight size={10} />}{sub}
                        </div>
                    </div>
                ))}
            </div>

            {/* ── AI Agent + XP Level ──────────────────────── */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">

                {/* AI Agent card — 2/3 width */}
                <div className="dark-card rounded-2xl overflow-hidden lg:col-span-2">
                    {/* Agent tabs */}
                    <div className="flex border-b overflow-x-auto" style={{ borderColor: "var(--border)" }}>
                        {AGENTS.map(agent => (
                            <button key={agent.id} onClick={() => setActiveAgent(agent.id)}
                                className={`flex items-center gap-2 px-4 py-3 text-xs font-semibold whitespace-nowrap transition-all border-b-2
                  ${activeAgent === agent.id ? `border-orange-500 bg-orange-500/5 ${agent.color}` : "border-transparent hover:bg-[var(--surface-2)]"}`}
                                style={{ color: activeAgent === agent.id ? "" : "var(--fg-muted)" }}>
                                <span>{agent.icon}</span>{agent.name}
                                <span className="text-[10px] hidden sm:block" style={{ color: "var(--fg-muted)" }}>{agent.desc}</span>
                            </button>
                        ))}
                    </div>
                    <div className="p-5">
                        {(() => {
                            const agent = AGENTS.find(a => a.id === activeAgent)!;
                            return (
                                <div className="flex items-start gap-4">
                                    <div className="relative flex-shrink-0">
                                        <div className={`w-14 h-14 rounded-full bg-orange-500/10 border-2 border-orange-500/30 flex items-center justify-center ring-4 ${agent.ring}`}>
                                            <span className="text-2xl">{agent.icon}</span>
                                        </div>
                                        <div className="absolute -bottom-0.5 -right-0.5 w-3.5 h-3.5 rounded-full bg-green-500 border-2" style={{ borderColor: "var(--surface)" }} />
                                    </div>
                                    <div className="flex-1 space-y-3 min-w-0">
                                        <div>
                                            <div className="flex items-center gap-2 mb-1">
                                                <span className={`text-xs font-bold ${agent.color} uppercase tracking-wide`}>{agent.name} · {agent.desc} AI</span>
                                                <Badge className="bg-green-500/10 text-green-400 border-green-500/20 text-[10px] px-1.5 h-4">Live</Badge>
                                            </div>
                                            <p className="text-sm leading-relaxed" style={{ color: "var(--fg)" }}>
                                                Great streak! 🔥 Your JEE Calculus score jumped <span className="text-orange-400 font-bold">+14%</span> this week.
                                                Today: focus on <span className="text-orange-400 font-semibold">Integration Techniques</span> — you&apos;re 78% through it.
                                            </p>
                                        </div>
                                        <div className="flex flex-wrap gap-2">
                                            {["Integration by Parts →", "Mock Test Strategy →", "Weak Topics Dashboard →"].map(t => (
                                                <button key={t} className="text-xs px-2.5 py-1 rounded-lg border transition-all hover:scale-105"
                                                    style={{ background: "var(--surface-2)", borderColor: "var(--border)", color: "var(--fg-muted)" }}
                                                    onMouseEnter={e => { (e.currentTarget as HTMLButtonElement).style.borderColor = "rgba(249,115,22,0.4)"; (e.currentTarget as HTMLButtonElement).style.color = "#fb923c"; }}
                                                    onMouseLeave={e => { (e.currentTarget as HTMLButtonElement).style.borderColor = "var(--border)"; (e.currentTarget as HTMLButtonElement).style.color = "var(--fg-muted)"; }}>
                                                    {t}
                                                </button>
                                            ))}
                                        </div>
                                        <div className="flex gap-2">
                                            <input type="text" value={aiMessage} onChange={e => setAiMessage(e.target.value)}
                                                onKeyDown={e => e.key === "Enter" && handleAsk()}
                                                placeholder={`Ask ${agent.name} anything...`}
                                                className="flex-1 rounded-xl px-3 py-2 text-sm border focus:outline-none transition-colors"
                                                style={{ background: "var(--surface-2)", borderColor: "var(--border)", color: "var(--fg)" }} />
                                            <Button size="sm" onClick={handleAsk} className="bg-orange-500 hover:bg-orange-600 text-white px-3 rounded-xl flex-shrink-0">
                                                <Send size={13} />
                                            </Button>
                                        </div>
                                    </div>
                                </div>
                            );
                        })()}
                    </div>
                </div>

                {/* XP & Level — 1/3 width */}
                <div className="dark-card rounded-2xl p-5 flex flex-col items-center gap-4">
                    <div className="text-center">
                        <h3 className="text-xs font-bold uppercase tracking-wider mb-1" style={{ color: "var(--fg-muted)" }}>Your Level</h3>
                        <p className="text-xs" style={{ color: "var(--fg-muted)" }}>JEE Warrior — Rank #3</p>
                    </div>
                    <XPRing xp={3990} maxXP={4500} level={12} />
                    <div className="w-full space-y-2">
                        {[
                            { label: "Maths", val: 78, color: "bg-orange-500" },
                            { label: "Physics", val: 60, color: "bg-cyan-500" },
                            { label: "Chemistry", val: 82, color: "bg-green-500" },
                        ].map(({ label, val, color }) => (
                            <div key={label}>
                                <div className="flex justify-between text-[11px] mb-1" style={{ color: "var(--fg-muted)" }}>
                                    <span>{label}</span><span className="font-bold" style={{ color: "var(--fg)" }}>{val}%</span>
                                </div>
                                <div className="h-1.5 rounded-full overflow-hidden" style={{ background: "var(--surface-2)" }}>
                                    <div className={`h-full ${color} rounded-full`} style={{ width: `${val}%` }} />
                                </div>
                            </div>
                        ))}
                    </div>
                    <Button size="sm" variant="outline"
                        className="w-full text-xs border-orange-500/20 text-orange-400 hover:bg-orange-500/10"
                        onClick={() => toast.info("Opening full performance report...")}>
                        <Activity size={12} className="mr-1.5" /> Full Report
                    </Button>
                </div>
            </div>

            {/* ── Progress Graph + Radar ────────────────────── */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">

                {/* Area Chart — 2/3 */}
                <div className="dark-card p-5 lg:col-span-2">
                    <div className="flex items-center justify-between mb-4 flex-wrap gap-2">
                        <div>
                            <h2 className="text-sm font-bold flex items-center gap-2" style={{ color: "var(--fg)" }}>
                                <TrendingUp size={15} className="text-orange-400" /> Weekly Study Progress
                            </h2>
                            <p className="text-xs mt-0.5" style={{ color: "var(--fg-muted)" }}>Avg: <span className="text-orange-400 font-semibold">3.19h</span> · ↑ 6% vs last week</p>
                        </div>
                        <div className="flex items-center gap-3 text-[10px]" style={{ color: "var(--fg-muted)" }}>
                            <span className="flex items-center gap-1.5"><span className="w-2 h-2 rounded-full bg-orange-500" />Actual</span>
                            <span className="flex items-center gap-1.5"><span className="w-2 h-2 rounded-full" style={{ background: "var(--surface-2)" }} />Target</span>
                        </div>
                    </div>
                    <ResponsiveContainer width="100%" height={180}>
                        <AreaChart data={progressData} margin={{ top: 5, right: 5, bottom: 0, left: -20 }}>
                            <defs>
                                <linearGradient id="og2" x1="0" y1="0" x2="0" y2="1">
                                    <stop offset="5%" stopColor="#FF6B00" stopOpacity={0.3} />
                                    <stop offset="95%" stopColor="#FF6B00" stopOpacity={0} />
                                </linearGradient>
                            </defs>
                            <CartesianGrid strokeDasharray="3 3" stroke="var(--surface-2)" vertical={false} />
                            <XAxis dataKey="day" tick={{ fill: "var(--fg-muted)", fontSize: 10 }} axisLine={false} tickLine={false} />
                            <YAxis tick={{ fill: "var(--fg-muted)", fontSize: 10 }} axisLine={false} tickLine={false} tickFormatter={v => `${v}h`} />
                            <Tooltip content={<ChartTooltip />} />
                            <Area type="monotone" dataKey="target" stroke="var(--border)" strokeWidth={1.5} strokeDasharray="4 4" fill="none" dot={false} />
                            <Area type="monotone" dataKey="hours" stroke="#FF6B00" strokeWidth={2.5} fill="url(#og2)"
                                dot={{ fill: "#FF6B00", r: 3, strokeWidth: 0 }}
                                activeDot={{ fill: "#FF6B00", r: 5, stroke: "#FF6B00", strokeWidth: 2, strokeOpacity: 0.4 }} />
                        </AreaChart>
                    </ResponsiveContainer>
                </div>

                {/* Radar Chart — 1/3 */}
                <div className="dark-card p-5 flex flex-col">
                    <h2 className="text-sm font-bold mb-1 flex items-center gap-2" style={{ color: "var(--fg)" }}>
                        <Cpu size={15} className="text-orange-400" /> Performance Radar
                    </h2>
                    <p className="text-xs mb-3" style={{ color: "var(--fg-muted)" }}>vs. JEE Advanced benchmark</p>
                    <div className="flex-1 min-h-[160px]">
                        <ResponsiveContainer width="100%" height={160}>
                            <RadarChart data={radarData}>
                                <PolarGrid stroke="var(--surface-2)" />
                                <PolarAngleAxis dataKey="subject" tick={{ fontSize: 10, fill: "var(--fg-muted)" }} />
                                <PolarRadiusAxis angle={30} domain={[0, 100]} tick={false} axisLine={false} />
                                <Radar name="You" dataKey="score" stroke="#FF6B00" fill="#FF6B00" fillOpacity={0.15} strokeWidth={2} />
                            </RadarChart>
                        </ResponsiveContainer>
                    </div>
                    <div className="grid grid-cols-3 gap-2 mt-2">
                        {radarData.map(d => (
                            <div key={d.subject} className="text-center rounded-lg p-1.5" style={{ background: "var(--surface-2)" }}>
                                <div className="text-xs font-black text-orange-400">{d.score}%</div>
                                <div className="text-[9px]" style={{ color: "var(--fg-muted)" }}>{d.subject}</div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>

            {/* ── Streak Heatmap + Leaderboard + Upcoming ─── */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">

                {/* Heatmap — lg:col-span-2 */}
                <div className="dark-card p-5 lg:col-span-2">
                    <div className="flex items-center justify-between mb-4">
                        <h2 className="text-sm font-bold flex items-center gap-2" style={{ color: "var(--fg)" }}>
                            <Flame size={15} className="text-orange-400" /> Study Streak
                        </h2>
                        <div className="text-right">
                            <div className="text-2xl font-black text-orange-400">14</div>
                            <div className="text-[10px]" style={{ color: "var(--fg-muted)" }}>day streak</div>
                        </div>
                    </div>
                    <StudyHeatmap />
                    <div className="grid grid-cols-3 gap-2 mt-4">
                        {[{ l: "Current", v: "14 days", a: true }, { l: "Best", v: "31 days", a: false }, { l: "Total", v: "142 days", a: false }].map(({ l, v, a }) => (
                            <div key={l} className={`rounded-xl p-2.5 text-center border`}
                                style={{ background: a ? "rgba(255,107,0,0.05)" : "var(--surface-2)", borderColor: a ? "rgba(255,107,0,0.15)" : "var(--border)" }}>
                                <div className={`text-sm font-black ${a ? "text-orange-400" : ""}`} style={{ color: a ? "" : "var(--fg)" }}>{v}</div>
                                <div className="text-[10px] mt-0.5" style={{ color: "var(--fg-muted)" }}>{l}</div>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Leaderboard — lg:col-span-1 */}
                <div className="dark-card p-5">
                    <div className="flex items-center justify-between mb-4">
                        <h2 className="text-sm font-bold flex items-center gap-2" style={{ color: "var(--fg)" }}>
                            <Trophy size={15} className="text-orange-400" /> Weekly Rank
                        </h2>
                        <button onClick={() => { window.location.href = "/community"; }} className="text-[10px] text-orange-400 hover:text-orange-300">View all →</button>
                    </div>
                    <div className="space-y-2">
                        {LEADERBOARD.map(({ rank, name, score, avatar, delta, badge, isMe }) => (
                            <div key={rank}
                                className={`flex items-center gap-2.5 rounded-xl p-2.5 transition-colors`}
                                style={{ background: isMe ? "rgba(255,107,0,0.06)" : "transparent", border: isMe ? "1px solid rgba(255,107,0,0.15)" : "1px solid transparent" }}>
                                <span className="text-sm w-4 text-center">{badge}</span>
                                <div className={`w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold flex-shrink-0`}
                                    style={{ background: isMe ? "rgba(255,107,0,0.15)" : "var(--surface-2)", color: isMe ? "#fb923c" : "var(--fg-muted)", border: isMe ? "1px solid rgba(255,107,0,0.3)" : "none" }}>
                                    {avatar}
                                </div>
                                <div className="flex-1 min-w-0">
                                    <div className="text-xs font-semibold truncate" style={{ color: isMe ? "#fb923c" : "var(--fg)" }}>{name}{isMe && " (you)"}</div>
                                    <div className="text-[10px]" style={{ color: "var(--fg-muted)" }}>{score.toLocaleString()} XP</div>
                                </div>
                                <span className="text-[10px] text-green-500">{delta}</span>
                            </div>
                        ))}
                    </div>
                </div>
            </div>

            {/* ── Upcoming Exams ─────────────────────────────── */}
            <div className="dark-card p-5">
                <div className="flex items-center justify-between mb-4">
                    <h2 className="text-sm font-bold flex items-center gap-2" style={{ color: "var(--fg)" }}>
                        <Calendar size={15} className="text-orange-400" /> Upcoming Exams & Tests
                    </h2>
                    <Button variant="ghost" size="sm" className="text-xs text-orange-400 hover:text-orange-300 px-2 h-7" style={{ "--tw-ring-color": "transparent" } as any}>
                        + Add exam
                    </Button>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                    {UPCOMING_EXAMS.map(({ name, date, daysLeft, subject, urgency }) => {
                        const uc = urgencyConfig[urgency];
                        return (
                            <div key={name}
                                className="flex items-center gap-3 rounded-xl p-3.5 transition-colors"
                                style={{ background: "var(--surface-2)", border: "1px solid var(--border)" }}>
                                <div className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0"
                                    style={{ background: uc.bg, border: `1px solid ${uc.border}`, color: uc.color }}>
                                    <GraduationCap size={16} />
                                </div>
                                <div className="flex-1 min-w-0">
                                    <div className="text-sm font-medium truncate" style={{ color: "var(--fg)" }}>{name}</div>
                                    <div className="text-xs mt-0.5" style={{ color: "var(--fg-muted)" }}>{subject}</div>
                                </div>
                                <div className="text-right flex-shrink-0">
                                    <div className="text-xs font-black" style={{ color: uc.color }}>{daysLeft}d</div>
                                    <div className="text-[10px]" style={{ color: "var(--fg-muted)" }}>{date}</div>
                                </div>
                            </div>
                        );
                    })}
                </div>
            </div>

            {/* ── Today's Plan ─────────────────────────────── */}
            <div className="dark-card p-5">
                <div className="flex items-center justify-between mb-4">
                    <h2 className="text-sm font-bold flex items-center gap-2" style={{ color: "var(--fg)" }}>
                        <CheckSquare size={15} className="text-orange-400" /> Today&apos;s Plan
                    </h2>
                    <div className="flex items-center gap-2">
                        <span className="text-xs" style={{ color: "var(--fg-muted)" }}>1 / 3 done</span>
                        <Button size="sm" variant="ghost" className="text-xs text-orange-400 h-6 px-2" onClick={() => { window.location.href = "/tasks"; }}>
                            View Roadmap <ChevronRight size={11} />
                        </Button>
                    </div>
                </div>
                <div className="space-y-3">
                    {[
                        { title: "Calculus — Integration by Parts", progress: 78, done: false, xp: 120, subject: "Maths" },
                        { title: "Physics — Laws of Motion (Revision)", progress: 100, done: true, xp: 90, subject: "Physics" },
                        { title: "Chemistry — Periodic Table Quiz", progress: 45, done: false, xp: 60, subject: "Chemistry" },
                    ].map(({ title, progress, done, xp, subject }) => (
                        <div key={title} className="flex items-center gap-3 p-3 rounded-xl border transition-colors hover:border-orange-500/15"
                            style={{ background: "var(--surface-2)", borderColor: "var(--border)" }}>
                            <div className={`w-5 h-5 rounded-md border flex-shrink-0 flex items-center justify-center cursor-pointer transition-all
                ${done ? "bg-orange-500 border-orange-500" : "border-gray-600 hover:border-orange-500/50"}`}>
                                {done && <svg viewBox="0 0 12 12" className="w-3 h-3 fill-none stroke-white stroke-2"><polyline points="2,6 5,9 10,3" /></svg>}
                            </div>
                            <div className="flex-1 min-w-0">
                                <div className={`text-sm font-medium ${done ? "line-through" : ""}`} style={{ color: done ? "var(--fg-muted)" : "var(--fg)" }}>{title}</div>
                                <div className="flex items-center gap-2 mt-1.5">
                                    <Progress value={progress} className="h-1.5 flex-1" style={{ background: "var(--surface)" }} />
                                    <span className="text-xs" style={{ color: "var(--fg-muted)" }}>{progress}%</span>
                                </div>
                            </div>
                            <div className="text-right flex-shrink-0 space-y-0.5">
                                <div className="text-xs font-semibold text-orange-400 flex items-center gap-0.5">
                                    <Star size={9} className="fill-orange-400" />{xp}
                                </div>
                                <div className="text-[10px]" style={{ color: "var(--fg-muted)" }}>{subject}</div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>

            {/* ── Quick Actions ────────────────────────────── */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                {([
                    { label: "Start Mock Test", icon: Zap, onClick: () => toast.info("Launching mock test..."), iconBg: "rgba(249,115,22,0.08)", iconBorder: "rgba(249,115,22,0.18)", iconColor: "#fb923c" },
                    { label: "View Roadmap", icon: Layers, onClick: () => { window.location.href = "/tasks"; }, iconBg: "rgba(34,211,238,0.08)", iconBorder: "rgba(34,211,238,0.18)", iconColor: "#22d3ee" },
                    { label: "Study Library", icon: BookOpen, onClick: () => { window.location.href = "/library"; }, iconBg: "rgba(74,222,128,0.08)", iconBorder: "rgba(74,222,128,0.18)", iconColor: "#4ade80" },
                    { label: "Leaderboard", icon: BarChart3, onClick: () => { window.location.href = "/community"; }, iconBg: "rgba(168,85,247,0.08)", iconBorder: "rgba(168,85,247,0.18)", iconColor: "#c084fc" },
                ] as const).map(({ label, icon: Icon, onClick, iconBg, iconBorder, iconColor }) => (
                    <button key={label} onClick={onClick}
                        className="dark-card p-4 flex flex-col items-center gap-2 card-hover glow-border transition-all text-center group">
                        <div className="w-10 h-10 rounded-xl flex items-center justify-center transition-transform group-hover:scale-110"
                            style={{ background: iconBg, border: `1px solid ${iconBorder}` }}>
                            <Icon size={18} style={{ color: iconColor }} />
                        </div>
                        <span className="text-xs font-semibold" style={{ color: "var(--fg)" }}>{label}</span>
                    </button>
                ))}
            </div>

        </div>
    );
}
