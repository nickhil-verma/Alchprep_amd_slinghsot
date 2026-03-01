import { BookOpen, Search } from "lucide-react";
import { Input } from "@/components/ui/input";

export default function LibraryPage() {
    return (
        <div className="space-y-6">
            <div>
                <h1 className="text-2xl font-bold text-white flex items-center gap-2">
                    <BookOpen size={22} className="text-orange-400" /> Library
                </h1>
                <p className="text-gray-500 text-sm mt-1">Explore study materials, notes, and resources</p>
            </div>

            {/* Search */}
            <div className="relative">
                <Search size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500 pointer-events-none" />
                <Input
                    placeholder="Search topics, subjects, notes..."
                    className="bg-[#1C1C1C] border-[#2E2E2E] text-white placeholder:text-gray-600 focus:border-orange-500 h-11 pl-9"
                />
            </div>

            {/* Placeholder grid */}
            <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                {[1, 2, 3, 4, 5, 6].map((i) => (
                    <div key={i} className="bg-[#1C1C1C] border border-[#2E2E2E] rounded-xl p-4 animate-pulse space-y-3">
                        <div className="bg-muted h-28 rounded-lg w-full bg-[#2E2E2E]" />
                        <div className="h-3.5 bg-[#2E2E2E] rounded-md w-3/4" />
                        <div className="h-2.5 bg-[#2E2E2E] rounded-md w-1/2" />
                    </div>
                ))}
            </div>

            <p className="text-center text-xs text-gray-600 pt-4">
                Library coming soon · Subject-wise notes, PDFs &amp; video content
            </p>
        </div>
    );
}
