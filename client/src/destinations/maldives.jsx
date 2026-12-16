import React from "react";
import DestinationView from "../components/DestinationView.jsx";
import "../styles/maldives.css";

const PHOTOS = [
  { src: "https://images.unsplash.com/photo-1514282401047-d79a71a590e8?auto=format&fit=crop&w=800&q=80", alt: "Maldives Island" },
  { src: "https://images.unsplash.com/photo-1573843981267-be1999ff37cd?auto=format&fit=crop&w=800&q=80", alt: "Resort Island" },
  { src: "https://images.unsplash.com/photo-1540202404-a2f29016b523?auto=format&fit=crop&w=800&q=80", alt: "Overwater Bungalows" },
  { src: "https://images.unsplash.com/photo-1544551763-46a013bb70d5?auto=format&fit=crop&w=800&q=80", alt: "Scuba Diving" },
  { src: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=800&q=80", alt: "Maafushi Beach" },
  { src: "https://images.unsplash.com/photo-1590523741831-ab7e8b8f9c7f?auto=format&fit=crop&w=800&q=80", alt: "Crystal Lagoon" },
  { src: "https://images.unsplash.com/photo-1506929562872-bb421503ef21?auto=format&fit=crop&w=800&q=80", alt: "Sunset Cruise" },
  { src: "https://images.unsplash.com/photo-1439066615861-d1af74d74000?auto=format&fit=crop&w=800&q=80", alt: "Ocean Horizon" },
];

const Maldives = () => (
  <DestinationView
    pageClass="maldives-page"
    title="Explore Maldives - Tropical Paradise"
    paragraphs={[
      "The Maldives, known for its turquoise waters and coral reefs, is a dream destination for honeymooners, divers, and travelers seeking serenity.",
      "Male, Maafushi, Hulhumale, and luxury resort islands showcase the Maldives' blend of culture, adventure, and relaxation.",
    ]}
    photos={PHOTOS}
  />
);

export default Maldives;
