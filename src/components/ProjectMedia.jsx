/* eslint-disable react/prop-types */
export default function ProjectMedia({ src, alt, className, controls = false, loading }) {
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
        preload={controls ? "metadata" : "auto"}
      >
        <source src={src} />
      </video>
    );
  }

  return <img className={className} src={src} alt={alt} loading={loading} />;
}
