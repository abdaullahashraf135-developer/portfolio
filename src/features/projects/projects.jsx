"use client";
import React from 'react'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faExternalLinkAlt, faCode, faLayerGroup } from '@fortawesome/free-solid-svg-icons'
import Image from 'next/image'

const PROJECTS = [
    {
        title: "E-COMMERCE APPLICATION",
        description: "Built a full-featured E-commerce application using React and Next.js, including dynamic product pages, cart management, and responsive design. Focused on performance optimization and creating seamless user experience with Tailwind CSS.",
        tech: ["React", "Next.js", "Tailwind CSS", "JavaScript"],
        link: "https://e-commerce-new-six.vercel.app/",
        image: "/ecommerce.png",
        category: "Full-Stack / Frontend"
    },
    {
        title: "RESTAURANT WEBSITE",
        description: "A dynamic restaurant web app built using HTML, CSS, and JavaScript (OOP) that allows users to browse menu items, filter by categories, and manage their cart. Integrated external API using fetch to dynamically load menu data.",
        tech: ["HTML5", "CSS3", "JavaScript (OOP)", "API Integration"],
        link: "https://restaurant-omega-teal.vercel.app/",
        image: "/restaurant.png",
        category: "Web App / Frontend"
    },
    {
        title: "INTERACTIVE GAMES APP",
        description: "A responsive web application that provides a collection of browser-based games with an engaging interface. Built using HTML, CSS, and JavaScript with modern UI design for smooth navigation between games.",
        tech: ["HTML5", "CSS3", "JavaScript", "Responsive Design"],
        link: "https://games-amber-eta.vercel.app/",
        image: "/gaming.png",
        category: "Games / UI/UX"
    },
    {
        title: "MEALIFY",
        description: "A meal planning and discovery application that helps users find recipes, plan their meals, and explore culinary options. Built with modern web technologies to provide an intuitive and responsive user experience.",
        tech: ["HTML5", "CSS3", 'BOOTSTRAP'],
        link: "https://mealify-dun.vercel.app/",
        image: "/mealify.png",
        category: "Web App / Food Tech"
    },
    {
        title: "WEATHER APPLICATION",
        description: "A real-time weather application that provides current weather conditions, forecasts, and location-based data. Built with a focus on clean UI and seamless user experience using modern web technologies.",
        tech: ["HTML5", "CSS3", "JavaScript","Bootstrap", "Weather API"],
        link: "https://weather-1-sigma.vercel.app/",
        image: "/weather.png",
        category: "Web App / Weather"
    },
    {
        title: "SMART LOGIN SYSTEM",
        description: "A secure authentication and login system featuring user registration, login validation, and session management. Built with modern security practices and a user-friendly interface for seamless authentication experiences.",
        tech: ["HTML5", "CSS3", "JavaScript","Bootstrap", "Form Validation"],
        link: "https://smart-login-system-seven.vercel.app/",
        image: "/smartlogin.png",
        category: "Authentication / Security"
    },
    {
        title: "CRUD SYSTEM",
        description: "A full-featured CRUD (Create, Read, Update, Delete) application that enables users to manage data efficiently. Features a clean interface for adding, viewing, editing, and deleting records with persistent storage and real-time updates.",
        tech: ["HTML5", "CSS3", "JavaScript","Bootstrap", "Local Storage", "Responsive Design"],
        link: "https://book-mark-2.vercel.app/",
        image: "/crud.png",
        category: "Full-Stack / Data Management"
    }
];

export default function ProjectsPage() {
    return (
        <section className="min-h-screen pt-32 pb-20 px-6 sm:px-12 lg:px-24 bg-neutral-950 text-white selection:bg-primary-500/30">
            <div className="max-w-7xl mx-auto space-y-16">
                {/* Header */}
                <div className="text-center space-y-4">
                    <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/5 border border-white/10 text-primary-400 text-xs font-black tracking-widest uppercase mb-4">
                        <FontAwesomeIcon icon={faLayerGroup} />
                        My Work
                    </div>
                    <h1 className="text-5xl md:text-7xl font-black tracking-tight leading-none">
                        PROJECT <span className="text-neutral-500">SHOWCASE</span>
                    </h1>
                    <p className="text-neutral-400 max-w-2xl mx-auto text-lg leading-relaxed">
                        A curated selection of high-performance web applications and digital experiences built with precision and modern technology.
                    </p>
                </div>

                {/* Projects Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {PROJECTS.map((project, idx) => (
                        <div key={idx} className="group relative bg-neutral-900/50 border border-white/5 rounded-[2.5rem] overflow-hidden hover:border-primary-500/50 transition-all duration-500 flex flex-col h-full">
                            {/* Image Container */}
                            <div className="relative h-64 overflow-hidden">
                                <img
                                    src={project.image}
                                    alt={project.title}
                                    className="w-full h-full object-cover transform scale-105 group-hover:scale-110 transition-transform duration-700 brightness-75 group-hover:brightness-100"
                                />
                                <div className="absolute inset-0 bg-linear-to-t from-neutral-900 to-transparent opacity-60" />
                                <div className="absolute top-6 left-6 px-3 py-1 rounded-full bg-black/40 backdrop-blur-md border border-white/10 text-[10px] font-black uppercase tracking-widest">
                                    {project.category}
                                </div>
                            </div>

                            {/* Content */}
                            <div className="p-8 space-y-4 flex flex-col flex-1">
                                <h3 className="text-2xl font-black tracking-tight">{project.title}</h3>
                                <p className="text-neutral-400 text-sm leading-relaxed line-clamp-4 overflow-hidden flex-1">
                                    {project.description}
                                </p>

                                {/* Tech Tags */}
                                <div className="flex flex-wrap gap-2 pt-2">
                                    {project.tech.map((t) => (
                                        <span key={t} className="text-[10px] font-bold px-2 py-1 rounded-md bg-neutral-800 text-neutral-400">
                                            {t}
                                        </span>
                                    ))}
                                </div>

                                {/* Link Button */}
                                <a
                                    href={project.link}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="inline-flex items-center justify-center gap-2 w-full py-4 rounded-2xl bg-white text-black font-black text-sm hover:bg-primary-500 transition-colors uppercase tracking-widest mt-6"
                                >
                                    Live Demo
                                    <FontAwesomeIcon icon={faExternalLinkAlt} className="text-[10px]" />
                                </a>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    )
}
