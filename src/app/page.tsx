'use client';

import { useEffect, useState } from 'react';
import { Search, Filter } from 'lucide-react';
import VideoCard from '@/components/VideoCard';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Video, Level, PaginatedResponse } from '@/types';
import api from '@/lib/api';
import { cn } from '@/lib/utils';

const LEVELS: { value: Level | 'ALL'; label: string }[] = [
  { value: 'ALL', label: 'Tất cả' },
  { value: 'BEGINNER', label: 'Cơ bản' },
  { value: 'INTERMEDIATE', label: 'Trung cấp' },
  { value: 'ADVANCED', label: 'Nâng cao' },
];

export default function HomePage() {
  const [videos, setVideos] = useState<Video[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [level, setLevel] = useState<Level | 'ALL'>('ALL');
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);

  useEffect(() => {
    const fetchVideos = async () => {
      setIsLoading(true);
      try {
        const params: Record<string, string | number> = { page, limit: 12 };
        if (search) params.search = search;
        if (level !== 'ALL') params.level = level;

        const { data } = await api.get<PaginatedResponse<Video>>('/videos', { params });
        setVideos(data.data);
        setTotalPages(data.meta.totalPages);
      } catch {
        // API chưa chạy - hiển thị demo data
        setVideos([]);
      } finally {
        setIsLoading(false);
      }
    };

    const debounce = setTimeout(fetchVideos, 300);
    return () => clearTimeout(debounce);
  }, [search, level, page]);

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      {/* Hero */}
      <div className="mb-12 text-center">
        <div className="inline-flex items-center gap-2 rounded-full border border-violet-500/30 bg-violet-500/10 px-4 py-1.5 text-sm text-violet-300 mb-6">
          <span className="h-1.5 w-1.5 rounded-full bg-violet-400 animate-pulse"></span>
          Luyện nghe mỗi ngày, tiến bộ mỗi ngày
        </div>
        <h1 className="text-4xl font-bold tracking-tight sm:text-5xl lg:text-6xl">
          <span className="bg-gradient-to-r from-white to-slate-400 bg-clip-text text-transparent">
            Luyện nghe
          </span>{' '}
          <span className="bg-gradient-to-r from-violet-400 to-indigo-400 bg-clip-text text-transparent">
            tiếng Anh
          </span>
          <br />
          <span className="bg-gradient-to-r from-white to-slate-400 bg-clip-text text-transparent">
            qua video thực tế
          </span>
        </h1>
        <p className="mt-4 text-lg text-slate-400 max-w-2xl mx-auto">
          Nghe, chép chính tả và nhận phản hồi tức thì. Phương pháp học hiệu quả nhất để cải thiện kỹ năng nghe.
        </p>
      </div>

      {/* Filters */}
      <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-center">
        <div className="relative flex-1 max-w-md">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-500" />
          <Input
            placeholder="Tìm kiếm bài học..."
            value={search}
            onChange={(e) => { setSearch(e.target.value); setPage(1); }}
            className="pl-10 bg-white/5 border-white/10 text-white placeholder:text-slate-600 focus:border-violet-500/50 focus:ring-violet-500/20"
          />
        </div>

        <div className="flex items-center gap-2">
          <Filter className="h-4 w-4 text-slate-500" />
          <div className="flex gap-2 flex-wrap">
            {LEVELS.map((l) => (
              <button
                key={l.value}
                onClick={() => { setLevel(l.value); setPage(1); }}
                className={cn(
                  'rounded-full px-3 py-1 text-sm font-medium transition-all border',
                  level === l.value
                    ? 'bg-violet-600 border-violet-500 text-white shadow-lg shadow-violet-500/25'
                    : 'border-white/10 bg-white/5 text-slate-400 hover:border-white/20 hover:text-white'
                )}
              >
                {l.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Video Grid */}
      {isLoading ? (
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {Array.from({ length: 8 }).map((_, i) => (
            <div key={i} className="rounded-2xl border border-white/10 bg-white/5 overflow-hidden animate-pulse">
              <div className="aspect-video bg-white/5" />
              <div className="p-4 space-y-2">
                <div className="h-3 w-20 bg-white/10 rounded" />
                <div className="h-4 w-full bg-white/10 rounded" />
                <div className="h-4 w-3/4 bg-white/10 rounded" />
              </div>
            </div>
          ))}
        </div>
      ) : videos.length > 0 ? (
        <>
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {videos.map((video) => (
              <VideoCard key={video.id} video={video} />
            ))}
          </div>

          {/* Pagination */}
          {totalPages > 1 && (
            <div className="mt-10 flex items-center justify-center gap-2">
              <Button
                variant="outline"
                size="sm"
                onClick={() => setPage((p) => p - 1)}
                disabled={page === 1}
                className="border-white/10 bg-white/5 text-slate-300 hover:bg-white/10 disabled:opacity-30"
              >
                Trước
              </Button>
              <span className="text-sm text-slate-400">
                Trang {page} / {totalPages}
              </span>
              <Button
                variant="outline"
                size="sm"
                onClick={() => setPage((p) => p + 1)}
                disabled={page === totalPages}
                className="border-white/10 bg-white/5 text-slate-300 hover:bg-white/10 disabled:opacity-30"
              >
                Sau
              </Button>
            </div>
          )}
        </>
      ) : (
        <div className="flex flex-col items-center justify-center py-24 text-center">
          <div className="mb-4 flex h-20 w-20 items-center justify-center rounded-2xl border border-white/10 bg-white/5">
            <Search className="h-8 w-8 text-slate-600" />
          </div>
          <h3 className="text-lg font-semibold text-slate-300">Chưa có bài học nào</h3>
          <p className="mt-2 text-sm text-slate-600">
            {search ? `Không tìm thấy kết quả cho "${search}"` : 'Backend chưa chạy hoặc chưa có dữ liệu'}
          </p>
        </div>
      )}
    </div>
  );
}
