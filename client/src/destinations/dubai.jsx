import React from "react";
import DestinationView from "../components/DestinationView.jsx";
import "../styles/dubai.css";

const PHOTOS = [
  { src: "https://images.unsplash.com/photo-1512453979798-5ea266f8880c?auto=format&fit=crop&w=800&q=80", alt: "Burj Khalifa" },
  { src: "https://images.unsplash.com/photo-1518684079-3c830dcef090?auto=format&fit=crop&w=800&q=80", alt: "Palm Jumeirah" },
  { src: "https://images.unsplash.com/photo-1526495124232-a04e1849168c?auto=format&fit=crop&w=800&q=80", alt: "Dubai Marina" },
  { src: "https://images.unsplash.com/photo-1451337516015-6b6e9a44a8a3?auto=format&fit=crop&w=800&q=80", alt: "Desert Safari" },
  { src: "https://images.unsplash.com/photo-1546412414-e1885259563a?auto=format&fit=crop&w=800&q=80", alt: "Dubai Skyline" },
  { src: "https://images.unsplash.com/photo-1582672060674-bc2bd808a8b5?auto=format&fit=crop&w=800&q=80", alt: "Al Fahidi District" },
  { src: "https://images.unsplash.com/photo-1577083552431-6e5fd01988ec?auto=format&fit=crop&w=800&q=80", alt: "Dubai Creek" },
  { src: "https://images.unsplash.com/photo-1559564484-e48b3e040ff4?auto=format&fit=crop&w=800&q=80", alt: "Dubai Nightlife" },
];

const Dubai = () => (
  <DestinationView
    pageClass="dubai-page"
    title="Explore Dubai - City of Wonders"
    paragraphs={[
      "Dubai, the shining jewel of the United Arab Emirates, is a global hub of luxury, innovation, and culture. Known for its futuristic skyline, desert adventures, and world-class shopping, Dubai offers an unforgettable experience for every traveler.",
      "From the towering Burj Khalifa and Palm Jumeirah to the historic Al Fahidi district and vibrant souks, Dubai blends modern marvels with traditional heritage.",
    ]}
    photos={PHOTOS}
  />
);

export default Dubai;
