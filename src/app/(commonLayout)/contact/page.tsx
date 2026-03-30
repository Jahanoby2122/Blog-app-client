"use client";

import React, { useState } from "react";

const ContactPage = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });
  const [submitted, setSubmitted] = useState(false);
  const [focused, setFocused] = useState<string | null>(null);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e: React.MouseEvent<HTMLButtonElement>) => {
    e.preventDefault();
    setSubmitted(true);
  };

  const contactInfo = [
    {
      icon: (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="w-5 h-5">
          <path strokeLinecap="round" strokeLinejoin="round" d="M21.75 6.75v10.5a2.25 2.25 0 01-2.25 2.25h-15a2.25 2.25 0 01-2.25-2.25V6.75m19.5 0A2.25 2.25 0 0019.5 4.5h-15a2.25 2.25 0 00-2.25 2.25m19.5 0v.243a2.25 2.25 0 01-1.07 1.916l-7.5 4.615a2.25 2.25 0 01-2.36 0L3.32 8.91a2.25 2.25 0 01-1.07-1.916V6.75" />
        </svg>
      ),
      label: "Email",
      value: "hello@yourblog.com",
    },
    {
      icon: (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="w-5 h-5">
          <path strokeLinecap="round" strokeLinejoin="round" d="M15 10.5a3 3 0 11-6 0 3 3 0 016 0z" />
          <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1115 0z" />
        </svg>
      ),
      label: "Location",
      value: "Dhaka, Bangladesh",
    },
    {
      icon: (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="w-5 h-5">
          <path strokeLinecap="round" strokeLinejoin="round" d="M12 6v6h4.5m4.5 0a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
      ),
      label: "Response Time",
      value: "Within 24 hours",
    },
  ];

  const subjects = [
    "General Inquiry",
    "Guest Post Collaboration",
    "Sponsorship & Partnerships",
    "Content Feedback",
    "Technical Issue",
    "Other",
  ];

  return (
    <div
      className="min-h-screen bg-[#0c0c10] text-white"
      style={{ fontFamily: "'Georgia', 'Times New Roman', serif" }}
    >
      {/* Subtle grid texture */}
      <div
        className="fixed inset-0 pointer-events-none opacity-[0.03]"
        style={{
          backgroundImage:
            "linear-gradient(#fff 1px, transparent 1px), linear-gradient(90deg, #fff 1px, transparent 1px)",
          backgroundSize: "60px 60px",
        }}
      />

      {/* Ambient glow */}
      <div className="fixed top-0 left-1/2 -translate-x-1/2 w-[600px] h-[300px] bg-amber-500/5 rounded-full blur-3xl pointer-events-none" />

      {/* Nav hint */}
      <header className="relative z-10 border-b border-white/5 px-6 md:px-12 py-5 flex items-center justify-between">
        <a
          href="/"
          className="text-xs tracking-[0.3em] uppercase text-white/30 hover:text-amber-400/70 transition-colors duration-300"
        >
          ← Back to Blog
        </a>
        <span
          className="text-lg tracking-widest text-white/20 uppercase"
          style={{ fontFamily: "'Georgia', serif", letterSpacing: "0.25em" }}
        >
          The Inkwell
        </span>
        <div className="text-xs tracking-[0.3em] uppercase text-white/30">
          Contact
        </div>
      </header>

      <main className="relative z-10 max-w-6xl mx-auto px-6 md:px-12 py-20">
        {/* Heading */}
        <div className="mb-20">
          <p className="text-amber-400/60 text-xs tracking-[0.4em] uppercase mb-6">
            Get in touch
          </p>
          <h1
            className="text-5xl md:text-7xl font-normal text-white/90 leading-none mb-6"
            style={{ fontFamily: "'Georgia', 'Times New Roman', serif" }}
          >
            Let's start a
            <br />
            <em className="text-amber-300/80 not-italic">conversation.</em>
          </h1>
          <div className="w-16 h-px bg-amber-400/40 mt-8" />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-16">
          {/* Left — contact info */}
          <div className="lg:col-span-2 space-y-12">
            <div>
              <p
                className="text-white/50 text-base leading-relaxed"
                style={{ fontFamily: "'Georgia', serif" }}
              >
                Whether you have a story idea, want to collaborate, or simply
                wish to share your thoughts — I'd love to hear from you.
              </p>
            </div>

            <div className="space-y-8">
              {contactInfo.map((item) => (
                <div key={item.label} className="flex items-start gap-4 group">
                  <div className="mt-0.5 text-amber-400/50 group-hover:text-amber-400/80 transition-colors duration-300">
                    {item.icon}
                  </div>
                  <div>
                    <p className="text-xs tracking-[0.25em] uppercase text-white/25 mb-1">
                      {item.label}
                    </p>
                    <p
                      className="text-white/70 text-sm"
                      style={{ fontFamily: "'Georgia', serif" }}
                    >
                      {item.value}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            {/* Socials */}
            <div>
              <p className="text-xs tracking-[0.3em] uppercase text-white/25 mb-5">
                Find me online
              </p>
              <div className="flex gap-4">
                {["Twitter", "LinkedIn", "RSS"].map((s) => (
                  <a
                    key={s}
                    href="#"
                    className="text-xs tracking-widest text-white/30 border border-white/10 px-4 py-2 hover:border-amber-400/40 hover:text-amber-400/70 transition-all duration-300"
                  >
                    {s}
                  </a>
                ))}
              </div>
            </div>

            {/* Decorative quote */}
            <blockquote className="border-l border-amber-400/30 pl-6 mt-12">
              <p
                className="text-white/30 text-sm italic leading-relaxed"
                style={{ fontFamily: "'Georgia', serif" }}
              >
                "Every great conversation starts with a single message."
              </p>
            </blockquote>
          </div>

          {/* Right — form */}
          <div className="lg:col-span-3">
            {submitted ? (
              <div className="h-full flex flex-col items-center justify-center text-center py-24 border border-white/5 bg-white/[0.02]">
                <div className="w-12 h-12 rounded-full border border-amber-400/40 flex items-center justify-center mb-6">
                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    className="w-5 h-5 text-amber-400"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M4.5 12.75l6 6 9-13.5"
                    />
                  </svg>
                </div>
                <h3
                  className="text-2xl text-white/80 mb-3"
                  style={{ fontFamily: "'Georgia', serif" }}
                >
                  Message sent.
                </h3>
                <p className="text-white/35 text-sm tracking-wide">
                  I'll get back to you within 24 hours.
                </p>
                <button
                  onClick={() => {
                    setSubmitted(false);
                    setFormData({ name: "", email: "", subject: "", message: "" });
                  }}
                  className="mt-10 text-xs tracking-[0.3em] uppercase text-amber-400/50 hover:text-amber-400 transition-colors duration-300"
                >
                  Send another →
                </button>
              </div>
            ) : (
              <div className="border border-white/[0.06] bg-white/[0.02] p-8 md:p-10 space-y-7">
                {/* Name + Email row */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  {[
                    { name: "name", label: "Full Name", type: "text", placeholder: "Jane Smith" },
                    { name: "email", label: "Email Address", type: "email", placeholder: "jane@example.com" },
                  ].map((field) => (
                    <div key={field.name} className="relative">
                      <label
                        htmlFor={field.name}
                        className={`block text-xs tracking-[0.25em] uppercase mb-2 transition-colors duration-300 ${
                          focused === field.name
                            ? "text-amber-400/70"
                            : "text-white/30"
                        }`}
                      >
                        {field.label}
                      </label>
                      <input
                        id={field.name}
                        name={field.name}
                        type={field.type}
                        placeholder={field.placeholder}
                        value={formData[field.name as keyof typeof formData]}
                        onChange={handleChange}
                        onFocus={() => setFocused(field.name)}
                        onBlur={() => setFocused(null)}
                        className="w-full bg-transparent border-b border-white/10 py-3 text-white/80 text-sm placeholder-white/15 focus:outline-none focus:border-amber-400/50 transition-colors duration-300"
                        style={{ fontFamily: "'Georgia', serif" }}
                      />
                    </div>
                  ))}
                </div>

                {/* Subject */}
                <div>
                  <label
                    htmlFor="subject"
                    className={`block text-xs tracking-[0.25em] uppercase mb-2 transition-colors duration-300 ${
                      focused === "subject" ? "text-amber-400/70" : "text-white/30"
                    }`}
                  >
                    Subject
                  </label>
                  <select
                    id="subject"
                    name="subject"
                    value={formData.subject}
                    onChange={handleChange}
                    onFocus={() => setFocused("subject")}
                    onBlur={() => setFocused(null)}
                    className="w-full bg-[#0c0c10] border-b border-white/10 py-3 text-sm focus:outline-none focus:border-amber-400/50 transition-colors duration-300 cursor-pointer"
                    style={{
                      fontFamily: "'Georgia', serif",
                      color: formData.subject ? "rgba(255,255,255,0.8)" : "rgba(255,255,255,0.15)",
                    }}
                  >
                    <option value="" disabled>
                      Select a subject…
                    </option>
                    {subjects.map((s) => (
                      <option key={s} value={s} className="bg-[#141418] text-white/80">
                        {s}
                      </option>
                    ))}
                  </select>
                </div>

                {/* Message */}
                <div>
                  <label
                    htmlFor="message"
                    className={`block text-xs tracking-[0.25em] uppercase mb-2 transition-colors duration-300 ${
                      focused === "message" ? "text-amber-400/70" : "text-white/30"
                    }`}
                  >
                    Your Message
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    rows={6}
                    placeholder="Tell me what's on your mind…"
                    value={formData.message}
                    onChange={handleChange}
                    onFocus={() => setFocused("message")}
                    onBlur={() => setFocused(null)}
                    className="w-full bg-transparent border-b border-white/10 py-3 text-white/80 text-sm placeholder-white/15 focus:outline-none focus:border-amber-400/50 transition-colors duration-300 resize-none leading-relaxed"
                    style={{ fontFamily: "'Georgia', serif" }}
                  />
                </div>

                {/* Submit */}
                <div className="flex items-center justify-between pt-2">
                  <p className="text-white/20 text-xs tracking-wide">
                    * All fields are required
                  </p>
                  <button
                    onClick={handleSubmit}
                    disabled={
                      !formData.name ||
                      !formData.email ||
                      !formData.subject ||
                      !formData.message
                    }
                    className="group relative px-8 py-3 bg-amber-400/10 border border-amber-400/30 text-amber-300/80 text-xs tracking-[0.3em] uppercase hover:bg-amber-400/20 hover:border-amber-400/60 hover:text-amber-300 disabled:opacity-30 disabled:cursor-not-allowed transition-all duration-300"
                  >
                    Send Message
                    <span className="ml-3 group-hover:translate-x-1 inline-block transition-transform duration-300">
                      →
                    </span>
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </main>

      {/* Footer line */}
      <footer className="relative z-10 border-t border-white/5 px-6 md:px-12 py-6 mt-24 flex flex-col sm:flex-row items-center justify-between gap-3">
        <p className="text-white/15 text-xs tracking-widest uppercase">
          © {new Date().getFullYear()} The Inkwell
        </p>
        <p className="text-white/10 text-xs tracking-wide italic" style={{ fontFamily: "'Georgia', serif" }}>
          Written with care, published with purpose.
        </p>
      </footer>
    </div>
  );
};

export default ContactPage;