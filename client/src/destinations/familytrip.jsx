import React from "react";
import DestinationView from "../components/DestinationView.jsx";
import "../styles/familytrip.css";

const PHOTOS = [
  { src: "https://images.unsplash.com/photo-1513889961551-628c1e5e2ee9?auto=format&fit=crop&w=800&q=80", alt: "Theme Park Adventure" },
  { src: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=800&q=80", alt: "Beach Vacation" },
  { src: "https://images.unsplash.com/photo-1501785888041-af3ef285b470?auto=format&fit=crop&w=800&q=80", alt: "Hill Station Retreat" },
  { src: "https://images.unsplash.com/photo-1516426122078-c23e76319801?auto=format&fit=crop&w=800&q=80", alt: "Wildlife Safari" },
  { src: "https://images.unsplash.com/photo-1524492412937-b28074a5d7da?auto=format&fit=crop&w=800&q=80", alt: "Cultural Tour" },
  { src: "https://images.unsplash.com/photo-1548574505-5e239809ee19?auto=format&fit=crop&w=800&q=80", alt: "Cruise Holiday" },
  { src: "https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?auto=format&fit=crop&w=800&q=80", alt: "Family Picnic" },
  { src: "https://images.unsplash.com/photo-1502920917128-1aa500764cbd?auto=format&fit=crop&w=800&q=80", alt: "Travel Memories" },
];

const Familytrip = () => (
  <DestinationView
    pageClass="familytrip-page"
    title="Explore Family Trips - Memories Together"
    galleryTitle="Family Trip Gallery"
    paragraphs={[
      "Family trips are about bonding, relaxation, and creating lifelong memories. From beaches and hill stations to theme parks and safaris, family travel offers something for everyone.",
      "Theme parks, beaches, hill stations, wildlife safaris, cultural tours, and cruises are among the most popular family trip options worldwide.",
    ]}
    photos={PHOTOS}
  />
);

export default Familytrip;
