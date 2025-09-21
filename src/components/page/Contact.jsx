import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";

function Contact() {
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault(); 
    setLoading(true);
    setTimeout(() => {
      navigate("/");
      setLoading(false);
    }, 1500);
  };

  return (
    <section
      className="min-h-screen py-20 px-6 text-center"
      style={{
        background: "linear-gradient(to bottom right, #1A1A1A, #0A3D91)",
        color: "#E0E0E0",
      }}
    >
      <motion.div
        className="text-center mb-12"
        initial={{ opacity: 0, y: -30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
      >
        <h1
          className="text-4xl md:text-6xl font-extrabold mb-2"
          style={{ color: "#1E90FF" }}
        >
          One. Two. & Contact!
        </h1>
        <p className="text-lg md:text-xl max-w-2xl mx-auto">
          Got something to share or ask? Reach us out — we’re always listening!
        </p>
      </motion.div>

      <form
        onSubmit={handleSubmit}
        className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-7xl mx-auto"
      >
        <motion.div
          className="space-y-6"
          initial={{ opacity: 0, x: -30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 1 }}
        >
          <div>
            <label className="block mb-1 text-sm text-[#1E90FF]">Name</label>
            <input
              name="name"
              type="text"
              required
              autoComplete="off"
              placeholder="e.g., Jetweb Labs Pvt ltd"
              className="w-full px-4 py-3 bg-[#1A1A1A] border border-[#0A3D91] text-white placeholder:text-[#1E90FF] rounded-md focus:outline-none focus:ring-2 focus:ring-[#1E90FF]"
            />
          </div>

          <div>
            <label className="block mb-1 text-sm text-[#1E90FF]">
              Contact Number
            </label>
            <input
              name="contact"
              type="tel"
              required
              autoComplete="off"
              placeholder="9876543210"
              className="w-full px-4 py-3 bg-[#1A1A1A] border border-[#0A3D91] text-white placeholder:text-[#1E90FF] rounded-md focus:outline-none focus:ring-2 focus:ring-[#1E90FF]"
            />
          </div>

          <div>
            <label className="block mb-1 text-sm text-[#1E90FF]">
              Email Address
            </label>
            <input
              name="email"
              type="email"
              required
              autoComplete="off"
              placeholder="you@example.com"
              className="w-full px-4 py-3 bg-[#1A1A1A] border border-[#0A3D91] text-white placeholder:text-[#1E90FF] rounded-md focus:outline-none focus:ring-2 focus:ring-[#1E90FF]"
            />
          </div>
        </motion.div>

        <motion.div
          className="space-y-6"
          initial={{ opacity: 0, x: 30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 1 }}
        >
          <div>
            <label className="block mb-1 text-sm text-[#1E90FF]">Message</label>
            <textarea
              name="message"
              rows="8"
              required
              placeholder="What's on your mind?"
              className="w-full h-40 px-4 py-3 bg-[#1A1A1A] border border-[#0A3D91] text-white placeholder:text-[#1E90FF] rounded-md focus:outline-none focus:ring-2 focus:ring-[#1E90FF]"
            ></textarea>
          </div>

          <motion.button
            type="submit"
            className="w-full font-bold py-3 rounded-md transition-transform duration-300 text-lg shadow-md"
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.97 }}
            style={{ backgroundColor: "#FFD300", color: "#1A1A1A" }}
          >
            {loading ? "Sending..." : "Submit Message"}
          </motion.button>
        </motion.div>
      </form>
    </section>
  );
}

export default Contact;
