"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
    Tag,
    Truck,
    ShieldCheck,
    Search,
    Trash2,
    CheckCircle2,
    AlertCircle,
    ChevronRight,
    ArrowRight,
    Loader2,
    Package,
    MapPin,
    Wallet
} from "lucide-react";
import { formatCurrency } from "@/utils/format";
import { usePageSEO } from "@/hooks/use-seo";
import { BackgroundSlideshow } from "@/components/ui/BackgroundSlideshow";

interface SellItem {
    id: string;
    name: string;
    category: string;
    basePrice: number;
    image: string;
}

const SELLABLE_ITEMS: SellItem[] = [
    { id: 's1', name: "PlayStation 5 Console (Disc)", category: "Console", basePrice: 32000, image: "/images/products/ps5.png" },
    { id: 's2', name: "PlayStation 5 Console (Digital)", category: "Console", basePrice: 28000, image: "/images/products/ps5.png" },
    { id: 's3', name: "Xbox Series X Console", category: "Console", basePrice: 30000, image: "/images/products/xbox.png" },
    { id: 's4', name: "Nintendo Switch (OLED)", category: "Handheld", basePrice: 15000, image: "/images/products/switch-oled.png" },
    { id: 's5', name: "DualSense Wireless Controller", category: "Accessory", basePrice: 3500, image: "/images/products/dualsense.png" },
    { id: 's6', name: "DualShock 4 Controller", category: "Accessory", basePrice: 1800, image: "/images/products/dualsense.png" },
];

const SUPPORTED_PINCODES = [600020, 560001, 400001, 110001, 700001, 500001]; // Dummy supported metros

export default function SellPage() {
    usePageSEO('sell');
    const [sellCart, setSellCart] = useState<SellItem[]>([]);
    const [searchQuery, setSearchQuery] = useState("");
    const [pincode, setPincode] = useState("");
    const [isPincodeChecked, setIsPincodeChecked] = useState(false);
    const [isServiceable, setIsServiceable] = useState(false);
    const [step, setStep] = useState(1);
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [isSuccess, setIsSuccess] = useState(false);

    const totalValue = sellCart.reduce((sum, item) => sum + item.basePrice, 0);

    const addToCart = (item: SellItem) => {
        if (!sellCart.find(i => i.id === item.id)) {
            setSellCart([...sellCart, item]);
        }
    };

    const removeFromCart = (id: string) => {
        setSellCart(sellCart.filter(item => item.id !== id));
    };

    const checkPincode = () => {
        const pin = parseInt(pincode);
        const serviceable = SUPPORTED_PINCODES.some(p => Math.floor(p / 1000) === Math.floor(pin / 1000));
        setIsServiceable(serviceable);
        setIsPincodeChecked(true);
    };

    const handleFinalSubmit = async () => {
        setIsSubmitting(true);
        // Simulate API call
        await new Promise(resolve => setTimeout(resolve, 2000));
        setIsSubmitting(false);
        setIsSuccess(true);
    };

    const filteredItems = SELLABLE_ITEMS.filter(item =>
        item.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        item.category.toLowerCase().includes(searchQuery.toLowerCase())
    );

    if (isSuccess) {
        return (
            <div className="min-h-screen bg-[#050505] text-white pt-32 pb-20 px-4">
                <motion.div
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="max-w-md mx-auto bg-[#0A0A0A] border border-[#A855F7]/30 rounded-3xl p-8 text-center space-y-6 shadow-[0_0_50px_rgba(168,85,247,0.15)]"
                >
                    <div className="w-20 h-20 bg-[#A855F7]/20 rounded-full flex items-center justify-center mx-auto border border-[#A855F7]/30">
                        <CheckCircle2 size={40} className="text-[#A855F7]" />
                    </div>
                    <div className="space-y-2">
                        <h2 className="text-3xl font-black uppercase italic">Pickup Scheduled!</h2>
                        <p className="text-gray-500 text-sm font-mono uppercase tracking-widest">Our agent will contact you within 24 hours for verification and payout initiation.</p>
                    </div>
                    <button
                        onClick={() => window.location.reload()}
                        className="w-full py-4 bg-[#A855F7] text-white font-black uppercase tracking-[0.2em] rounded-2xl hover:bg-white hover:text-black transition-all"
                    >
                        DONE
                    </button>
                </motion.div>
            </div>
        );
    }

    return (
        <div className="min-h-screen relative bg-[#050505] text-white">
            <BackgroundSlideshow page="sell" />
            <div className="min-h-screen text-white pt-24 pb-20">
                {/* Header */}
                <section className="px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto mb-16">
                    <div className="text-center space-y-6">
                        <motion.h1
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            className="text-5xl md:text-7xl font-black uppercase tracking-tighter italic"
                        >
                            CASH FOR <span className="text-[#A855F7] drop-shadow-[0_0_15px_rgba(168,85,247,0.5)]">CLUTTER</span>
                        </motion.h1>
                        <motion.p
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.1 }}
                            className="text-gray-400 font-mono text-sm uppercase tracking-[0.2em] max-w-2xl mx-auto"
                        >
                            Get instant valuation for your pre-owned consoles and controllers.
                            Free doorstep pickup. Zero hassle payouts.
                        </motion.p>
                    </div>
                </section>

                <div className="px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12">
                    {/* Left Side: Item Selection */}
                    <div className="lg:col-span-8 space-y-8">
                        {/* Search & Pincode Checker */}
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <div className="relative">
                                <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500" size={18} />
                                <input
                                    type="text"
                                    placeholder="WHAT ARE YOU SELLING? (E.G. PS5, XBOX...)"
                                    value={searchQuery}
                                    onChange={(e) => setSearchQuery(e.target.value)}
                                    className="w-full bg-[#0A0A0A] border border-white/10 rounded-2xl py-4 pl-12 pr-4 text-sm font-bold placeholder:text-gray-600 focus:outline-none focus:border-[#A855F7]/50 transition-all uppercase tracking-widest"
                                />
                            </div>
                            <div className="relative flex gap-2">
                                <MapPin className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500" size={18} />
                                <input
                                    type="text"
                                    placeholder="ENTER PINCODE"
                                    value={pincode}
                                    onChange={(e) => setPincode(e.target.value.replace(/\D/g, '').slice(0, 6))}
                                    className="flex-1 bg-[#0A0A0A] border border-white/10 rounded-2xl py-4 pl-12 pr-4 text-sm font-bold placeholder:text-gray-600 focus:outline-none focus:border-[#A855F7]/50 transition-all uppercase tracking-widest"
                                />
                                <button
                                    onClick={checkPincode}
                                    className="bg-white/5 hover:bg-[#A855F7] px-6 rounded-2xl border border-white/10 transition-all font-black text-[10px] uppercase tracking-widest"
                                >
                                    CHECK
                                </button>
                            </div>
                        </div>

                        {/* Serviceability Alert */}
                        <AnimatePresence>
                            {isPincodeChecked && (
                                <motion.div
                                    initial={{ opacity: 0, height: 0 }}
                                    animate={{ opacity: 1, height: 'auto' }}
                                    exit={{ opacity: 0, height: 0 }}
                                    className={`p-4 rounded-2xl border flex items-center gap-4 ${isServiceable ? 'bg-green-500/10 border-green-500/30' : 'bg-red-500/10 border-red-500/30'}`}
                                >
                                    {isServiceable ? <CheckCircle2 className="text-green-500" size={20} /> : <AlertCircle className="text-red-500" size={20} />}
                                    <div className="text-xs font-bold uppercase tracking-widest">
                                        {isServiceable
                                            ? "Good News! Doorstep pickup is available at your location."
                                            : "Bummer. We don't offer doorstep pickup at this location yet. You can still ship it to us!"}
                                    </div>
                                </motion.div>
                            )}
                        </AnimatePresence>

                        {/* Results Grid */}
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                            {filteredItems.map(item => (
                                <motion.div
                                    key={item.id}
                                    className="bg-[#0A0A0A] border border-white/5 rounded-2xl p-4 flex items-center gap-4 hover:border-[#A855F7]/30 transition-all group"
                                >
                                    <div className="w-16 h-16 rounded-xl overflow-hidden bg-black/40">
                                        <img src={item.image} alt={item.name} className="w-full h-full object-cover grayscale transition-all group-hover:grayscale-0" />
                                    </div>
                                    <div className="flex-1 min-w-0">
                                        <div className="text-[9px] font-black text-[#A855F7] uppercase tracking-tighter">{item.category}</div>
                                        <h3 className="text-sm font-bold text-white truncate uppercase tracking-tight">{item.name}</h3>
                                        <div className="text-xs font-black text-gray-500 mt-1">UP TO {formatCurrency(item.basePrice)}</div>
                                    </div>
                                    <button
                                        onClick={() => addToCart(item)}
                                        className="w-10 h-10 bg-white/5 hover:bg-[#A855F7] rounded-xl flex items-center justify-center transition-all group-hover:shadow-[0_0_15px_rgba(168,85,247,0.3)]"
                                    >
                                        <Tag size={18} />
                                    </button>
                                </motion.div>
                            ))}
                        </div>
                    </div>

                    {/* Right Side: Sell Cart */}
                    <div className="lg:col-span-4">
                        <div className="bg-[#0A0A0A] border border-white/10 rounded-3xl p-6 sticky top-24 space-y-6 shadow-2xl">
                            <div className="flex justify-between items-center border-b border-white/5 pb-4">
                                <h2 className="text-xl font-black uppercase tracking-tighter flex items-center gap-2 italic">
                                    SELL <span className="text-[#A855F7]">CART</span>
                                    <span className="text-[10px] bg-[#A855F7]/20 px-2 py-0.5 rounded-full not-italic tracking-normal">{sellCart.length}</span>
                                </h2>
                                {sellCart.length > 0 && (
                                    <button onClick={() => setSellCart([])} className="text-gray-600 hover:text-red-500 transition-colors">
                                        <Trash2 size={16} />
                                    </button>
                                )}
                            </div>

                            <div className="space-y-4 max-h-96 overflow-y-auto pr-2 no-scrollbar">
                                {sellCart.length > 0 ? (
                                    sellCart.map(item => (
                                        <motion.div
                                            key={item.id}
                                            initial={{ opacity: 0, x: 20 }}
                                            animate={{ opacity: 1, x: 0 }}
                                            className="flex items-center gap-3 bg-white/5 p-3 rounded-2xl border border-white/5"
                                        >
                                            <div className="w-10 h-10 rounded-lg overflow-hidden bg-black/40 shrink-0">
                                                <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
                                            </div>
                                            <div className="flex-1 min-w-0">
                                                <div className="text-[10px] font-bold text-white truncate uppercase">{item.name}</div>
                                                <div className="text-[9px] font-black text-[#A855F7]">{formatCurrency(item.basePrice)}</div>
                                            </div>
                                            <button onClick={() => removeFromCart(item.id)} className="text-gray-500 hover:text-red-500 transition-colors">
                                                <Trash2 size={14} />
                                            </button>
                                        </motion.div>
                                    ))
                                ) : (
                                    <div className="text-center py-12 space-y-4">
                                        <Package size={40} className="mx-auto text-gray-700" />
                                        <p className="text-gray-500 text-[10px] uppercase font-black tracking-widest">Cart is looking empty, gamer.</p>
                                    </div>
                                )}
                            </div>

                            {sellCart.length > 0 && (
                                <div className="space-y-6 pt-6 border-t border-white/5">
                                    <div className="flex justify-between items-end">
                                        <div>
                                            <div className="text-[10px] text-gray-500 font-black uppercase tracking-widest">Estimated Value</div>
                                            <div className="text-3xl font-black italic text-[#A855F7] drop-shadow-[0_0_10px_rgba(168,85,247,0.3)]">{formatCurrency(totalValue)}</div>
                                        </div>
                                        <div className="text-right">
                                            <div className="text-[8px] bg-green-500/20 text-green-500 px-2 py-0.5 rounded border border-green-500/20 font-black tracking-tighter uppercase">Instant Payout</div>
                                        </div>
                                    </div>

                                    <div className="space-y-3">
                                        <div className="flex items-center gap-2 text-[9px] text-gray-500 font-bold uppercase">
                                            <ShieldCheck size={12} className="text-[#A855F7]" />
                                            Prices are subject to physical verification
                                        </div>
                                        <button
                                            onClick={handleFinalSubmit}
                                            disabled={isSubmitting || !isServiceable}
                                            className="w-full py-4 bg-[#A855F7] hover:bg-[#9333EA] text-white font-black uppercase tracking-[0.2em] rounded-2xl transition-all shadow-lg shadow-[#A855F7]/20 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
                                        >
                                            {isSubmitting ? <><Loader2 className="animate-spin" size={18} /> INITIATING...</> : <>GET QUOTE & PICKUP <ChevronRight size={18} /></>}
                                        </button>
                                        {!isServiceable && isPincodeChecked && (
                                            <p className="text-[8px] text-red-500 text-center font-bold uppercase tracking-widest">Pickup not available for this Pincode</p>
                                        )}
                                    </div>
                                </div>
                            )}
                        </div>
                    </div>
                </div>

                {/* Steps Section */}
                <section className="px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto mt-32">
                    <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
                        {[
                            { icon: <Search />, title: "Request Quote", desc: "Select your gear and get an instant value estimate." },
                            { icon: <ShieldCheck />, title: "Verification", desc: "Our agent verifies the product condition at your doorstep." },
                            { icon: <Truck />, title: "Pickup", desc: "Free pickup from your home at your preferred time." },
                            { icon: <Wallet />, title: "Instant Payment", desc: "Get paid instantly via UPI or Bank Transfer after verification." },
                        ].map((step, i) => (
                            <div key={i} className="bg-[#0A0A0A] p-8 rounded-3xl border border-white/5 space-y-4 hover:border-[#A855F7]/30 transition-all">
                                <div className="w-12 h-12 bg-[#A855F7]/10 rounded-2xl flex items-center justify-center border border-[#A855F7]/20 text-[#A855F7]">
                                    {step.icon}
                                </div>
                                <h3 className="text-xl font-bold uppercase tracking-tight">{step.title}</h3>
                                <p className="text-gray-500 text-sm leading-relaxed">{step.desc}</p>
                            </div>
                        ))}
                    </div>
                </section>
            </div>
        </div>
    );
}

