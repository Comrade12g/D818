import React, { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { doc, getDoc } from 'firebase/firestore';
import { db } from '../firebase';
import { Product } from '../types';
import { useCart } from '../App';
import { ShoppingCart, ArrowLeft, ShieldCheck, Truck, Clock, AlertCircle, Minus, Plus, Heart, Share2 } from 'lucide-react';
import { motion } from 'motion/react';
import { toast } from 'sonner';

export default function ProductDetail() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { addToCart } = useCart();
  const [product, setProduct] = useState<Product | null>(null);
  const [loading, setLoading] = useState(true);
  const [quantity, setQuantity] = useState(1);

  useEffect(() => {
    const fetchProduct = async () => {
      if (!id) return;
      setLoading(true);
      try {
        const docRef = doc(db, 'products', id);
        const docSnap = await getDoc(docRef);
        if (docSnap.exists()) {
          setProduct({ id: docSnap.id, ...docSnap.data() } as Product);
        } else {
          toast.error('Product not found');
          navigate('/shop');
        }
      } catch (error) {
        console.error('Error fetching product:', error);
        toast.error('Failed to load product');
      } finally {
        setLoading(false);
      }
    };
    fetchProduct();
  }, [id, navigate]);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="w-12 h-12 border-4 border-primary border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  if (!product) return null;

  return (
    <div className="py-12 bg-gray-50 min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Breadcrumbs */}
        <div className="mb-8 flex items-center gap-4">
          <button
            onClick={() => navigate(-1)}
            className="p-2 bg-white rounded-full shadow-sm hover:shadow-md transition-all text-gray-600 hover:text-primary"
          >
            <ArrowLeft className="w-5 h-5" />
          </button>
          <div className="flex items-center gap-2 text-sm text-gray-500 font-medium">
            <Link to="/" className="hover:text-primary">Home</Link>
            <span>/</span>
            <Link to="/shop" className="hover:text-primary">Shop</Link>
            <span>/</span>
            <span className="text-dark">{product.name}</span>
          </div>
        </div>

        <div className="bg-white rounded-[40px] shadow-xl border border-gray-100 overflow-hidden">
          <div className="grid grid-cols-1 lg:grid-cols-2">
            {/* Image Section */}
            <div className="p-8 lg:p-12 bg-gray-50 flex items-center justify-center relative">
              <motion.img
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                src={product.image}
                alt={product.name}
                className="max-w-full max-h-[500px] object-contain rounded-3xl"
                referrerPolicy="no-referrer"
              />
              <div className="absolute top-8 right-8 flex flex-col gap-4">
                <button className="p-3 bg-white rounded-full shadow-lg text-gray-400 hover:text-red-500 transition-all">
                  <Heart className="w-6 h-6" />
                </button>
                <button className="p-3 bg-white rounded-full shadow-lg text-gray-400 hover:text-blue-500 transition-all">
                  <Share2 className="w-6 h-6" />
                </button>
              </div>
              {product.prescription_required && (
                <div className="absolute top-8 left-8 bg-red-500 text-white px-6 py-2 rounded-full font-bold text-sm flex items-center gap-2 shadow-lg shadow-red-500/20">
                  <AlertCircle className="w-5 h-5" /> PRESCRIPTION REQUIRED
                </div>
              )}
            </div>

            {/* Content Section */}
            <div className="p-8 lg:p-16 flex flex-col">
              <div className="mb-8">
                <span className="inline-block bg-primary/10 text-primary px-4 py-1.5 rounded-full text-sm font-bold mb-4">
                  {product.category}
                </span>
                <h1 className="text-4xl lg:text-5xl font-bold text-dark mb-4 leading-tight">
                  {product.name}
                </h1>
                <div className="flex items-center gap-4 mb-6">
                  <span className="text-4xl font-bold text-primary">GHS {product.price.toFixed(2)}</span>
                  <span className="text-gray-400 line-through text-xl">GHS {(product.price * 1.2).toFixed(2)}</span>
                </div>
                <p className="text-gray-500 text-lg leading-relaxed mb-8">
                  {product.description}
                </p>
              </div>

              {/* Quantity Selector */}
              <div className="flex items-center gap-6 mb-10">
                <div className="flex items-center bg-gray-50 rounded-2xl p-2 border border-gray-200">
                  <button
                    onClick={() => setQuantity(Math.max(1, quantity - 1))}
                    className="p-3 hover:bg-white rounded-xl transition-all text-gray-500 shadow-sm"
                  >
                    <Minus className="w-5 h-5" />
                  </button>
                  <span className="w-16 text-center text-2xl font-bold text-dark">{quantity}</span>
                  <button
                    onClick={() => setQuantity(quantity + 1)}
                    className="p-3 hover:bg-white rounded-xl transition-all text-gray-500 shadow-sm"
                  >
                    <Plus className="w-5 h-5" />
                  </button>
                </div>
                <button
                  onClick={() => addToCart(product, quantity)}
                  className="flex-1 bg-dark text-white py-5 rounded-2xl font-bold text-xl flex items-center justify-center gap-4 hover:bg-primary transition-all shadow-2xl shadow-dark/20 group"
                >
                  <ShoppingCart className="w-6 h-6 group-hover:scale-110 transition-transform" />
                  Add to Cart
                </button>
              </div>

              {/* Features/Trust Badges */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mt-auto">
                <div className="flex items-center gap-4 p-4 bg-gray-50 rounded-2xl border border-gray-100">
                  <div className="bg-primary/10 p-3 rounded-xl">
                    <ShieldCheck className="w-6 h-6 text-primary" />
                  </div>
                  <div>
                    <p className="text-sm font-bold text-dark">100% Genuine</p>
                    <p className="text-xs text-gray-500">Certified Pharmacy</p>
                  </div>
                </div>
                <div className="flex items-center gap-4 p-4 bg-gray-50 rounded-2xl border border-gray-100">
                  <div className="bg-primary/10 p-3 rounded-xl">
                    <Truck className="w-6 h-6 text-primary" />
                  </div>
                  <div>
                    <p className="text-sm font-bold text-dark">Fast Delivery</p>
                    <p className="text-xs text-gray-500">Same day in Accra</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Additional Info */}
        <div className="mt-12 grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 bg-white p-10 rounded-[40px] shadow-sm border border-gray-100">
            <h2 className="text-2xl font-bold text-dark mb-6">Product Information</h2>
            <div className="prose prose-blue max-w-none text-gray-500 leading-relaxed">
              <p className="mb-4">
                This product is sourced from authorized pharmaceutical distributors in Ghana. It has been stored under optimal conditions to maintain its efficacy and safety.
              </p>
              <h3 className="text-dark font-bold text-lg mb-2">Usage Instructions:</h3>
              <p className="mb-4">
                Please follow the dosage instructions provided by your healthcare professional or as indicated on the product packaging. If symptoms persist, consult a doctor immediately.
              </p>
              <h3 className="text-dark font-bold text-lg mb-2">Storage:</h3>
              <p>
                Store in a cool, dry place away from direct sunlight. Keep out of reach of children.
              </p>
            </div>
          </div>
          <div className="bg-dark p-10 rounded-[40px] text-white shadow-xl relative overflow-hidden">
            <div className="absolute top-0 right-0 w-32 h-32 bg-primary/10 rounded-full -translate-y-1/2 translate-x-1/2" />
            <Clock className="w-12 h-12 text-primary mb-6" />
            <h2 className="text-2xl font-bold mb-4">Need it urgently?</h2>
            <p className="text-gray-300 mb-8 leading-relaxed">
              We offer express delivery within Accra. Get your medicines in as little as 30 minutes.
            </p>
            <Link to="/contact" className="inline-block bg-primary text-white px-8 py-3 rounded-xl font-bold hover:bg-opacity-90 transition-all">
              Contact Pharmacist
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
