import React from "react";
import DestinationView from "../components/DestinationView.jsx";
import "../styles/switzerland.css";

const PHOTOS = [
  { src: "https://images.unsplash.com/photo-1515488764276-beab7607c1e6?auto=format&fit=crop&w=800&q=80", alt: "Zurich City" },
  { src: "https://images.unsplash.com/photo-1527668752968-14dc70a27c95?auto=format&fit=crop&w=800&q=80", alt: "Lucerne Chapel Bridge" },
  { src: "https://images.unsplash.com/photo-1530122037265-a5f1f91d3b99?auto=format&fit=crop&w=800&q=80", alt: "Interlaken Adventure" },
  { src: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?auto=format&fit=crop&w=800&q=80", alt: "Zermatt Matterhorn" },
  { src: "https://images.unsplash.com/photo-1573108037329-37aa135a142e?auto=format&fit=crop&w=800&q=80", alt: "Alpine Train" },
  { src: "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=800&q=80", alt: "Swiss Peaks" },
  { src: "https://images.unsplash.com/photo-1531366936337-7c912a4589a7?auto=format&fit=crop&w=800&q=80", alt: "Swiss Alps" },
  { src: "https://images.unsplash.com/photo-1501785888041-af3ef285b470?auto=format&fit=crop&w=800&q=80", alt: "Alpine Valley" },
];

const Switzerland = () => (
  <DestinationView
    pageClass="switzerland-page"
    title="Explore Switzerland - Heart of the Alps"
    paragraphs={[
      "Switzerland, known for its mountains, lakes, and chocolates, is one of Europe's most enchanting destinations. From Zurich's modern charm to Zermatt's alpine beauty, Switzerland offers unforgettable experiences.",
      "Zurich, Lucerne, Interlaken, Zermatt, Geneva, and Bern are among the most famous attractions, blending adventure, culture, and relaxation.",
    ]}
    photos={PHOTOS}
  />
);

export default Switzerland;
