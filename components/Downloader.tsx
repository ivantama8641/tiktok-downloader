"use client";

import { useState } from "react";
import { ArrowRight, Link as LinkIcon, Loader2, X } from "lucide-react";
import VideoCard from "./VideoCard";
import { cn } from "@/lib/utils";

export default function Downloader() {
  const [url, setUrl] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [data, setData] = useState<any>(null);

  const handlePaste = async () => {
    try {
      const text = await navigator.clipboard.readText();
      setUrl(text);
    } catch (err) {
      console.error("Failed to read clipboard", err);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!url) return;

    setLoading(true);
    setError("");
    setData(null);

    try {
      const res = await fetch("/api/analyze", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ url }),
      });

      const json = await res.json();

      if (!res.ok) {
        throw new Error(json.error || "Failed to fetch video");
      }

      setData(json);
    } catch (err: any) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="w-full max-w-3xl mx-auto px-4 z-10 flex flex-col items-center">
      {/* Input Section */}
      <form onSubmit={handleSubmit} className="w-full relative group">
        <div className="absolute -inset-1 bg-gradient-to-r from-[var(--secondary)] to-[var(--primary)] rounded-2xl blur opacity-25 group-hover:opacity-50 transition duration-1000 group-hover:duration-200"></div>
        <div className="relative flex items-center bg-black/80 backdrop-blur-xl rounded-2xl border border-white/10 p-2 shadow-2xl">
          <div className="pl-4 pr-3 text-gray-500">
            <LinkIcon className="w-6 h-6" />
          </div>

          <input
            type="text"
            value={url}
            onChange={(e) => setUrl(e.target.value)}
            placeholder="Paste TikTok video URL here..."
            className="flex-1 bg-transparent border-none outline-none text-white text-lg placeholder-gray-500 font-medium py-3"
          />

          {url && (
            <button type="button" onClick={() => setUrl("")} className="p-2 text-gray-500 hover:text-white transition-colors">
              <X className="w-5 h-5" />
            </button>
          )}

          {!url && (
            <button type="button" onClick={handlePaste} className="hidden md:block mr-2 px-4 py-1.5 text-xs font-semibold bg-white/10 hover:bg-white/20 text-gray-300 rounded-full transition-colors border border-white/5">
              PASTE
            </button>
          )}

          <button
            type="submit"
            disabled={loading}
            className={cn(
              "ml-2 px-6 py-3 rounded-xl font-bold text-white shadow-lg transition-all flex items-center gap-2",
              loading ? "bg-gray-800 cursor-not-allowed" : "bg-gradient-to-r from-[var(--primary)] to-#D60045 hover:scale-105 active:scale-95 shadow-[0_4px_20px_rgba(255,0,80,0.4)]",
            )}
          >
            {loading ? <Loader2 className="w-6 h-6 animate-spin" /> : <ArrowRight className="w-6 h-6" />}
          </button>
        </div>
      </form>

      {/* Error Message */}
      {error && <div className="mt-6 p-4 bg-red-500/10 border border-red-500/20 text-red-200 rounded-xl text-center w-full max-w-lg backdrop-blur-sm animate-fade-in">{error}</div>}

      {/* Result Card */}
      {data && <VideoCard data={data} />}
    </div>
  );
}
