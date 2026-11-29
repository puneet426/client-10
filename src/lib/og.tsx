import { readFile } from "node:fs/promises";
import { join } from "node:path";

const root = process.cwd();

export async function ogFonts() {
  const f = (n: string) => readFile(join(root, "src/assets/fonts", `${n}.ttf`));
  const [b, bi, h5, h6, r] = await Promise.all([
    f("bodoni-500"),
    f("bodoni-500i"),
    f("hanken-500"),
    f("hanken-600"),
    f("rupee"),
  ]);
  return [
    { name: "Bodoni", data: b, weight: 500 as const, style: "normal" as const },
    { name: "Bodoni", data: bi, weight: 500 as const, style: "italic" as const },
    { name: "Hanken", data: h5, weight: 500 as const, style: "normal" as const },
    { name: "Hanken", data: h6, weight: 600 as const, style: "normal" as const },
    // the brand fonts have no ₹ glyph, so this one-character subset of Noto Serif fills in
    { name: "Rupee", data: r, weight: 500 as const, style: "normal" as const },
  ];
}

/** reads an image from /public and returns a data URI that ImageResponse can draw */
export async function publicImage(path: string) {
  const buf = await readFile(join(root, "public", path));
  const type = path.endsWith(".png") ? "image/png" : "image/jpeg";
  return `data:${type};base64,${buf.toString("base64")}`;
}

export const C = {
  paper: "#f4efe6",
  ink: "#17130e",
  maroon: "#6b1b24",
  maroonDeep: "#45101a",
  brass: "#d9b97f",
  muted: "#6e655a",
};

export function HouseMark({ size = 44, color = C.paper }: { size?: number; color?: string }) {
  return (
    <svg width={size} height={(size * 40) / 48} viewBox="0 0 48 40" fill="none">
      <path d="M4 19 24 4l20 15M10 15v21h28V15M33 8V4h4v7" stroke={color} strokeWidth="2.6" />
      <path d="M19 36V25h10v11M15 21h4v3h-4zM29 21h4v3h-4z" stroke={color} strokeWidth="2.2" />
    </svg>
  );
}
