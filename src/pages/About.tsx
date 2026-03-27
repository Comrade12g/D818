import React from 'react';
import { motion } from 'motion/react';
import { ShieldCheck, Users, Heart, Award, MapPin, Phone, Mail } from 'lucide-react';

export default function About() {
  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <section className="relative py-24 bg-dark overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-0 left-0 w-96 h-96 bg-primary rounded-full blur-3xl -translate-x-1/2 -translate-y-1/2" />
        </div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative text-center">
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-5xl lg:text-7xl font-black text-white mb-8"
          >
            About <span className="text-primary">D818 Pharmacy</span>
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-xl text-gray-300 max-w-3xl mx-auto leading-relaxed"
          >
            Providing premium pharmaceutical care and healthcare essentials to the heart of Accra since 2015.
          </motion.p>
        </div>
      </section>

      {/* Our Story */}
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
            <div className="relative">
              <img 
                src="https://images.unsplash.com/photo-1586015555751-63bb77f4322a?auto=format&fit=crop&q=80&w=800" 
                alt="Our Pharmacy" 
                className="rounded-[40px] shadow-2xl"
                referrerPolicy="no-referrer"
              />
              <div className="absolute -bottom-10 -right-10 bg-primary p-12 rounded-[40px] shadow-2xl hidden md:block">
                <p className="text-5xl font-black text-white mb-2">9+</p>
                <p className="text-white font-bold opacity-90">Years of Excellence</p>
              </div>
            </div>
            <div>
              <h2 className="text-4xl font-bold text-dark mb-8 leading-tight">Our Story & Mission</h2>
              <div className="space-y-6 text-gray-500 text-lg leading-relaxed">
                <p>
                  D818 Pharmacy started with a simple vision: to make high-quality healthcare accessible to every Ghanaian. We believe that health is the foundation of a thriving community, and we are dedicated to being your trusted partner in wellness.
                </p>
                <p>
                  Our team of licensed pharmacists and healthcare professionals work tirelessly to ensure that every product we dispense is genuine, safe, and effective. We don't just sell medicines; we provide expert guidance and compassionate care.
                </p>
                <div className="grid grid-cols-2 gap-8 pt-8">
                  <div>
                    <h3 className="text-dark font-bold text-2xl mb-2">100%</h3>
                    <p className="text-sm">Genuine Products</p>
                  </div>
                  <div>
                    <h3 className="text-dark font-bold text-2xl mb-2">24/7</h3>
                    <p className="text-sm">Service Availability</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-24 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-dark mb-4">Our Core Values</h2>
            <p className="text-gray-500 max-w-2xl mx-auto">The principles that guide our daily operations and patient care.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { title: 'Integrity', desc: 'We maintain the highest ethical standards in all our pharmaceutical practices.', icon: ShieldCheck },
              { title: 'Compassion', desc: 'We treat every patient with the empathy and respect they deserve.', icon: Heart },
              { title: 'Excellence', desc: 'We strive for perfection in our service delivery and product quality.', icon: Award },
            ].map((value) => (
              <div key={value.title} className="bg-white p-10 rounded-[40px] shadow-sm border border-gray-100 text-center hover:shadow-xl transition-all group">
                <div className="w-20 h-20 bg-primary/10 rounded-3xl mx-auto mb-8 flex items-center justify-center text-primary group-hover:scale-110 transition-transform">
                  <value.icon className="w-10 h-10" />
                </div>
                <h3 className="text-2xl font-bold text-dark mb-4">{value.title}</h3>
                <p className="text-gray-500 leading-relaxed">{value.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Info */}
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-dark rounded-[60px] p-12 lg:p-24 text-white relative overflow-hidden">
            <div className="absolute top-0 right-0 w-96 h-96 bg-primary/10 rounded-full -translate-y-1/2 translate-x-1/2" />
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 relative z-10">
              <div>
                <h2 className="text-4xl lg:text-5xl font-bold mb-8">Visit Us Today</h2>
                <p className="text-xl text-gray-300 mb-12">We are located in the heart of Accra, ready to serve you 24/7.</p>
                <div className="space-y-8">
                  <div className="flex items-center gap-6">
                    <div className="bg-white/10 p-4 rounded-2xl">
                      <MapPin className="w-6 h-6 text-primary" />
                    </div>
                    <div>
                      <p className="text-sm text-gray-400 font-bold uppercase tracking-widest">Location</p>
                      <p className="text-lg">D818 Street, East Legon, Accra, Ghana</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-6">
                    <div className="bg-white/10 p-4 rounded-2xl">
                      <Phone className="w-6 h-6 text-primary" />
                    </div>
                    <div>
                      <p className="text-sm text-gray-400 font-bold uppercase tracking-widest">Phone</p>
                      <p className="text-lg">+233 24 402 4448</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-6">
                    <div className="bg-white/10 p-4 rounded-2xl">
                      <Mail className="w-6 h-6 text-primary" />
                    </div>
                    <div>
                      <p className="text-sm text-gray-400 font-bold uppercase tracking-widest">Email</p>
                      <p className="text-lg">care@d818pharmacy.com</p>
                    </div>
                  </div>
                </div>
              </div>
              <div className="rounded-[40px] overflow-hidden shadow-2xl h-[400px]">
                <img 
                  src="https://images.unsplash.com/photo-1576091160550-2173dba999ef?auto=format&fit=crop&q=80&w=800" 
                  className="w-full h-full object-cover" 
                  alt="Pharmacy Location" 
                  referrerPolicy="no-referrer"
                />
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
