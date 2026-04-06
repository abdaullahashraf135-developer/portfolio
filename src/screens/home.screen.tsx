import React from 'react'
import HeroAvater from '../features/home/HeroAvater'
import HeroContant from '../features/home/HeroContant'


export default function HomeScreen() {
    return (
        <section className="relative min-h-screen w-full overflow-hidden bg-[linear-gradient(rgba(0,0,0,0.9),rgba(0,0,0,0.9)),url('/home-me.png')] bg-no-repeat bg-fixed bg-cover bg-center flex items-center justify-center py-20 px-6">
            <div className="max-w-7xl w-full grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-4 items-center bg-gray-900/80 p-6 sm:p-12 lg:p-16 rounded-[2.5rem] border border-white/10 shadow-3xl backdrop-blur-md">
                {/* Left Side: Avatar */}
                <div className="order-2 lg:order-1 flex justify-center lg:justify-end lg:pr-12">
                    <HeroAvater />
                </div>

                {/* Right Side: Content */}
                <div className="order-1 lg:order-2 flex justify-center lg:justify-start lg:pl-4">
                    <HeroContant />
                </div>
            </div>
        </section>
    );
}
