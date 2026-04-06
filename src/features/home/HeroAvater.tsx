"use client";
import Image from "next/image";
import Link from "next/link";


export default function HeroAvater() {
    return (
        <div className="relative w-[280px] h-[350px] md:w-[350px] md:h-[450px] lg:w-[400px] lg:h-[500px]">
            {/* Soft Shadow / Glow behind blob */}
            <div className="absolute -inset-4 bg-gray-500/10 blur-3xl rounded-full" />

            {/* Background Blob Shape */}
            <div className="absolute inset-0 bg-gray-700/40 rounded-[30%_70%_70%_30%/30%_30%_70%_70%] animate-[morph_8s_ease-in-out_infinite] border border-white/5" />

            {/* Image Container with matching Blob Shape */}
            <div className="absolute inset-2 rounded-[30%_70%_70%_30%/30%_30%_70%_70%] overflow-hidden border border-white/10 bg-gray-800">
                <Image
                    src="/av.jpg"
                    alt="Creative Developer Avatar"
                    fill
                    priority
                    sizes="(max-width: 768px) 280px, (max-width: 1024px) 350px, 400px"
                    className="object-cover object-top scale-110 grayscale hover:grayscale-0 transition-all duration-700"
                />
            </div>

            {/* Decorative element */}
            <div className="absolute -bottom-4 -left-4 w-20 h-20 border-l-2 border-b-2 border-primary-500/30 rounded-bl-3xl" />
        </div>
    );
}   
