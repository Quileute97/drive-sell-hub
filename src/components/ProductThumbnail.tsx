import { useState, useCallback, useEffect, useMemo, useRef } from "react";
import {
  getGoogleDriveThumbnailSources,
  extractGoogleDriveFileId,
  isGoogleDriveFolderUrl,
} from "@/lib/utils";
import { useLanguage } from "@/contexts/LanguageContext";
import {
  FileText,
  FileSpreadsheet,
  Presentation,
  FileImage,
  FileVideo,
  FileAudio,
  FileArchive,
  FileCode,
  File,
  BookOpen,
  FolderOpen,
} from "lucide-react";

const OFFICE_PREVIEW_FORMATS = ["doc", "docx", "ppt", "pptx", "xls", "xlsx"];
// Formats that Google Drive genuinely cannot generate image thumbnails for
const UNPREVIEWABLE_DRIVE_FORMATS = ["zip", "rar", "7z", "tar", "gz", "mp3", "wav", "flac", "exe", "dmg", "apk"];

interface ProductThumbnailProps {
  googleDriveLink: string | null | undefined;
  thumbnailUrl?: string | null | undefined;
  fileFormat?: string | null | undefined;
  title: string;
  size?: number | undefined;
  className?: string | undefined;
  /** Set to "eager" for above-the-fold images (LCP optimization) */
  loading?: "lazy" | "eager" | undefined;
  /** Set to "high" for LCP images */
  fetchPriority?: "high" | "low" | "auto" | undefined;
  /** Disable nested iframes inside cards by default for performance and accessibility */
  allowIframePreview?: boolean | undefined;
  /** "book" renders 100% uncropped cover on a light gray stage with book shadow; "auto" adapts by orientation */
  fitMode?: "auto" | "book" | undefined;
}

const normalizePrimaryFormat = (format: string | null | undefined): string => {
  if (!format) return "";
  // Handle strings like ".pdf", "PDF, DOCX", "PDF / Word", "PDF (25MB)"
  const firstToken = format
    .toLowerCase()
    .trim()
    .replace(/^\.+/, "")
    .split(/[\s,/+|()-]+/)[0];
  return firstToken || "";
};

const getFileTypeConfig = (format: string | null | undefined) => {
  const normalizedFormat = normalizePrimaryFormat(format);

  const configs: Record<string, { icon: typeof File; color: string; bgColor: string; label: string }> = {
    pdf: { icon: FileText, color: "text-red-700", bgColor: "bg-muted", label: "PDF" },
    doc: { icon: FileText, color: "text-primary", bgColor: "bg-muted", label: "DOC" },
    docx: { icon: FileText, color: "text-primary", bgColor: "bg-muted", label: "DOCX" },

    xls: { icon: FileSpreadsheet, color: "text-emerald-700", bgColor: "bg-muted", label: "XLS" },
    xlsx: { icon: FileSpreadsheet, color: "text-emerald-700", bgColor: "bg-muted", label: "XLSX" },
    csv: { icon: FileSpreadsheet, color: "text-emerald-700", bgColor: "bg-muted", label: "CSV" },

    ppt: { icon: Presentation, color: "text-amber-700", bgColor: "bg-muted", label: "PPT" },
    pptx: { icon: Presentation, color: "text-amber-700", bgColor: "bg-muted", label: "PPTX" },

    jpg: { icon: FileImage, color: "text-primary", bgColor: "bg-muted", label: "JPG" },
    jpeg: { icon: FileImage, color: "text-primary", bgColor: "bg-muted", label: "JPEG" },
    png: { icon: FileImage, color: "text-primary", bgColor: "bg-muted", label: "PNG" },
    gif: { icon: FileImage, color: "text-primary", bgColor: "bg-muted", label: "GIF" },
    webp: { icon: FileImage, color: "text-primary", bgColor: "bg-muted", label: "WEBP" },
    svg: { icon: FileImage, color: "text-primary", bgColor: "bg-muted", label: "SVG" },
    psd: { icon: FileImage, color: "text-primary", bgColor: "bg-muted", label: "PSD" },
    ai: { icon: FileImage, color: "text-amber-700", bgColor: "bg-muted", label: "AI" },

    mp4: { icon: FileVideo, color: "text-primary", bgColor: "bg-muted", label: "MP4" },
    mov: { icon: FileVideo, color: "text-primary", bgColor: "bg-muted", label: "MOV" },
    avi: { icon: FileVideo, color: "text-primary", bgColor: "bg-muted", label: "AVI" },
    mkv: { icon: FileVideo, color: "text-primary", bgColor: "bg-muted", label: "MKV" },

    mp3: { icon: FileAudio, color: "text-amber-700", bgColor: "bg-muted", label: "MP3" },
    wav: { icon: FileAudio, color: "text-amber-700", bgColor: "bg-muted", label: "WAV" },
    flac: { icon: FileAudio, color: "text-amber-700", bgColor: "bg-muted", label: "FLAC" },

    zip: { icon: FileArchive, color: "text-amber-700", bgColor: "bg-muted", label: "ZIP" },
    rar: { icon: FileArchive, color: "text-amber-700", bgColor: "bg-muted", label: "RAR" },
    "7z": { icon: FileArchive, color: "text-amber-700", bgColor: "bg-muted", label: "7Z" },

    html: { icon: FileCode, color: "text-primary", bgColor: "bg-muted", label: "HTML" },
    css: { icon: FileCode, color: "text-primary", bgColor: "bg-muted", label: "CSS" },
    js: { icon: FileCode, color: "text-amber-700", bgColor: "bg-muted", label: "JS" },
    json: { icon: FileCode, color: "text-muted-foreground", bgColor: "bg-muted", label: "JSON" },

    epub: { icon: BookOpen, color: "text-emerald-700", bgColor: "bg-muted", label: "EPUB" },
    mobi: { icon: BookOpen, color: "text-emerald-700", bgColor: "bg-muted", label: "MOBI" },
  };

  return (
    configs[normalizedFormat] || {
      icon: File,
      color: "text-muted-foreground",
      bgColor: "bg-muted",
      label: normalizedFormat?.toUpperCase() || "FILE",
    }
  );
};

const canTryDriveThumbnail = (
  format: string | null | undefined,
  driveUrl: string | null | undefined
): boolean => {
  if (!driveUrl || isGoogleDriveFolderUrl(driveUrl)) return false;
  const primary = normalizePrimaryFormat(format);
  if (!primary) return true;
  return !UNPREVIEWABLE_DRIVE_FORMATS.includes(primary);
};

const isGoogleDriveWebUrl = (url: string): boolean => {
  if (!url) return false;
  if (url.includes("googleusercontent.com")) return false;
  if (url.includes("drive.google.com/thumbnail")) return false;
  if (url.includes("/export")) return false;
  return (
    url.includes("drive.google.com/") ||
    url.includes("docs.google.com/")
  );
};

export const ProductThumbnail = ({
  googleDriveLink,
  thumbnailUrl,
  fileFormat,
  title,
  size = 800,
  className = "",
  loading = "lazy",
  fetchPriority = "auto",
  allowIframePreview = false,
  fitMode = "auto",
}: ProductThumbnailProps) => {
  const { t } = useLanguage();
  const [currentSrcIndex, setCurrentSrcIndex] = useState(0);
  const [allFailed, setAllFailed] = useState(false);
  const [loaded, setLoaded] = useState(false);
  const [isPortrait, setIsPortrait] = useState(false);
  const imgRef = useRef<HTMLImageElement>(null);

  const isFolder = isGoogleDriveFolderUrl(googleDriveLink);
  const config = getFileTypeConfig(fileFormat);
  const IconComponent = isFolder ? FolderOpen : config.icon;

  const uniqueSources = useMemo(() => {
    const imageSources: string[] = [];
    if (thumbnailUrl && thumbnailUrl !== "/placeholder.svg" && !thumbnailUrl.includes("placeholder")) {
      if (isGoogleDriveWebUrl(thumbnailUrl)) {
        imageSources.push(...getGoogleDriveThumbnailSources(thumbnailUrl, size));
      } else {
        imageSources.push(thumbnailUrl);
      }
    }

    if (canTryDriveThumbnail(fileFormat, googleDriveLink) && googleDriveLink) {
      imageSources.push(...getGoogleDriveThumbnailSources(googleDriveLink, size));
    }

    return [...new Set(imageSources)];
  }, [thumbnailUrl, googleDriveLink, fileFormat, size]);

  useEffect(() => {
    setCurrentSrcIndex(0);
    setAllFailed(false);
    setLoaded(false);
    setIsPortrait(false);
  }, [thumbnailUrl, googleDriveLink, fileFormat, size]);

  useEffect(() => {
    const el = imgRef.current;
    if (el && el.complete) {
      if (el.naturalWidth > 0) {
        setIsPortrait(el.naturalHeight > el.naturalWidth * 1.12);
        setLoaded(true);
      } else if (uniqueSources.length > 0) {
        const nextIndex = currentSrcIndex + 1;
        if (nextIndex < uniqueSources.length) {
          setCurrentSrcIndex(nextIndex);
        } else {
          setAllFailed(true);
        }
      }
    }
  }, [currentSrcIndex, uniqueSources.length]);

  const handleError = useCallback(() => {
    setCurrentSrcIndex((prev) => {
      const nextIndex = prev + 1;
      if (nextIndex < uniqueSources.length) {
        return nextIndex;
      }
      setAllFailed(true);
      return prev;
    });
  }, [uniqueSources.length]);

  const fallbackLayer = (
    <div
      className={`flex h-full w-full flex-col items-center justify-center gap-1.5 ${config.bgColor} px-3 text-center`}
    >
      <span className="flex size-11 items-center justify-center rounded-xl bg-surface shadow-xs ring-1 ring-border">
        <IconComponent className={`h-5 w-5 ${isFolder ? "text-primary" : config.color}`} />
      </span>
      <span className="text-xs font-semibold text-foreground/85">
        {isFolder ? t("product.driveFolder") : t("product.documentType", { format: config.label })}
      </span>
      <span className="line-clamp-1 max-w-full text-[11px] text-muted-foreground">
        {t("product.viewInside")}
      </span>
    </div>
  );

  const activeSrc = uniqueSources[currentSrcIndex];

  if (uniqueSources.length === 0 || allFailed || !activeSrc) {
    if (allowIframePreview) {
      const normalizedFormat = normalizePrimaryFormat(fileFormat);
      const fileId = extractGoogleDriveFileId(googleDriveLink ?? null);
      const isWorkspace =
        googleDriveLink?.includes("/presentation/") ||
        googleDriveLink?.includes("/document/") ||
        googleDriveLink?.includes("/spreadsheets/");
      if (fileId && !isFolder && (OFFICE_PREVIEW_FORMATS.includes(normalizedFormat) || isWorkspace)) {
        let previewUrl = `https://drive.google.com/file/d/${fileId}/preview`;
        if (googleDriveLink?.includes("/presentation/")) {
          previewUrl = `https://docs.google.com/presentation/d/${fileId}/preview`;
        } else if (googleDriveLink?.includes("/document/")) {
          previewUrl = `https://docs.google.com/document/d/${fileId}/preview`;
        } else if (googleDriveLink?.includes("/spreadsheets/")) {
          previewUrl = `https://docs.google.com/spreadsheets/d/${fileId}/preview`;
        }
        return (
          <div className={`w-full h-full relative overflow-hidden ${config.bgColor} ${className}`}>
            <iframe
              src={previewUrl}
              title={`Xem trước ${title}`}
              className="absolute inset-0 w-full h-full pointer-events-none border-0"
              loading="lazy"
              scrolling="no"
              aria-hidden="true"
            />
            <div className="absolute inset-0 bg-transparent" />
            <span className="absolute bottom-2 right-2 rounded-full bg-surface px-2.5 py-0.5 text-xs font-semibold text-foreground ring-1 ring-border">
              {config.label}
            </span>
          </div>
        );
      }
    }

    return <div className={`h-full w-full ${className}`}>{fallbackLayer}</div>;
  }

  const useBookStage = fitMode === "book";

  return (
    <div
      className={`relative h-full w-full overflow-hidden ${
        useBookStage
          ? "flex items-center justify-center bg-[#f1f5f9] dark:bg-muted/60 p-2 sm:p-2.5"
          : isPortrait
            ? "bg-gradient-to-b from-muted/40 to-muted/80 p-1.5 sm:p-2"
            : "bg-muted"
      } ${className}`}
    >
      {!loaded && (
        <div
          aria-hidden="true"
          className="absolute inset-0 flex items-center justify-center bg-[#f1f5f9] dark:bg-muted animate-pulse"
        >
          <span className="flex size-10 items-center justify-center rounded-xl bg-surface/80 ring-1 ring-border/50">
            <IconComponent className={`h-5 w-5 opacity-45 ${config.color}`} />
          </span>
        </div>
      )}
      <img
        ref={imgRef}
        src={activeSrc}
        alt={`${title}${config.label && config.label !== "FILE" ? ` - ${config.label}` : ""}`}
        title={title}
        referrerPolicy="no-referrer"
        className={`relative transition-opacity duration-200 ${
          useBookStage
            ? "max-h-full max-w-full h-auto w-auto object-contain rounded-[6px] bg-white shadow-[0_6px_16px_rgba(15,23,42,0.14)] ring-1 ring-black/10"
            : isPortrait
              ? "h-full w-full object-contain rounded-md bg-white shadow-sm ring-1 ring-black/5"
              : "h-full w-full object-cover object-center"
        } ${loaded ? "opacity-100" : "opacity-0"}`}
        loading={loading}
        fetchPriority={fetchPriority}
        decoding="async"
        width={size}
        height={useBookStage ? Math.round(size * 1.33) : Math.round(size * 0.75)}
        onLoad={(e) => {
          if (e.currentTarget.naturalWidth === 0) {
            handleError();
          } else {
            setIsPortrait(
              e.currentTarget.naturalHeight > e.currentTarget.naturalWidth * 1.12
            );
            setLoaded(true);
          }
        }}
        onError={handleError}
      />
    </div>
  );
};
