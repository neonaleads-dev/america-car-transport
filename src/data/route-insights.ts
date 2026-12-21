// Route-specific detail for route pages that Google flagged as
// "Crawled - currently not indexed" because most of their text was shared
// with other route pages. Everything here is specific to one route.
// Road miles: measured driving distance (OSRM) between the city centers, Dec 2026.
// Driving days: miles / ~500 per day, the usual pace for a car carrier under
// federal hours-of-service rules (loading and stops come on top).

export interface RouteInsight {
  from: string;
  to: string;
  pairs: Array<{ from: string; to: string; miles: number }>;
  highways: string;
  road: string;
  season: string;
  pickup: { title: string; text: string };
  delivery: { title: string; text: string };
  paperwork: string;
  faqs: Array<{ question: string; answer: string }>;
}

export const drivingDays = (miles: number) => {
  const d = miles / 500;
  const lo = Math.max(1, Math.floor(d));
  const hi = Math.ceil(d);
  return lo === hi ? `${lo}` : `${lo}–${hi}`;
};

export const routeInsights: Record<string, RouteInsight> = {
  "new-york-to-florida": {
    from: "New York",
    to: "Florida",
    pairs: [
      { from: "New York City", to: "Jacksonville", miles: 938 },
      { from: "New York City", to: "Orlando", miles: 1078 },
      { from: "New York City", to: "Tampa", miles: 1134 },
      { from: "New York City", to: "Miami", miles: 1280 },
    ],
    highways:
      "Almost every carrier runs this route down I-95, leaving the city through New Jersey and continuing through Delaware, Maryland, Virginia, North Carolina, South Carolina and Georgia before crossing into Florida at Jacksonville. Loads for Orlando and Tampa leave I-95 for I-4; loads for Miami and Fort Lauderdale stay on I-95 or switch to Florida's Turnpike.",
    road:
      "The southern half of the trip is flat and easy. The slow parts are at the start: congestion and tolls around the George Washington Bridge, the New Jersey Turnpike and the Baltimore and Washington beltways. In January and February a Northeast snowstorm can push a pickup back a day or two, and between June and November a tropical storm in Florida can hold a delivery until roads reopen.",
    season:
      "This is the classic snowbird corridor. Southbound demand climbs from October through January, when trucks heading to Florida fill up first and prices are highest. Booking two to three weeks ahead in the fall gives you the best choice of carriers. Late spring and summer are usually the easiest and cheapest months to send a car south.",
    pickup: {
      title: "Pickup in New York",
      text:
        "Full-size carriers are about 75 feet long and cannot enter many streets in Manhattan, Brooklyn and Queens. Drivers usually meet you on a wide avenue or in a large parking lot nearby, such as a shopping center or a park-and-ride. Pickups in Long Island, Westchester and New Jersey suburbs are often door to door.",
    },
    delivery: {
      title: "Delivery in Florida",
      text:
        "Many Florida communities are gated or managed by an HOA that does not allow large trucks inside. In that case the driver meets you at the community entrance or a nearby lot. Tell us about any gate rules when you book so the driver can plan the drop-off.",
    },
    paperwork:
      "Once you become a Florida resident you have 10 days to get a Florida title and registration. A vehicle that was titled in another state needs a VIN verification (form HSMV 82042), which a law enforcement officer, a notary or a Florida dealer can complete.",
    faqs: [
      {
        question: "Can the carrier pick up my car in Manhattan?",
        answer:
          "Usually not at your door. A full-size carrier cannot drive down most Manhattan streets, so the driver will arrange to meet you at a nearby avenue or parking lot that a truck can reach. If you need a true door pickup, ask us about a smaller trailer when you book.",
      },
      {
        question: "When is the most expensive time to ship a car from New York to Florida?",
        answer:
          "October through January, when snowbirds move south and southbound trucks fill up. Shipping in late spring or summer usually costs less and is easier to schedule.",
      },
    ],
  },

  "florida-to-new-york": {
    from: "Florida",
    to: "New York",
    pairs: [
      { from: "Orlando", to: "New York City", miles: 1076 },
      { from: "Tampa", to: "Albany", miles: 1264 },
      { from: "Miami", to: "New York City", miles: 1279 },
    ],
    highways:
      "Northbound loads leave South Florida on I-95 or Florida's Turnpike, join I-95 at Jacksonville and follow it through Georgia, the Carolinas, Virginia, Maryland and Delaware to the New Jersey Turnpike. Deliveries to Albany and upstate New York continue on the New York State Thruway (I-87), and Long Island deliveries cross through the city.",
    road:
      "The run north is straightforward until the last few hundred miles, where traffic around Washington, Baltimore and the New York bridges slows trucks down. From December to March, snow and ice in the Northeast can delay the final delivery, especially upstate.",
    season:
      "Northbound demand peaks from March to May, when snowbirds head home and many trucks run full from Florida. Booking early in that window helps. In the fall the pattern reverses: trucks are busy going south, and northbound space is often easier to find.",
    pickup: {
      title: "Pickup in Florida",
      text:
        "Condo and gated communities often keep large trucks outside the gate, so pickups are commonly arranged at the entrance or a nearby shopping center lot. Let us know if your car is stored in a parking garage; carriers need the car brought out to street level.",
    },
    delivery: {
      title: "Delivery in New York",
      text:
        "In New York City the driver will call ahead and meet you on a street wide enough for the truck. Alternate-side parking rules and narrow streets in Brooklyn and Queens mean a nearby avenue or lot is the usual spot. Suburban and upstate deliveries are typically door to door.",
    },
    paperwork:
      "New York gives new residents 30 days to register a car. You will need proof of New York insurance, the title, and a New York safety and emissions inspection after registration.",
    faqs: [
      {
        question: "When do snowbirds usually ship cars from Florida back to New York?",
        answer:
          "Most return trips are booked for March, April and May. Because many people ship at the same time, booking two to three weeks ahead in that window gives you the best pickup dates.",
      },
      {
        question: "Can my car be delivered to a parking garage in New York City?",
        answer:
          "The carrier itself cannot enter a garage. The driver will meet you on the street nearby, and you can drive the car into your garage from there.",
      },
    ],
  },

  "new-york-to-california": {
    from: "New York",
    to: "California",
    pairs: [
      { from: "New York City", to: "Los Angeles", miles: 2796 },
      { from: "New York City", to: "San Francisco", miles: 2912 },
    ],
    highways:
      "The shortest line west is I-80, through New Jersey, Pennsylvania, Ohio, Indiana, Illinois, Iowa, Nebraska, Wyoming, Utah and Nevada into Northern California. Loads bound for Los Angeles and San Diego often take a southern line instead, via I-70 or I-40 through the Midwest, Oklahoma, Texas, New Mexico and Arizona.",
    road:
      "In winter, I-80 across Wyoming and over Donner Pass in the Sierra Nevada can close for snow or require chains, so many carriers switch to I-40 between November and March. That adds miles but keeps the truck moving. Summer is the easiest season on this route.",
    season:
      "Moves to California peak in summer, when families relocate between school years. Winter loads are fewer and weather can add a day or two, but prices are often lower.",
    pickup: {
      title: "Pickup in New York",
      text:
        "For a coast-to-coast load the carrier often collects several cars in the region before heading west, so pickup windows are a little wider than on short routes. In the city the driver meets you where the truck can stop safely; in the suburbs pickup is usually at your door.",
    },
    delivery: {
      title: "Delivery in California",
      text:
        "Los Angeles deliveries are easiest outside rush hours, and in the hilly parts of San Francisco and Oakland drivers often meet you on a flatter street nearby. Plan to be available by phone on the delivery day.",
    },
    paperwork:
      "California asks new residents to register their vehicle within 20 days. Most cars need a California smog check before registration, and a vehicle verification is done at the DMV or by a licensed verifier.",
    faqs: [
      {
        question: "Which highway does a carrier use from New York to California in winter?",
        answer:
          "Usually I-40 across the southern states. I-80 through Wyoming and over Donner Pass is shorter but can close for snow, so most carriers avoid it from about November to March.",
      },
      {
        question: "Do I need a smog check after shipping my car to California?",
        answer:
          "In most cases yes. California requires a smog certificate to register most gasoline vehicles brought in from another state, and new residents have 20 days to register.",
      },
    ],
  },

  "california-to-new-york": {
    from: "California",
    to: "New York",
    pairs: [
      { from: "Los Angeles", to: "New York City", miles: 2796 },
      { from: "San Francisco", to: "New York City", miles: 2912 },
      { from: "Sacramento", to: "Buffalo", miles: 2571 },
      { from: "San Diego", to: "Boston", miles: 3028 },
    ],
    highways:
      "From Northern California, carriers head east on I-80 over the Sierra Nevada and through Nevada, Utah, Wyoming, Nebraska and Iowa toward Chicago, then on to New York through Indiana, Ohio and Pennsylvania. From Southern California the usual line is I-40 or I-10 east, then north through the Midwest.",
    road:
      "Winter is the hard season: I-80 can close over Donner Pass and across Wyoming, and the last stretch through Pennsylvania and New York brings snow and road salt. If your car is a classic or has fresh paint, enclosed transport keeps salt spray off it during the winter months.",
    season:
      "Eastbound demand is steady most of the year, with a summer rush for job and school moves. Ask for a pickup date a week or two ahead in June, July and August.",
    pickup: {
      title: "Pickup in California",
      text:
        "In greater Los Angeles a driver may ask to meet at a large lot near the freeway to avoid neighborhood streets. Bay Area pickups in steep neighborhoods are usually arranged on a nearby flat street.",
    },
    delivery: {
      title: "Delivery in New York",
      text:
        "In New York City the carrier needs a street or lot it can stop in safely, so delivery is often a short walk from your address. Long Island, Westchester and upstate deliveries are usually right at your home.",
    },
    paperwork:
      "New York gives new residents 30 days to register a car. Bring the California title, proof of New York insurance and your ID, then get a New York inspection within 10 days of registering.",
    faqs: [
      {
        question: "How long do I have to register my California car in New York?",
        answer:
          "30 days after you become a New York resident. After registering, the car needs a New York safety and emissions inspection.",
      },
      {
        question: "Should I choose enclosed transport from California to New York in winter?",
        answer:
          "For a classic, exotic or freshly painted car, yes. The last part of the route crosses snowy states where roads are salted, and an enclosed trailer keeps salt and slush off the car.",
      },
    ],
  },

  "california-to-florida": {
    from: "California",
    to: "Florida",
    pairs: [
      { from: "Los Angeles", to: "Jacksonville", miles: 2418 },
      { from: "San Diego", to: "Tampa", miles: 2449 },
      { from: "Los Angeles", to: "Miami", miles: 2732 },
      { from: "San Francisco", to: "Orlando", miles: 2815 },
    ],
    highways:
      "This route runs almost entirely on I-10, which starts in Santa Monica and ends in Jacksonville. Trucks cross California, Arizona, New Mexico, Texas, Louisiana, Mississippi and Alabama before entering Florida, then turn south on I-75 or I-95 for Tampa, Orlando and Miami.",
    road:
      "Because the route stays in the southern states, snow is rarely a problem, which makes winter transit more predictable than on northern routes. In summer the desert stretch through Arizona and West Texas is very hot, and from June to November a hurricane on the Gulf Coast can delay a delivery.",
    season:
      "Demand into Florida rises from October through January as people head south for the winter, so fall bookings fill faster. Spring and summer are usually easier to schedule.",
    pickup: {
      title: "Pickup in California",
      text:
        "Los Angeles and Orange County pickups are often arranged near a freeway exit to avoid tight residential streets. If you are in an apartment complex with a gate, a nearby store parking lot is the simplest meeting point.",
    },
    delivery: {
      title: "Delivery in Florida",
      text:
        "Gated and HOA communities in Florida often keep large trucks outside. The driver will call ahead and meet you at the gate or a nearby lot.",
    },
    paperwork:
      "Florida requires new residents to title and register their car within 10 days of becoming residents. Cars titled in another state need a VIN verification (form HSMV 82042), which a notary, a law enforcement officer or a Florida dealer can sign.",
    faqs: [
      {
        question: "Do I need a VIN inspection when I bring a California car to Florida?",
        answer:
          "Yes. Florida requires a VIN verification on form HSMV 82042 for any vehicle previously titled in another state. A notary, a law enforcement officer or a Florida dealer can complete it.",
      },
      {
        question: "Which highway do carriers take from California to Florida?",
        answer:
          "Mostly I-10, the southern interstate that runs from Santa Monica to Jacksonville. It avoids mountain snow, so this route runs well even in winter.",
      },
    ],
  },

  "texas-to-california": {
    from: "Texas",
    to: "California",
    pairs: [
      { from: "Dallas", to: "Los Angeles", miles: 1441 },
      { from: "Houston", to: "San Diego", miles: 1471 },
      { from: "San Antonio", to: "Sacramento", miles: 1737 },
      { from: "Austin", to: "San Francisco", miles: 1759 },
    ],
    highways:
      "From Houston, San Antonio and Austin, carriers take I-10 west through El Paso, New Mexico and Arizona into Southern California. From Dallas and Fort Worth they usually take I-20 to I-10, or I-40 through Amarillo and Albuquerque. Northern California loads continue up I-5 from Los Angeles or cross on I-40 and I-15.",
    road:
      "Texas alone is more than 800 miles wide on I-10, so a good part of the trip happens before the car leaves the state. Summer heat in the desert is the main road concern; snow is rare except on I-40 near Flagstaff in winter. Every truck entering California passes an agricultural inspection station, so do not leave plants, fruit or firewood in the car.",
    season:
      "Westbound volume is steady year round, with more moves in summer. Booking a week ahead is usually enough.",
    pickup: {
      title: "Pickup in Texas",
      text:
        "Houston and Dallas suburbs are usually easy for a full-size carrier to reach, so door-to-door pickup is common. In older inner-city neighborhoods with narrow streets the driver may meet you on the nearest main road.",
    },
    delivery: {
      title: "Delivery in California",
      text:
        "In Los Angeles and the Bay Area the driver may ask to meet on a wider street or in a nearby lot. Delivery outside rush hour is faster.",
    },
    paperwork:
      "California expects new residents to register within 20 days. Most cars need a smog check and a vehicle verification before they get California plates.",
    faqs: [
      {
        question: "Will my car be stopped at the California agricultural inspection station?",
        answer:
          "The carrier passes through a state agricultural inspection station when entering California. To avoid delays, do not leave plants, fruit, soil or firewood inside the car.",
      },
      {
        question: "Do I need a smog check in California for a car shipped from Texas?",
        answer:
          "Most likely yes. California requires a smog certificate to register most gasoline cars coming from another state, within 20 days of becoming a resident.",
      },
    ],
  },

  "california-to-texas": {
    from: "California",
    to: "Texas",
    pairs: [
      { from: "San Diego", to: "Austin", miles: 1301 },
      { from: "Los Angeles", to: "Dallas", miles: 1442 },
      { from: "Fresno", to: "San Antonio", miles: 1570 },
      { from: "San Francisco", to: "Houston", miles: 1926 },
    ],
    highways:
      "Southern California loads head east on I-10 through Arizona and New Mexico to El Paso, then on to San Antonio and Houston, or split onto I-20 for Dallas and Fort Worth. Bay Area and Central Valley loads come down I-5 or take I-40 through Arizona and New Mexico to the Texas Panhandle.",
    road:
      "The route is mostly flat desert and plains with little snow, so transit is reliable in every season. Summer heat in Arizona and West Texas is the main thing drivers plan around.",
    season:
      "California to Texas is one of the busiest relocation corridors in the country, and eastbound trucks stay full through most of the year. Booking one to two weeks ahead helps, especially in summer.",
    pickup: {
      title: "Pickup in California",
      text:
        "Carriers in Los Angeles, Orange County and the Bay Area often meet near a freeway exit or in a shopping center lot. If you are moving out of an apartment, a nearby lot is usually the quickest option.",
    },
    delivery: {
      title: "Delivery in Texas",
      text:
        "New subdivisions around Austin, Dallas and Houston are usually easy for a carrier to reach. Some HOA communities do not allow large trucks, so the driver may meet you at the entrance.",
    },
    paperwork:
      "Texas gives new residents 30 days to register a vehicle. You will need proof of Texas insurance, the title and your ID at the county tax office.",
    faqs: [
      {
        question: "How long do I have to register my car in Texas after moving from California?",
        answer: "30 days after you move. Registration is handled at your county tax assessor-collector's office.",
      },
      {
        question: "Is it cheaper to ship to Dallas or to Houston from Los Angeles?",
        answer:
          "They are close. Los Angeles to Dallas is about 1,440 road miles and Los Angeles to Houston about 1,550, so Dallas is usually slightly cheaper. Your exact price depends on the ZIP codes and the pickup date.",
      },
    ],
  },

  "florida-to-illinois": {
    from: "Florida",
    to: "Illinois",
    pairs: [
      { from: "Orlando", to: "Chicago", miles: 1123 },
      { from: "Tampa", to: "Naperville", miles: 1162 },
      { from: "Miami", to: "Chicago", miles: 1345 },
    ],
    highways:
      "Most loads go north on I-75 through Georgia to Chattanooga, then I-24 to Nashville and I-65 through Kentucky and Indiana into Chicago. Some carriers use I-75 all the way to Ohio and cross west on I-74 or I-70.",
    road:
      "The run through Georgia and Tennessee is fast. From December to March, snow and road salt around Indianapolis and Chicago can slow the last day of the trip.",
    season:
      "This is a snowbird route. Trucks heading north fill up from March to May as Midwest snowbirds return home, so spring is the time to book early. Fall is the busy season in the other direction.",
    pickup: {
      title: "Pickup in Florida",
      text:
        "Retirement communities and condos often have gate rules for large trucks. The driver will usually meet you at the entrance or a nearby lot.",
    },
    delivery: {
      title: "Delivery in Illinois",
      text:
        "In Chicago, many residential streets and alleys are too tight for a carrier, so delivery is often on a nearby arterial street or in a store parking lot. Suburban deliveries around Naperville, Schaumburg and the North Shore are usually at your door.",
    },
    paperwork:
      "Illinois asks new residents to title and register their vehicle within 30 days. Depending on the county, the car may also need an emissions test.",
    faqs: [
      {
        question: "Which route do carriers take from Florida to Chicago?",
        answer:
          "Usually I-75 north to Chattanooga, then I-24 and I-65 through Nashville, Kentucky and Indiana into Chicago. It is about 1,120 road miles from Orlando and 1,345 from Miami.",
      },
      {
        question: "When do snowbirds ship cars from Florida back to Illinois?",
        answer: "Mostly in March, April and May. Booking two to three weeks ahead in spring gives the best pickup dates.",
      },
    ],
  },

  "california-to-illinois": {
    from: "California",
    to: "Illinois",
    pairs: [
      { from: "Los Angeles", to: "Chicago", miles: 2020 },
      { from: "San Diego", to: "Naperville", miles: 2053 },
      { from: "San Francisco", to: "Chicago", miles: 2136 },
    ],
    highways:
      "From Los Angeles, carriers usually take I-40 and I-44 to St. Louis, then I-55 to Chicago, which closely follows the path of historic Route 66. From the Bay Area the usual line is I-80 through Nevada, Utah, Wyoming, Nebraska and Iowa straight into Chicago.",
    road:
      "In winter, I-80 across Wyoming and over Donner Pass can close for snow, so carriers often move Bay Area loads south to I-40. Arriving in Chicago between December and March means snow and road salt for the last part of the trip.",
    season:
      "Eastbound volume is steady, with more moves in summer. Booking a week or two ahead is usually enough.",
    pickup: {
      title: "Pickup in California",
      text:
        "In Los Angeles and San Diego the driver may ask to meet near a freeway or in a large parking lot. In hilly Bay Area neighborhoods a flatter street nearby is easier for loading.",
    },
    delivery: {
      title: "Delivery in Illinois",
      text:
        "Chicago neighborhood streets and alleys are often too tight for a full carrier, so delivery is usually arranged on a nearby main street. Suburban deliveries are typically at your door.",
    },
    paperwork:
      "Illinois gives new residents 30 days to title and register a vehicle. Some counties around Chicago also require an emissions test.",
    faqs: [
      {
        question: "Does a car carrier from Los Angeles to Chicago follow Route 66?",
        answer:
          "Close to it. Carriers usually take I-40, I-44 and I-55, the interstates that replaced Route 66 between Los Angeles and Chicago. The drive is about 2,020 road miles.",
      },
      {
        question: "Is I-80 used for California to Chicago shipments in winter?",
        answer:
          "Less often. Snow can close I-80 over Donner Pass and in Wyoming, so many carriers send winter loads on the southern I-40 route instead.",
      },
    ],
  },

  "california-to-north-carolina": {
    from: "California",
    to: "North Carolina",
    pairs: [
      { from: "Los Angeles", to: "Charlotte", miles: 2414 },
      { from: "Los Angeles", to: "Raleigh", miles: 2551 },
      { from: "San Diego", to: "Fayetteville", miles: 2515 },
      { from: "San Francisco", to: "Charlotte", miles: 2712 },
      { from: "Sacramento", to: "Wilmington", miles: 2892 },
    ],
    highways:
      "Interstate 40 starts in Barstow, California and ends in Wilmington, North Carolina, so most carriers on this route stay on one highway for almost the whole trip. Loads from Los Angeles join it at Barstow by way of I-15; Bay Area and Sacramento loads come down I-5 or CA-99 to Bakersfield and cross to Barstow on CA-58. From there the truck crosses Arizona, New Mexico, the Texas Panhandle, Oklahoma, Arkansas and Tennessee before entering North Carolina near Asheville.",
    road:
      "In winter, snow and ice can slow trucks on the high desert around Flagstaff (about 7,000 feet) and Albuquerque. In summer the Mojave and western Arizona are very hot, which is hard on tires and batteries. Near the Tennessee line, the I-40 section through the Pigeon River Gorge was badly damaged by Hurricane Helene in 2024 and has had long repair work and lane closures, so some drivers detour on I-26 or I-81 into western North Carolina.",
    season:
      "Summer is the busiest time, when families relocate and military households change duty stations. Late winter and early spring are usually the easiest months to book. Moves from California to Charlotte and the Raleigh-Durham area stay steady all year because of job relocations.",
    pickup: {
      title: "Pickup in California",
      text:
        "A full-size carrier cannot get down many streets in Los Angeles, San Francisco and older parts of San Diego. The driver usually meets you at a wide street or a large lot nearby. Pickups near Camp Pendleton and the San Diego naval bases are often arranged just outside the gate.",
    },
    delivery: {
      title: "Delivery in North Carolina",
      text:
        "Suburbs around Charlotte and Raleigh are mostly easy for big trucks, but many newer subdivisions have HOA rules about large vehicles. In the mountains around Asheville and Boone, narrow and steep roads can mean meeting the driver at a nearby lot. Deliveries to Fort Bragg and Camp Lejeune are usually made off base.",
    },
    paperwork:
      "North Carolina gives new residents 30 days to title and register a car. You need North Carolina liability insurance before you register, and the title application must be notarized. Most cars also need a yearly North Carolina safety inspection, and an emissions inspection in the more populated counties.",
    faqs: [
      {
        question: "Do carriers really use I-40 the whole way?",
        answer:
          "Most do. I-40 runs from Barstow, California to Wilmington, North Carolina, so it is the most direct line for this move. Drivers may leave it for a short detour because of weather, road work in the Pigeon River Gorge, or other cars they are picking up on the way.",
      },
      {
        question: "Can you ship my car for a PCS move to Fort Bragg or Camp Lejeune?",
        answer:
          "Yes. Many of our California to North Carolina shipments are military moves from Camp Pendleton, Twentynine Palms or the San Diego bases. Tell us your report date when you book, and the driver will plan to meet you just outside the base.",
      },
    ],
  },

  "north-carolina-to-california": {
    from: "North Carolina",
    to: "California",
    pairs: [
      { from: "Charlotte", to: "Los Angeles", miles: 2415 },
      { from: "Fayetteville", to: "San Diego", miles: 2516 },
      { from: "Asheville", to: "Sacramento", miles: 2600 },
      { from: "Raleigh", to: "San Francisco", miles: 2849 },
    ],
    highways:
      "Westbound carriers usually take I-40 the whole way, from North Carolina through Tennessee, Arkansas, Oklahoma, the Texas Panhandle, New Mexico and Arizona into California at Needles. Southern California loads continue to Barstow and take I-15 toward Los Angeles or San Diego. Bay Area and Sacramento loads cross to Bakersfield on CA-58 and go north on I-5 or CA-99.",
    road:
      "The climb from Albuquerque to Flagstaff gets snow and ice in winter, and the desert between Kingman and Barstow is very hot in July and August. Right after the truck enters California at Needles it passes a state agricultural inspection station, where officers can ask about fruit, plants and soil, so leave those out of the car.",
    season:
      "Summer brings the most westbound moves, from military duty station changes and job relocations to Southern California and the Bay Area. Winter is often easier to book but can add a day for weather in New Mexico and Arizona.",
    pickup: {
      title: "Pickup in North Carolina",
      text:
        "Most homes around Charlotte, Raleigh, Greensboro and Wilmington are easy to reach. In the mountains of western North Carolina, steep driveways and narrow roads may mean meeting the driver in town. For pickups at Fort Bragg or Camp Lejeune, plan to meet the driver outside the gate.",
    },
    delivery: {
      title: "Delivery in California",
      text:
        "In dense parts of Los Angeles and San Francisco, and on the steep streets of the Bay Area, the driver may ask to meet at a wide street or a large lot nearby. Have someone ready at delivery to check the car against the pickup inspection report.",
    },
    paperwork:
      "California asks new residents to register their car within 20 days. Most cars coming from another state need a California smog check and a vehicle verification before they get California plates, and the car has to meet California emissions standards.",
    faqs: [
      {
        question: "Why does the truck stop at the California border?",
        answer:
          "California runs agricultural inspection stations on the main highways into the state, including I-40 near Needles. Officers check for fruit, plants and soil that could carry pests. Leave those out of the car and the stop is usually quick.",
      },
      {
        question: "Will my car need a smog check when it gets to California?",
        answer:
          "Most likely. California requires a smog check for most cars coming from another state before their first California registration. Electric cars and some very old cars are exempt. The DMV also does a quick vehicle verification.",
      },
    ],
  },

  "wisconsin-to-florida": {
    from: "Wisconsin",
    to: "Florida",
    pairs: [
      { from: "Milwaukee", to: "Orlando", miles: 1213 },
      { from: "Madison", to: "Tampa", miles: 1321 },
      { from: "Milwaukee", to: "Naples", miles: 1389 },
      { from: "Milwaukee", to: "Miami", miles: 1437 },
      { from: "Green Bay", to: "Fort Myers", miles: 1462 },
    ],
    highways:
      "Most carriers head south on I-94 from Milwaukee (or I-90 and I-39 from Madison) to Chicago, then take I-65 through Indiana and Kentucky to Nashville. From there the usual path is I-24 to Chattanooga and I-75 through Atlanta into Florida, which leads straight to Tampa, Sarasota, Fort Myers and Naples. Loads for Orlando and Miami switch to Florida's Turnpike or I-95 near the end.",
    road:
      "Wisconsin winters are the biggest factor. Snow and ice from November to March can push a pickup back a day or two, and road salt coats the car, so a wash after delivery is a good idea. The traffic around Chicago and Atlanta adds hours, and between June and November a tropical storm in Florida can hold a delivery until roads reopen.",
    season:
      "This is a snowbird route. Southbound demand is highest from October through December, when Wisconsin retirees head to Florida for the winter, and trucks going south fill up first. The return trip north is busiest from March through May. Booking two to three weeks ahead in the fall gives you the best choice of carriers.",
    pickup: {
      title: "Pickup in Wisconsin",
      text:
        "Long rural driveways and narrow country roads can be hard for a big carrier, so the driver may meet you at the end of the road or a nearby lot. In winter, keep your driveway plowed and the car free of snow and ice so the driver can do the inspection.",
    },
    delivery: {
      title: "Delivery in Florida",
      text:
        "Many retirement communities, such as The Villages and gated communities around Naples, Fort Myers and Sarasota, do not let large trucks inside. The driver usually meets you at the gate or a nearby lot. Tell us about gate rules when you book.",
    },
    paperwork:
      "If you only spend the winter in Florida and keep your Wisconsin residency, you can keep your Wisconsin plates. Once you become a Florida resident (for example, you take a job there, enroll children in school or live there more than six months in a row), you have 10 days to get a Florida title and registration. A car titled in another state needs a VIN verification (form HSMV 82042).",
    faqs: [
      {
        question: "Do I need Florida plates if I only stay for the winter?",
        answer:
          "No. Seasonal visitors who keep their Wisconsin residency can keep Wisconsin registration and insurance. You need a Florida title and plates only after you become a Florida resident.",
      },
      {
        question: "Can you ship my car back to Wisconsin in the spring?",
        answer:
          "Yes. Many snowbirds book the trip south in the fall and the return north in March, April or May. Booking each leg one to two weeks ahead helps, since both directions get busy in season.",
      },
    ],
  },
};
