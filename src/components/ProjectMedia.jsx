/* eslint-disable react/prop-types */
export default function ProjectMedia({ src, alt, className, controls = false }) {
  const isVideo = /\.(mp4|webm|mov)$/i.test(src);

  if (isVideo) {
    return (
      <video
        aria-label={alt}
        autoPlay={!controls}
        className={className}
        controls={controls}
        loop={!controls}
        muted={!controls}
        playsInline
      >
        <source src={src} />
      </video>
    );
  }

  return <img className={className} src={src} alt={alt} />;
}
