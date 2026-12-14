import Image from "next/image";

interface LogoProps {
  /** Extra class to size the image, e.g. "hero-logo". */
  className?: string;
  /** Alt text for the logo. */
  alt: string;
  /** Optional intrinsic dimensions for CLS prevention. */
  width?: number;
  height?: number;
  /** Alternate approved logo asset. */
  src?: string;
  /** Responsive display width hint for Next.js image selection. */
  sizes?: string;
  /** Preload only when this instance is visible above the fold. */
  priority?: boolean;
}

export default function Logo({
  className,
  alt,
  width,
  height,
  src = "/ai-at-uk-incubator-logo.png",
  sizes,
  priority = false,
}: LogoProps) {
  return (
    <Image
      src={src}
      alt={alt}
      className={`logo-img${className ? " " + className : ""}`}
      width={width ?? 1600}
      height={height ?? 654}
      sizes={sizes}
      priority={priority}
    />
  );
}
