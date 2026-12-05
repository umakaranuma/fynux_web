/**
 * Reads the world map SVG at build time so it can be drawn inline in the page.
 * Inline means no separate image request and colours that follow the theme.
 */
import fs from "node:fs";
import path from "node:path";

export interface MapShape {
  d: string;
  transform?: string;
  /** The source file paints its detail overlays white; everything else is land. */
  isOverlay: boolean;
}

export function getWorldMap(): MapShape[] {
  const svg = fs.readFileSync(path.join(process.cwd(), "public", "world_map_simple.svg"), "utf8");

  const shapes = Array.from(svg.matchAll(/<path\b([^>]*)>/g), ([, attributes]) => {
    // The leading space stops "d" from also matching the end of "id"
    const read = (name: string) => attributes.match(new RegExp(String.raw`\s${name}="([^"]*)"`))?.[1];
    return {
      d: read("d") ?? "",
      transform: read("transform"),
      isOverlay: read("style")?.includes("fill:#ffffff") ?? false,
    };
  }).filter((shape) => shape.d);

  if (shapes.length === 0) {
    throw new Error("public/world_map_simple.svg contains no <path> elements.");
  }
  return shapes;
}
