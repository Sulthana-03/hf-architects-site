import Image, { type ImageProps } from "next/image";
import imageSizes from "@/data/image-sizes.json";

const sizesMap = imageSizes as unknown as Record<string, [number, number]>;

type Props = Omit<ImageProps, "width" | "height" | "src"> & { src: string };

/**
 * next/image wrapper that looks up the intrinsic size of everything in
 * /public/images (see scripts/image-sizes.mjs). SVGs and unknown files fall
 * back to a plain <img>.
 */
export default function Img({ src, alt, sizes = "100vw", priority, className, style }: Props) {
  const dims = sizesMap[src];

  if (!dims) {
    // eslint-disable-next-line @next/next/no-img-element
    return <img src={src} alt={alt} className={className} style={style} />;
  }

  return (
    <Image
      src={src}
      alt={alt}
      width={dims[0]}
      height={dims[1]}
      sizes={sizes}
      priority={priority}
      className={className}
      style={style}
    />
  );
}
