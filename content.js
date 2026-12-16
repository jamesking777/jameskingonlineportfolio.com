/*
  ============================================================
  YOUR WEBSITE CONTENT — this is the only file you need to edit.
  ============================================================
  • Replace anything in [SQUARE BRACKETS] with your own words.
  • Keep the quote marks "..." around every piece of text.
  • Images: put your files in the /images folder, then type the
    file name, e.g. hero: "images/riverside-hero.jpg".
    Leave an image as "" and the site shows a labelled grey box.
  • Projects show in the order listed: put your strongest first.
  • To remove a project, delete everything from its { to its },
  • To add one, copy a whole project block and change the slug.
*/

window.SITE = {
  name: "James King",
  role: "Part 2 Architectural Assistant",          // never "Architect" until ARB-registered
  location: "London, UK",
  logo: "images/jk-logo.svg",                // your logo, e.g. "images/logo.png". Also used as the browser tab icon
  intro: "Designer working across architecture, furniture, product and jewellery.",
  available: "Available immediately, no notice period",

  email: "jamesking777@googlemail.com",
  linkedin: "https://www.linkedin.com/in/jameskingarch/",
  instagram: "https://www.instagram.com/jamesking.arch/",
  cv: "",                    // e.g. "files/James-King-CV.pdf"
  portfolioPdf: "",          // e.g. "files/James-King-Portfolio.pdf"

  /* ---------- ABOUT PAGE ---------- */
  portrait: "images/portrait.jpg?v4",              // e.g. "images/portrait.jpg"
  bio: [
    "Though I appreciate all forms of architecture, I have a particular passion for modernism, especially the work of Le Corbusier, Frank Lloyd Wright and Mies van der Rohe. I'm drawn to the idea that form follows function, and I see sustainability as central to every project.",
    "Before studying for my MArch at the University of Greenwich, I worked at DS Squared Architects, contributing to more than ten approved residential developments, from initial site surveys through to submitting planning applications. My background in client-facing sales has made me a confident communicator with clients and consultants alike. I also enjoy testing my ideas through hands-on crafting, and I love seeing an idea become something real.",
    "Beyond architecture, I'm fascinated by how things are designed and made, from cars and vintage watches to furniture and jewellery."
  ],
  approach: "",

  education: [
    { years: "2023–2025", title: "MArch Architecture (RIBA Part 2)", place: "University of Greenwich", note: "" },
    { years: "2018–2021", title: "BA (Hons) Architecture (RIBA Part 1)", place: "Nottingham Trent University", note: "Awarded Best Sustainable Urban Landscaping Solution 2019 for a city planning scheme" }
  ],
  experience: [
    { years: "2026–2027", title: "Interior Design Consultant", place: "Soho House", note: "Generated £250,000 in revenue over six months, with a focus on customer experience and building a base of returning clients. Advised international clients from Dubai, Qatar, Abu Dhabi, France and Australia, and arranged delivery and after-sales support." },
    { years: "2024–2026", title: "Sales Assistant", place: "Dickies / Eastpak", note: "Achieved top monthly sales results on multiple occasions. Delivered customer service and maintained stock and store standards, building confidence in client-facing communication." },
    { years: "2022–2023", title: "Architectural Assistant", place: "DS Squared Architects", note: "Worked on residential new-builds and extensions, contributing to more than ten approved developments. Took schemes from measured surveys and concept design through planning submissions, technical drawing packages and construction stage." },
    { years: "2021–2022", title: "Administrator / Negotiator", place: "Goldschmidt & Howland", note: "Handled day-to-day office administration, drawing up tenancy agreements and scheduling and logging meetings and viewings for colleagues. Sourced and logged new clients and acted as a point of contact between clients and landlords." }
  ],
  skills: ["Design development", "Measured surveys", "Planning applications", "Technical drawing packages", "Sketching", "Rendering", "Model making and fabrication", "Presentation", "Branding and graphic layout", "Web design", "Client relations", "Communication", "Organisation", "Sales and negotiation"],
  software: ["Revit", "AutoCAD", "SketchUp", "Rhino", "MicroStation", "V-Ray", "Twinmotion", "Adobe Photoshop", "Adobe Illustrator", "Adobe InDesign", "Premiere Pro", "Final Cut Pro", "Microsoft Office"],

  /* Home page slideshow: project slugs in order. Uses a project's "slide" image if set, otherwise its hero. */
  slideshow: ["chalk-water", "ignition-automotive-centre", "main-road-house", "formwork"],

  /* ---------- DISCIPLINES ----------
     Filters only show a discipline once it has at least one project. */
  disciplines: [
    { id: "university",   name: "University",     image: "", blurb: "" },
    { id: "professional", name: "Professional",   image: "", blurb: "" },
    { id: "product",      name: "Product design", image: "", blurb: "" },
    { id: "jewellery",    name: "Jewellery",      image: "", blurb: "" }
  ],

  /* ---------- PROJECTS ----------
     Strongest first. The first project is the big featured image on the home page.
     Leave a field as "" to hide it on the site.
  */
  projects: [
    {
      slug: "ignition-automotive-centre",
      discipline: "university",
      title: "Ignition Automotive Centre",
      type: "University project",
      year: "2023–24",
      location: "RAF Grove, Oxfordshire",
      scale: "Ground, first and six upper levels",
      role: "MArch, Unit 16 ‘Stocktaking’, University of Greenwich",
      tools: "",
      summary: "A home for vintage and rare cars on a decommissioned RAF airfield in Oxfordshire, outside every low-emission zone, where classic cars can be worked on, driven and admired. Its curved, brutalist form grew from the same plaster-and-balloon technique used to design my own car.",
      team: "",
      hero: "images/projects/ignition-20.jpg",
      book: { src: "files/ignition-project-book.pdf", label: "Download the full project book", meta: "PDF, 41 pages, 10 MB" },
      story: [
        { title: "The brief",
          text: ["Unit 16's brief, ‘Stocktaking’, was rooted in land. I read it as a project about land sensitivity and compromise, and found my way in through a personal passion: cars, and in particular the 1994 Toyota Soarer I restored between 2022 and 2023.",
                 "In 2024 I had to part ways with that car because of the expansion of London's ULEZ. So I set out to design the opposite of a limit: a car hub where vintage and rare cars can be worked on, driven and admired."],
          rows: [
            [{ src: "images/projects/ignition/soarer.jpg", cap: "Restoring my Toyota Soarer, 2022–23" }]
          ] },
        { title: "Shaping with plaster",
          text: ["The Soarer was designed by Calty Design Research, Toyota's Californian studio. One of its senior designers, Erwin Lui, filled balloons with plaster and shaped them by hand as they hardened, then photographed and projected the forms to find the car's curves.",
                 "I repeated the experiment. Pouring plaster into balloons and manipulating it before it set taught me the limits and possibilities of moulding, and I suspect concrete behaves the same way: the texture and shape of the formwork is imprinted on the cast. I went on to texture experiments and fabric casting, and finally built a contraption for making fabric-formed plaster sculptures, which later became my Formwork project."],
          rows: [
            [{ src: "images/projects/ignition/balloons.jpg", cap: "Shaping plaster-filled balloons by hand" }],
            [{ src: "images/projects/ignition/plaster-1.jpg", cap: "Balloon cast" }, { src: "images/projects/ignition/plaster-4.jpg", cap: "Balloon casts, bound with string" }],
            [{ src: "images/projects/ignition/crumpled-1.jpg", cap: "Texture experiment" }, { src: "images/projects/ignition/crumpled-2.jpg", cap: "Texture experiment, detail" }],
            [{ src: "images/projects/ignition/texture.jpg", cap: "Texture experiments" }, { src: "images/projects/ignition/fabric.jpg", cap: "Fabric casting" }],
            [{ src: "images/projects/ignition/contraption.jpg", cap: "The fabric-forming contraption" }]
          ] },
        { title: "Finding the site",
          text: ["The site had to sit outside every ULEZ and low-emission zone, so owners of older, non-compliant cars could visit without a charge. It also needed to be close to the people who own them: most of the UK's classic cars are in the south of England, in Kent, Essex and Surrey.",
                 "Finally, it needed space and tarmac. Abandoned airfields have both, much like the Top Gear test track at Dunsfold Aerodrome. I chose RAF Grove, near Wantage in Oxfordshire, opened in 1942 and later used by the US Army Air Forces as a tactical air depot. The land is almost completely flat, has no trees to remove, and still has its long concrete runways."],
          rows: [
            [{ src: "images/projects/ignition/map-uk.jpg", cap: "Low-emission zones across the UK" }, { src: "images/projects/ignition/map-oxon.jpg", cap: "The site in Oxfordshire" }],
            [{ src: "images/projects/ignition/site-circle.jpg", cap: "RAF Grove: wind and sun" }, { src: "images/projects/ignition/site-context.jpg", cap: "Response to context" }]
          ] },
        { title: "Working with the land",
          text: ["The building sits about three quarters of the way down the old runway, which at a quarter of a mile is the exact length of a drag strip. Cars can build up real speed in front of spectators, and the noise stays well away from the homes to the south.",
                 "The plan is turned slightly to catch the prevailing south-westerly wind, which ventilates the building and carries fumes away into a new belt of trees that acts as a carbon catch. The existing tarmac becomes the driving tracks, the flat ground avoids heavy excavation, and the rear façade overhangs the track so drivers are never dazzled by the sun."],
          rows: [
            [{ src: "images/projects/ignition/orientation.jpg", cap: "Orientation on the runway" }, { src: "images/projects/ignition/curves.jpg", cap: "Curves set out to road-legal turning dimensions" }]
          ] },
        { title: "Concept collages",
          text: ["A series of concept collages explored the drama of cars and concrete: drag racing in front of brutalist towers, car stacks, and showrooms where the cars are the exhibition. They set the tone for a building that celebrates an aesthetic many would call undesirable."],
          rows: [
            [{ src: "images/projects/ignition/collage-5.jpg", cap: "" }, { src: "images/projects/ignition/collage-6.jpg", cap: "" }],
            [{ src: "images/projects/ignition/collage-1.jpg", cap: "" }, { src: "images/projects/ignition/collage-2.jpg", cap: "" }],
            [{ src: "images/projects/ignition/collage-3.jpg", cap: "" }, { src: "images/projects/ignition/collage-4.jpg", cap: "" }],
            [{ src: "images/projects/ignition/collage-7.jpg", cap: "" }, { src: "images/projects/ignition/collage-8.jpg", cap: "" }]
          ] },
        { title: "Designed around the car",
          text: ["The building has no sharp edges. Like car bodywork it is all curves, which also makes it easy to drive through, and every corner is set to road-legal turning dimensions. Ceilings are 5 m high, with a void linking the ground and first floors.",
                 "Display bays on the first floor are 2.5 m by 6 m, set within a 9 m depth so cars can circulate and park with ease, and a ramp leads up to them. Everything sits on a 1.5 m structural grid. All services and circulation are gathered into two central cores, leaving the perimeter clear for the cars on show, and slender 305 × 305 mm columns let the building appear to float on glass. A bespoke curved bar and seating piece in white lacquered wood and stainless steel takes its cue from mushroom columns."],
          rows: [
            [{ src: "images/projects/ignition/parking.jpg", cap: "Display parking geometry" }, { src: "images/projects/ignition/grid.jpg", cap: "Layout on the 1.5 m grid, with two central cores" }],
            [{ src: "images/projects/ignition/ramps.jpg", cap: "Testing the ramp to the first floor" }],
            [{ src: "images/projects/ignition/columns.jpg", cap: "Column design" }, { src: "images/projects/ignition/bar-section-2.jpg", cap: "Bespoke bar and seating" }]
          ] },
        { title: "Plans and elevations",
          text: ["The ground floor holds the entrance and help desk, a gift shop, a car vending machine, a VIP car display, a garage with dyno equipment, a driving simulator room, a café and an internal display track, the ‘catwalk’. Above, a viewing balcony and observation lounge overlook the display cars, and two towers rise to observation balconies, private offices, a commentators' area and a VIP ‘overview’ bar."],
          rows: [
            [{ src: "images/projects/ignition/plan-ground.jpg", cap: "Ground floor plan, 1:500" }],
            [{ src: "images/projects/ignition/plan-first.jpg", cap: "First floor plan, 1:500" }],
            [{ src: "images/projects/ignition-23.jpg", cap: "Upper levels: observation, spectators, VIP lounge and roof" }],
            [{ src: "images/projects/ignition/elev-1.jpg", cap: "Rendered elevation" }, { src: "images/projects/ignition/elev-2.jpg", cap: "Rendered elevation" }],
            [{ src: "images/projects/ignition/elev-3.jpg", cap: "Rendered elevation" }, { src: "images/projects/ignition/elev-4.jpg", cap: "Rendered elevation" }]
          ] },
        { title: "Detailing",
          text: ["Full-height glazing in 1.5 m panels follows the column centrelines to hide the structure. Fire-resistant curtains are built into the ceiling and double as blackout blinds for grand reveals. Shallow pad and strip foundations use less concrete and labour than piles, which the light load does not need, and the floors are finished in 1 m square reflective tiles with fine 1.5 mm joints that echo the grid."],
          rows: [
            [{ src: "images/projects/ignition/glazing.jpg", cap: "Glazing and services" }, { src: "images/projects/ignition/floor-buildup.jpg", cap: "Floor build-up" }],
            [{ src: "images/projects/ignition-29.jpg", cap: "Roof detail, 1:5" }],
            [{ src: "images/projects/ignition-30.jpg", cap: "Fire curtain detail" }, { src: "images/projects/ignition-31.jpg", cap: "Foundation detail, 1:5" }]
          ] },
        { title: "The building",
          text: ["A sweeping concrete base of display floors and ramps carries two towers linked by a high-level bridge. Polished concrete floors with underfloor heating absorb warmth and release it slowly through the day while bouncing light onto the cars, and a planted green roof tops the base."],
          rows: [
            [{ src: "images/projects/ignition-26.jpg", cap: "Approach through the trees" }],
            [{ src: "images/projects/ignition-27.jpg", cap: "The display floor" }, { src: "images/projects/ignition-28.jpg", cap: "Under the concrete canopy" }]
          ] }
      ]
    },
    {
      slug: "chalk-water",
      discipline: "university",
      title: "Chalk Water",
      type: "University project",
      year: "2024–25",
      location: "Dover High Street, Kent",
      scale: "",
      role: "MArch, Unit 14 ‘States of Matter’, University of Greenwich",
      tools: "Rhino, Twinmotion, Photoshop, model making",
      summary: "A water filtration facility on Dover High Street that turns chalk from the eroding White Cliffs into a filter for drinking water, and turns the street itself into a canal that brings the town's forgotten chalk stream back into the open.",
      team: "Tutors: Nicholas Szczepaniak and Wen Ying Teh",
      hero: "images/projects/chalk-water/r-collection.jpg",
      slide: "images/projects/chalk-water/r-educating.jpg",
      book: { src: "files/chalk-water-project-book.pdf", label: "Download the full project book", meta: "PDF, 85 pages, 15 MB" },
      /* Long-form case study. Each chapter has text and rows of images:
         a row with one image runs full width, a row with two sits side by side. */
      story: [
        { title: "The brief",
          text: ["Unit 14, ‘States of Matter’, asked us to explore the architectural possibilities of solid, liquid, gas and plasma, and the transitions between them, at the meeting point of architecture, art and science.",
                 "I read the brief as an invitation to manipulate a material through hands-on experiments, then put what I learned to work solving a real problem."],
          rows: [] },
        { title: "Dover and the White Cliffs",
          text: ["Dover faces France across the narrowest part of the English Channel, and people have passed through it for 6,000 years. The Romans called the town Dubris, after the British word for ‘waters’.",
                 "What caught my attention first was the White Cliffs. They are made of chalk, and they are eroding at 22 to 32 cm a year, ten times faster than over the past few thousand years, as stronger storms, rising seas and the loss of beach beneath them take their toll."],
          rows: [
            [{ src: "images/projects/chalk-water/cliffs.jpg", cap: "The White Cliffs of Dover" }],
            [{ src: "images/projects/chalk-water/erosion.jpg", cap: "How the sea undercuts the cliff until it collapses" }]
          ] },
        { title: "Making with chalk",
          text: ["Chalk is a soft white rock made almost entirely of calcium carbonate, laid down on the sea floor from the remains of tiny marine organisms. I studied how it is quarried, crushed and processed, then began making my own.",
                 "I cast blocks, columns and small houses, and built simple contraptions to test how the material behaves under impact and in water. The experiments showed me a material that is fragile, porous and endlessly reusable."],
          rows: [
            [{ src: "images/projects/chalk-water/chalk-block.jpg", cap: "Cast chalk block" }, { src: "images/projects/chalk-water/impact.jpg", cap: "Impact test" }],
            [{ src: "images/projects/chalk-water/chalk-columns.jpg", cap: "Cast chalk columns" }],
            [{ src: "images/projects/chalk-water/chalk-house-1.jpg", cap: "Chalk house" }, { src: "images/projects/chalk-water/chalk-house-2.jpg", cap: "Chalk house, weathered" }],
            [{ src: "images/projects/chalk-water/contraption.jpg", cap: "Testing contraption" }]
          ] },
        { title: "Water through chalk",
          text: ["Chalk is also one of nature's best filters. Water seeps through it into aquifers that hold some of the purest water there is, free of bacteria and rich in minerals, and feeds chalk streams: rivers so clear and stable that there are only around 200 in the world, 85% of them in England.",
                 "Dover has one. The River Dour rises at Temple Ewell and runs four miles to the harbour. It once formed the estuary that made Dover a port and powered the town's mills, but today it runs hidden in a culvert, parallel to the High Street and largely unnoticed."],
          rows: [
            [{ src: "images/projects/chalk-water/river-map.jpg", cap: "The River Dour, from Temple Ewell to the harbour" }, { src: "images/projects/chalk-water/river-site.jpg", cap: "The river runs alongside the High Street site" }]
          ] },
        { title: "The proposal",
          text: ["The project is a water filtration facility on the High Street. Chalk rockfall from the eroding cliffs is ground into sediment and used in the filters, producing pure drinking water with a high mineral content.",
                 "The public can come in to watch and learn about the process, and the water is served in a water bar that nods to Dover's Roman past, from its bathhouses to the Pharos lighthouse on the cliffs. Around the building, the High Street road becomes a canal that brings the River Dour back into the open, turning the street into a miniature Venice where gondolas replace cars."],
          rows: [
            [{ src: "images/projects/chalk-water/collage-dover.jpg", cap: "Collage: Dover" }, { src: "images/projects/chalk-water/collage-venice.jpg", cap: "Collage: Venice" }],
            [{ src: "images/projects/chalk-water/programme.jpg", cap: "Programme: collection, storage, filtration, packaging and the water bar" }, { src: "images/projects/chalk-water/massing.jpg", cap: "Massing on the new canal" }]
          ] },
        { title: "Design development",
          text: ["The building grew out of the filter itself. I started from a three-stage water filter and scaled it up: the sediment funnel became the form of the building, and the funnel became a glass roof that collects rainwater and channels it down through the core into a well, where filtering begins.",
                 "A concept model of the well, a suspended chalk bridge to the public walkway and a stepped lecture theatre followed. Everything was modelled in Rhino, rendered in Twinmotion and finished in Photoshop."],
          rows: [
            [{ src: "images/projects/chalk-water/filter-funnel.jpg", cap: "From filter to building" }, { src: "images/projects/chalk-water/well-model.jpg", cap: "Concept model of the water storage well" }],
            [{ src: "images/projects/chalk-water/funnel-roof.jpg", cap: "Funnel roof on the massing model" }],
            [{ src: "images/projects/chalk-water/exploded.jpg", cap: "Massing model, exploded" }],
            [{ src: "images/projects/chalk-water/building-3d.jpg", cap: "The whole building in 3D" }, { src: "images/projects/chalk-water/bridge.jpg", cap: "Bridge development" }]
          ] },
        { title: "The building",
          text: ["Water sets the pace of the whole building. It falls from the funnel roof, through the core and into the well, and visitors follow it on a spiral stair, across a bridge that hovers just above the canal, and past every stage of the filtration process."],
          rows: [
            [{ src: "images/projects/chalk-water/r-revival.jpg", title: "Dover's River Revival", cap: "Recycled chalk walkways line the revived River Dour. Gondolas replace cars, and the water is constantly filtered." }],
            [{ src: "images/projects/chalk-water/r-walking.jpg", title: "Walking on Water", cap: "A suspended chalk bridge sits inches above the river, drawing water up and releasing it from above." },
             { src: "images/projects/chalk-water/r-taste.jpg", title: "A Taste of What's to Come", cap: "Water cascades from the roof beside the bridge. Recycled chalk and timber underline the facility's eco-friendly aims." }],
            [{ src: "images/projects/chalk-water/r-educating.jpg", title: "Educating the Next Generation", cap: "A double-height lecture theatre spans the public and private areas beneath the glass funnel roof, with a waterfall running through the core." }],
            [{ src: "images/projects/chalk-water/r-process.jpg", title: "Trust the Process", cap: "On the ground floor, the public can watch the whole filtration process." },
             { src: "images/projects/chalk-water/r-climbing.jpg", title: "Climbing up the Waterfall", cap: "A spiral stair of rough chalk wraps around the central waterfall." }],
            [{ src: "images/projects/chalk-water/r-rain.jpg", title: "Rain Dance", cap: "Rain falling after dark adds to the water that will be filtered and shared around Dover." },
             { src: "images/projects/chalk-water/r-funnel.jpg", title: "Funnelling the Sky", cap: "The glass funnel roof collects rainwater and directs it to the well." }],
            [{ src: "images/projects/chalk-water/r-drinking.jpg", title: "Drinking Chalk", cap: "One of the chalk water filters set within the revived River Dour." },
             { src: "images/projects/chalk-water/r-collection.jpg", title: "Water Collection Run", cap: "A gondolier leaves with four gallons of fresh, filtered water for his family or his restaurant." }],
            [{ src: "images/projects/chalk-water/r-well.jpg", title: "The Alkaline Well", cap: "Four giant chalk-filled filters sit at the bottom of the well, so large that staff need diving gear to reach them." }]
          ] },
        { title: "Drawings",
          text: ["Water is stored, mixed with a coagulant and micro-sand, settled, ozonated and filtered before it is bottled. Around this sequence sit the main entrance, a plant room, the lecture theatre, a private research facility, the rainwater-collecting roof and the well."],
          rows: [
            [{ src: "images/projects/chalk-water/site-plan.jpg", cap: "Site plan, 1:500" }, { src: "images/projects/chalk-water/ground-plan.jpg", cap: "Ground floor plan, 1:250" }],
            [{ src: "images/projects/chalk-water/long-section.jpg", cap: "Long section, 1:250" }],
            [{ src: "images/projects/chalk-water/short-section.jpg", cap: "Short section, 1:250" }, { src: "images/projects/chalk-water/elevation.jpg", cap: "Front elevation, 1:250" }]
          ] }
      ]
    },
    {
      slug: "main-road-house",
      discipline: "professional",
      title: "Main Road House",
      type: "Professional work",
      year: "2023",
      location: "Kent",
      scale: "Six bedrooms over four levels",
      role: "Architectural Assistant",
      tools: "",
      summary: "A contemporary private residence in Kent, organised across four levels, with six bedrooms and layered living spaces, including sunken living and dining areas that strengthen spatial hierarchy and connection.",
      challenge: "",
      thinking: "The design explores sectional variation and volumetric clarity to create a refined and experiential domestic environment.",
      resolution: "The basement holds a private spa, a wine cellar and a swimming pool with a glazed side that brings light and visual depth below ground. Supporting spaces, including a generous garage, are integrated seamlessly.",
      team: "DS Squared Architects",
      hero: "images/projects/main-road-house-03.jpg",
      process:  [],
      drawings: [ { src: "images/projects/main-road-house-04.jpg", caption: "Proposed elevations and sections" } ],
      gallery:  []
    },
    {
      slug: "cavendish-road",
      discipline: "professional",
      title: "Cavendish Road",
      type: "Professional work",
      year: "2023",
      location: "",
      scale: "",
      role: "Architectural Assistant",
      tools: "",
      summary: "A residential project in practice, shown through a rendered plan, proposed elevations and site and floor plans.",
      challenge: "",
      thinking: "",
      resolution: "",
      team: "DS Squared Architects",
      hero: "images/projects/cavendish-road-07.jpg",
      process:  [],
      drawings: [ { src: "images/projects/cavendish-road-08.jpg", caption: "Proposed elevations and plans" } ],
      gallery:  []
    },
    {
      slug: "oc-groundsman",
      discipline: "professional",
      title: "OC Groundsman",
      type: "Professional work",
      year: "2023",
      location: "",
      scale: "",
      role: "Architectural Assistant",
      tools: "",
      summary: "A residential project in practice, shown through a rendered ground floor plan, elevations and a proposed roof plan.",
      challenge: "",
      thinking: "",
      resolution: "",
      team: "DS Squared Architects",
      hero: "images/projects/oc-groundsman-05.jpg",
      process:  [],
      drawings: [ { src: "images/projects/oc-groundsman-06.jpg", caption: "Elevations and proposed roof plan" } ],
      gallery:  []
    },
    {
      slug: "formwork",
      discipline: "product",
      title: "Form Work",
      type: "University project",
      year: "2023",
      location: "",
      scale: "",
      role: "",
      tools: "Plaster, fabric, timber",
      summary: "A tool I invented for fabric forming plaster: a frame that holds a fabric cocoon while the plaster sets, with interchangeable attachments that generate a different sculptural outcome each time.",
      challenge: "To design a tool for fabric forming, where the shape of a cast comes from how the fabric is held and pressed rather than from a rigid mould, and to make that tool generate many outcomes, not just one.",
      thinking: "After initial experiments, the design developed to bring voids into the sculpture and to let the plaster set within the formwork. Compressing wooden panels against the fabric captures, guides and holds the plaster mix where it is wanted.",
      resolution: "The final contraption accepts different imprint attachments, so one frame can produce a variety of sculptural outcomes.",
      team: "",
      hero: "images/projects/formwork-34.jpg",
      process:  [
        { src: "images/projects/formwork-32.jpg", caption: "Fabric forming experiments" },
        { src: "images/projects/formwork-33.jpg", caption: "Fabric forming developed" }
      ],
      drawings: [],
      gallery:  [
        { src: "images/projects/formwork-35.jpg", caption: "Inside the frame" },
        { src: "images/projects/formwork-36.jpg", caption: "Imprint attachment" },
        { src: "images/projects/formwork-37.jpg", caption: "Cast detail" }
      ]
    }
  ]
};
