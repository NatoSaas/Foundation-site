import type { Faq } from "./services";
import { REST_CITIES } from "./cities-rest";

export type City = {
  slug: string;
  name: string;
  county: string;
  region: string;
  metro: string;
  title: string;
  description: string;
  answer: string;
  soil: string;
  climate: string;
  housing: string;
  signs: string[];
  costNote: string;
  faqs: Faq[];
  nearby: string[];
};

export const CITIES: City[] = [
  {
    slug: "houston",
    name: "Houston",
    county: "Harris County",
    region: "Gulf Coast",
    metro: "Houston",
    title: "Foundation Repair in Houston, TX",
    description:
      "Houston foundation movement, Gulf Coast clay, drainage, and how to request free quotes from local foundation repair pros.",
    answer:
      "Foundation repair in Houston is often tied to Gulf Coast clay and slow drainage. Much of the city sits on clay that shrinks in a dry spell and swells after heavy rain, and flat lots can hold water against a slab. Homeowners commonly notice sticking doors, brick cracks, and uneven floors. Fix Texas Foundations matches Houston homeowners with local foundation repair pros for free quotes. We are not a repair contractor.",
    soil: "Large parts of Houston and Harris County are mapped with Beaumont and Lake Charles clays, often called gumbo. These soils can change volume with moisture. A lot can also include fill, especially where land was built up for drainage. Your address may differ from the general pattern, so a site visit matters more than a citywide description.",
    climate: "Houston’s humid subtropical climate brings long wet periods and occasional hard droughts. After a dry summer, clay near the edge of a slab can shrink and settle. A tropical downpour can then saturate the same soil. Bayou flooding is a separate problem from foundation shrink-swell, but poor lot drainage often shows up in both.",
    housing: "Houston housing includes older pier and beam houses inside the Loop and large numbers of slab homes in later subdivisions. A raised house and a slab house can show different symptoms on the same street. Ask any contractor which foundation type they inspected.",
    signs: [
      "Stair-step cracks in brick after a dry summer or a wet season",
      "Doors that started sticking on one side of the house",
      "Water standing beside the slab after rain",
      "Gaps between walls and trim, or floors that feel out of level",
    ],
    costNote:
      "Houston quotes vary with pier count, access on tight lots, and whether drainage or plumbing is part of the job. Use statewide ranges only as a rough check, then compare written scopes.",
    faqs: [
      {
        q: "Is Houston clay the main cause of foundation problems?",
        a: "Clay moisture change is a common cause, and drainage, plumbing leaks, and trees also matter. An evaluation should look at more than the soil name.",
      },
      {
        q: "Should I wait until the dry season to get a Houston foundation checked?",
        a: "You can request an evaluation whenever symptoms appear. Mention recent drought or heavy rain, because soil moisture at the time of the visit affects what the inspector sees.",
      },
      {
        q: "Does Fix Texas Foundations repair foundations in Houston?",
        a: "No. We match Houston homeowners with local foundation repair pros who can quote the work.",
      },
    ],
    nearby: ["katy", "pasadena", "pearland", "cypress", "missouri-city"],
  },
  {
    slug: "katy",
    name: "Katy",
    county: "Harris, Fort Bend, and Waller counties",
    region: "West Houston prairie",
    metro: "Houston",
    title: "Foundation Repair in Katy, TX",
    description:
      "Katy foundation issues on prairie clay, drainage in newer subdivisions, and free quote matching with local repair pros.",
    answer:
      "Foundation repair in Katy often comes up in slab homes built on prairie clay west of Houston. The soil can shrink in drought and swell after rain, and subdivision drainage decides whether water leaves the lot or sits by the foundation. Fix Texas Foundations helps Katy homeowners request free quotes from local foundation repair pros. We do not perform repairs.",
    soil: "Katy sits on the coastal prairie west of Houston, where clay soils are common and lots are often flat. Newer pads may include fill. Fill that was not compacted evenly can settle differently from native clay, which is one reason two houses on the same street can behave differently.",
    climate: "Katy shares Houston’s wet-dry swings, with hot summers that dry lawns quickly. Irrigation that soaks one side of a house and leaves the other dry can add to uneven moisture. After heavy rain, check whether water is leaving the yard or ponding at the slab.",
    housing: "Much of Katy’s housing is relatively new slab-on-grade construction in master-planned communities. Newer does not mean immune to movement. Young trees, fresh sod, and builder drainage still settling in can all show up in the first years.",
    signs: [
      "New drywall cracks in a house that is only a few years old",
      "A garage slab or patio pulling away from the house",
      "Downspouts discharging against the foundation",
      "Doors that rub after a long dry stretch",
    ],
    costNote:
      "Katy repair costs follow the same drivers as the rest of the Houston area: pier count, pier type, and access. Ask whether the quote includes correcting drainage that is feeding the movement.",
    faqs: [
      {
        q: "Can a newer Katy home still need foundation repair?",
        a: "Yes. Age is not the only factor. Soil moisture, fill, drainage, and plumbing leaks can move a newer slab.",
      },
      {
        q: "Who handles drainage in a Katy subdivision?",
        a: "Lot drainage is usually the homeowner’s responsibility, while street drainage may belong to the community or a district. A contractor can look at the lot. HOA rules may affect what you can change.",
      },
      {
        q: "How do I get Katy foundation quotes?",
        a: "Use the quote form on this page. Fix Texas Foundations shares the request with local partner contractors. We are a matching service.",
      },
    ],
    nearby: ["houston", "cypress", "sugar-land", "tomball"],
  },
  {
    slug: "sugar-land",
    name: "Sugar Land",
    county: "Fort Bend County",
    region: "Brazos River plain",
    metro: "Houston",
    title: "Foundation Repair in Sugar Land, TX",
    description:
      "Sugar Land foundation movement on Fort Bend clay, drainage near the Brazos plain, and free local quote matching.",
    answer:
      "Foundation repair in Sugar Land is commonly discussed where Fort Bend clay and flat drainage meet slab foundations. Soil moisture can change through drought and heavy rain, and water that stays near the house can keep one side of the foundation wetter than the other. Fix Texas Foundations matches Sugar Land homeowners with local pros for free quotes and does not repair foundations.",
    soil: "Sugar Land and much of Fort Bend County sit on river-plain soils with a high clay content in many neighborhoods. Clay here can shrink and swell. Some lots near older drainage corridors stay wetter longer after rain than lots that shed water quickly.",
    climate: "The climate is the same humid Gulf pattern as Houston: hot summers, strong rain events, and periodic drought. A dry stretch can open gaps between soil and the slab edge. The next wet season can close some of those gaps, which is why photos dated across seasons are useful.",
    housing: "Sugar Land has established slab neighborhoods and newer construction. Mature trees in older sections can dry soil near foundations. In newer sections, irrigation and grading are more often the issues homeowners notice first.",
    signs: [
      "Brick cracks that line up with a corner of the house",
      "Separation at a patio or driveway joint",
      "Interior doors that no longer latch",
      "Soil pulled back from the slab after a dry month",
    ],
    costNote:
      "Sugar Land quotes depend on how many supports are recommended and whether trees, drainage, or plumbing are involved. Compare pier maps, not just totals.",
    faqs: [
      {
        q: "Do mature trees affect Sugar Land foundations?",
        a: "They can. Large trees draw moisture from clay. That does not mean every tree must be removed. Ask whether the evaluation considered trees and irrigation.",
      },
      {
        q: "Is Sugar Land soil the same as Houston soil?",
        a: "Both areas have expansive clay in many neighborhoods, and individual lots differ. A local visit is the way to judge one house.",
      },
      {
        q: "Can I request quotes for a Sugar Land home here?",
        a: "Yes. The form on this page is a free matching request. Fix Texas Foundations is not the contractor.",
      },
    ],
    nearby: ["houston", "missouri-city", "katy", "pearland"],
  },
  {
    slug: "pearland",
    name: "Pearland",
    county: "Brazoria and Harris counties",
    region: "South Houston",
    metro: "Houston",
    title: "Foundation Repair in Pearland, TX",
    description:
      "Pearland foundation symptoms, clay soil, drainage, and how to request free quotes from local foundation repair pros.",
    answer:
      "Foundation repair in Pearland often involves slab homes on clay soils south of Houston, where drainage and seasonal moisture swings show up as cracks and sticking doors. Flat yards can hold water after storms. Fix Texas Foundations helps Pearland homeowners get matched with local foundation repair pros for free quotes. We do not perform the work.",
    soil: "Pearland neighborhoods commonly sit on clay soils of the Gulf Coast plain. Those soils can swell when wet and shrink when dry. Lots that drain toward the house, or that stay saturated after rain, put extra moisture against the foundation.",
    climate: "Pearland gets Houston-area heat, humidity, and heavy rain. Dry summers still happen, and clay can shrink even in a humid climate when rain skips several weeks. Homeowners sometimes notice symptoms in late summer and again after a wet spring.",
    housing: "Pearland grew quickly with slab subdivisions, and it also has older homes. A house built on a filled pad can settle differently from one on native soil. Ask whether the inspection included the exterior grade and not only interior cracks.",
    signs: [
      "Cracks above windows or doors",
      "A sloping floor in one wing of the house",
      "Standing water along the foundation after storms",
      "Trim gaps that appeared over one season",
    ],
    costNote:
      "Pearland repair pricing depends on the repair method and how much of the foundation moved. Drainage work, if recommended, should be listed separately.",
    faqs: [
      {
        q: "Does Pearland’s flat terrain make foundation problems worse?",
        a: "Flat lots drain slowly, so water can stay near a foundation longer. Terrain is one factor. Soil, plumbing, and construction also matter.",
      },
      {
        q: "Should Pearland homeowners get an engineer involved?",
        a: "An independent engineer evaluation is worth considering before a large repair, or when contractor opinions disagree. It is a separate paid service from a free quote visit.",
      },
      {
        q: "Is this site a Pearland foundation company?",
        a: "No. Fix Texas Foundations matches homeowners with local contractors. We do not repair foundations in Pearland or anywhere else.",
      },
    ],
    nearby: ["houston", "friendswood", "league-city", "missouri-city"],
  },
  {
    slug: "the-woodlands",
    name: "The Woodlands",
    county: "Montgomery County",
    region: "North Houston pine belt",
    metro: "Houston",
    title: "Foundation Repair in The Woodlands, TX",
    description:
      "Foundation and drainage issues in The Woodlands, including trees, mixed soils, and free quote matching with local pros.",
    answer:
      "Foundation repair in The Woodlands is often discussed alongside trees, drainage, and soils that are not uniform from lot to lot. North of Houston, some sites have more sand and pine cover than the clay prairie to the south, and clay pockets still occur. Fix Texas Foundations matches Woodlands homeowners with local foundation repair pros for free quotes. We are not a contractor.",
    soil: "The Woodlands sits nearer the pine belt than central Houston. Some lots have sandier surface soils, and clay layers can still sit below. Tree roots, irrigation, and fill around a wooded lot can create uneven moisture. A city name does not describe one soil profile.",
    climate: "The area shares the Houston region’s humidity and heavy rain, with dense tree cover that slows drying in some yards. After storms, water can follow paths through landscaping and collect at a low corner of the house. Dry spells still shrink clay where clay is present.",
    housing: "Many Woodlands homes are slab houses on wooded lots. Roots, retaining edges, and shaded drainage are frequent talking points. Pier and beam is less common than in older Houston neighborhoods, but foundation type should still be confirmed.",
    signs: [
      "Cracks near a corner shaded by large trees",
      "Erosion or washed-out soil along one side of the house",
      "Doors that stick after a wet season",
      "A patio or walk that has settled toward the foundation",
    ],
    costNote:
      "Wooded lots can make access harder, which can affect labor. Ask whether tree or drainage work is included or excluded before comparing quotes.",
    faqs: [
      {
        q: "Are Woodlands foundations safer because the soil is sandier?",
        a: "Sandier soil moves less than heavy clay, but not every lot is sandy, and drainage and fill still cause problems. The lot has to be evaluated on its own.",
      },
      {
        q: "Can tree roots crack a foundation in The Woodlands?",
        a: "Roots can affect moisture and, in some cases, physically disturb nearby flatwork. A foundation crack needs an evaluation before anyone blames a tree.",
      },
      {
        q: "How do Woodlands homeowners request quotes?",
        a: "Submit the form on this page. Fix Texas Foundations passes the request to local partner contractors and does not do the repair.",
      },
    ],
    nearby: ["spring", "conroe", "tomball", "houston"],
  },
  {
    slug: "cypress",
    name: "Cypress",
    county: "Harris County",
    region: "Northwest Houston",
    metro: "Houston",
    title: "Foundation Repair in Cypress, TX",
    description:
      "Cypress foundation movement on northwest Harris County clay, subdivision drainage, and free local quote matching.",
    answer:
      "Foundation repair in Cypress often involves slab homes on northwest Harris County clay, where drought, rain, and yard drainage change the moisture under the foundation. Homeowners may see brick cracks, sticking doors, or gaps at trim. Fix Texas Foundations helps Cypress homeowners request free quotes from local foundation repair pros. We do not repair foundations.",
    soil: "Cypress neighborhoods commonly sit on clay soils similar to other northwest Houston prairie areas. Clay can shrink and swell. Some newer pads include fill. Uneven fill or poor compaction can show up as settlement that is not purely a clay-moisture problem.",
    climate: "Cypress has hot summers and strong rain events. Lawns dry quickly between storms, and irrigation patterns can leave one side of a house wetter. After a heavy rain, look at whether water is standing against the slab or flowing away.",
    housing: "Much of Cypress housing is slab-on-grade in subdivisions built over the last few decades. Symptoms in these homes are often first noticed as drywall cracks or a door that started rubbing. Exterior brick and the soil line are worth checking too.",
    signs: [
      "Diagonal drywall cracks from door or window corners",
      "A gap between the soil and the slab edge in late summer",
      "Gutters that overflow beside the foundation",
      "Floors that feel uneven in one room",
    ],
    costNote:
      "Cypress quotes should be compared on pier count, pier type, and drainage scope. A free matching request on this site is not a price.",
    faqs: [
      {
        q: "Why would a Cypress slab move if the house is not old?",
        a: "Clay moisture, fill, drainage, and plumbing leaks can move a newer slab. Age alone does not explain or rule out foundation movement.",
      },
      {
        q: "What should I photograph before a Cypress foundation visit?",
        a: "Photograph cracks, door gaps, the soil line, and any standing water, and note the date. Those photos help a contractor or engineer see change over time.",
      },
      {
        q: "Does Fix Texas Foundations serve Cypress as a contractor?",
        a: "No. We are a matching service. Local contractors quote and perform any repair you choose to hire.",
      },
    ],
    nearby: ["houston", "katy", "tomball", "spring"],
  },
  {
    slug: "spring",
    name: "Spring",
    county: "Harris and Montgomery counties",
    region: "North Houston",
    metro: "Houston",
    title: "Foundation Repair in Spring, TX",
    description:
      "Spring, TX foundation issues, mixed soils north of Houston, drainage, and free quote matching.",
    answer:
      "Foundation repair in Spring, Texas, comes up on both clay prairie lots and sites closer to the pine belt, where soils can change over a short distance. Slab movement, drainage, and trees are common parts of the conversation. Fix Texas Foundations matches Spring homeowners with local foundation repair pros for free quotes and does not perform repairs.",
    soil: "Spring straddles a transition. Southern neighborhoods can behave like Houston clay prairie. Northern neighborhoods can have sandier surface soils with clay underneath. Two Spring addresses can need different explanations for the same symptom.",
    climate: "Spring sees humid summers, heavy rain, and dry stretches that harden clay. Wooded lots stay damp longer. Open lots dry faster. Tell an inspector about recent weather, because the soil moisture on the day of the visit affects the reading.",
    housing: "Spring has older homes and a large amount of later slab construction. Foundation type, additions, and previous repairs all matter. If the house was releveled before, ask for records.",
    signs: [
      "Cracks that returned after a previous patch",
      "A wet crawl space or musty air in a raised home",
      "Soil erosion on a sloped yard",
      "Windows that became hard to open",
    ],
    costNote:
      "Spring costs depend on foundation type and access. A pier and beam relevel and a slab underpinning are different scopes, so compare like with like.",
    faqs: [
      {
        q: "Is Spring soil the same across the community?",
        a: "No. Spring covers a wide area with mixed soils. A neighborhood description is only a starting point.",
      },
      {
        q: "Should I repair before selling a Spring home?",
        a: "That depends on the findings, the buyer, and disclosure advice from your agent. A written evaluation is more useful than guessing from a crack.",
      },
      {
        q: "Can I get Spring foundation quotes here?",
        a: "Yes. Use the quote form. Fix Texas Foundations matches the request with local pros and does not do the work.",
      },
    ],
    nearby: ["the-woodlands", "houston", "humble", "tomball"],
  },
  {
    slug: "humble",
    name: "Humble",
    county: "Harris County",
    region: "Northeast Houston",
    metro: "Houston",
    title: "Foundation Repair in Humble, TX",
    description:
      "Humble foundation symptoms, northeast Harris County soils, drainage, and free local quote matching.",
    answer:
      "Foundation repair in Humble is often tied to slab and older homes on northeast Harris County soils, where clay moisture and drainage affect how a foundation sits. Homeowners may notice cracks, sticking doors, or water near the house after rain. Fix Texas Foundations matches Humble homeowners with local foundation repair pros for free quotes. We are not a repair company.",
    soil: "Humble-area lots commonly include clay soils that respond to moisture. Some sites also have fill or mixed soils. The practical issue is whether the soil under the foundation is gaining and losing moisture unevenly.",
    climate: "Northeast Houston shares the region’s humidity and storm rainfall. Yards that slope toward the house, or downspouts that stop at the foundation, keep soil wet. Dry weeks still shrink clay and can open a gap at the slab edge.",
    housing: "Humble has older housing stock alongside newer subdivisions. Older homes may be pier and beam or early slab. Ask the contractor to identify the foundation type before discussing a repair method.",
    signs: [
      "Stair-step cracks in older brick",
      "A soft or musty area near an exterior wall",
      "Doors that drag after rain",
      "Visible settlement at one corner",
    ],
    costNote:
      "Humble repair costs depend on foundation type, access, and whether wood, drainage, or piers are involved. Get the scope in writing.",
    faqs: [
      {
        q: "Are older Humble homes more likely to need foundation work?",
        a: "Older homes have had more seasons of soil movement, but newer homes can move too. Condition matters more than age alone.",
      },
      {
        q: "What if I only see one crack in Humble?",
        a: "One crack is a reason to look, not a diagnosis. Note whether it is growing and whether doors or floors changed at the same time.",
      },
      {
        q: "Who would repair a Humble foundation if I hire someone?",
        a: "A local contractor you choose after quotes. Fix Texas Foundations only helps match the request.",
      },
    ],
    nearby: ["houston", "spring", "baytown"],
  },
  {
    slug: "league-city",
    name: "League City",
    county: "Galveston and Harris counties",
    region: "Clear Lake / coastal",
    metro: "Houston",
    title: "Foundation Repair in League City, TX",
    description:
      "League City foundation and drainage issues on coastal clay, humidity, and free quote matching with local pros.",
    answer:
      "Foundation repair in League City often involves slab homes on coastal clay, where humidity, heavy rain, and flat drainage keep soil moisture in play. Homeowners may see cracks, sticking doors, or water that drains slowly away from the house. Fix Texas Foundations matches League City homeowners with local foundation repair pros for free quotes. We do not perform repairs.",
    soil: "League City sits on the coastal plain, where clay soils are common and the land is flat. Clay can shrink and swell. High moisture after rain is as relevant as drought, because saturated soil and later drying both move the foundation.",
    climate: "The coastal climate is humid, with strong storms and occasional dry spells. Salt air is hard on metal and finishes, but foundation movement here is more often about soil and water than about salt. After a storm, check grading and downspouts before assuming the slab failed.",
    housing: "League City housing is largely slab construction, including many homes built in recent decades. Flat lots and community drainage make exterior water management a frequent topic in foundation conversations.",
    signs: [
      "Water that remains beside the foundation a day after rain",
      "Cracks in brick or stucco",
      "Doors that stick on the side of the house that stays wetter",
      "Gaps at baseboards",
    ],
    costNote:
      "League City quotes may include drainage as well as piers. Ask for those scopes to be separated so you can compare bids.",
    faqs: [
      {
        q: "Does living near the coast change foundation repair in League City?",
        a: "Coastal humidity and flat drainage matter. The repair method still depends on the foundation type and what an inspection finds at the house.",
      },
      {
        q: "Can drainage correction help a League City foundation?",
        a: "It can, when water is staying against the foundation. It is not a substitute for structural support if the foundation is still settling.",
      },
      {
        q: "Is Fix Texas Foundations a League City contractor?",
        a: "No. We match homeowners with local pros for quotes.",
      },
    ],
    nearby: ["friendswood", "pearland", "houston", "galveston"],
  },
  {
    slug: "pasadena",
    name: "Pasadena",
    county: "Harris County",
    region: "East Houston",
    metro: "Houston",
    title: "Foundation Repair in Pasadena, TX",
    description:
      "Pasadena, TX foundation issues on east Harris County clay, older housing, drainage, and free quote matching.",
    answer:
      "Foundation repair in Pasadena, Texas, often comes up in older and mid-century homes on east Harris County clay, where drainage and seasonal moisture swings affect slabs and raised foundations. Fix Texas Foundations matches Pasadena homeowners with local foundation repair pros for free quotes. We are not a contractor and we do not repair foundations.",
    soil: "Pasadena sits on the Gulf Coast plain east of Houston, where clay soils are common. Clay moisture change can settle or lift a foundation unevenly. Industrial history in the broader area is not a diagnosis for a house. The lot itself has to be inspected.",
    climate: "Pasadena has humid heat, heavy rain, and dry stretches. Older yards sometimes have settled grade that sends water toward the house. After rain, look at downspouts, flower beds, and low spots along the foundation.",
    housing: "Pasadena includes many older homes, some pier and beam and many slabs. Previous repairs, additions, and plumbing updates are common. Tell the contractor about any of those before the visit.",
    signs: [
      "Cracks in older brick or siding that have widened",
      "Floors that slope toward one wall",
      "Doors that were adjusted before and stick again",
      "Standing water at a low corner of the lot",
    ],
    costNote:
      "Pasadena costs depend on whether the house is slab or pier and beam, and on access around older lots. Ask for a written scope.",
    faqs: [
      {
        q: "Do older Pasadena homes need different foundation repairs?",
        a: "Often yes. A pier and beam house is repaired differently from a slab. The inspection should start by identifying the foundation type.",
      },
      {
        q: "Can plumbing leaks cause foundation symptoms in Pasadena?",
        a: "Yes. A leak under or beside a slab can keep soil wet and cause movement. Ask whether a leak was considered.",
      },
      {
        q: "How do Pasadena homeowners request quotes?",
        a: "Use the form on this page. Fix Texas Foundations shares the request with local partner contractors.",
      },
    ],
    nearby: ["houston", "baytown", "pearland", "friendswood"],
  },
  {
    slug: "conroe",
    name: "Conroe",
    county: "Montgomery County",
    region: "North Houston pine belt",
    metro: "Houston",
    title: "Foundation Repair in Conroe, TX",
    description:
      "Conroe foundation issues, pine-belt soils, drainage, and free quote matching with local foundation repair pros.",
    answer:
      "Foundation repair in Conroe is often discussed on lots with mixed soils north of Houston, where sandier ground, clay layers, trees, and drainage all affect a foundation. Symptoms can include sticking doors, cracks, and uneven floors. Fix Texas Foundations matches Conroe homeowners with local foundation repair pros for free quotes. We do not perform repairs.",
    soil: "Conroe is closer to East Texas pine country than central Houston. Some lots have sandier surface soils, and clay can still be present below or in pockets. Sandy soil generally moves less than heavy clay, but fill, erosion, and wet spots still cause settlement.",
    climate: "Conroe gets humid summers, strong rain, and dry periods. Wooded lots can hide drainage problems under leaves and shade. After storms, check whether water is cutting channels toward the foundation or ponding at a low corner.",
    housing: "Conroe housing ranges from older homes to newer slab subdivisions. Foundation type and lot slope vary more than in a single master-planned neighborhood. A sloped lot needs a different drainage look than a flat prairie lot.",
    signs: [
      "Settlement at a downhill corner",
      "Cracks that appeared after a wet season",
      "Washed-out soil along the foundation",
      "Doors that changed after trees were removed or planted",
    ],
    costNote:
      "Conroe quotes depend on soil, slope, and access. Do not assume a Houston clay-pier plan applies without a local inspection.",
    faqs: [
      {
        q: "Is Conroe foundation repair the same as Houston repair?",
        a: "Not always. Soils north of Houston can be mixed, and slope and trees matter. The repair should follow the inspection, not a metro-wide assumption.",
      },
      {
        q: "Can erosion look like foundation failure in Conroe?",
        a: "Erosion can undermine soil at the edge of a foundation and should be corrected. It can occur with or without deeper foundation movement.",
      },
      {
        q: "Does this site repair foundations in Conroe?",
        a: "No. Fix Texas Foundations is a matching service for quote requests.",
      },
    ],
    nearby: ["the-woodlands", "spring", "houston"],
  },
  {
    slug: "baytown",
    name: "Baytown",
    county: "Harris and Chambers counties",
    region: "East Houston / Galveston Bay",
    metro: "Houston",
    title: "Foundation Repair in Baytown, TX",
    description:
      "Baytown foundation movement on coastal clay, humidity, drainage, and free local quote matching.",
    answer:
      "Foundation repair in Baytown often involves homes on coastal clay east of Houston, where humidity, heavy rain, and flat drainage affect soil moisture under slabs and raised foundations. Fix Texas Foundations matches Baytown homeowners with local foundation repair pros for free quotes. We are not a repair contractor.",
    soil: "Baytown sits near Galveston Bay on coastal plain soils with substantial clay in many areas. Clay can shrink and swell. Low, flat ground can stay wet after rain, which keeps foundation soils from drying evenly.",
    climate: "The climate is humid and storm-prone. Flooding and foundation movement are different problems, and a house can have drainage issues without being in a flood zone. Dry spells still shrink clay and can show up as new cracks.",
    housing: "Baytown has older neighborhoods and later slab construction. Older homes may have had previous leveling. Ask for any past repair records before accepting a new scope.",
    signs: [
      "Cracks that follow a wet-then-dry season",
      "Doors that stick on the bay side or the street side only",
      "Soft soil or standing water at the foundation",
      "Separation at an addition",
    ],
    costNote:
      "Baytown pricing depends on foundation type, pier needs, and drainage. Compare written quotes for the same scope.",
    faqs: [
      {
        q: "Does Baytown’s coastal location cause foundation problems?",
        a: "Coastal clay, humidity, and drainage are relevant. A specific house still needs an inspection. Location alone does not prove the foundation has failed.",
      },
      {
        q: "Should I get a foundation check after a Baytown storm?",
        a: "If you see new cracks, sticking doors, or soil washed away from the foundation, an evaluation is reasonable. Storm damage and long-term settlement can overlap.",
      },
      {
        q: "Can Baytown homeowners use this quote form?",
        a: "Yes. The form is a free matching request. Fix Texas Foundations does not perform the repair.",
      },
    ],
    nearby: ["houston", "pasadena", "humble"],
  },
  {
    slug: "friendswood",
    name: "Friendswood",
    county: "Galveston and Harris counties",
    region: "Clear Creek",
    metro: "Houston",
    title: "Foundation Repair in Friendswood, TX",
    description:
      "Friendswood foundation and drainage issues near Clear Creek, clay soils, and free quote matching.",
    answer:
      "Foundation repair in Friendswood often involves slab homes on clay soils near Clear Creek, where drainage and seasonal moisture affect how evenly a foundation is supported. Fix Texas Foundations matches Friendswood homeowners with local foundation repair pros for free quotes. We do not repair foundations.",
    soil: "Friendswood neighborhoods commonly sit on clay soils of the coastal plain. Clay moisture change can move a slab. Lots closer to low drainage areas may stay wetter than lots that shed water quickly.",
    climate: "Friendswood shares the Houston area’s humidity, heavy rain, and dry spells. After storms, check whether yard drainage is carrying water away from the house. After a dry month, look for soil pulling back from the slab edge.",
    housing: "Friendswood housing is largely residential slab construction, with some older homes. Mature landscaping and irrigation are common. Mention large trees and any drainage work already done.",
    signs: [
      "Brick cracks near a corner",
      "A door that started sticking this year",
      "Water ponding along the foundation",
      "Gaps at crown molding or trim",
    ],
    costNote:
      "Friendswood repair costs follow pier count, access, and drainage. A matching request on this site does not include a price.",
    faqs: [
      {
        q: "Does being near Clear Creek mean my Friendswood foundation will move?",
        a: "Proximity to a creek is not a diagnosis. Lot elevation, drainage, soil, and construction matter. An inspection looks at the house.",
      },
      {
        q: "What is a useful first step in Friendswood?",
        a: "Note the symptoms, check drainage after rain, and request an evaluation if cracks or doors are changing. Quotes can follow that visit.",
      },
      {
        q: "Is Fix Texas Foundations based in Friendswood as a contractor?",
        a: "No. We are a matching service for Texas homeowners seeking local foundation repair quotes.",
      },
    ],
    nearby: ["pearland", "league-city", "houston", "pasadena"],
  },
  {
    slug: "missouri-city",
    name: "Missouri City",
    county: "Fort Bend and Harris counties",
    region: "Southwest Houston",
    metro: "Houston",
    title: "Foundation Repair in Missouri City, TX",
    description:
      "Missouri City foundation issues on Fort Bend and Harris clay, drainage, and free local quote matching.",
    answer:
      "Foundation repair in Missouri City often comes up in slab homes on clay soils southwest of Houston. Drought, rain, and yard drainage can change moisture under the foundation and show up as cracks or sticking doors. Fix Texas Foundations matches Missouri City homeowners with local foundation repair pros for free quotes. We do not perform repairs.",
    soil: "Missouri City spans Fort Bend and Harris County soils, with clay common in many neighborhoods. Clay can shrink and swell. Some lots include fill. The soil under one house is not guaranteed to match the next street.",
    climate: "The climate matches the Houston area: humid, with heavy rain and periodic drought. Irrigation and downspouts often decide whether foundation soil stays even. Look at the yard after a storm and again after a dry stretch.",
    housing: "Missouri City has established subdivisions and newer construction, mostly slabs. Symptoms are often first seen indoors as drywall cracks, then confirmed outside at brick and grade.",
    signs: [
      "Drywall cracks that returned after painting",
      "A slab edge exposed by shrunken soil",
      "Patio joints that opened",
      "Doors that rub at the top corner",
    ],
    costNote:
      "Missouri City quotes should list pier count, pier type, and any drainage work. Statewide ranges are only a rough check.",
    faqs: [
      {
        q: "Are Missouri City foundation problems usually drainage or soil?",
        a: "Often both. Clay responds to moisture, and drainage controls how uneven that moisture becomes. An evaluation should address both.",
      },
      {
        q: "Can I get more than one quote in Missouri City?",
        a: "Yes. Comparing written scopes is reasonable before a large repair. This site can help start that process with local pros.",
      },
      {
        q: "Does Fix Texas Foundations repair homes in Missouri City?",
        a: "No. We match homeowners with local contractors.",
      },
    ],
    nearby: ["sugar-land", "houston", "pearland"],
  },
  {
    slug: "tomball",
    name: "Tomball",
    county: "Harris County",
    region: "Northwest Houston",
    metro: "Houston",
    title: "Foundation Repair in Tomball, TX",
    description:
      "Tomball foundation issues, northwest Harris soils, drainage, and free quote matching with local pros.",
    answer:
      "Foundation repair in Tomball often involves homes on northwest Harris County soils, where clay, drainage, and seasonal moisture affect slabs and some older raised foundations. Fix Texas Foundations matches Tomball homeowners with local foundation repair pros for free quotes. We are not a contractor.",
    soil: "Tomball lots can include clay soils and, in places, mixed or sandier ground toward the north and west. Clay moisture change is still a common concern. A rural or larger lot may also have drainage paths that a small subdivision lot does not.",
    climate: "Tomball has hot summers and strong rain. Larger lots sometimes drain across the property rather than to a street inlet. Check swales, culverts, and downspouts, not only the flower beds.",
    housing: "Tomball includes older homes near the historic center and newer slab neighborhoods. Foundation type should be confirmed. Outbuildings and additions can settle differently from the main house.",
    signs: [
      "Cracks at an addition or garage",
      "Water crossing the yard toward the house",
      "Sticking doors after a dry summer",
      "Uneven floors in an older raised home",
    ],
    costNote:
      "Tomball costs depend on foundation type, lot access, and drainage. Get a written scope before comparing prices.",
    faqs: [
      {
        q: "Do larger Tomball lots change foundation repair?",
        a: "They can. Drainage may involve more of the property, and access for equipment may be easier or harder depending on the lot. The inspection should include the yard.",
      },
      {
        q: "Should Tomball homeowners worry only about clay?",
        a: "Clay is a common factor, and drainage, fill, and plumbing also matter. Do not assume one cause from the city name.",
      },
      {
        q: "How do I request Tomball foundation quotes?",
        a: "Submit the form on this page. Fix Texas Foundations matches the request with local pros.",
      },
    ],
    nearby: ["cypress", "spring", "the-woodlands", "houston"],
  },
];

export function allCities(): City[] {
  return [...CITIES, ...REST_CITIES];
}

export function getCity(slug: string): City | undefined {
  return allCities().find((city) => city.slug === slug);
}

export function citiesByMetro(): { metro: string; cities: City[] }[] {
  const order: string[] = [];
  const groups = new Map<string, City[]>();
  for (const city of allCities()) {
    if (!groups.has(city.metro)) {
      groups.set(city.metro, []);
      order.push(city.metro);
    }
    groups.get(city.metro)!.push(city);
  }
  return order.map((metro) => ({ metro, cities: groups.get(metro)! }));
}
