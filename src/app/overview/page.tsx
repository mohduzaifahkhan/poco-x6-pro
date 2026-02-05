import { Navbar } from "@/components/Navbar";
import { OverviewLayout } from "@/components/OverviewLayout";

export default function OverviewPage() {
    return (
        <main className="min-h-screen bg-black text-white">
            <Navbar />
            <OverviewLayout />
        </main>
    );
}
