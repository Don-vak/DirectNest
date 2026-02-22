"use client";

import { useTheme } from "next-themes";
import { useEffect, useState } from "react";

export function ThemeToggle() {
    const { theme, setTheme } = useTheme();
    const [mounted, setMounted] = useState(false);

    useEffect(() => {
        setMounted(true);
    }, []);

    if (!mounted) {
        return <div className="w-10 h-10" />;
    }

    return (
        <button
            onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
            className="p-2.5 rounded-full hover:bg-neutral-100 dark:hover:bg-neutral-800 text-neutral-600 dark:text-neutral-400 transition-colors flex items-center justify-center focus:outline-none focus:ring-2 focus:ring-[#84cc16]"
            aria-label="Toggle Dark Mode"
        >
            {theme === "dark" ? (
                <iconify-icon icon="solar:sun-bold-duotone" width="20"></iconify-icon>
            ) : (
                <iconify-icon icon="solar:moon-bold-duotone" width="20"></iconify-icon>
            )}
        </button>
    );
}
