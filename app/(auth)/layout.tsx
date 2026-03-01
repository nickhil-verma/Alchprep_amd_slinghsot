import Image from "next/image";
import Link from "next/link";

export default function AuthLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    return (
        <div className="min-h-screen flex">
            {/* Left branding panel — hidden on mobile */}
            <div className="hidden lg:flex lg:w-1/2 relative flex-col justify-between p-10 bg-[#0D0D0D] overflow-hidden">
                {/* Orange gradient orb */}
                <div className="absolute top-0 left-0 w-96 h-96 bg-orange-500/20 rounded-full blur-[120px] -translate-x-1/2 -translate-y-1/2" />
                <div className="absolute bottom-0 right-0 w-80 h-80 bg-orange-600/10 rounded-full blur-[100px] translate-x-1/4 translate-y-1/4" />

                {/* Logo */}
                <div className="relative z-10">
                    <Link href="/" className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-xl bg-orange-500 flex items-center justify-center">
                            <span className="text-white font-black text-lg">A</span>
                        </div>
                        <span className="text-white font-bold text-xl tracking-tight">
                            AlchPrep
                        </span>
                    </Link>
                </div>

                {/* Center copy */}
                <div className="relative z-10 space-y-6">
                    <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-orange-500/10 border border-orange-500/20 text-orange-400 text-sm font-medium">
                        <span className="w-2 h-2 rounded-full bg-orange-400 animate-pulse" />
                        Trusted by 10,000+ Indian students
                    </div>
                    <h1 className="text-4xl font-bold text-white leading-tight">
                        Your AI-powered<br />
                        <span className="gradient-text">study companion</span>
                    </h1>
                    <p className="text-gray-400 text-lg max-w-sm leading-relaxed">
                        Track progress, learn with an AI teacher, connect with peers, and
                        ace your exams — all in one place.
                    </p>

                    {/* Stats */}
                    <div className="grid grid-cols-3 gap-4 pt-4">
                        {[
                            { label: "Students", value: "10K+" },
                            { label: "Study Hours", value: "50K+" },
                            { label: "Avg. Score Boost", value: "34%" },
                        ].map((stat) => (
                            <div key={stat.label} className="text-center">
                                <div className="text-2xl font-bold text-orange-400">
                                    {stat.value}
                                </div>
                                <div className="text-xs text-gray-500 mt-1">{stat.label}</div>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Testimonial */}
                <div className="relative z-10 glass rounded-2xl p-5">
                    <p className="text-gray-300 text-sm leading-relaxed italic">
                        &ldquo;AlchPrep helped me crack my JEE Mains with consistent daily
                        tracking. The AI teacher is like having a tutor 24/7.&rdquo;
                    </p>
                    <div className="flex items-center gap-3 mt-3">
                        <div className="w-8 h-8 rounded-full bg-orange-500/30 flex items-center justify-center text-orange-400 font-bold text-sm">
                            R
                        </div>
                        <div>
                            <div className="text-white text-sm font-medium">Rohan Sharma</div>
                            <div className="text-gray-500 text-xs">IIT Delhi, 2024</div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Right form panel */}
            <div className="flex-1 flex flex-col justify-center items-center p-6 lg:p-12 bg-[#0D0D0D] lg:bg-[#111111]">
                {/* Mobile logo */}
                <div className="lg:hidden mb-8">
                    <Link href="/" className="flex items-center gap-2">
                        <div className="w-8 h-8 rounded-lg bg-orange-500 flex items-center justify-center">
                            <span className="text-white font-black">A</span>
                        </div>
                        <span className="text-white font-bold text-lg">AlchPrep</span>
                    </Link>
                </div>

                <div className="w-full max-w-md">{children}</div>
            </div>
        </div>
    );
}
