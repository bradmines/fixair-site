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
      'Tom provides residential furnace, air conditioning and ductless service in Virgil and across Niagara-on-the-Lake, from the subdivisions off Niagara Stone Road to the heritage homes of Old Town.',
    localDetail: [
      "Virgil sits in the middle of Niagara-on-the-Lake along Niagara Stone Road, and its housing is a good snapshot of the whole town: established bungalows and split-levels from the 1960s to the 1980s, newer subdivisions built in the last twenty years, and older farmhouses on the surrounding vineyard and orchard land. Each one needs something different from its heating and cooling. The older homes are often on their second or third furnace, with original ductwork and an air conditioner added later, and they are the group most likely to be facing a repair-or-replace decision now.",
      "The newer homes in Virgil, St. Davids and Glendale generally have high-efficiency furnaces with sidewall venting, central air and modern thermostats. Problems there are rarely about age. A blocked condensate line, a failed condensate pump in a finished basement or a thermostat setting can stop a furnace cold, and an air conditioner that runs constantly without cooling is often a dirty filter, a frozen coil or a failed capacitor rather than a dying system. Tom checks the simple causes first and gives you a straight answer.",
      "Old Town is different again. Many of the homes near Queen Street date to the 1800s, and plenty were never built for ductwork. Running new ducts through plaster walls and heritage trim is disruptive, so a ductless mini-split is often the better way to add cooling or improve heating in these homes: small indoor heads, a single refrigerant line to the outdoor unit and no major demolition. Old Town is a heritage district, so before any new outdoor equipment goes in where it can be seen from the street, it is worth checking with the town about what applies to your property. Ductless installation is one of Tom's specialities.",
      "Lake Ontario shapes the climate here, which is why the area grows grapes. Summers are long and humid, and air conditioners work hard to remove moisture as well as heat. An oversized unit cools quickly and shuts off before it has dried the air, leaving the house cool and clammy, so Tom sizes new equipment to the home rather than the floor area. Outdoor units on vineyard and farm properties also collect dust and debris, and a cleaned coil often brings back cooling that seemed lost.",
      "Whatever kind of home you have, you deal with Tom directly: the same person on the phone and on the job, an honest diagnosis, and a clear quote before any work starts.",
    ],
    neighbourhoods: ['Virgil', 'St. Davids', 'Glendale', 'Old Town', 'Queenston', 'McNab'],
    faqs: [
      {
        q: 'Do you provide HVAC service in Virgil?',
        a: 'Yes. Tom serves homes in Virgil and across Niagara-on-the-Lake, including St. Davids, Glendale, Queenston and Old Town. Call 905-732-2791 to book.',
      },
      {
        q: 'My heritage home in Old Town has no ductwork. Can I still get air conditioning?',
        a: 'Yes. A ductless mini-split adds cooling and efficient heating without running ducts through plaster walls. Check with the town about any heritage rules for visible outdoor equipment before installation, and Tom can help you plan a placement that keeps it discreet.',
      },
      {
        q: 'What HVAC services do you offer in Niagara-on-the-Lake?',
        a: 'Furnace and air conditioner repair and installation, ductless mini-splits, hot water heaters, boilers and duct cleaning, all for residential homes.',
      },
      {
        q: 'How do I get a quote?',
        a: "Call Tom at 905-732-2791 or use the contact form. Quotes are free and he'll explain your options honestly.",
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
      'Pelham is more than Fonthill. Tom repairs and installs furnaces, air conditioners and ductless systems for homes across the whole town, from the village streets of Fenwick to the farms and orchards of Ridgeville, North Pelham and Effingham.',
    // Fonthill is part of Pelham and already has dedicated furnace and AC
    // repair pages. Link them here instead of duplicating them under /pelham/.
    relatedCityPages: [
      { citySlug: 'fonthill', slug: 'furnace-repair' },
      { citySlug: 'fonthill', slug: 'ac-repair' },
    ],
    localDetail: [
      "The Town of Pelham covers a lot of ground for its size. Fonthill is the largest community, with its own page on this site, but the rest of the town is a mix of small villages, rural roads and working farmland: Fenwick around Canboro Road and Balfour Street, Ridgeville further along Canboro, North Pelham and Effingham up toward the Short Hills. Pelham borders Welland, FixAir home base, so wherever you are in the town it is one of the shorter drives Tom makes.",
      "The housing changes as you move across the town, and so does the heating and cooling work. Fenwick and Ridgeville have older village homes, some well over a century old, where the heating has been replaced several times and the ductwork has been extended with every renovation. Those homes tend to have small return air ducts and long runs to the back bedrooms, which shows up as rooms that never get warm in January or cool in July. A new furnace alone will not fix that. Tom looks at the airflow first and tells you whether a duct change, a ductless head for the problem room or a properly sized replacement is the right answer.",
      "Out on the rural roads around North Pelham and Effingham, properties are larger and more spread out, and many homes sit on higher, exposed ground. Wind drives cold air through every gap in an older house, so furnaces run long cycles in a cold snap, and the sidewall vents on high-efficiency furnaces can drift over with snow. If your furnace locks out during a storm, check that both plastic pipes outside are clear before assuming it has failed. Air conditioners on farm properties have their own problem: outdoor units next to orchards and fields pull in dust, blossoms and debris that pack the coil and cut cooling capacity.",
      "Newer construction is part of Pelham too, especially on the east side of Fonthill, and those homes bring modern high-efficiency furnaces, communicating thermostats and condensate pumps. When one of those stops working, the cause is often a blocked condensate line or a control setting rather than a broken part, and Tom checks the simple things first. Whatever the age of the house, you get the same person on every visit, an honest diagnosis and a clear quote before any work starts.",
      "For furnace and air conditioner repair specifically, see the Fonthill and Pelham furnace repair and AC repair pages linked below. They cover the faults Tom sees most often in Pelham homes in more detail, from zoned systems and two-stage furnaces to wind-exposed venting.",
    ],
    neighbourhoods: ['Fenwick', 'Ridgeville', 'North Pelham', 'Effingham', 'Fonthill', 'East Fonthill'],
    faqs: [
      {
        q: 'Do you serve all of the Town of Pelham, not just Fonthill?',
        a: 'Yes. Tom serves homes across Pelham, including Fenwick, Ridgeville, North Pelham, Effingham and Fonthill. Pelham borders Welland, where FixAir is based.',
      },
      {
        q: 'What HVAC services do you offer in Pelham?',
        a: 'Furnace and air conditioner repair and installation, ductless mini-splits, hot water heaters, boilers and duct cleaning, all for residential homes.',
      },
      {
        q: 'One room in my older Fenwick home never heats properly. Can that be fixed?',
        a: 'Usually. In older village homes it is often a ductwork problem rather than a furnace problem: a long run, a crushed duct or too little return air. Tom checks the airflow first. Where ducts cannot reach a room well, a single ductless head is often the simplest fix.',
      },
      {
        q: 'How do I get a quote?',
        a: "Call Tom at 905-732-2791 or use the contact form. Quotes are free and he'll tell you honestly whether a repair or a replacement makes more sense.",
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
    metaTitle: 'Haldimand County HVAC | Furnace & AC Repair | FixAir',
    metaDescription:
      'Furnace and air conditioner repair in Dunnville, Caledonia, Cayuga and Hagersville. Licensed local HVAC. Call Tom: 905-732-2791.',
    h1: 'Residential HVAC Services in Haldimand County',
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
        a: 'Yes. Tom serves Haldimand County (including Dunnville, Caledonia, Cayuga and Hagersville) alongside the wider Niagara region.',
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
