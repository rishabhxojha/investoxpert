import type { ImgHTMLAttributes } from "react";

type ImageProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src"> & {
  src?: string;
  fill?: boolean;
  preload?: boolean;
  unoptimized?: boolean;
};


export default function Image({ src, fill, preload, unoptimized, sizes, className, style, alt = "", ...props }: ImageProps) {
  void unoptimized;
  void sizes;
  if (!src || src === "/images/" || src.endsWith("/")) return null;

  const fillStyle = fill
    ? { position: "absolute" as const, inset: 0, width: "100%", height: "100%", ...style }
    : style;

  return (
   
    <img
      src={src}
      alt={alt}
      loading={preload ? "eager" : "lazy"}
      decoding="async"
      className={className}
      style={fillStyle}
      {...props}
    />
  );
}
