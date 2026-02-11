import React, { useState } from 'react';
import Herosection from './Herosection';
import Bestplaces from './Bestplaces';
import Servicesection from './Servicesection';
import CounterSection from './Countersection';
import Hotelandrestaurant from './Hotelandrestaurant';
import Thingstoknow from './Thingstoknow';
import Testimonialsection from './Testimonialsection';
import Queryform from './Queryform';
import { Helmet } from 'react-helmet';

const Home = () => {
  const [searchResults, setSearchResults] = useState(null); // lift state here

  return (
    <>
    <Helmet>
        <title>Dreamznmiiles | Best Tour Packages & Travel Deals</title>
        <meta
          name="description"
          content="Explore Dubai with DreamzNmiiles! Discover exclusive Dubai tour packages, sightseeing tours, luxury experiences, and affordable travel deals. Plan your perfect Dubai trip today."
        />
        <meta
          name="keywords"
          content="Dubai tour packages, Dubai travel deals, Dubai sightseeing tours, DreamznMiles, luxury Dubai trips, affordable Dubai vacations, Dubai travel packages, Dubai holiday packages"
        />
      </Helmet>
      {/* Pass setSearchResults to Herosection */}
      <Herosection onSearch={setSearchResults} />
      
      {/* Pass searchResults to Bestplaces */}
      <Bestplaces searchResults={searchResults} />

      <Servicesection />
      <CounterSection />
      {/* <Hotelandrestaurant /> */}
      <Thingstoknow />
      <Testimonialsection />
      <Queryform/>
    </>
  );
};

export default Home;
