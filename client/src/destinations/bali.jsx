import React from "react";
import DestinationView from "../components/DestinationView.jsx";
import "../styles/bali.css";

const PHOTOS = [
  { src: "https://images.unsplash.com/photo-1537996194471-e657df975ab4?auto=format&fit=crop&w=800&q=80", alt: "Ubud Rice Terraces" },
  { src: "https://images.unsplash.com/photo-1518548419970-58e3b4079ab2?auto=format&fit=crop&w=800&q=80", alt: "Kuta Beach" },
  { src: "https://images.unsplash.com/photo-1539367628448-4bc5c9d171c8?auto=format&fit=crop&w=800&q=80", alt: "Seminyak Sunset" },
  { src: "https://images.unsplash.com/photo-1555400038-63f5ba517a47?auto=format&fit=crop&w=800&q=80", alt: "Uluwatu Temple" },
  { src: "https://images.unsplash.com/photo-1546484475-7f7bd55792da?auto=format&fit=crop&w=800&q=80", alt: "Tanah Lot Temple" },
  { src: "https://images.unsplash.com/photo-1573790387438-4da905039392?auto=format&fit=crop&w=800&q=80", alt: "Mount Batur Trek" },
  { src: "https://images.unsplash.com/photo-1501179691627-eeaa65ea017c?auto=format&fit=crop&w=800&q=80", alt: "Nusa Dua Beach" },
  { src: "https://images.unsplash.com/photo-1552733407-5d5c46c3bb3b?auto=format&fit=crop&w=800&q=80", alt: "Balinese Retreat" },
];

const Bali = () => (
  <DestinationView
    pageClass="bali-page"
    title="Explore Bali - Island of the Gods"
    paragraphs={[
      "Bali, known for its beaches, temples, and rice terraces, is Indonesia's most beloved destination. From Ubud's cultural charm to Kuta's vibrant nightlife, Bali offers unforgettable experiences.",
      "Ubud, Kuta, Seminyak, Uluwatu, Tanah Lot, Mount Batur, and Nusa Dua are among the most famous attractions, blending spirituality, adventure, and relaxation.",
    ]}
    photos={PHOTOS}
  />
);

export default Bali;
