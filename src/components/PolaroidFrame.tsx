import React, { useState } from 'react';
import { Maximize2, X } from 'lucide-react';
import { StudioDiagram } from './StudioDiagrams';

interface PolaroidFrameProps {
  title: string;
  caption: string;
  photoSrc?: string;
  photoAlt?: string;
  diagramKind?: string;
  badgeText?: string;
  tapeTone?: 'pink' | 'lavender';
  tiltClass?: string;
}

export function PolaroidFrame({
  title,
  caption,
  photoSrc,
  photoAlt,
  diagramKind,
  badgeText,
  tapeTone = 'pink',
  tiltClass = '',
}: PolaroidFrameProps) {
  const [enlarged, setEnlarged] = useState(false);
  const [imgError, setImgError] = useState(false);

  const showPhoto = Boolean(photoSrc && !imgError);

  return (
    <>
      <div
        className={`group relative rounded-sm bg-[#FFFDF8] p-2.5 pb-4 shadow-[0_10px_22px_-10px_rgba(85,45,65,0.28)] border border-[#EED9E3] transition-transform duration-200 hover:-translate-y-0.5 ${tiltClass}`}
      >
        {/* Washi tape top */}
        <div
          aria-hidden="true"
          className={`pointer-events-none absolute -top-2.5 left-1/2 -translate-x-1/2 h-5 w-20 -rotate-2 ${
            tapeTone === 'lavender' ? 'washi-tape-lavender' : 'washi-tape'
          }`}
        />

        {/* Visual Frame (aspect-preserved, tap to enlarge uncropped) */}
        <button
          type="button"
          onClick={() => setEnlarged(true)}
          className="relative block w-full overflow-hidden rounded-[2px] bg-[#FAF4F7] border border-[#F0DCE5] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D85B91]"
          title={`Enlarge ${title}`}
        >
          <div className="aspect-[4/3] w-full flex items-center justify-center overflow-hidden bg-[#F7EEF2]">
            {showPhoto ? (
              <img
                src={photoSrc}
                alt={photoAlt || title}
                referrerPolicy="no-referrer"
                onError={() => setImgError(true)}
                className="h-full w-full object-contain bg-[#FAF4F7]"
              />
            ) : (
              <div className="h-full w-full">
                <StudioDiagram kind={diagramKind || 'frame-mcu'} title={title} />
              </div>
            )}
          </div>
          <span className="absolute right-2 bottom-2 inline-flex items-center gap-1 rounded bg-[#FFFDF5]/92 px-2 py-1 text-[11px] font-medium text-[#555158] shadow-sm opacity-90 group-hover:opacity-100">
            <Maximize2 className="h-3 w-3 text-[#D85B91]" />
            View
          </span>
        </button>

        {/* Handwritten Caption */}
        <div className="mt-2.5 px-1">
          <div className="flex items-baseline justify-between gap-2">
            <h4 className="font-hand text-[22px] leading-tight font-bold text-[#3D3640]">
              {title}
            </h4>
            {badgeText && (
              <span className="text-[11px] font-medium text-[#8C6E7C] shrink-0">
                {badgeText}
              </span>
            )}
          </div>
          <p className="mt-1 text-[13px] leading-snug text-[#555158]">
            {caption}
          </p>
        </div>
      </div>

      {/* Uncropped Enlarge Modal */}
      {enlarged && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#2C2329]/75 p-4 backdrop-blur-[2px]"
          role="dialog"
          aria-modal="true"
          aria-label={title}
          onClick={() => setEnlarged(false)}
        >
          <div
            className="relative max-h-[92vh] w-full max-w-3xl overflow-y-auto rounded-md bg-[#FFFDF8] p-4 sm:p-6 shadow-2xl border border-[#E8C8D7]"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4 border-b border-[#F1DCE6] pb-3">
              <div>
                <h3 className="font-hand text-3xl font-bold text-[#3D3640]">{title}</h3>
                {badgeText && (
                  <p className="text-xs text-[#7D6671] mt-0.5">{badgeText}</p>
                )}
              </div>
              <button
                type="button"
                onClick={() => setEnlarged(false)}
                className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-[#FCE4EC] text-[#6D2B4C] hover:bg-[#F8C8DC] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D85B91]"
                aria-label="Close enlarged view"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="mt-4 flex items-center justify-center rounded bg-[#F8F1F5] p-2 border border-[#F0DCE5]">
              {showPhoto ? (
                <img
                  src={photoSrc}
                  alt={photoAlt || title}
                  referrerPolicy="no-referrer"
                  className="max-h-[64vh] w-auto max-w-full object-contain rounded-[2px]"
                />
              ) : (
                <div className="w-full max-w-lg aspect-[4/3]">
                  <StudioDiagram kind={diagramKind || 'frame-mcu'} title={title} />
                </div>
              )}
            </div>

            <p className="mt-4 text-[15px] leading-relaxed text-[#48434B]">{caption}</p>
          </div>
        </div>
      )}
    </>
  );
}
