"use client";
import React, { useState, useEffect, useCallback } from 'react';
import axios from 'axios';
import { UserButton } from '@clerk/nextjs';
import { Video } from '@/app/generated/prisma/client';
import VideoCard from '@/components/VideoCard';
import { UploadCloud, Film, Eye, Sparkles } from 'lucide-react';
import Link from 'next/link';

function Home() {
  const [videos, setVideos] = useState<Video[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchVideos = useCallback(async () => {
    try {
      const response = await axios.get("/api/videos");
      if (Array.isArray(response.data)) {
        setVideos(response.data);
      } else {
        throw new Error("Unexpected response format");
      }
    } catch (error) {
      console.log(error);
      setError("Failed to transmit videos from the Upside Down.");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchVideos();
  }, [fetchVideos]);

  const handleDownload = useCallback((url: string, title: string) => {
    const link = document.createElement("a");
    link.href = url;
    link.setAttribute("download", `${title}.mp4`);
    link.setAttribute("target", "_blank");
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  }, []);

  return (
    <div className="min-h-screen w-full stranger-bg-gradient stranger-grid-bg scanlines pb-20 text-zinc-100 flex flex-col">
      
      {/* Immersive Red Header */}
      <header className="w-full glass-panel border-b border-red-950/40 px-6 py-4 flex justify-between items-center z-50 sticky top-0 shadow-[0_4px_30px_rgba(0,0,0,0.8)]">
        <div className="flex items-center gap-3">
          <div className="h-9 w-9 rounded-lg bg-red-950/20 border border-red-800 flex items-center justify-center shadow-[0_0_8px_rgba(229,9,20,0.4)]">
            <Film size={18} className="text-red-500 animate-pulse" />
          </div>
          <Link href="/home" className="font-stranger text-glow-red font-black text-xl tracking-widest text-red-500">
            STRANGER CLOUD
          </Link>
        </div>

        <nav className="flex items-center gap-6">
          <Link href="/home" className="text-xs font-mono font-bold tracking-wider text-red-500 border-b-2 border-red-600 pb-1 px-1 transition-all">
            BOARD
          </Link>
          <Link href="/social-share" className="text-xs font-mono font-semibold tracking-wider text-zinc-400 hover:text-red-400 transition-all">
            PORTALS
          </Link>
          <Link href="/video-upload" className="text-xs font-mono font-semibold tracking-wider text-zinc-400 hover:text-red-400 transition-all">
            TRANSMIT
          </Link>
          <div className="border-l border-zinc-800 pl-4 flex items-center justify-center">
            <UserButton appearance={{
              elements: {
                avatarBox: "h-8 w-8 border border-red-950 hover:border-red-500 transition-all shadow-[0_0_6px_rgba(229,9,20,0.2)]"
              }
            }} />
          </div>
        </nav>
      </header>

      {/* Main Container */}
      <main className="flex-1 w-full max-w-7xl mx-auto px-6 pt-12 flex flex-col gap-10 z-20">
        
        {/* Mysterious Hero Title */}
        <section className="glass-panel border-glow-red rounded-2xl p-8 md:p-12 flex flex-col md:flex-row justify-between items-center gap-8 relative overflow-hidden shadow-2xl">
          <div className="absolute top-0 right-0 w-80 h-80 bg-red-900/10 rounded-full blur-3xl -z-10" />
          
          <div className="flex flex-col gap-4 text-center md:text-left max-w-2xl">
            <div className="inline-flex items-center justify-center md:justify-start gap-2 bg-red-950/20 border border-red-900/50 rounded-full px-3 py-1 text-[10px] font-mono tracking-widest text-red-400 uppercase w-fit mx-auto md:mx-0 shadow-[0_0_8px_rgba(229,9,20,0.15)]">
              <Sparkles size={10} className="text-red-500" />
              Upside Down Media Compression
            </div>
            <h1 className="font-stranger text-glow-red text-3xl md:text-5xl font-black leading-tight">
              THE MEDIA PORTAL
            </h1>
            <p className="text-sm md:text-base leading-relaxed text-zinc-400 max-w-lg">
              Compress, archive, and transform your media transmissions with cutting-edge glowing red Cloudinary intelligence. Reclaim storage space automatically.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row gap-4 w-full md:w-auto">
            <Link 
              href="/video-upload" 
              className="flex h-12 items-center justify-center gap-2 rounded-xl bg-red-600 hover:bg-red-500 border border-red-500 hover:border-red-400 px-6 font-mono text-xs font-bold tracking-widest text-white transition-all duration-300 shadow-[0_0_15px_rgba(229,9,20,0.4)] hover:shadow-[0_0_25px_rgba(229,9,20,0.6)] transform hover:-translate-y-0.5 active:translate-y-0"
            >
              <UploadCloud size={16} />
              TRANSMIT VIDEO
            </Link>
            <Link 
              href="/social-share" 
              className="flex h-12 items-center justify-center gap-2 rounded-xl bg-zinc-950/80 hover:bg-zinc-900/80 border border-zinc-800 hover:border-red-950 px-6 font-mono text-xs font-bold tracking-widest text-zinc-300 hover:text-red-400 transition-all duration-300"
            >
              <Eye size={16} />
              IMAGE PORTAL
            </Link>
          </div>
        </section>

        {/* Video Grid Section */}
        <section className="flex flex-col gap-6">
          <div className="flex justify-between items-center border-b border-red-950/20 pb-4">
            <h2 className="font-stranger text-glow-subtle text-xl font-bold tracking-widest text-red-500 flex items-center gap-3">
              <Film size={18} className="text-red-500" />
              RECORDED TRANSMISSIONS
            </h2>
            <div className="text-xs font-mono text-zinc-500 uppercase tracking-widest bg-zinc-950/60 px-3 py-1 rounded-md border border-zinc-900">
              FILES DETECTED: {videos.length}
            </div>
          </div>

          {loading ? (
            <div className="flex flex-col items-center justify-center py-24 gap-4">
              <span className="loading loading-spinner loading-lg text-red-600"></span>
              <p className="font-mono text-xs tracking-wider text-red-500/80 animate-pulse">ESTABLISHING CONNECTION CHANNEL...</p>
            </div>
          ) : error ? (
            <div className="glass-panel border border-red-800/40 rounded-xl p-8 text-center max-w-md mx-auto flex flex-col gap-3">
              <p className="text-red-500 font-mono text-sm">{error}</p>
              <button 
                onClick={fetchVideos}
                className="btn btn-sm bg-red-950/30 hover:bg-red-800 border border-red-800 text-red-400 hover:text-white rounded-lg w-fit mx-auto mt-2 transition-all"
              >
                RE-TRY SCAN
              </button>
            </div>
          ) : videos.length === 0 ? (
            <div className="glass-panel border-glow-red rounded-xl p-16 text-center max-w-lg mx-auto flex flex-col gap-6 items-center shadow-xl">
              <div className="h-16 w-16 rounded-full bg-red-950/10 border border-red-900/40 flex items-center justify-center shadow-[0_0_12px_rgba(229,9,20,0.1)]">
                <Film size={28} className="text-red-500/60" />
              </div>
              <div className="flex flex-col gap-2">
                <h3 className="font-stranger text-glow-subtle text-lg font-bold text-red-400">NO TRANSMISSIONS DECODED</h3>
                <p className="text-xs text-zinc-400 max-w-xs mx-auto leading-relaxed">
                  No media files have been cataloged in this portal. Transmit your first video to see it here!
                </p>
              </div>
              <Link 
                href="/video-upload" 
                className="btn bg-red-950/20 hover:bg-red-600 border border-red-800 hover:border-red-500 text-red-400 hover:text-white rounded-xl px-5 transition-all shadow-md shadow-red-950/20"
              >
                UPLOAD VIDEO NOW
              </Link>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {videos.map((video) => (
                <VideoCard 
                  key={video.id} 
                  video={video} 
                  onDownload={handleDownload} 
                />
              ))}
            </div>
          )}
        </section>

      </main>
    </div>
  );
}

export default Home;