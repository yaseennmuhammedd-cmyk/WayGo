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
  Heart,
  Star,
  Navigation,
} from "lucide-react";

import { destinations, fallbackImage } from "../components/Destinations";

const destinationDetails = {
  1: {
    description: "Discover Jaipur, the Pink City of India, where royal palaces, magnificent forts, colourful markets and rich Rajasthani traditions create an unforgettable travel experience. Explore its historic architecture, enjoy authentic local food and experience the charm of Rajasthan.",
    bestTime: "October – March",
    highlights: ["Amber Fort", "Hawa Mahal", "City Palace", "Traditional Markets", "Rajasthani Cuisine"],
    experiences: ["Heritage Tours", "Shopping", "Photography", "Local Food"],
  },
  2: {
    description: "Experience the breathtaking beauty of Leh Ladakh, a destination surrounded by dramatic Himalayan mountains, peaceful monasteries and crystal-clear lakes. From scenic mountain roads to traditional Ladakhi culture, every moment offers a unique adventure.",
    bestTime: "May – September",
    highlights: ["Pangong Lake", "Nubra Valley", "Buddhist Monasteries", "Mountain Roads", "Ladakhi Culture"],
    experiences: ["Road Trips", "Trekking", "Photography", "Adventure"],
  },
  3: {
    description: "Enjoy the relaxed coastal atmosphere of Goa, famous for its beautiful beaches, Portuguese architecture, lively markets and delicious seafood. Whether you want peaceful beach days or exciting nightlife, Goa offers something for every traveller.",
    bestTime: "November – February",
    highlights: ["Baga Beach", "Calangute Beach", "Old Goa Churches", "Local Markets", "Beautiful Sunsets"],
    experiences: ["Beach Activities", "Water Sports", "Nightlife", "Local Food"],
  },
  4: {
    description: "Explore Alleppey, the beautiful backwater destination of Kerala. Enjoy peaceful houseboat journeys through palm-lined canals, traditional villages and scenic waterways. Experience Kerala's natural beauty, delicious cuisine and relaxing atmosphere.",
    bestTime: "September – March",
    highlights: ["Alleppey Backwaters", "Houseboat Cruises", "Alleppey Beach", "Traditional Villages", "Kerala Cuisine"],
    experiences: ["Houseboat Stay", "Backwater Cruises", "Nature Exploration", "Photography"],
  },
  5: {
    description: "Discover Udaipur, the City of Lakes, known for its magnificent palaces, beautiful lakes and romantic atmosphere. Explore royal architecture, enjoy boat rides on Lake Pichola and experience the cultural beauty of Rajasthan.",
    bestTime: "September – March",
    highlights: ["Lake Pichola", "City Palace", "Jag Mandir", "Saheliyon Ki Bari", "Sunset Views"],
    experiences: ["Heritage Tours", "Boating", "Photography", "Shopping"],
  },
  6: {
    description: "Visit Manali, a beautiful Himalayan destination surrounded by snow-covered mountains, green valleys and flowing rivers. Enjoy adventure activities, explore charming mountain villages and experience the peaceful beauty of the Himalayas.",
    bestTime: "October – June",
    highlights: ["Solang Valley", "Old Manali", "Hadimba Temple", "Snow Activities", "Scenic Mountain Roads"],
    experiences: ["Adventure Sports", "Snow Activities", "Trekking", "Nature Exploration"],
  },
  7: {
    description: "Escape to Munnar, a peaceful hill station famous for its endless tea plantations, misty mountains and refreshing climate. Discover scenic viewpoints, explore wildlife and enjoy the natural beauty of Kerala's Western Ghats.",
    bestTime: "September – March",
    highlights: ["Tea Plantations", "Eravikulam National Park", "Top Station", "Mattupetty Dam", "Misty Mountains"],
    experiences: ["Nature Walks", "Trekking", "Photography", "Tea Garden Visits"],
  },
  8: {
    description: "Experience Rishikesh, a destination where adventure meets spirituality. Located along the sacred River Ganges and surrounded by the Himalayas, it offers thrilling outdoor activities, peaceful yoga retreats and beautiful riverside views.",
    bestTime: "September – November and February – May",
    highlights: ["Laxman Jhula", "Ganga Aarti", "River Rafting", "Riverside Cafes", "Yoga Retreats"],
    experiences: ["River Rafting", "Yoga", "Spiritual Exploration", "Adventure Activities"],
  },
  9: {
    description: "Discover Varanasi, one of India's oldest living cities, known for its sacred ghats, ancient temples and spiritual traditions. Experience the beautiful Ganga Aarti, peaceful sunrise boat rides and the unique cultural atmosphere of this historic destination.",
    bestTime: "October – March",
    highlights: ["Ganga Aarti", "Sunrise Boat Ride", "Kashi Vishwanath Temple", "Historic Ghats", "Local Markets"],
    experiences: ["Heritage Tours", "Cultural Exploration", "Spiritual Experiences", "Photography"],
  },
  10: {
    description: "Explore the Andaman Islands, a tropical paradise with crystal-clear waters, white sandy beaches and vibrant marine life. Enjoy island hopping, underwater adventures and relaxing beach experiences surrounded by stunning natural scenery.",
    bestTime: "October – May",
    highlights: ["Radhanagar Beach", "Havelock Island", "Snorkelling Spots", "Cellular Jail", "Beautiful Sunsets"],
    experiences: ["Island Hopping", "Scuba Diving", "Beach Activities", "Snorkelling"],
  },
  11: {
    description: "Experience Darjeeling, a charming hill station famous for its tea gardens, mountain views and historic toy train. Enjoy the refreshing mountain air, explore peaceful monasteries and admire the beauty of the Eastern Himalayas.",
    bestTime: "March – May and October – December",
    highlights: ["Tiger Hill", "Tea Gardens", "Darjeeling Himalayan Railway", "Batasia Loop", "Buddhist Monasteries"],
    experiences: ["Tea Garden Visits", "Mountain Views", "Heritage Tours", "Photography"],
  },
  12: {
    description: "Visit Ooty, the Queen of Hill Stations, surrounded by green hills, beautiful gardens and peaceful lakes. Enjoy scenic railway journeys, explore tea estates and relax in the refreshing atmosphere of the Nilgiri Mountains.",
    bestTime: "October – June",
    highlights: ["Government Botanical Gardens", "Ooty Lake", "Nilgiri Mountain Railway", "Tea Estates", "Doddabetta Peak"],
    experiences: ["Nature Exploration", "Boating", "Tea Plantation Visits", "Sightseeing"],
  },
  13: {
    description: "Explore Agra, home to some of India's most remarkable Mughal architecture. Discover the beauty of the Taj Mahal, explore historic forts and experience the city's rich history, traditional handicrafts and delicious Mughlai cuisine.",
    bestTime: "October – March",
    highlights: ["Taj Mahal", "Agra Fort", "Fatehpur Sikri", "Traditional Handicrafts", "Mughlai Cuisine"],
    experiences: ["Heritage Tours", "Architecture", "Historical Exploration", "Photography"],
  },
  14: {
    description: "Discover Coorg, a peaceful hill destination famous for its coffee plantations, green forests and beautiful waterfalls. Enjoy scenic nature walks, explore local coffee estates and experience the calm atmosphere of Karnataka's Western Ghats.",
    bestTime: "October – March",
    highlights: ["Abbey Falls", "Coffee Plantations", "Raja's Seat", "Dubare Elephant Camp", "Green Forests"],
    experiences: ["Nature Exploration", "Coffee Plantation Visits", "Waterfall Visits", "Trekking"],
  },
  15: {
    description: "Experience Shimla, a beautiful Himalayan hill station known for its colonial architecture, mountain scenery and charming streets. Explore the famous Mall Road, enjoy panoramic views and discover the peaceful beauty of the surrounding hills.",
    bestTime: "March – June and October – February",
    highlights: ["Mall Road", "The Ridge", "Jakhoo Temple", "Kalka–Shimla Railway", "Kufri"],
    experiences: ["Sightseeing", "Mountain Views", "Shopping", "Adventure Activities"],
  },
  16: {
    description: "Explore Pondicherry, a charming coastal destination known for its French-inspired architecture, colourful streets, peaceful beaches and relaxed cafe culture. Discover its unique blend of Indian and French influences while enjoying the beautiful coastline.",
    bestTime: "October – March",
    highlights: ["French Quarter", "Promenade Beach", "Auroville", "Coastal Cafes", "Colourful Streets"],
    experiences: ["Beach Walks", "Cultural Exploration", "Local Food", "Photography"],
  },
  17: {
    description: "Discover Jaisalmer, the Golden City of Rajasthan, famous for its golden sandstone architecture, magnificent desert forts and unforgettable Thar Desert experiences. Enjoy camel safaris, traditional music and the beauty of desert sunsets.",
    bestTime: "November – February",
    highlights: ["Jaisalmer Fort", "Desert Safari", "Sam Sand Dunes", "Patwon Ki Haveli", "Traditional Rajasthani Culture"],
    experiences: ["Desert Safari", "Heritage Tours", "Cultural Experiences", "Photography"],
  },
  18: {
    description: "Escape to Wayanad, a beautiful destination filled with green forests, waterfalls, mountains and rich wildlife. Explore ancient caves, enjoy scenic viewpoints and discover the peaceful natural beauty of Kerala.",
    bestTime: "October – May",
    highlights: ["Edakkal Caves", "Banasura Sagar Dam", "Soochipara Waterfalls", "Scenic Viewpoints", "Forest Trails"],
    experiences: ["Nature Exploration", "Trekking", "Waterfall Visits", "Wildlife Exploration"],
  },
};

function SectionTitle({ label, title, description }) {
  return (
    <div className="mb-8">
      <p className="mb-3 text-xs font-bold uppercase tracking-[0.22em] text-sky-600">
        {label}
      </p>
      <h2 className="text-3xl font-black tracking-tight text-[#030712] sm:text-4xl">
        {title}
      </h2>
      {description && (
        <p className="mt-3 max-w-xl text-sm leading-7 text-slate-500">
          {description}
        </p>
      )}
    </div>
  );
}

function StatItem({ icon: Icon, label, value }) {
  return (
    <div className="flex items-center gap-3">
      <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-sky-500/10 text-sky-500">
        <Icon size={20} />
      </div>
      <div className="min-w-0">
        <p className="text-xs text-slate-400">{label}</p>
        <p className="mt-1 text-sm font-bold text-slate-900">{value}</p>
      </div>
    </div>
  );
}

function DestinationDetails() {
  const { id } = useParams();
  const navigate = useNavigate();

  const destination = destinations.find(
    (item) => item.id === Number(id)
  );

  const details = destinationDetails[destination?.id];

  if (!destination || !details) {
    return (
      <div className="flex min-h-[70vh] flex-col items-center justify-center bg-slate-50 px-5 text-center">
        <Compass size={45} className="mb-5 text-sky-500" />
        <h1 className="text-3xl font-black text-slate-900">
          Destination Not Found
        </h1>
        <p className="mt-3 max-w-md text-slate-500">
          We couldn't find this destination. Explore our available destinations.
        </p>
        <button
          onClick={() => navigate("/trips")}
          className="mt-7 flex items-center gap-2 rounded-full bg-sky-500 px-6 py-3 font-bold text-white transition hover:bg-sky-600"
        >
          <ArrowLeft size={18} />
          Back to Destinations
        </button>
      </div>
    );
  }

  return (
    <main className="min-h-screen overflow-hidden bg-[#F4F7FB] text-slate-900">
      {/* HERO */}
      <section className="relative mx-auto max-w-7xl px-5 pb-14 pt-8 sm:px-8 lg:px-12 lg:pb-20 lg:pt-12">
        <button
          onClick={() => navigate(-1)}
          className="mb-8 inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white px-5 py-2.5 text-sm font-semibold text-slate-600 shadow-sm transition hover:border-sky-300 hover:text-sky-600"
        >
          <ArrowLeft size={17} />
          Back to destinations
        </button>

        <div className="grid items-center gap-8 lg:grid-cols-[0.9fr_1.1fr] lg:gap-12">
          <div className="order-2 lg:order-1">
            <div className="mb-5 flex items-center gap-2">
              <span className="rounded-full bg-sky-100 px-4 py-2 text-xs font-bold uppercase tracking-wider text-sky-700">
                {destination.category}
              </span>
              <span className="flex items-center gap-1 text-xs font-semibold text-slate-400">
                <MapPin size={14} />
                {destination.state}
              </span>
            </div>

            <h1 className="max-w-xl text-5xl font-black leading-[1.05] tracking-tight text-[#030712] sm:text-6xl lg:text-7xl">
              {destination.name}
              <span className="text-sky-500">.</span>
            </h1>

            <p className="mt-7 max-w-xl text-base leading-8 text-slate-500">
              {details.description}
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <button
                onClick={() => navigate("/login")}
                className="flex items-center gap-3 rounded-full bg-[#030712] px-7 py-4 text-sm font-bold text-white transition hover:-translate-y-1 hover:bg-sky-500"
              >
                Plan Your Journey
                <ArrowRight size={18} />
              </button>

              <div className="flex items-center gap-2 text-sm font-semibold text-slate-500">
                <CheckCircle2 size={18} className="text-sky-500" />
                Explore with WAYGO
              </div>
            </div>
          </div>

          <div className="relative order-1 lg:order-2">
            <div className="absolute -right-4 -top-4 h-28 w-28 rounded-full border-[16px] border-sky-100" />
            <div className="relative h-[320px] overflow-hidden rounded-[2rem] shadow-2xl shadow-slate-300/60 sm:h-[430px] lg:h-[520px]">
              <img
                src={destination.image || fallbackImage}
                alt={destination.name}
                onError={(e) => {
                  e.currentTarget.src = fallbackImage;
                }}
                className="h-full w-full object-cover"
              />

              <div className="absolute inset-0 bg-gradient-to-t from-[#030712]/65 via-transparent to-transparent" />

              <div className="absolute bottom-6 left-6 text-white">
                <p className="text-xs font-bold uppercase tracking-[0.2em] text-white/70">
                  Discover India
                </p>
                <p className="mt-2 text-2xl font-black sm:text-3xl">
                  Explore something beautiful.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* TRIP OVERVIEW */}
      <section className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        <div className="grid gap-4 rounded-3xl border border-slate-200/70 bg-white p-5 shadow-sm sm:grid-cols-3 sm:p-7">
          <StatItem
            icon={CalendarDays}
            label="Recommended duration"
            value={destination.duration}
          />
          <StatItem
            icon={Wallet}
            label="Estimated budget"
            value={destination.price}
          />
          <StatItem
            icon={Sun}
            label="Best time to visit"
            value={details.bestTime}
          />
        </div>
      </section>

      {/* ABOUT */}
      <section className="mx-auto max-w-7xl px-5 py-20 sm:px-8 lg:px-12">
        <div className="grid gap-10 lg:grid-cols-[0.7fr_1.3fr] lg:gap-20">
          <div>
            <SectionTitle
              label="The destination"
              title="A little more about this place"
            />
          </div>

          <div>
            <p className="text-base leading-8 text-slate-600">
              {details.description}
            </p>

            <div className="mt-8 grid grid-cols-2 gap-4 border-t border-slate-200 pt-7 sm:grid-cols-3">
              <div>
                <p className="text-xs text-slate-400">Destination</p>
                <p className="mt-2 font-bold text-slate-900">
                  {destination.name}
                </p>
              </div>
              <div>
                <p className="text-xs text-slate-400">Region</p>
                <p className="mt-2 font-bold text-slate-900">
                  {destination.state}
                </p>
              </div>
              <div>
                <p className="text-xs text-slate-400">Travel style</p>
                <p className="mt-2 font-bold text-slate-900">
                  {destination.category}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ATTRACTIONS */}
      <section className="bg-[#030712] py-20 text-white">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
          <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
            <div>
              <p className="mb-3 text-xs font-bold uppercase tracking-[0.22em] text-sky-400">
                Discover the highlights
              </p>
              <h2 className="text-3xl font-black sm:text-4xl">
                Places worth visiting
              </h2>
            </div>
            <p className="max-w-sm text-sm leading-7 text-slate-400">
              Make your journey memorable with these popular places in {destination.name}.
            </p>
          </div>

          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {details.highlights.map((highlight, index) => (
              <div
                key={highlight}
                className="group rounded-2xl border border-white/10 bg-white/[0.04] p-6 transition duration-300 hover:-translate-y-1 hover:border-sky-400/40 hover:bg-white/[0.08]"
              >
                <div className="flex items-center justify-between">
                  <span className="text-sm font-black tracking-widest text-sky-400">
                    0{index + 1}
                  </span>
                  <ArrowRight
                    size={18}
                    className="text-slate-600 transition group-hover:translate-x-1 group-hover:text-sky-400"
                  />
                </div>
                <h3 className="mt-8 text-lg font-bold text-white">
                  {highlight}
                </h3>
                <p className="mt-2 text-xs text-slate-500">
                  Discover {highlight} in {destination.name}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* EXPERIENCES */}
      <section className="mx-auto max-w-7xl px-5 py-20 sm:px-8 lg:px-12">
        <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:items-center">
          <div>
            <SectionTitle
              label="Travel your way"
              title="Experiences to remember"
              description="Choose your favourite activities and make your journey truly yours."
            />
          </div>

          <div className="grid gap-3 sm:grid-cols-2">
            {details.experiences.map((experience, index) => (
              <div
                key={experience}
                className="flex items-center gap-4 rounded-2xl border border-slate-200 bg-white p-5 transition hover:border-sky-300 hover:shadow-lg hover:shadow-sky-100/60"
              >
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-sky-50 text-sky-600">
                  {index === 0 ? (
                    <Mountain size={20} />
                  ) : index === 1 ? (
                    <Camera size={20} />
                  ) : index === 2 ? (
                    <Compass size={20} />
                  ) : (
                    <Sparkles size={20} />
                  )}
                </div>
                <span className="text-sm font-bold text-slate-800">
                  {experience}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* TRAVEL INFORMATION */}
      <section className="mx-auto max-w-7xl px-5 pb-20 sm:px-8 lg:px-12">
        <div className="rounded-3xl border border-slate-200 bg-white p-6 sm:p-9">
          <div className="mb-8">
            <p className="text-xs font-bold uppercase tracking-[0.22em] text-sky-600">
              Before you travel
            </p>
            <h2 className="mt-3 text-3xl font-black text-[#030712]">
              Travel essentials
            </h2>
          </div>

          <div className="grid gap-7 sm:grid-cols-2 lg:grid-cols-4">
            <StatItem
              icon={Sun}
              label="Best season"
              value={details.bestTime}
            />
            <StatItem
              icon={MapPin}
              label="Location"
              value={`${destination.name}, ${destination.state}`}
            />
            <StatItem
              icon={Clock}
              label="Duration"
              value={destination.duration}
            />
            <StatItem
              icon={Wallet}
              label="Budget"
              value={destination.price}
            />
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="mx-auto max-w-7xl px-5 pb-20 sm:px-8 lg:px-12">
        <div className="relative overflow-hidden rounded-[2rem] bg-[#030712] px-7 py-12 text-white sm:px-12 sm:py-16">
          <div className="absolute -right-20 -top-20 h-72 w-72 rounded-full bg-sky-500/20 blur-3xl" />
          <div className="absolute -bottom-24 left-1/4 h-64 w-64 rounded-full bg-blue-500/10 blur-3xl" />

          <div className="relative z-10 flex flex-col justify-between gap-8 lg:flex-row lg:items-center">
            <div className="max-w-2xl">
              <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-2xl bg-sky-500/15 text-sky-400">
                <Sparkles size={24} />
              </div>

              <p className="text-xs font-bold uppercase tracking-[0.2em] text-sky-400">
                Make it happen
              </p>

              <h2 className="mt-3 text-3xl font-black leading-tight sm:text-4xl">
                Let's make {destination.name} your next adventure.
              </h2>

              <p className="mt-4 text-sm leading-7 text-slate-400">
                Bring your friends together, plan your journey and create memories with WAYGO.
              </p>
            </div>

            <button
              onClick={() => navigate("/trips")}
              className="flex shrink-0 items-center justify-center gap-3 rounded-full bg-sky-500 px-8 py-4 text-sm font-bold text-white transition hover:-translate-y-1 hover:bg-sky-400"
            >
              Explore Destinations
              <ArrowRight size={18} />
            </button>
          </div>
        </div>
      </section>
    </main>
  );
}

export default DestinationDetails;