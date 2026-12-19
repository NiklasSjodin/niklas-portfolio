import { ZoomableImage } from "@/components/ZoomableImage";
import type { ProjectImage } from "@/types/project";

type ProjectFigureProps = {
  image: ProjectImage;
  /** Set on the first screenshot so it loads before the rest of the page. */
  priority?: boolean;
  className?: string;
};

/**
 * A project screenshot with an optional caption. Tall screenshots are cropped
 * from the top at 36rem so they don't fill several screens; click to view the
 * whole image full size.
 */
export function ProjectFigure({ image, priority = false, className = "" }: ProjectFigureProps) {
  return (
    <figure className={`m-0 ${className}`.trim()}>
      <ZoomableImage
        image={image}
        priority={priority}
        sizes="(min-width: 1152px) 68rem, 100vw"
        className="h-auto max-h-[36rem] w-full border-2 border-ink object-cover object-top"
      />
      {image.caption ? (
        <figcaption className="mt-3 max-w-[60ch] text-base leading-relaxed opacity-75">
          {image.caption}
        </figcaption>
      ) : null}
    </figure>
  );
}
