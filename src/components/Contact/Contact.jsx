import "./Contact.css";

import {
  FaMapMarkerAlt,
  FaPhoneAlt,
  FaEnvelope,
  FaClock,
} from "react-icons/fa";

function Contact() {
  const handleSubmit = (e) => {
    e.preventDefault();

    const formData = new FormData(e.target);

    const data = Object.fromEntries(formData);

    console.log(data);

    alert("Thank you! We'll contact you soon.");

    e.target.reset();
  };

  return (
    <section id="contact" className="contact" data-aos="fade-up">

      <div className="container">

        <div className="section-title">
          <h5>CONTACT US</h5>
          <h2>Let's Fix Your Appliances</h2>
          <p>
            Need help? Reach out to us and we'll connect you with a verified
            technician near you.
          </p>
        </div>

        <div className="contact-wrapper">

          <div className="contact-info">

            <div className="info-card">
              <FaMapMarkerAlt />
              <div>
                <h4>Address</h4>
                <p>Ahmedabad, Gujarat, India</p>
              </div>
            </div>

            <div className="info-card">
              <FaPhoneAlt />
              <div>
                <h4>Phone</h4>
                <p>+91 98765 43210</p>
              </div>
            </div>

            <div className="info-card">
              <FaEnvelope />
              <div>
                <h4>Email</h4>
                <p>support@electrofix.com</p>
              </div>
            </div>

            <div className="info-card">
              <FaClock />
              <div>
                <h4>Working Hours</h4>
                <p>Mon - Sun : 8:00 AM - 8:00 PM</p>
              </div>
            </div>

          </div>

          <form className="contact-form" onSubmit={handleSubmit}>

            <input
              type="text"
              placeholder="Your Name"
              name="name"
              required
            />

            <input
              type="tel"
              placeholder="Phone Number"
              name="phone"
              required
            />

            <input
              type="email"
              placeholder="Email Address"
              name="email"
              required
            />

            <select name="service" required>
              <option value="">Select Service</option>
              <option>AC Repair</option>
              <option>Refrigerator Repair</option>
              <option>Washing Machine</option>
              <option>Microwave</option>
              <option>Television</option>
              <option>Water Purifier</option>
            </select>

            <textarea
              rows="5"
              placeholder="Describe your problem..."
              name="message"
              required
            ></textarea>

            <button className="btn">
              Send Request
            </button>

          </form>

        </div>

      </div>

    </section>
  );
}

export default Contact;