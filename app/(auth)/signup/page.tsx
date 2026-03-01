"use client";

import { useState, Suspense } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { toast } from "sonner";
import {
    ArrowRight, ArrowLeft, Eye, EyeOff, Check, Loader2,
    User, Mail, Lock, AtSign, BookOpen, Users, Target,
    CalendarDays, Zap, GraduationCap, Brain, Cpu,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { Calendar } from "@/components/ui/calendar";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { format } from "date-fns";

/* ── Constants ─────────────────────────────────────────── */
const STUDY_LEVELS = [
    { value: "primary", label: "Primary (Class 1–5)" },
    { value: "elementary", label: "Elementary (Class 6–8)" },
    { value: "secondary", label: "Secondary / Matric (Class 9–10)" },
    { value: "higher_secondary", label: "Higher Secondary (Class 11–12)" },
    { value: "undergraduate", label: "Undergraduate (UG)" },
    { value: "postgraduate", label: "Postgraduate (PG)" },
];

const EXAMS = [
    { value: "jee", label: "JEE Mains / Advanced", icon: "⚛️", cat: "Engineering" },
    { value: "neet", label: "NEET UG / PG", icon: "🏥", cat: "Medical" },
    { value: "upsc", label: "UPSC Civil Services", icon: "🏛️", cat: "Govt." },
    { value: "cat", label: "CAT / MBA Entrances", icon: "📊", cat: "Management" },
    { value: "gate", label: "GATE", icon: "⚙️", cat: "PG Engg." },
    { value: "board10", label: "Class 10 Boards", icon: "📚", cat: "Secondary" },
    { value: "board12", label: "Class 12 Boards", icon: "🎓", cat: "Higher Sec." },
    { value: "ssc", label: "SSC / Banking / Railway", icon: "🏦", cat: "Govt. Jobs" },
    { value: "cuet", label: "CUET / NTA", icon: "🏫", cat: "University" },
    { value: "custom", label: "Other / Custom", icon: "✏️", cat: "Custom" },
];

const AI_AGENTS = [
    {
        value: "socrates",
        name: "Socrates",
        tagline: "The Challenger",
        icon: "🦉",
        iq: "IQ 130+ · Conceptual",
        desc: "Asks you questions instead of giving answers. Best for deep understanding.",
        badge: "Philosophy-driven",
        border: "border-violet-500/30 hover:border-violet-400/50",
        selected: "ring-2 ring-violet-500 border-violet-400/50 bg-violet-500/10",
    },
    {
        value: "arjun",
        name: "Arjun",
        tagline: "The Strategist",
        icon: "🎯",
        iq: "IQ 120+ · Exam-focused",
        desc: "Precision study plans and performance analytics. Built to crack competitive exams.",
        badge: "High Performance",
        border: "border-orange-500/30 hover:border-orange-400/50",
        selected: "ring-2 ring-orange-500 border-orange-400/50 bg-orange-500/10",
    },
    {
        value: "nova",
        name: "Nova",
        tagline: "The Explainer",
        icon: "⭐",
        iq: "Adaptive · Beginner-friendly",
        desc: "Step-by-step breakdowns with analogies. Perfect for building from scratch.",
        badge: "Visual learner",
        border: "border-cyan-500/30 hover:border-cyan-400/50",
        selected: "ring-2 ring-cyan-500 border-cyan-400/50 bg-cyan-500/10",
    },
    {
        value: "asha",
        name: "Asha",
        tagline: "The Motivator",
        icon: "💪",
        iq: "EQ-focused · All levels",
        desc: "Emotional intelligence + consistency coaching. Keeps your streak alive.",
        badge: "Consistency coach",
        border: "border-pink-500/30 hover:border-pink-400/50",
        selected: "ring-2 ring-pink-500 border-pink-400/50 bg-pink-500/10",
    },
];

const DIFFICULTY_OPTIONS = [
    { value: "beginner", label: "Beginner", desc: "Easy pace, build basics", emoji: "🌱" },
    { value: "intermediate", label: "Intermediate", desc: "Balanced, progressive", emoji: "🔥" },
    { value: "advanced", label: "Advanced", desc: "Intensive, exam-ready", emoji: "⚡" },
];

const STEPS = [
    { id: 1, label: "Account", icon: User },
    { id: 2, label: "Profile", icon: BookOpen },
    { id: 3, label: "Exam", icon: GraduationCap },
    { id: 4, label: "AI Agent", icon: Brain },
    { id: 5, label: "Goals", icon: Target },
];

/* ── Inner component (uses useSearchParams) ─────────────── */
function SignupForm() {
    const searchParams = useSearchParams();
    const preselectedExam = searchParams.get("exam") || "";

    const [step, setStep] = useState(1);
    const [showPassword, setShowPassword] = useState(false);
    const [isLoading, setIsLoading] = useState(false);

    // Step 1
    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [username, setUsername] = useState("");
    const [password, setPassword] = useState("");

    // Step 2
    const [levelOfStudy, setLevelOfStudy] = useState("");
    const [connectWithPeers, setConnectWithPeers] = useState(false);

    // Step 3
    const [selectedExam, setSelectedExam] = useState(
        preselectedExam ? EXAMS.find(e => e.label.includes(preselectedExam))?.value || "" : ""
    );

    // Step 4
    const [selectedAgent, setSelectedAgent] = useState("");

    // Step 5
    const [difficulty, setDifficulty] = useState("");
    const [completionDate, setCompletionDate] = useState<Date | undefined>();
    const [showCalendar, setShowCalendar] = useState(false);

    const canProceed = () => {
        if (step === 1) return name && email && username && password.length >= 8;
        if (step === 2) return levelOfStudy !== "";
        if (step === 3) return selectedExam !== "";
        if (step === 4) return selectedAgent !== "";
        if (step === 5) return difficulty && completionDate;
        return false;
    };

    const handleQuickStart = () => {
        toast.success("Quick Start activated! 🚀", {
            description: "Jumping straight to your dashboard — you can fill your profile later.",
        });
        setTimeout(() => { window.location.href = "/home"; }, 1200);
    };

    const handleSubmit = async () => {
        setIsLoading(true);
        // TODO: Clerk signUp + Prisma user creation
        await new Promise(r => setTimeout(r, 1800));
        setIsLoading(false);
        toast.success("Account created! Welcome to AlchPrep 🎉", {
            description: `${AI_AGENTS.find(a => a.value === selectedAgent)?.name} AI is ready to teach you.`,
        });
        setTimeout(() => { window.location.href = "/home"; }, 1500);
    };

    return (
        <div className="space-y-5">
            {/* Header + Quick Start */}
            <div className="space-y-1">
                <div className="flex items-start justify-between">
                    <div>
                        <h2 className="text-2xl font-bold text-white">Create your account</h2>
                        <p className="text-gray-500 text-sm">Step {step} of {STEPS.length}</p>
                    </div>
                    <button
                        onClick={handleQuickStart}
                        className="flex items-center gap-1.5 text-xs text-orange-400 border border-orange-500/20 hover:bg-orange-500/10 px-3 py-1.5 rounded-lg transition-all"
                    >
                        <Zap size={12} /> Quick Start
                    </button>
                </div>
            </div>

            {/* Progress Stepper */}
            <div className="flex items-center">
                {STEPS.map((s, i) => {
                    const Icon = s.icon;
                    const isCompleted = step > s.id;
                    const isCurrent = step === s.id;
                    return (
                        <div key={s.id} className="flex items-center flex-1">
                            <div className={`flex items-center gap-1.5 ${isCurrent || isCompleted ? "opacity-100" : "opacity-35"}`}>
                                <div className={`w-7 h-7 rounded-full flex items-center justify-center flex-shrink-0 transition-all duration-300
                  ${isCompleted ? "bg-orange-500 text-white" : isCurrent ? "bg-orange-500/15 border border-orange-500 text-orange-400" : "bg-[#2E2E2E] text-gray-600"}`}>
                                    {isCompleted ? <Check size={12} /> : <Icon size={12} />}
                                </div>
                                <span className={`text-[10px] hidden sm:block ${isCurrent ? "text-orange-400" : isCompleted ? "text-gray-500" : "text-gray-700"}`}>{s.label}</span>
                            </div>
                            {i < STEPS.length - 1 && (
                                <div className={`h-px flex-1 mx-1.5 transition-all duration-500 ${step > s.id ? "bg-orange-500" : "bg-[#2E2E2E]"}`} />
                            )}
                        </div>
                    );
                })}
            </div>

            {/* ── Step 1: Credentials ── */}
            {step === 1 && (
                <div className="space-y-3">
                    <div className="space-y-1.5">
                        <Label className="text-gray-400 text-xs flex items-center gap-1.5"><User size={11} className="text-orange-400" />Full Name</Label>
                        <Input id="name" placeholder="Rahul Verma" value={name} onChange={e => setName(e.target.value)}
                            className="bg-[#1C1C1C] border-[#2E2E2E] text-white placeholder:text-gray-700 focus:border-orange-500 h-11" />
                    </div>
                    <div className="space-y-1.5">
                        <Label className="text-gray-400 text-xs flex items-center gap-1.5"><Mail size={11} className="text-orange-400" />Email</Label>
                        <Input id="email" type="email" placeholder="rahul@example.com" value={email} onChange={e => setEmail(e.target.value)}
                            className="bg-[#1C1C1C] border-[#2E2E2E] text-white placeholder:text-gray-700 focus:border-orange-500 h-11" />
                    </div>
                    <div className="space-y-1.5">
                        <Label className="text-gray-400 text-xs flex items-center gap-1.5"><AtSign size={11} className="text-orange-400" />Username</Label>
                        <Input id="username" placeholder="rahul_verma" value={username} onChange={e => setUsername(e.target.value.toLowerCase().replace(/\s+/g, "_"))}
                            className="bg-[#1C1C1C] border-[#2E2E2E] text-white placeholder:text-gray-700 focus:border-orange-500 h-11" />
                    </div>
                    <div className="space-y-1.5">
                        <Label className="text-gray-400 text-xs flex items-center gap-1.5"><Lock size={11} className="text-orange-400" />Password</Label>
                        <div className="relative">
                            <Input id="signup-password" type={showPassword ? "text" : "password"} placeholder="Min 8 characters" value={password} onChange={e => setPassword(e.target.value)}
                                className="bg-[#1C1C1C] border-[#2E2E2E] text-white placeholder:text-gray-700 focus:border-orange-500 h-11 pr-10" />
                            <button type="button" onClick={() => setShowPassword(!showPassword)} className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-600 hover:text-gray-300">
                                {showPassword ? <EyeOff size={14} /> : <Eye size={14} />}
                            </button>
                        </div>
                        {password && password.length < 8 && <p className="text-xs text-red-400">At least 8 characters required</p>}
                    </div>
                </div>
            )}

            {/* ── Step 2: Profile + Networking ── */}
            {step === 2 && (
                <div className="space-y-4">
                    <div className="space-y-1.5">
                        <Label className="text-gray-400 text-xs flex items-center gap-1.5"><BookOpen size={11} className="text-orange-400" />Level of Study</Label>
                        <Select value={levelOfStudy} onValueChange={setLevelOfStudy}>
                            <SelectTrigger className="bg-[#1C1C1C] border-[#2E2E2E] text-white h-11 focus:ring-orange-500/20 focus:border-orange-500">
                                <SelectValue placeholder="Select your level..." />
                            </SelectTrigger>
                            <SelectContent className="bg-[#1C1C1C] border-[#2E2E2E]">
                                {STUDY_LEVELS.map(l => (
                                    <SelectItem key={l.value} value={l.value} className="text-gray-300 focus:bg-orange-500/10 focus:text-orange-400">{l.label}</SelectItem>
                                ))}
                            </SelectContent>
                        </Select>
                    </div>

                    <div className="rounded-xl bg-[#1C1C1C] border border-[#2E2E2E] p-4 flex items-center justify-between gap-4">
                        <div>
                            <p className="text-white text-sm font-medium flex items-center gap-2"><Users size={13} className="text-orange-400" />Connect with Peers</p>
                            <p className="text-gray-600 text-xs mt-0.5">Join study groups at your level and compete on leaderboards</p>
                        </div>
                        <Switch checked={connectWithPeers} onCheckedChange={setConnectWithPeers} className="data-[state=checked]:bg-orange-500 flex-shrink-0" />
                    </div>

                    {levelOfStudy && (
                        <div className="rounded-xl bg-orange-500/5 border border-orange-500/15 p-3 text-xs text-orange-300 animate-fade-up">
                            ✓ Content will be personalised for <span className="font-semibold text-orange-400">{STUDY_LEVELS.find(l => l.value === levelOfStudy)?.label}</span>
                        </div>
                    )}
                </div>
            )}

            {/* ── Step 3: Exam Selection ── */}
            {step === 3 && (
                <div className="space-y-3">
                    <p className="text-gray-400 text-sm">Which exam are you preparing for? We'll tailor your syllabus, content, and AI agent accordingly.</p>
                    <div className="grid grid-cols-2 gap-2.5 max-h-72 overflow-y-auto pr-1">
                        {EXAMS.map(exam => (
                            <button
                                key={exam.value}
                                type="button"
                                onClick={() => setSelectedExam(exam.value)}
                                className={`relative rounded-xl border p-3 text-left transition-all duration-200
                  ${selectedExam === exam.value
                                        ? "bg-orange-500/10 border-orange-500/50 ring-1 ring-orange-500/30"
                                        : "bg-[#1C1C1C] border-[#2E2E2E] hover:border-gray-600 hover:bg-[#222]"
                                    }`}
                            >
                                <div className="text-2xl mb-1.5">{exam.icon}</div>
                                <div className="text-white text-xs font-semibold leading-tight">{exam.label}</div>
                                <div className="text-gray-600 text-[10px] mt-0.5">{exam.cat}</div>
                                {selectedExam === exam.value && (
                                    <div className="absolute top-2 right-2"><Check size={12} className="text-orange-400" /></div>
                                )}
                            </button>
                        ))}
                    </div>
                </div>
            )}

            {/* ── Step 4: AI Agent ── */}
            {step === 4 && (
                <div className="space-y-3">
                    <p className="text-gray-400 text-sm">Choose your AI teaching agent. Each has a unique style matching different IQ levels and personas.</p>
                    <div className="space-y-2.5">
                        {AI_AGENTS.map(agent => (
                            <button
                                key={agent.value}
                                type="button"
                                onClick={() => setSelectedAgent(agent.value)}
                                className={`w-full rounded-xl border p-4 text-left flex items-start gap-3 transition-all duration-200
                  ${selectedAgent === agent.value
                                        ? agent.selected
                                        : `bg-[#1C1C1C] ${agent.border}`
                                    }`}
                            >
                                <span className="text-2xl flex-shrink-0">{agent.icon}</span>
                                <div className="flex-1 min-w-0">
                                    <div className="flex items-center gap-2 flex-wrap">
                                        <span className="text-white font-bold text-sm">{agent.name}</span>
                                        <span className="text-gray-600 text-xs italic">"{agent.tagline}"</span>
                                    </div>
                                    <p className="text-gray-500 text-xs mt-0.5 leading-relaxed">{agent.desc}</p>
                                    <div className="flex items-center gap-1.5 mt-1.5">
                                        <Cpu size={10} className="text-orange-400" />
                                        <span className="text-orange-300/70 text-[10px] font-medium">{agent.iq}</span>
                                    </div>
                                </div>
                                {selectedAgent === agent.value && (
                                    <Check size={14} className="text-orange-400 flex-shrink-0 mt-0.5" />
                                )}
                            </button>
                        ))}
                    </div>
                </div>
            )}

            {/* ── Step 5: Goals ── */}
            {step === 5 && (
                <div className="space-y-4">
                    <div className="space-y-2">
                        <Label className="text-gray-400 text-xs flex items-center gap-1.5"><Target size={11} className="text-orange-400" />Difficulty Level</Label>
                        <div className="grid grid-cols-3 gap-2.5">
                            {DIFFICULTY_OPTIONS.map(opt => (
                                <button key={opt.value} type="button" onClick={() => setDifficulty(opt.value)}
                                    className={`rounded-xl p-3 border text-center transition-all duration-200
                    ${difficulty === opt.value
                                            ? "bg-orange-500/10 border-orange-500/50 ring-1 ring-orange-500/30"
                                            : "bg-[#1C1C1C] border-[#2E2E2E] hover:border-gray-600"
                                        }`}>
                                    <div className="text-2xl mb-1">{opt.emoji}</div>
                                    <div className="text-white text-xs font-bold">{opt.label}</div>
                                    <div className="text-gray-600 text-[10px] mt-0.5">{opt.desc}</div>
                                </button>
                            ))}
                        </div>
                    </div>

                    <div className="space-y-2">
                        <Label className="text-gray-400 text-xs flex items-center gap-1.5"><CalendarDays size={11} className="text-orange-400" />Expected Completion Date</Label>
                        <button type="button" onClick={() => setShowCalendar(!showCalendar)}
                            className="w-full h-11 bg-[#1C1C1C] border border-[#2E2E2E] rounded-lg px-3 text-left text-sm flex items-center justify-between hover:border-orange-500/40 transition-colors">
                            <span className={completionDate ? "text-white" : "text-gray-600"}>
                                {completionDate ? format(completionDate, "dd MMM yyyy") : "Pick your target date..."}
                            </span>
                            <CalendarDays size={13} className="text-orange-400" />
                        </button>
                        {showCalendar && (
                            <div className="rounded-xl border border-[#2E2E2E] bg-[#1C1C1C] p-2">
                                <Calendar mode="single" selected={completionDate} onSelect={date => { setCompletionDate(date); setShowCalendar(false); }}
                                    disabled={date => date < new Date()} className="text-white" />
                            </div>
                        )}
                    </div>

                    {/* Summary Card */}
                    {difficulty && completionDate && (
                        <div className="rounded-xl bg-[#1C1C1C] border border-orange-500/20 p-4 space-y-2 animate-fade-up">
                            <p className="text-xs text-orange-400 font-semibold uppercase tracking-wide">Your Setup</p>
                            {[
                                ["Exam", EXAMS.find(e => e.value === selectedExam)?.label || "—"],
                                ["AI Agent", AI_AGENTS.find(a => a.value === selectedAgent)?.name + " " + AI_AGENTS.find(a => a.value === selectedAgent)?.icon || "—"],
                                ["Level", STUDY_LEVELS.find(l => l.value === levelOfStudy)?.label || "—"],
                                ["Difficulty", DIFFICULTY_OPTIONS.find(d => d.value === difficulty)?.label || "—"],
                                ["Target", format(completionDate, "dd MMM yyyy")],
                            ].map(([k, v]) => (
                                <div key={k} className="flex justify-between text-xs">
                                    <span className="text-gray-600">{k}</span>
                                    <span className="text-gray-300 font-medium">{v}</span>
                                </div>
                            ))}
                        </div>
                    )}
                </div>
            )}

            {/* Navigation */}
            <div className="flex gap-2.5 pt-1">
                {step > 1 && (
                    <Button type="button" variant="outline" onClick={() => setStep(step - 1)}
                        className="flex-1 h-11 border-[#2E2E2E] bg-transparent text-gray-400 hover:bg-[#1C1C1C] hover:text-white">
                        <ArrowLeft size={14} className="mr-1.5" /> Back
                    </Button>
                )}
                {step < STEPS.length ? (
                    <Button type="button" onClick={() => setStep(step + 1)} disabled={!canProceed()}
                        className="flex-1 h-11 bg-orange-500 hover:bg-orange-600 text-white font-semibold disabled:opacity-40 orange-glow">
                        Continue <ArrowRight size={14} className="ml-1.5" />
                    </Button>
                ) : (
                    <Button type="button" onClick={handleSubmit} disabled={!canProceed() || isLoading}
                        className="flex-1 h-11 bg-orange-500 hover:bg-orange-600 text-white font-semibold disabled:opacity-40 orange-glow">
                        {isLoading ? <Loader2 size={15} className="animate-spin" /> : <><Check size={14} className="mr-1.5" /> Create Account</>}
                    </Button>
                )}
            </div>

            <p className="text-center text-xs text-gray-700">
                Already have an account?{" "}
                <Link href="/login" className="text-orange-400 hover:text-orange-300 transition-colors">Sign in</Link>
            </p>
        </div>
    );
}

/* ── Page export with Suspense ────────────────────────────── */
export default function SignupPage() {
    return (
        <Suspense fallback={<div className="h-screen flex items-center justify-center bg-[#0D0D0D]"><Loader2 size={24} className="animate-spin text-orange-400" /></div>}>
            <SignupForm />
        </Suspense>
    );
}
