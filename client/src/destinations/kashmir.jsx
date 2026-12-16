import React from "react";
import DestinationView from "../components/DestinationView.jsx";
import "../styles/kashmir.css";

const PHOTOS = [
  { src: "https://images.unsplash.com/photo-1595815771614-ade9d652a65d?auto=format&fit=crop&w=800&q=80", alt: "Dal Lake" },
  { src: "https://images.unsplash.com/photo-1609947017136-9daf32a5eb16?auto=format&fit=crop&w=800&q=80", alt: "Gulmarg" },
  { src: "https://images.unsplash.com/photo-1566837497312-7be7830ae9b1?auto=format&fit=crop&w=800&q=80", alt: "Pahalgam" },
  { src: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?auto=format&fit=crop&w=800&q=80", alt: "Sonamarg" },
  { src: "https://images.unsplash.com/photo-1589308078059-be1415eab4c3?auto=format&fit=crop&w=800&q=80", alt: "Kashmir Valley" },
  { src: "https://images.unsplash.com/photo-1548013146-72479768bada?auto=format&fit=crop&w=800&q=80", alt: "Heritage Architecture" },
  { src: "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=800&q=80", alt: "Himalayan Peaks" },
  { src: "https://images.unsplash.com/photo-1519681393784-d120267933ba?auto=format&fit=crop&w=800&q=80", alt: "Betaab Valley" },
];

const Kashmir = () => (
  <DestinationView
    pageClass="kashmir-page"
    title="Explore Kashmir - Paradise on Earth"
    paragraphs={[
      'Kashmir, often called "Paradise on Earth", is one of India\'s most enchanting destinations. Nestled in the lap of the Himalayas, it offers breathtaking landscapes, serene lakes, snow-capped mountains, and lush valleys.',
      "Dal Lake, Gulmarg, Pahalgam, Sonamarg, Mughal Gardens, Shankaracharya Temple, and Hazratbal Shrine are among the most famous attractions.",
    ]}
    photos={PHOTOS}
  />
);

export default Kashmir;
