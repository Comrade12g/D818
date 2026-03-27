import React from 'react';
import { motion } from 'motion/react';
import { Pill, Truck, Clock, ShieldCheck, Heart, UserCheck, MessageCircle, PhoneCall, ClipboardCheck } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function Services() {
  const services = [
    {
      title: 'Prescription Dispensing',
      desc: 'Accurate and safe dispensing of your prescribed medications by licensed pharmacists.',
      icon: Pill,
      color: 'bg-blue-500'
    },
    {
      title: '24/7 Home Delivery',
      desc: 'Get your medicines delivered to your doorstep in Accra, any time of the day or night.',
      icon: Truck,
      color: 'bg-green-500'
    },
    {
      title: 'Pharmacist Consultation',
      desc: 'Expert advice on medication usage, side effects, and general health concerns.',
      icon: UserCheck,
      color: 'bg-purple-500'
    },
    {
      title: 'Health Screenings',
      desc: 'Regular check-ups for blood pressure, glucose levels, and other vital health indicators.',
      icon: ClipboardCheck,
      color: 'bg-red-500'
    },
    {
      title: 'Chronic Care Management',
      desc: 'Specialized support for patients with chronic conditions like diabetes or hypertension.',
      icon: Heart,
      color: 'bg-pink-500'
    },
    {
      title: 'Online Consultations',
      desc: 'Chat with our pharmacists online for quick health advice and prescription queries.',
      icon: MessageCircle,
      color: 'bg-teal-500'
    }
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <section className="relative py-24 bg-dark overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-0 right-0 w-96 h-96 bg-primary rounded-full blur-3xl translate-x-1/2 -translate-y-1/2" />
        </div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative text-center">
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-5xl lg:text-7xl font-black text-white mb-8"
          >
            Our <span className="text-primary">Services</span>
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-xl text-gray-300 max-w-3xl mx-auto leading-relaxed"
          >
            D818 Pharmacy offers a comprehensive range of healthcare services designed to keep you and your family healthy.
          </motion.p>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service, index) => (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                key={service.title}
                className="bg-white p-10 rounded-[40px] shadow-sm border border-gray-100 hover:shadow-xl transition-all group"
              >
                <div className={`w-20 h-20 ${service.color} rounded-3xl mb-8 flex items-center justify-center text-white shadow-lg group-hover:scale-110 transition-transform`}>
                  <service.icon className="w-10 h-10" />
                </div>
                <h3 className="text-2xl font-bold text-dark mb-4">{service.title}</h3>
                <p className="text-gray-500 leading-relaxed mb-8">{service.desc}</p>
                <Link to="/contact" className="text-primary font-bold flex items-center gap-2 hover:gap-4 transition-all">
                  Learn More <ShieldCheck className="w-5 h-5" />
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-primary rounded-[60px] p-12 lg:p-24 text-white text-center relative overflow-hidden">
            <div className="absolute top-0 left-0 w-96 h-96 bg-white/10 rounded-full -translate-x-1/2 -translate-y-1/2" />
            <h2 className="text-4xl lg:text-6xl font-black mb-8 relative z-10">Need Urgent Healthcare?</h2>
            <p className="text-xl lg:text-2xl mb-12 opacity-90 relative z-10 max-w-3xl mx-auto">
              Our pharmacists are available 24/7 to provide expert advice and dispense your medications.
            </p>
            <div className="flex flex-wrap justify-center gap-6 relative z-10">
              <a 
                href="tel:+233244024448" 
                className="bg-white text-primary px-10 py-5 rounded-2xl font-bold text-xl flex items-center gap-4 hover:scale-105 transition-transform shadow-2xl"
              >
                <PhoneCall className="w-6 h-6" /> Call Us Now
              </a>
              <a 
                href="https://wa.me/233244024448" 
                target="_blank" 
                rel="noreferrer" 
                className="bg-dark text-white px-10 py-5 rounded-2xl font-bold text-xl flex items-center gap-4 hover:scale-105 transition-transform shadow-2xl"
              >
                <MessageCircle className="w-6 h-6" /> WhatsApp Chat
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
