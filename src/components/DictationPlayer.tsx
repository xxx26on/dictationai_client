'use client';

import { useState, useRef, useCallback, useEffect } from 'react';
import YouTube, { YouTubePlayer } from 'react-youtube';
import { RotateCcw, Send, ChevronLeft, ChevronRight, Volume2, Eye, EyeOff } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import DiffDisplay from './DiffDisplay';
import { Caption, CheckAnswerResponse, DiffResult } from '@/types';
import api from '@/lib/api';
import { toast } from 'sonner';
import { cn } from '@/lib/utils';

interface DictationPlayerProps {
  videoId: string;
  youtubeId: string;
  captions: Caption[];
}

export default function DictationPlayer({ videoId, youtubeId, captions }: DictationPlayerProps) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [userInput, setUserInput] = useState('');
  const [result, setResult] = useState<CheckAnswerResponse | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [showAnswer, setShowAnswer] = useState(false);
  const [loopCount, setLoopCount] = useState(0);
  const playerRef = useRef<YouTubePlayer | null>(null);
  const inputRef = useRef<HTMLTextAreaElement>(null);

  const currentCaption = captions[currentIndex];
  const progress = captions.length > 0 ? ((currentIndex + 1) / captions.length) * 100 : 0;

  const playCurrentCaption = useCallback(() => {
    if (!playerRef.current || !currentCaption) return;
    playerRef.current.seekTo(currentCaption.startTime, true);
    playerRef.current.playVideo();

    // Tự động dừng khi hết đoạn
    const duration = (currentCaption.endTime - currentCaption.startTime) * 1000;
    setTimeout(() => {
      playerRef.current?.pauseVideo();
    }, duration + 200);
  }, [currentCaption]);

  // Tự động phát khi chuyển caption
  useEffect(() => {
    setUserInput('');
    setResult(null);
    setShowAnswer(false);
    setLoopCount(0);
    setTimeout(() => {
      playCurrentCaption();
      inputRef.current?.focus();
    }, 300);
  }, [currentIndex, playCurrentCaption]);

  const handleRepeat = () => {
    setLoopCount((c) => c + 1);
    playCurrentCaption();
  };

  const handleSubmit = async () => {
    if (!userInput.trim() || !currentCaption) return;
    setIsLoading(true);
    try {
      const { data } = await api.post<CheckAnswerResponse>('/practice/check', {
        videoId,
        captionId: currentCaption.id,
        userInput: userInput.trim(),
      });
      setResult(data);
      if (data.isPassed) {
        toast.success(`🎉 Xuất sắc! Điểm: ${data.score}%`);
      } else {
        toast.error(`Điểm: ${data.score}% - Hãy thử lại!`);
      }
    } catch {
      toast.error('Bạn cần đăng nhập để lưu kết quả');
      // Vẫn hiển thị kết quả local
      const localDiff = computeLocalDiff(userInput, currentCaption.text);
      setResult({
        diff: localDiff,
        score: calculateLocalScore(localDiff),
        mistakeCount: localDiff.filter((d) => d.type !== 'correct').length,
        correctText: currentCaption.text,
        isPassed: calculateLocalScore(localDiff) >= 80,
      });
    } finally {
      setIsLoading(false);
    }
  };

  const handleNext = () => {
    if (currentIndex < captions.length - 1) {
      setCurrentIndex((i) => i + 1);
    }
  };

  const handlePrev = () => {
    if (currentIndex > 0) {
      setCurrentIndex((i) => i - 1);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSubmit();
    }
  };

  if (captions.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-20 text-center">
        <Volume2 className="h-16 w-16 text-slate-600 mb-4" />
        <p className="text-slate-400 text-lg">Bài học này chưa có caption</p>
        <p className="text-slate-600 text-sm mt-2">Admin cần thêm caption để bắt đầu luyện tập</p>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Progress */}
      <div className="space-y-2">
        <div className="flex items-center justify-between text-sm text-slate-400">
          <span>Câu {currentIndex + 1} / {captions.length}</span>
          <span>{Math.round(progress)}% hoàn thành</span>
        </div>
        <Progress value={progress} className="h-2 bg-white/10" />
      </div>

      {/* YouTube Player */}
      <div className="overflow-hidden rounded-2xl border border-white/10 bg-black aspect-video">
        <YouTube
          videoId={youtubeId}
          opts={{
            width: '100%',
            height: '100%',
            playerVars: { autoplay: 0, controls: 1, rel: 0, modestbranding: 1 },
          }}
          onReady={(e) => { playerRef.current = e.target; }}
          className="w-full h-full"
          iframeClassName="w-full h-full"
        />
      </div>

      {/* Controls */}
      <div className="flex items-center justify-center gap-3">
        <Button
          variant="outline"
          size="sm"
          onClick={handlePrev}
          disabled={currentIndex === 0}
          className="border-white/10 bg-white/5 text-slate-300 hover:bg-white/10 hover:text-white disabled:opacity-30"
        >
          <ChevronLeft className="h-4 w-4" />
          Trước
        </Button>

        <Button
          onClick={handleRepeat}
          className="bg-violet-600/20 border border-violet-500/30 text-violet-300 hover:bg-violet-600/30 hover:text-violet-200 gap-2"
          variant="outline"
        >
          <RotateCcw className="h-4 w-4" />
          Nghe lại {loopCount > 0 && <span className="text-xs opacity-70">({loopCount})</span>}
        </Button>

        <Button
          variant="outline"
          size="sm"
          onClick={handleNext}
          disabled={currentIndex === captions.length - 1}
          className="border-white/10 bg-white/5 text-slate-300 hover:bg-white/10 hover:text-white disabled:opacity-30"
        >
          Tiếp
          <ChevronRight className="h-4 w-4" />
        </Button>
      </div>

      {/* Input Area */}
      <div className="space-y-3">
        <label className="text-sm font-medium text-slate-400">
          Gõ những gì bạn nghe được:
        </label>
        <div className="relative">
          <textarea
            ref={inputRef}
            value={userInput}
            onChange={(e) => setUserInput(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="Nhập câu bạn nghe được... (Enter để kiểm tra)"
            rows={3}
            disabled={!!result}
            className={cn(
              'w-full resize-none rounded-xl border bg-white/5 px-4 py-3 text-white placeholder:text-slate-600 outline-none transition-all',
              'focus:border-violet-500/50 focus:bg-white/8 focus:ring-2 focus:ring-violet-500/20',
              result ? 'border-white/5 opacity-60' : 'border-white/10',
            )}
          />
        </div>

        <div className="flex items-center gap-3">
          <Button
            onClick={handleSubmit}
            disabled={!userInput.trim() || isLoading || !!result}
            className="flex-1 bg-gradient-to-r from-violet-600 to-indigo-600 hover:from-violet-500 hover:to-indigo-500 text-white border-0 shadow-lg shadow-violet-500/25 disabled:opacity-40"
          >
            <Send className="h-4 w-4 mr-2" />
            {isLoading ? 'Đang kiểm tra...' : 'Kiểm tra'}
          </Button>

          <Button
            variant="outline"
            onClick={() => setShowAnswer(!showAnswer)}
            className="border-white/10 bg-white/5 text-slate-400 hover:bg-white/10 hover:text-white"
          >
            {showAnswer ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
          </Button>
        </div>
      </div>

      {/* Show Answer */}
      {showAnswer && currentCaption && (
        <div className="rounded-xl border border-amber-500/20 bg-amber-500/5 p-4">
          <p className="text-xs text-amber-500/70 mb-2 font-medium">Đáp án:</p>
          <p className="text-amber-300 font-medium">{currentCaption.text}</p>
        </div>
      )}

      {/* Result */}
      {result && (
        <div className="space-y-4">
          <DiffDisplay diff={result.diff} score={result.score} />

          <div className="flex gap-3">
            <Button
              variant="outline"
              onClick={() => {
                setResult(null);
                setUserInput('');
                setShowAnswer(false);
                inputRef.current?.focus();
              }}
              className="flex-1 border-white/10 bg-white/5 text-slate-300 hover:bg-white/10"
            >
              <RotateCcw className="h-4 w-4 mr-2" />
              Thử lại
            </Button>

            {currentIndex < captions.length - 1 && (
              <Button
                onClick={handleNext}
                className="flex-1 bg-gradient-to-r from-violet-600 to-indigo-600 hover:from-violet-500 hover:to-indigo-500 text-white border-0"
              >
                Câu tiếp theo
                <ChevronRight className="h-4 w-4 ml-2" />
              </Button>
            )}
          </div>
        </div>
      )}
    </div>
  );
}

// Local diff (không cần API)
function computeLocalDiff(userText: string, correctText: string): DiffResult[] {
  const normalize = (t: string) => t.toLowerCase().replace(/[^\w\s]/g, '').trim();
  const userWords = normalize(userText).split(/\s+/).filter(Boolean);
  const correctWords = normalize(correctText).split(/\s+/).filter(Boolean);
  const results: DiffResult[] = [];
  const maxLen = Math.max(userWords.length, correctWords.length);
  for (let i = 0; i < maxLen; i++) {
    const u = userWords[i], c = correctWords[i];
    if (!c) results.push({ type: 'extra', word: u });
    else if (!u) results.push({ type: 'missing', word: c });
    else if (u === c) results.push({ type: 'correct', word: u });
    else results.push({ type: 'wrong', word: u, expected: c });
  }
  return results;
}

function calculateLocalScore(diff: DiffResult[]): number {
  if (!diff.length) return 100;
  return Math.round((diff.filter((d) => d.type === 'correct').length / diff.length) * 100);
}
