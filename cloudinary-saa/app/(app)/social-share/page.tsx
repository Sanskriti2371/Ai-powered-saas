"use client";

import React, { useState, useEffect, useRef } from 'react';
import { CldImage } from 'next-cloudinary';
import { Upload, Download, Eye, Sparkles, Image as ImageIcon, ArrowRight } from 'lucide-react';
import Link from 'next/link';

const socialFormats = {
  "Instagram Square (1:1)": { width: 1080, height: 1080, aspectRatio: "1:1" },
  "Instagram Portrait (4:5)": { width: 1080, height: 1350, aspectRatio: "4:5" },
  "Twitter Post (16:9)": { width: 1200, height: 675, aspectRatio: "16:9" },
  "Twitter Header (3:1)": { width: 1500, height: 500, aspectRatio: "3:1" },
  "Facebook Cover (205:78)": { width: 820, height: 312, aspectRatio: "205:78" },
};

type SocialFormat = keyof typeof socialFormats;

export default function SocialShare() {
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [filePreview, setFilePreview] = useState<string | null>(null);
  const [uploadedImage, setUploadedImage] = useState<string | null>(null);
  const [selectedFormat, setSelectedFormat] = useState<SocialFormat>("Instagram Square (1:1)");
  const [isUploading, setIsUploading] = useState(false);
  const [isTransforming, setIsTransforming] = useState(false);
  const imageRef = useRef<HTMLImageElement>(null);

  // Generate local preview URL when a file is selected
  useEffect(() => {
    if (!selectedFile) {
      setFilePreview(null);
      return;
    }
    const objectUrl = URL.createObjectURL(selectedFile);
    setFilePreview(objectUrl);

    // Clean up memory
    return () => URL.revokeObjectURL(objectUrl);
  }, [selectedFile]);

  useEffect(() => {
    if (uploadedImage) {
      setIsTransforming(true);
    }
  }, [selectedFormat, uploadedImage]);

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      setSelectedFile(file);
      setUploadedImage(null); // Reset previous upload if a new file is chosen
    }
  };

  const handleFileUpload = async () => {
    if (!selectedFile) return;

    setIsUploading(true);
    const formData = new FormData();
    formData.append("file", selectedFile);

    try {
      const response = await fetch("/api/image-upload", {
        method: "POST",
        body: formData,
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.error || "Failed to upload image");
      }

      const data = await response.json();
      setUploadedImage(data.publicId);
      alert("Image uploaded successfully!");
    } catch (error: any) {
      console.log(error);
      alert("Failed to upload image: " + error.message);
    } finally {
      setIsUploading(false);
    }
  };

  const handleDownload = () => {
    if (!imageRef.current) return;

    fetch(imageRef.current.src)
      .then((response) => response.blob())
      .then((blob) => {
        const url = window.URL.createObjectURL(blob);
        const link = document.createElement("a");
        link.href = url;
        link.download = `${selectedFormat.replace(/\s+/g, "_").toLowerCase()}.png`;
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
        window.URL.revokeObjectURL(url);
      })
      .catch((error) => {
        console.error("Download failed:", error);
        alert("Failed to download image from the portal.");
      });
  };

  return (
    <div className="min-h-screen w-full stranger-bg-gradient stranger-grid-bg scanlines pb-20 text-zinc-100 flex flex-col">
      
      {/* Header */}
      <header className="w-full glass-panel border-b border-red-950/40 px-6 py-4 flex justify-between items-center z-50 sticky top-0 shadow-[0_4px_30px_rgba(0,0,0,0.8)]">
        <div className="flex items-center gap-3">
          <div className="h-9 w-9 rounded-lg bg-red-950/20 border border-red-800 flex items-center justify-center shadow-[0_0_8px_rgba(229,9,20,0.4)]">
            <ImageIcon size={18} className="text-red-500 animate-pulse" />
          </div>
          <Link href="/home" className="font-stranger text-glow-red font-black text-xl tracking-widest text-red-500">
            STRANGER CLOUD
          </Link>
        </div>

        <nav className="flex items-center gap-6">
          <Link href="/home" className="text-xs font-mono font-semibold tracking-wider text-zinc-400 hover:text-red-400 transition-all">
            BOARD
          </Link>
          <Link href="/social-share" className="text-xs font-mono font-bold tracking-wider text-red-500 border-b-2 border-red-600 pb-1 px-1 transition-all">
            PORTALS
          </Link>
          <Link href="/video-upload" className="text-xs font-mono font-semibold tracking-wider text-zinc-400 hover:text-red-400 transition-all">
            TRANSMIT
          </Link>
        </nav>
      </header>

      {/* Main Container */}
      <main className="flex-1 w-full max-w-5xl mx-auto px-6 pt-12 flex flex-col gap-10 z-20">
        
        {/* Banner */}
        <section className="text-center flex flex-col gap-3 max-w-2xl mx-auto">
          <div className="inline-flex items-center justify-center gap-2 bg-red-950/20 border border-red-900/50 rounded-full px-3 py-1 text-[10px] font-mono tracking-widest text-red-400 uppercase w-fit mx-auto shadow-[0_0_8px_rgba(229,9,20,0.15)]">
            <Sparkles size={10} className="text-red-500" />
            Social Media Image Portal
          </div>
          <h1 className="font-stranger text-glow-red text-3xl md:text-5xl font-black">
            SOCIAL PORTALS
          </h1>
          <p className="text-sm text-zinc-400">
            Generate and customize image aspect ratios for all your social dimensions automatically. Securely powered by the Upside Down.
          </p>
        </section>

        {/* Action Panel */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start">
          
          {/* Upload and controls (Left Panel) */}
          <div className="md:col-span-5 flex flex-col gap-6">
            <div className="glass-panel border-glow-red rounded-2xl p-6 shadow-2xl flex flex-col gap-5">
              <h2 className="font-stranger text-glow-subtle text-md font-bold text-red-500 border-b border-zinc-900 pb-3 flex items-center gap-2">
                <Upload size={16} />
                SOURCE TRANSMISSION
              </h2>

              <div className="form-control">
                <label className="label py-1">
                  <span className="text-[10px] text-zinc-500 font-mono tracking-wider">CHOOSE IMAGE FILE</span>
                </label>
                <input
                  type="file"
                  accept="image/*"
                  onChange={handleFileChange}
                  className="file-input file-input-bordered file-input-error w-full bg-zinc-950/50 border-zinc-900 text-xs text-zinc-300 font-mono rounded-lg"
                />
              </div>

              {/* Local File Preview */}
              {filePreview && !uploadedImage && (
                <div className="flex flex-col gap-3 bg-zinc-950/40 p-4 rounded-xl border border-zinc-900">
                  <div className="text-[10px] text-zinc-500 font-mono tracking-wider">LOCAL SCAN PREVIEW</div>
                  <div className="aspect-video relative rounded-lg overflow-hidden border border-zinc-900">
                    <img 
                      src={filePreview} 
                      alt="Local preview" 
                      className="w-full h-full object-cover brightness-75 contrast-125"
                    />
                  </div>
                  
                  {/* explicit upload button */}
                  <button
                    onClick={handleFileUpload}
                    disabled={isUploading}
                    className="btn w-full bg-red-600 hover:bg-red-500 border border-red-500 text-white font-mono text-xs font-bold tracking-widest rounded-xl mt-2 transition-all shadow-[0_0_15px_rgba(229,9,20,0.3)] disabled:opacity-50"
                  >
                    {isUploading ? (
                      <span className="flex items-center justify-center gap-2">
                        <span className="loading loading-spinner loading-xs text-white"></span>
                        TRANSMITTING...
                      </span>
                    ) : (
                      <span className="flex items-center justify-center gap-2">
                        UPLOAD IMAGE
                        <ArrowRight size={14} />
                      </span>
                    )}
                  </button>
                </div>
              )}

              {isUploading && !filePreview && (
                <div className="mt-2 text-center flex flex-col gap-2">
                  <progress className="progress progress-error w-full bg-zinc-900"></progress>
                  <span className="font-mono text-[10px] text-red-500 animate-pulse">TRANSMITTING PORTAL SEEDS...</span>
                </div>
              )}
            </div>

            {/* Transform selection (only visible if uploaded) */}
            {uploadedImage && (
              <div className="glass-panel border-glow-red rounded-2xl p-6 shadow-2xl flex flex-col gap-5 animate-fadeIn">
                <h2 className="font-stranger text-glow-subtle text-md font-bold text-red-500 border-b border-zinc-900 pb-3 flex items-center gap-2">
                  <Sparkles size={16} />
                  DIMENSION TUNER
                </h2>

                <div className="form-control">
                  <label className="label py-1">
                    <span className="text-[10px] text-red-500 font-mono tracking-wider">SELECT SOCIAL DIMENSION</span>
                  </label>
                  <select
                    className="select select-bordered bg-zinc-950/80 border-red-950 text-zinc-200 w-full rounded-lg font-mono text-xs focus:border-red-500 focus:outline-none"
                    value={selectedFormat}
                    onChange={(e) => setSelectedFormat(e.target.value as SocialFormat)}
                  >
                    {Object.keys(socialFormats).map((format) => (
                      <option key={format} value={format} className="bg-zinc-950 text-zinc-300">
                        {format}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="bg-zinc-950/40 p-3 rounded-lg border border-zinc-900 text-xs font-mono flex flex-col gap-1.5 text-zinc-400">
                  <div>TARGET RESOLUTION: <span className="text-red-400 font-bold">{socialFormats[selectedFormat].width} x {socialFormats[selectedFormat].height}</span></div>
                  <div>ASPECT RATIO: <span className="text-red-400 font-bold">{socialFormats[selectedFormat].aspectRatio}</span></div>
                </div>

                <button 
                  className="btn bg-red-950/30 hover:bg-red-600 border border-red-800 hover:border-red-500 text-red-400 hover:text-white rounded-xl font-mono text-xs font-bold tracking-wider py-2.5 transition-all shadow-md shadow-red-950/20" 
                  onClick={handleDownload}
                >
                  <Download size={14} className="mr-2" />
                  DOWNLOAD PORTAL IMAGE
                </button>
              </div>
            )}
          </div>

          {/* Preview Panel (Right Panel) */}
          <div className="md:col-span-7 flex flex-col gap-6">
            <div className="glass-panel border-glow-red rounded-2xl p-6 shadow-2xl flex flex-col gap-4 min-h-[300px]">
              <h2 className="font-stranger text-glow-subtle text-md font-bold text-zinc-300 border-b border-zinc-900 pb-3 flex items-center gap-2">
                <Eye size={16} />
                PORTAL VIEWSCREEN
              </h2>

              {!uploadedImage ? (
                <div className="flex-1 flex flex-col items-center justify-center py-20 text-center border-2 border-dashed border-zinc-900 rounded-xl bg-zinc-950/20">
                  <ImageIcon size={48} className="text-zinc-700 mb-4" />
                  <p className="font-stranger text-sm text-zinc-500 font-bold tracking-wide uppercase">NO IMAGE CAPTURED</p>
                  <p className="text-[10px] text-zinc-600 font-mono mt-1">Upload a source transmission to initiate portal preview</p>
                </div>
              ) : (
                <div className="relative rounded-xl overflow-hidden border border-red-950/60 bg-zinc-950/80 flex items-center justify-center p-4">
                  {isTransforming && (
                    <div className="absolute inset-0 flex flex-col items-center justify-center bg-black/85 z-10 gap-3">
                      <span className="loading loading-spinner loading-lg text-red-600"></span>
                      <span className="font-mono text-[10px] text-red-500 animate-pulse tracking-widest">TUNING RATIOS...</span>
                    </div>
                  )}
                  
                  <div className="max-h-[450px] overflow-hidden flex items-center justify-center border border-zinc-900 rounded-lg shadow-inner bg-zinc-900/10">
                    <CldImage
                      width={socialFormats[selectedFormat].width}
                      height={socialFormats[selectedFormat].height}
                      src={uploadedImage}
                      sizes="100vw"
                      alt="Transformed portal share image"
                      crop="fill"
                      aspectRatio={socialFormats[selectedFormat].aspectRatio}
                      gravity="auto"
                      ref={imageRef}
                      className="object-contain max-h-[420px] rounded-lg brightness-[0.85] contrast-[1.1]"
                      onLoad={() => setIsTransforming(false)}
                    />
                  </div>
                </div>
              )}
            </div>
          </div>

        </div>
      </main>
    </div>
  );
}
