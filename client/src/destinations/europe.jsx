import React from "react";
import DestinationView from "../components/DestinationView.jsx";
import "../styles/europe.css";

const PHOTOS = [
  { src: "https://images.unsplash.com/photo-1502602898657-3e91760cbb34?auto=format&fit=crop&w=800&q=80", alt: "Paris - Eiffel Tower" },
  { src: "https://images.unsplash.com/photo-1552832230-c0197dd311b5?auto=format&fit=crop&w=800&q=80", alt: "Rome - Colosseum" },
  { src: "https://images.unsplash.com/photo-1513635269975-59663e0ac1ad?auto=format&fit=crop&w=800&q=80", alt: "London - Big Ben" },
  { src: "https://images.unsplash.com/photo-1583422409516-2895a77efded?auto=format&fit=crop&w=800&q=80", alt: "Barcelona - Sagrada Familia" },
  { src: "https://images.unsplash.com/photo-1534351590666-13e3e96b5017?auto=format&fit=crop&w=800&q=80", alt: "Amsterdam Canals" },
  { src: "https://images.unsplash.com/photo-1560969184-10fe8719e047?auto=format&fit=crop&w=800&q=80", alt: "Berlin - Brandenburg Gate" },
  { src: "https://images.unsplash.com/photo-1555993539-1732b0258235?auto=format&fit=crop&w=800&q=80", alt: "Athens - Acropolis" },
  { src: "https://images.unsplash.com/photo-1530122037265-a5f1f91d3b99?auto=format&fit=crop&w=800&q=80", alt: "Swiss Alps" },
];

const Europe = () => (
  <DestinationView
    pageClass="europe-page"
    title="Explore Europe - Continent of Culture"
    paragraphs={[
      "Europe, known for its history, art, and diverse landscapes, is one of the most visited regions in the world. From Paris to Rome, London to Athens, every city tells a unique story.",
      "Iconic landmarks like the Eiffel Tower, Colosseum, Big Ben, and Swiss Alps make Europe a blend of culture, adventure, and natural beauty.",
    ]}
    photos={PHOTOS}
  />
);

export default Europe;
