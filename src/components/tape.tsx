import React from 'react'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faStar } from '@fortawesome/free-solid-svg-icons'

export default function Tape() {
    return (
        <div className="overflow-hidden max-w-full">
            <div className="bg-linear-to-r from-gray-700/90 to-gray-900/90">
                <div className="flex mask-[linear-gradient(to_right,transparent,black_10%,black_90%,transparent)]">
                    <div className="flex flex-none min-w-full py-4 animate-marquee ">
                        <div className="inline-flex items-center gap-4">
                            <FontAwesomeIcon icon={faStar} className="size-6 text-white" />
                            <span className="text-green-500 uppercase font-extrabold text-bold text-xl">HTML/</span>
                            <span className="text-green-500 uppercase font-extrabold text-bold text-xl">CSS/</span>
                            <span className="text-green-500 uppercase font-extrabold text-bold text-xl">JavaScript/</span>
                            <span className="text-green-500 uppercase font-extrabold text-bold text-xl">React/</span>
                            <span className="text-green-500 uppercase font-extrabold text-bold text-xl">Tailwind/</span>
                            <span className="text-green-500 uppercase font-extrabold text-bold text-xl">Git/</span>
                            <span className="text-green-500 uppercase font-extrabold text-bold text-xl">GitHub/</span>
                            <span className="text-green-500 uppercase font-extrabold text-bold text-xl">TypeScript/</span>
                            <span className="text-green-500 uppercase font-extrabold text-bold text-xl">Next.js/</span>
                             <span className="text-green-500 uppercase font-extrabold text-bold text-xl">HTML/</span>
                            <span className="text-green-500 uppercase font-extrabold text-bold text-xl">CSS/</span>
                            <span className="text-green-500 uppercase font-extrabold text-bold text-xl">JavaScript/</span>
                            <span className="text-green-500 uppercase font-extrabold text-bold text-xl">React/</span>
                            <span className="text-green-500 uppercase font-extrabold text-bold text-xl">Tailwind/</span>
                            <span className="text-green-500 uppercase font-extrabold text-bold text-xl">Git/</span>
                            <span className="text-green-500 uppercase font-extrabold text-bold text-xl">GitHub/</span>
                            <span className="text-green-500 uppercase font-extrabold text-bold text-xl">TypeScript/</span>
                            <span className="text-green-500 uppercase font-extrabold text-bold text-xl">Next.js/</span>
                            <FontAwesomeIcon icon={faStar} className="size-6 text-white" />
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}
