import { FC, useState, useEffect } from 'react';
import { Image } from 'antd';

type ImageProps = {
  src: string;
  alt: string;
  sizes?: string;
  imageUrlS?: string;
  imageUrlM?: string;
  imageUrlL?: string;
  className?: string;
  placeholder?: any;
  hasWrapper?: boolean;
};

const ResponsiveImage: FC<ImageProps> = ({
  src,
  alt,
  className,
  sizes = '100vw',
  imageUrlS,
  imageUrlM,
  imageUrlL,
  placeholder,
  hasWrapper,
}) => {
  const [imgSrcSet, setImgSrcSet] = useState('');
  useEffect(() => {
    if (!!(imageUrlS && imageUrlM && imageUrlL)) {
      setImgSrcSet(`${imageUrlS} 300w, ${imageUrlM} 600w, ${imageUrlL} 900w`);
      return;
    }
    setImgSrcSet(`${src} 300w, ${src} 600w, ${src} 900w`);
  }, [imageUrlS, imageUrlM, imageUrlL, src]);

  return hasWrapper ? (
    <img src={src} alt={alt} className={className} sizes={sizes} srcSet={imgSrcSet} />
  ) : (
    <Image
      src={src}
      alt={alt}
      className={className}
      sizes={sizes}
      srcSet={imgSrcSet}
      preview={false}
      placeholder={placeholder}
    />
  );
};

export default ResponsiveImage;
