import React from "react";
import DestinationView from "../components/DestinationView.jsx";
import "../styles/kerela.css";

const PHOTOS = [
  { src: "https://images.unsplash.com/photo-1602216056096-3b40cc0c9944?auto=format&fit=crop&w=800&q=80", alt: "Alleppey Backwaters" },
  { src: "https://images.unsplash.com/photo-1593693397690-362cb9666fc2?auto=format&fit=crop&w=800&q=80", alt: "Munnar Tea Gardens" },
  { src: "https://images.unsplash.com/photo-1580581096469-8afb38d3dbd5?auto=format&fit=crop&w=800&q=80", alt: "Kumarakom Backwaters" },
  { src: "https://images.unsplash.com/photo-1544735716-392fe2489ffa?auto=format&fit=crop&w=800&q=80", alt: "Lush Hills" },
  { src: "https://images.unsplash.com/photo-1582510003544-4d00b7f74220?auto=format&fit=crop&w=800&q=80", alt: "South Indian Temple" },
  { src: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=800&q=80", alt: "Kovalam Beach" },
  { src: "https://images.unsplash.com/photo-1506929562872-bb421503ef21?auto=format&fit=crop&w=800&q=80", alt: "Varkala Cliffs" },
  { src: "https://images.unsplash.com/photo-1590050752117-238cb0fb12b1?auto=format&fit=crop&w=800&q=80", alt: "Kochi Heritage" },
];

const Kerela = () => (
  <DestinationView
    pageClass="kerala-page"
    title="Explore Kerala - God's Own Country"
    paragraphs={[
      'Kerala, often called "God\'s Own Country", is a land of lush greenery, tranquil backwaters, misty hills, and vibrant culture. Tourists flock here to experience nature, Ayurveda, art, and cuisine.',
      "Alleppey backwaters, Munnar tea gardens, Kumarakom Bird Sanctuary, Thekkady wildlife, Kochi heritage, Kovalam and Varkala beaches, and Padmanabhaswamy Temple are among the most famous attractions.",
    ]}
    photos={PHOTOS}
  />
);

export default Kerela;
