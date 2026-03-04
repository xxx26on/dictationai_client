import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';
import Navbar from '@/components/Navbar';
import { Toaster } from '@/components/ui/sonner';

const inter = Inter({ subsets: ['latin'], variable: '--font-inter' });

export const metadata: Metadata = {
  title: 'DictationAI - Luyện nghe tiếng Anh hiệu quả',
  description: 'Luyện nghe và chép chính tả tiếng Anh qua video YouTube. Cải thiện kỹ năng nghe với phản hồi tức thì.',
  keywords: 'học tiếng anh, luyện nghe, dictation, chép chính tả, english listening',
  openGraph: {
    title: 'DictationAI - Luyện nghe tiếng Anh',
    description: 'Luyện nghe và chép chính tả tiếng Anh qua video YouTube',
    type: 'website',
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="vi" className="dark">
      <body className={`${inter.variable} font-sans antialiased bg-[#0a0a0f] text-white min-h-screen`}>
        {/* Background gradient */}
        <div className="fixed inset-0 -z-10 overflow-hidden">
          <div className="absolute -top-40 -right-40 h-96 w-96 rounded-full bg-violet-600/10 blur-3xl" />
          <div className="absolute -bottom-40 -left-40 h-96 w-96 rounded-full bg-indigo-600/10 blur-3xl" />
        </div>

        <Navbar />
        <main className="min-h-[calc(100vh-4rem)]">
          {children}
        </main>

        <footer className="border-t border-white/5 py-8 text-center text-sm text-slate-600">
          <p>© 2026 DictationAI · Luyện nghe tiếng Anh mỗi ngày</p>
        </footer>

        <Toaster richColors position="top-right" />
      </body>
    </html>
  );
}
