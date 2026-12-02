import { readFileSync } from "node:fs";
import path from "node:path";

const FALLBACK = {
  width: 1200,
  height: 800
};

/**
 * Natural size of an image under `public/`, read from its header so `next/image` reserves the right space.
 * Handles PNG and GIF; anything else gets the fallback ratio.
 */
export const publicImageSize = (src: string): { width: number; height: number; } => {
  try {
    const file = readFileSync(path.join(process.cwd(), "public", src));
    if (file.toString("ascii", 1, 4) === "PNG") {
      return {
        width: file.readUInt32BE(16),
        height: file.readUInt32BE(20)
      };
    }
    if (file.toString("ascii", 0, 3) === "GIF") {
      return {
        width: file.readUInt16LE(6),
        height: file.readUInt16LE(8)
      };
    }
  } catch {
    // Missing or unreadable file: render with the fallback ratio.
  }
  return FALLBACK;
};
