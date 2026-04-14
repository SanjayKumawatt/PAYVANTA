import { useState } from "react";
import { motion } from "motion/react";
import { Mail, MapPin, Globe, Clock, CheckCircle } from "lucide-react";

export default function Connect() {
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    organization: "",
    role: "",
    message: "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Simulate network delay to provide a realistic, professional feel without using alerts
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSubmitted(true);
    }, 800);
  };

  const fadeInUp = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6 } },
  };

  return (
    <div className="bg-white min-h-screen pt-20">
      
      {/* SECTION 1: PAGE INTRO */}
      <section className="bg-[#EFF6FF] py-20 px-6 md:px-16">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={fadeInUp}
          className="max-w-4xl mx-auto"
        >
          <span className="text-blue-600 text-[12px] font-semibold tracking-widest uppercase mb-4 block">
            Reach Us
          </span>
          <h1 className="text-[#0A1628] text-[38px] font-[800] leading-tight">
            We are at the building stage.
          </h1>
          <p className="text-gray-500 text-[18px] leading-[1.7] max-w-[520px] mt-[16px]">
            Whether you are a potential business partner, an investor, or a developer who wants early API access - write to us directly. We respond within one working day.
          </p>
        </motion.div>
      </section>

      {/* SECTION 2: TWO COLUMN LAYOUT */}
      <section className="bg-white py-20 px-6 md:px-16">
        <div className="max-w-5xl mx-auto md:grid md:grid-cols-2 gap-16 items-start">
          
          {/* LEFT COLUMN - Contact Info */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="mb-16 md:mb-0"
          >
            <h2 className="text-[#0A1628] text-[22px] font-[600] mb-8">
              Direct Contact
            </h2>

            {/* Item 1 */}
            <div className="flex gap-4 mb-6">
              <Mail className="text-blue-600 shrink-0 mt-0.5" size={18} />
              <div>
                <div className="text-[11px] text-gray-400 uppercase tracking-widest mb-1 font-semibold">
                  Email
                </div>
                <a
                  href="mailto:touch@payvantadigital.in"
                  className="text-blue-600 font-medium hover:underline transition-all text-[15px]"
                >
                  touch@payvantadigital.in
                </a>
              </div>
            </div>

            {/* Item 2 */}
            <div className="flex gap-4 mb-6">
              <MapPin className="text-blue-600 shrink-0 mt-0.5" size={18} />
              <div>
                <div className="text-[11px] text-gray-400 uppercase tracking-widest mb-1 font-semibold">
                  Registered Office
                </div>
                <div className="text-gray-500 text-[14px] leading-[1.7]">
                  C/o Shri M A Garud<br />
                  Lokmanengar, Parbhani<br />
                  Parbhani, Maharashtra - 431401
                </div>
              </div>
            </div>

            {/* Item 3 */}
            <div className="flex gap-4 mb-6">
              <Globe className="text-blue-600 shrink-0 mt-0.5" size={18} />
              <div>
                <div className="text-[11px] text-gray-400 uppercase tracking-widest mb-1 font-semibold">
                  Website
                </div>
                <div className="text-gray-500 text-[15px]">
                  payvantadigital.in
                </div>
              </div>
            </div>

            {/* Item 4 */}
            <div className="flex gap-4 mb-8">
              <Clock className="text-blue-600 shrink-0 mt-0.5" size={18} />
              <div>
                <div className="text-[11px] text-gray-400 uppercase tracking-widest mb-1 font-semibold">
                  Response Time
                </div>
                <div className="text-gray-500 text-[15px]">
                  We respond within one working day.
                </div>
              </div>
            </div>

            {/* Info Box */}
            <div className="mt-8 bg-blue-50 border border-blue-100 rounded-xl p-5">
              <p className="text-blue-700 text-[14px] leading-[1.7]">
                We are a pre-launch startup. We read every message personally and respond directly - not through a support ticket system.
              </p>
            </div>
          </motion.div>

          {/* RIGHT COLUMN - Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-[#0A1628] text-[22px] font-[600] mb-8">
              Send a Message
            </h2>

            {isSubmitted ? (
              /* Success State UI */
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.4 }}
                className="bg-green-50 border border-green-200 rounded-xl p-8 text-center flex flex-col items-center shadow-sm"
              >
                <CheckCircle className="text-green-500 mb-4" size={48} strokeWidth={1.5} />
                <h3 className="text-[#0A1628] text-[20px] font-bold mb-2">
                  Message Sent
                </h3>
                <p className="text-gray-600 text-[15px] leading-relaxed max-w-[280px]">
                  We will get back to you at the email provided within one working day.
                </p>
              </motion.div>
            ) : (
              /* Form State UI */
              <form onSubmit={handleSubmit} className="w-full">
                <div className="mb-5">
                  <label htmlFor="fullName" className="text-sm font-medium text-gray-600 mb-2 block">
                    Full Name
                  </label>
                  <input
                    type="text"
                    id="fullName"
                    name="fullName"
                    required
                    value={formData.fullName}
                    onChange={handleChange}
                    className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm text-gray-700 focus:outline-none focus:border-blue-400 focus:ring-1 focus:ring-blue-400 transition"
                  />
                </div>

                <div className="mb-5">
                  <label htmlFor="email" className="text-sm font-medium text-gray-600 mb-2 block">
                    Email Address
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    required
                    value={formData.email}
                    onChange={handleChange}
                    className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm text-gray-700 focus:outline-none focus:border-blue-400 focus:ring-1 focus:ring-blue-400 transition"
                  />
                </div>

                <div className="mb-5">
                  <label htmlFor="organization" className="text-sm font-medium text-gray-600 mb-2 block">
                    Organisation Name
                  </label>
                  <input
                    type="text"
                    id="organization"
                    name="organization"
                    required
                    value={formData.organization}
                    onChange={handleChange}
                    className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm text-gray-700 focus:outline-none focus:border-blue-400 focus:ring-1 focus:ring-blue-400 transition"
                  />
                </div>

                <div className="mb-5">
                  <label htmlFor="role" className="text-sm font-medium text-gray-600 mb-2 block">
                    I am a...
                  </label>
                  <select
                    id="role"
                    name="role"
                    required
                    value={formData.role}
                    onChange={handleChange}
                    className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm text-gray-700 focus:outline-none focus:border-blue-400 focus:ring-1 focus:ring-blue-400 transition bg-white appearance-none"
                  >
                    <option value="" disabled>Select one...</option>
                    <option value="Business Owner">Business Owner</option>
                    <option value="Developer">Developer</option>
                    <option value="Investor">Investor</option>
                    <option value="Other">Other</option>
                  </select>
                </div>

                <div className="mb-6">
                  <label htmlFor="message" className="text-sm font-medium text-gray-600 mb-2 block">
                    Message
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    rows="5"
                    required
                    placeholder="Tell us about your payments problem or what you are looking to explore."
                    value={formData.message}
                    onChange={handleChange}
                    className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm text-gray-700 focus:outline-none focus:border-blue-400 focus:ring-1 focus:ring-blue-400 transition resize-none"
                  ></textarea>
                </div>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="bg-blue-600 hover:bg-blue-700 disabled:bg-blue-400 disabled:cursor-not-allowed text-white font-semibold rounded-xl px-8 py-3.5 w-full transition-colors flex justify-center items-center gap-2"
                >
                  {isSubmitting ? (
                    <>
                       <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                       Sending...
                    </>
                  ) : (
                    "Start the Conversation"
                  )}
                </button>
                <div className="text-gray-400 text-xs text-center mt-4">
                  We respond within one working day. No spam, ever.
                </div>
              </form>
            )}
          </motion.div>

        </div>
      </section>
    </div>
  );
}