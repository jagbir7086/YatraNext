import React from "react";
import { useNavigate } from "react-router-dom";
import "../styles/Home.css";

const INTERNATIONAL_IMAGES = [
  "https://images.unsplash.com/photo-1502602898657-3e91760cbb34?auto=format&fit=crop&w=900&q=80",
  "https://images.unsplash.com/photo-1512453979798-5ea266f8880c?auto=format&fit=crop&w=900&q=80",
  "https://images.unsplash.com/photo-1540959733332-eab4deabeeaf?auto=format&fit=crop&w=900&q=80",
  "https://images.unsplash.com/photo-1514282401047-d79a71a590e8?auto=format&fit=crop&w=900&q=80",
  "https://images.unsplash.com/photo-1537996194471-e657df975ab4?auto=format&fit=crop&w=900&q=80",
  "https://images.unsplash.com/photo-1530122037265-a5f1f91d3b99?auto=format&fit=crop&w=900&q=80",
];

const DOMESTIC_IMAGES = [
  "https://images.unsplash.com/photo-1595815771614-ade9d652a65d?auto=format&fit=crop&w=900&q=80",
  "https://images.unsplash.com/photo-1602216056096-3b40cc0c9944?auto=format&fit=crop&w=900&q=80",
  "https://images.unsplash.com/photo-1599661046289-e31897846e41?auto=format&fit=crop&w=900&q=80",
  "https://images.unsplash.com/photo-1512343879784-a960bf40e7f2?auto=format&fit=crop&w=900&q=80",
  "https://images.unsplash.com/photo-1626621341517-bbf3d9990a23?auto=format&fit=crop&w=900&q=80",
  "https://images.unsplash.com/photo-1524492412937-b28074a5d7da?auto=format&fit=crop&w=900&q=80",
];

const CREATORS = [
  {
    handle: "@Suhani_Singh",
    avatar:
      "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=300&q=80",
  },
  {
    handle: "@Jagbir_Singh",
    avatar:
      "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=300&q=80",
  },
  {
    handle: "@Alisha_7086",
    avatar:
      "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&w=300&q=80",
  },
  {
    handle: "@Butterfly_01",
    avatar:
      "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=300&q=80",
  },
  {
    handle: "@Rohan_23",
    avatar:
      "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=300&q=80",
  },
];

const SHOWCASE_STILLS = [
  {
    src: "https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?auto=format&fit=crop&w=600&q=80",
    alt: "Mountain Escape Story",
  },
  {
    src: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=600&q=80",
    alt: "Coastal Sunset Reel",
  },
  {
    src: "https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?auto=format&fit=crop&w=600&q=80",
    alt: "Roadtrip Adventure Reel",
  },
];

const Home = () => {
  const navigate = useNavigate();

  return (
    <div className="home">
      {/* Hero Section */}
      <section className="hero-section">
        <img
          src="https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?auto=format&fit=crop&w=1600&q=80"
          className="simple-video"
          alt="YatraNext Travel Backdrop"
        />
        <div className="hero-content">
          <h1 className="hero-title">Safar Ka Naya Andaaz</h1>
          <p className="hero-subtitle">
            YatraNext ke saath dhoondiye apni manzil
          </p>

          <div className="hero-pics-container">
            <img
              src="https://images.unsplash.com/photo-1501785888041-af3ef285b470?auto=format&fit=crop&w=400&q=80"
              className="floating-pic"
              alt="Scenic Mountains"
              onClick={() => navigate("/destinations/kashmir")}
              style={{ cursor: "pointer" }}
            />
            <img
              src="https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=400&q=80"
              className="floating-pic"
              alt="Tropical Beaches"
              onClick={() => navigate("/destinations/goa")}
              style={{ cursor: "pointer" }}
            />
          </div>
          <div style={{ marginTop: "16px" }}>
            <button
              onClick={() => navigate("/hotels")}
              style={{
                padding: "12px 28px",
                borderRadius: "999px",
                border: "none",
                background: "#2563eb",
                color: "#fff",
                fontSize: "18px",
                fontWeight: 600,
                cursor: "pointer",
                boxShadow: "0 6px 20px rgba(37, 99, 235, 0.35)",
              }}
            >
              Explore Hotels &amp; Trips
            </button>
          </div>
        </div>
      </section>

      <section className="icon-section">
        <div className="tect1">
          <div className="tect1_1">
            <span role="img" aria-label="Google Reviews" style={{ fontSize: "56px" }}>
              ⭐
            </span>
          </div>
          <div className="tect1_2">
            <h3>Rated 4.1/5</h3>
            <h4>Google Reviews</h4>
          </div>
        </div>
        <div className="tect2">
          <div className="tect2_1">
            <span role="img" aria-label="Memories" style={{ fontSize: "56px" }}>
              📸
            </span>
          </div>
          <div className="tect2_2">
            <h3>Rated 4.3/5</h3>
            <h4>Memories</h4>
          </div>
        </div>
        <div className="tect3">
          <div className="tect3_1">
            <span role="img" aria-label="Trip Advisor" style={{ fontSize: "56px" }}>
              🏆
            </span>
          </div>
          <div className="tect3_2">
            <h3>Rated 4.9/5</h3>
            <h4>Trip Advisor</h4>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="features-section">
        <h2 className="features-title">Why Choose Us?</h2>
        <div className="features-grid">
          <div className="feature-card">
            <div className="feature-icon">🌍</div>
            <h3 className="feature-title">Best Destinations</h3>
            <p className="feature-description">
              Handpicked travel destinations across India and the world
            </p>
          </div>
          <div className="feature-card">
            <div className="feature-icon">💰</div>
            <h3 className="feature-title">Affordable Prices</h3>
            <p className="feature-description">
              Get the best deals on flights, hotels, and packages
            </p>
          </div>
          <div className="feature-card">
            <div className="feature-icon">🎯</div>
            <h3 className="feature-title">Easy Booking</h3>
            <p className="feature-description">
              Simple and secure booking process in just a few clicks
            </p>
          </div>
        </div>
      </section>

      <section className="ticket">
        <div className="ticket1">
          <h4>Your travel story starts here</h4>
          <span role="img" aria-label="Compass" style={{ fontSize: "72px" }}>
            🧭
          </span>
        </div>
        <div className="ticket2">
          <img
            src="https://images.unsplash.com/photo-1436491865332-7a61a109cc05?auto=format&fit=crop&w=1200&q=80"
            alt="Travel Boarding Pass"
            style={{ objectFit: "cover", borderRadius: "20px" }}
          />
        </div>
      </section>

      <section className="world">
        <div className="text1">
          <h2>One Platform, Two Worlds 🌍</h2>
        </div>
        <div className="left_right">
          <div className="left">
            {INTERNATIONAL_IMAGES.map((src, idx) => (
              <img key={idx} src={src} alt={`International destination ${idx + 1}`} loading="lazy" />
            ))}
          </div>
          <div className="right">
            {DOMESTIC_IMAGES.map((src, idx) => (
              <img key={idx} src={src} alt={`Domestic destination ${idx + 1}`} loading="lazy" />
            ))}
          </div>
        </div>
      </section>

      <section className="review">
        <div className="eyes">
          <h2>Seen Through Their Eyes</h2>
          <span role="img" aria-label="Eyes" style={{ fontSize: "72px", marginLeft: "16px" }}>
            👀
          </span>
        </div>
        <div className="users">
          {CREATORS.map((creator, idx) => (
            <div key={creator.handle} className={`alok${idx + 1}`}>
              <div className="pfp">
                <img src={creator.avatar} alt={creator.handle} style={{ objectFit: "cover" }} />
              </div>
              <div className="text2">
                <h4>{creator.handle}</h4>
              </div>
            </div>
          ))}
        </div>
        <div className="display">
          <div className="video">
            {SHOWCASE_STILLS.map((item, idx) => (
              <img key={idx} src={item.src} alt={item.alt} loading="lazy" />
            ))}
          </div>
        </div>
        <div className="textarea">
          <h3>
            Explore more than 200+ experiences of Content Creators on our App ✨
          </h3>
        </div>
      </section>
    </div>
  );
};

export default Home;
