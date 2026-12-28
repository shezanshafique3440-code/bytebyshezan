const path = (width: number) => `/images/shezan-shafique-${width}.webp`;

/** Three sizes of the same 4:5 photo. The browser picks one. */
export const authorPhoto = {
  src: path(560),
  srcSet: [280, 420, 560].map((width) => `${path(width)} ${width}w`).join(", "),
  width: 560,
  height: 700,
  alt: "Shezan Shafique outdoors, wearing a cream suit and a navy tie",
};
