import { useState } from "react";
import { Send, CheckCircle2 } from "lucide-react";
import contactImage from "../assets/traveling-with-off-road-car.jpg";

export default function ContactForm() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  const [submitted, setSubmitted] = useState(false);
  const [nameError, setNameError] = useState("");

  const handleChange = (e) => {
    const { name, value } = e.target;

    if (name === "name") {
      if (!/^[a-zA-Z\s]*$/.test(value)) {
        setNameError("Name can contain only letters and spaces.");
        return;
      }

      setNameError("");
    }

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!/^[a-zA-Z\s]+$/.test(formData.name.trim())) {
      setNameError("Please enter a valid name using letters only.");
      return;
    }

    setSubmitted(true);

    setFormData({
      name: "",
      email: "",
      subject: "",
      message: "",
    });

    setTimeout(() => setSubmitted(false), 5000);
  };

  const inputClass =
    "w-full border-0 border-b border-slate-300 bg-transparent px-1 py-3 text-sm text-[#111827] outline-none transition placeholder:text-slate-400 focus:border-[#38BDF8] focus:ring-0";

  return (
    <section className="bg-slate-50 px-5 py-16 sm:px-8 lg:px-16">
      <div className="mx-auto grid max-w-7xl gap-7 lg:grid-cols-[0.85fr_1.25fr]">

        {/* Left Image Card */}
        <div className="relative flex min-h-[520px] flex-col justify-end overflow-hidden rounded-2xl bg-[#111827] shadow-xl">
          <img
            src={contactImage}
            alt="Planning a travel adventure"
            className="absolute inset-0 h-full w-full object-cover object-center"
          />

          <div className="absolute inset-0 bg-gradient-to-t from-[#030712] via-[#030712]/75 to-transparent" />

          <div className="relative z-10 p-7 sm:p-9">
            <p className="text-xs font-bold uppercase tracking-[0.25em] text-sky-400">
              We're Here for Your Crew
            </p>

            <h2 className="mt-4 text-3xl font-extrabold leading-tight text-white sm:text-4xl">
              We'd Love to Hear From You.
            </h2>

            <p className="mt-4 max-w-md text-sm leading-7 text-slate-300">
              Whether you're organizing a weekend road trip, splitting villa
              bills with friends, or exploring a partnership, our team is
              ready to help.
            </p>
          </div>
        </div>

        {/* Contact Form */}
        <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-9">
          <div className="mb-7 border-b border-slate-200 pb-5">
            <h2 className="text-2xl font-extrabold text-[#111827]">
              Send Us a Message
            </h2>

            <p className="mt-2 text-sm text-slate-500">
              Fill out the details below and our travel specialists will get
              back to you shortly.
            </p>
          </div>

          {submitted && (
            <div className="mb-6 flex items-center gap-3 rounded-xl border border-green-200 bg-green-50 p-4 text-sm font-medium text-green-700">
              <CheckCircle2 size={20} />
              Your message has been submitted successfully!
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-7">
            <div className="grid gap-7 sm:grid-cols-2">

              {/* Full Name */}
              <div>
                <label className="block text-xs font-bold text-[#111827]">
                  Full Name *
                </label>

                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="Ananya Verma"
                  className={`${inputClass} ${
                    nameError ? "border-red-400" : ""
                  }`}
                  required
                />

                {nameError && (
                  <p className="mt-2 text-xs text-red-500">
                    {nameError}
                  </p>
                )}
              </div>

              {/* Email */}
              <div>
                <label className="block text-xs font-bold text-[#111827]">
                  Email Address *
                </label>

                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="ananya@example.com"
                  className={inputClass}
                  required
                />
              </div>
            </div>

            {/* Subject */}
            <div>
              <label className="block text-xs font-bold text-[#111827]">
                Subject *
              </label>

              <input
                type="text"
                name="subject"
                value={formData.subject}
                onChange={handleChange}
                placeholder="Trip planning & expense splitting question"
                className={inputClass}
                required
              />
            </div>

            {/* Message */}
            <div>
              <label className="block text-xs font-bold text-[#111827]">
                Message *
              </label>

              <textarea
                name="message"
                value={formData.message}
                onChange={handleChange}
                placeholder="Tell us about your upcoming trip or question..."
                rows="4"
                className={`${inputClass} resize-none`}
                required
              />
            </div>

            {/* Submit Button */}
            <div className="flex justify-end">
              <button
                type="submit"
                className="inline-flex items-center gap-3 rounded-full bg-[#38BDF8] px-7 py-3 text-sm font-bold text-[#071827] shadow-lg shadow-sky-400/25 transition hover:-translate-y-1 hover:bg-sky-300"
              >
                <Send size={17} />
                Send Message
              </button>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}