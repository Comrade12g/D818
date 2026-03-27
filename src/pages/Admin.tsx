import React, { useState, useEffect } from 'react';
import { collection, getDocs, addDoc, updateDoc, deleteDoc, doc, query, orderBy } from 'firebase/firestore';
import { db } from '../firebase';
import { Product, Order, User } from '../types';
import { Plus, Edit2, Trash2, Package, ShoppingBag, Users, CheckCircle, XCircle, Clock, AlertCircle, MapPin, X, Sparkles } from 'lucide-react';
import { toast } from 'sonner';
import { useAuth } from '../App';
import { format } from 'date-fns';

export default function Admin() {
  const { user } = useAuth();
  const [activeTab, setActiveTab] = useState<'products' | 'orders' | 'users'>('products');
  const [products, setProducts] = useState<Product[]>([]);
  const [orders, setOrders] = useState<Order[]>([]);
  const [users, setUsers] = useState<User[]>([]);
  const [loading, setLoading] = useState(true);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingProduct, setEditingProduct] = useState<Product | null>(null);

  // Form state
  const [formData, setFormData] = useState({
    name: '',
    category: 'Medicines',
    price: 0,
    description: '',
    prescription_required: false,
    image: '',
    stock: 0
  });

  useEffect(() => {
    if (user?.role !== 'admin') return;
    fetchData();
  }, [user]);

  const fetchData = async () => {
    setLoading(true);
    try {
      const pSnap = await getDocs(query(collection(db, 'products'), orderBy('name')));
      setProducts(pSnap.docs.map(doc => ({ id: doc.id, ...doc.data() } as Product)));

      const oSnap = await getDocs(query(collection(db, 'orders'), orderBy('createdAt', 'desc')));
      setOrders(oSnap.docs.map(doc => ({ id: doc.id, ...doc.data() } as Order)));

      const uSnap = await getDocs(collection(db, 'users'));
      setUsers(uSnap.docs.map(doc => ({ id: doc.id, ...doc.data() } as User)));
    } catch (error) {
      console.error("Error fetching admin data:", error);
    } finally {
      setLoading(false);
    }
  };

  const handleProductSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      if (editingProduct) {
        await updateDoc(doc(db, 'products', editingProduct.id), formData);
        toast.success('Product updated successfully');
      } else {
        await addDoc(collection(db, 'products'), formData);
        toast.success('Product added successfully');
      }
      setIsModalOpen(false);
      setEditingProduct(null);
      setFormData({ name: '', category: 'Medicines', price: 0, description: '', prescription_required: false, image: '', stock: 0 });
      fetchData();
    } catch (error) {
      toast.error('Failed to save product');
    }
  };

  const handleDeleteProduct = async (id: string) => {
    if (!confirm('Are you sure you want to delete this product?')) return;
    try {
      await deleteDoc(doc(db, 'products', id));
      toast.success('Product deleted');
      fetchData();
    } catch (error) {
      toast.error('Failed to delete product');
    }
  };

  const handleUpdateOrderStatus = async (orderId: string, status: string) => {
    try {
      await updateDoc(doc(db, 'orders', orderId), { status });
      toast.success(`Order status updated to ${status}`);
      fetchData();
    } catch (error) {
      toast.error('Failed to update order status');
    }
  };

  const handleUpdatePrescriptionStatus = async (orderId: string, status: 'approved' | 'rejected') => {
    try {
      await updateDoc(doc(db, 'orders', orderId), { prescription_status: status });
      toast.success(`Prescription ${status}`);
      fetchData();
    } catch (error) {
      toast.error('Failed to update prescription status');
    }
  };

  const seedData = async () => {
    const categories = ["Medicines", "Vitamins & Supplements", "Baby Care", "Personal Care", "Medical Devices"];
    const images = [
      "https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?auto=format&fit=crop&q=80&w=400",
      "https://images.unsplash.com/photo-1550572017-ed950077484d?auto=format&fit=crop&q=80&w=400",
      "https://images.unsplash.com/photo-1616671285410-9a3068697960?auto=format&fit=crop&q=80&w=400",
      "https://images.unsplash.com/photo-1544126592-807daf21565c?auto=format&fit=crop&q=80&w=400",
      "https://images.unsplash.com/photo-1584036561566-baf8f5f1b144?auto=format&fit=crop&q=80&w=400",
      "https://images.unsplash.com/photo-1587854692152-cbe660dbbb88?auto=format&fit=crop&q=80&w=400",
      "https://images.unsplash.com/photo-1512069772995-ec65ed45afd6?auto=format&fit=crop&q=80&w=400",
      "https://images.unsplash.com/photo-1585435557343-3b092031a831?auto=format&fit=crop&q=80&w=400"
    ];

    const medicineNames = ["Amoxicillin", "Paracetamol", "Ibuprofen", "Ciprofloxacin", "Metformin", "Atorvastatin", "Lisinopril", "Amlodipine", "Omeprazole", "Azithromycin"];
    const vitaminNames = ["Vitamin C", "Vitamin D3", "Multivitamin", "Omega-3", "Zinc", "Magnesium", "B-Complex", "Iron", "Calcium", "Biotin"];
    const babyNames = ["Diapers", "Baby Wipes", "Baby Lotion", "Baby Shampoo", "Baby Powder", "Teething Gel", "Baby Formula", "Pacifier", "Baby Bottle", "Nasal Aspirator"];
    const personalNames = ["Hand Sanitizer", "Face Mask", "Sunscreen", "Moisturizer", "Toothpaste", "Mouthwash", "Shampoo", "Conditioner", "Body Wash", "Deodorant"];
    const deviceNames = ["Thermometer", "Blood Pressure Monitor", "Pulse Oximeter", "Glucometer", "Nebulizer", "First Aid Kit", "Bandages", "Surgical Tape", "Face Shield", "Stethoscope"];

    const allNames = [medicineNames, vitaminNames, babyNames, personalNames, deviceNames];

    const sampleProducts = [];
    for (let i = 0; i < 100; i++) {
      const categoryIdx = Math.floor(Math.random() * categories.length);
      const category = categories[categoryIdx];
      const nameList = allNames[categoryIdx];
      const baseName = nameList[Math.floor(Math.random() * nameList.length)];
      const strength = category === "Medicines" ? ` ${[250, 500, 1000][Math.floor(Math.random() * 3)]}mg` : "";
      const packSize = ` - Pack of ${[10, 20, 30, 50, 100][Math.floor(Math.random() * 5)]}`;
      
      sampleProducts.push({
        name: `${baseName}${strength}${packSize} (Batch ${Math.floor(i/10) + 1})`,
        category: category,
        price: parseFloat((Math.random() * 200 + 10).toFixed(2)),
        description: `High-quality ${category.toLowerCase()} product for your healthcare needs. Trusted by professionals.`,
        prescription_required: category === "Medicines" && Math.random() > 0.5,
        image: images[Math.floor(Math.random() * images.length)],
        stock: Math.floor(Math.random() * 500) + 10
      });
    }

    setLoading(true);
    try {
      const batchSize = 20;
      for (let i = 0; i < sampleProducts.length; i += batchSize) {
        const batch = sampleProducts.slice(i, i + batchSize);
        await Promise.all(batch.map(p => addDoc(collection(db, 'products'), p)));
        toast.info(`Seeding progress: ${i + batch.length}%`);
      }
      toast.success('100 products seeded successfully');
      fetchData();
    } catch (error) {
      toast.error('Failed to seed data');
    } finally {
      setLoading(false);
    }
  };

  if (user?.role !== 'admin') {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="text-center">
          <AlertCircle className="w-16 h-16 text-red-500 mx-auto mb-4" />
          <h1 className="text-2xl font-bold text-dark">Access Denied</h1>
          <p className="text-gray-500">You must be an admin to view this page.</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 pt-12 pb-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6 mb-12">
          <div>
            <h1 className="text-4xl font-bold text-dark mb-2">Admin Dashboard</h1>
            <p className="text-gray-500">Manage your pharmacy's products, orders, and users.</p>
          </div>
          <div className="flex bg-white p-1.5 rounded-2xl shadow-sm border border-gray-100">
            <button
              onClick={() => setActiveTab('products')}
              className={`flex items-center gap-2 px-6 py-3 rounded-xl font-bold transition-all ${activeTab === 'products' ? 'bg-dark text-white shadow-lg' : 'text-gray-500 hover:bg-gray-50'}`}
            >
              <Package className="w-5 h-5" /> Products
            </button>
            <button
              onClick={() => setActiveTab('orders')}
              className={`flex items-center gap-2 px-6 py-3 rounded-xl font-bold transition-all ${activeTab === 'orders' ? 'bg-dark text-white shadow-lg' : 'text-gray-500 hover:bg-gray-50'}`}
            >
              <ShoppingBag className="w-5 h-5" /> Orders
            </button>
            <button
              onClick={() => setActiveTab('users')}
              className={`flex items-center gap-2 px-6 py-3 rounded-xl font-bold transition-all ${activeTab === 'users' ? 'bg-dark text-white shadow-lg' : 'text-gray-500 hover:bg-gray-50'}`}
            >
              <Users className="w-5 h-5" /> Users
            </button>
          </div>
        </div>

        {activeTab === 'products' && (
          <div className="bg-white rounded-3xl shadow-sm border border-gray-100 overflow-hidden">
            <div className="p-8 border-b border-gray-100 flex justify-between items-center">
              <h2 className="text-2xl font-bold text-dark">Product Inventory</h2>
              <div className="flex gap-4">
                <button
                  onClick={seedData}
                  className="bg-dark text-white px-6 py-3 rounded-xl font-bold flex items-center gap-2 hover:bg-primary transition-all shadow-lg"
                >
                  <Sparkles className="w-5 h-5" /> {products.length === 0 ? 'Seed Data' : 'Add 100 More'}
                </button>
                {products.length > 0 && (
                  <button
                    onClick={async () => {
                      if (window.confirm('Are you sure you want to delete ALL products?')) {
                        setLoading(true);
                        try {
                          const querySnapshot = await getDocs(collection(db, 'products'));
                          await Promise.all(querySnapshot.docs.map(doc => deleteDoc(doc.ref)));
                          toast.success('All products deleted');
                          fetchData();
                        } catch (error) {
                          toast.error('Failed to delete products');
                        } finally {
                          setLoading(false);
                        }
                      }
                    }}
                    className="bg-red-500 text-white px-6 py-3 rounded-xl font-bold flex items-center gap-2 hover:bg-red-600 transition-all shadow-lg"
                  >
                    <Trash2 className="w-5 h-5" /> Delete All
                  </button>
                )}
                <button
                  onClick={() => { setEditingProduct(null); setFormData({ name: '', category: 'Medicines', price: 0, description: '', prescription_required: false, image: '', stock: 0 }); setIsModalOpen(true); }}
                  className="bg-primary text-white px-6 py-3 rounded-xl font-bold flex items-center gap-2 hover:opacity-90 transition-all shadow-lg shadow-primary/20"
                >
                  <Plus className="w-5 h-5" /> Add Product
                </button>
              </div>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-left">
                <thead className="bg-gray-50 text-gray-500 text-xs font-bold uppercase tracking-wider">
                  <tr>
                    <th className="px-8 py-4">Product</th>
                    <th className="px-8 py-4">Category</th>
                    <th className="px-8 py-4">Price</th>
                    <th className="px-8 py-4">Stock</th>
                    <th className="px-8 py-4">Prescription</th>
                    <th className="px-8 py-4">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100">
                  {products.map(product => (
                    <tr key={product.id} className="hover:bg-gray-50 transition-colors">
                      <td className="px-8 py-6">
                        <div className="flex items-center gap-4">
                          <img src={product.image} className="w-12 h-12 rounded-xl object-cover" alt={product.name} />
                          <span className="font-bold text-dark">{product.name}</span>
                        </div>
                      </td>
                      <td className="px-8 py-6 text-gray-500">{product.category}</td>
                      <td className="px-8 py-6 font-bold text-primary">GHS {product.price.toFixed(2)}</td>
                      <td className="px-8 py-6">
                        <span className={`px-3 py-1 rounded-full text-xs font-bold ${product.stock > 10 ? 'bg-green-100 text-green-600' : 'bg-red-100 text-red-600'}`}>
                          {product.stock} in stock
                        </span>
                      </td>
                      <td className="px-8 py-6">
                        {product.prescription_required ? (
                          <span className="bg-red-100 text-red-600 px-3 py-1 rounded-full text-xs font-bold">Required</span>
                        ) : (
                          <span className="bg-gray-100 text-gray-500 px-3 py-1 rounded-full text-xs font-bold">No</span>
                        )}
                      </td>
                      <td className="px-8 py-6">
                        <div className="flex gap-2">
                          <button
                            onClick={() => { setEditingProduct(product); setFormData(product); setIsModalOpen(true); }}
                            className="p-2 text-blue-500 hover:bg-blue-50 rounded-lg transition-colors"
                          >
                            <Edit2 className="w-5 h-5" />
                          </button>
                          <button
                            onClick={() => handleDeleteProduct(product.id)}
                            className="p-2 text-red-500 hover:bg-red-50 rounded-lg transition-colors"
                          >
                            <Trash2 className="w-5 h-5" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {activeTab === 'orders' && (
          <div className="space-y-6">
            <div className="bg-white p-8 rounded-3xl shadow-sm border border-gray-100 flex justify-between items-center">
              <h2 className="text-2xl font-bold text-dark">Order Management</h2>
              {orders.length > 0 && (
                <button
                  onClick={async () => {
                    if (window.confirm('Are you sure you want to delete ALL orders?')) {
                      setLoading(true);
                      try {
                        const querySnapshot = await getDocs(collection(db, 'orders'));
                        await Promise.all(querySnapshot.docs.map(doc => deleteDoc(doc.ref)));
                        toast.success('All orders deleted');
                        fetchData();
                      } catch (error) {
                        toast.error('Failed to delete orders');
                      } finally {
                        setLoading(false);
                      }
                    }
                  }}
                  className="bg-red-500 text-white px-6 py-3 rounded-xl font-bold flex items-center gap-2 hover:bg-red-600 transition-all shadow-lg"
                >
                  <Trash2 className="w-5 h-5" /> Delete All Orders
                </button>
              )}
            </div>
            {orders.map(order => (
              <div key={order.id} className="bg-white rounded-3xl shadow-sm border border-gray-100 overflow-hidden">
                <div className="p-8 border-b border-gray-100 flex flex-col md:flex-row justify-between gap-6">
                  <div className="flex gap-6">
                    <div className="bg-gray-100 p-4 rounded-2xl h-fit">
                      <ShoppingBag className="w-8 h-8 text-[#1F3A5F]" />
                    </div>
                    <div>
                      <h3 className="text-xl font-bold text-[#1F3A5F] mb-1">Order #{order.id.slice(-6).toUpperCase()}</h3>
                      <p className="text-gray-500 text-sm mb-2">{format(order.createdAt.toDate(), 'PPP p')}</p>
                      <div className="flex flex-wrap gap-2">
                        <span className={`px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider ${
                          order.status === 'delivered' ? 'bg-green-100 text-green-600' :
                          order.status === 'cancelled' ? 'bg-red-100 text-red-600' :
                          'bg-blue-100 text-blue-600'
                        }`}>
                          {order.status}
                        </span>
                        <span className="bg-gray-100 text-gray-600 px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider">
                          {order.payment_method}
                        </span>
                        {order.payment_status && (
                          <span className={`px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider ${
                            order.payment_status === 'paid' ? 'bg-green-100 text-green-600' : 'bg-yellow-100 text-yellow-600'
                          }`}>
                            {order.payment_status}
                          </span>
                        )}
                      </div>
                    </div>
                  </div>
                  <div className="flex flex-col items-end gap-4">
                    <p className="text-3xl font-bold text-[#2ECC71]">GHS {order.total_price.toFixed(2)}</p>
                    <div className="flex gap-2">
                      <select
                        value={order.status}
                        onChange={(e) => handleUpdateOrderStatus(order.id, e.target.value)}
                        className="bg-white border border-gray-200 rounded-xl px-4 py-2 text-sm font-bold outline-none focus:ring-2 focus:ring-[#2ECC71]/20"
                      >
                        <option value="pending">Pending</option>
                        <option value="processing">Processing</option>
                        <option value="shipped">Shipped</option>
                        <option value="delivered">Delivered</option>
                        <option value="cancelled">Cancelled</option>
                      </select>
                    </div>
                  </div>
                </div>
                <div className="p-8 bg-gray-50/50">
                  <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
                    <div>
                      <h4 className="text-sm font-bold text-gray-400 uppercase tracking-widest mb-4">Order Items</h4>
                      <div className="space-y-4">
                        {order.products.map(item => (
                          <div key={item.productId} className="flex items-center gap-4 bg-white p-4 rounded-2xl border border-gray-100">
                            <img src={item.image} className="w-12 h-12 rounded-xl object-cover" alt={item.name} />
                            <div className="flex-1">
                              <p className="font-bold text-dark">{item.name}</p>
                              <p className="text-sm text-gray-500">{item.quantity} x GHS {item.price.toFixed(2)}</p>
                            </div>
                            <p className="font-bold text-dark">GHS {(item.price * item.quantity).toFixed(2)}</p>
                          </div>
                        ))}
                      </div>
                    </div>
                    <div>
                      <h4 className="text-sm font-bold text-gray-400 uppercase tracking-widest mb-4">Delivery Details</h4>
                      <div className="bg-white p-6 rounded-2xl border border-gray-100 space-y-4">
                        <div className="flex items-start gap-3">
                          <MapPin className="w-5 h-5 text-gray-400 shrink-0" />
                          <p className="text-gray-600">{order.delivery_address}</p>
                        </div>
                        {order.prescription_url && (
                          <div className="pt-4 border-t border-gray-100">
                            <div className="flex justify-between items-center mb-4">
                              <p className="text-sm font-bold text-gray-400 uppercase">Prescription Uploaded</p>
                              <span className={`px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider ${
                                order.prescription_status === 'approved' ? 'bg-green-100 text-green-600' :
                                order.prescription_status === 'rejected' ? 'bg-red-100 text-red-600' :
                                'bg-yellow-100 text-yellow-600'
                              }`}>
                                {order.prescription_status}
                              </span>
                            </div>
                            <div className="flex flex-col gap-4">
                              <a href={order.prescription_url} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 text-primary font-bold hover:underline">
                                <AlertCircle className="w-5 h-5" /> View Prescription
                              </a>
                              {order.prescription_status === 'pending' && (
                                <div className="flex gap-2">
                                  <button
                                    onClick={() => handleUpdatePrescriptionStatus(order.id, 'approved')}
                                    className="flex-1 bg-green-500 text-white py-2 rounded-xl text-xs font-bold hover:bg-green-600 transition-all"
                                  >
                                    Approve
                                  </button>
                                  <button
                                    onClick={() => handleUpdatePrescriptionStatus(order.id, 'rejected')}
                                    className="flex-1 bg-red-500 text-white py-2 rounded-xl text-xs font-bold hover:bg-red-600 transition-all"
                                  >
                                    Reject
                                  </button>
                                </div>
                              )}
                            </div>
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        {activeTab === 'users' && (
          <div className="bg-white rounded-3xl shadow-sm border border-gray-100 overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-left">
                <thead className="bg-gray-50 text-gray-500 text-xs font-bold uppercase tracking-wider">
                  <tr>
                    <th className="px-8 py-4">User</th>
                    <th className="px-8 py-4">Email</th>
                    <th className="px-8 py-4">Role</th>
                    <th className="px-8 py-4">Phone</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100">
                  {users.map(u => (
                    <tr key={u.id} className="hover:bg-gray-50 transition-colors">
                      <td className="px-8 py-6 font-bold text-dark">{u.name}</td>
                      <td className="px-8 py-6 text-gray-500">{u.email}</td>
                      <td className="px-8 py-6">
                        <span className={`px-3 py-1 rounded-full text-xs font-bold ${u.role === 'admin' ? 'bg-purple-100 text-purple-600' : 'bg-gray-100 text-gray-600'}`}>
                          {u.role}
                        </span>
                      </td>
                      <td className="px-8 py-6 text-gray-500">{u.phone || 'N/A'}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}
      </div>

      {/* Product Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
          <div className="bg-white rounded-3xl w-full max-w-2xl max-h-[90vh] overflow-y-auto shadow-2xl">
            <div className="p-8 border-b border-gray-100 flex justify-between items-center sticky top-0 bg-white z-10">
              <h2 className="text-2xl font-bold text-dark">{editingProduct ? 'Edit Product' : 'Add New Product'}</h2>
              <button onClick={() => setIsModalOpen(false)} className="p-2 hover:bg-gray-100 rounded-full transition-colors">
                <X className="w-6 h-6 text-gray-400" />
              </button>
            </div>
            <form onSubmit={handleProductSubmit} className="p-8 space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-sm font-bold text-gray-600">Product Name</label>
                  <input
                    required
                    type="text"
                    value={formData.name}
                    onChange={e => setFormData({ ...formData, name: e.target.value })}
                    className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-primary/20 transition-all"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-bold text-gray-600">Category</label>
                  <select
                    value={formData.category}
                    onChange={e => setFormData({ ...formData, category: e.target.value as any })}
                    className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-primary/20 transition-all"
                  >
                    {['Medicines', 'Vitamins & Supplements', 'Baby Care', 'Personal Care', 'Medical Devices'].map(c => (
                      <option key={c} value={c}>{c}</option>
                    ))}
                  </select>
                </div>
              </div>
              <div className="space-y-2">
                <label className="text-sm font-bold text-gray-600">Description</label>
                <textarea
                  required
                  rows={3}
                  value={formData.description}
                  onChange={e => setFormData({ ...formData, description: e.target.value })}
                  className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-primary/20 transition-all"
                />
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-sm font-bold text-gray-600">Price (GHS)</label>
                  <input
                    required
                    type="number"
                    step="0.01"
                    value={formData.price}
                    onChange={e => setFormData({ ...formData, price: parseFloat(e.target.value) })}
                    className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-primary/20 transition-all"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-bold text-gray-600">Stock Quantity</label>
                  <input
                    required
                    type="number"
                    value={formData.stock}
                    onChange={e => setFormData({ ...formData, stock: parseInt(e.target.value) })}
                    className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-primary/20 transition-all"
                  />
                </div>
              </div>
              <div className="space-y-2">
                <label className="text-sm font-bold text-gray-600">Image URL</label>
                <input
                  required
                  type="url"
                  value={formData.image}
                  onChange={e => setFormData({ ...formData, image: e.target.value })}
                  className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-primary/20 transition-all"
                />
              </div>
              <div className="flex items-center gap-3 bg-gray-50 p-4 rounded-2xl border border-gray-200">
                <input
                  type="checkbox"
                  id="prescription_required"
                  checked={formData.prescription_required}
                  onChange={e => setFormData({ ...formData, prescription_required: e.target.checked })}
                  className="w-5 h-5 rounded text-primary focus:ring-primary"
                />
                <label htmlFor="prescription_required" className="font-bold text-dark">Requires Prescription</label>
              </div>
              <div className="flex gap-4 pt-4">
                <button
                  type="button"
                  onClick={() => setIsModalOpen(false)}
                  className="flex-1 bg-gray-100 text-gray-600 py-4 rounded-xl font-bold hover:bg-gray-200 transition-all"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="flex-1 bg-dark text-white py-4 rounded-xl font-bold hover:opacity-90 transition-all shadow-xl shadow-dark/10"
                >
                  {editingProduct ? 'Update Product' : 'Add Product'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
