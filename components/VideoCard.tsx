"use client";

import { motion } from "framer-motion";
import { Download, Music, Play } from "lucide-react";

interface VideoData {
  title: string;
  cover: string;
  play: string;
  music: string;
  author: {
    nickname: string;
    avatar: string;
  };
}

interface VideoCardProps {
  data: VideoData;
}

export default function VideoCard({ data }: VideoCardProps) {
  return (
    <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }} className="w-full max-w-2xl bg-black/40 backdrop-blur-md rounded-3xl p-6 border border-white/10 shadow-2xl mt-8">
      <div className="flex flex-col md:flex-row gap-6">
        {/* Thumbnail / Video Preview */}
        <div className="relative group w-full md:w-1/3 aspect-[9/16] rounded-2xl overflow-hidden bg-gray-900 border border-white/5">
          <img src={data.cover} alt={data.title} className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-black/20 group-hover:bg-black/40 transition-colors flex items-center justify-center">
            <Play className="w-12 h-12 text-white opacity-80 group-hover:opacity-100 transition-opacity drop-shadow-lg" />
          </div>
        </div>

        {/* Content */}
        <div className="flex-1 flex flex-col pt-2">
          {/* Author Info */}
          <div className="flex items-center gap-3 mb-4">
            <img src={data.author.avatar} alt={data.author.nickname} className="w-10 h-10 rounded-full border border-white/20" />
            <span className="font-semibold text-lg text-white">{data.author.nickname}</span>
          </div>

          {/* Title */}
          <p className="text-gray-300 text-sm mb-6 line-clamp-3">{data.title}</p>

          {/* Actions */}
          <div className="mt-auto space-y-3">
            <a
              href={data.play}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-center justify-center gap-3 w-full bg-gradient-to-r from-[var(--secondary)] to-[var(--primary)] p-3 rounded-xl font-bold text-black hover:opacity-90 transition-all hover:scale-[1.02] shadow-[0_0_20px_rgba(255,0,80,0.3)]"
            >
              <Download className="w-5 h-5" />
              <span>Download No Watermark</span>
            </a>

            <a
              href={data.music}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-3 w-full bg-white/5 hover:bg-white/10 border border-white/10 p-3 rounded-xl text-white transition-all text-sm font-medium"
            >
              <Music className="w-4 h-4" />
              <span>Download Audio</span>
            </a>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
