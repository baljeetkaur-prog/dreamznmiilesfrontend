import React from 'react';
import CountUp from 'react-countup';
import './Countersection.css';
import { FaSmile, FaTags, FaSuitcase, FaUsers, FaGlobeAmericas, FaPlaneDeparture, FaHandshake } from "react-icons/fa";

const CounterSection = () => {
const counters = [
  { number: 120, label: 'Destinations', icon: <FaGlobeAmericas size={32} /> },
  { number: 350, label: 'Tours', icon: <FaPlaneDeparture size={32} /> },
  { number: 5000, label: 'Travelers', icon: <FaUsers size={32} /> },
  { number: 95, label: 'Partners', icon: <FaHandshake size={32} /> },
];

  return (
    <section className="ftco-counter img" id="section-counter">
      <div className="container">
        <div className="row d-flex flex-row flex-wrap">
          <div className="col-md-6 d-flex">
            <div
              className="img d-flex align-self-stretch counter-section-image"
              style={{ backgroundImage: "url('/images/abouthome.jpg')" }}
            ></div>
          </div>
          <div className="col-md-6 pl-md-5 py-5">
            <div className="row justify-content-start pb-3">
              <div className="col-md-12 heading-section">
                <h2 className="mb-4">About Dreamz N Miiles</h2>
                <p>
                 Dreamz n Miiles is a dynamic B2C & B2B travel solutions provider, dedicated to empowering travel agents, tour operators, and corporate partners with comprehensive and cost-effective travel services. With a focus on innovation, reliability, and trust, we act as the backbone for our partners—helping them deliver unforgettable travel experiences to their customers.
                </p>
              </div>
            </div>
            <div className="row">
              {counters.map((counter, i) => (
                <div
                  key={i}
                  className="col-md-6 justify-content-center counter-wrap"
                >
                  <div className="counterblock-18 text-center py-5 bg-light mb-4">
                    <div className="icon mb-2">{counter.icon}</div>
                    <div className="text">
                      <strong className="number counter-number">
                        <CountUp end={counter.number} duration={2} />
                      </strong>
                      <span>{counter.label}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CounterSection;
