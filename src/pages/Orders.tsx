import React, { useState, useEffect } from 'react';
import { collection, query, where, orderBy, onSnapshot } from 'firebase/firestore';
import { db } from '../firebase';
import { useAuth } from '../App';
import { Order } from '../types';
import { format } from 'date-fns';
import { motion } from 'motion/react';
import { ShoppingBag, Package, Truck, CheckCircle, Clock, AlertCircle, ChevronRight, MapPin, CreditCard } from 'lucide-react';
import { Link } from 'react-router-dom';

const OrderStatusTracker = ({ status }: { status: Order['status'] }) => {
  const steps = [
    { id: 'pending', label: 'Pending', icon: Clock },
    { id: 'processing', label: 'Processing', icon: Package },
    { id: 'shipped', label: 'Shipped', icon: Truck },
    { id: 'delivered', label: 'Delivered', icon: CheckCircle },
  ];

  const currentStepIndex = steps.findIndex(step => step.id === status);
  const isCancelled = status === 'cancelled';

  if (isCancelled) {
    return (
      <div className="flex items-center gap-3 text-red-500 bg-red-50 px-4 py-2 rounded-xl border border-red-100">
        <AlertCircle className="w-5 h-5" />
        <span className="font-bold uppercase tracking-wider text-xs">Order Cancelled</span>
      </div>
    );
  }

  return (
    <div className="w-full py-6">
      <div className="relative flex justify-between">
        {/* Progress Line */}
        <div className="absolute top-5 left-0 w-full h-0.5 bg-gray-100 -z-10" />
        <div 
          className="absolute top-5 left-0 h-0.5 bg-primary transition-all duration-500 -z-10" 
          style={{ width: `${(currentStepIndex / (steps.length - 1)) * 100}%` }}
        />

        {steps.map((step, index) => {
          const Icon = step.icon;
          const isActive = index <= currentStepIndex;
          const isCurrent = index === currentStepIndex;

          return (
            <div key={step.id} className="flex flex-col items-center gap-2">
              <div className={`w-10 h-10 rounded-full flex items-center justify-center transition-all duration-300 ${
                isActive ? 'bg-primary text-white shadow-lg shadow-primary/20' : 'bg-white text-gray-300 border-2 border-gray-100'
              } ${isCurrent ? 'ring-4 ring-primary/20 scale-110' : ''}`}>
                <Icon className="w-5 h-5" />
              </div>
              <span className={`text-[10px] font-bold uppercase tracking-wider ${
                isActive ? 'text-dark' : 'text-gray-400'
              }`}>
                {step.label}
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default function Orders() {
  const { user } = useAuth();
  const [orders, setOrders] = useState<Order[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!user) return;

    const q = query(
      collection(db, 'orders'),
      where('user_id', '==', user.id),
      orderBy('createdAt', 'desc')
    );

    const unsubscribe = onSnapshot(q, (snapshot) => {
      const ordersData = snapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data()
      })) as Order[];
      setOrders(ordersData);
      setLoading(false);
    }, (error) => {
      console.error("Error fetching orders:", error);
      setLoading(false);
    });

    return () => unsubscribe();
  }, [user]);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="w-12 h-12 border-4 border-primary border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  if (orders.length === 0) {
    return (
      <div className="min-h-screen bg-gray-50 py-24 px-4">
        <div className="max-w-md mx-auto text-center">
          <div className="bg-white p-12 rounded-3xl shadow-xl border border-gray-100">
            <ShoppingBag className="w-20 h-20 text-gray-200 mx-auto mb-6" />
            <h2 className="text-3xl font-bold text-dark mb-4">No orders yet</h2>
            <p className="text-gray-500 mb-8">You haven't placed any orders with us yet. Start shopping to see your orders here!</p>
            <Link to="/shop" className="inline-block bg-primary text-white px-10 py-4 rounded-xl font-bold text-lg hover:opacity-90 transition-all shadow-xl shadow-primary/20">
              Go to Shop
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto">
        <div className="flex items-center justify-between mb-12">
          <div>
            <h1 className="text-4xl font-black text-dark mb-2">My Orders</h1>
            <p className="text-gray-500">Track and manage your recent orders</p>
          </div>
          <div className="bg-white px-6 py-3 rounded-2xl shadow-sm border border-gray-100 flex items-center gap-3">
            <div className="w-3 h-3 bg-primary rounded-full animate-pulse" />
            <span className="font-bold text-dark text-sm">{orders.length} Orders Found</span>
          </div>
        </div>

        <div className="space-y-8">
          {orders.map((order, index) => (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              key={order.id}
              className="bg-white rounded-3xl shadow-sm border border-gray-100 overflow-hidden group hover:shadow-xl hover:shadow-dark/5 transition-all duration-500"
            >
              {/* Order Header */}
              <div className="p-8 border-b border-gray-100 flex flex-col md:flex-row justify-between gap-6 bg-gray-50/30">
                <div className="flex gap-6">
                  <div className="bg-white p-4 rounded-2xl shadow-sm border border-gray-100 h-fit">
                    <ShoppingBag className="w-8 h-8 text-primary" />
                  </div>
                  <div>
                    <div className="flex items-center gap-3 mb-1">
                      <h3 className="text-xl font-bold text-dark">Order #{order.id.slice(-6).toUpperCase()}</h3>
                      <ChevronRight className="w-4 h-4 text-gray-300" />
                    </div>
                    <p className="text-gray-500 text-sm font-medium">
                      {format(order.createdAt.toDate(), 'PPP p')}
                    </p>
                  </div>
                </div>
                <div className="flex flex-col items-end gap-2">
                  <p className="text-3xl font-black text-primary">GHS {order.total_price.toFixed(2)}</p>
                  <div className="flex items-center gap-2 text-xs font-bold text-gray-400 uppercase tracking-widest">
                    <CreditCard className="w-4 h-4" />
                    {order.payment_method}
                  </div>
                </div>
              </div>

              {/* Status Tracker */}
              <div className="px-8 py-4 border-b border-gray-100">
                <OrderStatusTracker status={order.status} />
              </div>

              {/* Order Details */}
              <div className="p-8 grid grid-cols-1 lg:grid-cols-2 gap-12">
                <div>
                  <h4 className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-6">Order Items</h4>
                  <div className="space-y-4">
                    {order.products.map(item => (
                      <div key={item.productId} className="flex items-center gap-4 group/item">
                        <div className="relative w-16 h-16 rounded-2xl overflow-hidden border border-gray-100 shrink-0">
                          <img src={item.image} className="w-full h-full object-cover group-hover/item:scale-110 transition-transform duration-500" alt={item.name} />
                          <div className="absolute top-0 right-0 bg-dark text-white text-[10px] font-bold px-2 py-1 rounded-bl-xl">
                            x{item.quantity}
                          </div>
                        </div>
                        <div className="flex-1 min-w-0">
                          <p className="font-bold text-dark truncate">{item.name}</p>
                          <p className="text-sm text-gray-500">GHS {item.price.toFixed(2)} each</p>
                        </div>
                        <p className="font-bold text-dark">GHS {(item.price * item.quantity).toFixed(2)}</p>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="space-y-8">
                  <div>
                    <h4 className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-4">Delivery Address</h4>
                    <div className="bg-gray-50 p-6 rounded-2xl border border-gray-100 flex items-start gap-4">
                      <div className="bg-white p-2 rounded-lg shadow-sm">
                        <MapPin className="w-5 h-5 text-primary" />
                      </div>
                      <p className="text-gray-600 text-sm leading-relaxed">{order.delivery_address}</p>
                    </div>
                  </div>

                  {order.prescription_url && (
                    <div>
                      <h4 className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-4">Prescription Status</h4>
                      <div className={`p-6 rounded-2xl border flex items-center justify-between ${
                        order.prescription_status === 'approved' ? 'bg-green-50 border-green-100' :
                        order.prescription_status === 'rejected' ? 'bg-red-50 border-red-100' :
                        'bg-yellow-50 border-yellow-100'
                      }`}>
                        <div className="flex items-center gap-4">
                          <div className={`p-2 rounded-lg shadow-sm bg-white ${
                            order.prescription_status === 'approved' ? 'text-green-500' :
                            order.prescription_status === 'rejected' ? 'text-red-500' :
                            'text-yellow-500'
                          }`}>
                            <AlertCircle className="w-5 h-5" />
                          </div>
                          <div>
                            <p className="font-bold text-dark capitalize">{order.prescription_status}</p>
                            <p className="text-xs text-gray-500">Verified by Pharmacist</p>
                          </div>
                        </div>
                        <a 
                          href={order.prescription_url} 
                          target="_blank" 
                          rel="noreferrer" 
                          className="text-xs font-bold text-primary hover:underline"
                        >
                          View Document
                        </a>
                      </div>
                    </div>
                  )}
                </div>
              </div>

              {/* Footer Action */}
              <div className="px-8 py-4 bg-gray-50/30 border-t border-gray-100 flex justify-between items-center">
                <p className="text-xs text-gray-400 font-medium italic">
                  Need help with this order? <Link to="/contact" className="text-primary hover:underline not-italic font-bold">Contact Support</Link>
                </p>
                {order.status === 'delivered' && (
                  <Link to="/shop" className="text-sm font-bold text-primary hover:underline flex items-center gap-2">
                    Order Again <ChevronRight className="w-4 h-4" />
                  </Link>
                )}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}
