"use client";

import { createClient } from "@/utils/supabase/client";
import { Loader2, LogIn } from "lucide-react";
import { useState } from "react";

export default function AuthButton() {
    const [loading, setLoading] = useState(false);

    const handleLogin = async () => {
        const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
        // if (!url || !url.startsWith("http") || url.includes("insert_your")) {
        //     console.warn("Supabase keys missing. Login will not work.");
        //     return;
        // }
        setLoading(true);
        const supabase = createClient();

        // Using default Google OAuth
        // Ensure you have enabled Google provider in Supabase Dashboard
        await supabase.auth.signInWithOAuth({
            provider: "google",
            options: {
                redirectTo: `${location.origin}/auth/callback`,
            },
        });
    };

    return (
        <button
            onClick={handleLogin}
            disabled={loading}
            className="flex items-center gap-2 px-4 py-2 bg-white/10 hover:bg-white/20 border border-white/10 rounded-lg text-sm font-medium transition-colors"
        >
            {loading ? <Loader2 size={16} className="animate-spin" /> : <LogIn size={16} />}
            Login
        </button>
    );
}
