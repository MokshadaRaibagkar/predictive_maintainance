import React, { useState } from "react";
import { motion } from "framer-motion";

const fade = {
  hidden: { opacity: 0, y: 50 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6 } },
};

export default function App() {
  const [openForm, setOpenForm] = useState(false);
  const [formData, setFormData] = useState({ name: "", email: "", message: "" });

  const scrollTo = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  const handleSubmit = () => {
    if (!formData.name || !formData.email || !formData.message) {
      alert("Please fill all fields");
      return;
    }

    alert("Message sent successfully! We will get back to you soon.");
    setOpenForm(false);
    setFormData({ name: "", email: "", message: "" });
  };

  return (
    <div className="font-sans text-gray-900">

      {/* HERO */}
      <section className="h-screen flex flex-col justify-center items-center text-center px-6 bg-black text-white relative overflow-hidden">

        <div className="absolute inset-0">
          <img
            src="/images/motor.jpg"
            alt="motor"
            className="w-full h-full object-cover opacity-20"
          />
        </div>

        <div className="absolute top-20 left-10 w-72 h-72 bg-blue-500 blur-[120px] opacity-20"></div>
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-purple-500 blur-[140px] opacity-20"></div>

        <motion.h1 variants={fade} initial="hidden" animate="show" className="text-6xl md:text-7xl font-bold relative z-10">
          Intelligent Motor Monitoring
        </motion.h1>

        <p className="text-gray-300 max-w-xl mt-6 relative z-10">
          AI-powered predictive maintenance system for EV and industrial motors,
          enabling continuous health monitoring and early fault detection through real-time data analysis.
        </p>

        <div className="flex gap-4 mt-8 relative z-10">
          <button
            onClick={() => scrollTo("solution")}
            className="px-8 py-3 rounded-full bg-blue-600 hover:bg-blue-700 transition"
          >
            Explore Solution
          </button>

          <button
            onClick={() => setOpenForm(true)}
            className="px-8 py-3 rounded-full border border-gray-500 hover:border-white transition"
          >
            Contact Us
          </button>
        </div>
      </section>

      {/* PROBLEM */}
      <section className="py-24 px-6 bg-gray-50 text-center">
        <motion.h2 variants={fade} initial="hidden" whileInView="show" className="text-4xl font-bold mb-6">
          The Problem
        </motion.h2>
        <p className="max-w-3xl mx-auto text-gray-600 leading-8">
          Motor failures are one of the leading causes of operational downtime in both industrial systems and EVs.
          Traditional maintenance approaches rely on periodic inspection or reactive repair, which often results in
          unexpected breakdowns, increased maintenance costs, and reduced system efficiency.
        </p>
      </section>

      {/* SOLUTION */}
      <section id="solution" className="py-24 px-6 bg-white text-center">
        <motion.h2 variants={fade} initial="hidden" whileInView="show" className="text-4xl font-bold mb-6">
          Our Solution
        </motion.h2>
        <p className="max-w-3xl mx-auto text-gray-600 leading-8">
          Our system integrates multiple sensors with embedded processing and machine learning models to continuously
          monitor motor health. By analyzing vibration, temperature, and current patterns in real time, it enables
          early detection of anomalies and supports a shift from reactive to predictive maintenance strategies.
        </p>
      </section>

      {/* FEATURES */}
      <section className="py-24 px-6 bg-gradient-to-br from-blue-50 to-purple-50">
        <motion.h2 variants={fade} initial="hidden" whileInView="show" className="text-4xl text-center font-bold mb-16">
          Core Capabilities
        </motion.h2>

        <div className="grid md:grid-cols-3 gap-10 max-w-6xl mx-auto">
          {[
            { 
              title: "Real-Time Monitoring", 
              desc: "Continuously captures vibration, temperature, and current data to provide a live view of motor health and operating conditions." 
            },
            { 
              title: "Edge Processing", 
              desc: "Performs data preprocessing and feature extraction directly on embedded hardware, reducing latency and dependence on cloud systems." 
            },
            { 
              title: "Predictive Intelligence", 
              desc: "Uses trained machine learning models to identify abnormal patterns and predict potential failures before they occur." 
            },
          ].map((item, i) => (
            <motion.div
              key={i}
              variants={fade}
              initial="hidden"
              whileInView="show"
              className="bg-white p-8 rounded-2xl shadow-md hover:shadow-xl hover:-translate-y-2 transition-all border-l-4 border-blue-500"
            >
              <h3 className="text-xl font-semibold mb-3 text-blue-600">{item.title}</h3>
              <p className="text-gray-600 text-sm">{item.desc}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* SENSORS */}
      <section id="technology" className="py-24 px-6 bg-white text-center">
        <h2 className="text-4xl font-bold mb-16">Sensor Technology</h2>

        <div className="grid md:grid-cols-3 gap-10 max-w-6xl mx-auto">
          <div className="bg-gray-50 rounded-2xl p-10 shadow-md hover:shadow-xl transition text-left">
            <h3 className="text-2xl font-semibold mb-4 text-blue-600">ADXL345</h3>
            <p className="text-gray-600 leading-7">
              A high-resolution MEMS accelerometer used to capture vibration signals. It helps detect mechanical issues
              such as imbalance, misalignment, and bearing faults at an early stage.
            </p>
          </div>

          <div className="bg-gray-50 rounded-2xl p-10 shadow-md hover:shadow-xl transition text-left">
            <h3 className="text-2xl font-semibold mb-4 text-purple-600">DHT22</h3>
            <p className="text-gray-600 leading-7">
              Measures temperature around the motor to monitor thermal conditions. Rising temperature trends can indicate
              overload, insulation degradation, or cooling inefficiencies.
            </p>
          </div>

          <div className="bg-gray-50 rounded-2xl p-10 shadow-md hover:shadow-xl transition text-left">
            <h3 className="text-2xl font-semibold mb-4 text-green-600">SCT-013</h3>
            <p className="text-gray-600 leading-7">
              A non-invasive current sensor that measures electrical load without direct contact. It helps identify
              abnormal current patterns linked to electrical faults or changing load conditions.
            </p>
          </div>
        </div>
      </section>

      {/* DIGITAL TWIN */}
      <section className="py-24 px-6 bg-gray-900 text-white text-center relative overflow-hidden">

        <div className="absolute inset-0">
          <img
            src="/images/digitaltwin.jpg"
            alt="digital twin"
            className="w-full h-full object-cover opacity-20"
          />
        </div>

        <h2 className="text-4xl font-bold mb-6 relative z-10">Digital Twin</h2>
        <p className="max-w-3xl mx-auto text-gray-300 relative z-10">
          The digital twin creates a virtual representation of the motor using real-time sensor data.
          It enables comparison between expected and actual performance, improving fault detection accuracy
          and supporting better diagnostics and decision-making.
        </p>
      </section>

      {/* FOOTER */}
      <footer className="bg-black text-gray-400 px-6 py-12">
        <div className="max-w-6xl mx-auto grid md:grid-cols-3 gap-10">

          <div>
            <h3 className="text-white text-xl font-semibold mb-4">PrediMotor</h3>
            <p className="text-sm">
              AI-powered predictive maintenance system designed for reliable, scalable monitoring of EV and industrial motors.
            </p>
          </div>

          <div>
            <h4 className="text-white font-medium mb-3">Navigation</h4>
            <ul className="space-y-2 text-sm">
              <li onClick={() => scrollTo("solution")} className="cursor-pointer hover:text-white">Solution</li>
              <li onClick={() => scrollTo("technology")} className="cursor-pointer hover:text-white">Technology</li>
              <li onClick={() => setOpenForm(true)} className="cursor-pointer hover:text-white">Contact</li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-medium mb-3">Contact</h4>
            <p className="text-sm">Email: team@predimotor.com</p>
            <p className="text-sm">Location: India</p>
          </div>

        </div>

        <div className="text-center text-xs mt-10 text-gray-500">
          © 2026 PrediMotor. All rights reserved.
        </div>
      </footer>

      {/* CONTACT FORM */}
      {openForm && (
        <div className="fixed inset-0 bg-black/60 flex items-center justify-center z-50">
          <div className="bg-white rounded-2xl p-8 w-full max-w-md relative">

            <button
              onClick={() => setOpenForm(false)}
              className="absolute top-3 right-3 text-gray-500 text-xl"
            >
              ✕
            </button>

            <h3 className="text-2xl font-semibold mb-4">Contact Us</h3>

            <input
              placeholder="Your Name"
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              className="w-full mb-3 p-3 border rounded-lg"
            />

            <input
              placeholder="Email"
              value={formData.email}
              onChange={(e) => setFormData({ ...formData, email: e.target.value })}
              className="w-full mb-3 p-3 border rounded-lg"
            />

            <textarea
              placeholder="Message"
              value={formData.message}
              onChange={(e) => setFormData({ ...formData, message: e.target.value })}
              className="w-full mb-4 p-3 border rounded-lg"
            ></textarea>

            <button
              onClick={handleSubmit}
              className="w-full bg-blue-600 text-white py-3 rounded-lg hover:bg-blue-700"
            >
              Send Message
            </button>
          </div>
        </div>
      )}
    </div>
  );
}