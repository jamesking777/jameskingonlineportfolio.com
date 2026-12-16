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
      year: "2023",
      location: "",
      scale: "Ground, first and six upper levels",
      role: "",
      tools: "",
      summary: "A car centre with its own race track, built to showcase cars, launch new models, test performance and host events. A sweeping brutalist concrete base of display floors and ramps carries two towers for public viewing, spectators and a VIP lounge, linked by a high-level bridge.",
      challenge: "A destination for cars and the people who love them: a place to showcase cars, launch new models, test performance and host events. The programme brings together a race track, mechanics' workshops, a coffee shop, a bar, a gift shop and viewing platforms, so the circulation of both people and cars had to be considered from the start.",
      thinking: "The design grew out of a series of concept collages exploring concrete car parks, ramps and the drama of cars moving through space.",
      resolution: "The floor is polished concrete with underfloor heating, matching the brutalist exterior: it absorbs heat and releases it slowly through the day, while its finish bounces light onto the display vehicles. A full-height double-glazed curtain wall, 1.5 m panels set on the column centrelines to conceal the structure, hides an integrated fire-proof curtain that also blocks unwanted sun. The roof is a planted green roof over a 200 mm concrete slab, resolved with roof, fire curtain and foundation details at 1:5.",
      team: "",
      hero: "images/projects/ignition-20.jpg",
      process:  [ { src: "images/projects/ignition-19.jpg", caption: "Concept collages" } ],
      drawings: [
        { src: "images/projects/ignition-21.jpg", caption: "Level 00, ground floor plan, 1:250" },
        { src: "images/projects/ignition-22.jpg", caption: "Level 01, first floor plan, 1:250" },
        { src: "images/projects/ignition-23.jpg", caption: "Levels 02 to 08: public observation, spectators, VIP lounge and roof" },
        { src: "images/projects/ignition-24.jpg", caption: "Elevations" },
        { src: "images/projects/ignition-25.jpg", caption: "Elevations" },
        { src: "images/projects/ignition-29.jpg", caption: "Roof detail, 1:5" },
        { src: "images/projects/ignition-30.jpg", caption: "Fire curtain detail" },
        { src: "images/projects/ignition-31.jpg", caption: "Foundation detail, 1:5" }
      ],
      gallery:  [
        { src: "images/projects/ignition-26.jpg", caption: "Approach through the trees" },
        { src: "images/projects/ignition-27.jpg", caption: "Interior display floor" },
        { src: "images/projects/ignition-28.jpg", caption: "Under the concrete canopy" }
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
        { title: "Venice and Carlo Scarpa",
          text: ["If the river was Dover's lost asset, Venice showed what a town built around water can be, and the Venetian architect Carlo Scarpa showed how water itself can become the material of architecture.",
                 "Collages of Dover and Venice side by side helped me picture the High Street as a canal, and a study model let me explore Scarpa's stepped thresholds and channels."],
          rows: [
            [{ src: "images/projects/chalk-water/collage-dover.jpg", cap: "Collage: Dover" }, { src: "images/projects/chalk-water/collage-venice.jpg", cap: "Collage: Venice" }],
            [{ src: "images/projects/chalk-water/scarpa-model.jpg", cap: "Study model after Carlo Scarpa" }]
          ] },
        { title: "The proposal",
          text: ["The project is a water filtration facility on the High Street. Chalk rockfall from the eroding cliffs is ground into sediment and used in the filters, producing pure drinking water with a high mineral content.",
                 "The public can come in to watch and learn about the process, and the water is served in a water bar that nods to Dover's Roman past, from its bathhouses to the Pharos lighthouse on the cliffs. Around the building, the High Street road becomes a canal that brings the River Dour back into the open, turning the street into a miniature Venice where gondolas replace cars."],
          rows: [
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
