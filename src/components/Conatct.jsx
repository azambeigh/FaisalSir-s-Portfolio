import { motion } from "framer-motion";
import { Mail, Phone, MessageCircle } from "lucide-react";
import { useState } from "react";

export default function ContactSection() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    company: "",
    message: ""
  });

  const handleSubmit = () => {
    console.log("Form submitted:", formData);
  };

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  return (
    <section
      id="contact-section"
      className="h-auto min-h-screen bg-black text-white flex items-center justify-center px-4 py-12 md:py-20 overflow-hidden"
    >
      <div className="w-full flex flex-col px-20 md:flex-row gap-6 md:gap-16 items-center md:items-start ">
        {/* LEFT SIDE - Contact Info */}
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="flex-1"
        >
          <h1 className="bg-linear-to-r from-orange-500 to-pink-500 bg-clip-text text-transparent text-4xl md:text-6xl font-bold mb-4 md:mb-6 text-center md:text-left">
            Business Inquiries
          </h1>
          <p className="text-gray-400 text-base md:text-lg mb-8 md:mb-12 max-w-md mx-auto md:mx-0 text-center md:text-left">
            “Let’s discuss partnerships, consulting, or tailored technology solutions.”
          </p>
          <div className="space-y-4 max-w-md mx-auto md:mx-0">
            <ContactInfoCard
              icon={<Mail className="w-5 h-5" />}
              title="Send us an email"
              value="me.khanfaisal@gmail.com"
            />
            <ContactInfoCard
              icon={<Phone className="w-5 h-5" />}
              title="Call us"
              value="(487) 870 - 1054"
            />
            <ContactInfoCard
              icon={<MessageCircle className="w-5 h-5" />}
              title="Chat with us"
              value="Open chat"
            />
          </div>
        </motion.div>

        {/* RIGHT SIDE - Contact Form */}
        <motion.div
          initial={{ opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="flex-1 relative"
        >
          {/* Gradient Blob */}
          <div className="absolute -top-20 -right-20 w-64 h-64 md:w-96 md:h-96 bg-gradient-to-br from-orange-500 to-pink-500 rounded-[3rem] blur-3xl opacity-20" />

          {/* Form Container */}
          <div className=" w-112 md:w-130 bg-neutral-900 rounded-3xl p-6 md:p-10 border border-neutral-800 z-10">
            <div className="space-y-6">
              {/* Name & Email */}
              <div className="flex flex-col md:flex-row gap-4 md:gap-6">
                <div className="flex-1">
                  <label className="block text-sm text-gray-400 mb-2">Full Name</label>
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="Enter Here..."
                    className="w-full bg-neutral-800 border border-neutral-700 rounded-2xl px-4 py-3 md:px-5 md:py-4 text-white placeholder-gray-500 focus:outline-none focus:border-purple-500 transition-colors"
                  />
                </div>
                <div className="flex-1">
                  <label className="block text-sm text-gray-400 mb-2">Email</label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="example@email.com"
                    className="w-full bg-neutral-800 border border-neutral-700 rounded-2xl px-4 py-3 md:px-5 md:py-4 text-white placeholder-gray-500 focus:outline-none focus:border-purple-500 transition-colors"
                  />
                </div>
              </div>

              {/* Phone & Company */}
              <div className="flex flex-col md:flex-row gap-4 md:gap-6">
                <div className="flex-1">
                  <label className="block text-sm text-gray-400 mb-2">Phone</label>
                  <input
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    placeholder="+971 50 123 4567"
                    className="w-full bg-neutral-800 border border-neutral-700 rounded-2xl px-4 py-3 md:px-5 md:py-4 text-white placeholder-gray-500 focus:outline-none focus:border-purple-500 transition-colors"
                  />
                </div>
                <div className="flex-1">
                  <label className="block text-sm text-gray-400 mb-2">Company</label>
                  <input
                    type="text"
                    name="company"
                    value={formData.company}
                    onChange={handleChange}
                    placeholder="Enter Here"
                    className="w-full bg-neutral-800 border border-neutral-700 rounded-2xl px-4 py-3 md:px-5 md:py-4 text-white placeholder-gray-500 focus:outline-none focus:border-purple-500 transition-colors"
                  />
                </div>
              </div>

              {/* Message */}
              <div>
                <label className="block text-sm text-gray-400 mb-2">Leave a message</label>
                <textarea
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  placeholder="Please type your message here..."
                  rows={4}
                  className="w-full bg-neutral-800 border border-neutral-700 rounded-2xl px-4 py-3 md:px-5 md:py-4 text-white placeholder-gray-500 focus:outline-none focus:border-purple-500 transition-colors resize-none"
                />
              </div>

              {/* Button */}
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={handleSubmit}
                className="w-full bg-gradient-to-r from-orange-500 to-pink-500 text-white font-semibold py-3 md:py-4 rounded-2xl hover:shadow-lg hover:shadow-orange-500/50 transition-all text-lg"
              >
                Send message
              </motion.button>
            </div>
          </div>

          {/* Decorative SVG Element */}
          <div className="absolute -bottom-16 -right-16 w-36 h-36 pointer-events-none">
            <svg viewBox="0 0 100 100" className="w-full h-full opacity-50">
              <path d="M50 10 L90 30 L90 70 L50 90 L10 70 L10 30 Z" fill="url(#grad)" />
              <defs>
                <linearGradient id="grad" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" style={{ stopColor: ' #ff9800', stopOpacity: 0.6 }} />
                  <stop offset="100%" style={{ stopColor: '#E91E63', stopOpacity: 0.6 }} />
                </linearGradient>
              </defs>
            </svg>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

function ContactInfoCard({ icon, title, value }) {
  return (
    <motion.div
      whileHover={{ x: 10 }}
      transition={{ type: "spring", stiffness: 300 }}
      className="flex items-center gap-4 p-4 bg-neutral-900 border border-neutral-800 rounded-2xl hover:border-neutral-700 transition-colors"
    >
      <div className="text-red-400">{icon}</div>
      <div>
        <h3 className="font-semibold text-white mb-0.5">{title}</h3>
        <p className="text-gray-400 text-sm">{value}</p>
      </div>
    </motion.div>
  );
}