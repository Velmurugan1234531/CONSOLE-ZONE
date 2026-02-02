"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { VisualsService, VisualSettings } from "@/services/visuals";
import { BuilderRenderer } from "@/components/Builder/BuilderRenderer";
import Link from "next/link";
import { ArrowRight, ShoppingBag, Gamepad2, Gamepad } from "lucide-react";
import { useCart } from "@/context/cart-context";
import { usePageSEO } from "@/hooks/use-seo";
import { BackgroundSlideshow } from "@/components/ui/BackgroundSlideshow";

export default function Home() {
    const { addItem } = useCart();
    const [visualSettings, setVisualSettings] = useState<VisualSettings | null>(null);
    usePageSEO('home');

    useEffect(() => {
        const load = async () => {
            const settings = await VisualsService.getSettings();
            setVisualSettings(settings);
        };
        load();
    }, []);

    const content = visualSettings?.pageContent || {
        home_hero_title: "LEVEL UP YOUR GAMING",
        home_hero_subtitle: "Premium Console Rentals Delivered to Your Doorstep",
        home_cta_primary: "START BROWSING",
        home_cta_secondary: "HOW IT WORKS"
    };

    return (
        <main className="min-h-screen bg-[#050505] overflow-hidden">
            {/* Hero Section */}
            <section className="relative h-screen w-full flex items-center justify-center overflow-hidden">
                <BackgroundSlideshow page="home" />

                <div className="relative z-10 text-center px-4 max-w-5xl mx-auto">
                    {(visualSettings?.layouts?.home?.layers?.length || 0) > 0 ? (
                        <BuilderRenderer
                            elements={visualSettings!.layouts.home.layers}
                            globalDesign={visualSettings!.globalDesign}
                        />
                    ) : (
                        <>
                            <motion.h1
                                initial={{ opacity: 0, y: 30 }}
                                animate={{ opacity: 1, y: 0 }}
                                className="text-6xl md:text-9xl font-black text-white uppercase tracking-tighter italic leading-[0.8] mb-6 flex flex-col items-center"
                            >
                                <span className="block">LEVEL UP</span>
                                <span className="text-[#A855F7] drop-shadow-[0_0_20px_rgba(168,85,247,0.5)] block">YOUR GAMING</span>
                            </motion.h1>
                            <motion.p
                                initial={{ opacity: 0 }}
                                animate={{ opacity: 1 }}
                                transition={{ delay: 0.2 }}
                                className="text-gray-400 text-xl md:text-2xl mb-12 font-light max-w-2xl mx-auto"
                            >
                                {content.home_hero_subtitle}
                            </motion.p>
                            <motion.div
                                initial={{ opacity: 0, y: 30 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: 0.4 }}
                                className="flex flex-col sm:flex-row gap-6 justify-center mt-8"
                            >
                                <Link href="/rental" className="group relative">
                                    <div className="absolute -inset-0.5 bg-[#A855F7] rounded-none skew-x-[-20deg] blur opacity-20 group-hover:opacity-40 transition duration-500"></div>
                                    <button className="relative px-12 py-5 bg-[#A855F7] text-white font-black uppercase tracking-[0.2em] rounded-none skew-x-[-20deg] hover:scale-105 active:scale-95 transition-all shadow-[0_0_30px_rgba(168,85,247,0.3)] flex items-center gap-3">
                                        <span className="skew-x-[20deg] block text-lg font-black">RENTALS</span>
                                        <ArrowRight className="w-6 h-6 skew-x-[20deg]" strokeWidth={3} />
                                    </button>
                                </Link>

                                <Link href="/buy" className="group relative">
                                    <button className="relative px-12 py-5 bg-white/5 border border-white/10 text-white font-black uppercase tracking-[0.2em] rounded-none skew-x-[-20deg] hover:bg-white/10 hover:border-white/20 active:scale-95 transition-all backdrop-blur-sm">
                                        <span className="skew-x-[20deg] block text-lg font-black">SHOPPING</span>
                                    </button>
                                </Link>
                            </motion.div>
                        </>
                    )}
                </div>
            </section>

            {/* Featured Products Section ("Slay Style") */}
            <section className="py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto border-t border-white/5">
                <div className="text-center mb-16">
                    <motion.h2
                        initial={{ opacity: 0, scale: 0.9 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true }}
                        className="text-4xl md:text-6xl font-black text-white italic tracking-tighter uppercase mb-4"
                    >
                        START <span className="text-[#A855F7] drop-shadow-[0_0_15px_rgba(168,85,247,0.5)]">SHOPPING</span>
                    </motion.h2>
                    <div className="h-1 w-20 bg-[#A855F7] mx-auto rounded-full" />
                </div>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-24">
                    {[
                        {
                            id: 'ps5-slim',
                            name: "PlayStation 5 Slim (Disc)",
                            desc: "Experience the latest PS5 Slim with 4K HDR. Perfect for weekend marathons.",
                            price: "2,499",
                            badge1: "RENTAL",
                            badge2: "LIKE NEW",
                            label: "RENT FROM",
                            image: "/images/products/ps5.png"
                        },
                        {
                            id: 'ps5-preowned',
                            name: "PS5 Console (Pre-Owned)",
                            desc: "Meticulously tested pre-owned PS5. Includes 6 months warranty.",
                            price: "42,999",
                            badge1: "PURCHASE",
                            badge2: "GOLD GRADE",
                            label: "BUY FOR",
                            image: "/images/products/ps5.png"
                        },
                        {
                            id: 'spiderman-2',
                            name: "Marvel's Spider-Man 2",
                            desc: "Swing through New York with Peter and Miles. Rent for 7 days.",
                            price: "699",
                            badge1: "RENTAL",
                            badge2: "NEW ONLY",
                            label: "RENT FROM",
                            image: "https://images.unsplash.com/photo-1621259182978-fbf93132d53d?q=80&w=1000" // Temporarily using high quality for Spider-Man if local missing
                        }
                    ].map((item, idx) => (
                        <motion.div
                            key={item.id}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: idx * 0.1 }}
                            className="group bg-[#0A0A0A] border border-white/5 rounded-[2.5rem] overflow-hidden hover:border-[#A855F7]/30 transition-all duration-500 hover:scale-[1.02] flex flex-col p-6 space-y-6"
                        >
                            {/* Image & Featured Badge */}
                            <div className="relative aspect-square w-full bg-[#121212] rounded-[2rem] overflow-hidden flex items-center justify-center p-8">
                                <span className="absolute top-4 left-4 bg-[#A855F7] text-white text-[8px] font-black px-3 py-1 rounded uppercase tracking-[0.2em] shadow-[0_0_15px_rgba(168,85,247,0.5)] z-10">
                                    FEATURED
                                </span>
                                <img
                                    src={item.image}
                                    alt={item.name}
                                    className="w-full h-full object-contain transition-transform duration-700 group-hover:scale-110"
                                />
                                <div className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-black/60 to-transparent" />
                            </div>

                            {/* Content */}
                            <div className="space-y-4 px-2">
                                <div className="space-y-2">
                                    <h3 className="text-xl font-black text-white uppercase tracking-tight leading-tight">
                                        {item.name}
                                    </h3>
                                    <p className="text-gray-500 text-xs leading-relaxed line-clamp-2">
                                        {item.desc}
                                    </p>
                                </div>

                                <div className="flex gap-2">
                                    <span className="text-[9px] font-black uppercase tracking-widest px-3 py-1 rounded border border-white/10 text-gray-400 bg-white/5">
                                        {item.badge1}
                                    </span>
                                    <span className="text-[9px] font-black uppercase tracking-widest px-3 py-1 rounded border border-[#A855F7]/30 text-[#A855F7] bg-[#A855F7]/10">
                                        {item.badge2}
                                    </span>
                                </div>

                                <div className="pt-4 flex items-center justify-between">
                                    <div className="space-y-0.5">
                                        <div className="text-[9px] text-gray-600 font-bold uppercase tracking-widest">{item.label}</div>
                                        <div className="flex items-baseline gap-1">
                                            <span className="text-2xl font-black text-white italic tracking-tighter">₹{item.price}</span>
                                            {item.label.includes('RENT') && <span className="text-[10px] text-gray-600 font-bold uppercase">/wk</span>}
                                        </div>
                                    </div>
                                    <button
                                        onClick={() => addItem({
                                            id: item.id,
                                            name: item.name,
                                            price: parseInt(item.price.replace(/,/g, '')),
                                            image: item.image,
                                            quantity: 1
                                        })}
                                        className="w-12 h-12 bg-white/5 border border-white/10 rounded-2xl flex items-center justify-center hover:bg-[#A855F7] hover:text-white transition-all group/btn cursor-pointer shadow-lg shadow-black/40"
                                    >
                                        <ShoppingBag size={20} className="group-hover/btn:scale-110 transition-transform" />
                                    </button>
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>

                {/* Rental Products Heading */}
                <div className="text-center mb-16">
                    <motion.h2
                        initial={{ opacity: 0, scale: 0.9 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true }}
                        className="text-4xl md:text-6xl font-black text-white italic tracking-tighter uppercase mb-4"
                    >
                        RENTAL <span className="text-[#A855F7] drop-shadow-[0_0_15px_rgba(168,85,247,0.5)]">PRODUCTS</span>
                    </motion.h2>
                    <div className="h-1 w-20 bg-[#A855F7] mx-auto rounded-full" />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {[
                        {
                            id: 'ps5',
                            name: "Sony PlayStation 5",
                            desc: "Unleash new gaming possibilities with the ultra-high speed SSD and haptic feedback.",
                            price: "4,499",
                            badge1: "RENTAL",
                            badge2: "NEXT-GEN",
                            label: "RENT FROM",
                            image: "/images/products/ps5.png"
                        },
                        {
                            id: 'ps4',
                            name: "Sony PlayStation 4",
                            desc: "Incredible games, non-stop entertainment. The best value in gaming today.",
                            price: "2,499",
                            badge1: "RENTAL",
                            badge2: "VALUE",
                            label: "RENT FROM",
                            image: "/images/products/ps5.png"
                        },
                        {
                            id: 'xbox',
                            name: "Xbox Series X",
                            desc: "The fastest, most powerful Xbox ever. Built for a console generation that puts you at its center.",
                            price: "3,999",
                            badge1: "RENTAL",
                            badge2: "ELITE",
                            label: "RENT FROM",
                            image: "/images/products/xbox.png"
                        }
                    ].map((item, idx) => (
                        <motion.div
                            key={item.id}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: idx * 0.1 }}
                            className="group bg-[#0A0A0A] border border-white/5 rounded-[2.5rem] overflow-hidden hover:border-[#A855F7]/30 transition-all duration-500 hover:scale-[1.02] flex flex-col p-6 space-y-6"
                        >
                            {/* Image & Icon (Using Icon as Featured Badge replacement) */}
                            <div className="relative aspect-square w-full bg-[#121212] rounded-[2rem] overflow-hidden flex items-center justify-center p-8">
                                <div className="absolute top-4 left-4 z-10">
                                    {item.id === 'ps5' ? (
                                        <div className="w-8 h-8 rounded-lg bg-[#A855F7]/20 flex items-center justify-center text-[#A855F7]"><Gamepad2 size={16} /></div>
                                    ) : item.id === 'ps4' ? (
                                        <div className="w-8 h-8 rounded-lg bg-blue-500/20 flex items-center justify-center text-blue-500"><Gamepad2 size={16} /></div>
                                    ) : (
                                        <div className="w-8 h-8 rounded-lg bg-green-500/20 flex items-center justify-center text-green-500"><Gamepad size={16} /></div>
                                    )}
                                </div>
                                <img
                                    src={item.image}
                                    alt={item.name}
                                    className="w-full h-full object-contain transition-transform duration-700 group-hover:scale-110"
                                />
                                <div className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-black/60 to-transparent" />
                            </div>

                            {/* Content */}
                            <div className="space-y-4 px-2">
                                <div className="space-y-2">
                                    <h3 className="text-xl font-black text-white uppercase tracking-tight leading-tight">
                                        {item.name}
                                    </h3>
                                    <p className="text-gray-500 text-xs leading-relaxed line-clamp-2">
                                        {item.desc}
                                    </p>
                                </div>

                                <div className="flex gap-2">
                                    <span className="text-[9px] font-black uppercase tracking-widest px-3 py-1 rounded border border-white/10 text-gray-400 bg-white/5">
                                        {item.badge1}
                                    </span>
                                    <span className={`text-[9px] font-black uppercase tracking-widest px-3 py-1 rounded border opacity-70 ${item.badge2 === 'NEXT-GEN' ? 'border-[#A855F7]/30 text-[#A855F7] bg-[#A855F7]/10' :
                                        item.badge2 === 'VALUE' ? 'border-blue-500/30 text-blue-500 bg-blue-500/10' :
                                            'border-green-500/30 text-green-500 bg-green-500/10'
                                        }`}>
                                        {item.badge2}
                                    </span>
                                </div>

                                <div className="pt-4 flex items-center justify-between">
                                    <div className="space-y-0.5">
                                        <div className="text-[9px] text-gray-600 font-bold uppercase tracking-widest">{item.label}</div>
                                        <div className="flex items-baseline gap-1">
                                            <span className="text-2xl font-black text-white italic tracking-tighter">₹{item.price}</span>
                                            <span className="text-[10px] text-gray-600 font-bold uppercase">/wk</span>
                                        </div>
                                    </div>
                                    <Link
                                        href={`/rent/${item.id}`}
                                        className="w-12 h-12 bg-white/5 border border-white/10 rounded-2xl flex items-center justify-center hover:bg-[#A855F7] hover:text-white transition-all group/btn cursor-pointer shadow-lg shadow-black/40"
                                    >
                                        <ArrowRight size={20} className="group-hover/btn:scale-110 transition-transform" />
                                    </Link>
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </section>
        </main>
    );
}
