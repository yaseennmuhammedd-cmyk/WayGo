import { Link } from "react-router-dom";
import { ArrowRight, Plane, Sparkles, Users } from "lucide-react";

export default function CTA() {
  return (
    <section className="bg-white py-20">
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        <div className="relative overflow-hidden rounded-[2rem] bg-teal-600 px-8 py-16 sm:px-14 lg:px-20">

          {/* Background Decorations */}
          <div className="absolute -top-24 -right-16 w-80 h-80 rounded-full bg-teal-400/40 blur-3xl" />
          <div className="absolute -bottom-24 -left-16 w-80 h-80 rounded-full bg-cyan-300/30 blur-3xl" />

          <div className="relative z-10 grid lg:grid-cols-2 gap-10 items-center">

            {/* Content */}
            <div>
              <div className="inline-flex items-center gap-2 rounded-full bg-white/15 text-white px-4 py-2 text-sm font-medium">
                <Sparkles size={16} />
                Your adventure starts here
              </div>

              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white leading-tight mt-6">
                Good trips are better when shared.
              </h2>

              <p className="text-teal-50 text-lg leading-8 mt-5 max-w-lg">
                Bring your friends together, plan your next adventure,
                and let WayGO take care of the details.
              </p>

              <div className="flex flex-wrap gap-4 mt-8">
                <Link
                  to="/register"
                  className="inline-flex items-center gap-2 bg-white text-teal-700 px-7 py-4 rounded-full font-bold hover:bg-teal-50 transition"
                >
                  Create Your Trip
                  <ArrowRight size={19} />
                </Link>

                <Link
                  to="/about"
                  className="px-7 py-4 rounded-full border border-white/40 text-white font-semibold hover:bg-white/10 transition"
                >
                  Learn More
                </Link>
              </div>
            </div>

            {/* Right Illustration */}
            <div className="relative hidden lg:flex justify-center items-center">
              <div className="w-72 h-72 rounded-full border border-white/30 flex items-center justify-center">
                <div className="w-56 h-56 rounded-full border border-white/30 flex items-center justify-center">
                  <div className="w-40 h-40 rounded-full bg-white/15 backdrop-blur-md flex flex-col items-center justify-center">
                    <Plane size={55} className="text-white" />
                    <span className="text-white font-bold text-xl mt-3">
                      WayGO
                    </span>
                  </div>
                </div>
              </div>

              <div className="absolute top-5 right-5 bg-white rounded-2xl p-4 shadow-xl">
                <Users size={28} className="text-teal-600" />
                <p className="text-gray-900 font-bold mt-2">Travel together</p>
              </div>

              <div className="absolute bottom-5 left-0 bg-white rounded-2xl px-5 py-3 shadow-xl">
                <p className="text-gray-500 text-xs">Your next adventure</p>
                <p className="text-gray-900 font-bold">Starts with WayGO</p>
              </div>
            </div>

          </div>
        </div>
      </div>
    </section>
  );
}