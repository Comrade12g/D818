import React, { createContext, useContext, useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Link, useNavigate } from 'react-router-dom';
import { onAuthStateChanged, signInWithPopup, GoogleAuthProvider, signOut, User as FirebaseUser } from 'firebase/auth';
import { doc, getDoc, setDoc } from 'firebase/firestore';
import { auth, db } from './firebase';
import { User, Product, OrderItem } from './types';
import { ShoppingCart, User as UserIcon, Menu, X, Phone, Clock, MapPin, Search, LogIn, LogOut, LayoutDashboard, Pill, Baby, Heart, Thermometer, Sparkles, MessageCircle, Package } from 'lucide-react';
import { Toaster, toast } from 'sonner';
import { motion, AnimatePresence } from 'motion/react';
import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

// Utility for tailwind classes
function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

// Contexts
interface CartContextType {
  cart: OrderItem[];
  addToCart: (product: Product, quantity?: number) => void;
  removeFromCart: (productId: string) => void;
  updateQuantity: (productId: string, quantity: number) => void;
  clearCart: () => void;
  total: number;
}

const CartContext = createContext<CartContextType | undefined>(undefined);

export const useCart = () => {
  const context = useContext(CartContext);
  if (!context) throw new Error('useCart must be used within a CartProvider');
  return context;
};

interface AuthContextType {
  user: User | null;
  loading: boolean;
  login: () => Promise<void>;
  logout: () => Promise<void>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) throw new Error('useAuth must be used within an AuthProvider');
  return context;
};

// Components
const Navbar = () => {
  const { user, login, logout } = useAuth();
  const { cart } = useCart();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const navigate = useNavigate();

  const cartCount = cart.reduce((acc, item) => acc + item.quantity, 0);

  return (
    <nav className="bg-white border-b border-gray-100 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-20 items-center">
          <Link to="/" className="flex items-center">
            <img 
              src="https://storage.googleapis.com/birdview-external-media/antigravity/2aa11be9-dd00-476f-874b-a1142eedcb21/1743077407519-logo.jpg" 
              alt="D818 Chemist Logo" 
              className="h-14 w-auto object-contain"
              referrerPolicy="no-referrer"
            />
          </Link>

          <div className="hidden md:flex items-center gap-8">
            <Link to="/shop" className="text-gray-600 hover:text-primary font-medium transition-colors">Shop</Link>
            <Link to="/services" className="text-gray-600 hover:text-primary font-medium transition-colors">Services</Link>
            <Link to="/about" className="text-gray-600 hover:text-primary font-medium transition-colors">About</Link>
            <Link to="/contact" className="text-gray-600 hover:text-primary font-medium transition-colors">Contact</Link>
          </div>

          <div className="hidden md:flex items-center gap-4">
            <Link to="/cart" className="relative p-2 text-gray-600 hover:text-primary transition-colors">
              <ShoppingCart className="w-6 h-6" />
              {cartCount > 0 && (
                <span className="absolute top-0 right-0 bg-primary text-white text-[10px] font-bold w-5 h-5 rounded-full flex items-center justify-center">
                  {cartCount}
                </span>
              )}
            </Link>
            {user ? (
              <div className="flex items-center gap-4">
                {user.role === 'admin' && (
                  <Link to="/admin" className="p-2 text-gray-600 hover:text-primary transition-colors">
                    <LayoutDashboard className="w-6 h-6" />
                  </Link>
                )}
                <Link to="/orders" className="p-2 text-gray-600 hover:text-primary transition-colors">
                  <Package className="w-6 h-6" />
                </Link>
                <button onClick={logout} className="flex items-center gap-2 text-gray-600 hover:text-red-500 transition-colors">
                  <LogOut className="w-5 h-5" />
                  <span className="font-medium">Logout</span>
                </button>
              </div>
            ) : (
              <button onClick={login} className="flex items-center gap-2 bg-dark text-white px-6 py-2.5 rounded-full font-semibold hover:opacity-90 transition-all shadow-lg shadow-dark/10">
                <LogIn className="w-5 h-5" />
                <span>Login</span>
              </button>
            )}
          </div>

          <div className="md:hidden flex items-center gap-4">
            <Link to="/cart" className="relative p-2 text-gray-600">
              <ShoppingCart className="w-6 h-6" />
              {cartCount > 0 && (
                <span className="absolute top-0 right-0 bg-primary text-white text-[10px] font-bold w-5 h-5 rounded-full flex items-center justify-center">
                  {cartCount}
                </span>
              )}
            </Link>
            <button onClick={() => setIsMenuOpen(!isMenuOpen)} className="p-2 text-gray-600">
              {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-white border-t border-gray-100 overflow-hidden"
          >
            <div className="px-4 py-6 flex flex-col gap-4">
              <Link to="/shop" onClick={() => setIsMenuOpen(false)} className="text-lg font-medium text-gray-600">Shop</Link>
              <Link to="/services" onClick={() => setIsMenuOpen(false)} className="text-lg font-medium text-gray-600">Services</Link>
              <Link to="/about" onClick={() => setIsMenuOpen(false)} className="text-lg font-medium text-gray-600">About</Link>
              <Link to="/contact" onClick={() => setIsMenuOpen(false)} className="text-lg font-medium text-gray-600">Contact</Link>
              <hr className="border-gray-100" />
              {user ? (
                <>
                  {user.role === 'admin' && (
                    <Link to="/admin" onClick={() => setIsMenuOpen(false)} className="text-lg font-medium text-gray-600 flex items-center gap-2">
                      <LayoutDashboard className="w-5 h-5" /> Admin Dashboard
                    </Link>
                  )}
                  <Link to="/orders" onClick={() => setIsMenuOpen(false)} className="text-lg font-medium text-gray-600 flex items-center gap-2">
                    <Package className="w-5 h-5" /> My Orders
                  </Link>
                  <button onClick={() => { logout(); setIsMenuOpen(false); }} className="text-lg font-medium text-red-500 flex items-center gap-2">
                    <LogOut className="w-5 h-5" /> Logout
                  </button>
                </>
              ) : (
                <button onClick={() => { login(); setIsMenuOpen(false); }} className="bg-dark text-white px-6 py-3 rounded-xl font-semibold flex items-center justify-center gap-2">
                  <LogIn className="w-5 h-5" /> Login
                </button>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

const Footer = () => (
  <footer className="bg-dark text-white pt-20 pb-10">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
        <div className="col-span-1 md:col-span-1">
          <Link to="/" className="flex items-center mb-6">
            <img 
              src="https://storage.googleapis.com/birdview-external-media/antigravity/2aa11be9-dd00-476f-874b-a1142eedcb21/1743077407519-logo.jpg" 
              alt="D818 Chemist Logo" 
              className="h-12 w-auto object-contain brightness-0 invert"
              referrerPolicy="no-referrer"
            />
          </Link>
          <p className="text-gray-300 leading-relaxed">
            Your trusted 24/7 chemist in Accra, Ghana. Providing genuine medicines and professional care to our community.
          </p>
        </div>
        <div>
          <h4 className="text-lg font-bold mb-6">Quick Links</h4>
          <ul className="space-y-4 text-gray-300">
            <li><Link to="/shop" className="hover:text-primary transition-colors">Shop Medicines</Link></li>
            <li><Link to="/services" className="hover:text-primary transition-colors">Our Services</Link></li>
            <li><Link to="/about" className="hover:text-primary transition-colors">About Us</Link></li>
            <li><Link to="/contact" className="hover:text-primary transition-colors">Contact Us</Link></li>
          </ul>
        </div>
        <div>
          <h4 className="text-lg font-bold mb-6">Categories</h4>
          <ul className="space-y-4 text-gray-300">
            <li><Link to="/shop?category=Medicines" className="hover:text-primary transition-colors">Medicines</Link></li>
            <li><Link to="/shop?category=Vitamins" className="hover:text-primary transition-colors">Vitamins & Supplements</Link></li>
            <li><Link to="/shop?category=Baby" className="hover:text-primary transition-colors">Baby Care</Link></li>
            <li><Link to="/shop?category=Personal" className="hover:text-primary transition-colors">Personal Care</Link></li>
          </ul>
        </div>
        <div>
          <h4 className="text-lg font-bold mb-6">Contact Info</h4>
          <ul className="space-y-4 text-gray-300">
            <li className="flex items-start gap-3">
              <MapPin className="w-5 h-5 text-primary shrink-0" />
              <span>Teshi - Faase Rd, Accra, Ghana</span>
            </li>
            <li className="flex items-center gap-3">
              <Phone className="w-5 h-5 text-primary shrink-0" />
              <span>+233 24 402 4448</span>
            </li>
            <li className="flex items-center gap-3">
              <Clock className="w-5 h-5 text-primary shrink-0" />
              <span>Open 24/7</span>
            </li>
          </ul>
        </div>
      </div>
      <div className="border-t border-white/10 pt-8 text-center text-gray-400 text-sm">
        <p>&copy; {new Date().getFullYear()} D818 Pharmacy. All rights reserved.</p>
      </div>
    </div>
  </footer>
);

import Home from './pages/Home';
import Shop from './pages/Shop';
import Contact from './pages/Contact';
import Cart from './pages/Cart';
import Admin from './pages/Admin';
import ProductDetail from './pages/ProductDetail';
import Orders from './pages/Orders';
import About from './pages/About';
import Services from './pages/Services';

// Providers
const CartProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [cart, setCart] = useState<OrderItem[]>([]);

  const addToCart = (product: Product, quantity: number = 1) => {
    setCart(prev => {
      const existing = prev.find(item => item.productId === product.id);
      if (existing) {
        return prev.map(item =>
          item.productId === product.id
            ? { ...item, quantity: item.quantity + quantity }
            : item
        );
      }
      return [...prev, {
        productId: product.id,
        name: product.name,
        price: product.price,
        quantity,
        image: product.image,
        prescription_required: product.prescription_required
      }];
    });
    toast.success(`${product.name} added to cart`);
  };

  const removeFromCart = (productId: string) => {
    setCart(prev => prev.filter(item => item.productId !== productId));
  };

  const updateQuantity = (productId: string, quantity: number) => {
    if (quantity < 1) return;
    setCart(prev => prev.map(item =>
      item.productId === productId ? { ...item, quantity } : item
    ));
  };

  const clearCart = () => setCart([]);

  const total = cart.reduce((acc, item) => acc + item.price * item.quantity, 0);

  return (
    <CartContext.Provider value={{ cart, addToCart, removeFromCart, updateQuantity, clearCart, total }}>
      {children}
    </CartContext.Provider>
  );
};

const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (firebaseUser) => {
      if (firebaseUser) {
        const userDoc = await getDoc(doc(db, 'users', firebaseUser.uid));
        if (userDoc.exists()) {
          setUser({ id: firebaseUser.uid, ...userDoc.data() } as User);
        } else {
          const newUser: User = {
            id: firebaseUser.uid,
            name: firebaseUser.displayName || 'User',
            email: firebaseUser.email || '',
            role: 'user',
          };
          await setDoc(doc(db, 'users', firebaseUser.uid), newUser);
          setUser(newUser);
        }
      } else {
        setUser(null);
      }
      setLoading(false);
    });
    return unsubscribe;
  }, []);

  const login = async () => {
    const provider = new GoogleAuthProvider();
    try {
      await signInWithPopup(auth, provider);
      toast.success('Logged in successfully');
    } catch (error) {
      toast.error('Login failed');
    }
  };

  const logout = async () => {
    await signOut(auth);
    toast.success('Logged out successfully');
  };

  return (
    <AuthContext.Provider value={{ user, loading, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

export default function App() {
  return (
    <AuthProvider>
      <CartProvider>
        <Router>
          <div className="min-h-screen flex flex-col font-sans text-gray-900">
            <Navbar />
            <main className="flex-grow">
              <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/shop" element={<Shop />} />
                <Route path="/product/:id" element={<ProductDetail />} />
                <Route path="/contact" element={<Contact />} />
                <Route path="/about" element={<About />} />
                <Route path="/services" element={<Services />} />
                <Route path="/cart" element={<Cart />} />
                <Route path="/admin" element={<Admin />} />
                <Route path="/orders" element={<Orders />} />
              </Routes>
            </main>
            <Footer />
            <Toaster position="top-center" richColors />
            
            {/* WhatsApp Floating Button */}
            <a
              href="https://wa.me/233244024448"
              target="_blank"
              rel="noopener noreferrer"
              className="fixed bottom-8 right-8 z-50 bg-[#25D366] text-white p-4 rounded-full shadow-2xl hover:scale-110 transition-transform flex items-center justify-center group"
              aria-label="Chat on WhatsApp"
            >
              <MessageCircle className="w-8 h-8" />
              <span className="absolute right-full mr-4 bg-white text-gray-900 px-4 py-2 rounded-xl text-sm font-bold shadow-xl opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap pointer-events-none border border-gray-100">
                Chat with Pharmacist
              </span>
            </a>
          </div>
        </Router>
      </CartProvider>
    </AuthProvider>
  );
}
