import React, { useState } from "react";
import './Servicesection.css';
import Masonry from 'react-masonry-css';
import { LazyLoadImage } from "react-lazy-load-image-component";
import "react-lazy-load-image-component/src/effects/blur.css";

const services = [
  {
    title: "Activities",
    desc: "Dive into curated experiences like hiking, kayaking, cultural walks, and local events. Every activity is handpicked to match your interests and destination. Adventure and relaxation — perfectly balanced.",
    img: "/images/activitiesnew.jpg",
  },
  {
    title: "Travel Arrangements",
    desc: "From flights and trains to local cabs, we handle every part of your journey. Enjoy seamless transitions and zero stress — we ensure you arrive on time, every time, with comfort.",
    img: "/images/travelarrangementsnew.png",
  },
  {
    title: "Private Guide",
    desc: "Explore with local experts who bring hidden gems and local stories to life. Avoid tourist traps and connect with culture on a deeper level with your personal travel companion.",
    img: "/images/up1.webp",
  },
  {
    title: "Location Manager",
    desc: "Your dedicated location manager ensures everything runs smoothly on-site — from check-ins to last-minute changes. Think of it as your personal concierge on the ground.",
    img: "/images/up2-min.jpg",
  },
  {
    title: "Visa Assistance",
    desc: "Navigating visa paperwork can be overwhelming — we simplify the process. Our experts guide you step-by-step, ensuring accurate documentation and higher approval chances.",
    img: "/images/visaassistancenew.webp",
  },
  {
    title: "Insurance",
    desc: "Travel with peace of mind. We offer comprehensive coverage for medical, baggage loss, delays, and more — so you're protected wherever your journey takes you.",
    img: "/images/insurancenew.jpg",
  },
  {
    title: "Airport Transfers",
    desc: "Start and end your trip stress-free with punctual, comfortable airport pickups and drop-offs. No waiting, no surge pricing — just smooth transitions.",
    img: "/images/up3-min.jpg",
  },
  {
    title: "Hotel Booking",
    desc: "Handpicked stays across budgets — from boutique gems to luxury resorts. We secure the best rates and ensure every property is guest-reviewed and experience-approved.",
    img: "/images/new1-min.jpg",
  },
  {
    title: "Holiday Packages",
    desc: "Pre-designed travel itineraries that blend sightseeing, leisure, and local flavor. Ideal for families, couples, or solo travelers looking for a no-hassle escape.",
    img: "/images/new22-min.jpeg",
  },
  {
    title: "Event Planning",
    desc: "From destination weddings to corporate offsites and group tours, we handle all logistics. Creative concepts, local vendors, and seamless execution — wherever you go.",
    img: "/images/new33.jpg",
  },
];


const Servicesection = () => {
  const [imagesLoaded, setImagesLoaded] = useState(false);
  const totalImages = services.length;
  let loadedCount = 0;

  const handleImageLoad = () => {
    loadedCount += 1;
    if (loadedCount === totalImages) {
      setImagesLoaded(true);
    }
  };

  return (
    <section className="yatra-gallery-section">
      <div className="container">
        <h2 className="services-heading">Discover Our Exclusive Travel Services</h2>

        {/* Masonry grid container */}
        <div className={`masonry-wrapper ${imagesLoaded ? 'loaded' : ''}`}>
       <Masonry
  breakpointCols={{ default: 3, 1024: 2, 600: 1 }}
  className="my-masonry-grid"
  columnClassName="my-masonry-grid_column"
>
{services.map((service, index) => (
  <div key={index} className="gallery-card">
    <div className="card-image-wrapper">
      <LazyLoadImage
        src={service.img}
        alt={service.title}
        effect="blur"
        className="card-image"
        width="100%"
        afterLoad={() => handleImageLoad(index)}
      />

      {/* Always render overlay, but add class to hide until image loads */}
      <div className={`hover-hint ${imagesLoaded ? 'visible' : ''}`}>Hover for details</div>
      <div className={`card-overlay ${imagesLoaded ? 'visible' : ''}`}>
        <h3 className="card-title">{service.title}</h3>
        <p className="card-desc">{service.desc}</p>
      </div>
    </div>
  </div>
))}

</Masonry>

        </div>
      </div>
    </section>
  );
};

export default Servicesection;