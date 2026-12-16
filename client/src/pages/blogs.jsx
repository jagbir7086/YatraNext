import React from "react";
import "../styles/Blogs.css";

const BLOG_IMAGES = [
  "https://images.unsplash.com/photo-1524492412937-b28074a5d7da?auto=format&fit=crop&w=1000&q=80",
  "https://images.unsplash.com/photo-1599661046289-e31897846e41?auto=format&fit=crop&w=1000&q=80",
  "https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=1000&q=80",
  "https://images.unsplash.com/photo-1602216056096-3b40cc0c9944?auto=format&fit=crop&w=1000&q=80",
];

const Blogs = () => {
  return (
    <section className="blogs-section">
      <div className="blog-content1">
        <div className="bc1">
          <img src={BLOG_IMAGES[0]} alt="Northern Mountains & Heritage" loading="lazy" />
        </div>
        <div className="bc2">
          <p>
            The Majesty of the North The northern region is dominated by the
            Himalayan ranges, offering treks, spiritual retreats, and
            breathtaking landscapes. Destinations like Leh-Ladakh, Himachal
            Pradesh, and Uttarakhand are perfect for adventure seekers. Pilgrims
            flock to Rishikesh and Haridwar, while nature lovers find solace in
            Kashmir’s valleys. Heritage and Culture Central and western India
            are treasure troves of history. Rajasthan dazzles with its forts,
            palaces, and desert safaris. Madhya Pradesh showcases ancient
            temples like Khajuraho and wildlife sanctuaries. Gujarat blends
            culture with natural wonders like Gir National Park. Southern
            Serenity. The south offers a slower rhythm. Kerala’s backwaters,
            Tamil Nadu’s temples, and Karnataka’s heritage sites create a mix of
            spirituality and relaxation. Goa’s beaches add a lively contrast,
            making the region a paradise for both peace-seekers and party-goers.
          </p>
        </div>
      </div>
      <div className="blog-content2">
        <div className="bc3">
          <p>
            India is a land where every mile tells a new story. From the
            snow-capped peaks of the Himalayas to the golden sands of Rajasthan,
            travelling across India is like flipping through a vibrant photo
            album of culture, history, and nature. Exploring India’s heritage
            means walking through centuries-old forts, temples, and palaces that
            echo tales of kings and warriors. Cities like Jaipur, Delhi, and
            Varanasi showcase traditions that are still alive in everyday life.
            Nature lovers find paradise in Kerala’s backwaters, Goa’s beaches,
            and Himalayan treks. Each destination offers a unique rhythm — calm
            waters, lively shores, or adventurous trails. Food is another
            unforgettable part of the journey. From spicy street snacks in
            Mumbai to royal Mughlai dishes in Lucknow, Indian cuisine is a feast
            for the senses.
          </p>
        </div>
        <div className="bc4">
          <img src={BLOG_IMAGES[1]} alt="Royal Rajasthan Architecture" loading="lazy" />
        </div>
      </div>
      <div className="blog-content3">
        <div className="bc5">
          <img src={BLOG_IMAGES[2]} alt="Culinary Adventures Across India" loading="lazy" />
        </div>
        <div className="bc6">
          <p>
            Culinary Adventures Travel in India is incomplete without tasting
            its diverse cuisine. Each state has its own signature dishes —
            biryani in Hyderabad, dosas in Chennai, chaats in Delhi, and seafood
            in Kerala. Food becomes a cultural passport, connecting travelers to
            local traditions. Festivals and People India’s festivals — Diwali,
            Holi, Eid, and Pongal — transform cities into vibrant celebrations.
            Meeting locals, joining rituals, and experiencing hospitality make
            travel deeply personal. Nature and Wildlife From Jim Corbett
            National Park to Sundarbans, India’s biodiversity is unmatched.
            Safari tours, bird-watching, and eco-travel experiences highlight
            the country’s natural wealth.
          </p>
        </div>
      </div>
      <div className="blog-content4">
        <div className="bc7">
          <p>
            Diverse Landscapes From the snowy Himalayas to the lush Western
            Ghats, India’s geography is a traveler’s dream. The deserts of
            Rajasthan contrast sharply with the tea plantations of Assam, while
            the coastal beauty of Kerala and Goa offers serenity and adventure.
            Spiritual Journeys India is often called the land of
            spirituality. Pilgrimages to Varanasi, Amritsar’s Golden Temple, and
            Bodh Gaya provide profound cultural and spiritual insights. Yoga
            retreats in Rishikesh and meditation centers in Dharamshala attract
            seekers from around the world. Unique Travel Experiences Traveling by
            Indian Railways is itself an adventure. Luxury trains like Palace on
            Wheels showcase royal heritage, while local trains connect travelers
            to everyday life.
          </p>
        </div>
        <div className="bc8">
          <img src={BLOG_IMAGES[3]} alt="Kerala Backwaters Serenity" loading="lazy" />
        </div>
      </div>
    </section>
  );
};

export default Blogs;
