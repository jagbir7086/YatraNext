import React from "react";
import DestinationView from "../components/DestinationView.jsx";
import "../styles/adventure.css";

const PHOTOS = [
  { src: "https://images.unsplash.com/photo-1551632811-561732d1e306?auto=format&fit=crop&w=800&q=80", alt: "Trekking in Himalayas" },
  { src: "https://images.unsplash.com/photo-1530866495561-507c9faab2ed?auto=format&fit=crop&w=800&q=80", alt: "River Rafting in Rishikesh" },
  { src: "https://images.unsplash.com/photo-1521673461164-de300ebcfb17?auto=format&fit=crop&w=800&q=80", alt: "Skydiving in Dubai" },
  { src: "https://images.unsplash.com/photo-1544551763-46a013bb70d5?auto=format&fit=crop&w=800&q=80", alt: "Scuba Diving in Maldives" },
  { src: "https://images.unsplash.com/photo-1451337516015-6b6e9a44a8a3?auto=format&fit=crop&w=800&q=80", alt: "Desert Safari in Dubai" },
  { src: "https://images.unsplash.com/photo-1522163182402-834f871fd851?auto=format&fit=crop&w=800&q=80", alt: "Rock Climbing in Yosemite" },
  { src: "https://images.unsplash.com/photo-1503220317375-aaad61436b1b?auto=format&fit=crop&w=800&q=80", alt: "Paragliding in Manali" },
  { src: "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=800&q=80", alt: "Mountain Expedition" },
];

const Adventure = () => (
  <DestinationView
    pageClass="adventure-page"
    title="Explore Adventure Tourism"
    galleryTitle="Adventure Gallery"
    paragraphs={[
      "Adventure tourism is about thrill, excitement, and exploring the unknown. From trekking and rafting to skydiving and scuba diving, adventure destinations inspire courage and discovery.",
      "Trekking, rafting, skydiving, scuba diving, desert safaris, and paragliding are among the most popular activities worldwide.",
    ]}
    photos={PHOTOS}
  />
);

export default Adventure;
