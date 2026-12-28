import { authorPhoto } from "@/lib/author-photo";

const widths = { large: "280px", medium: "208px", small: "96px" };

/** The large size sits at the top of a page, so it loads straight away. */
export function AuthorPhoto({ size }: { size: keyof typeof widths }) {
  return (
    // next/image can't resize files in a static export, so the sizes are made by hand.
    // eslint-disable-next-line @next/next/no-img-element
    <img
      className="author-photo"
      src={authorPhoto.src}
      srcSet={authorPhoto.srcSet}
      sizes={widths[size]}
      width={authorPhoto.width}
      height={authorPhoto.height}
      alt={authorPhoto.alt}
      loading={size === "large" ? "eager" : "lazy"}
      decoding="async"
    />
  );
}
