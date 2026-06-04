import { Nav } from "@/components/nav";
import { Footer } from "@/components/footer";

export default function FlowLayout({ children }: { children: React.ReactNode }) {
  return (
    <main className="relative min-h-dvh overflow-x-clip bg-ink-900">
      <Nav variant="solid" />
      {children}
      <Footer />
    </main>
  );
}
