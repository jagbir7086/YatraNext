import React from "react";
import DestinationView from "../components/DestinationView.jsx";
import "../styles/beachholiday.css";

const PHOTOS = [
  { src: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=800&q=80", alt: "Goa Beach" },
  { src: "https://images.unsplash.com/photo-1514282401047-d79a71a590e8?auto=format&fit=crop&w=800&q=80", alt: "Maldives Lagoon" },
  { src: "https://images.unsplash.com/photo-1473116763249-2faaef81ccda?auto=format&fit=crop&w=800&q=80", alt: "Bali Sunset" },
  { src: "https://images.unsplash.com/photo-1506929562872-bb421503ef21?auto=format&fit=crop&w=800&q=80", alt: "Thailand Island" },
  { src: "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=800&q=80", alt: "Santorini Coast" },
  { src: "https://images.unsplash.com/photo-1468413253725-0d5181091126?auto=format&fit=crop&w=800&q=80", alt: "Tropical Shoreline" },
  { src: "https://images.unsplash.com/photo-1544551763-46a013bb70d5?auto=format&fit=crop&w=800&q=80", alt: "Scuba Diving Adventure" },
  { src: "https://images.unsplash.com/photo-1519046904884-53103b34b206?auto=format&fit=crop&w=800&q=80", alt: "Romantic Sunset Walk" },
];

const Beachholiday = () => (
  <DestinationView
    pageClass="beachholiday-page"
    title="Explore Beach Holidays - Sun, Sand & Sea"
    galleryTitle="Beach Holiday Gallery"
    paragraphs={[
      "Beach holidays are perfect for relaxation, adventure, and family fun. From Goa and Bali to Maldives and Thailand, beaches offer unforgettable experiences.",
      "Swimming, surfing, scuba diving, and sunset walks make beach vacations ideal for every traveler.",
    ]}
    photos={PHOTOS}
  />
);

export default Beachholiday;
