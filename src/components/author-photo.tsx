import { authorPhoto } from "@/lib/author-photo";

/** Set `priority` where the photo is visible as soon as the page opens. */
export function AuthorPhoto({ priority = false }: { priority?: boolean }) {
  return (
    // next/image can't resize files in a static export, so the sizes are made by hand.
    // eslint-disable-next-line @next/next/no-img-element
    <img
      className="author-photo"
      src={authorPhoto.src}
      srcSet={authorPhoto.srcSet}
      sizes={priority ? "280px" : "208px"}
      width={authorPhoto.width}
      height={authorPhoto.height}
      alt={authorPhoto.alt}
      loading={priority ? "eager" : "lazy"}
      decoding="async"
    />
  );
}
