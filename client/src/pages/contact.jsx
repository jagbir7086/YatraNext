import React, { useState } from "react";
import { submitEnquiryApi } from "../services/api";
import "../styles/contact.css";

const Contact = () => {
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    phone: "",
  });
  const [status, setStatus] = useState({ type: "", message: "" });
  const [submitting, setSubmitting] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus({ type: "", message: "" });
    setSubmitting(true);
    try {
      const data = await submitEnquiryApi(formData);
      setStatus({
        type: "success",
        message: data.message || "Enquiry sent successfully!",
      });
      setFormData({ fullName: "", email: "", phone: "" });
    } catch (err) {
      setStatus({
        type: "error",
        message:
          err.response?.data?.message || "Failed to send enquiry. Try again.",
      });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <>
      <div className="contact-page">
        <div className="contact-image" style={{ position: "relative" }}>
          <div className="contact-img">
            <img
              src="https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=1600&q=80"
              alt="Scenic Nature Backdrop"
              style={{ width: "100%", height: "100%", objectFit: "cover", opacity: 0.65 }}
            />
          </div>
          <div className="contact-text">
            <h3>Contact Us</h3>
            <h4>
              Get In Touch for Customised Travel Packages at Special Offers
            </h4>
          </div>
        </div>
      </div>

      <section className="smallboxes">
        <div className="smallboxes1">
          <div className="smallboxes_1">
            <span style={{ fontSize: "42px", marginLeft: "16px" }}>📍</span>
          </div>
          <div className="smallboxes_2">
            <h3>Office Location</h3>
            <h4>
              3rd Floor, Landmark Tower, Plot no-2, South City-1, Ashok Marg,
              Sector 41 Gurugram Haryana 122001
            </h4>
          </div>
        </div>
        <div className="smallboxes1">
          <div className="smallboxes_1">
            <span style={{ fontSize: "42px", marginLeft: "16px" }}>📞</span>
          </div>
          <div className="smallboxes_2">
            <h3>Phone Number</h3>
            <h4>+91 99884-49074</h4>
            <h4>+91 74940-09400</h4>
          </div>
        </div>
        <div className="smallboxes1">
          <div className="smallboxes_1">
            <span style={{ fontSize: "42px", marginLeft: "16px" }}>✉️</span>
          </div>
          <div className="smallboxes_2">
            <h3>Email Address</h3>
            <h4>info@yatranext.com</h4>
            <h4>bookings@yatranext.com</h4>
          </div>
        </div>
      </section>

      <section className="officelocation">
        <div
          className="officelocation1"
          style={{
            width: "700px",
            height: "600px",
            paddingLeft: "20px",
            border: "1px solid black",
          }}
        >
          <iframe
            title="YatraNext Office Location"
            src="https://www.google.com/maps/embed?pb=!1m14!1m12!1m3!1d121078.41731654535!2d73.69267849999999!3d18.497218800000002!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!5e0!3m2!1sen!2sin!4v1785991895675!5m2!1sen!2sin"
            width="600"
            height="700"
            allowFullScreen=""
            loading="lazy"
          />
        </div>
        <form className="officelocation2" onSubmit={handleSubmit}>
          <div className="officelocation2_1">
            <h3>Plan Your Dream Trip</h3>
            <h4>
              Fill out the form below and our travel experts will get back to
              you shortly
            </h4>
          </div>
          <div className="officelocation2_2">
            <label htmlFor="FullName">Full Name</label>
            <input
              type="text"
              id="FullName"
              name="fullName"
              value={formData.fullName}
              onChange={handleChange}
              required
            />
            <label htmlFor="Email">Email</label>
            <input
              type="email"
              id="Email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              required
            />
            <label htmlFor="Phone">Number</label>
            <input
              type="tel"
              id="Phone"
              name="phone"
              value={formData.phone}
              onChange={handleChange}
              required
            />
            {status.message && (
              <p
                style={{
                  marginTop: "12px",
                  color: status.type === "error" ? "#dc2626" : "#16a34a",
                  fontWeight: 600,
                }}
              >
                {status.message}
              </p>
            )}
          </div>
          <div className="officelocation2_3">
            <button type="submit" className="btn4" disabled={submitting}>
              {submitting ? "Sending..." : "Send Enquiry"}
            </button>
          </div>
        </form>
      </section>
    </>
  );
};

export default Contact;
