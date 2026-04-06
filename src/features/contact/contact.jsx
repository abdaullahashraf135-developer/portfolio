"use client";
import React from 'react'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faEnvelope, faPhone, faMapMarkerAlt, faCopy, faExternalLinkAlt } from '@fortawesome/free-solid-svg-icons'
import { faGithub, faLinkedin, faWhatsapp } from '@fortawesome/free-brands-svg-icons'

export default function ContactPage() {
    const contactMethods = [
        {
            icon: faEnvelope,
            label: "Email",
            value: "abdullahashraf135@gmail.com",
            href: "mailto:abdullahashraf135@gmail.com",
            color: "from-blue-500/20 to-cyan-500/20",
            hover: "group-hover:text-blue-400"
        },
        {
            icon: faWhatsapp,
            label: "WhatsApp",
            value: "+20 1064906107",
            href: "https://wa.me/201064906107",
            color: "from-green-500/20 to-emerald-500/20",
            hover: "group-hover:text-green-400"
        },
        {
            icon: faLinkedin,
            label: "LinkedIn",
            value: "Abdullah Ashraf",
            href: "https://www.linkedin.com/in/abdullah-ashraf-abdullah-8ba90b398",
            color: "from-indigo-500/20 to-purple-500/20",
            hover: "group-hover:text-indigo-400"
        },
        {
            icon: faGithub,
            label: "GitHub",
            value: "abdullahashraf135",
            href: "https://github.com/abdullahashraf135",
            color: "from-neutral-500/20 to-neutral-800/20",
            hover: "group-hover:text-white"
        }
    ];

    const copyToClipboard = (text) => {
        navigator.clipboard.writeText(text);
        alert("Copied to clipboard!");
    };

    return (
        <section className="min-h-screen pt-32 pb-20 px-6 sm:px-12 lg:px-24 bg-neutral-950 text-white selection:bg-primary-500/30 overflow-hidden relative">
            {/* Background Decorative Elements */}
            <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-primary-500/5 blur-[120px] rounded-full -translate-y-1/2 translate-x-1/2" />
            <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-blue-500/5 blur-[120px] rounded-full translate-y-1/2 -translate-x-1/2" />

            <div className="w-full max-w-full relative z-10 space-y-20">
                {/* Header */}
                <div className="flex flex-col items-center text-center space-y-6 max-w-4xl mx-auto">
                    <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/5 border border-white/10 text-primary-400 text-xs font-black tracking-widest uppercase animate-fade-in">
                        <span className="w-2 h-2 rounded-full bg-primary-500 animate-pulse" />
                        Let's build something together
                    </div>
                    <h1 className="text-6xl md:text-8xl font-black tracking-tight leading-none">
                        GET IN <span className="text-neutral-500">TOUCH</span>
                    </h1>
                    <p className="text-neutral-400 text-xl leading-relaxed max-w-2xl">
                        I'm currently looking for new opportunities. Whether you have a question or just want to say hi, my inbox is always open!
                    </p>
                </div>

                {/* Contact Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-8">
                    {contactMethods.map((method, idx) => (
                        <div
                            key={idx}
                            className="group relative"
                        >
                            <div className={`absolute inset-0 bg-linear-to-br ${method.color} rounded-[2.5rem] blur-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500`} />

                            <div className="relative h-full p-10 rounded-[2.5rem] bg-neutral-900/40 border border-white/5 backdrop-blur-xl hover:border-white/20 transition-all duration-500 flex flex-col items-center text-center space-y-6 overflow-hidden">
                                <div className="w-20 h-20 rounded-3xl bg-white/5 flex items-center justify-center group-hover:scale-110 group-hover:rotate-6 transition-all duration-500 shadow-2xl">
                                    <FontAwesomeIcon icon={method.icon} className={`text-3xl ${method.hover} transition-colors`} />
                                </div>

                                <div className="space-y-2">
                                    <h3 className="text-sm font-black uppercase tracking-widest text-neutral-500">{method.label}</h3>
                                    <p className="text-lg font-bold text-neutral-200 truncate max-w-full">{method.value}</p>
                                </div>

                                <div className="flex gap-3 pt-4 w-full">
                                    <a
                                        href={method.href}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="flex-1 py-4 rounded-2xl bg-white text-black font-black uppercase text-[10px] tracking-widest hover:bg-primary-500 transition-colors flex items-center justify-center gap-2"
                                    >
                                        Visit <FontAwesomeIcon icon={faExternalLinkAlt} className="text-[10px]" />
                                    </a>
                                    <button
                                        onClick={() => copyToClipboard(method.value)}
                                        className="w-14 h-14 rounded-2xl bg-white/5 hover:bg-white/10 transition-colors flex items-center justify-center"
                                        title="Copy to clipboard"
                                    >
                                        <FontAwesomeIcon icon={faCopy} className="text-neutral-400" />
                                    </button>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>

                {/* Location Footer Card */}
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                    <div className="lg:col-span-2 p-12 rounded-[3rem] bg-neutral-900/60 border border-white/5 flex flex-col md:flex-row items-center gap-12 group">
                        <div className="w-24 h-24 rounded-full bg-primary-500/10 flex items-center justify-center text-primary-500 shrink-0 group-hover:animate-bounce">
                            <FontAwesomeIcon icon={faMapMarkerAlt} className="text-4xl" />
                        </div>
                        <div className="space-y-4 text-center md:text-left">
                            <h3 className="text-4xl font-black">CURRENTLY BASED IN</h3>
                            <p className="text-2xl text-neutral-400 font-bold">Tanta, Al Gharbia, Egypt</p>
                        </div>
                    </div>

                    <div className="p-12 rounded-[3rem] bg-linear-to-br from-primary-500 to-indigo-600 text-black flex flex-col justify-center items-center text-center space-y-4 group cursor-help">
                        <h3 className="text-2xl font-black leading-tight uppercase">Always open for <br /> freelancing</h3>
                        <div className="w-12 h-12 rounded-full bg-black/10 flex items-center justify-center">
                            <span className="w-3 h-3 rounded-full bg-black animate-ping" />
                        </div>
                    </div>
                </div>
            </div>
        </section>
    )
}
