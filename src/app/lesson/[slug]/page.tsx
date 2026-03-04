import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import DictationPlayer from '@/components/DictationPlayer';
import { Badge } from '@/components/ui/badge';
import { VideoDetail } from '@/types';
import { LEVEL_COLORS, LEVEL_LABELS } from '@/lib/utils';
import { cn } from '@/lib/utils';

interface PageProps {
  params: Promise<{ slug: string }>;
}

async function getVideo(slug: string): Promise<VideoDetail | null> {
  try {
    const res = await fetch(
      `${process.env.NEXT_PUBLIC_API_URL ?? 'http://localhost:3001/api'}/videos/${slug}`,
      { next: { revalidate: 3600 } }
    );
    if (!res.ok) return null;
    return res.json() as Promise<VideoDetail>;
  } catch {
    return null;
  }
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const video = await getVideo(slug);
  if (!video) return { title: 'Bài học không tồn tại' };
  return {
    title: `${video.title} - DictationAI`,
    description: video.description ?? `Luyện nghe chép chính tả: ${video.title}`,
  };
}

export default async function LessonPage({ params }: PageProps) {
  const { slug } = await params;
  const video = await getVideo(slug);

  if (!video) {
    notFound();
  }

  return (
    <div className="mx-auto max-w-4xl px-4 py-8 sm:px-6 lg:px-8">
      {/* Header */}
      <div className="mb-8">
        <div className="mb-3 flex items-center gap-2">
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
        <h1 className="text-2xl font-bold text-white sm:text-3xl">{video.title}</h1>
        {video.description && (
          <p className="mt-2 text-slate-400">{video.description}</p>
        )}
        <div className="mt-3 text-sm text-slate-500">
          {video.captions.length} câu · Luyện tập từng câu một
        </div>
      </div>

      {/* Player */}
      <DictationPlayer
        videoId={video.id}
        youtubeId={video.youtubeId}
        captions={video.captions}
      />
    </div>
  );
}
