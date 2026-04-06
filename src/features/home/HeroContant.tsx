import React from 'react'

export default function HeroContant() {
    return (
        <div className="relative flex flex-col items-center lg:items-start text-center lg:text-left z-10 w-full">
            <h1 className="text-5xl sm:text-5xl md:text-6xl lg:text-7xl xl:text-8xl font-black leading-none tracking-tighter text-white drop-shadow-2xl">
                CREATIVE
            </h1>
            <h2 className="text-lg sm:text-xl md:text-2xl lg:text-3xl font-bold tracking-[0.4em] text-gray-400 uppercase mt-2 mb-6 sm:mb-8 lg:ml-2">
                DEVELOPER
            </h2>
            <div className="flex items-center gap-4 lg:ml-2">
                <div className="w-12 h-px bg-primary-500 hidden sm:block" />
                <p className="text-xs sm:text-sm md:text-base font-semibold tracking-[0.2em] text-gray-500 uppercase">
                    SENSIBLE TO FRONTEND
                </p>
            </div>

            {/* Absolute Decorative Elements - Moved inside relevant context or kept for screen padding */}
            {/* Number 01 - Bottom Left of Viewport */}
            <div className="fixed bottom-10 left-10 hidden md:block pointer-events-none">
                <span className="text-8xl font-black text-white/5 select-none">
                    01
                </span>
            </div>

            {/* Scroll Indicator - Right Center of Viewport */}
            <div className="fixed right-10 top-1/2 -translate-y-1/2 hidden md:flex flex-col items-center gap-6 pointer-events-none">
                <span className="[writing-mode:vertical-rl] text-[10px] font-black tracking-[0.5em] uppercase text-gray-600 select-none">
                    SCROLL DOWN
                </span>
                <div className="w-px h-24 bg-linear-to-b from-gray-700 to-transparent" />
            </div>
        </div>
    );
}
