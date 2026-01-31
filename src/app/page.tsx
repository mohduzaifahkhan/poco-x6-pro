import { Navbar } from "@/components/Navbar";
import { ScrollLayout } from "@/components/ScrollLayout";

export default function Home() {
  return (
    <main className="min-h-screen">
      <Navbar />
      <ScrollLayout />
    </main>
  );
}
