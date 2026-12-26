import type { City } from "./cities";

export const REST_CITIES: City[] = [
  {
    slug: "dallas",
    name: "Dallas",
    county: "Dallas County",
    region: "Blackland Prairie",
    metro: "Dallas-Fort Worth",
    title: "Foundation Repair in Dallas, TX",
    description:
      "Dallas foundation movement on Blackland Prairie clay, drought cycles, and free quote matching with local repair pros.",
    answer:
      "Foundation repair in Dallas is often tied to Blackland Prairie clay, which shrinks in drought and swells when moisture returns. Homeowners commonly see brick cracks, sticking doors, and uneven floors after a dry summer or a wet season. Fix Texas Foundations matches Dallas homeowners with local foundation repair pros for free quotes. We are not a repair contractor.",
    soil: "Dallas sits on the Blackland Prairie, where Houston Black and related clays are widespread. These soils have a high shrink-swell potential. Summer drying can open deep cracks in bare clay. The same clay can swell after rain and lift a foundation edge. Individual lots still vary, especially where fill was placed.",
    climate: "North Texas drought cycles are a major driver. A long dry spell pulls moisture from clay, and the perimeter of a slab often settles first. Heavy rain after drought can reverse some of that movement. Freeze is less central than moisture, but winter rain still matters.",
    housing: "Dallas housing includes older pier and beam homes in historic neighborhoods and a large stock of slab houses. Mature trees in established areas can dry clay near foundations. Ask which foundation type was inspected.",
    signs: [
      "Stair-step cracks in brick after a dry summer",
      "Soil cracks in the yard and a gap at the slab edge",
      "Doors that stick in August and ease later",
      "Diagonal drywall cracks from window corners",
    ],
    costNote:
      "Dallas quotes depend on pier count, pier depth in clay, and access. Compare written scopes. Statewide ranges are not a Dallas price list.",
    faqs: [
      {
        q: "Why do Dallas foundations move so often?",
        a: "Expansive Blackland clay and drought-rain cycles are a common reason. Drainage, trees, and plumbing also contribute. The cause has to be checked at the house.",
      },
      {
        q: "Should Dallas homeowners water the foundation in a drought?",
        a: "Some people try to keep soil moisture more even, and overwatering can cause problems. Ask a local pro or engineer before starting a watering routine.",
      },
      {
        q: "Does Fix Texas Foundations repair foundations in Dallas?",
        a: "No. We match Dallas homeowners with local contractors for quotes.",
      },
    ],
    nearby: ["plano", "garland", "irving", "richardson"],
  },
  {
    slug: "fort-worth",
    name: "Fort Worth",
    county: "Tarrant County",
    region: "Cross Timbers and prairie edge",
    metro: "Dallas-Fort Worth",
    title: "Foundation Repair in Fort Worth, TX",
    description:
      "Fort Worth foundation issues where prairie clay meets Cross Timbers soils, plus free local quote matching.",
    answer:
      "Foundation repair in Fort Worth depends in part on where the house sits. Eastern areas can behave like Blackland clay country, while western areas more often include Cross Timbers soils with sandier bands and clay. Drought and drainage still matter. Fix Texas Foundations matches Fort Worth homeowners with local foundation repair pros for free quotes and does not perform repairs.",
    soil: "Fort Worth is not one soil. Clay that shrinks and swells is common in many neighborhoods, and sandier Cross Timbers soils appear more often toward the west. A repair plan copied from a Dallas clay lot may not fit a sandier Fort Worth lot. The inspection should describe the soil and the symptoms.",
    climate: "Fort Worth shares North Texas heat and drought cycles, often with slightly different rainfall patterns from Dallas. Dry summers harden clay where clay is present. Heavy storms can erode soil on sloped lots.",
    housing: "Fort Worth has older pier and beam neighborhoods, mid-century slabs, and newer suburban construction. Foundation type and lot slope vary widely across the city.",
    signs: [
      "Cracks that differ from one side of the city pattern to another",
      "Erosion on a sloped west-side lot",
      "Sticking doors after a dry summer",
      "Uneven floors in an older raised house",
    ],
    costNote:
      "Fort Worth costs depend on soil, foundation type, and pier needs. Do not assume one metro price. Get a written quote for the address.",
    faqs: [
      {
        q: "Is Fort Worth clay the same as Dallas clay?",
        a: "Some Fort Worth neighborhoods have similar expansive clay, and others have more mixed Cross Timbers soils. The lot decides.",
      },
      {
        q: "Do older Fort Worth pier and beam homes need piers like a slab?",
        a: "Not necessarily. Pier and beam repair often focuses on supports, wood, and crawl space conditions. The method follows the foundation type.",
      },
      {
        q: "Can Fort Worth homeowners request quotes here?",
        a: "Yes. The form is a free matching request. Fix Texas Foundations does not do the repair.",
      },
    ],
    nearby: ["arlington", "mansfield", "dallas", "denton"],
  },
  {
    slug: "plano",
    name: "Plano",
    county: "Collin and Denton counties",
    region: "North Dallas Blackland",
    metro: "Dallas-Fort Worth",
    title: "Foundation Repair in Plano, TX",
    description:
      "Plano foundation movement on North Texas clay, mature trees, drought, and free quote matching.",
    answer:
      "Foundation repair in Plano often involves slab homes on North Texas clay that shrinks in drought and swells when rain returns. Established neighborhoods also have mature trees that can dry soil near the foundation. Fix Texas Foundations matches Plano homeowners with local foundation repair pros for free quotes. We are not a contractor.",
    soil: "Plano sits on clay soils of the Blackland and nearby prairie. Those clays can change volume with moisture. Lots with large trees and irrigation zones often show uneven drying from one side of the house to the other.",
    climate: "Plano summers are hot and often dry for weeks at a time. Clay shrinks, and homeowners may notice doors and cracks in late summer. Spring rain can change the pattern again. Mention recent weather when you request an evaluation.",
    housing: "Much of Plano is slab-on-grade housing from the later twentieth century onward. Additions and previous repairs are common. Ask whether the inspection covered the original house and any addition.",
    signs: [
      "Brick cracks near a large tree",
      "Doors that stick seasonally",
      "Gaps at trim after a dry summer",
      "A patio pulling away from the house",
    ],
    costNote:
      "Plano repair costs depend on pier count and whether trees or drainage are part of the plan. Compare pier maps.",
    faqs: [
      {
        q: "Do trees in Plano cause foundation movement?",
        a: "Large trees can dry clay near a foundation. They are one factor among soil, drainage, and plumbing. An evaluation should say whether trees are involved.",
      },
      {
        q: "Is seasonal door sticking normal in Plano?",
        a: "Some seasonal change happens on clay. Doors that worsen each year, or cracks that keep growing, are a better reason to get the house checked.",
      },
      {
        q: "How do Plano homeowners get matched with repair pros?",
        a: "Use the quote form on this page. Fix Texas Foundations is a matching service, not the contractor.",
      },
    ],
    nearby: ["dallas", "frisco", "richardson", "mckinney"],
  },
  {
    slug: "frisco",
    name: "Frisco",
    county: "Collin and Denton counties",
    region: "North Dallas",
    metro: "Dallas-Fort Worth",
    title: "Foundation Repair in Frisco, TX",
    description:
      "Frisco foundation issues in newer slab homes on North Texas clay, irrigation, and free quote matching.",
    answer:
      "Foundation repair in Frisco often comes up in newer slab homes on North Texas clay. Drought, irrigation, and subdivision drainage can move soil moisture unevenly under a foundation. Fix Texas Foundations matches Frisco homeowners with local foundation repair pros for free quotes and does not perform repairs.",
    soil: "Frisco neighborhoods commonly sit on clay soils that shrink and swell. Newer pads may include fill. A young landscape that is watered heavily on one side can leave foundation soil uneven even when the house is new.",
    climate: "Frisco has hot, dry stretches and sudden heavy rain. New sod and irrigation systems are common. After the builder’s initial grading settles, check whether water still flows away from the foundation.",
    housing: "Most Frisco housing discussed here is relatively new slab construction. New homes can still move. Cracks in the first years are worth documenting rather than dismissing as normal settling without a look.",
    signs: [
      "Drywall cracks in a newer home",
      "Irrigation spraying the foundation wall",
      "Soil settling away from the slab",
      "A door that rubbed after the first dry summer",
    ],
    costNote:
      "Frisco quotes should be compared on scope. Ask whether drainage or irrigation changes are recommended before piers.",
    faqs: [
      {
        q: "Can a new Frisco home need foundation repair?",
        a: "Yes. New construction can still move if soil moisture, fill, or drainage is uneven. Age does not rule it out.",
      },
      {
        q: "Should I call the builder or a foundation contractor in Frisco?",
        a: "If the home is under a builder warranty, start with the warranty terms. An independent evaluation can still help you understand the findings.",
      },
      {
        q: "Does this site repair foundations in Frisco?",
        a: "No. Fix Texas Foundations matches homeowners with local pros for quotes.",
      },
    ],
    nearby: ["plano", "mckinney", "dallas", "denton"],
  },
  {
    slug: "mckinney",
    name: "McKinney",
    county: "Collin County",
    region: "North Dallas Blackland",
    metro: "Dallas-Fort Worth",
    title: "Foundation Repair in McKinney, TX",
    description:
      "McKinney foundation movement on Collin County clay, drought cycles, and free local quote matching.",
    answer:
      "Foundation repair in McKinney often involves clay soils that shrink in drought and swell after rain, in both older homes and newer slab subdivisions. Fix Texas Foundations matches McKinney homeowners with local foundation repair pros for free quotes. We are not a repair contractor.",
    soil: "McKinney and much of Collin County sit on clay soils with shrink-swell behavior. Expansive clay can move a slab edge as moisture changes. Some newer lots include fill over native clay.",
    climate: "McKinney summers can dry clay quickly. Late-summer symptoms are common conversation points. Spring storms can saturate the same soil. Photos across those seasons help show whether movement is ongoing.",
    housing: "McKinney includes a historic core with older foundations and a large amount of newer slab housing. The repair approach depends on which kind of house it is.",
    signs: [
      "Cracks in brick on a newer home",
      "Sticking doors in an older house near the square",
      "Yard clay that cracks in August",
      "Trim gaps that opened over one season",
    ],
    costNote:
      "McKinney costs depend on foundation type and pier needs. Older pier and beam work and slab underpinning should not be compared as the same job.",
    faqs: [
      {
        q: "Are McKinney foundation problems limited to older homes?",
        a: "No. Newer slab homes on clay can move too. The inspection should look at the specific house.",
      },
      {
        q: "What should a McKinney homeowner do first?",
        a: "Document cracks and doors, check drainage, and request an evaluation if symptoms are new or growing.",
      },
      {
        q: "Can I request McKinney quotes on this site?",
        a: "Yes. Fix Texas Foundations matches the request with local contractors and does not perform repairs.",
      },
    ],
    nearby: ["frisco", "plano", "dallas"],
  },
  {
    slug: "arlington",
    name: "Arlington",
    county: "Tarrant County",
    region: "Mid-Cities",
    metro: "Dallas-Fort Worth",
    title: "Foundation Repair in Arlington, TX",
    description:
      "Arlington foundation issues between Dallas and Fort Worth, clay soils, and free quote matching.",
    answer:
      "Foundation repair in Arlington often involves slab homes on North Texas clay, where drought and rain change soil moisture under the foundation. Homeowners may notice brick cracks, sticking doors, and uneven floors. Fix Texas Foundations matches Arlington homeowners with local foundation repair pros for free quotes. We do not repair foundations.",
    soil: "Arlington sits between Dallas and Fort Worth, where clay soils are common in many neighborhoods. Clay shrink-swell can settle or lift a foundation unevenly. Lot drainage and irrigation still decide how uneven that moisture becomes.",
    climate: "Arlington shares the Metroplex drought-rain cycle. A dry summer can show up as new cracks. A wet spring can change door operation again. Note when symptoms started.",
    housing: "Arlington has a large stock of slab homes from several decades of growth, plus some older houses. Additions and previous foundation work are worth disclosing to the contractor.",
    signs: [
      "Stair-step brick cracks",
      "Doors that stick after summer",
      "Gaps between the soil and the foundation",
      "Cracks above interior doors",
    ],
    costNote:
      "Arlington quotes depend on pier count and access. Ask for a written scope and compare the same work across bids.",
    faqs: [
      {
        q: "Is Arlington foundation repair similar to Dallas?",
        a: "Many Arlington lots have expansive clay and similar seasonal movement. The repair still depends on the inspection of that house.",
      },
      {
        q: "Should I repair an Arlington foundation before selling?",
        a: "That depends on the findings and on disclosure advice. A written evaluation is more useful than a guess from one crack.",
      },
      {
        q: "Is Fix Texas Foundations an Arlington contractor?",
        a: "No. We match homeowners with local pros.",
      },
    ],
    nearby: ["fort-worth", "dallas", "mansfield"],
  },
  {
    slug: "garland",
    name: "Garland",
    county: "Dallas County",
    region: "East Dallas County",
    metro: "Dallas-Fort Worth",
    title: "Foundation Repair in Garland, TX",
    description:
      "Garland foundation movement on Dallas County clay, older housing, and free local quote matching.",
    answer:
      "Foundation repair in Garland often involves homes on Dallas County clay that shrinks in drought and swells when moisture returns. Older neighborhoods and later slab housing both see seasonal movement. Fix Texas Foundations matches Garland homeowners with local foundation repair pros for free quotes. We are not a contractor.",
    soil: "Garland sits on clay soils common across Dallas County. Expansive clay can move foundations as moisture changes. Mature trees and settled yard grade in older neighborhoods are frequent related factors.",
    climate: "Garland has hot, dry summers and periods of heavy rain. Homeowners often notice symptoms in late summer. After rain, check whether water is leaving the foundation or sitting against it.",
    housing: "Garland includes mid-century housing and later subdivisions. Some older homes are pier and beam. Confirm the foundation type before comparing repair methods.",
    signs: [
      "Cracks in older brick",
      "Floors that slope in one room",
      "Doors that were planed and stick again",
      "Soil pulled away from the slab in summer",
    ],
    costNote:
      "Garland repair costs depend on foundation type, pier needs, and access on older lots. Get the scope in writing.",
    faqs: [
      {
        q: "Do older Garland homes need foundation repair more often?",
        a: "Older homes have been through more drought cycles, but condition matters more than age. A newer home on the same clay can move too.",
      },
      {
        q: "Can a previous Garland foundation repair fail?",
        a: "A previous repair can be part of the history. Tell the contractor what was done and ask whether the new symptoms are in the same area.",
      },
      {
        q: "How do Garland homeowners request quotes?",
        a: "Use the form on this page. Fix Texas Foundations matches the request and does not perform the work.",
      },
    ],
    nearby: ["dallas", "richardson", "plano"],
  },
  {
    slug: "irving",
    name: "Irving",
    county: "Dallas County",
    region: "Mid-Cities",
    metro: "Dallas-Fort Worth",
    title: "Foundation Repair in Irving, TX",
    description:
      "Irving foundation issues on Dallas County clay, mixed housing ages, and free quote matching.",
    answer:
      "Foundation repair in Irving often comes up on clay soils between Dallas and Fort Worth, where drought, rain, and drainage affect slabs and some older foundations. Fix Texas Foundations matches Irving homeowners with local foundation repair pros for free quotes. We do not perform repairs.",
    soil: "Irving neighborhoods commonly sit on clay that can shrink and swell. Some areas near the Trinity River corridor have different drainage conditions from higher lots. The inspection should look at grade and soil moisture, not only interior cracks.",
    climate: "Irving shares Metroplex heat and drought cycles. Clay dries in summer and can swell after rain. Homes near low drainage paths may stay wetter after storms.",
    housing: "Irving housing ranges from older neighborhoods to later slab construction. Foundation type and previous repairs vary. Ask the contractor to identify both before quoting.",
    signs: [
      "Brick cracks after a dry summer",
      "Doors that stick on one side of the house",
      "Water standing near the foundation after rain",
      "Gaps at windows or trim",
    ],
    costNote:
      "Irving quotes depend on the repair method and pier count. Compare written scopes, including drainage if it is recommended.",
    faqs: [
      {
        q: "Does Irving’s location between Dallas and Fort Worth change foundation repair?",
        a: "The climate is similar across the Metroplex. Soil and drainage at the lot matter more than the city line.",
      },
      {
        q: "Should Irving homeowners check drainage before piers?",
        a: "Drainage should be part of the evaluation. Whether it is the main fix depends on what the inspection finds.",
      },
      {
        q: "Does Fix Texas Foundations work as an Irving contractor?",
        a: "No. We are a matching service for quote requests.",
      },
    ],
    nearby: ["dallas", "arlington", "fort-worth"],
  },
  {
    slug: "denton",
    name: "Denton",
    county: "Denton County",
    region: "North Metroplex",
    metro: "Dallas-Fort Worth",
    title: "Foundation Repair in Denton, TX",
    description:
      "Denton foundation issues on North Texas clay and mixed soils, drought, and free quote matching.",
    answer:
      "Foundation repair in Denton often involves clay and mixed soils north of the Metroplex, where drought, rain, and drainage affect how a foundation is supported. Fix Texas Foundations matches Denton homeowners with local foundation repair pros for free quotes. We are not a repair contractor.",
    soil: "Denton County includes expansive clay in many areas and more mixed soils toward the Cross Timbers. A Denton lot may not behave like a central Dallas clay lot. The inspection should describe what is under and around the foundation.",
    climate: "Denton summers are hot and often dry. Clay, where present, shrinks. Storms can cause erosion on sloped lots. Winter moisture still matters for soil volume.",
    housing: "Denton has older homes near the historic center, student-area housing, and newer slab subdivisions. Foundation type varies. Older raised homes need a crawl space look, not only a slab checklist.",
    signs: [
      "Cracks that follow a dry summer",
      "Uneven floors in an older house",
      "Erosion on a sloped yard",
      "Doors that stick seasonally",
    ],
    costNote:
      "Denton costs depend on foundation type and soil. Do not apply a Dallas slab price to a Denton pier and beam house without a matching scope.",
    faqs: [
      {
        q: "Is Denton soil as expansive as Dallas soil?",
        a: "Some Denton-area soils are expansive clay, and some are more mixed. The lot has to be evaluated.",
      },
      {
        q: "Do rental houses in Denton get foundation checks?",
        a: "Owners can request an evaluation when symptoms appear. Tenants should report cracks and sticking doors to the owner rather than attempting repairs.",
      },
      {
        q: "Can Denton homeowners request quotes here?",
        a: "Yes. The form is a free matching request.",
      },
    ],
    nearby: ["frisco", "fort-worth", "dallas"],
  },
  {
    slug: "mansfield",
    name: "Mansfield",
    county: "Tarrant, Johnson, and Ellis counties",
    region: "South Metroplex",
    metro: "Dallas-Fort Worth",
    title: "Foundation Repair in Mansfield, TX",
    description:
      "Mansfield foundation issues south of Arlington, clay soils, newer housing, and free quote matching.",
    answer:
      "Foundation repair in Mansfield often involves slab homes on clay soils south of Arlington, where drought and rain change moisture under the foundation. Fix Texas Foundations matches Mansfield homeowners with local foundation repair pros for free quotes. We do not repair foundations.",
    soil: "Mansfield neighborhoods commonly include clay soils that shrink and swell. Newer pads may include fill. Drainage across a growing suburb matters as much as the soil name.",
    climate: "Mansfield shares the Metroplex dry-summer pattern. Clay can shrink by late summer. Heavy rain can saturate yards that do not drain well. Check downspouts and grade after storms.",
    housing: "Much of Mansfield’s housing is slab construction from recent decades, with some older homes. Newer homes can still show movement. Document cracks with dates.",
    signs: [
      "Drywall cracks in a relatively new house",
      "Soil cracks in the yard during drought",
      "Doors that rub after summer",
      "Water ponding at a low corner",
    ],
    costNote:
      "Mansfield quotes depend on pier count and drainage. A free matching request is not a repair price.",
    faqs: [
      {
        q: "Can newer Mansfield homes have foundation movement?",
        a: "Yes. Clay, fill, and drainage can move a newer slab. An evaluation is the way to tell settling-in from ongoing movement.",
      },
      {
        q: "What local factors matter in Mansfield?",
        a: "Soil moisture, yard drainage, irrigation, and foundation type. Trees and plumbing leaks can also contribute.",
      },
      {
        q: "Is this site a Mansfield foundation company?",
        a: "No. Fix Texas Foundations matches homeowners with local pros.",
      },
    ],
    nearby: ["arlington", "fort-worth", "dallas"],
  },
  {
    slug: "richardson",
    name: "Richardson",
    county: "Dallas and Collin counties",
    region: "North Dallas",
    metro: "Dallas-Fort Worth",
    title: "Foundation Repair in Richardson, TX",
    description:
      "Richardson foundation movement on North Texas clay, mature neighborhoods, and free quote matching.",
    answer:
      "Foundation repair in Richardson often involves established slab homes on North Texas clay, where drought, mature trees, and drainage affect soil moisture under the foundation. Fix Texas Foundations matches Richardson homeowners with local foundation repair pros for free quotes. We are not a contractor.",
    soil: "Richardson sits on clay soils common north of Dallas. Expansive clay can shrink in summer and swell after rain. Established landscaping can make moisture uneven from one side of a house to the other.",
    climate: "Richardson has hot, dry summers and seasonal rain. Late-summer door and crack complaints are common. Note whether symptoms change with the season.",
    housing: "Much of Richardson housing is mid-century and later slab construction, with mature trees. Previous repairs and additions are common. Share that history during an evaluation.",
    signs: [
      "Brick cracks near mature trees",
      "Doors that stick every summer",
      "Gaps at trim",
      "A settled corner of a patio",
    ],
    costNote:
      "Richardson quotes depend on pier count and whether tree or drainage work is included. Compare written scopes.",
    faqs: [
      {
        q: "Do mature trees in Richardson affect foundations?",
        a: "They can dry clay near the house. That is one possible factor. An evaluation should consider trees, drainage, and plumbing together.",
      },
      {
        q: "Is seasonal movement in Richardson always a repair?",
        a: "Not always. Some seasonal change is monitored. Growing cracks, worsening doors, and measured settlement are stronger reasons to repair.",
      },
      {
        q: "How do Richardson homeowners request quotes?",
        a: "Use the form on this page. Fix Texas Foundations matches the request with local pros.",
      },
    ],
    nearby: ["dallas", "plano", "garland"],
  },
  {
    slug: "austin",
    name: "Austin",
    county: "Travis County",
    region: "Balcones / Central Texas",
    metro: "Austin",
    title: "Foundation Repair in Austin, TX",
    description:
      "Austin foundation issues on the east-side clay and west-side limestone, drought, and free quote matching.",
    answer:
      "Foundation repair in Austin depends heavily on which side of the city the house sits. East Austin and nearby Blackland areas more often have expansive clay. West of the Balcones Escarpment, soils are often thinner over limestone, and fill or clay pockets cause uneven movement. Fix Texas Foundations matches Austin homeowners with local foundation repair pros for free quotes. We are not a repair contractor.",
    soil: "Austin straddles a geologic boundary. East of the Balcones Escarpment, clay can shrink and swell much like other Blackland cities. West and northwest, limestone is closer to the surface. A house can sit partly on rock and partly on clay or fill, and those sides can move differently. A citywide clay warning does not fit every Austin address.",
    climate: "Austin droughts dry clay where clay is present. Hill Country lots can also suffer when runoff crosses a pad and washes fill. Flashy rain after a dry spell is common. Tell an inspector about slope, drainage, and recent weather.",
    housing: "Austin housing includes older central homes, east-side slabs on clay, and west-side homes on slopes and limestone. Foundation type and cut-and-fill construction matter. A sloped lot needs a different look than a flat clay lot.",
    signs: [
      "Cracks that show up on the clay side of town after drought",
      "A downhill corner that settled on a sloped lot",
      "Doors that stick on one end of the house only",
      "Erosion or washed fill along the foundation",
    ],
    costNote:
      "Austin repair costs depend on whether the house is on clay, rock, or fill, and on access on sloped lots. Do not use one Austin price for every neighborhood.",
    faqs: [
      {
        q: "Do west Austin homes on limestone need foundation repair?",
        a: "Limestone itself is stable, but clay pockets, fill, and drainage on slopes can still move a foundation. Rock under part of the house is not an all-clear.",
      },
      {
        q: "Is east Austin foundation movement more like Dallas?",
        a: "East-side clay can shrink and swell in drought and rain, which is similar in kind to other Blackland areas. The house still needs its own evaluation.",
      },
      {
        q: "Does Fix Texas Foundations repair foundations in Austin?",
        a: "No. We match Austin homeowners with local contractors for quotes.",
      },
    ],
    nearby: ["round-rock", "cedar-park", "georgetown", "san-antonio"],
  },
  {
    slug: "round-rock",
    name: "Round Rock",
    county: "Williamson and Travis counties",
    region: "North Austin",
    metro: "Austin",
    title: "Foundation Repair in Round Rock, TX",
    description:
      "Round Rock foundation issues on clay and limestone transition soils, and free local quote matching.",
    answer:
      "Foundation repair in Round Rock often involves homes on soils that shift between clay and limestone north of Austin. Drought can shrink clay, and uneven depth to rock can cause one part of a house to move more than another. Fix Texas Foundations matches Round Rock homeowners with local foundation repair pros for free quotes. We do not perform repairs.",
    soil: "Round Rock sits in a transition zone. Some lots have expansive clay. Others have thinner soil over limestone. A foundation that crosses those conditions can show movement at one corner while another corner stays put.",
    climate: "Round Rock shares Central Texas heat and drought. Clay dries and shrinks. Limestone lots are more affected by drainage and fill than by classic clay shrink-swell. After storms, check whether runoff is crossing the foundation.",
    housing: "Round Rock housing is largely slab construction, including many newer subdivisions. Newer does not remove soil differences. Ask whether the evaluation considered both soil and drainage.",
    signs: [
      "Cracks at one corner only",
      "Doors that stick on the downhill or clay side",
      "Soil pulled back from the slab after drought",
      "Water crossing a sloped yard toward the house",
    ],
    costNote:
      "Round Rock quotes depend on whether piers, drainage, or both are recommended. Compare scopes, not city averages.",
    faqs: [
      {
        q: "Is Round Rock foundation repair the same as Austin repair?",
        a: "The region shares clay and limestone transition soils, but each lot differs. Use the inspection, not the metro name.",
      },
      {
        q: "Why would only one corner of a Round Rock house move?",
        a: "Uneven soil, a clay pocket, fill, or drainage at that corner can cause differential movement. That pattern is worth measuring.",
      },
      {
        q: "Can Round Rock homeowners request quotes here?",
        a: "Yes. Fix Texas Foundations is a matching service and does not perform the repair.",
      },
    ],
    nearby: ["austin", "cedar-park", "georgetown"],
  },
  {
    slug: "georgetown",
    name: "Georgetown",
    county: "Williamson County",
    region: "North Austin / limestone",
    metro: "Austin",
    title: "Foundation Repair in Georgetown, TX",
    description:
      "Georgetown foundation issues on limestone and clay soils, drainage, and free quote matching.",
    answer:
      "Foundation repair in Georgetown often involves limestone, clay pockets, and drainage rather than one uniform clay profile. Some lots are stable rock, and others have soil or fill that moves with moisture. Fix Texas Foundations matches Georgetown homeowners with local foundation repair pros for free quotes. We are not a contractor.",
    soil: "Georgetown sits in Williamson County, where limestone is common and clay or fill can sit in pockets or on prepared pads. Rock does not shrink like clay. The soil and fill beside or above the rock can. That difference is why one Georgetown house can be stable and the next can show a settled corner.",
    climate: "Central Texas drought dries clay pockets. Heavy rain can wash soil on sloped lots. Drainage paths matter on limestone terrain because water moves quickly across rock and collects where the grade allows.",
    housing: "Georgetown includes older homes and a large amount of newer slab construction. Sloped lots and cut-and-fill pads are common enough that the inspection should include the yard and the downhill side.",
    signs: [
      "Settlement on the fill side of a sloped lot",
      "Cracks after a dry season on a clay pocket",
      "Erosion along the foundation",
      "Doors that stick at one end of the house",
    ],
    costNote:
      "Georgetown repair costs depend on whether the issue is drainage, fill, or deeper support. Ask the contractor to explain which one the quote addresses.",
    faqs: [
      {
        q: "Does limestone mean a Georgetown foundation will not move?",
        a: "Sound limestone is stable. Clay pockets, fill, and drainage can still cause movement. The lot has to be inspected.",
      },
      {
        q: "What should Georgetown homeowners check after heavy rain?",
        a: "Look for erosion, water against the foundation, and new cracks. Photograph anything that changed.",
      },
      {
        q: "How do Georgetown homeowners get quotes?",
        a: "Submit the form on this page. Fix Texas Foundations matches the request with local pros.",
      },
    ],
    nearby: ["round-rock", "austin", "cedar-park"],
  },
  {
    slug: "cedar-park",
    name: "Cedar Park",
    county: "Williamson and Travis counties",
    region: "Northwest Austin",
    metro: "Austin",
    title: "Foundation Repair in Cedar Park, TX",
    description:
      "Cedar Park foundation issues on limestone and clay transition soils, slopes, and free quote matching.",
    answer:
      "Foundation repair in Cedar Park often involves northwest Austin soils where limestone, clay pockets, and sloped lots affect foundations. Movement may show up at one corner rather than across the whole house. Fix Texas Foundations matches Cedar Park homeowners with local foundation repair pros for free quotes. We do not repair foundations.",
    soil: "Cedar Park lots often sit near the limestone side of the Austin transition, with clay or fill in places. Uneven depth to rock can cause differential movement. Drainage on slopes can wash support from the downhill edge.",
    climate: "Cedar Park shares Central Texas drought and sudden rain. Dry clay pockets shrink. Storm runoff on slopes is a separate and common issue. Check both the soil line and the drainage path.",
    housing: "Cedar Park housing is largely newer slab construction, including homes on slopes. Cut-and-fill pads can settle on the fill side. Ask whether the inspection included elevations and the yard.",
    signs: [
      "A downhill corner that looks lower",
      "Cracks after drought on a clay pocket",
      "Washed soil along the foundation",
      "Doors that stick on one side only",
    ],
    costNote:
      "Cedar Park quotes depend on slope, access, and whether the fix is drainage, fill support, or piers. Get a written scope.",
    faqs: [
      {
        q: "Are Cedar Park foundations mostly a limestone issue?",
        a: "Limestone is common, and clay pockets and fill still cause problems. The inspection should say which condition is present.",
      },
      {
        q: "Can drainage repair be enough in Cedar Park?",
        a: "Sometimes, if water and erosion are the cause and the foundation is stable. Ongoing settlement may need structural support as well.",
      },
      {
        q: "Does this site repair foundations in Cedar Park?",
        a: "No. Fix Texas Foundations matches homeowners with local contractors.",
      },
    ],
    nearby: ["austin", "round-rock", "georgetown"],
  },
  {
    slug: "san-antonio",
    name: "San Antonio",
    county: "Bexar County",
    region: "South Central Texas",
    metro: "San Antonio",
    title: "Foundation Repair in San Antonio, TX",
    description:
      "San Antonio foundation issues on clay, caliche, and limestone, drought cycles, and free quote matching.",
    answer:
      "Foundation repair in San Antonio depends on the part of the city. Eastern and southern areas more often have expansive clay. Northern and western areas more often have limestone, caliche, and thinner soils. Drought dries clay and can show up as cracks and sticking doors. Fix Texas Foundations matches San Antonio homeowners with local foundation repair pros for free quotes. We are not a repair contractor.",
    soil: "San Antonio sits near the edge of the Blackland Prairie and the Hill Country. Clay soils can shrink and swell. Limestone and caliche are more common toward the north and west. A house can also sit on fill. The repair conversation should start with which of those conditions is under that address.",
    climate: "San Antonio droughts are long and hot. Clay loses moisture and shrinks. When rain returns, clay can swell. On limestone lots, the bigger issues are often drainage, erosion, and uneven support rather than deep clay movement.",
    housing: "San Antonio housing includes older central homes, pier and beam houses, and large areas of slab construction. Foundation type varies by neighborhood and age. Confirm it before comparing repair methods.",
    signs: [
      "Brick cracks after a dry summer",
      "Doors that stick seasonally",
      "Soil gaps at the slab edge",
      "Settlement on a sloped north-side lot",
    ],
    costNote:
      "San Antonio costs depend on soil, foundation type, and pier needs. Clay-lot underpinning and limestone-lot drainage work are different scopes.",
    faqs: [
      {
        q: "Why do San Antonio foundations move?",
        a: "Expansive clay and drought are common causes in parts of the city. Limestone areas more often involve drainage, fill, and uneven support. The cause depends on the lot.",
      },
      {
        q: "Is caliche a problem for San Antonio foundations?",
        a: "Caliche can be a firm layer, and it can also be uneven. It is not automatically good or bad. An inspection should describe what was found.",
      },
      {
        q: "Can San Antonio homeowners request quotes here?",
        a: "Yes. Fix Texas Foundations matches the request with local pros and does not perform repairs.",
      },
    ],
    nearby: ["new-braunfels", "austin"],
  },
  {
    slug: "new-braunfels",
    name: "New Braunfels",
    county: "Comal and Guadalupe counties",
    region: "Hill Country edge",
    metro: "San Antonio",
    title: "Foundation Repair in New Braunfels, TX",
    description:
      "New Braunfels foundation issues on limestone, clay, slopes, and drainage, plus free quote matching.",
    answer:
      "Foundation repair in New Braunfels often involves the meeting of Hill Country limestone and clay soils, plus slopes and drainage along the Guadalupe corridor. One side of town can behave differently from the other. Fix Texas Foundations matches New Braunfels homeowners with local foundation repair pros for free quotes. We do not perform repairs.",
    soil: "New Braunfels includes limestone terrain and clay soils, depending on the neighborhood. Limestone is stable where the foundation bears on sound rock. Clay pockets, fill, and slope drainage can still move a house. The Comal and Guadalupe setting also means some lots deal with runoff more than with deep clay.",
    climate: "The area has hot summers, drought, and heavy rain events. Dry clay shrinks. Storm runoff on slopes can erode soil at the foundation. After floods or heavy rain, separate water damage from foundation settlement.",
    housing: "New Braunfels has older homes and newer slab subdivisions, including houses on slopes. Foundation type and lot grade should both be part of the inspection.",
    signs: [
      "Settlement on a sloped lot",
      "Cracks after drought on clay soils",
      "Erosion along the foundation",
      "Doors that stick on one side",
    ],
    costNote:
      "New Braunfels quotes depend on slope, access, and whether the issue is drainage or structural support. Compare written scopes.",
    faqs: [
      {
        q: "Are New Braunfels foundation problems mostly limestone or clay?",
        a: "Both occur, depending on the neighborhood. The inspection should identify the soil and the drainage at the house.",
      },
      {
        q: "Should I get a foundation check after heavy rain in New Braunfels?",
        a: "If you see new cracks, erosion, or doors that changed, an evaluation is reasonable. Water intrusion and foundation movement can happen together.",
      },
      {
        q: "Is Fix Texas Foundations a New Braunfels contractor?",
        a: "No. We match homeowners with local pros for quotes.",
      },
    ],
    nearby: ["san-antonio", "austin"],
  },
  {
    slug: "corpus-christi",
    name: "Corpus Christi",
    county: "Nueces County",
    region: "Coastal Bend",
    metro: "Corpus Christi",
    title: "Foundation Repair in Corpus Christi, TX",
    description:
      "Corpus Christi foundation issues on Coastal Bend clay, humidity, drainage, and free quote matching.",
    answer:
      "Foundation repair in Corpus Christi often involves clay soils of the Coastal Bend, where humidity, drought, and flat drainage affect soil moisture under a foundation. Fix Texas Foundations matches Corpus Christi homeowners with local foundation repair pros for free quotes. We are not a repair contractor.",
    soil: "Corpus Christi and the Coastal Bend have clay soils that can shrink and swell. Victoria and similar clays are part of the regional picture. Flat coastal lots can stay wet after rain, then dry hard in a drought. Both ends of that cycle can move a foundation.",
    climate: "The coastal climate is humid, with strong storms and dry stretches. Salt air affects metals and finishes. Foundation movement is more often about clay moisture and drainage than about salt. After storms, check grade and downspouts.",
    housing: "Corpus Christi housing includes older homes and slab subdivisions. Wind and storm repairs are a separate topic from foundation leveling. Tell a contractor if the house also has storm damage.",
    signs: [
      "Cracks after a dry stretch",
      "Water that drains slowly away from the house",
      "Doors that stick seasonally",
      "Gaps at the slab edge",
    ],
    costNote:
      "Corpus Christi quotes depend on pier needs, access, and drainage. Coastal conditions do not create a fixed city price.",
    faqs: [
      {
        q: "Does coastal clay in Corpus Christi move foundations?",
        a: "Clay that shrinks and swells can move foundations. Drainage and drought both affect that moisture. An inspection looks at the specific house.",
      },
      {
        q: "Is storm damage the same as foundation damage in Corpus Christi?",
        a: "No. Wind and water intrusion are different from soil-related foundation movement, though a storm can expose drainage problems.",
      },
      {
        q: "Can Corpus Christi homeowners request quotes here?",
        a: "Yes. The form is a free matching request.",
      },
    ],
    nearby: ["san-antonio", "houston"],
  },
  {
    slug: "el-paso",
    name: "El Paso",
    county: "El Paso County",
    region: "West Texas desert",
    metro: "El Paso",
    title: "Foundation Repair in El Paso, TX",
    description:
      "El Paso foundation issues on arid soils and caliche, monsoon drainage, and free quote matching.",
    answer:
      "Foundation repair in El Paso is often a different problem from East Texas clay. The climate is arid, expansive clay is less dominant, and issues more often involve settlement, caliche, fill, and drainage during sudden desert rain. Fix Texas Foundations matches El Paso homeowners with local foundation repair pros for free quotes. We are not a contractor.",
    soil: "El Paso soils are generally drier and less dominated by the high shrink-swell clays of Houston or Dallas. Caliche, sand, gravel, and fill are more common talking points. Settlement and erosion can still damage a foundation. Do not assume an East Texas pier plan applies without a local inspection.",
    climate: "El Paso is arid, with intense sun and occasional monsoon-style storms. Dry soil does not swell and shrink like Gulf Coast clay, but a sudden storm can erode a poorly graded lot. Irrigation can also create wet spots next to an otherwise dry foundation.",
    housing: "El Paso housing includes older homes and slab construction. Stucco cracks need a careful look, because stucco can crack for reasons other than foundation movement. Ask whether elevations were measured.",
    signs: [
      "Cracks that line up with settlement rather than seasonal clay gaps",
      "Erosion after a desert storm",
      "Doors that stick without a clear seasonal pattern",
      "Uneven floors",
    ],
    costNote:
      "El Paso repair costs depend on the cause. Settlement, drainage, and structural support are priced differently. Get a written scope for the actual condition.",
    faqs: [
      {
        q: "Does El Paso have the same clay foundation problems as Dallas?",
        a: "Generally less so. El Paso is arid, and foundation issues more often involve settlement, fill, and drainage. A local inspection is still required.",
      },
      {
        q: "Can monsoon rain affect an El Paso foundation?",
        a: "Yes. Sudden runoff can erode soil or pond against a foundation if the lot does not drain. That is a drainage problem to evaluate.",
      },
      {
        q: "Does Fix Texas Foundations repair foundations in El Paso?",
        a: "No. We match homeowners with local pros for quotes.",
      },
    ],
    nearby: ["lubbock", "midland"],
  },
  {
    slug: "lubbock",
    name: "Lubbock",
    county: "Lubbock County",
    region: "South Plains",
    metro: "Lubbock",
    title: "Foundation Repair in Lubbock, TX",
    description:
      "Lubbock foundation issues on High Plains soils, dry climate, freeze, and free quote matching.",
    answer:
      "Foundation repair in Lubbock often involves High Plains soils, a dry climate, and temperature swings rather than Gulf Coast clay. Settlement, drainage, and moisture from irrigation can still move or crack a foundation. Fix Texas Foundations matches Lubbock homeowners with local foundation repair pros for free quotes. We do not perform repairs.",
    soil: "Lubbock-area soils include clay loams and other High Plains soils. They are not the same as Houston gumbo or Dallas Blackland clay, though some soils still change with moisture. Wind, dry air, and irrigation patterns affect how evenly soil moisture stays around a house.",
    climate: "Lubbock is semi-arid, with hot summers, cold snaps, and relatively low rainfall. Freeze can affect exposed flatwork. Foundation symptoms still need an elevation check, because a crack in drywall is not proof of deep movement.",
    housing: "Lubbock housing includes older homes and slab subdivisions. Playas and flat drainage on the South Plains can leave water standing after rare heavy rain. Check the yard after those storms.",
    signs: [
      "Cracks that appeared after a rare heavy rain or a long dry spell",
      "Settlement at one corner",
      "Doors that stick",
      "Flatwork that cracked after a freeze",
    ],
    costNote:
      "Lubbock repair costs depend on the cause and the foundation type. Do not apply a Dallas clay-pier range without a local quote.",
    faqs: [
      {
        q: "Are Lubbock foundation problems caused by expansive clay?",
        a: "Less often than in Dallas or Houston, though some local soils still move with moisture. Settlement and drainage are also common explanations.",
      },
      {
        q: "Does freezing weather damage Lubbock foundations?",
        a: "Freeze can crack exposed concrete and flatwork. Whether the foundation itself moved is a separate question for an inspection.",
      },
      {
        q: "Can Lubbock homeowners request quotes here?",
        a: "Yes. Fix Texas Foundations matches the request and does not perform the repair.",
      },
    ],
    nearby: ["midland", "el-paso"],
  },
  {
    slug: "waco",
    name: "Waco",
    county: "McLennan County",
    region: "Blackland Prairie / Brazos",
    metro: "Waco",
    title: "Foundation Repair in Waco, TX",
    description:
      "Waco foundation movement on Blackland clay, drought cycles, and free quote matching with local pros.",
    answer:
      "Foundation repair in Waco often involves Blackland Prairie clay that shrinks in drought and swells when rain returns. Homeowners may see brick cracks, sticking doors, and uneven floors. Fix Texas Foundations matches Waco homeowners with local foundation repair pros for free quotes. We are not a repair contractor.",
    soil: "Waco sits on Blackland clay similar in kind to other cities along the prairie belt. Expansive clay can move slabs and pier and beam supports as moisture changes. River-terrace lots can also have different drainage from higher clay lots.",
    climate: "Waco summers are hot and often dry. Clay shrinks. Spring and fall rain can reverse some movement. Document symptoms with dates so an inspector knows the season.",
    housing: "Waco has older homes, including pier and beam, and newer slab subdivisions. Foundation type changes the repair. Confirm it during the visit.",
    signs: [
      "Stair-step cracks after drought",
      "Uneven floors in an older raised home",
      "Doors that stick in late summer",
      "Soil cracks in the yard",
    ],
    costNote:
      "Waco quotes depend on foundation type and pier needs. Compare written scopes for the same house.",
    faqs: [
      {
        q: "Is Waco clay similar to Dallas clay?",
        a: "Both are in the Blackland Prairie region, where expansive clay is common. Each lot still needs its own evaluation.",
      },
      {
        q: "Do older Waco homes need a different inspection?",
        a: "Pier and beam homes need a look at supports, wood, and the crawl space. Slab homes need a different set of checks.",
      },
      {
        q: "How do Waco homeowners request quotes?",
        a: "Use the form on this page. Fix Texas Foundations is a matching service.",
      },
    ],
    nearby: ["austin", "dallas", "college-station", "killeen"],
  },
  {
    slug: "college-station",
    name: "College Station",
    county: "Brazos County",
    region: "Brazos Valley",
    metro: "College Station",
    title: "Foundation Repair in College Station, TX",
    description:
      "College Station foundation issues on Brazos Valley clay, drainage, and free quote matching.",
    answer:
      "Foundation repair in College Station often involves clay soils of the Brazos Valley, where moisture swings and drainage affect slabs and some older foundations. Fix Texas Foundations matches College Station homeowners with local foundation repair pros for free quotes. We do not repair foundations.",
    soil: "College Station and Bryan sit on soils that commonly include clay. Clay can shrink and swell with moisture. Lots near drainage ways can stay wetter than higher lots. The inspection should include grade and soil moisture.",
    climate: "The Brazos Valley has hot summers, humid periods, and drought. Clay dries and shrinks, then can swell after rain. Heavy storms test yard drainage.",
    housing: "College Station housing includes student rentals, older homes, and newer slab subdivisions. Owners of rental houses should treat tenant reports of sticking doors and new cracks as a reason to evaluate the property.",
    signs: [
      "Cracks reported after a dry summer",
      "Doors that stick in a rental house",
      "Water ponding beside the foundation",
      "Uneven floors",
    ],
    costNote:
      "College Station quotes depend on foundation type and scope. Owners should get the findings in writing.",
    faqs: [
      {
        q: "Should a College Station rental owner get a foundation inspection?",
        a: "If tenants report new cracks, sticking doors, or sloping floors, an evaluation is reasonable. Cosmetic patches can hide a changing problem.",
      },
      {
        q: "Is College Station soil the same as Houston soil?",
        a: "Both regions have clay in many areas, and the climates differ. Use a local inspection rather than a Houston assumption.",
      },
      {
        q: "Does this site repair foundations in College Station?",
        a: "No. Fix Texas Foundations matches owners with local pros for quotes.",
      },
    ],
    nearby: ["waco", "houston", "austin"],
  },
  {
    slug: "beaumont",
    name: "Beaumont",
    county: "Jefferson County",
    region: "Golden Triangle",
    metro: "Beaumont",
    title: "Foundation Repair in Beaumont, TX",
    description:
      "Beaumont foundation issues on Gulf Coast clay, heavy rain, drainage, and free quote matching.",
    answer:
      "Foundation repair in Beaumont often involves Gulf Coast clay, heavy rainfall, and slow drainage. Soil that stays wet, then dries, can move a slab or a raised foundation. Fix Texas Foundations matches Beaumont homeowners with local foundation repair pros for free quotes. We are not a contractor.",
    soil: "Beaumont sits on Gulf Coast clay, including soils associated with the Beaumont clay name itself. These clays can shrink and swell. Flat, wet ground makes drainage a constant part of the foundation conversation.",
    climate: "Beaumont is one of the wetter parts of Texas, with high humidity and heavy rain. Flooding and foundation shrink-swell are different issues. A house can have poor lot drainage without being flooded. Dry spells still shrink clay.",
    housing: "Beaumont housing includes older homes and slab construction. Moisture under a raised house is a frequent concern. Ask for crawl space observations if the house is not a slab.",
    signs: [
      "Musty crawl space or damp soil at the foundation",
      "Cracks after a wet season or a dry spell",
      "Doors that stick",
      "Standing water beside the house",
    ],
    costNote:
      "Beaumont quotes may include moisture and drainage work as well as structural support. Ask for those items to be listed separately.",
    faqs: [
      {
        q: "Does Beaumont’s heavy rain cause foundation problems?",
        a: "Rain and poor drainage can keep foundation soil wet and uneven. Clay moisture change is a common factor. An inspection should look at both water and elevations.",
      },
      {
        q: "Are Beaumont pier and beam homes at special risk from moisture?",
        a: "Raised homes can suffer wood damage if the crawl space stays wet. That is separate from soil settlement, and both should be checked.",
      },
      {
        q: "Can Beaumont homeowners request quotes here?",
        a: "Yes. Fix Texas Foundations matches the request with local pros.",
      },
    ],
    nearby: ["houston", "galveston", "baytown"],
  },
  {
    slug: "galveston",
    name: "Galveston",
    county: "Galveston County",
    region: "Gulf Coast island",
    metro: "Houston",
    title: "Foundation Repair in Galveston, TX",
    description:
      "Galveston foundation and moisture issues on the island, older raised homes, and free quote matching.",
    answer:
      "Foundation repair in Galveston often involves older raised homes, moisture, and coastal soils rather than a typical inland slab subdivision. Elevation, crawl space condition, and storm exposure all matter. Fix Texas Foundations matches Galveston homeowners with local foundation repair pros for free quotes. We do not perform repairs.",
    soil: "Galveston Island soils are coastal, with sand, clay, and fill depending on the location. Moisture and drainage are constant factors. Island conditions are not the same as inland Houston clay, even though both are on the Gulf Coast.",
    climate: "Galveston is humid and storm-exposed. Salt air, wind, and flooding are separate from ordinary foundation settlement, and they can damage the same house. After a storm, distinguish water damage from ongoing foundation movement.",
    housing: "Many Galveston homes are raised. Piers, beams, and crawl spaces are central to the inspection. Older houses may have had previous leveling. Ask for records and for photos under the house.",
    signs: [
      "Uneven floors in a raised house",
      "Soft or damaged wood under the home",
      "Piers that look settled or out of plumb",
      "Moisture that remains under the house",
    ],
    costNote:
      "Galveston repair costs depend on access under the house, wood replacement, and pier work. Storm-related structural work may be a different scope from routine releveling.",
    faqs: [
      {
        q: "Are Galveston foundations mostly pier and beam?",
        a: "Many island homes are raised, and not every house is. The inspection should identify the foundation and the condition under the home.",
      },
      {
        q: "Is flood damage a foundation repair?",
        a: "Flooding can damage a house without the same cause as soil settlement. A contractor or engineer should separate those issues.",
      },
      {
        q: "Does Fix Texas Foundations repair homes in Galveston?",
        a: "No. We match homeowners with local pros for quotes.",
      },
    ],
    nearby: ["league-city", "houston", "beaumont"],
  },
  {
    slug: "mcallen",
    name: "McAllen",
    county: "Hidalgo County",
    region: "Rio Grande Valley",
    metro: "McAllen",
    title: "Foundation Repair in McAllen, TX",
    description:
      "McAllen foundation issues in the Rio Grande Valley, heat, clay and caliche soils, and free quote matching.",
    answer:
      "Foundation repair in McAllen often involves Rio Grande Valley soils, intense heat, and drainage on flat lots. Clay and caliche both occur in the region, and irrigation can keep one side of a foundation wetter than the other. Fix Texas Foundations matches McAllen homeowners with local foundation repair pros for free quotes. We are not a repair contractor.",
    soil: "Valley soils vary, with clay and caliche both present in the region. Clay can move with moisture. Caliche can be firm and uneven. Flat lots and irrigation make drainage and watering patterns important. A local inspection should describe the soil at the house.",
    climate: "McAllen is hot for much of the year. Soil can dry quickly, and irrigation is common. Heavy rain events still happen and can pond on flat ground. Tell an inspector about watering habits and drainage.",
    housing: "McAllen housing includes older homes and slab subdivisions. Flatwork, additions, and previous repairs are common. Foundation type should be confirmed.",
    signs: [
      "Cracks after a dry stretch",
      "Doors that stick",
      "Water ponding on a flat lot",
      "Settlement near an irrigated bed",
    ],
    costNote:
      "McAllen quotes depend on soil, foundation type, and drainage. Valley conditions do not produce one standard price.",
    faqs: [
      {
        q: "Does McAllen heat cause foundation movement?",
        a: "Heat dries soil. If the soil is clay, drying can contribute to shrinkage. Drainage and irrigation also matter. The cause has to be checked.",
      },
      {
        q: "Is caliche stable under a McAllen foundation?",
        a: "Caliche can be firm, and uneven caliche or soil beside it can still lead to differential support. An inspection should describe what is present.",
      },
      {
        q: "Can McAllen homeowners request quotes here?",
        a: "Yes. The form is a free matching request. Fix Texas Foundations does not perform repairs.",
      },
    ],
    nearby: ["corpus-christi", "san-antonio"],
  },
  {
    slug: "killeen",
    name: "Killeen",
    county: "Bell County",
    region: "Central Texas",
    metro: "Killeen",
    title: "Foundation Repair in Killeen, TX",
    description:
      "Killeen foundation issues on Central Texas clay and limestone soils, and free quote matching.",
    answer:
      "Foundation repair in Killeen often involves Central Texas soils that can include clay and limestone, where drought and drainage affect how evenly a foundation is supported. Fix Texas Foundations matches Killeen homeowners with local foundation repair pros for free quotes. We do not perform repairs.",
    soil: "Bell County includes clay soils and limestone influence, depending on the lot. Clay can shrink and swell. Limestone lots are more often affected by thin soil, fill, and drainage. The inspection should say which condition is present.",
    climate: "Killeen has hot summers and drought periods, with heavy rain at times. Clay dries and shrinks. Storms test grading. Note recent weather when symptoms appear.",
    housing: "Killeen housing includes older homes and a large amount of slab construction, including rentals tied to the military community. Owners and tenants should document cracks and door problems rather than relying on memory.",
    signs: [
      "Cracks after a dry summer",
      "Doors that stick",
      "Uneven floors",
      "Drainage that sends water toward the house",
    ],
    costNote:
      "Killeen quotes depend on soil and foundation type. Compare written scopes before hiring anyone.",
    faqs: [
      {
        q: "Is Killeen foundation repair similar to Austin?",
        a: "Both are in Central Texas, where clay and limestone can both appear. The lot decides which issues matter.",
      },
      {
        q: "Should military renters in Killeen request a foundation check?",
        a: "Renters should report symptoms to the owner or property manager. The owner is the one who requests an evaluation and any repair.",
      },
      {
        q: "Does Fix Texas Foundations repair foundations in Killeen?",
        a: "No. We match homeowners with local pros for quotes.",
      },
    ],
    nearby: ["waco", "austin", "georgetown"],
  },
  {
    slug: "tyler",
    name: "Tyler",
    county: "Smith County",
    region: "East Texas",
    metro: "Tyler",
    title: "Foundation Repair in Tyler, TX",
    description:
      "Tyler foundation issues on East Texas soils, moisture, trees, and free quote matching.",
    answer:
      "Foundation repair in Tyler often involves East Texas soils that are sandier in places and clay in others, plus moisture, trees, and drainage. Symptoms can include sticking doors, cracks, and uneven floors. Fix Texas Foundations matches Tyler homeowners with local foundation repair pros for free quotes. We are not a contractor.",
    soil: "East Texas soils around Tyler are often sandier than Blackland clay, and clay layers still occur. Sandy soil generally moves less than heavy clay. Wet spots, fill, and erosion can still settle a foundation. The lot has to be inspected.",
    climate: "Tyler is humid, with substantial rainfall and wooded lots. Moisture under a house and drainage after storms are frequent issues. Dry periods still matter where clay is present.",
    housing: "Tyler housing includes older homes and slab construction. Raised homes need a crawl space look. Wooded lots need a drainage look.",
    signs: [
      "Musty air or damp soil at the foundation",
      "Cracks that appeared after heavy rain",
      "Uneven floors",
      "Erosion on a wooded lot",
    ],
    costNote:
      "Tyler quotes depend on foundation type, moisture, and access. East Texas repairs are not automatically the same as Dallas clay underpinning.",
    faqs: [
      {
        q: "Does East Texas sand mean Tyler foundations will not move?",
        a: "Sandier soil is generally more stable than expansive clay, and clay layers, fill, and drainage can still cause movement. An inspection is the way to know.",
      },
      {
        q: "Is moisture the main Tyler foundation issue?",
        a: "Moisture and drainage are common concerns, especially on wooded lots. Settlement and foundation type also matter.",
      },
      {
        q: "Can Tyler homeowners request quotes here?",
        a: "Yes. Fix Texas Foundations matches the request and does not perform the repair.",
      },
    ],
    nearby: ["dallas", "college-station", "beaumont"],
  },
  {
    slug: "midland",
    name: "Midland",
    county: "Midland County",
    region: "Permian Basin",
    metro: "Midland",
    title: "Foundation Repair in Midland, TX",
    description:
      "Midland foundation issues on arid Permian Basin soils, caliche, drainage, and free quote matching.",
    answer:
      "Foundation repair in Midland is often different from East Texas clay work. The climate is arid, caliche and dry soils are common, and issues more often involve settlement, fill, and drainage than classic shrink-swell clay. Fix Texas Foundations matches Midland homeowners with local foundation repair pros for free quotes. We are not a repair contractor.",
    soil: "Midland-area soils are generally dry, with caliche common in the Permian Basin. Expansive clay is less dominant than in Dallas or Houston. Settlement, erosion, and uneven support can still affect a foundation. A local inspection should not assume an East Texas cause.",
    climate: "Midland is semi-arid, with hot summers and low rainfall. Sudden storms can cause runoff on dry ground. Irrigation can create wet zones beside a foundation. Freeze can crack exposed flatwork.",
    housing: "Midland housing includes older homes and slab construction. Cracks in stucco or brick need an elevation check before anyone calls them foundation failure.",
    signs: [
      "Settlement at one corner",
      "Erosion after a storm",
      "Doors that stick",
      "Cracks that do not follow a wet-clay seasonal pattern",
    ],
    costNote:
      "Midland repair costs depend on the cause. Do not use a Dallas pier range as a Midland price. Get a local written quote.",
    faqs: [
      {
        q: "Does Midland have expansive clay foundation problems?",
        a: "Less often than the clay belts of Dallas and Houston. Settlement, caliche, fill, and drainage are more typical topics. An inspection confirms the cause.",
      },
      {
        q: "Can irrigation affect a Midland foundation?",
        a: "Yes. Watering one side of a dry lot can keep that soil wetter than the rest. Drainage and watering patterns are worth checking.",
      },
      {
        q: "How do Midland homeowners request quotes?",
        a: "Use the form on this page. Fix Texas Foundations matches the request with local pros.",
      },
    ],
    nearby: ["lubbock", "el-paso"],
  },
];
