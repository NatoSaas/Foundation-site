export type Faq = { q: string; a: string };

export type Service = {
  slug: string;
  name: string;
  title: string;
  description: string;
  answer: string;
  sections: { heading: string; body: string }[];
  faqs: Faq[];
};

export const SERVICES: Service[] = [
  {
    slug: "slab-foundation-repair",
    name: "Slab foundation repair",
    title: "Slab Foundation Repair in Texas",
    description:
      "What slab foundation movement looks like in Texas, how pier underpinning is typically used, and how to get matched with local repair pros for free quotes.",
    answer:
      "Slab foundation repair in Texas usually means stabilizing a concrete slab that has settled, heaved, or tilted because the soil under it changed moisture. The common repair is underpinning: piers placed under the slab edge or interior to support the foundation. Drainage and plumbing problems are checked too, because soil moisture is often part of the cause. Fix Texas Foundations is a matching service, not a repair contractor. Homeowners can request free quotes from local pros.",
    sections: [
      {
        heading: "Why slabs move in Texas",
        body: "Most Texas slabs sit on clay that swells when wet and shrinks when dry. A long dry spell can pull moisture from the soil at the edge of the house first, so the perimeter drops while the center stays higher. Heavy rain after a drought can reverse that pattern. Flat lots, clogged gutters, and a broken drain line under the slab can keep one side wetter than the other. Trees close to the house can also dry the soil unevenly.",
      },
      {
        heading: "Signs that are worth a closer look",
        body: "Homeowners often notice diagonal cracks in brick or drywall, doors that stick, gaps at trim, and floors that feel out of level. A single hairline crack is not proof the foundation is failing. A pattern of new cracks, widening gaps, and doors that changed over one season is a better reason to get the house evaluated. Photos and a short note about when the symptoms started help a contractor or engineer.",
      },
      {
        heading: "What a typical slab repair involves",
        body: "After an evaluation, a contractor may recommend pressed concrete piers, steel piers, or another support method, depending on the soil and how deep stable bearing is. Some homes need only a few piers at one corner. Others need a longer run. Interior work can mean tunneling or cutting the slab. Ask for a pier map, the pier type, what elevation change is planned, and what happens if plumbing is damaged during the work. A repair quote should be in writing.",
      },
      {
        heading: "Cost, stated carefully",
        body: "Many Texas slab underpinning jobs are commonly discussed in a broad range of about $5,000 to $15,000, and smaller or larger jobs fall outside that band. The number is mostly pier count times pier price, plus access. This site does not set prices. Use the range only to sanity-check a quote, then compare written bids for the same scope.",
      },
    ],
    faqs: [
      {
        q: "Does every cracked slab need piers?",
        a: "No. Some cracks are cosmetic, and some movement is driven by drainage that can be corrected without underpinning. An evaluation should say whether the foundation is still moving and what is causing it.",
      },
      {
        q: "Are steel piers always better than concrete piers?",
        a: "No single pier type is right for every house. Depth to stable soil, load, access, and budget all matter. Ask why a contractor chose that system for your lot.",
      },
      {
        q: "Can I get quotes without hiring a contractor through this site?",
        a: "Yes. Fix Texas Foundations matches homeowners with local foundation repair pros for quotes. You decide whether to hire anyone. We do not perform the repair.",
      },
    ],
  },
  {
    slug: "pier-and-beam-repair",
    name: "Pier and beam repair",
    title: "Pier and Beam Foundation Repair in Texas",
    description:
      "How pier and beam foundations move in Texas, what releveling and wood repair usually involve, and how to request free local quotes.",
    answer:
      "Pier and beam repair in Texas usually means releveling a raised foundation whose piers, beams, or joists have shifted, settled, or decayed. Unlike a slab, the crawl space can often be inspected from below. Common work includes shimming, replacing damaged wood, and resetting or adding supports. Moisture in the crawl space is a frequent contributor. Fix Texas Foundations matches homeowners with local pros for free quotes and does not perform the repair.",
    sections: [
      {
        heading: "How pier and beam homes behave",
        body: "A pier and beam house sits on separate supports. If one pier settles more than its neighbor, the floor above goes out of level. Older Texas homes, including many houses built before slab-on-grade became the default, still use this system. Crawl spaces that stay damp can rot sills and joists. Crawl spaces that dry out hard can also leave supports sitting on shrunken soil.",
      },
      {
        heading: "What an inspection should cover",
        body: "A useful visit looks at floor level, pier condition, beam and joist damage, crawl space moisture, ventilation, and drainage around the house. Soft wood, standing water, and pest damage are separate from soil settlement, and a quote should say which problem it is pricing. If the crawl space is too tight to enter, ask how the contractor will inspect it.",
      },
      {
        heading: "Typical repair work",
        body: "Releveling may mean shimming existing piers or adding new supports. Rotted beams or joists are replaced or sistered. In some houses the soil under a pier needs a deeper or wider footing. Ask whether the quote includes wood replacement, moisture correction, and a return visit after the house has had time to settle into the new level.",
      },
      {
        heading: "Cost, stated carefully",
        body: "Pier and beam work is often less expensive than a full slab underpinning, and it is not always cheap. Partial releveling is commonly discussed from a few thousand dollars into the mid-teens, depending on access and how much wood must be replaced. Get a written scope. This site does not quote or perform the work.",
      },
    ],
    faqs: [
      {
        q: "Is a sloping floor always a foundation failure?",
        a: "Not always. Older pier and beam houses often settle some over decades. The useful question is whether the movement is ongoing, whether wood is damaged, and whether doors, plumbing, or masonry are being affected.",
      },
      {
        q: "Should the crawl space be encapsulated?",
        a: "Sometimes moisture control helps, and it is not automatically required. The right step depends on standing water, ventilation, and the condition of the wood. Ask the contractor to separate moisture work from structural work in the quote.",
      },
      {
        q: "Do you repair pier and beam foundations?",
        a: "No. Fix Texas Foundations is a matching service. We help homeowners request quotes from local foundation repair pros.",
      },
    ],
  },
  {
    slug: "foundation-inspection",
    name: "Foundation inspection",
    title: "Foundation Inspection in Texas",
    description:
      "What a Texas foundation inspection should include, how a contractor visit differs from an engineer evaluation, and how to request local quotes.",
    answer:
      "A foundation inspection in Texas is a structured look at whether a house has moved and what may be causing it. A contractor visit is often a free sales inspection tied to a repair quote. An independent evaluation by a licensed professional engineer is a separate paid service and typically includes elevation measurements and a written report. Fix Texas Foundations can match homeowners with local foundation pros for quotes. We are not an engineering firm and we do not inspect houses ourselves.",
    sections: [
      {
        heading: "Contractor visit versus engineer evaluation",
        body: "Many repair companies will walk the house and offer a quote at no charge. That visit can be useful, and it is not independent: the same company may recommend the repair. A licensed engineer evaluation is usually paid, often cited in a range of about $500 to $1,500, and is meant to document conditions rather than sell a repair. For a large job, some homeowners get both.",
      },
      {
        heading: "What to ask for",
        body: "Ask whether floor elevations were measured, whether drainage and plumbing were considered, and whether the findings are in writing. Ask what the inspector thinks is urgent and what can wait. If brick, plumbing, or interior finishes are involved, ask whether those trades are included or separate. Keep photos of cracks with dates.",
      },
      {
        heading: "When an inspection is worth scheduling",
        body: "Schedule one if doors changed quickly, cracks are widening, a corner of the house looks lower, or you are buying or selling and the disclosure mentions foundation movement. Also schedule one after a long drought followed by heavy rain if new symptoms appeared. A inspection is also reasonable before you accept a large repair contract.",
      },
    ],
    faqs: [
      {
        q: "Is a free foundation inspection the same as an engineering report?",
        a: "Usually not. A free contractor visit is commonly a quote appointment. An engineering report is a separate professional service with its own fee and scope.",
      },
      {
        q: "Will this site inspect my foundation?",
        a: "No. Fix Texas Foundations does not inspect or repair foundations. The quote form helps match you with local contractors who can visit the property.",
      },
      {
        q: "Should I get an inspection before listing my house?",
        a: "If you already see movement, a written evaluation can make the conversation with a buyer clearer. Disclosure rules depend on your situation, so ask your agent or attorney what you must share.",
      },
    ],
  },
  {
    slug: "crawl-space-repair",
    name: "Crawl space repair",
    title: "Crawl Space Repair in Texas",
    description:
      "Crawl space moisture, wood damage, and support problems under Texas pier and beam homes, and how to request free quotes from local pros.",
    answer:
      "Crawl space repair in Texas usually addresses moisture, damaged wood, and supports under a pier and beam house. Standing water, poor drainage, and humid air can rot sills and joists. Dry, shrinking soil can leave piers unsupported. A repair may include drainage, wood replacement, releveling, or moisture control, depending on what an inspection finds. Fix Texas Foundations matches homeowners with local pros and does not perform crawl space work.",
    sections: [
      {
        heading: "Why crawl spaces cause foundation symptoms",
        body: "The rooms above a crawl space show the problem: sloping floors, sticking doors, and musty air. The cause is often below. Gulf Coast humidity, poor grading, and downspouts that dump next to the house keep the crawl space wet. In North and Central Texas, a dry crawl space over expansive clay can still move as the soil shrinks and swells.",
      },
      {
        heading: "What repair can include",
        body: "Work may include replacing damaged wood, adding or resetting piers, improving drainage away from the foundation, and reducing moisture. Not every damp crawl space needs encapsulation, and not every sloping floor needs new piers. The quote should name the failed parts and the moisture source.",
      },
      {
        heading: "Safety and access",
        body: "Crawl spaces can have low clearance, wiring, plumbing, and pests. Ask who will enter the space and whether photos will be provided. If you cannot see the crawl space yourself, do not treat a verbal summary as a complete inspection.",
      },
    ],
    faqs: [
      {
        q: "Does a musty smell mean the foundation is failing?",
        a: "A musty smell usually means moisture. Moisture can damage wood supports, but the smell alone does not measure how much the house has moved.",
      },
      {
        q: "Can crawl space repair wait?",
        a: "Active leaks, sagging floors, and soft wood are reasons to get it looked at soon. A stable older slope with dry wood may be less urgent. An inspection is how you tell the difference.",
      },
      {
        q: "Who does this work if I use this site?",
        a: "Local foundation or crawl space contractors, if you choose to hire one after receiving quotes. Fix Texas Foundations does not send its own crew.",
      },
    ],
  },
  {
    slug: "drainage-soil-issues",
    name: "Drainage and soil issues",
    title: "Foundation Drainage and Soil Problems in Texas",
    description:
      "How Texas clay, drought, and poor drainage move foundations, and when drainage correction may matter as much as piers.",
    answer:
      "Drainage and soil moisture are a major reason Texas foundations move. Expansive clay shrinks in drought and swells when it gets wet. Water that ponds next to the slab, short downspouts, and negative grading keep one side of the house wetter than the other. Correcting drainage is sometimes enough to slow movement, and it is often recommended alongside pier work. Fix Texas Foundations matches homeowners with local pros for quotes and does not perform drainage or foundation repairs.",
    sections: [
      {
        heading: "The Texas shrink-swell cycle",
        body: "In much of the state, the soil under a house is clay with a high shrink-swell potential. Summer heat and drought dry the clay and it loses volume. Rain and irrigation put water back and the clay swells. The edges of a slab usually feel this first. A house can show new symptoms in a dry August and look quieter after a wet spring, which is why timing of an inspection matters.",
      },
      {
        heading: "Drainage problems that show up at the foundation",
        body: "Look for soil that slopes toward the house, downspouts that end at the slab, flower beds that hold water against the brick, and AC condensate lines that discharge beside the foundation. Flat Gulf Coast lots drain slowly. Hill Country lots can send runoff across a pad that is half rock and half fill. A drainage correction should move water away from the foundation, not just hide the wet spot.",
      },
      {
        heading: "Trees, irrigation, and plumbing",
        body: "Large trees can dry clay near the foundation. A leaking supply or drain line can keep soil wet under one part of the slab. Both can mimic or worsen foundation movement. Ask whether a contractor checked for a plumbing leak before recommending piers.",
      },
      {
        heading: "Cost, stated carefully",
        body: "Drainage corrections are commonly discussed from about $1,000 to $6,500, depending on grading, drains, and hardscape. That range is not a quote. If piers are also recommended, ask for the drainage scope as its own line.",
      },
    ],
    faqs: [
      {
        q: "Can better drainage fix a foundation without piers?",
        a: "Sometimes, if the house has stopped moving and the main problem is water sitting against the foundation. If elevations show ongoing settlement, drainage alone may not be enough. An evaluation should say which case you have.",
      },
      {
        q: "Should I water my foundation in a drought?",
        a: "Some homeowners keep soil moisture more even with a soaker hose, and overwatering can cause its own problems. Ask a local pro or engineer what makes sense for your soil and drainage before starting a watering routine.",
      },
      {
        q: "Does this site do drainage work?",
        a: "No. Fix Texas Foundations is a matching service for homeowners who want quotes from local foundation and drainage pros.",
      },
    ],
  },
  {
    slug: "foundation-repair-cost",
    name: "Foundation repair cost",
    title: "Foundation Repair Cost in Texas",
    description:
      "Typical Texas foundation repair cost ranges, what drives the price, and why a written quote still matters more than any statewide average.",
    answer:
      "Foundation repair cost in Texas varies widely. Many residential slab underpinning jobs are commonly discussed in a broad range of about $5,000 to $15,000, smaller repairs can cost less, and extensive work can cost more. The price depends on pier count, pier type, access, foundation type, drainage, and plumbing. These figures are general ranges, not quotes. Fix Texas Foundations helps homeowners request free quotes from local pros and does not set repair prices.",
    sections: [
      {
        heading: "What usually drives the price",
        body: "Pier count is the biggest driver on many slab jobs. Steel piers typically cost more per pier than pressed concrete piers. Interior piers, tunneling, decks, and tight side yards add labor. Pier and beam work depends more on crawl space access and wood replacement. Drainage and plumbing are often separate costs and can change the total.",
      },
      {
        heading: "How to compare quotes",
        body: "Compare the same scope: number of piers, pier type, planned lift, warranty terms, and what is excluded. A lower total with fewer piers is not automatically the better bid. Ask whether the quote assumes a plumbing test and whether cosmetic repairs are included. Get the scope in writing before you sign.",
      },
      {
        heading: "Inspection cost is separate",
        body: "A contractor quote visit is often free. An independent engineer evaluation is typically a few hundred dollars and is often cited around $500 to $1,500. That fee can be worth it before a five-figure repair, especially if two contractors disagree.",
      },
      {
        heading: "Why this site does not publish a city price list",
        body: "Labor and soil differ across Texas, but a city name does not produce a reliable price for one house. We describe typical ranges and the local soil and drainage issues that affect the work. The useful number is a written quote for your address.",
      },
    ],
    faqs: [
      {
        q: "What is a typical foundation repair cost in Texas?",
        a: "Many residential jobs are commonly discussed around $5,000 to $15,000, with smaller repairs below that and extensive underpinning above it. Treat that as a general range, not a quote for your home.",
      },
      {
        q: "Why do two quotes for the same house differ?",
        a: "Contractors may recommend different pier counts, pier types, or drainage work. Ask each bidder for a pier map and a written scope so you can compare the work, not only the total.",
      },
      {
        q: "Does requesting quotes on this site cost anything?",
        a: "The homeowner quote request is free. Any repair you later hire is a separate contract between you and the contractor.",
      },
    ],
  },
];

export function getService(slug: string): Service | undefined {
  return SERVICES.find((service) => service.slug === slug);
}
