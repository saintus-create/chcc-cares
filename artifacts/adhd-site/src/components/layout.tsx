import { UswdsBanner } from "@/components/uswds-banner";
import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";
import { AiChat } from "@/components/ai-chat";

interface LayoutProps {
  children: React.ReactNode;
}

export function Layout({ children }: LayoutProps) {
  return (
    <div className="min-h-screen flex flex-col" style={{ backgroundColor: "#0d0d0d" }}>
      <UswdsBanner />
      <Navbar />
      <main id="main-content" className="flex-1" tabIndex={-1}>
        {children}
      </main>
      <Footer />
      <AiChat />
    </div>
  );
}
