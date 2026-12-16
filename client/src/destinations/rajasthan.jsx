import React from "react";
import DestinationView from "../components/DestinationView.jsx";
import "../styles/rajasthan.css";

const PHOTOS = [
  { src: "https://images.unsplash.com/photo-1599661046289-e31897846e41?auto=format&fit=crop&w=800&q=80", alt: "Jaipur - Hawa Mahal" },
  { src: "https://images.unsplash.com/photo-1585135497273-1a86b09fe70e?auto=format&fit=crop&w=800&q=80", alt: "Udaipur - Lake Pichola" },
  { src: "https://images.unsplash.com/photo-1577717903315-1691ae25ab3f?auto=format&fit=crop&w=800&q=80", alt: "Jodhpur - Blue City" },
  { src: "https://images.unsplash.com/photo-1477587458883-47145ed94245?auto=format&fit=crop&w=800&q=80", alt: "Rajasthan Palace" },
  { src: "https://images.unsplash.com/photo-1548013146-72479768bada?auto=format&fit=crop&w=800&q=80", alt: "Royal Architecture" },
  { src: "https://images.unsplash.com/photo-1524492412937-b28074a5d7da?auto=format&fit=crop&w=800&q=80", alt: "Heritage Fort" },
  { src: "https://images.unsplash.com/photo-1509316785289-025f5b846b35?auto=format&fit=crop&w=800&q=80", alt: "Sam Sand Dunes" },
  { src: "https://images.unsplash.com/photo-1561361513-2d000a50f0dc?auto=format&fit=crop&w=800&q=80", alt: "Cultural Heritage" },
];

const Rajasthan = () => (
  <DestinationView
    pageClass="rajasthan-page"
    title="Explore Rajasthan - Land of Kings"
    paragraphs={[
      'Rajasthan, known as the "Land of Kings", is famous for its forts, palaces, deserts, and vibrant culture. Each city offers a unique experience filled with history and tradition.',
      "Jaipur, Udaipur, Jodhpur, Jaisalmer, Pushkar, and Ajmer are among the most popular destinations, showcasing architecture, spirituality, and desert adventures.",
    ]}
    photos={PHOTOS}
  />
);

export default Rajasthan;
