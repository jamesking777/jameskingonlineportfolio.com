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
    "Though I appreciate all forms of architecture, I have a particular passion for modernism, especially the work of Le Corbusier, Frank Lloyd Wright and Mies van der Rohe. I'm a firm advocate of “form follows function”, and I believe architects have a vital responsibility to make sustainability a core consideration in every project.",
    "Before studying for my MArch at the University of Greenwich, I worked at DS Squared Architects, contributing to more than ten approved residential developments and taking schemes from concept through to planning. My background in client-facing sales has made me a confident communicator with clients and consultants alike. I also enjoy testing my ideas through hands-on crafting. There's something special about seeing an idea come to life, and the craftsmanship behind it.",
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

  /* ---------- DISCIPLINES ----------
     Filters only show a discipline once it has at least one project. */
  disciplines: [
    { id: "architecture", name: "Architecture",   image: "", blurb: "" },
    { id: "making",       name: "Making",         image: "", blurb: "" },
    { id: "furniture",    name: "Furniture",      image: "", blurb: "" },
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
      discipline: "architecture",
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
      discipline: "architecture",
      title: "Chalk Water",
      type: "University project",
      year: "2023",
      location: "Dover, Kent",
      scale: "",
      role: "",
      tools: "",
      summary: "A water filtration and bottling facility in Dover that draws on the chalk aquifer beneath the town, with a lecture theatre, a private research facility and a roof that collects rainwater.",
      challenge: "Dover faces France across the narrowest part of the English Channel. The White Cliffs are eroding at 22 to 32 cm a year, ten times faster than over the past few thousand years, as stronger storms, rising seas and the loss of beach beneath the cliffs take their toll.",
      thinking: "Research into how chalk is extracted and processed, and into how chalk aquifers store some of the purest water there is, free of bacteria and rich in minerals, shaped a building that treats the chalk as a source of water rather than material to be quarried.",
      resolution: "Water moves through the building in sequence: storage, coagulant mixing, micro-sand mixing, a filter and settling zone, ozonation and final filtration, before bottling. Around this process sit the main entrance, a plant room, a lecture theatre and a private research facility, with a rainwater-collecting roof feeding a well for storage and filtration.",
      team: "",
      hero: "images/projects/chalk-water-14.jpg",
      process:  [
        { src: "images/projects/chalk-water-09.jpg", caption: "Site: Dover and the eroding White Cliffs" },
        { src: "images/projects/chalk-water-10.jpg", caption: "Processing chalk" },
        { src: "images/projects/chalk-water-11.jpg", caption: "Understanding aquifers" }
      ],
      drawings: [ { src: "images/projects/chalk-water-12.jpg", caption: "Plan and long section, 1:250" } ],
      gallery:  [
        { src: "images/projects/chalk-water-13.jpg", caption: "Approach" },
        { src: "images/projects/chalk-water-15.jpg", caption: "Filtration pools" },
        { src: "images/projects/chalk-water-16.jpg", caption: "Interior" },
        { src: "images/projects/chalk-water-17.jpg", caption: "Water wall" },
        { src: "images/projects/chalk-water-18.jpg", caption: "Central courtyard" }
      ]
    },
    {
      slug: "main-road-house",
      discipline: "architecture",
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
      slug: "formwork",
      discipline: "making",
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
    },
    {
      slug: "cavendish-road",
      discipline: "architecture",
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
      discipline: "architecture",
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
    }
  ]
};
