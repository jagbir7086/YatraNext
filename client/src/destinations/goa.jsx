import React from "react";
import DestinationView from "../components/DestinationView.jsx";
import "../styles/goa.css";

const PHOTOS = [
  { src: "https://images.unsplash.com/photo-1512343879784-a960bf40e7f2?auto=format&fit=crop&w=800&q=80", alt: "Baga Beach" },
  { src: "https://images.unsplash.com/photo-1587922546307-776227941871?auto=format&fit=crop&w=800&q=80", alt: "Calangute Beach" },
  { src: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=800&q=80", alt: "Anjuna Beach" },
  { src: "https://images.unsplash.com/photo-1559592413-7cec4d0cae2b?auto=format&fit=crop&w=800&q=80", alt: "Palolem Beach" },
  { src: "https://images.unsplash.com/photo-1614082242765-7c98ca0f3df3?auto=format&fit=crop&w=800&q=80", alt: "Bom Jesus Basilica" },
  { src: "https://images.unsplash.com/photo-1590050752117-238cb0fb12b1?auto=format&fit=crop&w=800&q=80", alt: "Goan Heritage" },
  { src: "https://images.unsplash.com/photo-1582972236019-ea4af5ffe587?auto=format&fit=crop&w=800&q=80", alt: "Fort Aguada" },
  { src: "https://images.unsplash.com/photo-1540541338287-41700207dee6?auto=format&fit=crop&w=800&q=80", alt: "Goan Sunset" },
];

const Goa = () => (
  <DestinationView
    pageClass="goa-page"
    title="Explore Goa - Pearl of the Orient"
    paragraphs={[
      "Goa, known for its golden beaches, Portuguese heritage, and vibrant nightlife, is India's most beloved coastal destination. From bustling shores to serene escapes, Goa offers something for every traveler.",
      "Baga, Calangute, Anjuna, and Palolem beaches, along with historic churches and forts, make Goa a blend of relaxation, adventure, and culture.",
    ]}
    photos={PHOTOS}
  />
);

export default Goa;
