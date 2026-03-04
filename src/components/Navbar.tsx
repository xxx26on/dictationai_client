'use client';

import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { BookOpen, LogOut, User, Menu, X } from 'lucide-react';
import { useState } from 'react';
import { useAuthStore } from '@/lib/store';
import { Button } from '@/components/ui/button';

export default function Navbar() {
  const { isAuthenticated, user, logout } = useAuthStore();
  const router = useRouter();
  const [menuOpen, setMenuOpen] = useState(false);

  const handleLogout = () => {
    logout();
    router.push('/');
  };

  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-[#0a0a0f]/80 backdrop-blur-xl">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2 group">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-violet-500 to-indigo-600 shadow-lg shadow-violet-500/25 group-hover:shadow-violet-500/40 transition-shadow">
              <BookOpen className="h-5 w-5 text-white" />
            </div>
            <span className="text-lg font-bold bg-gradient-to-r from-violet-400 to-indigo-400 bg-clip-text text-transparent">
              DictationAI
            </span>
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-6">
            <Link href="/" className="text-sm text-slate-400 hover:text-white transition-colors">
              Bài học
            </Link>
            {isAuthenticated && (
              <Link href="/history" className="text-sm text-slate-400 hover:text-white transition-colors">
                Lịch sử
              </Link>
            )}
          </nav>

          {/* Auth Buttons */}
          <div className="hidden md:flex items-center gap-3">
            {isAuthenticated ? (
              <>
                <div className="flex items-center gap-2 text-sm text-slate-300">
                  <div className="flex h-8 w-8 items-center justify-center rounded-full bg-violet-500/20 border border-violet-500/30">
                    <User className="h-4 w-4 text-violet-400" />
                  </div>
                  <span>{user?.username}</span>
                </div>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={handleLogout}
                  className="text-slate-400 hover:text-white hover:bg-white/10"
                >
                  <LogOut className="h-4 w-4 mr-1" />
                  Đăng xuất
                </Button>
              </>
            ) : (
              <>
                <Button variant="ghost" size="sm" asChild className="text-slate-300 hover:text-white hover:bg-white/10">
                  <Link href="/login">Đăng nhập</Link>
                </Button>
                <Button size="sm" asChild className="bg-gradient-to-r from-violet-600 to-indigo-600 hover:from-violet-500 hover:to-indigo-500 text-white border-0 shadow-lg shadow-violet-500/25">
                  <Link href="/register">Đăng ký</Link>
                </Button>
              </>
            )}
          </div>

          {/* Mobile menu button */}
          <button
            className="md:hidden text-slate-400 hover:text-white"
            onClick={() => setMenuOpen(!menuOpen)}
          >
            {menuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>

        {/* Mobile Menu */}
        {menuOpen && (
          <div className="md:hidden border-t border-white/10 py-4 space-y-3">
            <Link href="/" className="block text-sm text-slate-400 hover:text-white py-2" onClick={() => setMenuOpen(false)}>
              Bài học
            </Link>
            {isAuthenticated ? (
              <>
                <Link href="/history" className="block text-sm text-slate-400 hover:text-white py-2" onClick={() => setMenuOpen(false)}>
                  Lịch sử
                </Link>
                <button onClick={handleLogout} className="block text-sm text-slate-400 hover:text-white py-2 w-full text-left">
                  Đăng xuất
                </button>
              </>
            ) : (
              <>
                <Link href="/login" className="block text-sm text-slate-400 hover:text-white py-2" onClick={() => setMenuOpen(false)}>
                  Đăng nhập
                </Link>
                <Link href="/register" className="block text-sm text-violet-400 hover:text-violet-300 py-2" onClick={() => setMenuOpen(false)}>
                  Đăng ký
                </Link>
              </>
            )}
          </div>
        )}
      </div>
    </header>
  );
}
