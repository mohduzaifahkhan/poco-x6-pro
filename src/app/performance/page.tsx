import { Navbar } from "@/components/Navbar";
import { ProcessorLayout } from "@/components/ProcessorLayout";

export default function PerformancePage() {
    return (
        <main className="min-h-screen bg-black text-white">
            <Navbar />
            <ProcessorLayout />
        </main>
    );
}
