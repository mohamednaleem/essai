import Image, { type ImageProps } from "next/image";

type ResponsiveImageProps = ImageProps & {
  responsiveSrcSet?: string;
};

export default function ResponsiveImage({
  responsiveSrcSet,
  ...props
}: ResponsiveImageProps) {
  if (!responsiveSrcSet) return <Image {...props} />;

  return (
    <picture className="responsive-image">
      <source srcSet={responsiveSrcSet} sizes={props.sizes} type="image/webp" />
      <Image {...props} />
    </picture>
  );
}
