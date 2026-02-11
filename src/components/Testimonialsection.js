import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Pagination } from "swiper/modules";
import { LazyLoadImage } from "react-lazy-load-image-component";
import "swiper/css";
import "swiper/css/pagination";
import "swiper/css/autoplay";
import "react-lazy-load-image-component/src/effects/blur.css";
import "./Testimonialsection.css";

const testimonials = [
  {
    image: "images/traveler1-min.jpg",
    text: "Our trip was absolutely seamless from start to finish. Every detail was taken care of, and the team was incredibly responsive.",
    name: "Ananya Verma",
  },
  {
    image: "images/traveler2-min.jpg",
    text: "I was amazed at how customized the experience was. We got exactly what we asked for – and even more!",
    name: "Rahul Mehra",
  },
  {
    image: "images/traveler3-min.jpg",
    text: "The booking process was smooth, and we were given so many flexible options. Definitely booking again soon!",
    name: "Sanya Kapoor",
  },
  {
    image: "images/traveler4-min.jpg",
    text: "Excellent service! The team went above and beyond to ensure everything was perfect. Highly recommended.",
    name: "Aman Joshi",
  },
  {
    image: "images/traveler5-min.jpg",
    text: "They helped us plan a beautiful honeymoon. Everything was exactly as promised – we had the best time!",
    name: "Megha Sharma",
  },
];

export default function Testimonialsection() {
  return (
    <section className="testimonial-section" style={{marginBottom:"50px"}}>
      <div className="container">
        <h2 className="section-title" style={{textAlign:"center", paddingTop:"40px"}}>Happy Travelers Say</h2>
        <p className="section-subtitle" style={{marginBottom:"-20px"}}>
          Here’s what our customers say about their unforgettable experiences.
        </p>

        <Swiper
          modules={[Autoplay, Pagination]}
          slidesPerView={1}
          spaceBetween={20}
          autoplay={{ delay: 5000, disableOnInteraction: false }}
          loop
          pagination={{ clickable: true }}
          className="testimonial-swiper"
        >
          {testimonials.map((t, idx) => (
     <SwiperSlide key={idx}>
  <div
    className="testimonial-card"
    style={{ backgroundImage: `url(${t.image})` }}
  >
    <div className="testimonial-overlay">
      <p className="testimonial-text">“{t.text}”</p>
      <p className="name">{t.name}</p>
    </div>
  </div>
</SwiperSlide>

          ))}
        </Swiper>
      </div>
    </section>
  );
}
