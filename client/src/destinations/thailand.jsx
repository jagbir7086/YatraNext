import React from "react";
import DestinationView from "../components/DestinationView.jsx";
import "../styles/thailand.css";

const PHOTOS = [
  { src: "https://images.unsplash.com/photo-1508009603885-50cf7c579365?auto=format&fit=crop&w=800&q=80", alt: "Bangkok Grand Palace" },
  { src: "https://images.unsplash.com/photo-1528181304800-259b08848526?auto=format&fit=crop&w=800&q=80", alt: "Thailand Temple" },
  { src: "https://images.unsplash.com/photo-1519451241324-20b4ea2c4220?auto=format&fit=crop&w=800&q=80", alt: "Phuket Beach" },
  { src: "https://images.unsplash.com/photo-1552465011-b4e21bf6e79a?auto=format&fit=crop&w=800&q=80", alt: "Krabi Limestone Cliffs" },
  { src: "https://images.unsplash.com/photo-1537956965359-7573183d1f57?auto=format&fit=crop&w=800&q=80", alt: "Phi Phi Islands" },
  { src: "https://images.unsplash.com/photo-1563492065599-3520f775eeed?auto=format&fit=crop&w=800&q=80", alt: "Bangkok Skyline" },
  { src: "https://images.unsplash.com/photo-1506665531195-3566af2b4dfa?auto=format&fit=crop&w=800&q=80", alt: "Chiang Mai" },
  { src: "https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=800&q=80", alt: "Thai Street Food" },
];

const Thailand = () => (
  <DestinationView
    pageClass="thailand-page"
    title="Explore Thailand - Land of Smiles"
    paragraphs={[
      "Thailand, known for its beaches, temples, and vibrant culture, is one of Asia's most beloved destinations. From bustling Bangkok to serene islands, Thailand offers unforgettable experiences.",
      "Bangkok, Chiang Mai, Phuket, Krabi, and Ayutthaya are among the most famous attractions, blending history, adventure, and relaxation.",
    ]}
    photos={PHOTOS}
  />
);

export default Thailand;
