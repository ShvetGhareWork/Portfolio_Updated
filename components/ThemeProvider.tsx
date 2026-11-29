"use client";

import React, { createContext, useContext, useEffect, useState } from "react";
import { flushSync } from "react-dom";

type Theme = "dark" | "light";

interface ThemeContextType {
    theme: Theme;
    toggleTheme: (event?: React.MouseEvent) => void;
}

const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

export function ThemeProvider({ children }: { children: React.ReactNode }) {
    const [theme, setTheme] = useState<Theme>("dark");

    useEffect(() => {
        const saved = localStorage.getItem("theme") as Theme;
        if (saved) {
            setTheme(saved);
        }
    }, []);

    useEffect(() => {
        const root = window.document.documentElement;
        if (theme === "dark") {
            root.classList.add("dark");
        } else {
            root.classList.remove("dark");
        }
        localStorage.setItem("theme", theme);
    }, [theme]);

    const toggleTheme = (event?: React.MouseEvent) => {
        const nextTheme = theme === "dark" ? "light" : "dark";

        // Calculate click coordinates (top right by default if event not present)
        const x = event?.clientX ?? (typeof window !== "undefined" ? window.innerWidth - 40 : 0);
        const y = event?.clientY ?? 40;

        const endRadius = typeof window !== "undefined"
            ? Math.hypot(
                Math.max(x, window.innerWidth - x),
                Math.max(y, window.innerHeight - y)
            )
            : 1500;

        const isAppearanceTransition =
            typeof document !== "undefined" &&
            "startViewTransition" in document &&
            !window.matchMedia("(prefers-reduced-motion: reduce)").matches;

        if (isAppearanceTransition) {
            const transition = (document as any).startViewTransition(() => {
                flushSync(() => {
                    setTheme(nextTheme);
                    const root = window.document.documentElement;
                    if (nextTheme === "dark") {
                        root.classList.add("dark");
                    } else {
                        root.classList.remove("dark");
                    }
                });
            });

            transition.ready.then(() => {
                const clipPath = [
                    `circle(0px at ${x}px ${y}px)`,
                    `circle(${endRadius}px at ${x}px ${y}px)`,
                ];
                document.documentElement.animate(
                    {
                        clipPath: clipPath,
                    },
                    {
                        duration: 750,
                        easing: "cubic-bezier(0.16, 1, 0.3, 1)",
                        pseudoElement: "::view-transition-new(root)",
                    }
                );
            });
            return;
        }

        // Fallback smooth radial ripple overlay if View Transitions API is unavailable
        if (typeof document !== "undefined") {
            const overlay = document.createElement("div");
            overlay.style.position = "fixed";
            overlay.style.inset = "0";
            overlay.style.pointerEvents = "none";
            overlay.style.zIndex = "999999";
            overlay.style.backgroundColor = nextTheme === "dark" ? "#000000" : "#ffffff";
            overlay.style.clipPath = `circle(0px at ${x}px ${y}px)`;
            document.body.appendChild(overlay);

            const animation = overlay.animate(
                [
                    { clipPath: `circle(0px at ${x}px ${y}px)` },
                    { clipPath: `circle(${endRadius}px at ${x}px ${y}px)` },
                ],
                {
                    duration: 700,
                    easing: "cubic-bezier(0.16, 1, 0.3, 1)",
                    fill: "forwards",
                }
            );

            animation.onfinish = () => {
                setTheme(nextTheme);
                setTimeout(() => {
                    overlay.remove();
                }, 40);
            };
            return;
        }

        setTheme(nextTheme);
    };

    return (
        <ThemeContext.Provider value={{ theme, toggleTheme }}>
            {children}
        </ThemeContext.Provider>
    );
}

export function useTheme() {
    const context = useContext(ThemeContext);
    if (context === undefined) {
        throw new Error("useTheme must be used within a ThemeProvider");
    }
    return context;
}
