import Link from 'next/link';
import Image from 'next/image';
import { Play, Users, Clock } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { Video } from '@/types';
import { cn, LEVEL_COLORS, LEVEL_LABELS, formatDuration } from '@/lib/utils';

interface VideoCardProps {
  video: Video;
}

export default function VideoCard({ video }: VideoCardProps) {
  return (
    <Link href={`/lesson/${video.slug}`} className="group block">
      <div className="relative overflow-hidden rounded-2xl border border-white/10 bg-white/5 backdrop-blur-sm transition-all duration-300 hover:border-violet-500/40 hover:bg-white/8 hover:shadow-xl hover:shadow-violet-500/10 hover:-translate-y-1">
        {/* Thumbnail */}
        <div className="relative aspect-video overflow-hidden">
          {video.thumbnail ? (
            <Image
              src={video.thumbnail}
              alt={video.title}
              fill
              className="object-cover transition-transform duration-500 group-hover:scale-105"
              sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
            />
          ) : (
            <div className="absolute inset-0 bg-gradient-to-br from-violet-900/50 to-indigo-900/50 flex items-center justify-center">
              <Play className="h-12 w-12 text-violet-400/50" />
            </div>
          )}

          {/* Play overlay */}
          <div className="absolute inset-0 flex items-center justify-center bg-black/0 group-hover:bg-black/30 transition-colors duration-300">
            <div className="flex h-14 w-14 items-center justify-center rounded-full bg-violet-600/90 opacity-0 group-hover:opacity-100 transition-all duration-300 scale-75 group-hover:scale-100 shadow-lg shadow-violet-500/50">
              <Play className="h-6 w-6 text-white fill-white ml-1" />
            </div>
          </div>

          {/* Duration badge */}
          {video.duration > 0 && (
            <div className="absolute bottom-2 right-2 flex items-center gap-1 rounded-md bg-black/70 px-2 py-1 text-xs text-white backdrop-blur-sm">
              <Clock className="h-3 w-3" />
              {formatDuration(video.duration)}
            </div>
          )}
        </div>

        {/* Content */}
        <div className="p-4">
          <div className="mb-2 flex items-center gap-2">
            <Badge
              variant="outline"
              className={cn('text-xs border', LEVEL_COLORS[video.level])}
            >
              {LEVEL_LABELS[video.level]}
            </Badge>
            {video.category && (
              <span className="text-xs text-slate-500">{video.category}</span>
            )}
          </div>

          <h3 className="font-semibold text-white line-clamp-2 group-hover:text-violet-300 transition-colors leading-snug">
            {video.title}
          </h3>

          {video._count && (
            <div className="mt-3 flex items-center gap-1 text-xs text-slate-500">
              <Users className="h-3 w-3" />
              <span>{video._count.practiceHistory} lượt luyện tập</span>
            </div>
          )}
        </div>
      </div>
    </Link>
  );
}
