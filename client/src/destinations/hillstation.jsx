import React from "react";
import DestinationView from "../components/DestinationView.jsx";
import "../styles/hillstation.css";

const PHOTOS = [
  { src: "https://images.unsplash.com/photo-1597074866923-dc0589150358?auto=format&fit=crop&w=800&q=80", alt: "Shimla Mall Road" },
  { src: "https://images.unsplash.com/photo-1626621341517-bbf3d9990a23?auto=format&fit=crop&w=800&q=80", alt: "Manali Rohtang Pass" },
  { src: "https://images.unsplash.com/photo-1544735716-392fe2489ffa?auto=format&fit=crop&w=800&q=80", alt: "Darjeeling Tea Gardens" },
  { src: "https://images.unsplash.com/photo-1571401835393-8c5f35328320?auto=format&fit=crop&w=800&q=80", alt: "Ooty Hills" },
  { src: "https://images.unsplash.com/photo-1593693397690-362cb9666fc2?auto=format&fit=crop&w=800&q=80", alt: "Munnar Tea Plantations" },
  { src: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?auto=format&fit=crop&w=800&q=80", alt: "Mountain Lake" },
  { src: "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=800&q=80", alt: "Snowy Hills" },
  { src: "https://images.unsplash.com/photo-1551632811-561732d1e306?auto=format&fit=crop&w=800&q=80", alt: "Mountain Trekking" },
];

const Hillstation = () => (
  <DestinationView
    pageClass="hillstation-page"
    title="Explore Hill Stations - Nature's Retreat"
    paragraphs={[
      "Hill stations are serene destinations nestled in the mountains, offering cool climates, breathtaking views, and peaceful escapes from city life.",
      "Shimla, Manali, Darjeeling, Ooty, Munnar, and Nainital are among the most famous hill stations, blending adventure, culture, and relaxation.",
    ]}
    photos={PHOTOS}
  />
);

export default Hillstation;
