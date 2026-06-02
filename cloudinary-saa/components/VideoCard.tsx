import React, { useState, useEffect, useCallback } from "react";
import { getCldImageUrl, getCldVideoUrl } from "next-cloudinary";
import { Download, Clock, FileDown, FileUp } from "lucide-react";
import dayjs from "dayjs";
import relativeTime from "dayjs/plugin/relativeTime";
import { filesize } from "filesize";
import { Video } from "@/app/generated/prisma/client";

dayjs.extend(relativeTime);

interface VideoCardProps {
  video: Video;
  onDownload: (url: string, title: string) => void;
}

const VideoCard: React.FC<VideoCardProps> = ({ video, onDownload }) => {
  const [isHovered, setIsHovered] = useState(false);
  const [previewError, setPreviewError] = useState(false);

  const getThumbnailUrl = useCallback((publicId: string) => {
    return getCldImageUrl({
      src: publicId,
      width: 400,
      height: 225,
      crop: "fill",
      gravity: "auto",
      format: "jpg",
      quality: "auto",
      assetType: "video",
    });
  }, []);

  const getFullVideoUrl = useCallback((publicId: string) => {
    return getCldVideoUrl({
      src: publicId,
      width: 1920,
      height: 1080,
    });
  }, []);

  const getPreviewVideoUrl = useCallback((publicId: string) => {
    return getCldVideoUrl({
      src: publicId,
      width: 400,
      height: 225,
      rawTransformations: ["e_preview:duration_15:max_seg_9:min_seg_dur_1"],
    });
  }, []);

  const formatSize = useCallback((size: number) => {
    return filesize(size);
  }, []);

  const formatDuration = useCallback((seconds: number) => {
    const minutes = Math.floor(seconds / 60);
    const remainingSeconds = Math.round(seconds % 60);
    return `${minutes}:${remainingSeconds.toString().padStart(2, "0")}`;
  }, []);

  const compressionPercentage = Math.round(
    (1 - Number(video.compressedSize) / Number(video.originalSize)) * 100
  );

  useEffect(() => {
    setPreviewError(false);
  }, [isHovered]);

  const handlePreviewError = () => {
    setPreviewError(true);
  };

  return (
    <div
      className="glass-panel border-glow-red border-glow-red-hover rounded-xl overflow-hidden shadow-2xl transition-all duration-300 flex flex-col h-full"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* Video Preview / Image Container */}
      <figure className="aspect-video relative overflow-hidden border-b border-red-950/40">
        {isHovered ? (
          previewError ? (
            <div className="w-full h-full flex items-center justify-center bg-zinc-950/80">
              <p className="text-red-500 font-medium text-sm">Preview not available</p>
            </div>
          ) : (
            <video
              src={getPreviewVideoUrl(video.publicId)}
              autoPlay
              muted
              loop
              className="w-full h-full object-cover brightness-[0.85] contrast-125"
              onError={handlePreviewError}
            />
          )
        ) : (
          <img
            src={getThumbnailUrl(video.publicId)}
            alt={video.title}
            className="w-full h-full object-cover brightness-[0.75] contrast-[1.1] transition-transform duration-500 hover:scale-105"
          />
        )}
        
        {/* Floating duration badge */}
        <div className="absolute bottom-3 right-3 bg-black/85 border border-red-950/60 px-2.5 py-1 rounded text-xs text-red-400 font-mono tracking-wider flex items-center shadow-lg">
          <Clock size={12} className="mr-1.5 text-red-500" />
          {formatDuration(video.duration)}
        </div>
      </figure>

      {/* Card Contents */}
      <div className="p-5 flex-1 flex flex-col justify-between">
        <div>
          <h2 className="font-stranger text-glow-subtle text-lg font-bold text-red-500 mb-2 truncate">
            {video.title}
          </h2>
          <p className="text-xs text-zinc-400 mb-4 line-clamp-2 min-h-[2rem]">
            {video.description || "No description provided."}
          </p>
          <p className="text-[10px] text-zinc-500 font-mono tracking-wide mb-5">
            TRANSMITTED {dayjs(video.createdAt).fromNow().toUpperCase()}
          </p>
        </div>

        <div>
          {/* Sizing comparisons */}
          <div className="grid grid-cols-2 gap-4 text-xs bg-zinc-950/40 p-3 rounded-lg border border-zinc-900/60 mb-5">
            <div className="flex items-center">
              <FileUp size={16} className="mr-2 text-zinc-400" />
              <div>
                <div className="text-[10px] text-zinc-500 font-mono">ORIGINAL</div>
                <div className="font-bold font-mono text-zinc-300">{formatSize(Number(video.originalSize))}</div>
              </div>
            </div>
            <div className="flex items-center">
              <FileDown size={16} className="mr-2 text-red-500" />
              <div>
                <div className="text-[10px] text-red-500/80 font-mono">COMPRESSED</div>
                <div className="font-bold font-mono text-red-400">{formatSize(Number(video.compressedSize))}</div>
              </div>
            </div>
          </div>

          {/* Action Row */}
          <div className="flex justify-between items-center pt-2 border-t border-zinc-900/60">
            <div className="text-xs font-mono text-zinc-400">
              SAVINGS:{" "}
              <span className="text-red-500 font-bold text-sm tracking-wider font-sans">
                {compressionPercentage}%
              </span>
            </div>
            
            {/* Download Button */}
            <button
              className="btn btn-sm bg-red-950/30 hover:bg-red-600 border border-red-800 hover:border-red-500 text-red-400 hover:text-white rounded-lg px-3 transition-all duration-300 shadow-md shadow-red-950/30"
              onClick={() =>
                onDownload(getFullVideoUrl(video.publicId), video.title)
              }
            >
              <Download size={14} />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default VideoCard;
