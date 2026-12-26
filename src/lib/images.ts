import type { ProjectImage } from "@/types/project";

/** What a content image needs, for the loaders' error messages. */
export const IMAGE_RULE = `needs a "/"-rooted src, alt text, width and height.`;

export function isValidImage(image: ProjectImage): boolean {
  return (
    image.src.startsWith("/") &&
    image.alt.trim() !== "" &&
    image.width > 0 &&
    image.height > 0
  );
}
