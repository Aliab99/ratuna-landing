import type { ReactNode } from "react";
import { Footer } from "@/components/organisms/Footer";
import { Header } from "@/components/organisms/Header";
import { cn } from "@/lib/cn";

export type MainLayoutProps = {
  children: ReactNode;
  className?: string;
};

export function MainLayout({ children, className }: MainLayoutProps) {
  return (
    <div className="min-h-screen bg-canvas sm:p-4 lg:p-6">
      <div className="bg-light-shell mx-auto flex min-h-[calc(100vh-3rem)] max-w-[1400px] flex-col overflow-clip text-foreground shadow-[0_24px_60px_-24px_rgba(13,43,34,0.16)] sm:rounded-[28px] sm:border sm:border-border">
        <Header />
        <main id="main-content" className={cn("flex-1", className)}>
          {children}
        </main>
        <Footer />
      </div>
    </div>
  );
}
