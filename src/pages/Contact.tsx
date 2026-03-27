import React from 'react';
import { Phone, MapPin } from 'lucide-react';

const Contact = () => (
  <div className="py-24 bg-white">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-20">
        <div>
          <h1 className="text-5xl font-bold text-dark mb-8">Get in Touch</h1>
          <p className="text-xl text-gray-500 mb-12 leading-relaxed">
            Have questions about your medication or our services? Our professional pharmacists are here to help you 24/7.
          </p>

          <div className="space-y-8 mb-12">
            <div className="flex gap-6">
              <div className="bg-primary/10 p-4 rounded-2xl h-fit">
                <Phone className="w-8 h-8 text-primary" />
              </div>
              <div>
                <h3 className="text-xl font-bold text-dark mb-1">Call Us</h3>
                <p className="text-gray-500 text-lg">+233 24 402 4448</p>
                <p className="text-sm text-primary font-bold">Available 24/7</p>
              </div>
            </div>
            <div className="flex gap-6">
              <div className="bg-primary/10 p-4 rounded-2xl h-fit">
                <MapPin className="w-8 h-8 text-primary" />
              </div>
              <div>
                <h3 className="text-xl font-bold text-dark mb-1">Visit Us</h3>
                <p className="text-gray-500 text-lg">Teshi - Faase Rd, Accra, Ghana</p>
              </div>
            </div>
          </div>

          <a
            href="https://wa.me/233244024448"
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-3 bg-[#25D366] text-white px-8 py-4 rounded-2xl font-bold text-lg hover:bg-[#128C7E] transition-all shadow-xl shadow-green-500/20"
          >
            Chat on WhatsApp
          </a>
        </div>

        <div className="bg-gray-50 p-10 rounded-3xl border border-gray-100">
          <h2 className="text-2xl font-bold text-dark mb-8">Send us a Message</h2>
          <form className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <label className="text-sm font-bold text-gray-600">Full Name</label>
                <input type="text" className="w-full bg-white border border-gray-200 rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-primary/20 transition-all" />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-bold text-gray-600">Email Address</label>
                <input type="email" className="w-full bg-white border border-gray-200 rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-primary/20 transition-all" />
              </div>
            </div>
            <div className="space-y-2">
              <label className="text-sm font-bold text-gray-600">Subject</label>
              <input type="text" className="w-full bg-white border border-gray-200 rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-primary/20 transition-all" />
            </div>
            <div className="space-y-2">
              <label className="text-sm font-bold text-gray-600">Message</label>
              <textarea rows={5} className="w-full bg-white border border-gray-200 rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-primary/20 transition-all"></textarea>
            </div>
            <button className="w-full bg-dark text-white py-4 rounded-xl font-bold text-lg hover:opacity-90 transition-all">
              Send Message
            </button>
          </form>
        </div>
      </div>
    </div>
  </div>
);

export default Contact;
