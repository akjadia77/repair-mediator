import "./HeroSlider.css";

import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination, Autoplay } from "swiper/modules";

import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";

import slider1 from "../../assets/images/slider1.jpg";
import slider2 from "../../assets/images/slider2.jpg";
import slider3 from "../../assets/images/slider3.jpg";

const slides = [
    {
        image: slider1,
        title: "Professional Electrical Appliance Repairs",
        subtitle:
            "Fast, reliable, and affordable repair services for all home appliances.",
    },
    {
        image: slider2,
        title: "Verified Technicians Near You",
        subtitle:
            "Connect with trusted professionals for AC, Refrigerator, TV, Washing Machine and more.",
    },
    {
        image: slider3,
        title: "Book Your Service in Minutes",
        subtitle:
            "Simple booking process with quality service and customer satisfaction.",
    },
];

function HeroSlider() {
    return (
        <section className="hero">
            <Swiper
                modules={[Navigation, Pagination, Autoplay]}
                navigation
                pagination={{ clickable: true }}
                autoplay={{ delay: 5000 }}
                loop={true}
            >
                {slides.map((slide, index) => (
                    <SwiperSlide key={index}>
                        <div
                            className="slide"
                            style={{
                                backgroundImage: `url(${slide.image})`,
                            }}
                        >
                            <div className="overlay"></div>

                            <div className="container content">
                                <h1>{slide.title}</h1>

                                <p>{slide.subtitle}</p>

                                <div className="hero-buttons">
                                    <a href="#contact" className="btn">
                                        Book Service
                                    </a>

                                    <a href="#services" className="outline-btn">
                                        Our Services
                                    </a>
                                </div>
                            </div>
                        </div>
                    </SwiperSlide>
                ))}
            </Swiper>
        </section>
    );
}

export default HeroSlider;