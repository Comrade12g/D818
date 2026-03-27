import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'motion/react';
import { Pill, Clock, MapPin, Search, Sparkles, Baby, Heart, Thermometer, ShoppingCart, ArrowRight } from 'lucide-react';
import { collection, getDocs, limit, query } from 'firebase/firestore';
import { db } from '../firebase';
import { Product } from '../types';
import { useCart } from '../App';
import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

const Home = () => {
  const [featuredProducts, setFeaturedProducts] = useState<Product[]>([]);
  const [searchQuery, setSearchQuery] = useState("");
  const { addToCart } = useCart();
  const navigate = useNavigate();

  useEffect(() => {
    const fetchFeatured = async () => {
      try {
        const q = query(collection(db, 'products'), limit(4));
        const querySnapshot = await getDocs(q);
        const products = querySnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as Product));
        setFeaturedProducts(products);
      } catch (error) {
        console.error("Error fetching featured products:", error);
      }
    };
    fetchFeatured();
  }, []);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/shop?search=${encodeURIComponent(searchQuery.trim())}`);
    }
  };

  return (
    <div className="flex flex-col">
      {/* Hero */}
      <section className="relative bg-dark py-24 overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-0 left-0 w-96 h-96 bg-primary rounded-full blur-3xl -translate-x-1/2 -translate-y-1/2" />
          <div className="absolute bottom-0 right-0 w-96 h-96 bg-primary/20 rounded-full blur-3xl translate-x-1/2 translate-y-1/2" />
        </div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
            >
              <span className="inline-block bg-secondary/20 text-secondary px-4 py-1.5 rounded-full text-sm font-bold mb-6">
                24/7 Chemist Service in Accra
              </span>
              <h1 className="text-5xl lg:text-7xl font-bold text-white mb-8 leading-tight">
                Your Health is Our <span className="text-primary">Priority</span>
              </h1>
              <p className="text-xl text-gray-300 mb-10 leading-relaxed max-w-lg">
                Get genuine medicines, vitamins, and personal care products delivered to your doorstep in Accra. Professional care from D818 Pharmacy.
              </p>
              <div className="flex flex-wrap gap-4">
                <Link to="/shop" className="bg-primary text-white px-8 py-4 rounded-full font-bold text-lg hover:opacity-90 transition-all shadow-xl shadow-primary/20">
                  Order Medicine Now
                </Link>
                <a href="https://wa.me/233244024448" target="_blank" rel="noreferrer" className="bg-white text-dark px-8 py-4 rounded-full font-bold text-lg hover:bg-gray-100 transition-all flex items-center gap-2 border border-gray-200">
                  WhatsApp Order
                </a>
              </div>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8 }}
              className="relative hidden lg:block"
            >
              <img
                src="https://images.unsplash.com/photo-1631549916768-4119b2e5f926?auto=format&fit=crop&q=80&w=800"
                alt="Pharmacy Interior"
                className="rounded-3xl shadow-2xl relative z-10"
                referrerPolicy="no-referrer"
              />
              <div className="absolute -bottom-6 -left-6 bg-white p-6 rounded-2xl shadow-xl z-20 flex items-center gap-4">
                <div className="bg-primary/10 p-3 rounded-full">
                  <Clock className="w-8 h-8 text-primary" />
                </div>
                <div>
                  <p className="text-sm text-gray-500 font-medium">Open 24/7</p>
                  <p className="text-lg font-bold text-dark">Always Available</p>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Search Section */}
      <section className="bg-white py-12 -mt-10 relative z-30">
        <div className="max-w-4xl mx-auto px-4">
          <form onSubmit={handleSearch} className="bg-white p-4 rounded-2xl shadow-2xl border border-gray-100 flex items-center gap-4">
            <Search className="w-6 h-6 text-gray-400 ml-2" />
            <input
              type="text"
              placeholder="Search for medicines, vitamins, or baby care..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="flex-1 py-3 outline-none text-lg text-gray-700"
            />
            <button type="submit" className="bg-dark text-white px-8 py-3 rounded-xl font-bold hover:bg-opacity-90 transition-colors">
              Search
            </button>
          </form>
        </div>
      </section>

      {/* Featured Products */}
      {featuredProducts.length > 0 && (
        <section className="py-24 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex justify-between items-end mb-12">
              <div>
                <h2 className="text-4xl font-bold text-dark mb-4">Featured Products</h2>
                <p className="text-gray-500 text-lg">Top-selling healthcare essentials for you.</p>
              </div>
              <Link to="/shop" className="text-primary font-bold flex items-center gap-2 hover:gap-4 transition-all">
                View All Shop <ArrowRight className="w-5 h-5" />
              </Link>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
              {featuredProducts.map((product) => (
                <div key={product.id} className="bg-white rounded-3xl overflow-hidden shadow-sm hover:shadow-xl transition-all group border border-gray-100 flex flex-col">
                  <Link to={`/product/${product.id}`} className="aspect-square relative overflow-hidden bg-gray-100 block">
                    <img
                      src={product.image}
                      alt={product.name}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                      referrerPolicy="no-referrer"
                    />
                  </Link>
                  <div className="p-6 flex-grow flex flex-col">
                    <Link to={`/product/${product.id}`} className="hover:text-primary transition-colors">
                      <h3 className="font-bold text-dark text-lg mb-2 line-clamp-1">{product.name}</h3>
                    </Link>
                    <p className="text-gray-500 text-sm mb-4 line-clamp-2 flex-grow">{product.description}</p>
                    <div className="flex items-center justify-between mt-auto">
                      <span className="text-2xl font-bold text-primary">GHS {product.price.toFixed(2)}</span>
                      <button
                        onClick={() => addToCart(product)}
                        className="bg-dark text-white p-3 rounded-xl hover:bg-primary transition-colors"
                      >
                        <ShoppingCart className="w-5 h-5" />
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Categories */}
      <section className="py-24 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-dark mb-4">Shop by Category</h2>
            <p className="text-gray-500 max-w-2xl mx-auto text-lg">
              Browse our wide range of pharmaceutical and healthcare products.
            </p>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6">
            {[
              { name: 'Medicines', icon: Pill, color: 'bg-primary' },
              { name: 'Vitamins', icon: Sparkles, color: 'bg-primary' },
              { name: 'Baby Care', icon: Baby, color: 'bg-primary' },
              { name: 'Personal Care', icon: Heart, color: 'bg-primary' },
              { name: 'Medical Devices', icon: Thermometer, color: 'bg-primary' },
            ].map((cat) => (
              <Link
                key={cat.name}
                to={`/shop?category=${cat.name}`}
                className="bg-white p-8 rounded-3xl shadow-sm hover:shadow-xl transition-all text-center group border border-gray-100"
              >
                <div className={cn("w-16 h-16 rounded-2xl mx-auto mb-6 flex items-center justify-center text-white transition-transform group-hover:scale-110", cat.color)}>
                  <cat.icon className="w-8 h-8" />
                </div>
                <h3 className="font-bold text-dark text-lg">{cat.name}</h3>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
            <div>
              <h2 className="text-4xl font-bold text-dark mb-8 leading-tight">
                Why D818 Pharmacy is Your Best Choice
              </h2>
              <div className="space-y-8">
                {[
                  { title: '24/7 Availability', desc: 'We are open every hour of every day, including holidays.', icon: Clock },
                  { title: 'Fast Delivery', desc: 'Get your medicines delivered to your doorstep in minutes.', icon: MapPin },
                  { title: 'Genuine Medicines', desc: 'We source only from certified pharmaceutical distributors.', icon: Pill },
                ].map((item) => (
                  <div key={item.title} className="flex gap-6">
                    <div className="bg-primary/10 p-4 rounded-2xl h-fit">
                      <item.icon className="w-8 h-8 text-primary" />
                    </div>
                    <div>
                      <h3 className="text-xl font-bold text-dark mb-2">{item.title}</h3>
                      <p className="text-gray-500 text-lg leading-relaxed">{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            <div className="relative">
              <img
                src="https://images.unsplash.com/photo-1576091160550-2173dba999ef?auto=format&fit=crop&q=80&w=800"
                alt="Pharmacy Service"
                className="rounded-3xl shadow-2xl"
                referrerPolicy="no-referrer"
              />
              <div className="absolute -top-10 -right-10 bg-primary text-white p-10 rounded-3xl shadow-2xl hidden md:block">
                <p className="text-5xl font-bold mb-2">10k+</p>
                <p className="text-lg font-medium opacity-90">Happy Customers</p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
