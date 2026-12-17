import { useState } from 'react';
import { Play } from 'lucide-react';

/**
 * A YouTube embed that loads nothing from YouTube until the visitor asks for it:
 * no third-party requests or cookies on page load, and no player weight in Lighthouse.
 */
const VideoFacade = ({ youtubeId, title }: { youtubeId: string; title: string }) => {
  const [playing, setPlaying] = useState(false);

  return (
    <div className="relative aspect-video overflow-hidden rounded-2xl border border-gray-200 dark:border-gray-800 bg-gray-900">
      {playing ? (
        <iframe
          className="absolute inset-0 h-full w-full"
          src={`https://www.youtube-nocookie.com/embed/${youtubeId}?autoplay=1&rel=0`}
          title={title}
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
        />
      ) : (
        <button
          type="button"
          onClick={() => setPlaying(true)}
          className="group absolute inset-0 flex flex-col items-center justify-center gap-3 bg-grid text-gray-100"
        >
          <span className="flex h-16 w-16 items-center justify-center rounded-full bg-orange-500 text-gray-950 transition-transform group-hover:scale-110">
            <Play className="h-7 w-7 translate-x-0.5" aria-hidden="true" />
          </span>
          <span className="font-semibold">Play: {title}</span>
          <span className="font-mono text-[11px] uppercase tracking-wider text-gray-400">Loads YouTube</span>
        </button>
      )}
    </div>
  );
};

export default VideoFacade;
