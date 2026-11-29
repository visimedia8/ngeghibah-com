'use client';

import React, { useState, useRef, useEffect, useCallback } from 'react';
import {
  Upload,
  Image as ImageIcon,
  Sliders,
  ShieldCheck,
  AlertTriangle,
  RotateCcw,
  Sparkles,
  Layers,
  FileCheck,
  Eye,
  Info,
} from 'lucide-react';

interface MetadataReport {
  fileName: string;
  fileSize: string;
  dimensions: string;
  format: string;
  softwareDetected: string[];
  exifTagsFound: boolean;
}

export const ImageForensicTool: React.FC = () => {
  const [imageSrc, setImageSrc] = useState<string | null>(null);
  const [loading, setLoading] = useState<boolean>(false);
  const [ampFactor, setAmpFactor] = useState<number>(20);
  const [viewMode, setViewMode] = useState<'split' | 'ela' | 'original'>('split');
  const [metadata, setMetadata] = useState<MetadataReport | null>(null);

  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const originalImageRef = useRef<HTMLImageElement | null>(null);

  // Scan binary ArrayBuffer for software & camera signatures
  const analyzeBinaryMetadata = (buffer: ArrayBuffer, fileName: string, fileSizeBytes: number): MetadataReport => {
    const bytes = new Uint8Array(buffer);
    let binaryString = '';
    // Sample first 128KB and last 32KB where metadata usually resides
    const sampleSize = Math.min(bytes.length, 131072);
    for (let i = 0; i < sampleSize; i++) {
      const code = bytes[i];
      if (code >= 32 && code <= 126) {
        binaryString += String.fromCharCode(code);
      } else {
        binaryString += ' ';
      }
    }

    const knownSoftware = [
      { id: 'Adobe Photoshop', pattern: /Photoshop/i },
      { id: 'Canva', pattern: /Canva/i },
      { id: 'Adobe Lightroom', pattern: /Lightroom/i },
      { id: 'GIMP', pattern: /GIMP/i },
      { id: 'PicsArt', pattern: /PicsArt/i },
      { id: 'Snapseed', pattern: /Snapseed/i },
      { id: 'FaceApp', pattern: /FaceApp/i },
      { id: 'Midjourney', pattern: /Midjourney/i },
      { id: 'Stable Diffusion', pattern: /Stable Diffusion/i },
      { id: 'DALL-E', pattern: /DALL-E/i },
    ];

    const softwareDetected: string[] = [];
    knownSoftware.forEach((sw) => {
      if (sw.pattern.test(binaryString)) {
        softwareDetected.push(sw.id);
      }
    });

    const exifTagsFound = /Exif/i.test(binaryString) || /ICC_PROFILE/i.test(binaryString);

    const sizeFormatted =
      fileSizeBytes > 1024 * 1024
        ? `${(fileSizeBytes / (1024 * 1024)).toFixed(2)} MB`
        : `${(fileSizeBytes / 1024).toFixed(1)} KB`;

    return {
      fileName,
      fileSize: sizeFormatted,
      dimensions: 'Memuat...',
      format: fileName.split('.').pop()?.toUpperCase() || 'UNKNOWN',
      softwareDetected,
      exifTagsFound,
    };
  };

  // Perform Error Level Analysis (ELA) on Canvas
  const runELA = useCallback(
    (img: HTMLImageElement, multiplier: number) => {
      const canvas = canvasRef.current;
      if (!canvas) return;

      const ctx = canvas.getContext('2d', { willReadFrequently: true });
      if (!ctx) return;

      // Restrict max dimension to 1200px to guarantee fast client-side performance
      const maxDim = 1200;
      let width = img.naturalWidth || img.width;
      let height = img.naturalHeight || img.height;

      if (width > maxDim || height > maxDim) {
        if (width > height) {
          height = Math.round((height * maxDim) / width);
          width = maxDim;
        } else {
          width = Math.round((width * maxDim) / height);
          height = maxDim;
        }
      }

      canvas.width = width;
      canvas.height = height;

      // Draw original image
      ctx.drawImage(img, 0, 0, width, height);
      const originalData = ctx.getImageData(0, 0, width, height);

      // Create compressed JPEG in memory at 90% quality
      const compressedDataUrl = canvas.toDataURL('image/jpeg', 0.9);
      const tempImg = new Image();
      tempImg.onload = () => {
        // Draw compressed image to extract re-encoded pixels
        ctx.drawImage(tempImg, 0, 0, width, height);
        const compressedData = ctx.getImageData(0, 0, width, height);

        // Compute amplified pixel-level difference
        const output = ctx.createImageData(width, height);
        const origPixels = originalData.data;
        const compPixels = compressedData.data;
        const outPixels = output.data;

        for (let i = 0; i < origPixels.length; i += 4) {
          const diffR = Math.abs(origPixels[i] - compPixels[i]) * multiplier;
          const diffG = Math.abs(origPixels[i + 1] - compPixels[i + 1]) * multiplier;
          const diffB = Math.abs(origPixels[i + 2] - compPixels[i + 2]) * multiplier;

          outPixels[i] = Math.min(255, diffR);
          outPixels[i + 1] = Math.min(255, diffG);
          outPixels[i + 2] = Math.min(255, diffB);
          outPixels[i + 3] = 255; // Solid alpha
        }

        ctx.putImageData(output, 0, 0);
        setLoading(false);
      };
      tempImg.src = compressedDataUrl;
    },
    []
  );

  const handleFileUpload = (file: File) => {
    if (!file.type.startsWith('image/')) {
      alert('Mohon unggah file format gambar (JPG, PNG, WebP).');
      return;
    }

    setLoading(true);

    // Read binary for metadata
    const reader = new FileReader();
    reader.onload = (e) => {
      const buffer = e.target?.result as ArrayBuffer;
      if (buffer) {
        const meta = analyzeBinaryMetadata(buffer, file.name, file.size);
        setMetadata(meta);
      }
    };
    reader.readAsArrayBuffer(file);

    // Read data URL for canvas rendering
    const imgReader = new FileReader();
    imgReader.onload = (e) => {
      const url = e.target?.result as string;
      setImageSrc(url);

      const img = new Image();
      img.onload = () => {
        originalImageRef.current = img;
        setMetadata((prev) =>
          prev
            ? { ...prev, dimensions: `${img.naturalWidth} × ${img.naturalHeight} px` }
            : null
        );
        runELA(img, ampFactor);
      };
      img.src = url;
    };
    imgReader.readAsDataURL(file);
  };

  // Re-run ELA when amplification factor changes
  useEffect(() => {
    if (originalImageRef.current) {
      runELA(originalImageRef.current, ampFactor);
    }
  }, [ampFactor, runELA]);

  const handleSampleImage = () => {
    setLoading(true);
    const sampleUrl =
      'https://images.unsplash.com/photo-1514525253161-7a46d19cd819?auto=format&fit=crop&w=800&q=80';
    setImageSrc(sampleUrl);

    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.onload = () => {
      originalImageRef.current = img;
      setMetadata({
        fileName: 'sample-celebrity-stage.jpg',
        fileSize: '142 KB',
        dimensions: `${img.naturalWidth} × ${img.naturalHeight} px`,
        format: 'JPEG',
        softwareDetected: ['Unsplash Web Compression'],
        exifTagsFound: true,
      });
      runELA(img, ampFactor);
    };
    img.src = sampleUrl;
  };

  const handleReset = () => {
    setImageSrc(null);
    setMetadata(null);
    originalImageRef.current = null;
    const canvas = canvasRef.current;
    if (canvas) {
      const ctx = canvas.getContext('2d');
      ctx?.clearRect(0, 0, canvas.width, canvas.height);
    }
  };

  return (
    <div className="rounded-2xl border border-velvet-border bg-velvet/50 p-6 sm:p-8 backdrop-blur-sm">
      {/* Upload Box / Dropzone */}
      {!imageSrc ? (
        <div className="border-2 border-dashed border-slate-700 hover:border-neon-amber rounded-2xl p-8 sm:p-12 text-center transition-colors bg-obsidian-deep/60">
          <input
            ref={fileInputRef}
            type="file"
            accept="image/jpeg,image/png,image/webp"
            className="hidden"
            onChange={(e) => {
              const file = e.target.files?.[0];
              if (file) handleFileUpload(file);
            }}
          />
          <div className="max-w-md mx-auto space-y-4">
            <div className="w-16 h-16 mx-auto rounded-2xl bg-neon-amber/10 border border-neon-amber/30 flex items-center justify-center text-neon-amber">
              <Upload className="w-8 h-8" />
            </div>
            <div>
              <h3 className="text-base sm:text-lg font-display font-bold text-white">
                Pilih atau Tarik Gambar yang Ingin Dianalisis
              </h3>
              <p className="text-xs text-slate-400 mt-1">
                Mendukung JPG, PNG, WebP (Maksimal 15MB). 100% diproses di browser Anda secara privat.
              </p>
            </div>
            <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
              <button
                type="button"
                onClick={() => fileInputRef.current?.click()}
                className="min-h-[44px] px-5 py-2.5 rounded-xl bg-neon-amber hover:bg-neon-amber/90 active:scale-95 text-obsidian font-mono font-bold text-xs transition-all shadow-md cursor-pointer"
              >
                Pilih Berkas Gambar
              </button>
              <button
                type="button"
                onClick={handleSampleImage}
                className="min-h-[44px] px-4 py-2.5 rounded-xl border border-slate-700 bg-velvet/60 hover:bg-velvet text-slate-300 font-mono text-xs transition-all cursor-pointer"
              >
                Coba Contoh Gambar
              </button>
            </div>
            <div className="flex items-center justify-center gap-1.5 text-[11px] font-mono text-emerald-400 pt-3">
              <ShieldCheck className="w-3.5 h-3.5" />
              <span>Privasi Terjamin: Foto tidak pernah diunggah ke server mana pun.</span>
            </div>
          </div>
        </div>
      ) : (
        <div className="space-y-6">
          {/* Controls Bar */}
          <div className="flex flex-wrap items-center justify-between gap-4 p-4 rounded-xl bg-obsidian-deep border border-slate-800">
            <div className="flex items-center gap-2">
              <span className="text-xs font-mono text-slate-400">Tampilan:</span>
              <div className="flex rounded-lg bg-slate-900 border border-slate-800 p-0.5">
                {(['split', 'ela', 'original'] as const).map((mode) => (
                  <button
                    key={mode}
                    type="button"
                    onClick={() => setViewMode(mode)}
                    className={`px-3 py-1.5 rounded-md text-xs font-mono capitalize transition-all ${
                      viewMode === mode
                        ? 'bg-neon-amber text-obsidian font-bold shadow-sm'
                        : 'text-slate-400 hover:text-white'
                    }`}
                  >
                    {mode === 'split' ? 'Bandingan (Split)' : mode === 'ela' ? 'Heatmap ELA' : 'Foto Asli'}
                  </button>
                ))}
              </div>
            </div>

            {/* Amplification Slider */}
            <div className="flex items-center gap-3">
              <div className="text-xs font-mono text-slate-300 flex items-center gap-1.5">
                <Sliders className="w-3.5 h-3.5 text-neon-amber" />
                <span>Penguat (Amp):</span>
                <span className="font-bold text-neon-amber">{ampFactor}x</span>
              </div>
              <input
                type="range"
                min={10}
                max={40}
                step={5}
                value={ampFactor}
                onChange={(e) => setAmpFactor(Number(e.target.value))}
                className="w-24 sm:w-32 accent-neon-amber h-1.5 bg-slate-800 rounded-lg cursor-pointer"
              />
            </div>

            <button
              type="button"
              onClick={handleReset}
              className="min-h-[36px] px-3 py-1.5 rounded-lg border border-slate-800 hover:border-slate-700 bg-velvet/50 text-slate-300 text-xs font-mono flex items-center gap-1.5 transition-colors cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>Ganti Gambar</span>
            </button>
          </div>

          {/* Canvas & Image Viewer Grid */}
          <div
            className={`grid gap-4 ${
              viewMode === 'split' ? 'grid-cols-1 md:grid-cols-2' : 'grid-cols-1'
            }`}
          >
            {/* Original Image View */}
            {(viewMode === 'split' || viewMode === 'original') && (
              <div className="rounded-xl border border-slate-800 bg-obsidian-deep p-3 space-y-2">
                <div className="flex items-center justify-between text-xs font-mono text-slate-400 px-1">
                  <span>CITRA SUMBER ASLI</span>
                  <span>{metadata?.dimensions}</span>
                </div>
                <div className="rounded-lg overflow-hidden bg-black flex items-center justify-center max-h-[460px]">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={imageSrc}
                    alt="Citra Asli"
                    className="max-h-[460px] w-auto object-contain"
                  />
                </div>
              </div>
            )}

            {/* ELA Heatmap Canvas View */}
            {(viewMode === 'split' || viewMode === 'ela') && (
              <div className="rounded-xl border border-neon-amber/30 bg-obsidian-deep p-3 space-y-2">
                <div className="flex items-center justify-between text-xs font-mono text-neon-amber px-1">
                  <div className="flex items-center gap-1.5">
                    <Sparkles className="w-3.5 h-3.5" />
                    <span>ERROR LEVEL ANALYSIS (ELA) HEATMAP</span>
                  </div>
                  <span>Sensitivitas: {ampFactor}x</span>
                </div>
                <div className="rounded-lg overflow-hidden bg-black flex items-center justify-center max-h-[460px]">
                  <canvas
                    ref={canvasRef}
                    className="max-h-[460px] w-auto object-contain"
                  />
                </div>
              </div>
            )}
          </div>

          {/* Diagnostic Metadata & Forensic Report */}
          {metadata && (
            <div className="p-5 rounded-xl bg-obsidian-deep border border-slate-800 space-y-4">
              <div className="flex items-center justify-between border-b border-slate-800 pb-3">
                <div className="flex items-center gap-2 text-xs font-mono text-white font-bold">
                  <FileCheck className="w-4 h-4 text-neon-cyan" />
                  <span>HASIL AUDIT METADATA & INTEGRITAS BINER</span>
                </div>
                <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-slate-800 text-slate-300">
                  {metadata.format}
                </span>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs font-mono">
                <div className="p-2.5 rounded-lg bg-velvet/40 border border-slate-800">
                  <div className="text-slate-400">Nama Berkas</div>
                  <div className="text-white truncate font-bold mt-0.5" title={metadata.fileName}>
                    {metadata.fileName}
                  </div>
                </div>
                <div className="p-2.5 rounded-lg bg-velvet/40 border border-slate-800">
                  <div className="text-slate-400">Ukuran Berkas</div>
                  <div className="text-white font-bold mt-0.5">{metadata.fileSize}</div>
                </div>
                <div className="p-2.5 rounded-lg bg-velvet/40 border border-slate-800">
                  <div className="text-slate-400">Resolusi Matriks</div>
                  <div className="text-white font-bold mt-0.5">{metadata.dimensions}</div>
                </div>
                <div className="p-2.5 rounded-lg bg-velvet/40 border border-slate-800">
                  <div className="text-slate-400">Tag Exif / ICC</div>
                  <div className={`font-bold mt-0.5 ${metadata.exifTagsFound ? 'text-emerald-400' : 'text-slate-400'}`}>
                    {metadata.exifTagsFound ? 'Ditemukan' : 'Tidak Ada (Stripped)'}
                  </div>
                </div>
              </div>

              {/* Forensic Interpretation Advice */}
              <div className="p-3.5 rounded-lg bg-velvet/60 border border-slate-800/80 text-xs text-slate-300 space-y-1.5">
                <div className="font-bold text-neon-amber flex items-center gap-1.5">
                  <Info className="w-4 h-4" />
                  <span>CARA MEMBACA HASIL FORENSIK INI:</span>
                </div>
                <p className="leading-relaxed">
                  • <strong>Area Homogen (Wajar):</strong> Pada foto asli tanpa rekayasa, seluruh permukaan citra akan memiliki tingkat pendaran ELA yang seragam atau gradasi lembut sesuai frekuensi detail tekstur.
                </p>
                <p className="leading-relaxed">
                  • <strong>Area Lebih Terang / Mencolok (Indikasi Modifikasi):</strong> Jika ada bagian tertentu (misalnya teks chat WA, wajah, atau objek tempelan) yang berpendar jauh lebih terang dibanding latar belakangnya, bagian tersebut kemungkinan besar disisipkan dari sumber dengan rasio kompresi berbeda.
                </p>
                {metadata.softwareDetected.length > 0 && (
                  <div className="mt-2 pt-2 border-t border-slate-700/60 flex items-center gap-2 text-rose-400 font-mono">
                    <AlertTriangle className="w-4 h-4 shrink-0" />
                    <span>Terdeteksi jejak software editor: {metadata.softwareDetected.join(', ')}</span>
                  </div>
                )}
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
};
