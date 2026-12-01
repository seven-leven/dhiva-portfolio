// All the site's words and pictures live here. Edit this file to update the site; no other file needs changing.
// Each project: its semester, title, one line, the sections of text (from the portfolio), and the portfolio pages
// shown on its page (img/pages/pNN.webp, NN = the page in the portfolio PDF).
window.SITE = {
  name: "Dhiva Abdul Muhaimin",
  role: "Architecture",
  school: "BA Architectural Design · The Maldives National University · 2023 –",
  email: "dhivaabdulmuhaimin@gmail.com",
  statement: "Third-year Bachelor of Architecture undergraduate with a strong interest in architectural design, visualization, and creative exploration. Enjoys working independently and passionate about creative processes and translating ideas into tangible architectural solutions.",
  education: [
    ["2023 – present", "Bachelor of Arts in Architectural Design", "The Maldives National University"],
    ["2021", "A Level", "Villa International High School"],
    ["2019", "O Level", "Ghaazee School"],
  ],
  experience: [
    ["2026", "Intern Architect", "Artefact"],
    ["2022", "Clinical Assistant", "Treetop Hospital laboratory"],
  ],
  skills: ["AutoCAD", "Revit", "SketchUp", "Archicad", "Rhino 3D", "Adobe Photoshop", "Adobe InDesign", "Adobe Illustrator", "Canva", "Manual sketching and rendering"],
};

window.PROJECTS = [
  {
    no: 1, sem: "Semester 1", year: "2023", kind: "Hideout space · K. Malé", title: "Hide Out Space", card: "img/cards/project1.webp",
    line: "A hideout retreat for a fictional client, Alice in Wonderland, shaped by the growth of a tree.",
    sections: [
      ["Site", "A corner plot near the surfing zone of Malé, facing the sea and the bridge view platform."],
      ["Concept", "A character-driven architectural exploration designed around the fictional client Alice in Wonderland, exploring her desire for independence and self-discovery. Inspired by the growth of a tree, the building abstracts its journey from grounded roots to light, open leaves."],
      ["Form", "Solid surfaces gradually dissolve into transparency, while enclosed spaces open into terraces and diffused light, representing a transition from reality toward imagination, freedom, and growth. A lifted ground plane marks her arrival into her world."],
    ],
    figures: [{"src": "img/fig/p1_00.webp", "cap": "Elevations 1 and 2: the facade opens up as it rises, from reality toward imagination", "wide": true}, {"src": "img/fig/p1_01.webp", "cap": "Sections 1 and 2: heavier, enclosed bedroom levels below, open terraces above", "wide": true}, {"src": "img/fig/p1_02.webp", "cap": "Form development and floor plans", "wide": false}, {"src": "img/fig/p1_03.webp", "cap": "Site location and parti diagram: the growth of a tree", "wide": false}],
    pages: [6, 7, 8, 9],
  },
  {
    no: 2, sem: "Semester 2", year: "2024", kind: "Vacation retreat home · K. Kaashidhoo", title: "Balance in Movement", card: "img/cards/project2.webp",
    line: "A client's vacation retreat home, its movement centred on a courtyard open to the sky.",
    sections: [
      ["Site", "A plot on the north side of K. Kaashidhoo, facing the sea, with abundant greenery around it."],
      ["Concept", "Balance in Movement is a setting where people are seamlessly connected to the surrounding environment, abundant with greenery. The flow of circulation is centred on a focal courtyard, where a person’s movement is linked to the rhythm of nature’s motion."],
      ["Climate", "Higher roof volumes open up the social areas; lower volumes give intimacy to the private rooms. Extended shading intercepts the low evening sun, and the open-to-sky courtyard brings light, air and openness into the heart of the house."],
    ],
    figures: [{"src": "img/fig/p2_00.webp", "cap": "Axonometric section of the house, painted in watercolour", "wide": true}, {"src": "img/fig/p2_01.webp", "cap": "Site analysis: a plot on the north side of K. Kaashidhoo, facing the sea", "wide": false}, {"src": "img/fig/p2_02.webp", "cap": "Ground floor plan, organised around a central courtyard", "wide": false}, {"src": "img/fig/p2_03.webp", "cap": "Form development: a cube set back, broken down for voids and wind corridors", "wide": false}, {"src": "img/fig/p2_04.webp", "cap": "Front and side elevations: shading, high roofs over living spaces, low roofs over bedrooms", "wide": false}],
    pages: [10, 11, 12, 13],
  },
  {
    no: 3, sem: "Semester 3", year: "2025", kind: "Mixed-use residential · K. Malé", title: "Collective Strings", card: "img/cards/project3.webp",
    line: "A mixed-use residential development in Galolhu, Malé, reviving the neighbourhood's social fabric.",
    sections: [
      ["Site", "Galolhu district, Malé."],
      ["Concept", "The building endeavours to revive the dispersed social fabric and under-expressed historical narratives of the environment, by catering to the community engagement network and cultural legacy. This space aims to leave a lasting imprint on users, fostering connections and forging bonds that extend beyond mere surface interactions."],
      ["Programme", "The ground and first floors hold communal functions: a multipurpose hall, meeting rooms and a play area. Above them, studio and family apartments with high natural light."],
    ],
    figures: [{"src": "img/fig/p3_00.webp", "cap": "Sectional blowup: studio apartments, the meeting room, the multipurpose hall and the play area", "wide": true}, {"src": "img/fig/p3_01.webp", "cap": "Site analysis: Galolhu, Malé", "wide": false}, {"src": "img/fig/p3_02.webp", "cap": "Massing: communal floors below, homes above, round one core", "wide": false}, {"src": "img/fig/p3_03.webp", "cap": "Form development: the floors broken apart for light and air", "wide": false}, {"src": "img/fig/p3_04.webp", "cap": "Ground floor", "wide": false}, {"src": "img/fig/p3_05.webp", "cap": "First floor", "wide": false}, {"src": "img/fig/p3_06.webp", "cap": "Second floor", "wide": false}, {"src": "img/fig/p3_07.webp", "cap": "Third floor", "wide": false}, {"src": "img/fig/p3_08.webp", "cap": "Fourth floor", "wide": false}],
    pages: [14, 15, 16, 17, 18, 19],
  },
  {
    no: 4, sem: "Semester 4", year: "2025", kind: "Community centre · F. Magoodhoo", title: "Architectural Palimpsest", card: "img/cards/project4.webp",
    line: "A community centre for the newly reclaimed land of F. Magoodhoo, designed as a living archive.",
    sections: [
      ["Site", "The newly reclaimed area of F. Magoodhoo. With no urban development around it yet, it is cut off from the existing community."],
      ["Concept", "A community centre developed after a field trip to the island. A palimpsest is a surface that carries every layer written on it, and the project works the same way: it is designed as a living archive where the island’s past, its craft and its changing culture stay visible as the community grows."],
      ["Details", "Glulam timber battens hold an organic roof that bends inward to the void, so rainwater seeps through in the wet season. The pavilion is community-led: steel members joined by multi-faced joints can be taken apart and reconfigured."],
    ],
    figures: [{"src": "img/fig/p4_00.webp", "cap": "The pavilion and a sectional blowup of the accommodation block", "wide": true}, {"src": "img/fig/p4_01.webp", "cap": "Gathering nodes on the newly reclaimed land", "wide": false}, {"src": "img/fig/p4_02.webp", "cap": "Sight lines", "wide": false}, {"src": "img/fig/p4_03.webp", "cap": "Parti diagram", "wide": false}, {"src": "img/fig/p4_04.webp", "cap": "Ground floor plan", "wide": false}, {"src": "img/fig/p4_05.webp", "cap": "First floor plan", "wide": false}, {"src": "img/fig/p4_06.webp", "cap": "Elevation A", "wide": true}, {"src": "img/fig/p4_07.webp", "cap": "Elevation B", "wide": true}],
    pages: [20, 21, 22, 23, 24, 25],
  },
  {
    no: 5, sem: "Semester 5", year: "2026", kind: "Agro-housing · AA. Thoddoo", title: "Convergent Synergy", card: "img/cards/project5.webp",
    line: "An adaptive, scalable agro-housing model for farming families in AA. Thoddoo.",
    sections: [
      ["Site", "Within the proposed agro-farming masterplan of AA. Thoddoo, among farming fields, farm stays and a community smart greenhouse zone."],
      ["Concept", "An adaptive and scalable agro-housing model for farming families, designed to build resilience against changing seasons and shifting economies. Modular spaces let each home grow with its family, adapting as their income focus and farming practices change over time."],
      ["Form", "A uniform grid of fixed primary columns for adaptability and scalability; massing in separate volumes so each user group has its own identity; exposed columns inspired by modern betel farming in Thoddoo."],
    ],
    figures: [{"src": "img/fig/p5_00.webp", "cap": "Sectional perspective of the agro-housing", "wide": true}, {"src": "img/fig/p5_01.webp", "cap": "Site analysis: the agro-farming masterplan of AA. Thoddoo", "wide": false}, {"src": "img/fig/p5_02.webp", "cap": "Programming", "wide": false}, {"src": "img/fig/p5_03.webp", "cap": "Form development: a uniform grid, separate volumes, exposed columns", "wide": false}, {"src": "img/fig/p5_04.webp", "cap": "Ground floor plan", "wide": false}, {"src": "img/fig/p5_05.webp", "cap": "First floor plan", "wide": false}, {"src": "img/fig/p5_06.webp", "cap": "Blowups", "wide": true}],
    pages: [26, 27, 28, 29, 30, 31],
  },
  {
    no: 6, sem: "Semester 6", year: "2026", kind: "Mixed-use residential · K. Vilimalé", title: "A New Familiar", card: "img/cards/project6.webp",
    line: "A mixed-use residential development at the southern, industrial edge of Vilimalé.",
    sections: [
      ["Site", "The southern edge of Vilimalé, currently the industrial zone. With a future bridge connection improving access, the site is a chance to rethink how residential living can work in this changing context."],
      ["Observation", "Much of Vilimalé’s residential character comes from how people use the spaces around their homes. The harbour and beachfront become informal places to gather, while planting, seating and personal touches often extend domestic life beyond the walls of the house."],
      ["Concept", "Rather than replicating its existing neighbourhoods, the design reinterprets them within a larger, vertical residential setting. Connections to the surrounding context, gathering spaces along the edges and opportunities for residents to express themselves bring familiar aspects of island living into a different architectural scale."],
    ],
    figures: [{"src": "img/fig/p6_00.webp", "cap": "Sectional perspective", "wide": true}, {"src": "img/fig/p6_01.webp", "cap": "Site: the southern, industrial edge of Vilimalé", "wide": false}, {"src": "img/fig/p6_02.webp", "cap": "Programming by floors", "wide": false}, {"src": "img/fig/p6_03.webp", "cap": "Form development", "wide": false}, {"src": "img/fig/p6_04.webp", "cap": "Precedent study: Kampung Admiralty, WOHA, Singapore", "wide": false}, {"src": "img/fig/p6_05.webp", "cap": "Ground floor", "wide": false}, {"src": "img/fig/p6_06.webp", "cap": "First floor", "wide": false}, {"src": "img/fig/p6_07.webp", "cap": "Sectional perspective and its key", "wide": true}, {"src": "img/fig/p6_08.webp", "cap": "Blowup 1", "wide": true}, {"src": "img/fig/p6_09.webp", "cap": "Blowup 2", "wide": true}],
    pages: [32, 33, 34, 35, 36, 37, 38],
  },
];
