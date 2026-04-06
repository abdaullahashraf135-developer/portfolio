"use client";
import React from 'react'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faGraduationCap, faMapMarkerAlt, faCode, faUserTie } from '@fortawesome/free-solid-svg-icons'

export default function AboutPage() {
    return (
        <section className="min-h-screen pt-32 pb-20 px-6 sm:px-12 lg:px-24 bg-neutral-950 text-white selection:bg-primary-500/30">
            <div className="max-w-6xl mx-auto space-y-16">
                {/* Header Section */}
                <div className="flex flex-col md:flex-row gap-12 items-center">
                    <div className="w-full md:w-1/3">
                        <div className="relative aspect-square rounded-[3rem] overflow-hidden border border-white/10 group">
                            <div className="absolute inset-0 bg-linear-to-tr from-primary-500/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                            <img
                                src="/thatisme.jpg"
                                alt="Abdullah Ashraf"
                                className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-700"
                            />
                        </div>
                    </div>
                    <div className="w-full md:w-2/3 space-y-6">
                        <div className="flex items-center gap-3 text-primary-400 font-bold tracking-widest uppercase text-sm">
                            <span className="w-8 h-px bg-primary-500" />
                            Who I Am
                        </div>
                        <h1 className="text-4xl md:text-6xl font-black tracking-tight leading-none">
                            ABDULLAH <span className="text-neutral-500">ASHRAF</span>
                        </h1>
                        <p className="text-lg text-neutral-400 leading-relaxed max-w-2xl">
                            Junior Frontend Developer with a strong foundation in building responsive and user-friendly web applications using
                            <span className="text-white font-semibold"> HTML, CSS, JavaScript, and React</span>.
                            Passionate about creating clean UI and smooth user experiences.
                            Completed a Frontend Diploma and continuously improving skills through hands-on projects and real-world practice.
                        </p>
                        <div className="flex flex-wrap gap-4 pt-4 text-sm font-semibold">
                            <div className="flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-white/10">
                                <FontAwesomeIcon icon={faMapMarkerAlt} className="text-primary-500" />
                                Tanta, Al Gharbia, Egypt
                            </div>
                            <div className="flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-white/10">
                                <FontAwesomeIcon icon={faUserTie} className="text-primary-500" />
                                Available for Projects
                            </div>
                        </div>
                    </div>
                </div>

                {/* Grid Section */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-12 pt-12">
                    {/* Education */}
                    <div className="space-y-8">
                        <h2 className="text-2xl font-black flex items-center gap-4">
                            <FontAwesomeIcon icon={faGraduationCap} className="text-primary-500" />
                            EDUCATION
                        </h2>
                        <div className="space-y-6 border-l-2 border-neutral-800 ml-3 pl-6">
                            <div className="relative">
                                <div className="absolute -left-[1.9rem] top-1 w-4 h-4 rounded-full bg-primary-500 ring-4 ring-neutral-950" />
                                <h3 className="font-bold text-xl">Bachelor of Computer Science</h3>
                                <p className="text-primary-400 font-semibold mb-2">Kafrelsheikh University</p>
                                <p className="text-sm text-neutral-500">Expected Graduation: 2028</p>
                                <p className="text-neutral-400 mt-2 text-sm">Currently pursuing a degree in Computer Science, focusing on algorithmic thinking and systems design.</p>
                            </div>
                            <div className="relative">
                                <div className="absolute -left-[1.9rem] top-1 w-4 h-4 rounded-full bg-neutral-700 ring-4 ring-neutral-950" />
                                <h3 className="font-bold text-xl">Frontend Development Diploma</h3>
                                <p className="text-primary-400 font-semibold mb-2">Route Academy</p>
                                <p className="text-neutral-400 mt-2 text-sm">Completed an intensive diploma focused on modern frontend technologies including HTML, CSS, JavaScript, and React.</p>
                            </div>
                        </div>
                    </div>

                    {/* Expertise/Skills */}
                    <div className="space-y-8">
                        <h2 className="text-2xl font-black flex items-center gap-4">
                            <FontAwesomeIcon icon={faCode} className="text-primary-500" />
                            EXPERTISE
                        </h2>
                        <div className="grid grid-cols-2 gap-4">
                            {[
                                { name: "React.js / Next.js", level: "Advanced" },
                                { name: "JavaScript (ES6+)", level: "Advanced" },
                                { name: "Tailwind CSS", level: "Expert" },
                                { name: "TypeScript", level: "Intermediate" },
                                { name: "Git / GitHub", level: "Advanced" },
                                { name: "Responsive Design", level: "Expert" }
                            ].map((skill) => (
                                <div key={skill.name} className="p-4 rounded-2xl bg-neutral-900/50 border border-white/5 hover:border-primary-500/50 transition-colors">
                                    <h4 className="font-bold text-neutral-200">{skill.name}</h4>
                                    <div className="w-full h-1 bg-neutral-800 rounded-full mt-2 overflow-hidden">
                                        <div
                                            className="h-full bg-primary-500 shadow-[0_0_8px_rgba(34,197,94,0.5)]"
                                            style={{ width: skill.level === 'Expert' ? '95%' : skill.level === 'Advanced' ? '85%' : '70%' }}
                                        />
                                    </div>
                                    <p className="text-[10px] uppercase tracking-widest text-neutral-600 mt-2 font-black">{skill.level}</p>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </section>
    )
}
