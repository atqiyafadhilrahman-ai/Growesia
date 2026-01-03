
import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Plus, 
  Package, 
  Tag, 
  MoreVertical, 
  Edit3, 
  Trash2, 
  Sparkles, 
  Globe, 
  MessageCircle, 
  Loader2,
  CheckCircle2,
  Image as ImageIcon
} from 'lucide-react';
import { GoogleGenAI } from "@google/genai";

// Fix: Removed non-existent 'Shop' from lucide-react imports
// Always use const ai = new GoogleGenAI({apiKey: process.env.API_KEY});
const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

interface Product {
  id: string;
  name: string;
  price: number;
  stock: number;
  description: string;
  channels: string[];
  image: string;
}

const ProductManagement = () => {
  const [products, setProducts] = useState<Product[]>([
    { id: '1', name: 'Seblak Iga Mercon', price: 35000, stock: 45, description: 'Seblak dengan topping iga empuk dan bumbu mercon super pedas.', channels: ['website', 'whatsapp', 'offline'], image: 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=400' },
    { id: '2', name: 'Es Teh Manis Jumbo', price: 5000, stock: 120, description: 'Segarnya teh asli dengan gula murni ukuran jumbo.', channels: ['offline'], image: 'https://images.unsplash.com/photo-1556679343-c7306c1976bc?w=400' },
  ]);

  const [isAdding, setIsAdding] = useState(false);
  const [isGenerating, setIsGenerating] = useState(false);
  const [newProduct, setNewProduct] = useState({ name: '', price: '', stock: '', description: '', channels: ['offline'] });

  const handleGenerateDescription = async () => {
    if (!newProduct.name) return;
    setIsGenerating(true);
    try {
      const response = await ai.models.generateContent({
        model: 'gemini-3-flash-preview',
        contents: `Buat deskripsi produk yang menggugah selera dan singkat untuk: ${newProduct.name}. Gunakan Bahasa Indonesia yang ramah.`,
      });
      setNewProduct(prev => ({ ...prev, description: response.text || '' }));
    } catch (error) {
      console.error(error);
    } finally {
      setIsGenerating(false);
    }
  };

  const addProduct = () => {
    const p: Product = {
      id: Date.now().toString(),
      name: newProduct.name,
      price: Number(newProduct.price),
      stock: Number(newProduct.stock),
      description: newProduct.description,
      channels: newProduct.channels,
      image: 'https://images.unsplash.com/photo-1512152272829-e3139592d56f?w=400' // Placeholder
    };
    setProducts([p, ...products]);
    setIsAdding(false);
    setNewProduct({ name: '', price: '', stock: '', description: '', channels: ['offline'] });
  };

  return (
    <div className="space-y-8 animate-in fade-in duration-700">
      <div className="flex justify-between items-end">
        <div>
          <h2 className="text-3xl font-black text-gray-900 dark:text-white">Produk & Inventori</h2>
          <p className="text-gray-500">Kelola stok dan harga produk Anda di semua saluran jualan.</p>
        </div>
        <button 
          onClick={() => setIsAdding(true)}
          className="px-6 py-3 bg-blue-600 text-white font-bold rounded-2xl flex items-center gap-2 shadow-xl shadow-blue-500/30 hover:bg-blue-700 transition"
        >
          <Plus size={20} /> Tambah Produk
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {products.map((product) => (
          <motion.div 
            key={product.id}
            layoutId={product.id}
            className="bg-white dark:bg-slate-900 rounded-[2rem] border border-gray-100 dark:border-slate-800 p-4 shadow-sm group hover:shadow-xl transition-all"
          >
            <div className="relative aspect-square rounded-2xl overflow-hidden mb-4">
              <img src={product.image} alt={product.name} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
              <div className="absolute top-3 right-3">
                <button className="p-2 bg-white/90 dark:bg-slate-800/90 backdrop-blur rounded-xl shadow-lg opacity-0 group-hover:opacity-100 transition-opacity">
                  <MoreVertical size={16} />
                </button>
              </div>
            </div>

            <div className="space-y-3 px-2">
              <div className="flex justify-between items-start">
                <h4 className="font-black text-gray-900 dark:text-white text-lg leading-tight">{product.name}</h4>
                <p className="font-black text-blue-600 dark:text-blue-400">Rp {product.price.toLocaleString('id-ID')}</p>
              </div>
              
              <p className="text-xs text-gray-500 dark:text-gray-400 line-clamp-2 italic">"{product.description}"</p>

              <div className="flex items-center gap-4 pt-4 border-t border-gray-50 dark:border-slate-800">
                <div className="flex-1">
                  <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-1">Stok Tersedia</p>
                  <div className="flex items-center gap-2">
                    <div className="flex-1 h-1.5 bg-gray-100 dark:bg-slate-800 rounded-full overflow-hidden">
                      <div className="bg-green-500 h-full w-[60%]" />
                    </div>
                    <span className="text-xs font-bold text-gray-700 dark:text-gray-300">{product.stock}</span>
                  </div>
                </div>
              </div>

              <div className="flex gap-1 pt-2">
                {product.channels.includes('website') && <Globe size={14} className="text-blue-500" />}
                {product.channels.includes('whatsapp') && <MessageCircle size={14} className="text-green-500" />}
                {product.channels.includes('offline') && <Package size={14} className="text-orange-500" />}
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Add Product Modal */}
      <AnimatePresence>
        {isAdding && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
            <motion.div 
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="bg-white dark:bg-slate-900 w-full max-w-lg rounded-[2.5rem] p-8 shadow-2xl space-y-6"
            >
              <h3 className="text-2xl font-black text-gray-900 dark:text-white">Tambah Produk Baru</h3>
              
              <div className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-1">
                    <label className="text-xs font-bold text-gray-400 uppercase">Nama Produk</label>
                    <input 
                      type="text" 
                      className="w-full p-3 bg-gray-50 dark:bg-slate-800 rounded-xl outline-none focus:ring-2 focus:ring-blue-500"
                      value={newProduct.name}
                      onChange={e => setNewProduct({...newProduct, name: e.target.value})}
                    />
                  </div>
                  <div className="space-y-1">
                    <label className="text-xs font-bold text-gray-400 uppercase">Harga (Rp)</label>
                    <input 
                      type="number" 
                      className="w-full p-3 bg-gray-50 dark:bg-slate-800 rounded-xl outline-none focus:ring-2 focus:ring-blue-500"
                      value={newProduct.price}
                      onChange={e => setNewProduct({...newProduct, price: e.target.value})}
                    />
                  </div>
                </div>

                <div className="space-y-1">
                  <div className="flex justify-between items-center mb-1">
                    <label className="text-xs font-bold text-gray-400 uppercase">Deskripsi</label>
                    <button 
                      onClick={handleGenerateDescription}
                      disabled={isGenerating || !newProduct.name}
                      className="text-[10px] font-bold text-orange-500 flex items-center gap-1 hover:text-orange-600 disabled:opacity-30"
                    >
                      {isGenerating ? <Loader2 size={12} className="animate-spin" /> : <Sparkles size={12} />}
                      Buat dengan AI
                    </button>
                  </div>
                  <textarea 
                    className="w-full p-3 bg-gray-50 dark:bg-slate-800 rounded-xl outline-none focus:ring-2 focus:ring-blue-500 h-24 resize-none text-sm"
                    value={newProduct.description}
                    onChange={e => setNewProduct({...newProduct, description: e.target.value})}
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-xs font-bold text-gray-400 uppercase">Stok Awal</label>
                  <input 
                    type="number" 
                    className="w-full p-3 bg-gray-50 dark:bg-slate-800 rounded-xl outline-none focus:ring-2 focus:ring-blue-500"
                    value={newProduct.stock}
                    onChange={e => setNewProduct({...newProduct, stock: e.target.value})}
                  />
                </div>
              </div>

              <div className="flex gap-4 pt-4">
                <button onClick={() => setIsAdding(false)} className="flex-1 py-4 text-gray-500 font-bold hover:bg-gray-50 rounded-2xl transition">Batal</button>
                <button 
                  onClick={addProduct}
                  className="flex-2 px-12 py-4 bg-blue-600 text-white font-bold rounded-2xl shadow-xl shadow-blue-500/20 hover:bg-blue-700 transition"
                >
                  Simpan Produk
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default ProductManagement;
