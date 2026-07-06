import "./About.css";
import aboutImg from "../../assets/images/about-us-bg.jpg";

import {
  FaCheckCircle,
  FaUsers,
  FaTools,
  FaHeadset,
} from "react-icons/fa";

function About() {
  return (
    <section
      id="about"
      className="about"
      data-aos="fade-up"
    >
      <div className="container about-container">

        <div className="about-image">
          <img src={aboutImg} alt="Technician repairing appliance" />
        </div>

        <div className="about-content">

          <h5>ABOUT US</h5>

          <h2>Your Trusted Home Appliance Repair Partner</h2>

          <p>
            ElectroFix connects customers with experienced and verified
            technicians for repairing all major home appliances. Whether it's
            an AC, refrigerator, washing machine, microwave, or television,
            we ensure quick, reliable, and affordable service.
          </p>

          <div className="features">

            <div>
              <FaCheckCircle />
              <span>Verified Technicians</span>
            </div>

            <div>
              <FaCheckCircle />
              <span>Same Day Service</span>
            </div>

            <div>
              <FaCheckCircle />
              <span>Affordable Pricing</span>
            </div>

          </div>

          <div className="stats">

            <div className="stat-card">
              <FaTools />
              <h3>500+</h3>
              <p>Repairs</p>
            </div>

            <div className="stat-card">
              <FaUsers />
              <h3>200+</h3>
              <p>Technicians</p>
            </div>

            <div className="stat-card">
              <FaHeadset />
              <h3>24/7</h3>
              <p>Support</p>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}

export default About;