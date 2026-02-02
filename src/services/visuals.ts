
const IS_CLIENT = typeof window !== 'undefined';
const KEY = 'VISUAL_SETTINGS';

export interface CustomPage {
    id: string;
    title: string;
    slug: string;
    content: string;
    layout: 'default' | 'narrow' | 'landing';
    published: boolean;
}

export interface VisualStyles {
    desktop: any;
    tablet?: any;
    mobile?: any;
    hover?: any;
}

export interface AnimationSettings {
    type: 'none' | 'fade' | 'slide' | 'zoom' | 'bounce' | 'rotate';
    direction?: 'up' | 'down' | 'left' | 'right';
    duration: number;
    delay: number;
    iteration: 'once' | 'infinite';
}

export interface VisualElement {
    id: string;
    type: 'text' | 'image' | 'button' | 'container' | 'product_grid' | 'video' | 'dynamic' | 'section' | 'spacer' | 'divider';
    label: string;
    props: Record<string, any>;
    styles: VisualStyles;
    children?: VisualElement[];
    animation?: AnimationSettings;
    locked?: boolean;
    hidden?: boolean;
}

export interface BackgroundEffects {
    imageOpacity: number;      // 0-100
    overlayDarkness: number;   // 0-100
    blurIntensity: number;     // 0-10
}

export interface PageLayout {
    pageId: string;
    layers: VisualElement[];
    background?: BackgroundEffects;
}

export interface GlobalDesign {
    colors: {
        primary: string;
        secondary: string;
        accent: string;
        background: string;
        surface: string;
    };
    typography: {
        display: string;
        body: string;
    };
}

export interface FooterSettings {
    address: string;
    phone: string;
    email: string;
    supportHours: string;
    socialLinks: {
        facebook: string;
        twitter: string;
        instagram: string;
        youtube: string;
    };
    copyrightText: string;
}

export interface VisualSettings {
    mediaGallery: string[];
    pageBackgrounds: Record<string, string[]>;
    consoleBackgrounds: {
        ps5?: string[];
        ps4?: string[];
        xbox?: string[];
    };
    globalLighting: number;
    backgroundEffects: BackgroundEffects;
    branding: {
        siteName: string;
        tagline: string;
        accentColor: string;
    };
    globalDesign: GlobalDesign;
    layout: {
        headerStyle: 'modern' | 'glass' | 'minimal';
        footerEnabled: boolean;
        containerWidth: 'standard' | 'wide' | 'full';
    };
    footer: FooterSettings;
    pageContent: Record<string, string>;
    customPages: CustomPage[];
    layouts: Record<string, PageLayout>; // pageId -> Layout map
}

const DEFAULT_SETTINGS: VisualSettings = {
    mediaGallery: [
        "https://images.unsplash.com/photo-1538481199705-c710c4e965fc?auto=format&fit=crop&q=80",
        "https://images.unsplash.com/photo-1605901309584-818e25960b8f?auto=format&fit=crop&q=80",
        "https://images.unsplash.com/photo-1542751371-adc38448a05e?auto=format&fit=crop&q=80",
        "https://images.unsplash.com/photo-1511512578047-dfb367046420?auto=format&fit=crop&q=80",
        "https://images.unsplash.com/photo-1493711662062-fa541adb3fc8?auto=format&fit=crop&q=80"
    ],
    pageBackgrounds: {
        home: [
            "/images/backgrounds/bg-1.jpg",
            "/images/backgrounds/bg-2.jpg",
            "/images/backgrounds/bg-3.jpg",
            "/images/backgrounds/bg-4.jpg",
            "/images/backgrounds/bg-5.jpg",
            "/images/backgrounds/bg-6.jpg",
            "/images/backgrounds/bg-7.jpg",
            "/images/backgrounds/bg-8.jpg",
            "/images/backgrounds/bg-9.jpg"
        ],
        buy: ["/images/backgrounds/bg-2.jpg"],
        sell: ["/images/backgrounds/bg-3.jpg"],
        services: ["/images/backgrounds/bg-4.jpg"]
    },
    consoleBackgrounds: {},
    globalLighting: 95,
    backgroundEffects: {
        imageOpacity: 100,      // Full brightness
        overlayDarkness: 30,    // 30% overlay
        blurIntensity: 1        // 1px blur
    },
    branding: {
        siteName: "CONSOLE ZONE",
        tagline: "The Ultimate Gaming Rental Experience",
        accentColor: "#8B5CF6"
    },
    globalDesign: {
        colors: {
            primary: "#A855F7",
            secondary: "#06B6D4",
            accent: "#39ff14",
            background: "#050505",
            surface: "#0a0a0a"
        },
        typography: {
            display: "Inter, sans-serif",
            body: "Inter, sans-serif"
        }
    },
    layout: {
        headerStyle: 'modern',
        footerEnabled: true,
        containerWidth: 'standard',
    },
    footer: {
        address: "No. 1, 10th Terrace, 1st Cross Street, Indiranagar, Chennai, Tamil Nadu 600020",
        phone: "+91 97898 82979 (WhatsApp Only)",
        email: "support@consolezone.com",
        supportHours: "10:30 AM - 6:30 PM",
        socialLinks: {
            facebook: "#",
            twitter: "#",
            instagram: "#",
            youtube: "#"
        },
        copyrightText: "Console Zone"
    },
    pageContent: {
        "home_hero_title": "LEVEL UP YOUR GAMING",
        "home_hero_subtitle": "Premium Console Rentals Delivered to Your Doorstep",
        "home_cta_primary": "START BROWSING",
        "home_cta_secondary": "HOW IT WORKS",
        "rental_title": "CHOOSE YOUR RIG",
        "rental_subtitle": "Select from our elite fleet of current-gen and classic consoles",
        "buy_title": "OWN THE EXPERIENCE",
        "buy_subtitle": "Premium pre-owned and brand new consoles at unbeatable prices",
        "sell_title": "GET INSTANT CASH",
        "sell_subtitle": "Sell your old gaming gear for the best prices in the market",
        "services_title": "EXPERT CARE",
        "services_subtitle": "Professional maintenance and repair services for all gaming hardware"
    },
    customPages: [],
    layouts: {
        home: {
            pageId: 'home',
            layers: [
                {
                    id: 'hero-title',
                    type: 'text',
                    label: 'Main Headline',
                    props: { content: "EVOLVE YOUR GEAR", tag: 'h1' },
                    styles: {
                        desktop: {
                            position: 'absolute',
                            top: '30%',
                            left: '50%',
                            transform: 'translateX(-50%)',
                            fontSize: '120px',
                            fontWeight: '900',
                            color: '#ffffff',
                            textAlign: 'center',
                            width: '1000px',
                            zIndex: 10
                        }
                    }
                },
                {
                    id: 'hero-subtitle',
                    type: 'text',
                    label: 'Sub-headline',
                    props: { content: "Rent. Buy. Sell. The Premium Gaming Ecosystem.", tag: 'p' },
                    styles: {
                        desktop: {
                            position: 'absolute',
                            top: '55%',
                            left: '50%',
                            transform: 'translateX(-50%)',
                            fontSize: '24px',
                            color: '#94a3b8',
                            textAlign: 'center',
                            width: '100%',
                            zIndex: 10
                        }
                    }
                }
            ]
        },
        rental: { pageId: 'rental', layers: [] },
        buy: { pageId: 'buy', layers: [] },
        sell: { pageId: 'sell', layers: [] },
        services: { pageId: 'services', layers: [] }
    }
};

declare global {
    interface Window {
        czBuilderData?: {
            apiUrl: string;
            nonce: string;
            initialSettings?: any;
        };
    }
}

export const VisualsService = {
    getSettings: async (): Promise<VisualSettings> => {
        if (!IS_CLIENT) return DEFAULT_SETTINGS;

        // Try WordPress REST API first
        if (window.czBuilderData) {
            try {
                const response = await fetch(`${window.czBuilderData.apiUrl}/settings`, {
                    headers: { 'X-WP-Nonce': window.czBuilderData.nonce }
                });
                if (response.ok) {
                    const parsed = await response.json();
                    return VisualsService.migrate(parsed);
                }
            } catch (e) {
                console.error("WP API Failure, falling back to LocalStorage", e);
            }
        }

        const stored = localStorage.getItem(KEY);
        if (stored) {
            try {
                return VisualsService.migrate(JSON.parse(stored));
            } catch (e) {
                console.error("Failed to parse visual settings", e);
                return DEFAULT_SETTINGS;
            }
        }
        return DEFAULT_SETTINGS;
    },

    migrate: (parsed: any): VisualSettings => {
        // Ensure all layout keys exist
        const defaultLayouts = DEFAULT_SETTINGS.layouts;
        const mergedLayouts = { ...defaultLayouts };

        if (parsed.layouts) {
            Object.keys(parsed.layouts).forEach(key => {
                mergedLayouts[key] = parsed.layouts[key];
            });
        }

        // Legacy migration: ensure all core pages have at least an empty layout
        ['home', 'rental', 'buy', 'sell', 'services'].forEach(key => {
            if (!mergedLayouts[key]) {
                mergedLayouts[key] = { pageId: key, layers: [] };
            }
        });

        // Convert console backgrounds if needed
        const consoleBackgrounds = { ...parsed.consoleBackgrounds };
        ['ps5', 'ps4', 'xbox'].forEach(k => {
            const key = k as 'ps5' | 'ps4' | 'xbox';
            if (typeof consoleBackgrounds[key] === 'string') {
                consoleBackgrounds[key] = [consoleBackgrounds[key]];
            }
        });

        return {
            ...DEFAULT_SETTINGS,
            ...parsed,
            globalDesign: { ...DEFAULT_SETTINGS.globalDesign, ...parsed.globalDesign },
            backgroundEffects: { ...DEFAULT_SETTINGS.backgroundEffects, ...parsed.backgroundEffects },
            layouts: mergedLayouts,
            customPages: parsed.customPages || [],
            pageBackgrounds: parsed.pageBackgrounds || { home: parsed.homeBackgrounds || DEFAULT_SETTINGS.pageBackgrounds.home },
            consoleBackgrounds
        };
    },

    saveSettings: async (settings: VisualSettings) => {
        if (!IS_CLIENT) return;

        // Try WordPress REST API
        if (window.czBuilderData) {
            try {
                await fetch(`${window.czBuilderData.apiUrl}/settings`, {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json',
                        'X-WP-Nonce': window.czBuilderData.nonce
                    },
                    body: JSON.stringify(settings)
                });
            } catch (e) {
                console.error("WP Save Failure", e);
            }
        }

        localStorage.setItem(KEY, JSON.stringify(settings));
    },

    addPageBackground: async (pageId: string, image: string) => {
        const settings = await VisualsService.getSettings();
        const current = settings.pageBackgrounds[pageId] || [];
        const newSettings = {
            ...settings,
            pageBackgrounds: {
                ...settings.pageBackgrounds,
                [pageId]: [...current, image]
            }
        };
        await VisualsService.saveSettings(newSettings);
        return newSettings;
    },

    removePageBackground: async (pageId: string, index: number) => {
        const settings = await VisualsService.getSettings();
        const current = settings.pageBackgrounds[pageId] || [];
        const newSettings = {
            ...settings,
            pageBackgrounds: {
                ...settings.pageBackgrounds,
                [pageId]: current.filter((_, i) => i !== index)
            }
        };
        await VisualsService.saveSettings(newSettings);
        return newSettings;
    },

    addConsoleBackground: async (console: 'ps5' | 'ps4' | 'xbox', image: string) => {
        const settings = await VisualsService.getSettings();
        const current = settings.consoleBackgrounds[console] || [];

        const newSettings = {
            ...settings,
            consoleBackgrounds: {
                ...settings.consoleBackgrounds,
                [console]: [...current, image]
            }
        };
        await VisualsService.saveSettings(newSettings);
        return newSettings;
    },

    removeConsoleBackground: async (console: 'ps5' | 'ps4' | 'xbox', index: number) => {
        const settings = await VisualsService.getSettings();
        const current = settings.consoleBackgrounds[console] || [];

        const newSettings = {
            ...settings,
            consoleBackgrounds: {
                ...settings.consoleBackgrounds,
                [console]: current.filter((_, i) => i !== index)
            }
        };
        await VisualsService.saveSettings(newSettings);
        return newSettings;
    },

    resetConsoleBackground: async (console: 'ps5' | 'ps4' | 'xbox') => {
        const settings = await VisualsService.getSettings();
        const newConsoles = { ...settings.consoleBackgrounds };
        delete newConsoles[console];

        const newSettings = {
            ...settings,
            consoleBackgrounds: newConsoles
        };
        await VisualsService.saveSettings(newSettings);
        return newSettings;
    },

    updateGlobalLighting: async (value: number) => {
        const settings = await VisualsService.getSettings();
        const newSettings = {
            ...settings,
            globalLighting: value
        };
        await VisualsService.saveSettings(newSettings);
        return newSettings;
    },

    // Reset to defaults if needed
    reset: async () => {
        if (!IS_CLIENT) return;
        localStorage.removeItem(KEY);
        // WP Reset not implemented here as it's destructive
        return DEFAULT_SETTINGS;
    }
};
