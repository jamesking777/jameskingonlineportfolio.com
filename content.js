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
  logo: "images/logo-mark.svg",                // your logo, e.g. "images/logo.png". Also used as the browser tab icon
  intro: "Designer working across architecture, furniture, product and jewellery.",
  available: "[Available from January 2027]",

  email: "jamesking777@googlemail.com",
  linkedin: "https://www.linkedin.com/in/jameskingarch/",
  instagram: "https://www.instagram.com/jamesking.arch/",
  cv: "",                    // e.g. "files/James-King-CV.pdf"
  portfolioPdf: "",          // e.g. "files/James-King-Portfolio.pdf"

  /* ---------- ABOUT PAGE ---------- */
  portrait: "",              // e.g. "images/portrait.jpg"
  bio: [
    "[Paragraph 1: who you are and what kind of designer you are. Two or three sentences.]",
    "[Paragraph 2: your training, a degree and masters in architecture, and what you focused on.]",
    "[Paragraph 3: what your sales role taught you about clients, communication and delivery.]"
  ],
  approach: "[One or two sentences on how you approach a design problem.]",

  education: [
    { years: "[20XX–20XX]", title: "[MArch Architecture] (RIBA/ARB Part 2)", place: "[University name]", note: "[Thesis title, grade or prize]" },
    { years: "[20XX–20XX]", title: "[BA (Hons) Architecture] (RIBA/ARB Part 1)", place: "[University name]", note: "[Grade or highlight]" }
  ],
  experience: [
    { years: "[20XX–2026]", title: "[Job title]", place: "[Company]", note: "[What you did, one line. Lead with a result.]" },
    { years: "[20XX–20XX]", title: "[Part 1 Architectural Assistant]", place: "[Practice name]", note: "[Projects, stages and tasks you worked on]" }
  ],
  skills: ["[Design development]", "[Planning drawings]", "[Technical detailing]", "[Model making]", "[Client presentations]", "[Sales and negotiation]"],
  software: ["[Revit]", "[AutoCAD]", "[Rhino]", "[SketchUp]", "[Enscape / V-Ray]", "[Adobe InDesign]", "[Photoshop]"],

  /* ---------- DISCIPLINES (the four tiles on the home page) ---------- */
  disciplines: [
    { id: "architecture", name: "Architecture",   image: "", blurb: "[One line about your architecture work]" },
    { id: "furniture",    name: "Furniture",      image: "", blurb: "[One line about your furniture work]" },
    { id: "product",      name: "Product design", image: "", blurb: "[One line about your product work]" },
    { id: "jewellery",    name: "Jewellery",      image: "", blurb: "[One line about your jewellery work]" }
  ],

  /* ---------- PROJECTS ----------
     slug: short name with no spaces, used in the web address
     discipline: architecture, furniture, product or jewellery
  */
  projects: [
    {
      slug: "thesis",
      discipline: "architecture",
      title: "[Masters thesis project title]",
      type: "[MArch thesis]",
      year: "[20XX]",
      location: "[Town, UK]",
      scale: "[e.g. 2,400 m², 3 storeys]",
      role: "[Individual project]",
      tools: "[Rhino, Enscape, hand drawing]",
      summary: "[Two or three sentences: what it is, who it is for, and the big idea. This is what people read first.]",
      challenge: "[The brief and the problem. What made the site or programme difficult?]",
      thinking: "[How you got to the idea: site analysis, precedents, concept diagrams, options you tested.]",
      resolution: "[How the design works: plan arrangement, structure, materials, environmental strategy, key detail.]",
      team: "",
      hero: "",
      process:  [ { src: "", caption: "[Site analysis]" }, { src: "", caption: "[Concept diagram]" }, { src: "", caption: "[Massing options]" } ],
      drawings: [ { src: "", caption: "[Site plan]" }, { src: "", caption: "[Ground floor plan]" }, { src: "", caption: "[Long section]" }, { src: "", caption: "[Elevation]" }, { src: "", caption: "[Detail section 1:20]" } ],
      gallery:  [ { src: "", caption: "[Exterior render]" }, { src: "", caption: "[Interior render]" }, { src: "", caption: "[Physical model]" } ]
    },
    {
      slug: "studio-project",
      discipline: "architecture",
      title: "[Second architecture project title]",
      type: "[MArch studio project]",
      year: "[20XX]",
      location: "[Town, UK]",
      scale: "[Size]",
      role: "[Individual / group of 3]",
      tools: "[Software]",
      summary: "[Two or three sentences. Pick something different in type or scale from your thesis.]",
      challenge: "[The brief and the problem]",
      thinking: "[How you got to the idea]",
      resolution: "[How the design works]",
      team: "",
      hero: "",
      process:  [ { src: "", caption: "[Concept sketch]" }, { src: "", caption: "[Diagram]" } ],
      drawings: [ { src: "", caption: "[Plan]" }, { src: "", caption: "[Section]" }, { src: "", caption: "[Elevation]" } ],
      gallery:  [ { src: "", caption: "[Render]" }, { src: "", caption: "[Model photo]" } ]
    },
    {
      slug: "practice-work",
      discipline: "architecture",
      title: "[Practice project you worked on]",
      type: "[Part 1 placement, RIBA Stage 2–4]",
      year: "[20XX]",
      location: "[Town, UK]",
      scale: "[Size or value]",
      role: "[Your exact role, e.g. planning drawings and 3D model under project architect]",
      tools: "[Revit, AutoCAD]",
      summary: "[What the project was and what you personally did. Get the practice's permission before showing its drawings.]",
      challenge: "[The client's brief]",
      thinking: "[Your contribution to the design]",
      resolution: "[Drawings or packages you produced]",
      team: "[Practice name. Project architect: Name]",
      hero: "",
      process:  [],
      drawings: [ { src: "", caption: "[Planning drawing]" }, { src: "", caption: "[Construction detail]" } ],
      gallery:  [ { src: "", caption: "[Photo or visual]" } ]
    },
    {
      slug: "furniture-piece",
      discipline: "furniture",
      title: "[Furniture piece name]",
      type: "[Personal project]",
      year: "[20XX]",
      location: "",
      scale: "[W × D × H mm]",
      role: "[Designed and made]",
      tools: "[Oak, steam bending, Fusion 360]",
      summary: "[What it is and the idea behind it]",
      challenge: "[What you set out to solve]",
      thinking: "[Sketches, prototypes, what changed]",
      resolution: "[Final materials, joints, finish]",
      team: "",
      hero: "",
      process:  [ { src: "", caption: "[Sketch]" }, { src: "", caption: "[Prototype]" } ],
      drawings: [ { src: "", caption: "[Orthographic drawing]" } ],
      gallery:  [ { src: "", caption: "[Finished piece]" }, { src: "", caption: "[Detail]" } ]
    },
    {
      slug: "product-design",
      discipline: "product",
      title: "[Product name]",
      type: "[Concept]",
      year: "[20XX]",
      location: "",
      scale: "",
      role: "[Designer]",
      tools: "[Software, materials]",
      summary: "[What it is and who it is for]",
      challenge: "[The problem it solves]",
      thinking: "[Research, sketches, iterations]",
      resolution: "[Final form, materials, how it would be made]",
      team: "",
      hero: "",
      process:  [ { src: "", caption: "[Sketches]" } ],
      drawings: [ { src: "", caption: "[Exploded view]" } ],
      gallery:  [ { src: "", caption: "[Render or prototype]" } ]
    },
    {
      slug: "jewellery-piece",
      discipline: "jewellery",
      title: "[Jewellery piece name]",
      type: "[Personal project]",
      year: "[20XX]",
      location: "",
      scale: "",
      role: "[Designed and made]",
      tools: "[Silver, lost-wax casting]",
      summary: "[What it is and the idea behind it]",
      challenge: "[What you wanted to explore]",
      thinking: "[Sketches, wax models, tests]",
      resolution: "[Final piece: metal, stones, finish]",
      team: "",
      hero: "",
      process:  [ { src: "", caption: "[Sketch or wax model]" } ],
      drawings: [],
      gallery:  [ { src: "", caption: "[Finished piece]" }, { src: "", caption: "[Worn]" } ]
    }
  ]
};
