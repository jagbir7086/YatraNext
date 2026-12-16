import React from "react";

const FALLBACK_IMAGE =
  "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=800&q=80";

const DestinationView = ({
  pageClass,
  title,
  paragraphs,
  galleryTitle = "Tourist Gallery",
  photos,
}) => {
  return (
    <div className={pageClass}>
      <section className="intro">
        <h1>{title}</h1>
        {paragraphs.map((text, idx) => (
          <p key={idx}>{text}</p>
        ))}
      </section>

      <section className="gallery">
        <h2>{galleryTitle}</h2>
        <div className="gallery-grid">
          {photos.map((photo, idx) => (
            <img
              key={idx}
              src={photo.src}
              alt={photo.alt}
              loading="lazy"
              onError={(e) => {
                e.currentTarget.onerror = null;
                e.currentTarget.src = FALLBACK_IMAGE;
              }}
            />
          ))}
        </div>
      </section>
    </div>
  );
};

export default DestinationView;
