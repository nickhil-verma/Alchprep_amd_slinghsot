"use client";

import { useState } from "react";
import Link from "next/link";
import { Eye, EyeOff, ArrowRight, Loader2, Zap } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

export default function LoginPage() {
    const [showPassword, setShowPassword] = useState(false);
    const [isLoading, setIsLoading] = useState(false);
    const [identifier, setIdentifier] = useState("");
    const [password, setPassword] = useState("");

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!identifier || !password) {
            toast.error("Please fill in all fields.");
            return;
        }
        setIsLoading(true);
        // TODO: Integrate Clerk signIn
        await new Promise(r => setTimeout(r, 1600));
        setIsLoading(false);
        toast.success("Welcome back! 👋", {
            description: "Redirecting you to your dashboard...",
        });
        setTimeout(() => { window.location.href = "/home"; }, 1200);
    };

    return (
        <div className="space-y-7">
            {/* Header */}
            <div>
                <h2 className="text-2xl font-bold text-white">Welcome back</h2>
                <p className="text-gray-500 text-sm mt-1">Sign in with your email or username</p>
            </div>

            {/* Form */}
            <form onSubmit={handleSubmit} className="space-y-4">
                <div className="space-y-1.5">
                    <Label htmlFor="identifier" className="text-gray-400 text-xs">Email or Username</Label>
                    <Input
                        id="identifier"
                        type="text"
                        placeholder="you@example.com or @username"
                        value={identifier}
                        onChange={e => setIdentifier(e.target.value)}
                        required
                        className="bg-[#1C1C1C] border-[#2E2E2E] text-white placeholder:text-gray-700 focus:border-orange-500 focus:ring-orange-500/20 h-11"
                    />
                </div>

                <div className="space-y-1.5">
                    <div className="flex items-center justify-between">
                        <Label htmlFor="password" className="text-gray-400 text-xs">Password</Label>
                        <Link href="/forgot-password" className="text-xs text-orange-400 hover:text-orange-300 transition-colors">
                            Forgot password?
                        </Link>
                    </div>
                    <div className="relative">
                        <Input
                            id="password"
                            type={showPassword ? "text" : "password"}
                            placeholder="••••••••"
                            value={password}
                            onChange={e => setPassword(e.target.value)}
                            required
                            className="bg-[#1C1C1C] border-[#2E2E2E] text-white placeholder:text-gray-700 focus:border-orange-500 focus:ring-orange-500/20 h-11 pr-10"
                        />
                        <button
                            type="button"
                            onClick={() => setShowPassword(!showPassword)}
                            className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-600 hover:text-gray-300 transition-colors"
                        >
                            {showPassword ? <EyeOff size={15} /> : <Eye size={15} />}
                        </button>
                    </div>
                </div>

                <Button
                    type="submit"
                    disabled={isLoading}
                    className="w-full h-11 bg-orange-500 hover:bg-orange-600 text-white font-semibold transition-all duration-200 orange-glow"
                >
                    {isLoading ? (
                        <Loader2 size={16} className="animate-spin" />
                    ) : (
                        <>Sign In <ArrowRight size={15} className="ml-1.5" /></>
                    )}
                </Button>
            </form>

            {/* Quick Start */}
            <div className="rounded-xl bg-orange-500/5 border border-orange-500/15 p-4 flex items-center justify-between gap-3">
                <div>
                    <p className="text-white text-sm font-medium flex items-center gap-2">
                        <Zap size={14} className="text-orange-400" /> Quick Preview
                    </p>
                    <p className="text-gray-600 text-xs mt-0.5">Jump straight into the dashboard — no login needed.</p>
                </div>
                <Link href="/home">
                    <Button size="sm" className="bg-orange-500/20 hover:bg-orange-500/30 text-orange-400 border border-orange-500/30 text-xs px-3 h-8">
                        Preview →
                    </Button>
                </Link>
            </div>

            {/* Divider */}
            <div className="relative flex items-center">
                <div className="flex-1 h-px bg-[#2E2E2E]" />
                <span className="px-3 text-xs text-gray-600">No account yet?</span>
                <div className="flex-1 h-px bg-[#2E2E2E]" />
            </div>

            <Link href="/signup">
                <Button variant="outline" className="w-full h-11 border-[#2E2E2E] bg-transparent text-gray-400 hover:bg-[#1C1C1C] hover:text-white hover:border-orange-500/40 transition-all">
                    Create a free account
                </Button>
            </Link>
        </div>
    );
}
