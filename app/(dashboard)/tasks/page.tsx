"use client";

import { useState } from "react";
import {
    Calendar, CheckSquare, Target, Clock, TrendingUp,
    ChevronRight, Flame, Star, BookOpen, Brain,
    Trophy, AlertCircle, Plus, Zap, Circle, CheckCircle2,
    BarChart3, ArrowRight, Flag, Milestone, Timer,
    GraduationCap, Lock, Unlock, Play,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { toast } from "sonner";

/* ── Types ───────────────────────────────────────────────── */
type TaskStatus = "done" | "in-progress" | "pending" | "locked";

interface Task {
    id: string;
    title: string;
    subject: string;
    xp: number;
    duration: string;
    status: TaskStatus;
    tag?: string;
}

interface WeekDay {
    day: string;
    date: string;
    isToday: boolean;
    tasks: Task[];
}

interface Milestone {
    week: number;
    title: string;
    subject: string;
    target: string;
    done: boolean;
    icon: string;
}

interface Phase {
    month: string;
    label: string;
    progress: number;
    milestones: { title: string; done: boolean; icon: string }[];
    color: string;
    bgColor: string;
}

/* ── Mock Data ───────────────────────────────────────────── */
const WEEK_DAYS: WeekDay[] = [
    {
        day: "Mon", date: "Feb 24", isToday: false,
        tasks: [
            { id: "m1", title: "Integration by Parts", subject: "Mathematics", xp: 100, duration: "45 min", status: "done", tag: "Calculus" },
            { id: "m2", title: "Newton's Laws — Deep Dive", subject: "Physics", xp: 90, duration: "30 min", status: "done", tag: "Mechanics" },
        ],
    },
    {
        day: "Tue", date: "Feb 25", isToday: false,
        tasks: [
            { id: "t1", title: "Organic Chemistry — Reactions", subject: "Chemistry", xp: 110, duration: "50 min", status: "done", tag: "Organic" },
            { id: "t2", title: "Trigonometry Practice Set", subject: "Mathematics", xp: 80, duration: "40 min", status: "done", tag: "Trigonometry" },
        ],
    },
    {
        day: "Wed", date: "Feb 26", isToday: false,
        tasks: [
            { id: "w1", title: "Work, Energy & Power", subject: "Physics", xp: 95, duration: "35 min", status: "done", tag: "Mechanics" },
            { id: "w2", title: "Matrices & Determinants", subject: "Mathematics", xp: 120, duration: "60 min", status: "in-progress", tag: "Algebra" },
        ],
    },
    {
        day: "Thu", date: "Feb 27", isToday: false,
        tasks: [
            { id: "th1", title: "Electrochemistry Basics", subject: "Chemistry", xp: 100, duration: "45 min", status: "done", tag: "P. Chemistry" },
            { id: "th2", title: "Coordinate Geometry", subject: "Mathematics", xp: 85, duration: "40 min", status: "done", tag: "Geometry" },
        ],
    },
    {
        day: "Fri", date: "Feb 28", isToday: true,
        tasks: [
            { id: "f1", title: "Integration Techniques — Mixed Practice", subject: "Mathematics", xp: 130, duration: "55 min", status: "in-progress", tag: "Calculus" },
            { id: "f2", title: "Rotational Motion Problem Set", subject: "Physics", xp: 110, duration: "50 min", status: "pending", tag: "Mechanics" },
            { id: "f3", title: "Periodic Table Fast Revision", subject: "Chemistry", xp: 60, duration: "20 min", status: "pending", tag: "Inorganic" },
        ],
    },
    {
        day: "Sat", date: "Mar 1", isToday: false,
        tasks: [
            { id: "s1", title: "Full-Length Mock Test #9", subject: "All Subjects", xp: 250, duration: "3 hrs", status: "pending", tag: "Mock Test" },
        ],
    },
    {
        day: "Sun", date: "Mar 2", isToday: false,
        tasks: [
            { id: "su1", title: "Weak Area Revision — Electrostatics", subject: "Physics", xp: 80, duration: "40 min", status: "pending", tag: "Electrostatics" },
            { id: "su2", title: "Weekly Reflection & Planning", subject: "Strategy", xp: 50, duration: "20 min", status: "pending", tag: "Planning" },
        ],
    },
];

const MONTHLY_MILESTONES: Milestone[] = [
    { week: 1, title: "Calculus Mastery", subject: "Mathematics", target: "Integration complete, 85% accuracy", done: true, icon: "📐" },
    { week: 2, title: "Mechanics Block", subject: "Physics", target: "Laws of Motion + Rotational", done: true, icon: "⚙️" },
    { week: 3, title: "Organic Chemistry", subject: "Chemistry", target: "All reaction mechanisms", done: false, icon: "⚗️" },
    { week: 4, title: "Full Mock Test", subject: "All Subjects", target: "Score ≥ 180/300", done: false, icon: "📝" },
];

const ANNUAL_PHASES: Phase[] = [
    { month: "Jan–Feb", label: "Foundation Phase", progress: 100, color: "text-green-400", bgColor: "from-green-500/15 to-green-500/5", milestones: [{ title: "NCERT Complete — All Subjects", done: true, icon: "📚" }, { title: "Basics of Calculus & Mechanics", done: true, icon: "📐" }, { title: "Periodic Table & Basics Chem.", done: true, icon: "⚗️" }] },
    { month: "Mar–Apr", label: "Core Concepts Phase", progress: 42, color: "text-orange-400", bgColor: "from-orange-500/15 to-orange-500/5", milestones: [{ title: "Advanced Integration Techniques", done: false, icon: "∫" }, { title: "Electrostatics & Modern Physics", done: false, icon: "⚡" }, { title: "Organic Chemistry Reactions", done: false, icon: "🔬" }] },
    { month: "May–Jun", label: "Practice & Mocks Phase", progress: 0, color: "text-blue-400", bgColor: "from-blue-500/15 to-blue-500/5", milestones: [{ title: "10 Full-Length Mock Tests", done: false, icon: "📝" }, { title: "Weak Area Targeted Revision", done: false, icon: "🎯" }, { title: "Score ≥ 200/300 on Mock Tests", done: false, icon: "🏆" }] },
    { month: "Jul–Aug", label: "Intensive Revision Phase", progress: 0, color: "text-purple-400", bgColor: "from-purple-500/15 to-purple-500/5", milestones: [{ title: "High-Yield Formula Sheets", done: false, icon: "📋" }, { title: "Previous Year Paper Analysis", done: false, icon: "🗂️" }, { title: "Speed & Accuracy — Final Drills", done: false, icon: "⚡" }] },
    { month: "Sep–Nov", label: "Final Push Phase", progress: 0, color: "text-red-400", bgColor: "from-red-500/15 to-red-500/5", milestones: [{ title: "Daily 4-hour Mock Sessions", done: false, icon: "🔥" }, { title: "Error Log Review", done: false, icon: "📊" }, { title: "Mindset & Exam Strategy", done: false, icon: "🧠" }] },
    { month: "Dec", label: "🎯 JEE Mains", progress: 0, color: "text-yellow-400", bgColor: "from-yellow-500/20 to-yellow-500/5", milestones: [{ title: "JEE Mains Attempt", done: false, icon: "🎓" }, { title: "JEE Advanced Prep Continues", done: false, icon: "🔥" }, { title: "Result & target AIR < 500", done: false, icon: "🏆" }] },
];

const SUBJECT_PROGRESS = [
    { subject: "Mathematics", progress: 58, topics: 24, done: 14, color: "bg-orange-500", light: "text-orange-400" },
    { subject: "Physics", progress: 45, topics: 20, done: 9, color: "bg-cyan-500", light: "text-cyan-400" },
    { subject: "Chemistry", progress: 62, topics: 18, done: 11, color: "bg-green-500", light: "text-green-400" },
];

/* ── Task Card ────────────────────────────────────────────── */
function TaskCard({ task, onToggle }: { task: Task; onToggle: (id: string) => void }) {
    const st = task.status;
    const iconEl =
        st === "done" ? <CheckCircle2 size={14} style={{ color: "#4ade80" }} /> :
            st === "in-progress" ? <Play size={14} style={{ color: "#fb923c" }} /> :
                st === "locked" ? <Lock size={14} style={{ color: "var(--fg-muted)" }} /> :
                    <Circle size={14} style={{ color: "var(--fg-muted)" }} />;
    const iconBg = st === "done" ? "rgba(74,222,128,0.08)" : st === "in-progress" ? "rgba(249,115,22,0.09)" : "transparent";
    const iconBorder = st === "done" ? "1px solid rgba(74,222,128,0.18)" : st === "in-progress" ? "1px solid rgba(249,115,22,0.2)" : "1px solid var(--border)";

    return (
        <div
            className={`flex items-center gap-3 rounded-xl p-3 cursor-pointer card-hover transition-all duration-200 ${st === "done" ? "opacity-60" : ""}`}
            style={{ background: "var(--bg-alt)", border: "1px solid var(--border)" }}
            onClick={() => st !== "locked" && onToggle(task.id)}>
            <div className="w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0"
                style={{ background: iconBg, border: iconBorder }}>
                {iconEl}
            </div>
            <div className="flex-1 min-w-0">
                <div className={`text-sm font-medium truncate ${st === "done" ? "line-through" : ""}`} style={{ color: "var(--fg)" }}>{task.title}</div>
                <div className="flex items-center gap-2 mt-0.5">
                    <span className="text-[10px]" style={{ color: "var(--fg-muted)" }}>{task.subject}</span>
                    {task.tag && (
                        <span className="text-[10px] px-1.5 py-0.5 rounded-md"
                            style={{ background: "rgba(249,115,22,0.08)", color: "#fb923c", border: "1px solid rgba(249,115,22,0.12)" }}>
                            {task.tag}
                        </span>
                    )}
                </div>
            </div>
            <div className="flex flex-col items-end gap-1 flex-shrink-0">
                <div className="flex items-center gap-1 text-xs font-semibold" style={{ color: "#fb923c" }}>
                    <Star size={10} style={{ fill: "#fb923c", color: "#fb923c" }} />{task.xp} XP
                </div>
                <div className="flex items-center gap-1 text-[10px]" style={{ color: "var(--fg-muted)" }}>
                    <Timer size={9} />{task.duration}
                </div>
            </div>
        </div>
    );
}

/* ── Weekly View ─────────────────────────────────────────── */
function WeeklyView() {
    const [tasks, setTasks] = useState<Record<string, Task["status"]>>({});

    const toggle = (id: string) => {
        setTasks(prev => {
            const current = prev[id];
            const next = current === "done" ? "pending" : "done";
            if (next === "done") toast.success("Task complete! +XP gained 🎉", { duration: 2000 });
            return { ...prev, [id]: next };
        });
    };

    const getStatus = (task: Task): TaskStatus => tasks[task.id] ?? task.status;

    const totalTasks = WEEK_DAYS.flatMap(d => d.tasks).length;
    const doneTasks = WEEK_DAYS.flatMap(d => d.tasks).filter(t => getStatus(t) === "done").length;
    const weekXP = WEEK_DAYS.flatMap(d => d.tasks).filter(t => getStatus(t) === "done").reduce((sum, t) => sum + t.xp, 0);

    return (
        <div className="space-y-5">
            {/* Week summary */}
            <div className="grid grid-cols-3 gap-3">
                {[
                    { label: "Tasks Done", value: `${doneTasks}/${totalTasks}`, icon: CheckSquare, iconColor: "#4ade80", accentBg: "rgba(74,222,128,0.08)" },
                    { label: "XP This Week", value: weekXP, icon: Star, iconColor: "#fb923c", accentBg: "rgba(249,115,22,0.08)" },
                    { label: "Streak", value: "14 🔥", icon: Flame, iconColor: "#f87171", accentBg: "rgba(248,113,113,0.08)" },
                ].map(s => (
                    <div key={s.label} className="dark-card p-4 flex items-center gap-3">
                        <div className="w-9 h-9 rounded-xl flex items-center justify-center flex-shrink-0"
                            style={{ background: s.accentBg }}>
                            <s.icon size={16} style={{ color: s.iconColor }} />
                        </div>
                        <div>
                            <div className="text-lg font-black" style={{ color: "var(--fg)" }}>{s.value}</div>
                            <div className="text-[10px]" style={{ color: "var(--fg-muted)" }}>{s.label}</div>
                        </div>
                    </div>
                ))}
            </div>

            {/* Horizontal-scroll day columns — each fixed 230px so they never crush */}
            <div className="overflow-x-auto pb-3 -mx-1">
                <div className="flex gap-3 px-1" style={{ minWidth: "max-content" }}>
                    {WEEK_DAYS.map(day => {
                        const dayDone = day.tasks.filter(t => getStatus(t) === "done").length;
                        return (
                            <div key={day.day}
                                className="rounded-2xl overflow-hidden flex-shrink-0 transition-all"
                                style={{
                                    width: "230px",
                                    background: "var(--surface)",
                                    border: day.isToday
                                        ? "2px solid rgba(249,115,22,0.42)"
                                        : "1px solid var(--card-border)",
                                    boxShadow: "var(--card-shadow)",
                                }}>
                                {/* Day header */}
                                <div className="px-3.5 py-2.5 flex items-center justify-between"
                                    style={{
                                        borderBottom: "1px solid var(--border)",
                                        background: day.isToday ? "rgba(249,115,22,0.07)" : "transparent",
                                    }}>
                                    <div>
                                        <div className="text-xs font-bold"
                                            style={{ color: day.isToday ? "#fb923c" : "var(--fg)" }}>
                                            {day.day}
                                        </div>
                                        <div className="text-[9px]" style={{ color: "var(--fg-muted)" }}>{day.date}</div>
                                    </div>
                                    <div className="flex items-center gap-1.5">
                                        {day.isToday && (
                                            <span className="text-[9px] font-bold px-1.5 py-0.5 rounded-md"
                                                style={{ background: "rgba(249,115,22,0.15)", color: "#fb923c", border: "1px solid rgba(249,115,22,0.25)" }}>
                                                Today
                                            </span>
                                        )}
                                        <span className="text-[10px] font-bold" style={{ color: "#4ade80" }}>{dayDone}/{day.tasks.length}</span>
                                    </div>
                                </div>
                                {/* Tasks */}
                                <div className="p-2.5 space-y-2">
                                    {day.tasks.map(task => (
                                        <TaskCard
                                            key={task.id}
                                            task={{ ...task, status: getStatus(task) }}
                                            onToggle={toggle}
                                        />
                                    ))}
                                </div>
                            </div>
                        );
                    })}
                </div>
            </div>
        </div>
    );
}

/* ── Monthly View ────────────────────────────────────────── */
function MonthlyView() {
    return (
        <div className="space-y-5">
            {/* March overview */}
            <div className="dark-card p-5 rounded-2xl relative overflow-hidden">
                <div className="absolute right-0 top-0 w-40 h-40 bg-orange-500/5 rounded-full blur-3xl pointer-events-none" />
                <div className="flex items-center justify-between mb-5">
                    <div>
                        <h3 className="font-black text-xl" style={{ color: "var(--fg)" }}>March 2026</h3>
                        <p className="text-sm" style={{ color: "var(--fg-muted)" }}>JEE Monthly Goal — Core Concepts Phase</p>
                    </div>
                    <div className="text-right">
                        <div className="text-2xl font-black text-orange-400">42%</div>
                        <div className="text-xs" style={{ color: "var(--fg-muted)" }}>Month complete</div>
                    </div>
                </div>
                <Progress value={42} className="h-2 mb-2" style={{ background: "var(--surface-2)" }} />
                <div className="flex items-center justify-between text-xs" style={{ color: "var(--fg-muted)" }}>
                    <span>Mar 1</span><span className="text-orange-400">Week 2 of 4</span><span>Mar 31</span>
                </div>
            </div>

            {/* Subject progress */}
            <div className="dark-card p-5 rounded-2xl">
                <h3 className="font-bold text-sm mb-4 flex items-center gap-2" style={{ color: "var(--fg)" }}>
                    <BarChart3 size={15} className="text-orange-400" /> Subject-wise Progress
                </h3>
                <div className="space-y-4">
                    {SUBJECT_PROGRESS.map(({ subject, progress, topics, done, color, light }) => (
                        <div key={subject}>
                            <div className="flex items-center justify-between mb-1.5">
                                <span className="text-sm font-medium" style={{ color: "var(--fg)" }}>{subject}</span>
                                <div style={{ color: "var(--fg-muted)" }} className="text-xs">{done}/{topics} topics · <span className={light}>{progress}%</span></div>
                            </div>
                            <div className="relative h-2 rounded-full overflow-hidden" style={{ background: "var(--surface-2)" }}>
                                <div className={`absolute left-0 top-0 h-full ${color} rounded-full transition-all duration-700`} style={{ width: `${progress}%` }} />
                            </div>
                        </div>
                    ))}
                </div>
            </div>

            {/* Weekly milestones */}
            <div className="space-y-3">
                <h3 className="font-bold text-sm flex items-center gap-2" style={{ color: "var(--fg)" }}>
                    <Flag size={14} className="text-orange-400" /> Monthly Milestones
                </h3>
                {MONTHLY_MILESTONES.map(ms => (
                    <div key={ms.week} className={`dark-card rounded-2xl overflow-hidden transition-all hover:border-orange-500/20 card-hover border ${ms.done ? "opacity-75" : ""}`} style={{ borderColor: "var(--card-border)" }}>
                        <div className="flex items-center gap-4 p-4">
                            {/* Week indicator */}
                            <div className={`rounded-xl w-12 h-12 flex flex-col items-center justify-center flex-shrink-0 ${ms.done ? "bg-green-500/10 border border-green-500/20" : "bg-orange-500/10 border border-orange-500/20"}`}>
                                <span className="text-xl">{ms.icon}</span>
                            </div>
                            <div className="flex-1 min-w-0">
                                <div className="flex items-center gap-2 flex-wrap">
                                    <span className="text-[10px] uppercase font-bold tracking-widest text-orange-400/70">Week {ms.week}</span>
                                    {ms.done && <Badge className="bg-green-500/10 text-green-400 border-green-500/20 text-[9px] h-4 px-1.5">✓ Done</Badge>}
                                </div>
                                <div className="font-bold text-sm mt-0.5" style={{ color: "var(--fg)" }}>{ms.title}</div>
                                <div className="text-xs" style={{ color: "var(--fg-muted)" }}>{ms.subject} · {ms.target}</div>
                            </div>
                            <ChevronRight size={14} className="text-gray-600 flex-shrink-0" />
                        </div>
                        {!ms.done && (
                            <div className="px-4 pb-3">
                                <Progress value={ms.week === 3 ? 40 : 0} className="h-1.5" style={{ background: "var(--surface-2)" }} />
                            </div>
                        )}
                    </div>
                ))}
            </div>
        </div>
    );
}

/* ── Annual View ─────────────────────────────────────────── */
function AnnualView() {
    const overall = 24; // % of year complete
    return (
        <div className="space-y-5">
            {/* Year overview bar */}
            <div className="dark-card p-5 rounded-2xl relative overflow-hidden">
                <div className="absolute -right-8 -top-8 w-40 h-40 bg-orange-500/5 rounded-full blur-3xl" />
                <div className="flex items-center justify-between mb-4">
                    <div>
                        <h3 className="font-black text-xl" style={{ color: "var(--fg)" }}>JEE 2026 — Year Roadmap</h3>
                        <p className="text-sm" style={{ color: "var(--fg-muted)" }}>January → December 2026 · Target AIR &lt; 500</p>
                    </div>
                    <div className="text-right">
                        <div className="text-3xl font-black gradient-text">{overall}%</div>
                        <div className="text-xs" style={{ color: "var(--fg-muted)" }}>Yearly progress</div>
                    </div>
                </div>

                {/* Timeline dots + bar */}
                <div className="relative mt-4">
                    <div className="h-2 rounded-full overflow-hidden" style={{ background: "var(--surface-2)" }}>
                        <div className="h-full rounded-full bg-gradient-to-r from-orange-600 to-orange-400 transition-all duration-700" style={{ width: `${overall}%` }} />
                    </div>
                    <div className="flex justify-between mt-2">
                        {ANNUAL_PHASES.map((p, i) => (
                            <div key={i} className="flex flex-col items-center gap-1">
                                <div className={`w-2.5 h-2.5 rounded-full -mt-4 border-2 ${p.progress === 100 ? "bg-green-500 border-green-400" : p.progress > 0 ? "bg-orange-500 border-orange-400" : "border-gray-600"}`} style={{ background: p.progress === 0 ? "var(--surface-2)" : "" }} />
                                <span className="text-[9px] hidden md:block" style={{ color: "var(--fg-muted)" }}>{p.month}</span>
                            </div>
                        ))}
                    </div>
                </div>
            </div>

            {/* Phase cards */}
            <div className="space-y-3">
                {ANNUAL_PHASES.map((phase, idx) => (
                    <div key={idx} className={`dark-card rounded-2xl overflow-hidden border card-hover glow-border transition-all`} style={{ borderColor: "var(--card-border)" }}>
                        <div className="flex items-stretch">
                            {/* Color sidebar */}
                            <div className={`w-1.5 flex-shrink-0 bg-gradient-to-b ${phase.bgColor.replace("from-", "from-").replace("to-", "to-")} opacity-80`} />

                            <div className="flex-1 p-4">
                                <div className="flex items-start justify-between gap-4">
                                    <div className="flex-1 min-w-0">
                                        <div className="flex items-center gap-2 flex-wrap mb-1">
                                            <span className="text-[10px] uppercase tracking-widest font-bold" style={{ color: "var(--fg-muted)" }}>{phase.month}</span>
                                            {phase.progress === 100 && <Badge className="bg-green-500/10 text-green-400 border-green-500/20 text-[9px] h-4 px-1.5">✓ Complete</Badge>}
                                            {phase.progress > 0 && phase.progress < 100 && <Badge className="bg-orange-500/10 text-orange-400 border-orange-500/20 text-[9px] h-4 px-1.5 animate-pulse">In Progress</Badge>}
                                            {phase.progress === 0 && <Badge className="text-[9px] h-4 px-1.5" style={{ background: "var(--surface-2)", color: "var(--fg-muted)", borderColor: "var(--border)" }}>Upcoming</Badge>}
                                        </div>
                                        <h3 className="font-bold text-base" style={{ color: "var(--fg)" }}>{phase.label}</h3>

                                        {/* Milestones */}
                                        <div className="mt-3 space-y-2">
                                            {phase.milestones.map((ms, mi) => (
                                                <div key={mi} className="flex items-center gap-2 text-sm">
                                                    <div className={`w-5 h-5 rounded-md flex items-center justify-center flex-shrink-0 text-xs ${ms.done ? "bg-green-500/15 border border-green-500/20" : "border"}`} style={{ borderColor: ms.done ? "" : "var(--border)" }}>
                                                        {ms.done ? "✓" : ms.icon}
                                                    </div>
                                                    <span className={ms.done ? "line-through text-xs" : "text-xs"} style={{ color: ms.done ? "var(--fg-muted)" : "var(--fg)" }}>{ms.title}</span>
                                                </div>
                                            ))}
                                        </div>
                                    </div>

                                    {/* Progress ring (right side) */}
                                    <div className="flex flex-col items-center flex-shrink-0">
                                        <div className="relative w-14 h-14">
                                            <svg viewBox="0 0 44 44" className="w-full h-full -rotate-90">
                                                <circle cx="22" cy="22" r="18" fill="none" stroke="var(--surface-2)" strokeWidth="4" />
                                                <circle cx="22" cy="22" r="18" fill="none" stroke={phase.progress === 100 ? "#22c55e" : phase.progress > 0 ? "#f97316" : "transparent"}
                                                    strokeWidth="4" strokeDasharray={`${(phase.progress / 100) * 113} 113`} strokeLinecap="round" className="transition-all duration-700" />
                                            </svg>
                                            <div className="absolute inset-0 flex items-center justify-center">
                                                <span className={`text-[11px] font-black ${phase.color}`}>{phase.progress}%</span>
                                            </div>
                                        </div>
                                    </div>
                                </div>

                                {/* Progress bar */}
                                {phase.progress > 0 && phase.progress < 100 && (
                                    <div className="mt-3">
                                        <Progress value={phase.progress} className="h-1.5" style={{ background: "var(--surface-2)" }} />
                                    </div>
                                )}
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}

/* ── Main Page ───────────────────────────────────────────── */
export default function TasksPage() {
    const [view, setView] = useState<"weekly" | "monthly" | "annual">("weekly");

    const VIEWS = [
        { id: "weekly", label: "Weekly Plan", icon: Calendar, desc: "Day-by-day tasks" },
        { id: "monthly", label: "Monthly Goals", icon: Target, desc: "Milestone tracker" },
        { id: "annual", label: "Annual Roadmap", icon: TrendingUp, desc: "Full year journey" },
    ] as const;

    return (
        <div className="space-y-5">

            {/* Header */}
            <div className="flex items-center justify-between flex-wrap gap-3">
                <div>
                    <h1 className="text-xl md:text-2xl font-black" style={{ color: "var(--fg)" }}>
                        Study <span className="gradient-text">Roadmap</span>
                    </h1>
                    <p className="text-sm mt-0.5" style={{ color: "var(--fg-muted)" }}>JEE Advanced 2026 · Personalised by Arjun AI</p>
                </div>
                <Button size="sm" className="bg-orange-500 hover:bg-orange-600 text-white gap-1.5 text-xs font-semibold orange-glow" onClick={() => toast.success("Task added! Your AI has updated the roadmap.")}>
                    <Plus size={13} /> Add Task
                </Button>
            </div>

            {/* View Switcher */}
            <div className="grid grid-cols-3 gap-2">
                {VIEWS.map(v => (
                    <button key={v.id} onClick={() => setView(v.id)}
                        className={`flex items-center gap-3 p-3 md:p-4 rounded-2xl border transition-all duration-200 text-left ${view === v.id ? "border-orange-500/30 bg-orange-500/10" : "dark-card hover:border-orange-500/15"}`}
                        style={{ borderColor: view === v.id ? "" : "var(--card-border)" }}>
                        <v.icon size={18} className={view === v.id ? "text-orange-400" : "text-gray-600"} />
                        <div className="min-w-0">
                            <div className={`text-sm font-bold truncate ${view === v.id ? "text-orange-400" : ""}`} style={{ color: view === v.id ? "" : "var(--fg)" }}>{v.label}</div>
                            <div className="text-[10px] hidden sm:block" style={{ color: "var(--fg-muted)" }}>{v.desc}</div>
                        </div>
                    </button>
                ))}
            </div>

            {/* Active View */}
            {view === "weekly" && <WeeklyView />}
            {view === "monthly" && <MonthlyView />}
            {view === "annual" && <AnnualView />}
        </div>
    );
}
