import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { collection, addDoc, serverTimestamp } from 'firebase/firestore';
import { db } from '../firebase';
import { useCart, useAuth } from '../App';
import { Trash2, Plus, Minus, ArrowRight, ShoppingBag, CreditCard, Smartphone, Truck, Upload, AlertCircle, X, Clock } from 'lucide-react';
import { toast } from 'sonner';
import { usePaystackPayment } from 'react-paystack';

export default function Cart() {
  const { cart, removeFromCart, updateQuantity, total, clearCart } = useCart();
  const { user, login } = useAuth();
  const navigate = useNavigate();
  const [step, setStep] = useState<'cart' | 'checkout'>('cart');
  const [isUploading, setIsUploading] = useState(false);
  const [prescriptionUrl, setPrescriptionUrl] = useState<string | null>(null);

  // Checkout form
  const [checkoutData, setCheckoutData] = useState({
    address: user?.address || '',
    phone: user?.phone || '',
    paymentMethod: 'Mobile Money' as 'Mobile Money' | 'Card' | 'Pay on delivery'
  });

  const config = {
    reference: (new Date()).getTime().toString(),
    email: user?.email || '',
    amount: Math.round(total * 100), // Amount in pesewas
    publicKey: import.meta.env.VITE_PAYSTACK_PUBLIC_KEY || '',
    currency: 'GHS',
    metadata: {
      custom_fields: [
        {
          display_name: "Phone Number",
          variable_name: "phone_number",
          value: checkoutData.phone
        }
      ]
    }
  };

  const initializePayment = usePaystackPayment(config);

  const placeOrder = async (paymentStatus: string, paymentRef?: string) => {
    try {
      const orderData = {
        user_id: user?.id,
        products: cart,
        total_price: total,
        status: paymentStatus === 'paid' ? 'processing' : 'pending',
        payment_method: checkoutData.paymentMethod,
        payment_status: paymentStatus,
        payment_reference: paymentRef || null,
        delivery_address: checkoutData.address,
        prescription_url: prescriptionUrl,
        prescription_status: needsPrescription ? 'pending' : 'not_required',
        createdAt: serverTimestamp()
      };

      await addDoc(collection(db, 'orders'), orderData);
      clearCart();
      toast.success('Order placed successfully!');
      navigate('/');
    } catch (error) {
      toast.error('Failed to place order');
    }
  };

  const needsPrescription = cart.some(item => {
    // Check if any item in the cart requires a prescription
    return item.prescription_required;
  });

  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setIsUploading(true);
    // Simulate upload to storage
    setTimeout(() => {
      setPrescriptionUrl('https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?auto=format&fit=crop&q=80&w=400');
      setIsUploading(false);
      toast.success('Prescription uploaded successfully');
    }, 1500);
  };

  const handleCheckout = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!user) {
      login();
      return;
    }

    if (!checkoutData.address || !checkoutData.phone) {
      toast.error('Please provide delivery address and phone number');
      return;
    }

    if (needsPrescription && !prescriptionUrl) {
      toast.error('Please upload a prescription for your medicines');
      return;
    }

    if (checkoutData.paymentMethod === 'Pay on delivery') {
      await placeOrder('unpaid');
    } else {
      if (!import.meta.env.VITE_PAYSTACK_PUBLIC_KEY) {
        toast.error('Payment system is not configured. Please use Pay on Delivery.');
        return;
      }
      initializePayment({
        onSuccess: (reference: any) => {
          placeOrder('paid', reference.reference);
        },
        onClose: () => {
          toast.error('Payment cancelled');
        }
      });
    }
  };

  if (cart.length === 0) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50 px-4">
        <div className="text-center max-w-md">
          <div className="bg-white p-10 rounded-3xl shadow-xl border border-gray-100 mb-8">
            <ShoppingBag className="w-20 h-20 text-gray-200 mx-auto mb-6" />
            <h2 className="text-3xl font-bold text-dark mb-4">Your cart is empty</h2>
            <p className="text-gray-500 mb-8 text-lg">Looks like you haven't added any medicines to your cart yet.</p>
            <Link to="/shop" className="inline-block bg-dark text-white px-10 py-4 rounded-xl font-bold text-lg hover:bg-primary transition-all shadow-xl shadow-dark/10">
              Start Shopping
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="py-12 bg-gray-50 min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row gap-12">
          {/* Main Content */}
          <div className="flex-grow space-y-8">
            {step === 'cart' ? (
              <div className="bg-white rounded-3xl shadow-sm border border-gray-100 overflow-hidden">
                <div className="p-8 border-b border-gray-100 flex justify-between items-center">
                  <h1 className="text-3xl font-bold text-dark">Shopping Cart</h1>
                  <span className="text-gray-500 font-medium">{cart.length} items</span>
                </div>
                <div className="divide-y divide-gray-100">
                  {cart.map(item => (
                    <div key={item.productId} className="p-8 flex items-center gap-6">
                      <img src={item.image} className="w-24 h-24 rounded-2xl object-cover border border-gray-100" alt={item.name} />
                      <div className="flex-1">
                        <h3 className="text-xl font-bold text-dark mb-1">{item.name}</h3>
                        <p className="text-primary font-bold text-lg">GHS {item.price.toFixed(2)}</p>
                      </div>
                      <div className="flex items-center bg-gray-50 rounded-xl p-1 border border-gray-200">
                        <button
                          onClick={() => updateQuantity(item.productId, item.quantity - 1)}
                          className="p-2 hover:bg-white rounded-lg transition-colors text-gray-500"
                        >
                          <Minus className="w-4 h-4" />
                        </button>
                        <span className="w-10 text-center font-bold text-dark">{item.quantity}</span>
                        <button
                          onClick={() => updateQuantity(item.productId, item.quantity + 1)}
                          className="p-2 hover:bg-white rounded-lg transition-colors text-gray-500"
                        >
                          <Plus className="w-4 h-4" />
                        </button>
                      </div>
                      <div className="text-right min-w-[100px]">
                        <p className="text-xl font-bold text-dark">GHS {(item.price * item.quantity).toFixed(2)}</p>
                        <button
                          onClick={() => removeFromCart(item.productId)}
                          className="text-red-500 hover:text-red-600 p-2 mt-2 transition-colors"
                        >
                          <Trash2 className="w-5 h-5" />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ) : (
              <div className="space-y-8">
                <div className="bg-white rounded-3xl shadow-sm border border-gray-100 p-8">
                  <h2 className="text-2xl font-bold text-dark mb-8 flex items-center gap-3">
                    <Truck className="w-7 h-7 text-primary" /> Delivery Information
                  </h2>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    <div className="space-y-2">
                      <label className="text-sm font-bold text-gray-600">Delivery Address</label>
                      <textarea
                        required
                        rows={3}
                        value={checkoutData.address}
                        onChange={e => setCheckoutData({ ...checkoutData, address: e.target.value })}
                        placeholder="House No, Street Name, Area, Accra"
                        className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-primary/20 transition-all"
                      />
                    </div>
                    <div className="space-y-2">
                      <label className="text-sm font-bold text-gray-600">Phone Number</label>
                      <input
                        required
                        type="tel"
                        value={checkoutData.phone}
                        onChange={e => setCheckoutData({ ...checkoutData, phone: e.target.value })}
                        placeholder="+233 XX XXX XXXX"
                        className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-primary/20 transition-all"
                      />
                    </div>
                  </div>
                </div>

                <div className="bg-white rounded-3xl shadow-sm border border-gray-100 p-8">
                  <h2 className="text-2xl font-bold text-dark mb-8 flex items-center gap-3">
                    <CreditCard className="w-7 h-7 text-primary" /> Payment Method
                  </h2>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                    {[
                      { id: 'Mobile Money', icon: Smartphone, label: 'Mobile Money' },
                      { id: 'Card', icon: CreditCard, label: 'Debit/Credit Card' },
                      { id: 'Pay on delivery', icon: Truck, label: 'Pay on Delivery' }
                    ].map(method => (
                      <button
                        key={method.id}
                        onClick={() => setCheckoutData({ ...checkoutData, paymentMethod: method.id as any })}
                        className={`p-6 rounded-2xl border-2 transition-all text-left flex flex-col gap-4 ${
                          checkoutData.paymentMethod === method.id
                            ? 'border-primary bg-primary/5'
                            : 'border-gray-100 hover:border-gray-200'
                        }`}
                      >
                        <method.icon className={`w-8 h-8 ${checkoutData.paymentMethod === method.id ? 'text-primary' : 'text-gray-400'}`} />
                        <span className={`font-bold ${checkoutData.paymentMethod === method.id ? 'text-dark' : 'text-gray-500'}`}>
                          {method.label}
                        </span>
                      </button>
                    ))}
                  </div>
                </div>

                {needsPrescription && (
                  <div className="bg-white rounded-3xl shadow-sm border border-gray-100 p-8">
                    <div className="flex items-start gap-4 mb-8">
                      <div className="bg-red-50 p-3 rounded-xl">
                        <AlertCircle className="w-6 h-6 text-red-500" />
                      </div>
                      <div>
                        <h2 className="text-2xl font-bold text-dark">Prescription Required</h2>
                        <p className="text-gray-500">Some items in your cart require a valid prescription from a doctor.</p>
                      </div>
                    </div>

                    {prescriptionUrl ? (
                      <div className="relative rounded-2xl overflow-hidden border-2 border-primary aspect-video max-w-md">
                        <img src={prescriptionUrl} className="w-full h-full object-cover" alt="Prescription" />
                        <button
                          onClick={() => setPrescriptionUrl(null)}
                          className="absolute top-4 right-4 bg-white p-2 rounded-full shadow-lg text-red-500 hover:bg-red-50 transition-colors"
                        >
                          <X className="w-5 h-5" />
                        </button>
                        <div className="absolute bottom-0 inset-x-0 bg-primary text-white py-2 text-center text-sm font-bold">
                          Prescription Uploaded
                        </div>
                      </div>
                    ) : (
                      <label className="flex flex-col items-center justify-center border-2 border-dashed border-gray-200 rounded-3xl p-12 hover:border-primary hover:bg-primary/5 transition-all cursor-pointer group">
                        <div className="bg-gray-50 p-6 rounded-full group-hover:bg-primary/10 transition-colors mb-4">
                          <Upload className="w-10 h-10 text-gray-400 group-hover:text-primary transition-colors" />
                        </div>
                        <p className="text-xl font-bold text-dark mb-2">Upload Prescription</p>
                        <p className="text-gray-500 text-center">Click or drag and drop your prescription image (JPG, PNG)</p>
                        <input type="file" accept="image/*" className="hidden" onChange={handleFileUpload} />
                        {isUploading && (
                          <div className="mt-4 flex items-center gap-2 text-primary font-bold">
                            <div className="w-4 h-4 border-2 border-primary border-t-transparent rounded-full animate-spin" />
                            Uploading...
                          </div>
                        )}
                      </label>
                    )}
                  </div>
                )}
              </div>
            )}
          </div>

          {/* Sidebar Summary */}
          <div className="lg:w-96">
            <div className="bg-white rounded-3xl shadow-xl border border-gray-100 p-8 sticky top-28">
              <h2 className="text-2xl font-bold text-dark mb-8">Order Summary</h2>
              <div className="space-y-4 mb-8">
                <div className="flex justify-between text-gray-500">
                  <span>Subtotal</span>
                  <span className="font-bold text-dark">GHS {total.toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-gray-500">
                  <span>Delivery Fee</span>
                  <span className="font-bold text-primary">FREE</span>
                </div>
                <div className="flex justify-between text-gray-500">
                  <span>Tax (VAT)</span>
                  <span className="font-bold text-dark">GHS 0.00</span>
                </div>
                <hr className="border-gray-100" />
                <div className="flex justify-between items-center pt-2">
                  <span className="text-lg font-bold text-dark">Total</span>
                  <span className="text-3xl font-bold text-primary">GHS {total.toFixed(2)}</span>
                </div>
              </div>

              {step === 'cart' ? (
                <button
                  onClick={() => setStep('checkout')}
                  className="w-full bg-dark text-white py-5 rounded-2xl font-bold text-lg flex items-center justify-center gap-3 hover:bg-primary transition-all shadow-xl shadow-dark/10 group"
                >
                  Proceed to Checkout
                  <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </button>
              ) : (
                <div className="space-y-4">
                  <button
                    onClick={handleCheckout}
                    className="w-full bg-primary text-white py-5 rounded-2xl font-bold text-lg flex items-center justify-center gap-3 hover:opacity-90 transition-all shadow-xl shadow-primary/20"
                  >
                    Place Order Now
                  </button>
                  <button
                    onClick={() => setStep('cart')}
                    className="w-full bg-gray-100 text-gray-600 py-4 rounded-2xl font-bold hover:bg-gray-200 transition-all"
                  >
                    Back to Cart
                  </button>
                </div>
              )}

              <div className="mt-8 p-4 bg-blue-50 rounded-2xl flex gap-3">
                <Clock className="w-5 h-5 text-dark shrink-0" />
                <p className="text-xs text-dark leading-relaxed">
                  Estimated delivery time: <span className="font-bold">30 - 60 minutes</span> within Accra.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
