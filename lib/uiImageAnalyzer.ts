export type ExtractedImageStyle = {
  thumbnailDataUrl: string;
  width: number;
  height: number;
  detectedMode: "light" | "dark";
  primaryColor: string;
  secondaryColor: string;
  aspectNote: string;
};

function toHex(r: number, g: number, b: number): string {
  return (
    "#" +
    [r, g, b]
      .map((n) => Math.max(0, Math.min(255, Math.round(n))).toString(16).padStart(2, "0"))
      .join("")
  );
}

/**
 * Extracts dominant palette colors, light/dark mode, and a compact JPEG thumbnail
 * from a user-uploaded reference screenshot purely in the browser.
 */
export function analyzeReferenceImage(file: File): Promise<ExtractedImageStyle> {
  return new Promise((resolve, reject) => {
    const img = new window.Image();
    const objUrl = URL.createObjectURL(file);

    img.onload = () => {
      try {
        const sampleSize = 48;
        const canvas = document.createElement("canvas");
        canvas.width = sampleSize;
        canvas.height = sampleSize;
        const ctx = canvas.getContext("2d");
        if (!ctx) throw new Error("Canvas unavailable");

        ctx.drawImage(img, 0, 0, sampleSize, sampleSize);
        const { data } = ctx.getImageData(0, 0, sampleSize, sampleSize);

        let bgLumSum = 0;
        let bgCount = 0;
        const vibrantBuckets = new Map<string, { count: number; r: number; g: number; b: number; sat: number }>();

        for (let i = 0; i < data.length; i += 4) {
          const r = data[i];
          const g = data[i + 1];
          const b = data[i + 2];
          const lum = (0.299 * r + 0.587 * g + 0.114 * b) / 255;

          const pxIdx = i / 4;
          const x = pxIdx % sampleSize;
          const y = Math.floor(pxIdx / sampleSize);
          if (x < 4 || x > sampleSize - 5 || y < 4 || y > sampleSize - 5) {
            bgLumSum += lum;
            bgCount++;
          }

          const max = Math.max(r, g, b);
          const min = Math.min(r, g, b);
          const sat = max === 0 ? 0 : (max - min) / max;
          if (sat > 0.25 && max > 45) {
            const bucketKey = `${Math.round(r / 32)}-${Math.round(g / 32)}-${Math.round(b / 32)}`;
            const existing = vibrantBuckets.get(bucketKey);
            if (existing) {
              existing.count++;
            } else {
              vibrantBuckets.set(bucketKey, { count: 1, r, g, b, sat });
            }
          }
        }

        const avgBgLum = bgCount > 0 ? bgLumSum / bgCount : 0.2;
        const detectedMode: "light" | "dark" = avgBgLum > 0.52 ? "light" : "dark";

        const sortedColors = [...vibrantBuckets.values()].sort(
          (a, b) => b.count * (1 + b.sat) - a.count * (1 + a.sat),
        );

        const primaryColor = sortedColors[0]
          ? toHex(sortedColors[0].r, sortedColors[0].g, sortedColors[0].b)
          : "#555BFF";
        const secondaryColor = sortedColors[1]
          ? toHex(sortedColors[1].r, sortedColors[1].g, sortedColors[1].b)
          : "#65D9E8";

        // Create compact thumbnail (max 512px) for preview & optional Gemini Vision analysis
        const maxDim = 512;
        const scale = Math.min(1, maxDim / Math.max(img.width, img.height));
        const thumbCanvas = document.createElement("canvas");
        thumbCanvas.width = Math.max(1, Math.round(img.width * scale));
        thumbCanvas.height = Math.max(1, Math.round(img.height * scale));
        const tCtx = thumbCanvas.getContext("2d");
        tCtx?.drawImage(img, 0, 0, thumbCanvas.width, thumbCanvas.height);
        const thumbnailDataUrl = thumbCanvas.toDataURL("image/jpeg", 0.72);

        const aspectNote =
          img.height > img.width * 1.3
            ? "Mobile portrait layout"
            : img.width > img.height * 1.3
              ? "Desktop widescreen layout"
              : "Balanced web/tablet layout";

        resolve({
          thumbnailDataUrl,
          width: img.width,
          height: img.height,
          detectedMode,
          primaryColor,
          secondaryColor,
          aspectNote,
        });
      } catch (err) {
        reject(err);
      } finally {
        URL.revokeObjectURL(objUrl);
      }
    };

    img.onerror = () => {
      URL.revokeObjectURL(objUrl);
      reject(new Error("Could not read uploaded image."));
    };

    img.src = objUrl;
  });
}
