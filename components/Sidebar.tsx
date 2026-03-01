"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Home, CheckSquare, BookOpen, Users, Settings, LogOut, Zap } from "lucide-react";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuSeparator, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";
import { ThemeToggle } from "@/components/ThemeToggle";
import { toast } from "sonner";

const NAV_ITEMS = [
    { href: "/home", label: "Home", icon: Home },
    { href: "/tasks", label: "Tasks", icon: CheckSquare },
    { href: "/library", label: "Library", icon: BookOpen },
    { href: "/community", label: "Community", icon: Users },
];

export default function Sidebar() {
    const pathname = usePathname();

    const handleLogout = () => {
        toast.info("Logged out successfully. See you soon! 👋");
        setTimeout(() => { window.location.href = "/login"; }, 1000);
    };

    return (
        <aside className="fixed left-0 top-0 h-full z-40 flex flex-col sidebar-bg w-16 md:w-60 transition-all duration-300">

            {/* Logo */}
            <div className="flex items-center gap-3 px-3 md:px-5 h-16 border-b flex-shrink-0" style={{ borderColor: "var(--border)" }}>
                <div className="w-9 h-9 rounded-xl bg-orange-500 flex items-center justify-center flex-shrink-0 orange-glow">
                    <Zap size={18} className="text-white" />
                </div>
                <div className="hidden md:block">
                    <span className="text-white font-bold text-lg tracking-tight">AlchPrep</span>
                    <div className="text-[10px] text-orange-400/70 -mt-0.5 font-medium">Study · Compete · Excel</div>
                </div>
            </div>

            {/* Nav */}
            <nav className="flex-1 py-4 px-2 md:px-3 space-y-1 overflow-y-auto">
                {NAV_ITEMS.map(({ href, label, icon: Icon }) => {
                    const isActive = pathname === href || pathname.startsWith(href + "/");
                    return (
                        <Link key={href} href={href}
                            className={`flex items-center gap-3 rounded-xl px-3 py-2.5 transition-all duration-150 group
                ${isActive ? "nav-link-active" : "nav-link-idle"}`}
                        >
                            <Icon size={18} className={`flex-shrink-0 ${isActive ? "text-orange-400" : "group-hover:text-gray-200"}`} />
                            <span className="hidden md:block text-sm font-medium">{label}</span>
                            {isActive && <div className="hidden md:block ml-auto w-1.5 h-1.5 rounded-full bg-orange-400" />}
                        </Link>
                    );
                })}

                {/* Divider + Theme Toggle */}
                <div className="pt-2 pb-1 hidden md:block">
                    <div className="h-px bg-[#1A1A1A] my-2" />
                    <div className="flex items-center justify-between px-3 py-2 rounded-xl">
                        <span className="text-xs text-gray-600">Theme</span>
                        <ThemeToggle />
                    </div>
                </div>
            </nav>

            {/* User section */}
            <div className="p-2 md:p-3" style={{ borderTop: "1px solid var(--border)" }}>
                <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                        <button className="w-full flex items-center gap-3 rounded-xl px-2 md:px-3 py-2.5 hover:bg-[#1A1A1A] transition-colors group">
                            <Avatar className="w-8 h-8 flex-shrink-0 border-2 border-orange-500/30">
                                <AvatarImage src="" alt="User Avatar" />
                                <AvatarFallback className="bg-orange-500/10 text-orange-400 text-xs font-bold">RV</AvatarFallback>
                            </Avatar>
                            <div className="hidden md:flex flex-col items-start min-w-0 flex-1">
                                <span className="text-sm font-medium text-white truncate w-full text-left">Rahul Verma</span>
                                <span className="text-xs text-gray-600 truncate w-full text-left">@rahul_verma · JEE</span>
                            </div>
                        </button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent side="top" align="start" className="w-52 bg-[#1C1C1C] border-[#2E2E2E] text-gray-300 mb-1 ml-1">
                        <DropdownMenuItem className="focus:bg-[#2E2E2E] focus:text-white gap-2 cursor-pointer">
                            <Settings size={14} className="text-gray-500" /> Settings
                        </DropdownMenuItem>
                        <DropdownMenuSeparator className="bg-[#2E2E2E]" />
                        <DropdownMenuItem onClick={handleLogout} className="focus:bg-red-500/10 focus:text-red-400 gap-2 cursor-pointer text-red-400">
                            <LogOut size={14} /> Log out
                        </DropdownMenuItem>
                    </DropdownMenuContent>
                </DropdownMenu>
            </div>
        </aside>
    );
}
