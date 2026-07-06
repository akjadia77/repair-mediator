import "./Services.css";

import {
  FaSnowflake,
  FaBlender,
  FaTv,
  FaTint,
  FaCogs,
} from "react-icons/fa";

import { GiWashingMachine } from "react-icons/gi";

const services = [
  {
    icon: <FaSnowflake />,
    title: "AC Repair",
    desc: "Professional installation, servicing and repair of all AC brands.",
  },
  {
    icon: <FaBlender />,
    title: "Refrigerator Repair",
    desc: "Quick diagnosis and repair for refrigerators and freezers.",
  },
  {
    icon: <GiWashingMachine />,
    title: "Washing Machine",
    desc: "Front-load and top-load washing machine repair services.",
  },
  {
    icon: <FaCogs />,
    title: "Microwave Repair",
    desc: "Safe and reliable microwave servicing for all leading brands.",
  },
  {
    icon: <FaTv />,
    title: "LED / Smart TV",
    desc: "Repair and maintenance for LED, LCD and Smart TVs.",
  },
  {
    icon: <FaTint />,
    title: "Water Purifier",
    desc: "RO, UV and water purifier repair and maintenance.",
  },
];

function Services() {
  return (
    <section id="services" className="services" data-aos="fade-up">
      <div className="container">

        <div className="section-title">
          <h5>OUR SERVICES</h5>
          <h2>Repair Services We Offer</h2>
          <p>
            We connect you with trusted professionals for repairing
            all major home appliances.
          </p>
        </div>

        <div className="service-grid">
          {services.map((service, index) => (
            <div className="service-card" key={index}>

              <div className="icon">
                {service.icon}
              </div>

              <h3>{service.title}</h3>

              <p>{service.desc}</p>

            </div>
          ))}
        </div>

      </div>
    </section>
  );
}

export default Services;