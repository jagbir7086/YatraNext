import React from "react";
import DestinationView from "../components/DestinationView.jsx";
import "../styles/japan.css";

const PHOTOS = [
  { src: "https://images.unsplash.com/photo-1540959733332-eab4deabeeaf?auto=format&fit=crop&w=800&q=80", alt: "Tokyo Shibuya Crossing" },
  { src: "https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?auto=format&fit=crop&w=800&q=80", alt: "Kyoto Fushimi Inari Shrine" },
  { src: "https://images.unsplash.com/photo-1590559899731-a382839e5549?auto=format&fit=crop&w=800&q=80", alt: "Osaka Castle" },
  { src: "https://images.unsplash.com/photo-1528360983277-13d401cdc186?auto=format&fit=crop&w=800&q=80", alt: "Japanese Lanterns" },
  { src: "https://images.unsplash.com/photo-1526481280693-3bfa7568e0f3?auto=format&fit=crop&w=800&q=80", alt: "Mount Fuji" },
  { src: "https://images.unsplash.com/photo-1522383225653-ed111181a951?auto=format&fit=crop&w=800&q=80", alt: "Cherry Blossoms" },
  { src: "https://images.unsplash.com/photo-1480796927426-f609979314bd?auto=format&fit=crop&w=800&q=80", alt: "Tokyo Street" },
  { src: "https://images.unsplash.com/photo-1553621042-f6e147245754?auto=format&fit=crop&w=800&q=80", alt: "Japanese Cuisine" },
];

const Japan = () => (
  <DestinationView
    pageClass="japan-page"
    title="Explore Japan - Land of the Rising Sun"
    paragraphs={[
      "Japan, known for its temples, cherry blossoms, and modern cities, is a destination where tradition meets innovation. From Tokyo's neon lights to Kyoto's historic shrines, Japan offers unforgettable experiences.",
      "Tokyo, Kyoto, Osaka, Hokkaido, Hiroshima, and Mount Fuji are among the most famous attractions, blending culture, adventure, and natural beauty.",
    ]}
    photos={PHOTOS}
  />
);

export default Japan;
