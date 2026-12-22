"use client";

import { useState, useRef } from "react";
import { Play, Eye, Heart, MessageCircle } from "lucide-react";
import type { FeaturedVideo } from "@/data/featured-videos";

function formatNumber(num: number): string {
  if (num >= 1000000) {
    return (num / 1000000).toFixed(1) + "M";
  }
  if (num >= 1000) {
    return (num / 1000).toFixed(1) + "K";
  }
  return num.toString();
}

function formatDate(dateString: string): string {
  const date = new Date(dateString);
  return date.toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
    timeZone: "UTC",
  });
}

export default function TweetVideo({ video }: { video: FeaturedVideo }) {
  const [isPlaying, setIsPlaying] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);

  const handlePlay = () => {
    if (videoRef.current) {
      videoRef.current.play();
      setIsPlaying(true);
    }
  };

  const handlePause = () => {
    if (videoRef.current) {
      videoRef.current.pause();
      videoRef.current.currentTime = 0;
      setIsPlaying(false);
    }
  };

  return (
    <a
      href={`https://x.com/ryanvogel/status/${video.id}`}
      target="_blank"
      rel="noopener noreferrer"
      className="block bg-zinc-900/50 rounded-xl overflow-hidden border border-zinc-800 hover:border-zinc-700 transition-colors"
      onMouseEnter={handlePlay}
      onMouseLeave={handlePause}
    >
      {/* Video Container - adapts to video aspect ratio */}
      <div 
        className="relative w-full bg-zinc-900"
        style={{ aspectRatio: `${video.width} / ${video.height}` }}
      >
        <video
          ref={videoRef}
          src={`/featured/${video.id}.mp4`}
          poster={`/featured/${video.id}.jpg`}
          className="w-full h-full object-contain bg-black"
          muted
          loop
          playsInline
          preload="metadata"
        />
        {!isPlaying && (
          <div className="absolute inset-0 flex items-center justify-center bg-black/20">
            <div className="w-16 h-16 rounded-full bg-black/60 flex items-center justify-center">
              <Play className="w-8 h-8 text-white fill-white ml-1" />
            </div>
          </div>
        )}
      </div>

      {/* Caption & Stats */}
      <div className="p-4">
        <p className="text-white mb-3 whitespace-pre-wrap">{video.text}</p>
        <div className="flex items-center gap-4 text-zinc-500 text-sm flex-wrap">
          <span className="flex items-center gap-1">
            <Eye className="w-4 h-4" />
            {formatNumber(video.views)}
          </span>
          <span className="flex items-center gap-1">
            <Heart className="w-4 h-4" />
            {formatNumber(video.likes)}
          </span>
          <span className="flex items-center gap-1">
            <MessageCircle className="w-4 h-4" />
            {formatNumber(video.replies)}
          </span>
          <span className="ml-auto text-zinc-600">
            {formatDate(video.date)}
          </span>
        </div>
      </div>
    </a>
  );
}
