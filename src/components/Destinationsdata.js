const allDestinations = [
 { 
    id: 'Bali-indonesia', 
    images: [
      "/images/destination-1.jpg",
      "/images/indonesia1.jpg",
      "/images/indonesia2.jpg"
    ],
    price: "$950", 
    days: "10 Days Tour", 
    title: "Bali, Indonesia", 
    ratingCount: 215,
    shortDescription: "Discover the enchanting island of Bali, a paradise where vibrant culture meets stunning natural beauty. This comprehensive 10-day guided package takes you through Bali’s iconic temples, lush rice terraces, and pristine beaches. Immerse yourself in traditional Balinese ceremonies, sample authentic local cuisine, and explore bustling markets filled with handcrafted treasures. Relax on world-renowned beaches, experience adventurous water sports, and visit sacred sites such as Uluwatu and Tanah Lot. Whether you seek cultural enrichment, nature exploration, or simply a peaceful getaway, this itinerary offers an unforgettable journey tailored to every traveler’s desires.",
    highlights: [
      "Stay in luxury beachfront resorts",
      "Daily guided excursions",
      "Traditional Balinese dance show",
      "Water sports and leisure time"
    ],
    inclusions: [
      "Round-trip airfare",
      "4-star hotel accommodation",
      "Daily breakfast & 4 dinners",
      "Airport transfers",
      "Guided sightseeing tours"
    ],
    exclusions: [
      "Travel insurance",
      "Personal expenses",
      "Visa fees",
      "Optional excursions"
    ],
itinerary: [
  { 
    day: 1, 
    title: "Arrival in Bali", 
    description: `Arrive at Denpasar Airport where our friendly guide will welcome you. Transfer to your hotel for check-in and some rest. Spend the afternoon at leisure, exploring the hotel facilities or relaxing by the pool. In the evening, enjoy a traditional Balinese dinner at a nearby local restaurant.` 
  },
  { 
    day: 2, 
    title: "Ubud Tour", 
    description: `After breakfast, embark on a scenic tour of Ubud. Visit the famous Tegalalang Rice Terraces for stunning panoramic views and photo opportunities. Explore the Sacred Monkey Forest Sanctuary, where playful macaques roam freely. Stroll through Ubud's traditional markets, known for handcrafted souvenirs, arts, and textiles. Enjoy lunch at a local eatery before returning to your hotel.` 
  },
  { 
    day: 3, 
    title: "Beach Day", 
    description: `Spend a relaxing day at Kuta Beach, one of Bali’s most popular coastal spots. Soak up the sun on the golden sands or take part in optional water sports such as surfing, jet-skiing, or parasailing. The vibrant beach vibe offers cafes and shops along the shoreline. Finish your day with a spectacular sunset view and fresh seafood dinner at a beachside restaurant.` 
  },
  { 
    day: 4, 
    title: "Temple Tour", 
    description: `Visit two of Bali’s iconic temples: Tanah Lot, perched on a rock formation over the sea, famous for its sunset views; and Uluwatu Temple, a cliffside temple with breathtaking ocean vistas. Witness traditional Kecak dance performances at Uluwatu in the evening, followed by a seafood feast at Jimbaran Bay.` 
  },
  { 
    day: 5, 
    title: "Leisure", 
    description: `Enjoy a free day to explore Bali at your own pace. Wander through charming local cafes, try Balinese coffee, or shop in vibrant streets filled with boutiques, handicraft stalls, and art galleries. You may choose to relax at your hotel spa or participate in a yoga class.` 
  },
  { 
    day: 6, 
    title: "Island Excursion", 
    description: `Set off early for a full-day boat trip to Nusa Penida Island. Snorkel in crystal-clear waters, discovering vibrant coral reefs and colorful marine life. Visit famous spots such as Kelingking Beach and Angel's Billabong. Lunch will be served on the island before returning to Bali by late afternoon.` 
  },
  { 
    day: 7, 
    title: "Cultural Experience", 
    description: `Immerse yourself in Balinese culture with a hands-on cooking class, learning to prepare traditional dishes using fresh, local ingredients. Follow this with a Batik painting workshop, where you'll create your own unique fabric design to take home as a souvenir.` 
  },
  { 
    day: 8, 
    title: "Adventure Day", 
    description: `Get your adrenaline pumping with an exciting ATV ride through jungle trails and rice paddies. Later, enjoy a guided jungle trekking experience, spotting exotic plants and wildlife along the way. Finish with a refreshing dip in a natural waterfall.` 
  },
  { 
    day: 9, 
    title: "Shopping & Spa", 
    description: `Spend your morning shopping at trendy boutiques and artisan shops in Seminyak. In the afternoon, indulge in a luxurious spa session featuring traditional Balinese massages and wellness treatments, leaving you refreshed and rejuvenated.` 
  },
  { 
    day: 10, 
    title: "Departure", 
    description: `After breakfast, check out from your hotel and enjoy a final stroll or souvenir shopping. Our representative will assist with your transfer to Denpasar Airport for your onward flight, marking the end of your unforgettable Bali journey.` 
  }
], 
    hotels: [
      { city: "Bali", name: "The Royal Beach Resort", rating: "4-star", nights: 9 }
    ],
    availableDates: ["2025-11-05", "2025-11-12", "2025-12-01"],
    transportation: [
      "Round-trip international flight",
      "AC coach for local transfers"
    ],
    pricing: {
      adult: 950,
      child: 750,
      singleSupplement: 300
    },
 policies: {
  cancellation: [
    "Free cancellation up to 30 days before departure.",
    "50% refund if canceled between 29 to 15 days before departure.",
    "No refund if canceled less than 15 days before departure.",
    "Cancellation must be communicated via email or phone.",
  ],
  payment: [
    "50% deposit required at the time of booking.",
    "Remaining balance must be paid 30 days before travel date.",
    "Payments can be made via bank transfer, credit card, or UPI.",
    "Late payments may result in automatic cancellation of booking.",
  ],
}, 
 termsConditions: [
      "Guest need to carry valid photo ID for each of the family members travelling.",
      "Pre-paid sim cards don’t work in J&K due to security reasons, postpaid connection is must.",
      "Check-in counters will close 3 hours prior to flight departure time.",
      "Extra bed at hotels will be mattresses.",
      "Early check-in/late check-out is subject to availability of rooms.",
      "Prices are subject to change.",
      "In Katra for Pithu/Palki/Pony services Municipal Committee Katra has fixed the rates and they are displayed on the rate card outside their booking office at Banganga.",
      "If someone is overcharging above the listed rates it's up to you how hard you can bargain.",
      "In Srinagar if you are staying at the Houseboat: Shikara Rides are complimentary, do not pay for the same.",
      "It is not mandatory for guests to take ponies in Gulmarg & Pahalgam to visit all important tourist spots.",
      "Vehicle provided will be as per the itinerary and not at disposal; extra charges apply for unscheduled trips.",
      "One room can accommodate maximum 4 passengers (2 adults, 1 extra bed, 1 child without bed).",
      "For houseboats and hotel stays - water scarcity is common, please use water carefully.",
      "For Gulmarg - snow jeep charges and local sports activities are payable directly by guests.",
      "Fixed/buffet meals will be provided at the hotels.",
      "Package rates are subject to change without prior notice.",
      "HTZ reserves the right to change/modify or terminate the offer at any time without prior notice.",
      "In case of unavailability in mentioned hotels, alternate accommodation will be arranged in a similar category hotel.",
      "Government service tax extra.",
      "Covid safety norms to be followed.",
      "Sightseeing to Aru Valley / Beetab Valley / Chandanwari at Pahalgam will be by local taxi union only."
    ],
    location: {
      country: "Indonesia",
      city: "Bali",
      coordinates: { lat: -8.3405, lng: 115.0920 }
    }, 
    activities: [
  {
    name: "Snorkeling at Nusa Penida",
    description: "Explore vibrant coral reefs and swim alongside colorful tropical fish in crystal-clear waters around Nusa Penida. This guided experience includes safety equipment and refreshments.",
    duration: "Half Day",
    location: "Nusa Penida Island",
    included: ["Snorkeling gear", "Guide", "Boat transfers"],
    images: [
      "/images/dubaidest.jpg"
    ]
  },
  {
    name: "Traditional Balinese Dance Show",
    description: "Witness the mesmerizing Kecak and Legong dances performed by local artists in ornate costumes, telling ancient Hindu epics through rhythmic chants and graceful movements.",
    duration: "Evening Show (1.5 hours)",
    location: "Uluwatu Temple Amphitheater",
    included: ["Entry tickets", "Seating"],
    images: [
      "/images/image_4.jpg",
 
    ]
  },
  {
    name: "ATV Jungle Adventure",
    description: "Ride powerful ATVs through muddy jungle trails, lush rice fields, and rural villages, experiencing Bali’s adventurous side in an exhilarating off-road journey.",
    duration: "2 hours",
    location: "Ubud Countryside",
    included: ["ATV rental", "Safety gear", "Guide"],
    images: [
      "/images/testi2.jpg",
    ]
  },
  {
    name: "Balinese Cooking Class",
    description: "Learn to prepare authentic Balinese dishes from scratch using fresh local ingredients, guided by expert chefs. Includes market visit and recipe booklet.",
    duration: "4 hours",
    location: "Ubud",
    included: ["All ingredients", "Chef instructor", "Lunch"],
    images: [
      "/images/testi1.jpg",
    ]
  },
  {
    name: "Tanah Lot Sunset Tour",
    description: "Visit the iconic Tanah Lot temple perched on a rocky outcrop, capturing breathtaking sunset views and learning about its cultural significance from your guide.",
    duration: "Half Day",
    location: "Tanah Lot, Tabanan",
    included: ["Transport", "Entry fees", "Guide"],
    images: [
      "/images/activities.jpg"
    ]
  }
]

  },
 { 
    id: 'Maui-hawaii',
    images: [
      "/images/destination-2.jpg",
      "/images/maui-beach.jpg",
      "/images/maui-waterfall.jpg"
    ],
    price: "$820", 
    days: "8 Days Tour", 
    title: "Maui, Hawaii", 
    ratingCount: 198,
    shortDescription: "Discover Maui’s stunning beaches, lush landscapes, and Hawaiian culture on this 8-day journey.",
    highlights: [
      "Scenic Road to Hana drive",
      "Visit Haleakalā National Park",
      "Traditional Hawaiian luau",
      "Snorkeling at Molokini Crater"
    ],
    inclusions: [
      "Round-trip flights",
      "4-star beachfront hotel",
      "Daily breakfast",
      "Airport-hotel transfers",
      "All sightseeing as per itinerary"
    ],
    exclusions: [
      "Personal expenses",
      "Optional adventure activities",
      "Travel insurance"
    ],
    itinerary: [
      { day: 1, title: "Arrival in Maui", description: "Transfer to hotel, welcome drink, and orientation." },
      { day: 2, title: "Beach Relaxation", description: "Enjoy Kaanapali Beach with optional surfing lessons." },
      { day: 3, title: "Road to Hana", description: "Full-day guided trip along scenic coastal route." },
      { day: 4, title: "Haleakalā Sunrise", description: "Witness sunrise from the summit." },
      { day: 5, title: "Cultural Day", description: "Participate in a Hawaiian luau and hula show." },
      { day: 6, title: "Snorkeling", description: "Snorkel at Molokini Crater with marine life viewing." },
      { day: 7, title: "Leisure", description: "Optional shopping or spa day." },
      { day: 8, title: "Departure", description: "Check-out and transfer to airport." }
    ],
    hotels: [
      { city: "Maui", name: "Sheraton Maui Resort", rating: "4-star", nights: 7 }
    ],
    availableDates: ["2025-10-15", "2025-11-01", "2025-12-10"],
    transportation: [
      "Round-trip flights",
      "AC coach for sightseeing"
    ],
    pricing: {
      adult: 820,
      child: 650,
      singleSupplement: 250
    },
    policies: {
      cancellation: "Free cancellation up to 25 days before departure.",
      payment: "40% deposit on booking, balance 20 days before travel."
    },
    location: {
      country: "USA",
      city: "Maui",
      coordinates: { lat: 20.7984, lng: -156.3319 }
    }
  },
{
  id: 'Santorini-greece',
  images: [
    "/images/destination-3.jpg",
    "/images/santorini-sunset.jpg",
    "/images/santorini-church.jpg"
  ],
  price: "$1,200",
  days: "12 Days Tour",
  title: "Santorini, Greece",
  ratingCount: 243,
  shortDescription: "Explore the whitewashed villages, breathtaking sunsets, and rich history of Santorini with our 12-day guided tour.",
  highlights: [
    "Watch the famous Oia sunset",
    "Sail around the caldera on a catamaran",
    "Guided tour of ancient Akrotiri",
    "Wine tasting at local vineyards",
    "Relax on black and red sand beaches"
  ],
  inclusions: [
    "Round-trip international flights",
    "4-star hotel accommodation",
    "Daily breakfast & 5 dinners",
    "Airport-hotel transfers",
    "All guided tours as per itinerary"
  ],
  exclusions: [
    "Travel insurance",
    "Lunches and some dinners",
    "Personal expenses",
    "Optional activities"
  ],
  itinerary: [
    { day: 1, title: "Arrival in Santorini", description: "Meet and greet at airport, transfer to hotel, and leisure time." },
    { day: 2, title: "Fira Town Tour", description: "Explore Fira’s charming streets, museums, and shops." },
    { day: 3, title: "Oia Sunset", description: "Evening trip to Oia to witness its world-famous sunset." },
    { day: 4, title: "Caldera Cruise", description: "Catamaran cruise with swimming and onboard BBQ." },
    { day: 5, title: "Ancient Akrotiri", description: "Guided archaeological site visit and Red Beach walk." },
    { day: 6, title: "Wine Tasting", description: "Tour of local vineyards with wine samples." },
    { day: 7, title: "Beach Leisure", description: "Relax on Perissa Beach or enjoy optional water sports." },
    { day: 8, title: "Island Hike", description: "Scenic hike from Fira to Oia along the cliff path." },
    { day: 9, title: "Cooking Class", description: "Learn Greek recipes with a local chef." },
    { day: 10, title: "Free Exploration", description: "Shopping or explore nearby villages." },
    { day: 11, title: "Farewell Dinner", description: "Enjoy a sunset dinner overlooking the caldera." },
    { day: 12, title: "Departure", description: "Check-out and airport transfer." }
  ],
  hotels: [
    { city: "Santorini", name: "Santorini Palace Hotel", rating: "4-star", nights: 11 }
  ],
  availableDates: ["2025-09-10", "2025-10-05", "2025-11-15"],
  transportation: [
    "Round-trip international flight",
    "AC coach for local transfers",
    "Ferry transfers between islands if applicable"
  ],
  pricing: {
    adult: 1200,
    child: 950,
    singleSupplement: 350
  },
  policies: {
    cancellation: "Free cancellation up to 30 days before departure.",
    payment: "50% deposit on booking, balance 30 days before travel."
  },
  location: {
    country: "Greece",
    city: "Santorini",
    coordinates: { lat: 36.3932, lng: 25.4615 }
  }
},

{
  id: 'Amalfi-coast-itlay',
  images: [
    "images/destination-4.jpg",
    "images/amalfi-coast-view.jpg",
    "images/amalfi-town.jpg"
  ],
  price: "$1,050",
  days: "9 Days Tour",
  title: "Amalfi Coast, Italy",
  ratingCount: 187,
  shortDescription: "Experience Italy’s stunning Amalfi Coast with scenic drives, charming villages, and world-class Mediterranean cuisine on this 9-day guided tour.",
  highlights: [
    "Scenic drive along the Amalfi coastline",
    "Visit Positano, Amalfi, and Ravello",
    "Boat trip to the island of Capri",
    "Explore lemon groves and taste limoncello",
    "Relax on beautiful pebble beaches"
  ],
  inclusions: [
    "Round-trip international flights",
    "4-star hotel accommodation",
    "Daily breakfast & 4 dinners",
    "Airport-hotel transfers",
    "All guided tours as per itinerary"
  ],
  exclusions: [
    "Travel insurance",
    "Lunches and some dinners",
    "Personal expenses",
    "Optional excursions"
  ],
  itinerary: [
    { day: 1, title: "Arrival in Naples", description: "Meet at Naples airport, transfer to Amalfi Coast hotel, welcome dinner." },
    { day: 2, title: "Positano Tour", description: "Guided walk through colorful streets, beach time, and boutique shopping." },
    { day: 3, title: "Capri Island", description: "Boat trip to Capri with visits to Blue Grotto and Marina Grande." },
    { day: 4, title: "Ravello & Gardens", description: "Visit Villa Rufolo and enjoy panoramic coastal views." },
    { day: 5, title: "Path of the Gods Hike", description: "Scenic hiking trail with dramatic cliffside views." },
    { day: 6, title: "Leisure Day", description: "Optional spa day or local wine-tasting tour." },
    { day: 7, title: "Amalfi Town Tour", description: "Explore Amalfi Cathedral, old town streets, and lemon groves." },
    { day: 8, title: "Sorrento Day Trip", description: "Visit Sorrento’s old town and enjoy a farewell group dinner." },
    { day: 9, title: "Departure", description: "Check-out and transfer to Naples airport." }
  ],
  hotels: [
    { city: "Amalfi Coast", name: "Hotel Luna Convento", rating: "4-star", nights: 8 }
  ],
  availableDates: ["2025-05-15", "2025-09-05", "2025-10-20"],
  transportation: [
    "Round-trip international flight",
    "AC coach for local transfers",
    "Boat transfers for Capri excursion"
  ],
  pricing: {
    adult: 1050,
    child: 850,
    singleSupplement: 300
  },
  policies: {
    cancellation: "Free cancellation up to 30 days before departure.",
    payment: "50% deposit on booking, balance 30 days before travel."
  },
  location: {
    country: "Italy",
    city: "Amalfi Coast",
    coordinates: { lat: 40.6333, lng: 14.6029 }
  }
},
{
  id: 'Kyoto-japan',
  images: [
    "images/destination-5.jpg",
    "images/kyoto-temple.jpg",
    "images/kyoto-garden.jpg"
  ],
  price: "$890",
  days: "7 Days Tour",
  title: "Kyoto, Japan",
  ratingCount: 162,
  shortDescription: "Discover the cultural heart of Japan in Kyoto, with ancient temples, tranquil gardens, traditional tea houses, and vibrant seasonal beauty on this 7-day guided tour.",
  highlights: [
    "Visit the Golden Pavilion (Kinkaku-ji)",
    "Walk through the Arashiyama Bamboo Grove",
    "Explore Fushimi Inari Shrine’s 10,000 torii gates",
    "Experience a traditional tea ceremony",
    "Stroll through historic Gion district"
  ],
  inclusions: [
    "Round-trip international flights",
    "4-star hotel accommodation",
    "Daily breakfast & 3 dinners",
    "Airport-hotel transfers",
    "All guided tours as per itinerary"
  ],
  exclusions: [
    "Travel insurance",
    "Lunches and some dinners",
    "Personal expenses",
    "Optional cultural activities"
  ],
  itinerary: [
    { day: 1, title: "Arrival in Kyoto", description: "Meet at Kansai International Airport, transfer to hotel, welcome dinner." },
    { day: 2, title: "Golden Pavilion & Zen Gardens", description: "Visit Kinkaku-ji and Ryoan-ji Temple’s famous rock garden." },
    { day: 3, title: "Arashiyama Bamboo Grove", description: "Explore the bamboo forest, Tenryu-ji Temple, and Monkey Park." },
    { day: 4, title: "Fushimi Inari Shrine", description: "Walk through thousands of vibrant red torii gates." },
    { day: 5, title: "Tea Ceremony & Gion", description: "Experience a traditional tea ceremony and explore Kyoto’s geisha district." },
    { day: 6, title: "Leisure Day", description: "Optional Nara day trip or shopping in Nishiki Market." },
    { day: 7, title: "Departure", description: "Check-out and transfer to Kansai International Airport." }
  ],
  hotels: [
    { city: "Kyoto", name: "Kyoto Century Hotel", rating: "4-star", nights: 6 }
  ],
  availableDates: ["2025-04-10", "2025-10-15", "2025-11-05"],
  transportation: [
    "Round-trip international flight",
    "AC coach for local transfers",
    "Train transfer for optional day trips"
  ],
  pricing: {
    adult: 890,
    child: 720,
    singleSupplement: 250
  },
  policies: {
    cancellation: "Free cancellation up to 30 days before departure.",
    payment: "50% deposit on booking, balance 30 days before travel."
  },
  location: {
    country: "Japan",
    city: "Kyoto",
    coordinates: { lat: 35.0116, lng: 135.7681 }
  }
},
{
  id: 'Queenstown-newzealand',
  images: [
    "images/destination-6.jpg",
    "images/queenstown-lake.jpg",
    "images/queenstown-mountains.jpg"
  ],
  price: "$1,100",
  days: "11 Days Tour",
  title: "Queenstown, New Zealand",
  ratingCount: 209,
  shortDescription: "Embark on an 11-day adventure in Queenstown, the adventure capital of the world, with stunning alpine landscapes, crystal-clear lakes, and thrilling outdoor experiences.",
  highlights: [
    "Cruise on the iconic Milford Sound",
    "Ride the Skyline Gondola for panoramic views",
    "Jet boating on the Shotover River",
    "Wine tasting in Central Otago",
    "Day trip to Arrowtown historic gold mining village"
  ],
  inclusions: [
    "Round-trip international flights",
    "4-star hotel accommodation",
    "Daily breakfast & 5 dinners",
    "Airport-hotel transfers",
    "All guided tours and activities as per itinerary"
  ],
  exclusions: [
    "Travel insurance",
    "Lunches and some dinners",
    "Personal expenses",
    "Optional extreme sports (bungy jumping, skydiving, etc.)"
  ],
  itinerary: [
    { day: 1, title: "Arrival in Queenstown", description: "Meet at Queenstown Airport, transfer to hotel, welcome dinner." },
    { day: 2, title: "City Orientation & Skyline Gondola", description: "Guided tour of Queenstown followed by gondola ride and hilltop views." },
    { day: 3, title: "Milford Sound Day Trip", description: "Scenic coach and cruise through Fiordland National Park." },
    { day: 4, title: "Shotover Jet Boating", description: "Thrilling high-speed jet boat experience." },
    { day: 5, title: "Central Otago Wine Tour", description: "Visit top vineyards and sample local wines." },
    { day: 6, title: "Arrowtown & Lakeside Walks", description: "Explore gold rush history and stroll along Lake Wakatipu." },
    { day: 7, title: "Adventure Day", description: "Optional bungy jumping, skydiving, or mountain biking." },
    { day: 8, title: "Lake Cruise & Farm Experience", description: "Cruise to Walter Peak High Country Farm with BBQ lunch." },
    { day: 9, title: "Hiking Day", description: "Choose from trails like Ben Lomond or Queenstown Hill." },
    { day: 10, title: "Leisure & Shopping", description: "Free day for relaxation or last-minute souvenirs." },
    { day: 11, title: "Departure", description: "Check-out and transfer to Queenstown Airport." }
  ],
  hotels: [
    { city: "Queenstown", name: "Heritage Queenstown Hotel", rating: "4-star", nights: 10 }
  ],
  availableDates: ["2025-02-20", "2025-11-10", "2025-12-05"],
  transportation: [
    "Round-trip international flight",
    "AC coach for local transfers",
    "Scenic cruise transfers for Milford Sound excursion"
  ],
  pricing: {
    adult: 1100,
    child: 880,
    singleSupplement: 320
  },
  policies: {
    cancellation: "Free cancellation up to 30 days before departure.",
    payment: "50% deposit on booking, balance 30 days before travel."
  },
  location: {
    country: "New Zealand",
    city: "Queenstown",
    coordinates: { lat: -45.0312, lng: 168.6626 }
  }
},
{
  id: 'cape-town-south-africa',
  images: [
    "images/destination-7.jpg",
    "images/cape-town-mountain.jpg",
    "images/cape-town-beach.jpg"
  ],
  price: "$980",
  days: "8 Days Tour",
  title: "Cape Town, South Africa",
  ratingCount: 174,
  shortDescription: "Discover Cape Town’s breathtaking landscapes, rich history, vibrant culture, and world-class cuisine on this 8-day guided tour at the tip of Africa.",
  highlights: [
    "Ride the cable car up Table Mountain",
    "Explore the Cape Peninsula and Cape Point",
    "Visit the historic Robben Island",
    "Tour the colorful Bo-Kaap neighborhood",
    "Enjoy wine tasting in Stellenbosch"
  ],
  inclusions: [
    "Round-trip international flights",
    "4-star hotel accommodation",
    "Daily breakfast & 4 dinners",
    "Airport-hotel transfers",
    "All guided tours and entrance fees as per itinerary"
  ],
  exclusions: [
    "Travel insurance",
    "Lunches and some dinners",
    "Personal expenses",
    "Optional safari extensions"
  ],
  itinerary: [
    { day: 1, title: "Arrival in Cape Town", description: "Meet at Cape Town International Airport, transfer to hotel, welcome dinner." },
    { day: 2, title: "Table Mountain & City Tour", description: "Ride the cable car to the summit and explore key city landmarks." },
    { day: 3, title: "Cape Peninsula Tour", description: "Drive along Chapman’s Peak to Cape Point and visit Boulders Beach penguin colony." },
    { day: 4, title: "Robben Island", description: "Ferry ride to historic prison where Nelson Mandela was held." },
    { day: 5, title: "Stellenbosch Wine Tour", description: "Enjoy tastings at award-winning vineyards in the Cape Winelands." },
    { day: 6, title: "Bo-Kaap & Markets", description: "Explore colorful streets, spice markets, and artisan stalls." },
    { day: 7, title: "Leisure Day", description: "Optional activities: shark cage diving, beach day, or township tour." },
    { day: 8, title: "Departure", description: "Check-out and transfer to Cape Town International Airport." }
  ],
  hotels: [
    { city: "Cape Town", name: "The Commodore Hotel", rating: "4-star", nights: 7 }
  ],
  availableDates: ["2025-03-15", "2025-09-12", "2025-12-01"],
  transportation: [
    "Round-trip international flight",
    "AC coach for local transfers",
    "Ferry transfers for Robben Island excursion"
  ],
  pricing: {
    adult: 980,
    child: 790,
    singleSupplement: 280
  },
  policies: {
    cancellation: "Free cancellation up to 30 days before departure.",
    payment: "50% deposit on booking, balance 30 days before travel."
  },
  location: {
    country: "South Africa",
    city: "Cape Town",
    coordinates: { lat: -33.9249, lng: 18.4241 }
  }
},
{
  id: 'Banff-canada',
  images: [
    "images/destination-8.jpg",
    "images/banff-lake.jpg",
    "images/banff-mountains.jpg"
  ],
  price: "$1,300",
  days: "13 Days Tour",
  title: "Banff, Canada",
  ratingCount: 221,
  shortDescription: "Experience the natural wonders of Banff and the Canadian Rockies over 13 unforgettable days, exploring turquoise lakes, alpine peaks, and charming mountain towns.",
  highlights: [
    "Cruise on Lake Minnewanka",
    "Visit the turquoise waters of Lake Louise",
    "Ride the Banff Gondola to Sulphur Mountain",
    "Hike in Banff and Jasper National Parks",
    "Explore the Icefields Parkway and Athabasca Glacier"
  ],
  inclusions: [
    "Round-trip international flights",
    "4-star hotel accommodation",
    "Daily breakfast & 6 dinners",
    "Airport-hotel transfers",
    "All guided tours and park entrance fees as per itinerary"
  ],
  exclusions: [
    "Travel insurance",
    "Lunches and some dinners",
    "Personal expenses",
    "Optional activities such as helicopter tours"
  ],
  itinerary: [
    { day: 1, title: "Arrival in Calgary", description: "Meet at Calgary International Airport, transfer to Banff, welcome dinner." },
    { day: 2, title: "Banff Town & Gondola Ride", description: "Explore Banff Avenue and enjoy panoramic views from Sulphur Mountain." },
    { day: 3, title: "Lake Louise & Moraine Lake", description: "Visit two of the Rockies’ most iconic lakes." },
    { day: 4, title: "Yoho National Park", description: "Discover Emerald Lake, Natural Bridge, and Takakkaw Falls." },
    { day: 5, title: "Icefields Parkway & Glacier Adventure", description: "Travel one of the world’s most scenic highways and ride an Ice Explorer on Athabasca Glacier." },
    { day: 6, title: "Jasper National Park", description: "Sightseeing and wildlife spotting in Jasper." },
    { day: 7, title: "Maligne Lake Cruise", description: "Boat ride to Spirit Island." },
    { day: 8, title: "Hiking Day", description: "Guided hike through scenic alpine trails." },
    { day: 9, title: "Wildlife Safari", description: "Evening drive to spot elk, bears, and other wildlife." },
    { day: 10, title: "Kootenay National Park", description: "Explore Marble Canyon and hot springs." },
    { day: 11, title: "Leisure Day in Banff", description: "Optional canoeing or spa relaxation." },
    { day: 12, title: "Canmore & Surroundings", description: "Visit charming nearby mountain town." },
    { day: 13, title: "Departure", description: "Check-out and transfer to Calgary International Airport." }
  ],
  hotels: [
    { city: "Banff", name: "Banff Park Lodge Resort", rating: "4-star", nights: 12 }
  ],
  availableDates: ["2025-06-05", "2025-08-20", "2025-09-10"],
  transportation: [
    "Round-trip international flight",
    "AC coach for local transfers",
    "Cruise transfers for Lake Minnewanka and Maligne Lake"
  ],
  pricing: {
    adult: 1300,
    child: 1040,
    singleSupplement: 350
  },
  policies: {
    cancellation: "Free cancellation up to 30 days before departure.",
    payment: "50% deposit on booking, balance 30 days before travel."
  },
  location: {
    country: "Canada",
    city: "Banff",
    coordinates: { lat: 51.1784, lng: -115.5708 }
  }
},
{
  id: 'Phuket-thailand',
  images: [
    "images/destination-9.jpg",
    "images/phuket-beach.jpg",
    "images/phuket-market.jpg"
  ],
  price: "$870",
  days: "6 Days Tour",
  title: "Phuket, Thailand",
  ratingCount: 145,
  shortDescription: "Relax on golden beaches, explore vibrant night markets, and sail to stunning tropical islands on this 6-day getaway to Thailand’s most famous island paradise.",
  highlights: [
    "Speedboat tour to Phi Phi Islands",
    "Relax on Patong, Kata, and Karon beaches",
    "Explore Phuket Old Town’s colorful streets",
    "Visit the Big Buddha and Wat Chalong temple",
    "Enjoy Thai street food at night markets"
  ],
  inclusions: [
    "Round-trip international flights",
    "4-star beach resort accommodation",
    "Daily breakfast & 2 dinners",
    "Airport-hotel transfers",
    "All guided tours and entrance fees as per itinerary"
  ],
  exclusions: [
    "Travel insurance",
    "Lunches and some dinners",
    "Personal expenses",
    "Optional scuba diving or parasailing"
  ],
  itinerary: [
    { day: 1, title: "Arrival in Phuket", description: "Meet at Phuket International Airport, transfer to hotel, welcome dinner." },
    { day: 2, title: "Phuket City & Cultural Tour", description: "Visit Big Buddha, Wat Chalong, and explore Phuket Old Town." },
    { day: 3, title: "Phi Phi Islands Tour", description: "Full-day speedboat trip with snorkeling and beach time." },
    { day: 4, title: "Beach Leisure Day", description: "Relax on Patong or Kata Beach, optional water sports." },
    { day: 5, title: "Market & Street Food Tour", description: "Evening exploration of Phuket’s night markets and local delicacies." },
    { day: 6, title: "Departure", description: "Check-out and transfer to Phuket International Airport." }
  ],
  hotels: [
    { city: "Phuket", name: "Phuket Graceland Resort & Spa", rating: "4-star", nights: 5 }
  ],
  availableDates: ["2025-01-18", "2025-05-12", "2025-11-08"],
  transportation: [
    "Round-trip international flight",
    "AC coach for local transfers",
    "Speedboat transfers for island tours"
  ],
  pricing: {
    adult: 870,
    child: 695,
    singleSupplement: 240
  },
  policies: {
    cancellation: "Free cancellation up to 30 days before departure.",
    payment: "50% deposit on booking, balance 30 days before travel."
  },
  location: {
    country: "Thailand",
    city: "Phuket",
    coordinates: { lat: 7.8804, lng: 98.3923 }
  }
},
{
  id: 'Dubai-uae',
  images: [
    "images/destination-10.jpg",
    "images/dubai-burj.jpg",
    "images/dubai-desert.jpg"
  ],
  price: "$1,150",
  days: "10 Days Tour",
  title: "Dubai, UAE",
  ratingCount: 190,
  shortDescription: "Experience the futuristic skyline, luxury shopping, golden deserts, and vibrant culture of Dubai on this 10-day adventure in the heart of the UAE.",
  highlights: [
    "Visit the iconic Burj Khalifa observation deck",
    "Desert safari with dune bashing and BBQ dinner",
    "Cruise along Dubai Marina on a luxury dhow",
    "Explore traditional souks and spice markets",
    "Day trip to Abu Dhabi including Sheikh Zayed Grand Mosque"
  ],
  inclusions: [
    "Round-trip international flights",
    "4-star hotel accommodation",
    "Daily breakfast & 3 dinners",
    "Airport-hotel transfers",
    "All guided tours and entrance fees as per itinerary"
  ],
  exclusions: [
    "Travel insurance",
    "Lunches and some dinners",
    "Personal expenses",
    "Optional skydiving over Palm Jumeirah"
  ],
  itinerary: [
    { day: 1, title: "Arrival in Dubai", description: "Meet at Dubai International Airport, transfer to hotel, welcome dinner." },
    { day: 2, title: "City Tour & Burj Khalifa", description: "Visit key landmarks including Burj Khalifa, Dubai Mall, and Dubai Fountain." },
    { day: 3, title: "Desert Safari", description: "Enjoy dune bashing, camel rides, and traditional entertainment under the stars." },
    { day: 4, title: "Dubai Marina & Palm Jumeirah", description: "Scenic tour of the Marina and Atlantis The Palm." },
    { day: 5, title: "Abu Dhabi Day Trip", description: "Visit Sheikh Zayed Grand Mosque, Corniche, and Emirates Palace." },
    { day: 6, title: "Shopping & Souks", description: "Explore the Gold Souk, Spice Souk, and luxury malls." },
    { day: 7, title: "Cultural Dubai", description: "Visit Al Fahidi Historical District and Dubai Museum." },
    { day: 8, title: "Leisure Day", description: "Optional activities like skydiving or a beach day at JBR." },
    { day: 9, title: "Dhow Cruise Dinner", description: "Evening cruise with buffet dinner along Dubai Marina." },
    { day: 10, title: "Departure", description: "Check-out and transfer to Dubai International Airport." }
  ],
  hotels: [
    { city: "Dubai", name: "Millennium Plaza Downtown Hotel", rating: "4-star", nights: 9 }
  ],
  availableDates: ["2025-02-10", "2025-06-18", "2025-11-20"],
  transportation: [
    "Round-trip international flight",
    "AC coach for local transfers",
    "4x4 vehicles for desert safari"
  ],
  pricing: {
    adult: 1150,
    child: 920,
    singleSupplement: 300
  },
  policies: {
    cancellation: "Free cancellation up to 30 days before departure.",
    payment: "50% deposit on booking, balance 30 days before travel."
  },
  location: {
    country: "United Arab Emirates",
    city: "Dubai",
    coordinates: { lat: 25.2048, lng: 55.2708 }
  }
},
{
  id: 'Siem-reap-cambodia',
  images: [
    "images/destination-11.jpg",
    "images/siemreap-angkor.jpg",
    "images/siemreap-temple.jpg"
  ],
  price: "$780",
  days: "5 Days Tour",
  title: "Siem Reap, Cambodia",
  ratingCount: 133,
  shortDescription: "Uncover the ancient wonders of Angkor Wat, serene countryside, and rich Khmer culture on this 5-day guided journey through Siem Reap.",
  highlights: [
    "Explore the UNESCO-listed Angkor Wat at sunrise",
    "Visit the Bayon Temple with its iconic smiling faces",
    "Discover Ta Prohm, the jungle temple featured in Tomb Raider",
    "Experience a traditional Apsara dance performance",
    "Cruise on Tonlé Sap Lake to floating villages"
  ],
  inclusions: [
    "Round-trip international flights",
    "4-star hotel accommodation",
    "Daily breakfast & 2 dinners",
    "Airport-hotel transfers",
    "All guided tours and entrance fees as per itinerary"
  ],
  exclusions: [
    "Travel insurance",
    "Lunches and some dinners",
    "Personal expenses",
    "Optional Cambodian cooking class"
  ],
  itinerary: [
    { day: 1, title: "Arrival in Siem Reap", description: "Meet at Siem Reap International Airport, transfer to hotel, welcome dinner." },
    { day: 2, title: "Angkor Wat & Angkor Thom", description: "Sunrise at Angkor Wat followed by exploration of Angkor Thom and Bayon Temple." },
    { day: 3, title: "Ta Prohm & Banteay Srei", description: "Visit the tree-root-covered Ta Prohm and the intricately carved Banteay Srei temple." },
    { day: 4, title: "Tonlé Sap Lake", description: "Boat ride to see floating villages and learn about local life." },
    { day: 5, title: "Departure", description: "Free time for shopping before transfer to Siem Reap International Airport." }
  ],
  hotels: [
    { city: "Siem Reap", name: "Somadevi Angkor Resort & Spa", rating: "4-star", nights: 4 }
  ],
  availableDates: ["2025-01-20", "2025-07-15", "2025-11-05"],
  transportation: [
    "Round-trip international flight",
    "AC coach for local transfers",
    "Boat transfers on Tonlé Sap Lake"
  ],
  pricing: {
    adult: 780,
    child: 640,
    singleSupplement: 220
  },
  policies: {
    cancellation: "Free cancellation up to 30 days before departure.",
    payment: "50% deposit on booking, balance 30 days before travel."
  },
  location: {
    country: "Cambodia",
    city: "Siem Reap",
    coordinates: { lat: 13.3633, lng: 103.8564 }
  }
},
{
  id: 'Paris-france',
  images: [
    "images/destination-12.jpg",
    "images/paris-eiffel.jpg",
    "images/paris-louvre.jpg"
  ],
  price: "$1,250",
  days: "12 Days Tour",
  title: "Paris, France",
  ratingCount: 320,
  shortDescription: "Experience the romance, history, and charm of Paris on this 12-day journey through iconic landmarks, world-class museums, and enchanting neighborhoods.",
  highlights: [
    "Visit the Eiffel Tower and enjoy panoramic city views",
    "Explore the Louvre Museum and its masterpieces",
    "Cruise along the River Seine at sunset",
    "Wander through Montmartre and see the Sacré-Cœur Basilica",
    "Day trip to the Palace of Versailles"
  ],
  inclusions: [
    "Round-trip international flights",
    "4-star hotel accommodation",
    "Daily breakfast & 5 dinners",
    "Airport-hotel transfers",
    "All guided tours and entrance fees as per itinerary"
  ],
  exclusions: [
    "Travel insurance",
    "Lunches and some dinners",
    "Personal expenses",
    "Optional excursions to Champagne region or Disneyland Paris"
  ],
  itinerary: [
    { day: 1, title: "Arrival in Paris", description: "Meet at Charles de Gaulle Airport, transfer to hotel, welcome dinner." },
    { day: 2, title: "Eiffel Tower & Seine Cruise", description: "Guided visit to the Eiffel Tower followed by a scenic Seine River cruise." },
    { day: 3, title: "The Louvre & Historic Center", description: "Explore the Louvre, Notre-Dame Cathedral, and Latin Quarter." },
    { day: 4, title: "Montmartre", description: "Walk through the artistic quarter, visit Sacré-Cœur, and enjoy local cafés." },
    { day: 5, title: "Versailles Day Trip", description: "Tour the opulent Palace of Versailles and gardens." },
    { day: 6, title: "Museums & Shopping", description: "Optional visits to Musée d’Orsay and Galeries Lafayette." },
    { day: 7, title: "Free Day", description: "Explore Paris at your own pace or join optional tours." },
    { day: 8, title: "Champagne Region (Optional)", description: "Optional full-day excursion with tastings in Reims and Épernay." },
    { day: 9, title: "Marais District", description: "Discover boutique shops, historic squares, and Parisian bakeries." },
    { day: 10, title: "Disneyland Paris (Optional)", description: "Enjoy a magical day at Disneyland Paris." },
    { day: 11, title: "Final Day in Paris", description: "Relax, shop, or visit your favorite spots one last time." },
    { day: 12, title: "Departure", description: "Check-out and transfer to Charles de Gaulle Airport." }
  ],
  hotels: [
    { city: "Paris", name: "Hôtel Le Littré", rating: "4-star", nights: 11 }
  ],
  availableDates: ["2025-04-10", "2025-08-18", "2025-12-20"],
  transportation: [
    "Round-trip international flight",
    "AC coach for local transfers",
    "Train transfers for day trips"
  ],
  pricing: {
    adult: 1250,
    child: 990,
    singleSupplement: 350
  },
  policies: {
    cancellation: "Free cancellation up to 30 days before departure.",
    payment: "50% deposit on booking, balance 30 days before travel."
  },
  location: {
    country: "France",
    city: "Paris",
    coordinates: { lat: 48.8566, lng: 2.3522 }
  }
},
{
  id: 'Barcelona-spain',
  images: [
    "images/spain.jpg",
    "images/barcelona-sagrada.jpg",
    "images/barcelona-beach.jpg"
  ],
  price: "$1,050",
  days: "9 Days Tour",
  title: "Barcelona, Spain",
  ratingCount: 210,
  shortDescription: "Immerse yourself in Barcelona’s vibrant culture, stunning architecture, golden beaches, and world-famous cuisine on this 9-day Spanish getaway.",
  highlights: [
    "Marvel at Gaudí’s masterpiece, the Sagrada Família",
    "Stroll down the iconic Las Ramblas",
    "Explore the colorful Park Güell",
    "Relax on Barceloneta Beach",
    "Discover the Gothic Quarter’s medieval streets"
  ],
  inclusions: [
    "Round-trip international flights",
    "4-star hotel accommodation",
    "Daily breakfast & 3 dinners",
    "Airport-hotel transfers",
    "All guided tours and entrance fees as per itinerary"
  ],
  exclusions: [
    "Travel insurance",
    "Lunches and some dinners",
    "Personal expenses",
    "Optional day trip to Montserrat Monastery"
  ],
  itinerary: [
    { day: 1, title: "Arrival in Barcelona", description: "Meet at El Prat Airport, transfer to hotel, welcome dinner." },
    { day: 2, title: "Sagrada Família & City Highlights", description: "Guided visit to Sagrada Família, Passeig de Gràcia, and Casa Batlló." },
    { day: 3, title: "Park Güell & Gràcia District", description: "Tour Gaudí’s whimsical park and explore charming local streets." },
    { day: 4, title: "Gothic Quarter & Picasso Museum", description: "Discover medieval lanes and visit the famous Picasso Museum." },
    { day: 5, title: "Beach Day at Barceloneta", description: "Relax on the beach or enjoy water sports." },
    { day: 6, title: "Montserrat Monastery (Optional)", description: "Optional day trip to the mountain monastery and scenic trails." },
    { day: 7, title: "Food & Tapas Tour", description: "Taste traditional Catalan dishes in a guided culinary experience." },
    { day: 8, title: "Free Day", description: "Explore Barcelona at your own pace or go shopping." },
    { day: 9, title: "Departure", description: "Check-out and transfer to El Prat Airport." }
  ],
  hotels: [
    { city: "Barcelona", name: "Hotel Barcelona Center", rating: "4-star", nights: 8 }
  ],
  availableDates: ["2025-05-10", "2025-09-15", "2025-11-05"],
  transportation: [
    "Round-trip international flight",
    "AC coach for local transfers",
    "Metro passes for city transport"
  ],
  pricing: {
    adult: 1050,
    child: 850,
    singleSupplement: 300
  },
  policies: {
    cancellation: "Free cancellation up to 30 days before departure.",
    payment: "50% deposit on booking, balance 30 days before travel."
  },
  location: {
    country: "Spain",
    city: "Barcelona",
    coordinates: { lat: 41.3851, lng: 2.1734 }
  }
},
{
  id: 'Maldives',
  images: [
    "images/maldives.webp",
    "images/maldives-beach.jpg",
    "images/maldives-overwater.jpg"
  ],
  price: "$1,400",
  days: "14 Days Tour",
  title: "Maldives",
  ratingCount: 280,
  shortDescription: "Indulge in pure paradise with crystal-clear waters, white sandy beaches, and luxurious overwater villas on this 14-day Maldivian escape.",
  highlights: [
    "Stay in a luxury overwater villa",
    "Snorkel and dive among vibrant coral reefs",
    "Enjoy private sandbank picnics",
    "Sunset dolphin-watching cruise",
    "Traditional Maldivian cultural evening"
  ],
  inclusions: [
    "Round-trip international flights",
    "5-star resort accommodation",
    "All-inclusive meals and drinks",
    "Speedboat or seaplane transfers",
    "Snorkeling equipment and selected water activities"
  ],
  exclusions: [
    "Travel insurance",
    "Spa treatments",
    "Premium alcoholic beverages",
    "Optional excursions such as deep-sea fishing or private yacht rentals"
  ],
  itinerary: [
    { day: 1, title: "Arrival in Maldives", description: "Meet at Velana International Airport, transfer by speedboat or seaplane to resort." },
    { day: 2, title: "Relaxation & Beach Time", description: "Unwind on pristine beaches and enjoy resort facilities." },
    { day: 3, title: "Snorkeling Adventure", description: "Guided snorkeling trip to nearby coral reefs." },
    { day: 4, title: "Island Hopping", description: "Visit local islands and experience Maldivian culture." },
    { day: 5, title: "Sunset Dolphin Cruise", description: "Cruise into the horizon while spotting playful dolphins." },
    { day: 6, title: "Leisure Day", description: "Optional spa treatments or water sports." },
    { day: 7, title: "Private Sandbank Picnic", description: "Enjoy a gourmet meal on a secluded sandbank." },
    { day: 8, title: "Underwater Diving Experience", description: "Optional dive session with professional instructors." },
    { day: 9, title: "Cultural Night", description: "Traditional Maldivian music, dance, and cuisine." },
    { day: 10, title: "Water Sports Day", description: "Kayaking, paddleboarding, or windsurfing." },
    { day: 11, title: "Fishing Experience", description: "Try handline or deep-sea fishing." },
    { day: 12, title: "Leisure Day", description: "Relax in your villa or enjoy resort activities." },
    { day: 13, title: "Spa & Wellness Day", description: "Indulge in massages and wellness treatments." },
    { day: 14, title: "Departure", description: "Check-out and transfer to Velana International Airport." }
  ],
  hotels: [
    { city: "Maldives Islands", name: "Baros Maldives Resort", rating: "5-star", nights: 13 }
  ],
  availableDates: ["2025-02-20", "2025-06-15", "2025-11-10"],
  transportation: [
    "Round-trip international flight",
    "Speedboat or seaplane transfers"
  ],
  pricing: {
    adult: 1400,
    child: 1100,
    singleSupplement: 500
  },
  policies: {
    cancellation: "Free cancellation up to 45 days before departure.",
    payment: "50% deposit on booking, balance 45 days before travel."
  },
  location: {
    country: "Maldives",
    city: "Male (arrival point)",
    coordinates: { lat: 4.1755, lng: 73.5093 }
  }
},
{
  id: 'Istanbul-turkey',
  images: [
    "images/turkey.jpg",
    "images/istanbul-hagia.jpg",
    "images/istanbul-bazaar.jpg"
  ],
  price: "$920",
  days: "8 Days Tour",
  title: "Istanbul, Turkey",
  ratingCount: 170,
  shortDescription: "Immerse yourself in Istanbul’s blend of East and West, from ancient palaces and mosques to bustling bazaars and scenic Bosphorus cruises on this 8-day adventure.",
  highlights: [
    "Visit the Hagia Sophia and Blue Mosque",
    "Explore the opulent Topkapi Palace",
    "Cruise along the Bosphorus Strait",
    "Wander through the Grand Bazaar",
    "Discover the Spice Bazaar’s exotic flavors"
  ],
  inclusions: [
    "Round-trip international flights",
    "4-star hotel accommodation",
    "Daily breakfast & 3 dinners",
    "Airport-hotel transfers",
    "All guided tours and entrance fees as per itinerary"
  ],
  exclusions: [
    "Travel insurance",
    "Lunches and some dinners",
    "Personal expenses",
    "Optional hot air balloon trip in Cappadocia (if extended)"
  ],
  itinerary: [
    { day: 1, title: "Arrival in Istanbul", description: "Meet at Istanbul Airport, transfer to hotel, welcome dinner." },
    { day: 2, title: "Old City Tour", description: "Visit Hagia Sophia, Blue Mosque, and Hippodrome." },
    { day: 3, title: "Topkapi Palace & Grand Bazaar", description: "Explore the palace’s treasures and shop at the bazaar." },
    { day: 4, title: "Bosphorus Cruise", description: "Enjoy a scenic cruise between Europe and Asia." },
    { day: 5, title: "Spice Bazaar & Suleymaniye Mosque", description: "Sample local delicacies and visit the historic mosque." },
    { day: 6, title: "Asian Side of Istanbul", description: "Discover Kadikoy and Üsküdar districts." },
    { day: 7, title: "Leisure Day", description: "Optional excursions to Cappadocia or Princes’ Islands." },
    { day: 8, title: "Departure", description: "Check-out and transfer to Istanbul Airport." }
  ],
  hotels: [
    { city: "Istanbul", name: "Hotel Yasmak Sultan", rating: "4-star", nights: 7 }
  ],
  availableDates: ["2025-04-10", "2025-07-18", "2025-10-05"],
  transportation: [
    "Round-trip international flight",
    "AC coach for local transfers",
    "Bosphorus cruise boat"
  ],
  pricing: {
    adult: 920,
    child: 730,
    singleSupplement: 250
  },
  policies: {
    cancellation: "Free cancellation up to 30 days before departure.",
    payment: "50% deposit on booking, balance 30 days before travel."
  },
  location: {
    country: "Turkey",
    city: "Istanbul",
    coordinates: { lat: 41.0082, lng: 28.9784 }
  }
},
{
  id: 'Prague-czech-republic',
  images: [
    "images/crepublic.jpg",
    "images/prague-castle.jpg",
    "images/prague-oldtown.jpg"
  ],
  price: "$990",
  days: "8 Days Tour",
  title: "Prague, Czech Republic",
  ratingCount: 158,
  shortDescription: "Experience Prague’s timeless charm on this 8-day tour, from its Gothic cathedrals and medieval lanes to vibrant markets and the iconic Charles Bridge.",
  highlights: [
    "Tour Prague Castle and St. Vitus Cathedral",
    "Walk across the historic Charles Bridge",
    "Explore Old Town Square and Astronomical Clock",
    "Cruise on the Vltava River",
    "Visit the colorful Lesser Town (Mala Strana)"
  ],
  inclusions: [
    "Round-trip international flights",
    "4-star hotel accommodation",
    "Daily breakfast & 3 dinners",
    "Airport-hotel transfers",
    "All guided tours and entrance fees as per itinerary"
  ],
  exclusions: [
    "Travel insurance",
    "Lunches and some dinners",
    "Personal expenses",
    "Optional day trip to Český Krumlov"
  ],
  itinerary: [
    { day: 1, title: "Arrival in Prague", description: "Meet at Václav Havel Airport, transfer to hotel, welcome dinner." },
    { day: 2, title: "Prague Castle & St. Vitus Cathedral", description: "Guided visit to the largest ancient castle complex in the world." },
    { day: 3, title: "Old Town & Jewish Quarter", description: "Explore medieval streets, the Astronomical Clock, and historic synagogues." },
    { day: 4, title: "Charles Bridge & Lesser Town", description: "Walk the famous bridge and visit picturesque Mala Strana." },
    { day: 5, title: "Vltava River Cruise", description: "Enjoy a scenic boat ride through the heart of the city." },
    { day: 6, title: "Kutná Hora Day Trip", description: "Discover the UNESCO-listed bone church and Gothic architecture." },
    { day: 7, title: "Leisure Day", description: "Optional Český Krumlov tour or shopping in local markets." },
    { day: 8, title: "Departure", description: "Check-out and transfer to Václav Havel Airport." }
  ],
  hotels: [
    { city: "Prague", name: "Hotel Majestic Plaza Prague", rating: "4-star", nights: 7 }
  ],
  availableDates: ["2025-04-08", "2025-06-19", "2025-09-14"],
  transportation: [
    "Round-trip international flight",
    "AC coach for local transfers",
    "Vltava River cruise boat"
  ],
  pricing: {
    adult: 990,
    child: 790,
    singleSupplement: 260
  },
  policies: {
    cancellation: "Free cancellation up to 30 days before departure.",
    payment: "50% deposit on booking, balance 30 days before travel."
  },
  location: {
    country: "Czech Republic",
    city: "Prague",
    coordinates: { lat: 50.0755, lng: 14.4378 }
  }
}
];
export default allDestinations