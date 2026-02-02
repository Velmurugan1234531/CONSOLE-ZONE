"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
    ShoppingBag,
    Filter,
    Gamepad2,
    Monitor,
    Cpu,
    Gamepad,
    Search,
    ChevronRight,
    ArrowRight,
    Star,
    ShieldCheck,
    Truck
} from "lucide-react";
import { Product } from "@/types";
import { getProducts } from "@/services/products";
import { formatCurrency } from "@/utils/format";
import Link from "next/link";
import { useCart } from "@/context/cart-context";
import { usePageSEO } from "@/hooks/use-seo";
import { BackgroundSlideshow } from "@/components/ui/BackgroundSlideshow";

const categories = [
    { id: 'All', icon: <ShoppingBag size={18} /> },
    { id: 'PS5', icon: <Gamepad2 size={18} /> },
    { id: 'Xbox', icon: <Gamepad size={18} /> },
    { id: 'PS4', icon: <Gamepad2 size={18} /> },
    { id: 'VR', icon: <Monitor size={18} /> },
    { id: 'Accessory', icon: <Monitor size={18} /> },
];

export default function BuyPage() {
    usePageSEO('buy');
    const { addItem } = useCart();
    const [products, setProducts] = useState<Product[]>([]);
    const [loading, setLoading] = useState(true);
    const [selectedCategory, setSelectedCategory] = useState('All');
    const [searchQuery, setSearchQuery] = useState("");

    useEffect(() => {
        const loadProducts = async () => {
            setLoading(true);
            try {
                const data = await getProducts('buy');
                setProducts(data);
            } catch (error) {
                console.error("Failed to load products:", error);
            } finally {
                setLoading(false);
            }
        };
        loadProducts();
    }, []);

    const filteredProducts = products.filter(p => {
        const matchesCategory = selectedCategory === 'All' || p.category === selectedCategory;
        const matchesSearch = p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
            p.description?.toLowerCase().includes(searchQuery.toLowerCase());
        return matchesCategory && matchesSearch;
    });

    return (
        <div className="min-h-screen relative bg-[#050505] text-white">
            <BackgroundSlideshow page="buy" />
            <div className="min-h-screen text-white pt-24 pb-20">
                {/* Hero Section */}
                <section className="relative px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto mb-16">
                    <div className="absolute top-0 right-0 -translate-y-1/2 w-96 h-96 bg-[#A855F7]/20 blur-[120px] rounded-full pointer-events-none" />

                    <div className="relative z-10 text-center space-y-6 py-12">
                        <motion.h1
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            className="text-5xl md:text-7xl font-black uppercase tracking-tighter italic"
                        >
                            OWN THE <span className="text-[#A855F7] drop-shadow-[0_0_15px_rgba(168,85,247,0.5)]">ULTIMATE</span> GEAR
                        </motion.h1>
                        <motion.p
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.1 }}
                            className="text-gray-400 font-mono text-sm uppercase tracking-[0.2em] max-w-2xl mx-auto"
                        >
                            Premium pre-owned and brand new consoles, games, and accessories.
                            Certified quality. Elite performance.
                        </motion.p>
                    </div>
                </section>

                {/* Filter & Search Bar */}
                <section className="px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto mb-12">
                    <div className="flex flex-col md:flex-row gap-6 items-center justify-between bg-[#0A0A0A] p-4 rounded-3xl border border-white/5 backdrop-blur-xl">
                        {/* Category Filter */}
                        <div className="flex gap-2 overflow-x-auto pb-2 md:pb-0 no-scrollbar w-full md:w-auto">
                            {categories.map((cat) => (
                                <button
                                    key={cat.id}
                                    onClick={() => setSelectedCategory(cat.id)}
                                    className={`px-6 py-3 rounded-2xl font-black text-xs uppercase tracking-widest transition-all flex items-center gap-2 whitespace-nowrap ${selectedCategory === cat.id
                                        ? 'bg-[#A855F7] text-white shadow-[0_0_20px_rgba(168,85,247,0.4)]'
                                        : 'bg-white/5 text-gray-400 hover:bg-white/10 hover:text-white'
                                        }`}
                                >
                                    {cat.icon}
                                    {cat.id}
                                </button>
                            ))}
                        </div>

                        {/* Search Field */}
                        <div className="relative w-full md:w-96">
                            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500" size={18} />
                            <input
                                type="text"
                                placeholder="SEARCH GEAR..."
                                value={searchQuery}
                                onChange={(e) => setSearchQuery(e.target.value)}
                                className="w-full bg-white/5 border border-white/10 rounded-2xl py-3 pl-12 pr-4 text-sm font-bold placeholder:text-gray-600 focus:outline-none focus:border-[#A855F7]/50 focus:ring-1 focus:ring-[#A855F7]/50 transition-all uppercase tracking-widest"
                            />
                        </div>
                    </div>
                </section>

                {/* Product Grid */}
                <section className="px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
                    {loading ? (
                        <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-8">
                            {[1, 2, 3, 4, 5, 6, 7, 8].map(i => (
                                <div key={i} className="aspect-[4/5] bg-white/5 rounded-3xl animate-pulse" />
                            ))}
                        </div>
                    ) : filteredProducts.length > 0 ? (
                        <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-8">
                            {filteredProducts.map((product, idx) => (
                                <motion.div
                                    key={product.id}
                                    initial={{ opacity: 0, y: 20 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    transition={{ delay: idx * 0.05 }}
                                    className="group bg-[#0A0A0A] border border-white/10 rounded-3xl overflow-hidden hover:border-[#A855F7]/50 transition-all duration-500 hover:scale-[1.02] hover:shadow-[0_0_40px_rgba(168,85,247,0.1)] flex flex-col"
                                >
                                    {/* Image Container */}
                                    <div className="relative aspect-square overflow-hidden bg-black/40">
                                        <img
                                            src={product.images?.[0] || "/images/products/ps5.png"}
                                            alt={product.name}
                                            className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                                        />
                                        <div className="absolute top-4 right-4 bg-black/60 backdrop-blur-md px-3 py-1 rounded-full border border-white/10">
                                            <span className="text-[10px] font-black uppercase tracking-widest text-[#A855F7]">
                                                {product.status === 'available' ? 'INSTOCK' : 'UNAVAILABLE'}
                                            </span>
                                        </div>
                                        <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent opacity-60" />
                                    </div>

                                    {/* Content */}
                                    <div className="p-6 space-y-4 flex-1 flex flex-col">
                                        <div className="space-y-1">
                                            <div className="text-[10px] font-black text-[#A855F7] uppercase tracking-[0.2em]">{product.category}</div>
                                            <h3 className="text-xl font-bold uppercase tracking-tight group-hover:text-[#A855F7] transition-colors">{product.name}</h3>
                                        </div>

                                        <div className="flex items-center gap-4 text-gray-500 text-[10px] font-bold uppercase tracking-widest">
                                            <div className="flex items-center gap-1">
                                                <ShieldCheck size={12} className="text-[#A855F7]" />
                                                Certifed
                                            </div>
                                            <div className="flex items-center gap-1">
                                                <Truck size={12} className="text-[#A855F7]" />
                                                Fast Shipping
                                            </div>
                                        </div>

                                        <div className="pt-4 mt-auto border-t border-white/5 flex items-center justify-between">
                                            <div className="text-2xl font-black italic">{formatCurrency(product.price)}</div>
                                            <button
                                                className="w-12 h-12 bg-[#A855F7] rounded-2xl flex items-center justify-center hover:bg-white hover:text-black transition-all shadow-lg shadow-[#A855F7]/20 group/btn active:scale-90"
                                                onClick={() => {
                                                    addItem({
                                                        id: product.id,
                                                        name: product.name,
                                                        price: product.price,
                                                        image: product.images?.[0] || "/images/products/ps5.png",
                                                        quantity: 1
                                                    });
                                                }}
                                            >
                                                <ShoppingBag size={20} className="group-hover/btn:scale-110 transition-transform" />
                                            </button>
                                        </div>
                                    </div>
                                </motion.div>
                            ))}
                        </div>
                    ) : (
                        <div className="text-center py-24 space-y-6">
                            <div className="w-24 h-24 bg-white/5 border border-white/10 rounded-full flex items-center justify-center mx-auto">
                                <ShoppingBag className="text-gray-600" size={40} />
                            </div>
                            <div className="space-y-2">
                                <h3 className="text-2xl font-bold uppercase italic">No Gear Found</h3>
                                <p className="text-gray-500 font-mono text-xs uppercase tracking-widest">Adjust your mission parameters or check back later.</p>
                            </div>
                            <button
                                onClick={() => { setSelectedCategory('All'); setSearchQuery(""); }}
                                className="bg-[#A855F7] text-white px-8 py-3 rounded-full font-black text-xs uppercase tracking-widest hover:bg-white hover:text-black transition-all"
                            >
                                RESET FILTERS
                            </button>
                        </div>
                    )}
                </section>

                {/* Why Console Zone? */}
                <section className="px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto mt-32">
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-12 border-t border-white/10 pt-20">
                        <div className="space-y-4">
                            <div className="w-12 h-12 bg-[#A855F7]/10 rounded-2xl flex items-center justify-center border border-[#A855F7]/20">
                                <ShieldCheck className="text-[#A855F7]" size={24} />
                            </div>
                            <h4 className="text-xl font-bold uppercase tracking-tight">Triple-Checked Quality</h4>
                            <p className="text-gray-500 text-sm leading-relaxed">Every console and game undergoes a rigorous 21-point software and hardware inspection before listing.</p>
                        </div>
                        <div className="space-y-4">
                            <div className="w-12 h-12 bg-[#A855F7]/10 rounded-2xl flex items-center justify-center border border-[#A855F7]/20">
                                <Star className="text-[#A855F7]" size={24} />
                            </div>
                            <h4 className="text-xl font-bold uppercase tracking-tight">Buy Back Guarantee</h4>
                            <p className="text-gray-500 text-sm leading-relaxed">Done with the game? We guarantee a fixed buy-back price so you never lose value on your library.</p>
                        </div>
                        <div className="space-y-4">
                            <div className="w-12 h-12 bg-[#A855F7]/10 rounded-2xl flex items-center justify-center border border-[#A855F7]/20">
                                <Truck className="text-[#A855F7]" size={24} />
                            </div>
                            <h4 className="text-xl font-bold uppercase tracking-tight">Express Delivery</h4>
                            <p className="text-gray-500 text-sm leading-relaxed">Orders placed before 2 PM are dispatched same-day with premium tracking across major metros.</p>
                        </div>
                    </div>
                </section>
            </div>
        </div>
    );
}

