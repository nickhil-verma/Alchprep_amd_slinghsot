import { Users, Trophy } from "lucide-react";

export default function CommunityPage() {
    return (
        <div className="space-y-6">
            <div>
                <h1 className="text-2xl font-bold text-white flex items-center gap-2">
                    <Users size={22} className="text-orange-400" /> Community
                </h1>
                <p className="text-gray-500 text-sm mt-1">Connect with peers, share notes, compete on leaderboards</p>
            </div>

            {/* Leaderboard skeleton */}
            <div className="bg-[#1C1C1C] border border-[#2E2E2E] rounded-2xl p-5 space-y-4">
                <div className="flex items-center gap-2 mb-2">
                    <Trophy size={15} className="text-orange-400" />
                    <span className="text-sm font-semibold text-white">Weekly Leaderboard</span>
                </div>
                {[1, 2, 3, 4, 5].map((i) => (
                    <div key={i} className="flex items-center gap-3 animate-pulse">
                        <div className="w-6 h-4 bg-[#2E2E2E] rounded text-center text-xs text-gray-600 flex-shrink-0" />
                        <div className="w-8 h-8 rounded-full bg-[#2E2E2E] flex-shrink-0" />
                        <div className="flex-1 space-y-1.5">
                            <div className="h-3 bg-[#2E2E2E] rounded w-1/3" />
                            <div className="h-2 bg-[#2E2E2E] rounded w-1/4" />
                        </div>
                        <div className="w-10 h-4 bg-[#2E2E2E] rounded" />
                    </div>
                ))}
            </div>

            {/* Feed skeleton */}
            <div className="space-y-3">
                {[1, 2, 3].map((i) => (
                    <div key={i} className="bg-[#1C1C1C] border border-[#2E2E2E] rounded-xl p-4 animate-pulse space-y-3">
                        <div className="flex items-center gap-2">
                            <div className="w-7 h-7 rounded-full bg-[#2E2E2E]" />
                            <div className="h-3 bg-[#2E2E2E] rounded w-1/4" />
                        </div>
                        <div className="h-3 bg-[#2E2E2E] rounded w-full" />
                        <div className="h-3 bg-[#2E2E2E] rounded w-2/3" />
                    </div>
                ))}
            </div>

            <p className="text-center text-xs text-gray-600 pt-4">
                Community features coming soon · Study groups, feeds &amp; live sessions
            </p>
        </div>
    );
}
