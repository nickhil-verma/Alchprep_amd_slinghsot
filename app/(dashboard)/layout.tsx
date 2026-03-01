import Sidebar from "@/components/Sidebar";

export default function DashboardLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    return (
        <div className="min-h-screen flex" style={{ background: "var(--bg)" }}>
            <Sidebar />
            {/* Main content — offset from sidebar */}
            <main className="flex-1 ml-16 md:ml-60 min-h-screen overflow-y-auto">
                <div className="max-w-5xl mx-auto px-4 md:px-8 py-6 md:py-8">
                    {children}
                </div>
            </main>
        </div>
    );
}
