import { clsx, type ClassValue } from "clsx"
import { twMerge } from "tailwind-merge"

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

/**
 * Check if a Google Drive URL points to a folder (folders do not have file thumbnails)
 */
export function isGoogleDriveFolderUrl(driveUrl: string | null | undefined): boolean {
  if (!driveUrl) return false;
  return /\/folders\/[^/?#]+/i.test(driveUrl) && !/\/file\/(?:u\/\d+\/)?d\//i.test(driveUrl);
}

/**
 * Extract Google Drive file ID from various Google Drive URL formats
 */
export function extractGoogleDriveFileId(driveUrl: string | null): string | null {
  if (!driveUrl) return null;
  const trimmed = driveUrl.trim();
  if (!trimmed) return null;

  // Format: https://drive.google.com/file/d/{FILE_ID}/view or /file/u/0/d/{FILE_ID}/view
  const fileMatch = trimmed.match(/\/file\/(?:u\/\d+\/)?d\/([a-zA-Z0-9_-]+)/);
  if (fileMatch) return fileMatch[1] ?? null;

  // Google Workspace URLs: /document/d/{ID}, /document/u/0/d/{ID}, /presentation/d/{ID}, /spreadsheets/d/{ID}, /forms/d/{ID}
  const workspaceMatch = trimmed.match(
    /\/(?:document|presentation|spreadsheets|forms)\/(?:u\/\d+\/)?d\/([a-zA-Z0-9_-]+)/
  );
  if (workspaceMatch) return workspaceMatch[1] ?? null;

  // Direct googleusercontent URL: https://lh3.googleusercontent.com/d/{FILE_ID}=w800
  const lh3Match = trimmed.match(/googleusercontent\.com\/d\/([a-zA-Z0-9_-]+)/);
  if (lh3Match) return lh3Match[1] ?? null;

  // Format: https://drive.google.com/open?id={FILE_ID} or /uc?id={FILE_ID} or /thumbnail?id={FILE_ID}
  const openMatch = trimmed.match(/[?&]id=([a-zA-Z0-9_-]+)/);
  if (openMatch) return openMatch[1] ?? null;

  // Folder URL (last resort): /folders/{ID}
  const folderMatch = trimmed.match(/\/folders\/([a-zA-Z0-9_-]+)/);
  if (folderMatch) return folderMatch[1] ?? null;

  return null;
}

/**
 * Get primary Google Drive thumbnail URL
 */
export function getGoogleDriveThumbnail(driveUrl: string | null, size: number = 400): string {
  const fileId = extractGoogleDriveFileId(driveUrl);
  if (!fileId) return "/placeholder.svg";
  return `https://drive.google.com/thumbnail?id=${fileId}&sz=w${size}`;
}

/**
 * Get fallback thumbnail URL via lh3.googleusercontent.com
 * More reliable for DOCX, PPTX, XLSX and other non-PDF formats
 */
export function getGoogleDriveThumbnailFallback(driveUrl: string | null, size: number = 400): string | null {
  const fileId = extractGoogleDriveFileId(driveUrl);
  if (!fileId) return null;
  return `https://lh3.googleusercontent.com/d/${fileId}=w${size}`;
}

/**
 * Get all possible Google Drive thumbnail URLs in priority order.
 * Office formats (DOCX, PPTX, XLSX) often need multiple fallbacks because
 * Google generates previews lazily and serves them from different hosts.
 */
export function getGoogleDriveThumbnailSources(driveUrl: string | null, size: number = 400): string[] {
  if (!driveUrl || isGoogleDriveFolderUrl(driveUrl)) return [];
  const fileId = extractGoogleDriveFileId(driveUrl);
  if (!fileId) return [];

  const sources: string[] = [
    // lh3.googleusercontent.com is fastest (no 302 redirect) and most reliable for PDF/Office/Images/Videos
    `https://lh3.googleusercontent.com/d/${fileId}=w${size}`,
    `https://drive.google.com/thumbnail?id=${fileId}&sz=w${size}`,
    `https://lh3.googleusercontent.com/d/${fileId}=s${size}`,
    `https://drive.google.com/thumbnail?id=${fileId}&sz=w${size}-h${Math.round(size * 0.75)}`,
    `https://lh3.googleusercontent.com/d/${fileId}=w${size}-h${Math.round(size * 0.75)}`,
  ];

  // Google Slides native PNG export fallback
  if (driveUrl.includes("/presentation/")) {
    sources.push(`https://docs.google.com/presentation/d/${fileId}/export/png?pageid=p1`);
  }

  return sources;
}
