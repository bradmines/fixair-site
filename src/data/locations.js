// Per-city landing page content. Each entry drives a page at
// /service-areas/<slug>/ plus its <head>, structured data and internal links.
// Copy is unique per city to avoid thin/duplicate "doorway" pages.
export const locations = [
  {
    slug: 'welland',
    name: 'Welland',
    tagline: 'Home base',
    metaTitle: 'Welland HVAC | Furnace & AC Repair | Call Tom 24/7',
    metaDescription:
      "Welland's local residential HVAC specialist: furnace, AC, ductless and water heaters from Tom, 25+ years. Call 905-732-2791.",
    h1: 'Residential HVAC Services in Welland',
    intro:
      'Welland is home base for FixAir. Tom lives and works right here, providing furnace, air conditioning, ductless and water heater service to Welland homeowners.',
    localDetail: [
      "As a Welland-based business, FixAir offers something the big regional outfits can't: a local specialist who's just minutes away and genuinely invested in the community. When you call, you talk to Tom, the same person who shows up, does the work and stands behind it.",
      'From the older homes near the canal to newer builds across the city, Tom has worked on Welland’s full range of heating and cooling systems for over 25 years. Whatever your home needs, you’ll get honest advice and first-rate workmanship.',
      "From the century homes along the old Welland Canal and Chippawa Park to the newer subdivisions in the north end and out toward Dain City and Cooks Mills, Tom tailors his furnace, AC and ductless recommendations to each home's age and layout.",
    ],
    neighbourhoods: ['Dain City', 'Cooks Mills', 'Chippawa Park', 'North Welland', 'Downtown Welland'],
    faqs: [
      {
        q: 'Are you actually based in Welland?',
        a: 'Yes. Welland is home base for FixAir, which means fast response times and a contractor who knows the area well.',
      },
      {
        q: 'What HVAC services do you offer in Welland?',
        a: 'Furnaces, air conditioners, ductless mini-splits, hot water heaters, boilers and duct cleaning, all for residential homes.',
      },
      {
        q: 'Do you offer emergency service in Welland?',
        a: "Yes. Call Tom at 905-732-2791 and he'll get to you as quickly as possible.",
      },
    ],
  },
  {
    slug: 'st-catharines',
    name: 'St. Catharines',
    tagline: 'Regional hub',
    metaTitle: 'St. Catharines HVAC | Furnace & AC Repair | FixAir',
    metaDescription:
      'Residential furnace, AC and heating service for St. Catharines homes. Trusted, licensed HVAC from Tom with 25+ years experience. Call 905-732-2791.',
    h1: 'Residential HVAC Services in St. Catharines',
    intro:
      'St. Catharines homeowners trust FixAir for honest, expert HVAC service. Tom handles furnace, air conditioning, ductless and water heater work across the city.',
    localDetail: [
      'As the largest city in Niagara, St. Catharines has everything from century homes in the old downtown to modern subdivisions, each with its own heating and cooling needs. Tom brings 25+ years of residential experience to match the right solution to your home.',
      "You won't get a rotating cast of technicians or a hard sell. With FixAir, it's Tom on the job every time: assessing honestly, working cleanly, and making sure your home is comfortable year-round.",
      "Whether you're in a heritage home in Port Dalhousie, a post-war house in Merritton or the Facer district, or a newer place in Grantham or Glenridge near Brock, Tom matches the right solution to your home. Many older St. Catharines homes lack ductwork, which makes them ideal candidates for the ductless systems he specializes in.",
    ],
    neighbourhoods: ['Port Dalhousie', 'Merritton', 'Grantham', 'Western Hill', 'Glenridge', 'Facer District'],
    faqs: [
      {
        q: 'Do you serve all of St. Catharines?',
        a: 'Yes. Tom serves homeowners throughout St. Catharines and the surrounding Niagara region.',
      },
      {
        q: 'Can you install both a furnace and AC?',
        a: 'Absolutely. Many St. Catharines homeowners replace both together, which Tom can quote as a matched system.',
      },
      {
        q: 'How quickly can you come out?',
        a: 'Tom aims to respond quickly, often the same day for urgent issues. Call 905-732-2791.',
      },
    ],
  },
  {
    slug: 'niagara-falls',
    name: 'Niagara Falls',
    tagline: 'Tourist city & suburbs',
    metaTitle: 'Niagara Falls HVAC | Furnace & AC Repair | 24/7',
    metaDescription:
      'Residential HVAC service in Niagara Falls: furnace, air conditioning, ductless and more from a licensed local tech with 25+ years. Call 905-732-2791.',
    h1: 'Residential HVAC Services in Niagara Falls',
    intro:
      'From the tourist district to the quiet residential neighbourhoods beyond it, Tom keeps Niagara Falls homes comfortable with expert furnace, AC and heating service.',
    localDetail: [
      "Niagara Falls homeowners deal with the same hot summers and cold winters as the rest of the region, and they deserve HVAC service that's reliable and honest. Tom has spent 25+ years installing and repairing residential systems across the Falls and surrounding suburbs.",
      "Whether you're upgrading to a high-efficiency furnace, adding central air, or troubleshooting a system that isn't keeping up, you'll get a straight answer and clean, careful work, with no upselling and no runaround.",
      "From the established streets of Stamford and Drummondville to riverside Chippawa and the neighbourhoods around Lundy's Lane and Mount Carmel, Tom keeps Niagara Falls homes comfortable year-round. Many older Falls homes benefit from a furnace upgrade or added central air, and he'll tell you honestly what yours needs.",
    ],
    neighbourhoods: ['Chippawa', 'Stamford', 'Drummondville', 'Mount Carmel', "Lundy's Lane area"],
    faqs: [
      {
        q: 'Do you cover all of Niagara Falls?',
        a: 'Yes. Tom serves residential customers throughout Niagara Falls and nearby communities.',
      },
      {
        q: 'What kind of heating systems do you work on?',
        a: 'Furnaces, boilers and ductless heat pumps, plus air conditioning, water heaters and duct cleaning.',
      },
      {
        q: 'Is FixAir licensed and insured?',
        a: 'Yes, FixAir is fully licensed and insured in Ontario, with 25+ years of residential experience.',
      },
    ],
  },
  {
    slug: 'thorold',
    name: 'Thorold',
    tagline: 'Just south of the Falls',
    metaTitle: 'Thorold HVAC | Furnace & AC Repair | Same-Day',
    metaDescription:
      'Residential furnace, AC and heating service for Thorold homes. Local, licensed HVAC from Tom with 25+ years experience. Call 905-732-2791.',
    h1: 'Residential HVAC Services in Thorold',
    intro:
      'Just south of the Falls, Thorold homeowners count on FixAir for dependable furnace, air conditioning and heating service from a local specialist.',
    localDetail: [
      'Thorold blends established neighbourhoods with newer development along the escarpment, and Tom has worked on homes across the city for over 25 years. Being nearby means quick response and a contractor who understands local homes.',
      'With FixAir you get a residential-only specialist who does the work himself, giving you honest recommendations, tidy installations, and systems that keep your home comfortable through every season.',
      "Tom serves homeowners across Thorold, from Confederation Heights and the downtown core near the canal locks to the smaller communities of Port Robinson, Allanburg and Beaverdams. Homes near the escarpment and canal come in every era, and he fits the right system to each one.",
    ],
    neighbourhoods: ['Port Robinson', 'Allanburg', 'Beaverdams', 'Confederation Heights', 'Downtown Thorold'],
    faqs: [
      {
        q: 'Do you service Thorold and surrounding areas?',
        a: 'Yes. Tom serves Thorold and the wider Niagara region, including Welland, St. Catharines and Niagara Falls.',
      },
      {
        q: 'Can you help with a no-heat or no-cooling emergency?',
        a: "Yes. Call Tom at 905-732-2791 and he'll respond as quickly as he can.",
      },
      {
        q: 'Do you only work on homes?',
        a: 'Yes. FixAir is a residential-only company, which means deeper expertise in home heating and cooling.',
      },
    ],
  },
  {
    slug: 'niagara-on-the-lake',
    name: 'Niagara-on-the-Lake',
    tagline: 'Virgil, St. Davids & Old Town',
    metaTitle: 'HVAC Service Virgil and Niagara-on-the-Lake | FixAir',
    metaDescription:
      'Furnace, AC and ductless service for homes in Virgil, St. Davids, Glendale and Old Town Niagara-on-the-Lake. Call Tom: 905-732-2791.',
    h1: 'HVAC Service in Virgil and Niagara-on-the-Lake',
    intro:
      'HVAC service in Virgil and across Niagara-on-the-Lake: furnace, air conditioning and ductless repair and installation, from Niagara Stone Road to Old Town.',
    glance: [
      { label: 'Areas', value: 'Virgil, St. Davids, Glendale, Old Town' },
      { label: 'Services', value: 'Furnace, AC, ductless, water heaters' },
      { label: 'Quotes', value: 'Free, no pressure' },
      { label: 'Google rating', value: '5.0 ★ (29 reviews)' },
    ],
    sections: [
      {
        heading: 'Virgil homes',
        text: 'Established 1960s to 1980s houses alongside newer subdivisions.',
        bullets: [
          'Older homes on their second or third furnace',
          'Honest repair-or-replace advice',
          'Condensate and thermostat faults in newer builds',
        ],
      },
      {
        heading: 'Old Town heritage homes',
        text: 'Many were never built for ductwork.',
        bullets: [
          'Ductless mini-splits add cooling without opening plaster walls',
          'Old Town is a heritage district: check with the town before visible outdoor equipment goes in',
        ],
      },
      {
        heading: 'Lake humidity',
        bullets: [
          'Equipment sized so it dries the air, not just cools it',
          'Coil cleaning for units on vineyard and farm properties',
        ],
      },
      {
        heading: 'What Tom does here',
        bullets: [
          'Furnace and AC repair and installation',
          'Ductless mini-splits, water heaters, boilers',
          'Duct cleaning, residential only',
        ],
      },
    ],
    callHeading: 'Need HVAC help in Niagara-on-the-Lake?',
    localDetail: [],
    neighbourhoods: ['Virgil', 'St. Davids', 'Glendale', 'Old Town', 'Queenston', 'McNab'],
    faqs: [
      {
        q: 'Do you provide HVAC service in Virgil?',
        a: 'Yes, in Virgil and across Niagara-on-the-Lake, including St. Davids, Glendale, Queenston and Old Town. Call 905-732-2791.',
      },
      {
        q: 'My Old Town home has no ductwork. Can I get air conditioning?',
        a: 'Yes. A ductless mini-split adds cooling and efficient heating without running ducts. Check heritage rules for visible outdoor equipment first.',
      },
      {
        q: 'How do I get a quote?',
        a: 'Call Tom at 905-732-2791 or use the contact form. Quotes are free.',
      },
    ],
  },
  {
    slug: 'fonthill',
    name: 'Fonthill',
    tagline: 'Pelham community',
    metaTitle: 'Fonthill HVAC | Furnace and AC Repair | FixAir',
    metaDescription:
      'Residential HVAC service in Fonthill: furnace, AC, ductless and water heaters from a licensed local tech with 25+ years. Call 905-732-2791.',
    h1: 'Residential HVAC Services in Fonthill',
    intro:
      'Tom provides trusted furnace, air conditioning and heating service to homeowners in Fonthill and the wider Pelham community.',
    localDetail: [
      "Fonthill's mix of established and executive homes means a wide range of heating and cooling systems, and Tom has the residential experience to service and install them all. As a local contractor, he's close by and easy to reach.",
      "You'll get the same person every time. Tom assesses your home honestly, installs cleanly, and stands behind the workmanship. No pressure, no upsell, just comfortable temperatures year-round.",
      "Serving Fonthill and the wider Town of Pelham, including Fenwick, Ridgeville and North Pelham, Tom works on everything from established village homes to larger properties on Fonthill's higher ground. Bigger homes here often call for multi-zone comfort, where his ductless and high-efficiency furnace experience pays off.",
    ],
    neighbourhoods: ['Fonthill village', 'Fenwick', 'Ridgeville', 'North Pelham'],
    faqs: [
      {
        q: 'Do you serve Fonthill and Pelham?',
        a: 'Yes. Tom serves Fonthill, Pelham and the surrounding Niagara region.',
      },
      {
        q: 'What services do you offer in Fonthill?',
        a: 'Furnaces, air conditioners, ductless mini-splits, hot water heaters, boilers and duct cleaning for residential homes.',
      },
      {
        q: 'Are quotes free and honest?',
        a: 'Yes. Tom gives up-front, no-pressure quotes and will tell you honestly whether a repair or replacement makes more sense.',
      },
    ],
  },
  {
    slug: 'pelham',
    name: 'Pelham',
    tagline: 'Fenwick, Ridgeville & North Pelham',
    metaTitle: 'Pelham HVAC | Furnace and AC Service | FixAir',
    metaDescription:
      'Furnace, AC and ductless service across the Town of Pelham: Fenwick, Ridgeville, North Pelham, Effingham and Fonthill. Call Tom: 905-732-2791.',
    h1: 'HVAC Service Across the Town of Pelham',
    intro:
      'Pelham HVAC service for furnaces, air conditioners and ductless systems, from Fenwick and Ridgeville to North Pelham and Effingham.',
    // Fonthill is part of Pelham and already has dedicated furnace and AC
    // repair pages. Link them here instead of duplicating them under /pelham/.
    relatedCityPages: [
      { citySlug: 'fonthill', slug: 'furnace-repair' },
      { citySlug: 'fonthill', slug: 'ac-repair' },
    ],
    glance: [
      { label: 'Based in', value: 'Welland, right next door' },
      { label: 'Services', value: 'Furnace, AC, ductless, water heaters' },
      { label: 'Quotes', value: 'Free, no pressure' },
      { label: 'Google rating', value: '5.0 ★ (29 reviews)' },
    ],
    sections: [
      {
        heading: 'Older village homes',
        text: 'Fenwick and Ridgeville homes often have ductwork extended over many renovations.',
        bullets: [
          'Cold back bedrooms from long runs and small returns',
          'Airflow checked before anyone sells you a furnace',
          'A single ductless head for the room that never heats',
        ],
      },
      {
        heading: 'Rural roads and higher ground',
        text: 'North Pelham and Effingham homes take more wind.',
        bullets: [
          'Long furnace cycles through a cold snap',
          'Sidewall vents that drift over with snow',
          'AC coils clogged by orchard and field debris',
        ],
      },
      {
        heading: 'Newer homes',
        bullets: [
          'Blocked condensate lines and failed condensate pumps',
          'Thermostat and control settings checked first',
        ],
      },
      {
        heading: 'What Tom does in Pelham',
        bullets: [
          'Furnace and AC repair and installation',
          'Ductless mini-splits, water heaters, boilers',
          'Duct cleaning, residential only',
        ],
      },
    ],
    callHeading: 'Need heating or cooling help in Pelham?',
    localDetail: [],
    neighbourhoods: ['Fenwick', 'Ridgeville', 'North Pelham', 'Effingham', 'Fonthill', 'East Fonthill'],
    faqs: [
      {
        q: 'Do you serve all of Pelham, not just Fonthill?',
        a: 'Yes: Fenwick, Ridgeville, North Pelham, Effingham and Fonthill. Pelham borders Welland, where FixAir is based.',
      },
      {
        q: 'One room in my older home never heats. Can that be fixed?',
        a: 'Usually. It is often the ductwork, not the furnace. Where ducts cannot reach a room well, one ductless head is often the simplest fix.',
      },
      {
        q: 'How do I get a quote?',
        a: 'Call Tom at 905-732-2791 or use the contact form. Quotes are free.',
      },
    ],
  },
  {
    slug: 'port-colborne',
    name: 'Port Colborne',
    tagline: 'South Niagara',
    metaTitle: 'Port Colborne HVAC | Furnace & AC Repair | FixAir',
    metaDescription:
      'Residential furnace, AC and heating service in Port Colborne. Local, licensed HVAC from Tom with 25+ years experience. Call 905-732-2791.',
    h1: 'Residential HVAC Services in Port Colborne',
    intro:
      'In south Niagara, Port Colborne homeowners rely on FixAir for honest, expert furnace, air conditioning and heating service.',
    localDetail: [
      'Lakeside living in Port Colborne means homes work hard through humid summers and cold, windy winters. Tom brings 25+ years of residential HVAC experience to keep your system running efficiently in every season.',
      "As a residential-only specialist serving south Niagara, Tom offers something the big companies don't: personal, accountable service from the same technician every time, with honest advice and workmanship you can count on.",
      "From the Sugarloaf and West Side neighbourhoods to homes near the lake and out toward Sherkston, Tom understands what Port Colborne's lakeside climate does to a home. Humid summers and cold, windy winters put real demand on heating and cooling systems, so he sizes equipment to keep your home comfortable and efficient through both.",
    ],
    neighbourhoods: ['Sugarloaf', 'West Side', 'Sherkston', 'Downtown / West Street'],
    faqs: [
      {
        q: 'Do you travel to Port Colborne?',
        a: 'Yes. Tom serves Port Colborne and the surrounding south Niagara area.',
      },
      {
        q: 'What HVAC work do you do in Port Colborne?',
        a: 'Furnace, air conditioning, ductless, boiler, water heater and duct cleaning service for residential homes.',
      },
      {
        q: 'How do I get a quote?',
        a: "Call Tom at 905-732-2791 or use the contact form and he'll get back to you promptly with an honest quote.",
      },
    ],
  },
  {
    slug: 'wainfleet',
    name: 'Wainfleet',
    tagline: 'Rural south Niagara',
    metaTitle: 'Wainfleet HVAC | Furnace, AC & Propane Heat | 24/7',
    metaDescription:
      'Residential HVAC across Wainfleet, Long Beach and Winger: furnace and AC repair, propane and gas heat. Rural specialist, 25+ years. Call 905-732-2791.',
    h1: 'Residential HVAC Services in Wainfleet',
    intro:
      'Wainfleet homeowners rely on FixAir for dependable furnace, air conditioning and heating service, with fast response for the rural properties that big regional outfits often overlook.',
    localDetail: [
      "Wainfleet's rural setting means many homes sit further from the nearest service call, so a heating or cooling breakdown is more than an inconvenience. Tom has spent 25+ years servicing furnaces, air conditioners and ductless systems across south Niagara, and being local to the area means he can get to you quickly.",
      "You get the same person every time. Tom assesses honestly, works cleanly, and stands behind every job. No rotating crews, no hard sell, just reliable heating and cooling for rural and lakeside homes.",
      "From Wainfleet village and the Long Beach shoreline to Chambers Corners, Winger and the farms in between, Tom fits the right system to each property. Rural homes here run their furnace hard through long winters and often benefit from ductless heat pumps, propane furnace service and equipment sized for the demands of country living.",
    ],
    neighbourhoods: ['Wainfleet village', 'Long Beach', 'Chambers Corners', 'Winger', 'Marshville'],
    faqs: [
      {
        q: 'Do you service rural Wainfleet properties?',
        a: 'Yes. Tom regularly serves rural and lakeside homes throughout Wainfleet and south Niagara.',
      },
      {
        q: 'Can you help with a furnace that won’t heat?',
        a: "Yes. Furnace repair is one of Tom's most common calls. Phone 905-732-2791 and he'll respond as quickly as he can.",
      },
      {
        q: 'Do you work on propane furnaces?',
        a: 'Yes. Tom services the gas, propane and ductless systems common in rural Wainfleet homes.',
      },
    ],
  },
  {
    slug: 'haldimand-county',
    name: 'Haldimand County',
    tagline: 'Just beyond Niagara',
    metaTitle: 'Haldimand County AC & Furnace Repair | Caledonia | FixAir',
    metaDescription:
      'AC and furnace repair, installation and service in Caledonia, Dunnville, Cayuga, Hagersville and Jarvis. Call Tom: 905-732-2791 or get a free quote.',
    h1: 'Air Conditioner and Furnace Service in Haldimand County',
    intro:
      'Just beyond the Niagara border, Haldimand County homeowners count on FixAir for honest furnace and air conditioning repair, installation and service from a local specialist.',
    localDetail: [
      'Haldimand County sits right on Niagara’s doorstep, and its homes face the same humid summers and cold winters. Tom brings 25+ years of residential HVAC experience to the county, handling furnace and AC repair, new installations, and seasonal maintenance for homeowners across the region.',
      "With FixAir you get a residential-only specialist who does the work himself. That means an honest diagnosis, a fair quote, and clean workmanship, not a rotating cast of technicians or a pushy sales pitch.",
      'From Dunnville and Caledonia to Cayuga, Hagersville and the rural properties throughout the county, Tom tailors his recommendations to each home. Many county homes rely on gas or propane furnaces and ductless heat pumps, and he sizes and services equipment to keep them comfortable and efficient year-round.',
    ],
    neighbourhoods: ['Dunnville', 'Caledonia', 'Cayuga', 'Hagersville', 'Jarvis'],
    faqs: [
      {
        q: 'Do you service Haldimand County?',
        a: 'Yes. Tom serves all of Haldimand County, including Dunnville, Caledonia, Cayuga, Hagersville and Jarvis, alongside the wider Niagara region.',
      },
      {
        q: 'What HVAC services do you offer in Haldimand County?',
        a: 'Furnace and AC repair and installation, ductless mini-splits, hot water heaters, boilers and duct cleaning for residential homes.',
      },
      {
        q: 'How quickly can you come out?',
        a: "Tom aims to respond quickly, often the same day for urgent no-heat or no-cooling issues. Call 905-732-2791.",
      },
    ],
  },
]
