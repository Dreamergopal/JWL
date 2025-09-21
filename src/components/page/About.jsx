import React from "react";
import { motion } from "framer-motion";

function About() {
  const leadership = [
    {
      name: "Jay Basotia",
      title: "Founder & CEO",
      img: "https://via.placeholder.com/200", 
    },
    {
      name: "Gopal Burman",
      title: "Chief Technology Officer",
      img: "https://via.placeholder.com/200",
    },
    {
      name: "Harsh Singhania",
      title: "Chief Financial Officer",
      img: "https://via.placeholder.com/200",
    },
    {
      name: "Chetan Manot",
      title: "Chief Revenue Officer",
      img: "https://via.placeholder.com/200",
    },
  ];

  return (
    <section className="bg-gradient-to-b from-[#0A0A0A] to-[#111827] text-gray-100 py-20 px-6 md:px-16">
      <div className="text-center mb-16">
        <motion.h1
          initial={{ opacity: 0, y: -30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="text-4xl md:text-5xl font-extrabold mb-4"
        >
          About JetWeb Labs
        </motion.h1>
        <p className="text-lg text-gray-300 mb-2">
          The minds behind the mission.
        </p>
        <span className="text-yellow-400 font-medium">
          A place where imagination converts into innovations.
        </span>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-10 mb-20">
        <div className="bg-white/5 p-8 rounded-2xl shadow-lg">
          <h2 className="text-2xl font-bold mb-4 text-yellow-400">Our Story</h2>
          <p className="text-gray-300 leading-relaxed mb-4">
            Founded in 2020 by a team of visionary engineers and strategists,
            JetWeb Labs was born from a shared ambition: to build a technology
            conglomerate that doesn't just follow the future, but defines it.
            With early backing from Accel Ventures, we transformed a bold idea
            into a powerhouse of innovation, launching ventures that push the
            boundaries of digital capability.
          </p>
          <p className="text-gray-300 leading-relaxed">
            Today, we are home to a diverse portfolio of brands and a team of
            world-class experts dedicated to solving tomorrow's challenges.
          </p>
        </div>
        <div className="bg-white/5 p-8 rounded-2xl shadow-lg flex items-center justify-center">
          <h2 className="text-2xl font-bold text-yellow-400">Our Journey</h2>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-10 mb-20">
        <div className="bg-white/5 p-8 rounded-2xl shadow-lg">
          <h2 className="text-2xl font-bold mb-4 text-yellow-400">
            Our Mission
          </h2>
          <ul className="list-disc list-inside space-y-3 text-gray-300">
            <li>
              Empowering the future with scalable, secure, and human-centric
              technology.
            </li>
            <li>
              Redefining digital innovation to accelerate growth and unlock
              human potential.
            </li>
            <li>
              Building intuitive technologies that transform industries and
              inspire progress.
            </li>
            <li>
              Where creativity meets technology to shape tomorrow’s digital
              ecosystem.
            </li>
          </ul>
        </div>
        <div className="bg-white/5 p-8 rounded-2xl shadow-lg">
          <h2 className="text-2xl font-bold mb-4 text-yellow-400">
            Our Vision
          </h2>
          <p className="text-gray-300 leading-relaxed">
            JetWeb Labs envisions a world where technology amplifies human
            potential, entertainment transcends boundaries, and intelligence
            flows seamlessly across every digital thread. Our goal is to become
            a global leader in innovation, building ecosystems that inspire
            creativity, fuel competitive spirit, and shape the future of
            connected experiences.
          </p>
        </div>
      </div>

      <div className="text-center mb-12">
        <h1 className="text-3xl md:text-4xl font-extrabold text-yellow-400">
          Our Leadership Group
        </h1>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-10">
        {leadership.map((leader, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: index * 0.2 }}
            className="bg-white/5 p-6 rounded-2xl shadow-md text-center"
          >
            <img
              src={leader.img}
            //   alt={}
              className="w-28 h-28 mx-auto rounded-full object-cover mb-4 border-2 border-yellow-400"
            />
            <p className="text-lg font-bold text-white">{leader.name}</p>
            <p className="text-gray-400">{leader.title}</p>
          </motion.div>
        ))}
      </div>
    </section>
  );
}

export default About;
