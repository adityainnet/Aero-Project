import { useState } from "react";
import { motion } from "framer-motion";
import { MapPin, Phone, Mail, Clock, Send, CheckCircle2 } from "lucide-react";

const fadeUp = {
  hidden:  { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.75, ease: [0.16, 1, 0.3, 1] } },
};

const CONTACT_INFO = [
  { icon: MapPin, label: "Location",  value: "Aviation City, Dubai, UAE" },
  { icon: Phone,  label: "Phone",     value: "+971 4 000 0000" },
  { icon: Mail,   label: "Email",     value: "admissions@aerostratos.com" },
  { icon: Clock,  label: "Hours",     value: "Mon – Sat: 08:00 – 18:00 GST" },
];

const ENQUIRY_TYPES = [
  "Program Enquiry",
  "Admissions",
  "Fleet & Facilities",
  "Corporate Training",
  "Media & Press",
  "Other",
];

const Contact = () => {
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({
    name: "", email: "", phone: "", type: "", message: "",
  });

  const handleChange = (e) =>
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div className="min-h-screen bg-background">

      {/* ── Page hero ───────────────────────── */}
      <section className="relative pt-36 pb-20 px-6 md:px-10 overflow-hidden">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[700px] h-[300px] bg-primary-500/5 blur-[120px] rounded-full pointer-events-none" />
        <div className="max-w-7xl mx-auto relative z-10">
          <motion.div
            variants={fadeUp} initial="hidden" animate="visible"
            className="flex flex-col items-center text-center gap-5 max-w-2xl mx-auto"
          >
            <div className="flex items-center gap-3">
              <span className="h-px w-8 bg-primary-500" />
              <span className="text-primary-400 text-xs tracking-[0.25em] uppercase font-medium">Get In Touch</span>
              <span className="h-px w-8 bg-primary-500" />
            </div>
            <h1 className="text-4xl md:text-6xl font-semibold text-foreground text-balance leading-tight">
              Start Your{" "}
              <span className="text-gradient">Conversation</span>
            </h1>
            <p className="text-foreground/55 text-base font-light leading-relaxed">
              Whether you are ready to apply, have questions about our programs, or
              want to arrange a facility visit — we are here to help.
            </p>
          </motion.div>
        </div>
      </section>

      {/* ── Main content grid ───────────────── */}
      <section className="pb-28 px-6 md:px-10">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-5 gap-10">

          {/* Left — contact info */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-2 flex flex-col gap-6"
          >
            <div className="p-8 rounded-2xl border border-border bg-surface flex flex-col gap-8">
              <div>
                <h2 className="text-foreground text-xl font-semibold mb-1">Academy Contact</h2>
                <p className="text-foreground/50 text-sm font-light">We aim to respond within 24 hours on business days.</p>
              </div>

              <ul className="flex flex-col gap-6">
                {CONTACT_INFO.map(({ icon: Icon, label, value }) => (
                  <li key={label} className="flex items-start gap-4">
                    <div className="w-10 h-10 rounded-xl bg-primary-500/10 border border-primary-500/20 flex items-center justify-center flex-shrink-0">
                      <Icon className="w-4.5 h-4.5 text-primary-400" />
                    </div>
                    <div>
                      <p className="text-foreground/40 text-xs uppercase tracking-wider mb-0.5">{label}</p>
                      <p className="text-foreground text-sm font-medium">{value}</p>
                    </div>
                  </li>
                ))}
              </ul>
            </div>

            {/* Map placeholder */}
            <div className="rounded-2xl border border-border overflow-hidden aspect-video bg-surface relative">
              <img
                src="https://images.unsplash.com/photo-1503789146722-cf137a3c0fea?q=80&w=800&auto=format&fit=crop"
                alt="Academy location"
                className="w-full h-full object-cover opacity-40"
                loading="lazy"
              />
              <div className="absolute inset-0 flex flex-col items-center justify-center gap-2">
                <MapPin className="w-8 h-8 text-primary-400" />
                <span className="text-foreground/70 text-sm">Dubai Aviation City, UAE</span>
              </div>
            </div>
          </motion.div>

          {/* Right — form */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-3"
          >
            <div className="p-8 rounded-2xl border border-border bg-surface">
              {submitted ? (
                <div className="flex flex-col items-center justify-center gap-5 py-16 text-center">
                  <CheckCircle2 className="w-14 h-14 text-primary-400" />
                  <h3 className="text-foreground text-2xl font-semibold">Message Received</h3>
                  <p className="text-foreground/55 text-sm font-light max-w-sm">
                    Thank you for reaching out. A member of our admissions team will
                    contact you within one business day.
                  </p>
                  <button
                    onClick={() => { setSubmitted(false); setForm({ name: "", email: "", phone: "", type: "", message: "" }); }}
                    className="px-6 py-2.5 rounded-full border border-border text-foreground/60 text-sm hover:border-primary-500/40 hover:text-foreground transition-all"
                  >
                    Send Another Message
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="flex flex-col gap-5">
                  <div>
                    <h2 className="text-foreground text-xl font-semibold mb-1">Send a Message</h2>
                    <p className="text-foreground/50 text-sm font-light">All fields marked * are required.</p>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="flex flex-col gap-1.5">
                      <label htmlFor="name" className="text-foreground/60 text-xs uppercase tracking-wider">Full Name *</label>
                      <input
                        id="name" name="name" type="text" required
                        value={form.name} onChange={handleChange}
                        className="bg-background border border-border rounded-xl px-4 py-3 text-sm text-foreground placeholder:text-foreground/25 outline-none focus:border-primary-500/60 transition-colors"
                        placeholder="John Smith"
                      />
                    </div>
                    <div className="flex flex-col gap-1.5">
                      <label htmlFor="email" className="text-foreground/60 text-xs uppercase tracking-wider">Email Address *</label>
                      <input
                        id="email" name="email" type="email" required
                        value={form.email} onChange={handleChange}
                        className="bg-background border border-border rounded-xl px-4 py-3 text-sm text-foreground placeholder:text-foreground/25 outline-none focus:border-primary-500/60 transition-colors"
                        placeholder="john@example.com"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="flex flex-col gap-1.5">
                      <label htmlFor="phone" className="text-foreground/60 text-xs uppercase tracking-wider">Phone Number</label>
                      <input
                        id="phone" name="phone" type="tel"
                        value={form.phone} onChange={handleChange}
                        className="bg-background border border-border rounded-xl px-4 py-3 text-sm text-foreground placeholder:text-foreground/25 outline-none focus:border-primary-500/60 transition-colors"
                        placeholder="+971 00 000 0000"
                      />
                    </div>
                    <div className="flex flex-col gap-1.5">
                      <label htmlFor="type" className="text-foreground/60 text-xs uppercase tracking-wider">Enquiry Type *</label>
                      <select
                        id="type" name="type" required
                        value={form.type} onChange={handleChange}
                        className="bg-background border border-border rounded-xl px-4 py-3 text-sm text-foreground/80 outline-none focus:border-primary-500/60 transition-colors appearance-none cursor-pointer"
                      >
                        <option value="" disabled>Select type</option>
                        {ENQUIRY_TYPES.map((t) => (
                          <option key={t} value={t}>{t}</option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div className="flex flex-col gap-1.5">
                    <label htmlFor="message" className="text-foreground/60 text-xs uppercase tracking-wider">Message *</label>
                    <textarea
                      id="message" name="message" required rows={5}
                      value={form.message} onChange={handleChange}
                      className="bg-background border border-border rounded-xl px-4 py-3 text-sm text-foreground placeholder:text-foreground/25 outline-none focus:border-primary-500/60 transition-colors resize-none"
                      placeholder="Tell us about your aviation goals and how we can help..."
                    />
                  </div>

                  <button
                    type="submit"
                    className="group self-end inline-flex items-center gap-2.5 px-8 py-3.5 rounded-full bg-primary-500 text-white text-sm font-medium hover:bg-primary-600 transition-all shadow-[0_0_24px_rgba(20,184,166,0.35)]"
                  >
                    Send Message
                    <Send className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                  </button>
                </form>
              )}
            </div>
          </motion.div>

        </div>
      </section>
    </div>
  );
};

export default Contact;
