import React from "react";
import { Link } from "react-router-dom";
import "../styles/careers.css";

const Careers = () => {
  return (
    <div className="careers-container">
      <div className="container-page">
        <div className="container-text">
          <h6>3 Years of Proven Excellence</h6>
        </div>
        <div className="left-side">
          <div className="left-side-upper">
            <h3>
              Kickstart Your Travel <br /> Career with{" "}
              <span>
                AI- <br />
                Powered Training
              </span>
              &amp; <br /> ₹ 5.40 Lakh Job Guarantee*
            </h3>
            <h4>
              From Destination Training to AI-Powered Itineraries — Become a{" "}
              <br />
              Travel Pro in Record Time. Join India&apos;s Most Trusted Travel
              Training <br /> Program with Guaranteed Placement.
            </h4>
          </div>
          <div className="left-side-middle">
            <Link to="/contact" className="btn1" style={{ display: "inline-flex", alignItems: "center", justifyContent: "center" }}>
              Start Your Journey Today
            </Link>
            <a href="#curriculum" className="btn2" style={{ display: "inline-flex", alignItems: "center", justifyContent: "center" }}>
              View detailed curriculum
            </a>
          </div>
          <div className="left-side-lower">
            <div className="jobs">
              <h3>100%</h3>
              <h4>Job Placement</h4>
            </div>
            <div className="excellence">
              <h3>3+</h3>
              <h4>Years Excellence</h4>
            </div>
            <div className="sucess">
              <h3>500+</h3>
              <h4>Success Stories</h4>
            </div>
          </div>
        </div>
        <div className="right-side">
          <img
            src="https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=900&q=80"
            alt="YatraNext Training Studio"
          />
        </div>
      </div>

      <div className="box-page" id="curriculum">
        <div className="box-upperpart">
          <h3>Unleash the Power of AI in Travel</h3>
          <h4>
            Future-Ready Travel Training: Where AI Meets Real-World Expertise.
            Learn AI Tools, <br /> Smart CRM &amp; Personalized Itineraries
          </h4>
        </div>
        <div className="box-boxes">
          <div className="chatgpt">
            <div className="image1">
              <span style={{ fontSize: "48px" }}>🤖</span>
            </div>
            <div className="text101">
              <h3>AI Prompt Mastery</h3>
              <h4>
                Master AI-powered travel planning with advanced prompt
                generation for creating personalized travel experiences.
              </h4>
            </div>
            <div className="image2">
              <img
                src="https://images.unsplash.com/photo-1488646953014-85cb44e25828?auto=format&fit=crop&w=600&q=80"
                alt="AI Travel Planning"
              />
            </div>
          </div>
          <div className="itinary">
            <div className="image1">
              <span style={{ fontSize: "48px" }}>🗺️</span>
            </div>
            <div className="text101">
              <h3>Smart Itinerary Creation</h3>
              <h4>
                Craft Smarter Itineraries with AI — Be the Travel Planner
                Everyone Wants. Create personalized travel experiences
                effortlessly.
              </h4>
            </div>
            <div className="image2">
              <img
                src="https://images.unsplash.com/photo-1501785888041-af3ef285b470?auto=format&fit=crop&w=600&q=80"
                alt="Smart Itinerary Creation"
              />
            </div>
          </div>
          <div className="advance">
            <div className="image1">
              <span style={{ fontSize: "48px" }}>📊</span>
            </div>
            <div className="text101">
              <h3>Advanced CRM Management</h3>
              <h4>
                Master modern CRM systems with AI integration for superior
                customer relationship management and automated follow-ups.
              </h4>
            </div>
            <div className="image2">
              <img
                src="https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&w=600&q=80"
                alt="CRM Management"
              />
            </div>
          </div>
        </div>
      </div>

      <div className="destination-page">
        <div className="destination-part1">
          <h3>Master Destination Training, Air Ticketing &amp; CRM Management</h3>
          <h4>
            Real-Life Travel Knowledge + AI Innovation = Career Acceleration.
            Hands-On Training <br /> Backed by 3 Years of Industry Trust
          </h4>
        </div>
        <div className="destination-part2">
          <div className="destination-logos">
            <div className="destination-location">
              <div className="destination-location-part1">
                <span style={{ fontSize: "34px" }}>📍</span>
              </div>
              <div className="destination-location-part2">
                <h4>Comprehensive Destination Training</h4>
                <h5>
                  Master global destinations, cultural insights, and travel
                  regulations for expert consultation.
                </h5>
              </div>
            </div>
            <div className="destination-location">
              <div className="destination-location-part1">
                <span style={{ fontSize: "34px" }}>🎫</span>
              </div>
              <div className="destination-location-part2">
                <h4>Professional Air Ticketing</h4>
                <h5>
                  Learn advanced booking systems, fare calculations, and airline
                  industry operations.
                </h5>
              </div>
            </div>
            <div className="destination-location">
              <div className="destination-location-part1">
                <span style={{ fontSize: "34px" }}>✨</span>
              </div>
              <div className="destination-location-part2">
                <h4>AI-Powered Learning</h4>
                <h5>
                  Step into the Future of Travel: AI-Powered Skills for
                  Guaranteed Success in the industry.
                </h5>
              </div>
            </div>
            <div className="destination-location">
              <div className="destination-location-part1">
                <span style={{ fontSize: "34px" }}>🌐</span>
              </div>
              <div className="destination-location-part2">
                <h4>Real-World Experience</h4>
                <h5>
                  Gain practical experience through live projects and industry
                  simulations.
                </h5>
              </div>
            </div>
            <Link to="/contact" className="btn3" style={{ display: "inline-flex", alignItems: "center", justifyContent: "center" }}>
              Apply for Next Batch
            </Link>
          </div>

          <div className="destination-image">
            <img
              src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=900&q=80"
              alt="Team Training Session"
            />
          </div>
        </div>
      </div>

      <div className="placement">
        <div className="placement-part1">
          <h3>From Classroom to Career: 100% Placement, No Exceptions</h3>
          <h4>
            Your Gateway to the Travel Industry: Learn. Master. Get Hired.
            Guaranteed. Personalized Guidance, Global Skills &amp; A
            Future-Proof Travel Career
          </h4>
        </div>
        <div className="placement-part2">
          <div className="placement-boxes">
            <span style={{ fontSize: "38px" }}>✅</span>
            <h4>100%</h4>
            <h5>Job Placement Guarantee</h5>
          </div>
          <div className="placement-boxes">
            <span style={{ fontSize: "38px" }}>🏢</span>
            <h4>200+</h4>
            <h5>Partner Companies</h5>
          </div>
          <div className="placement-boxes">
            <span style={{ fontSize: "38px" }}>₹</span>
            <h4>₹25K+</h4>
            <h5>Average Starting Salary</h5>
          </div>
          <div className="placement-boxes">
            <span style={{ fontSize: "38px" }}>⏱️</span>
            <h4>30</h4>
            <h5>Days to Placement</h5>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Careers;
