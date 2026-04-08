import type { Metadata } from "next";
import "./globals.css";
import { Navbar } from "@/components/nav/Navbar";
import { getCategoryTree } from "@/lib/api/categories";
import type { Category } from "@/lib/types";
import { Geist } from "next/font/google";
import { cn } from "@/lib/utils";
import { Toaster } from "@/components/ui/sonner";

const geist = Geist({ subsets: ['latin'], variable: '--font-sans' });

export const metadata: Metadata = {
  title: "Лицей МВД — Допризывная подготовка",
  description: "Учебный портал по допризывной подготовке Лицея МВД Республики Беларусь",
};

export default async function RootLayout({ children }: { children: React.ReactNode }) {
  let categories: Category[] = [];
  try {
    categories = await getCategoryTree();
  } catch {
    // backend unavailable during build
  }

  return (
    <html lang="ru" className={cn("h-full", geist.variable)}>
      <body className="min-h-full flex flex-col">
        <Navbar categories={categories} />
        <main className="flex-1 max-w-7xl mx-auto w-full px-4 py-8">
          {children}
        </main>
        <footer className="border-t border-border/50" style={{ background: 'var(--mvd-blue-dark)' }}>
          <div className="max-w-7xl mx-auto px-4 py-3 flex flex-wrap items-center justify-between gap-2 text-xs">
            <span className="text-white/40">© {new Date().getFullYear()} Лицей МВД Республики Беларусь</span>
            <span className="text-white/30">Допризывная подготовка</span>
          </div>
        </footer>
        <Toaster richColors position="top-right" />
      </body>
    </html>
  );
}
