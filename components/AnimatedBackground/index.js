import React, { useState, useEffect } from "react";

// Pre-generate deterministic positions to avoid SSR hydration mismatch
const PARTICLE_SEEDS = Array.from({ length: 20 }, (_, i) => ({
    left: `${((i * 37 + 13) % 100)}%`,
    animationDelay: `${(i * 1.3) % 5}s`,
    animationDuration: `${10 + ((i * 7 + 3) % 20)}s`,
}));

const AnimatedBackground = () => {
    const [mounted, setMounted] = useState(false);
    useEffect(() => setMounted(true), []);
    if (!mounted) return null;

    return (
        <div className="animated-bg-container">
            {/* Gradient Orbs */}
            <div className="gradient-orb orb-1"></div>
            <div className="gradient-orb orb-2"></div>
            <div className="gradient-orb orb-3"></div>
            <div className="gradient-orb orb-4"></div>

            {/* Grid overlay for tech feel */}
            <div className="grid-overlay"></div>

            {/* Floating particles */}
            <div className="particles">
                {PARTICLE_SEEDS.map((style, i) => (
                    <div key={i} className="particle" style={style} />
                ))}
            </div>
        </div>
    );
};

export default AnimatedBackground;
