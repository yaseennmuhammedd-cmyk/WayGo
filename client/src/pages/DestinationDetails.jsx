import { useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import {
  ArrowLeft,
  ArrowRight,
  MapPin,
  CalendarDays,
  Wallet,
  Camera,
  Sun,
  CheckCircle2,
  Compass,
  Mountain,
  Sparkles,
  Clock,
  ChevronDown,
  ChevronUp,
  MapPinned,
  Route,
} from "lucide-react";

import { destinations, fallbackImage } from "../components/Destinations";
import wayanadImage from "../assets/destinations/wayanad.jpg";

const destinationDetails = {
  1: {
    description:
      "Explore the royal charm of Jaipur, the Pink City of India. Discover magnificent forts, beautiful palaces, colourful markets, traditional Rajasthani food, and the rich cultural heritage of Rajasthan.",
    bestTime: "October – March",
    highlights: [
      "Amber Fort",
      "Hawa Mahal",
      "City Palace",
      "Jantar Mantar",
      "Nahargarh Fort",
      "Johari Bazaar",
    ],
    experiences: [
      "Explore royal palaces and forts",
      "Experience traditional Rajasthani culture",
      "Enjoy local street food",
      "Shop for handicrafts and jewellery",
    ],
  },

  2: {
    description:
      "Discover the breathtaking landscapes of Leh Ladakh, surrounded by majestic mountains, peaceful monasteries, crystal-clear lakes, and spectacular high-altitude roads.",
    bestTime: "May – September",
    highlights: [
      "Pangong Lake",
      "Nubra Valley",
      "Shanti Stupa",
      "Thiksey Monastery",
      "Magnetic Hill",
      "Khardung La",
    ],
    experiences: [
      "Enjoy mountain road trips",
      "Visit peaceful Buddhist monasteries",
      "Experience camping near Pangong Lake",
      "Explore Nubra Valley",
    ],
  },

  3: {
    description:
      "Enjoy the beautiful beaches, lively nightlife, Portuguese heritage, and relaxed coastal atmosphere of Goa. It is the perfect destination for beach lovers and adventure seekers.",
    bestTime: "November – February",
    highlights: [
      "Baga Beach",
      "Calangute Beach",
      "Fort Aguada",
      "Basilica of Bom Jesus",
      "Anjuna Beach",
      "Dudhsagar Falls",
    ],
    experiences: [
      "Relax at beautiful beaches",
      "Enjoy water sports and boat rides",
      "Explore Portuguese architecture",
      "Experience Goan nightlife and seafood",
    ],
  },

  4: {
    description:
      "Experience the peaceful backwaters of Alleppey, known for its beautiful canals, traditional houseboats, coconut trees, and relaxing village atmosphere.",
    bestTime: "November – February",
    highlights: [
      "Alleppey Backwaters",
      "Alappuzha Beach",
      "Pathiramanal Island",
      "Marari Beach",
      "Vembanad Lake",
    ],
    experiences: [
      "Enjoy a traditional houseboat stay",
      "Explore peaceful backwater villages",
      "Experience Kerala cuisine",
      "Enjoy sunset views over the lake",
    ],
  },

  5: {
    description:
      "Discover Udaipur, the City of Lakes, famous for its magnificent palaces, romantic lakes, beautiful gardens, and royal Rajasthani architecture.",
    bestTime: "September – March",
    highlights: [
      "Lake Pichola",
      "City Palace",
      "Jag Mandir",
      "Fateh Sagar Lake",
      "Saheliyon Ki Bari",
      "Bagore Ki Haveli",
    ],
    experiences: [
      "Enjoy a boat ride on Lake Pichola",
      "Explore royal palaces",
      "Experience traditional Rajasthani culture",
      "Enjoy lakeside dining",
    ],
  },

  6: {
    description:
      "Explore the beautiful mountain town of Manali, surrounded by snow-covered peaks, green valleys, rivers, and adventure activities.",
    bestTime: "October – June",
    highlights: [
      "Solang Valley",
      "Rohtang Pass",
      "Hadimba Temple",
      "Old Manali",
      "Atal Tunnel",
      "Vashisht Temple",
    ],
    experiences: [
      "Enjoy snow activities",
      "Experience mountain adventures",
      "Explore beautiful valleys",
      "Visit traditional Himachali villages",
    ],
  },

  7: {
    description:
      "Escape to Munnar, a beautiful hill station in Kerala famous for endless tea plantations, misty mountains, waterfalls, and peaceful natural landscapes.",
    bestTime: "September – March",
    highlights: [
      "Eravikulam National Park",
      "Mattupetty Dam",
      "Echo Point",
      "Top Station",
      "Tea Museum",
      "Kundala Lake",
    ],
    experiences: [
      "Walk through tea plantations",
      "Enjoy mountain viewpoints",
      "Explore wildlife and nature",
      "Experience local tea production",
    ],
  },

  8: {
    description:
      "Experience the adventure and spirituality of Rishikesh, located along the beautiful Ganges River and surrounded by the Himalayan foothills.",
    bestTime: "September – April",
    highlights: [
      "Lakshman Jhula",
      "Ram Jhula",
      "Triveni Ghat",
      "Neer Garh Waterfall",
      "Beatles Ashram",
      "Parmarth Niketan",
    ],
    experiences: [
      "Enjoy river rafting",
      "Experience the Ganga Aarti",
      "Try yoga and meditation",
      "Explore waterfalls and nature trails",
    ],
  },

  9: {
    description:
      "Discover Varanasi, one of the world's oldest living cities, famous for its sacred ghats, ancient temples, spiritual traditions, and beautiful Ganga Aarti.",
    bestTime: "October – March",
    highlights: [
      "Dashashwamedh Ghat",
      "Assi Ghat",
      "Kashi Vishwanath Temple",
      "Sarnath",
      "Manikarnika Ghat",
      "Ganga River",
    ],
    experiences: [
      "Witness the evening Ganga Aarti",
      "Enjoy a sunrise boat ride",
      "Explore ancient temples",
      "Experience traditional Banarasi culture",
    ],
  },

  10: {
    description:
      "Explore the stunning Andaman Islands, a tropical paradise with crystal-clear water, white sandy beaches, coral reefs, and beautiful marine life.",
    bestTime: "October – May",
    highlights: [
      "Radhanagar Beach",
      "Cellular Jail",
      "Elephant Beach",
      "Ross Island",
      "Neil Island",
      "North Bay Island",
    ],
    experiences: [
      "Enjoy scuba diving and snorkelling",
      "Relax on tropical beaches",
      "Explore colourful coral reefs",
      "Enjoy island hopping",
    ],
  },

  11: {
    description:
      "Experience Darjeeling, a beautiful Himalayan hill station famous for its tea gardens, mountain views, colonial architecture, and the iconic toy train.",
    bestTime: "March – May and October – December",
    highlights: [
      "Tiger Hill",
      "Batasia Loop",
      "Darjeeling Himalayan Railway",
      "Peace Pagoda",
      "Tea Gardens",
      "Rock Garden",
    ],
    experiences: [
      "Enjoy views of the Himalayas",
      "Visit beautiful tea estates",
      "Experience a toy train ride",
      "Explore local markets and culture",
    ],
  },

  12: {
    description:
      "Visit Ooty, the Queen of Hill Stations, known for its green hills, beautiful gardens, scenic lakes, and charming mountain railway.",
    bestTime: "October – June",
    highlights: [
      "Ooty Lake",
      "Botanical Garden",
      "Doddabetta Peak",
      "Rose Garden",
      "Pykara Falls",
      "Nilgiri Mountain Railway",
    ],
    experiences: [
      "Enjoy boating at Ooty Lake",
      "Explore beautiful gardens",
      "Experience the toy train",
      "Enjoy scenic mountain viewpoints",
    ],
  },

  13: {
    description:
      "Explore Agra, home to the magnificent Taj Mahal and several remarkable monuments that showcase India's rich Mughal history and architecture.",
    bestTime: "October – March",
    highlights: [
      "Taj Mahal",
      "Agra Fort",
      "Fatehpur Sikri",
      "Mehtab Bagh",
      "Itmad-ud-Daulah",
      "Akbar's Tomb",
    ],
    experiences: [
      "Visit the Taj Mahal",
      "Explore Mughal architecture",
      "Discover historical monuments",
      "Enjoy traditional Mughlai food",
    ],
  },

  14: {
    description:
      "Discover Coorg, the Scotland of India, famous for its coffee plantations, green forests, beautiful waterfalls, and peaceful mountain landscapes.",
    bestTime: "October – March",
    highlights: [
      "Abbey Falls",
      "Raja's Seat",
      "Dubare Elephant Camp",
      "Talakaveri",
      "Mandalpatti",
      "Namdroling Monastery",
    ],
    experiences: [
      "Explore coffee plantations",
      "Enjoy beautiful waterfalls",
      "Experience forest adventures",
      "Discover local Kodava culture",
    ],
  },

  15: {
    description:
      "Enjoy Shimla, a charming Himalayan hill station known for its colonial buildings, scenic mountain views, beautiful forests, and peaceful atmosphere.",
    bestTime: "March – June and December – February",
    highlights: [
      "Mall Road",
      "The Ridge",
      "Jakhoo Temple",
      "Kufri",
      "Christ Church",
      "Green Valley",
    ],
    experiences: [
      "Explore colonial architecture",
      "Enjoy mountain viewpoints",
      "Visit nearby snow destinations",
      "Experience local Himachali food",
    ],
  },

  16: {
    description:
      "Explore Pondicherry, a charming coastal destination known for its French colonial architecture, colourful streets, peaceful beaches, and relaxed atmosphere.",
    bestTime: "October – March",
    highlights: [
      "White Town",
      "Promenade Beach",
      "Paradise Beach",
      "Auroville",
      "Sri Aurobindo Ashram",
      "Serenity Beach",
    ],
    experiences: [
      "Explore French colonial streets",
      "Relax at beautiful beaches",
      "Enjoy French and South Indian cuisine",
      "Discover art cafes and local markets",
    ],
  },

  17: {
    description:
      "Experience the golden desert city of Jaisalmer, famous for its golden sandstone fort, traditional havelis, camel safaris, and magical desert sunsets.",
    bestTime: "October – March",
    highlights: [
      "Jaisalmer Fort",
      "Sam Sand Dunes",
      "Patwon Ki Haveli",
      "Gadisar Lake",
      "Bada Bagh",
      "Kuldhara Village",
    ],
    experiences: [
      "Enjoy a camel safari",
      "Experience desert camping",
      "Explore golden sandstone architecture",
      "Enjoy traditional Rajasthani folk performances",
    ],
  },

  18: {
    description:
      "Discover Wayanad, a beautiful destination in Kerala filled with green forests, waterfalls, wildlife, caves, lakes, and peaceful mountain landscapes.",
    bestTime: "October – May",
    highlights: [
      "Edakkal Caves",
      "Banasura Sagar Dam",
      "Pookode Lake",
      "Soochipara Falls",
      "Chembra Peak",
      "Muthanga Wildlife Sanctuary",
    ],
    experiences: [
      "Explore natural caves",
      "Enjoy trekking and hiking",
      "Discover beautiful waterfalls",
      "Experience wildlife and forest trails",
    ],
  },
};

export const destinationItineraries = {
  1: [
    {
      title: "Arrival & Pink City Exploration",
      places: ["Hawa Mahal", "City Palace", "Jantar Mantar", "Johari Bazaar"],
    },
    {
      title: "Royal Forts & Architecture",
      places: ["Amber Fort", "Jaigarh Fort", "Nahargarh Fort", "Jal Mahal"],
    },
    {
      title: "Markets & Local Culture",
      places: ["Albert Hall Museum", "Bapu Bazaar", "Local Rajasthani Restaurant"],
    },
  ],

  2: [
    {
      title: "Arrival in Leh",
      places: ["Leh Market", "Shanti Stupa", "Leh Palace"],
    },
    {
      title: "Monasteries & Local Culture",
      places: ["Thiksey Monastery", "Shey Palace", "Hemis Monastery"],
    },
    {
      title: "Nubra Valley Adventure",
      places: ["Khardung La", "Diskit Monastery", "Hunder Sand Dunes"],
    },
    {
      title: "Pangong Lake",
      places: ["Pangong Lake", "Spangmik Village", "Return to Leh"],
    },
  ],

  3: [
    {
      title: "Arrival & North Goa",
      places: ["Baga Beach", "Calangute Beach", "Anjuna Beach"],
    },
    {
      title: "Beaches & Water Activities",
      places: ["Candolim Beach", "Fort Aguada", "Sinquerim Beach"],
    },
    {
      title: "Heritage & Old Goa",
      places: ["Basilica of Bom Jesus", "Se Cathedral", "Fontainhas"],
    },
    {
      title: "Shopping & Departure",
      places: ["Anjuna Flea Market", "Local Goan Restaurant", "Departure"],
    },
  ],

  4: [
    {
      title: "Arrival in Alleppey",
      places: ["Alleppey Beach", "Alappuzha Lighthouse", "Local Market"],
    },
    {
      title: "Backwater Houseboat Experience",
      places: ["Alleppey Backwaters", "Vembanad Lake", "Houseboat Stay"],
    },
    {
      title: "Village & Nature Exploration",
      places: ["Pathiramanal Island", "Marari Beach", "Departure"],
    },
  ],

  5: [
    {
      title: "Arrival & Lake Pichola",
      places: ["Lake Pichola", "City Palace", "Gangaur Ghat"],
    },
    {
      title: "Royal Heritage Exploration",
      places: ["Jag Mandir", "Bagore Ki Haveli", "Fateh Sagar Lake"],
    },
    {
      title: "Gardens & Departure",
      places: ["Saheliyon Ki Bari", "Sajjangarh Palace", "Departure"],
    },
  ],

  6: [
    {
      title: "Arrival & Old Manali",
      places: ["Mall Road", "Hadimba Temple", "Old Manali"],
    },
    {
      title: "Solang Valley Adventure",
      places: ["Solang Valley", "Atal Tunnel", "Sissu"],
    },
    {
      title: "Local Sightseeing",
      places: ["Vashisht Temple", "Manu Temple", "Van Vihar"],
    },
    {
      title: "Departure",
      places: ["Local Shopping", "Breakfast", "Departure"],
    },
  ],

  7: [
    {
      title: "Arrival & Tea Gardens",
      places: ["Tea Museum", "Mattupetty Dam", "Echo Point"],
    },
    {
      title: "Wildlife & Nature",
      places: ["Eravikulam National Park", "Lakkom Waterfalls"],
    },
    {
      title: "Lakes & Mountain Views",
      places: ["Kundala Lake", "Top Station Road", "Photo Point"],
    },
    {
      title: "Top Station & Departure",
      places: ["Top Station", "Local Tea Shopping", "Departure"],
    },
  ],

  8: [
    {
      title: "Arrival & Riverside Exploration",
      places: ["Ram Jhula", "Lakshman Jhula", "Triveni Ghat"],
    },
    {
      title: "Adventure Day",
      places: ["River Rafting", "Neer Garh Waterfall", "Beatles Ashram"],
    },
    {
      title: "Spiritual Exploration",
      places: ["Parmarth Niketan", "Ganga Aarti", "Local Market"],
    },
  ],

  9: [
    {
      title: "Arrival & Evening Aarti",
      places: ["Dashashwamedh Ghat", "Kashi Vishwanath Temple", "Ganga Aarti"],
    },
    {
      title: "Sunrise & Heritage",
      places: ["Sunrise Boat Ride", "Assi Ghat", "Sarnath"],
    },
    {
      title: "Culture & Departure",
      places: ["Manikarnika Ghat", "Banarasi Silk Market", "Departure"],
    },
  ],

  10: [
    {
      title: "Arrival in Port Blair",
      places: ["Cellular Jail", "Corbyn's Cove Beach", "Light and Sound Show"],
    },
    {
      title: "Havelock Island",
      places: ["Radhanagar Beach", "Havelock Island", "Beach Sunset"],
    },
    {
      title: "Water Adventures",
      places: ["Elephant Beach", "Snorkelling", "Scuba Diving"],
    },
    {
      title: "Return & Departure",
      places: ["Neil Island", "Local Shopping", "Departure"],
    },
  ],

  11: [
    {
      title: "Arrival & Darjeeling Town",
      places: ["Mall Road", "Chowrasta", "Peace Pagoda"],
    },
    {
      title: "Tiger Hill & Heritage",
      places: ["Tiger Hill", "Batasia Loop", "Ghoom Monastery"],
    },
    {
      title: "Tea Gardens & Departure",
      places: ["Tea Gardens", "Darjeeling Himalayan Railway", "Departure"],
    },
  ],

  12: [
    {
      title: "Arrival & Ooty Lake",
      places: ["Ooty Lake", "Rose Garden", "Local Market"],
    },
    {
      title: "Gardens & Mountain Views",
      places: ["Botanical Garden", "Doddabetta Peak", "Pykara Falls"],
    },
    {
      title: "Toy Train & Departure",
      places: ["Nilgiri Mountain Railway", "Local Shopping", "Departure"],
    },
  ],

  13: [
    {
      title: "Arrival & Taj Mahal",
      places: ["Taj Mahal", "Mehtab Bagh", "Local Market"],
    },
    {
      title: "Mughal Heritage",
      places: ["Agra Fort", "Itmad-ud-Daulah", "Akbar's Tomb"],
    },
    {
      title: "Fatehpur Sikri & Departure",
      places: ["Fatehpur Sikri", "Local Food Experience", "Departure"],
    },
  ],

  14: [
    {
      title: "Arrival & Coffee Estates",
      places: ["Coffee Plantation", "Raja's Seat", "Madikeri Fort"],
    },
    {
      title: "Waterfalls & Nature",
      places: ["Abbey Falls", "Mandalpatti", "Omkareshwara Temple"],
    },
    {
      title: "Wildlife & Departure",
      places: ["Dubare Elephant Camp", "Namdroling Monastery", "Departure"],
    },
  ],

  15: [
    {
      title: "Arrival & Mall Road",
      places: ["Mall Road", "The Ridge", "Christ Church"],
    },
    {
      title: "Colonial Heritage",
      places: ["Jakhoo Temple", "Viceregal Lodge", "Glen Forest"],
    },
    {
      title: "Kufri & Departure",
      places: ["Kufri", "Green Valley", "Departure"],
    },
  ],

  16: [
    {
      title: "Arrival & French Quarter",
      places: ["White Town", "French Quarter", "Sri Aurobindo Ashram"],
    },
    {
      title: "Beaches & Auroville",
      places: ["Promenade Beach", "Auroville", "Serenity Beach"],
    },
    {
      title: "Culture & Departure",
      places: ["Paradise Beach", "Local Cafes", "Departure"],
    },
  ],

  17: [
    {
      title: "Arrival & Golden Fort",
      places: ["Jaisalmer Fort", "Patwon Ki Haveli", "Gadisar Lake"],
    },
    {
      title: "Desert Adventure",
      places: ["Sam Sand Dunes", "Camel Safari", "Desert Camping"],
    },
    {
      title: "Desert Culture & Departure",
      places: ["Bada Bagh", "Kuldhara Village", "Departure"],
    },
  ],

  18: [
    {
      title: "Arrival & Waterfalls",
      places: ["Soochipara Falls", "Pookode Lake", "Lakkidi View Point"],
    },
    {
      title: "Caves & Heritage",
      places: ["Edakkal Caves", "Wayanad Heritage Museum"],
    },
    {
      title: "Dam & Nature Exploration",
      places: ["Banasura Sagar Dam", "Karlad Lake", "Meenmutty Falls"],
    },
    {
      title: "Local Exploration & Departure",
      places: ["Chembra Peak", "Local Market", "Departure"],
    },
  ],
};

function SectionTitle({ icon: Icon, title, subtitle }) {
  return (
    <div className="mb-6">
      <div className="flex items-center gap-3 mb-2">
        <div className="w-10 h-10 rounded-xl bg-sky-50 flex items-center justify-center">
          <Icon size={20} className="text-[#38BDF8]" />
        </div>

        <h2 className="text-2xl font-bold text-gray-900">{title}</h2>
      </div>

      {subtitle && (
        <p className="text-gray-500 text-sm ml-[52px]">{subtitle}</p>
      )}
    </div>
  );
}

function StatItem({ icon: Icon, label, value }) {
  return (
    <div className="flex items-center gap-3 bg-white rounded-2xl p-4 border border-gray-100 shadow-sm">
      <div className="w-11 h-11 rounded-xl bg-sky-50 flex items-center justify-center shrink-0">
        <Icon size={21} className="text-[#38BDF8]" />
      </div>

      <div>
        <p className="text-xs text-gray-500">{label}</p>
        <p className="font-semibold text-gray-900 text-sm">{value}</p>
      </div>
    </div>
  );
}

function ItinerarySection({ itinerary }) {
  const [openDay, setOpenDay] = useState(0);

  if (!itinerary || itinerary.length === 0) return null;

  return (
    <section className="mt-14">
      <SectionTitle
        icon={Route}
        title="Trip Itinerary"
        subtitle="Explore the recommended day-by-day travel plan."
      />

      <div className="space-y-4">
        {itinerary.map((day, index) => {
          const isOpen = openDay === index;

          return (
            <div
              key={index}
              className="bg-white border border-gray-200 rounded-2xl overflow-hidden shadow-sm"
            >
              <button
                type="button"
                onClick={() => setOpenDay(isOpen ? -1 : index)}
                className="w-full flex items-center justify-between gap-4 p-5 text-left hover:bg-sky-50/50 transition"
              >
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-xl bg-sky-100 text-[#0284C7] flex items-center justify-center font-bold shrink-0">
                    {String(index + 1).padStart(2, "0")}
                  </div>

                  <div>
                    <p className="text-xs text-[#0284C7] font-semibold uppercase tracking-wider">
                      Day {index + 1}
                    </p>

                    <h3 className="font-bold text-gray-900">{day.title}</h3>

                    <p className="text-xs text-gray-500 mt-1">
                      {day.places.length} places to explore
                    </p>
                  </div>
                </div>

                {isOpen ? (
                  <ChevronUp className="text-[#38BDF8] shrink-0" />
                ) : (
                  <ChevronDown className="text-gray-400 shrink-0" />
                )}
              </button>

              {isOpen && (
                <div className="px-5 pb-5">
                  <div className="ml-6 border-l-2 border-dashed border-sky-200 pl-7 space-y-4">
                    {day.places.map((place, placeIndex) => (
                      <div
                        key={placeIndex}
                        className="relative flex items-center gap-3"
                      >
                        <span className="absolute -left-[34px] w-3 h-3 rounded-full bg-[#38BDF8] border-2 border-white shadow" />

                        <MapPin size={17} className="text-[#38BDF8] shrink-0" />

                        <span className="text-sm text-gray-700 font-medium">
                          {place}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </section>
  );
}

function DestinationDetails() {
  const { id } = useParams();
  const navigate = useNavigate();

  const destination = destinations.find(
    (item) => item.id === Number(id)
  );

  const details = destinationDetails[destination?.id];
  const itinerary = destinationItineraries[destination?.id] || [];

  const handlePlanJourney = () => {
    if (!destination) return;

    let currentUser = null;

    try {
      currentUser = JSON.parse(
        localStorage.getItem("waygoUser") || "null"
      );
    } catch {
      currentUser = null;
    }

    const tripState = {
      destination: destination.name,
      destinationId: destination.id,
      itinerary: itinerary.map((day, index) => ({
        day: index + 1,
        title: day.title,
        places: day.places.map((place) => ({
          name: place,
          time: "",
          notes: "",
        })),
      })),
    };

    if (currentUser) {
      navigate("/create-trip", {
        state: tripState,
      });
    } else {
      navigate("/login", {
        state: {
          from: "/create-trip",
          tripState,
        },
      });
    }
  };

  if (!destination || !details) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-gray-50 px-5">
        <MapPinned size={55} className="text-gray-300 mb-4" />

        <h2 className="text-2xl font-bold text-gray-900">
          Destination Not Found
        </h2>

        <p className="text-gray-500 mt-2 text-center">
          Sorry, we couldn't find this destination.
        </p>

        <button
          onClick={() => navigate("/trips")}
          className="mt-6 px-6 py-3 rounded-xl bg-[#38BDF8] text-white font-semibold hover:bg-sky-500 transition"
        >
          Back to Destinations
        </button>
      </div>
    );
  }

  const image =
    destination.id === 18
      ? wayanadImage
      : destination.image ||
        destination.img ||
        destination.imageUrl ||
        fallbackImage;

  return (
    <div className="min-h-screen bg-[#F8FAFC]">
      <div className="relative h-[430px] md:h-[540px] overflow-hidden">
        <img
          src={image}
          alt={destination.name}
          onError={(event) => {
            event.currentTarget.src = fallbackImage;
          }}
          className="absolute inset-0 w-full h-full object-cover"
        />

        <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/35 to-black/10" />

        <div className="relative z-10 max-w-7xl mx-auto h-full px-5 sm:px-8 flex flex-col justify-between py-8">
          <button
            onClick={() => navigate(-1)}
            className="w-fit flex items-center gap-2 px-4 py-2.5 rounded-full bg-white/15 border border-white/30 text-white backdrop-blur-md hover:bg-white/25 transition"
          >
            <ArrowLeft size={18} />
            <span className="text-sm font-medium">Back</span>
          </button>

          <div className="max-w-3xl pb-5">
            <div className="flex items-center gap-2 text-sky-300 mb-4">
              <MapPin size={18} />
              <span className="text-sm font-semibold tracking-wide">
                Explore India
              </span>
            </div>

            <h1 className="text-4xl md:text-6xl font-extrabold text-white mb-5">
              {destination.name}
            </h1>

            <p className="text-white/85 text-base md:text-lg max-w-2xl leading-relaxed">
              {details.description}
            </p>

            <button
              onClick={handlePlanJourney}
              className="mt-7 inline-flex items-center gap-3 px-7 py-3.5 rounded-full bg-[#38BDF8] text-white font-bold hover:bg-sky-500 transition shadow-lg shadow-sky-500/20"
            >
              Plan Your Journey
              <ArrowRight size={19} />
            </button>
          </div>
        </div>
      </div>

      <main className="max-w-7xl mx-auto px-5 sm:px-8 py-12">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          <StatItem
            icon={CalendarDays}
            label="Best Time to Visit"
            value={details.bestTime}
          />

          <StatItem
            icon={Clock}
            label="Suggested Duration"
            value={`${itinerary.length} Days`}
          />

          <StatItem
            icon={Compass}
            label="Destination"
            value={destination.name}
          />
        </div>

        <section className="mt-14">
          <SectionTitle
            icon={Sparkles}
            title="About This Destination"
            subtitle="Discover what makes this destination special."
          />

          <div className="bg-white rounded-3xl border border-gray-100 shadow-sm p-6 md:p-8">
            <p className="text-gray-600 leading-8 text-base">
              {details.description}
            </p>
          </div>
        </section>

        <section className="mt-14">
          <SectionTitle
            icon={MapPinned}
            title="Top Attractions"
            subtitle="Must-visit places during your trip."
          />

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {details.highlights.map((highlight, index) => (
              <div
                key={index}
                className="flex items-center gap-3 bg-white rounded-2xl p-5 border border-gray-100 shadow-sm hover:border-sky-200 hover:shadow-md transition"
              >
                <div className="w-9 h-9 rounded-xl bg-sky-50 flex items-center justify-center shrink-0">
                  <MapPin size={18} className="text-[#38BDF8]" />
                </div>

                <span className="font-semibold text-gray-800 text-sm">
                  {highlight}
                </span>
              </div>
            ))}
          </div>
        </section>

        <ItinerarySection itinerary={itinerary} />

        <section className="mt-14">
          <SectionTitle
            icon={Camera}
            title="Experiences"
            subtitle="Make unforgettable memories on your journey."
          />

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {details.experiences.map((experience, index) => (
              <div
                key={index}
                className="flex items-start gap-4 bg-white rounded-2xl p-5 border border-gray-100 shadow-sm"
              >
                <div className="w-10 h-10 rounded-xl bg-sky-50 flex items-center justify-center shrink-0">
                  <CheckCircle2 size={20} className="text-[#38BDF8]" />
                </div>

                <p className="text-gray-700 font-medium leading-6 pt-2">
                  {experience}
                </p>
              </div>
            ))}
          </div>
        </section>

        <section className="mt-14">
          <SectionTitle
            icon={Sun}
            title="Travel Essentials"
            subtitle="A few things to consider before your journey."
          />

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="bg-white rounded-2xl p-6 border border-gray-100 shadow-sm">
              <CalendarDays size={24} className="text-[#38BDF8] mb-4" />
              <h3 className="font-bold text-gray-900 mb-2">Best Season</h3>
              <p className="text-sm text-gray-500">{details.bestTime}</p>
            </div>

            <div className="bg-white rounded-2xl p-6 border border-gray-100 shadow-sm">
              <Mountain size={24} className="text-[#38BDF8] mb-4" />
              <h3 className="font-bold text-gray-900 mb-2">Explore More</h3>
              <p className="text-sm text-gray-500">
                Discover local attractions, culture, food, and experiences.
              </p>
            </div>

            <div className="bg-white rounded-2xl p-6 border border-gray-100 shadow-sm">
              <Wallet size={24} className="text-[#38BDF8] mb-4" />
              <h3 className="font-bold text-gray-900 mb-2">Plan Your Budget</h3>
              <p className="text-sm text-gray-500">
                Create your trip and manage your total travel budget with WAYGO.
              </p>
            </div>
          </div>
        </section>

        <section className="mt-16 relative overflow-hidden rounded-3xl bg-[#030712] p-8 md:p-12">
          <div className="absolute -top-20 -right-20 w-64 h-64 bg-[#38BDF8]/20 blur-3xl rounded-full" />

          <div className="relative z-10 flex flex-col md:flex-row items-center justify-between gap-8">
            <div>
              <p className="text-[#38BDF8] font-semibold text-sm mb-3">
                YOUR NEXT ADVENTURE STARTS HERE
              </p>

              <h2 className="text-3xl md:text-4xl font-extrabold text-white mb-4">
                Ready to explore {destination.name}?
              </h2>

              <p className="text-gray-400 max-w-xl leading-7">
                Create your own trip, follow the suggested itinerary, invite
                friends, and manage your travel budget in one place.
              </p>
            </div>

            <button
              onClick={handlePlanJourney}
              className="shrink-0 flex items-center gap-3 px-7 py-4 rounded-full bg-[#38BDF8] text-white font-bold hover:bg-sky-500 transition"
            >
              Plan Your Journey
              <ArrowRight size={19} />
            </button>
          </div>
        </section>
      </main>
    </div>
  );
}

export default DestinationDetails;