"use client"

import React from 'react'
import Link from 'next/link'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faLinkedin, faGithub } from '@fortawesome/free-brands-svg-icons'
import { faEnvelope, faArrowUp } from '@fortawesome/free-solid-svg-icons'

export default function Footer() {
    return (
        <footer className="bg-neutral-950 text-white border-t border-white/5">
            <div className="max-w-7xl mx-auto px-6 sm:px-12 lg:px-24 py-16">
                {/* Main Footer Content */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-12 pb-12 border-b border-white/5">
                    {/* Brand Section */}
                    <div className="space-y-4">
                        <Link href="/" className="text-2xl font-black tracking-tight">
                            Dev <span className="text-primary-400">/</span> Abdullah
                        </Link>
                        <p className="text-neutral-400 text-sm leading-relaxed">
                            Crafting modern, high-performance web applications with attention to design and user experience.
                        </p>
                    </div>

                    {/* Quick Links */}
                    <div className="space-y-4">
                        <h3 className="font-black text-sm uppercase tracking-widest text-primary-400">Quick Links</h3>
                        <div className="space-y-2">
                            <Link href="/" className="text-neutral-400 hover:text-white transition-colors text-sm">
                                Home
                            </Link><br />
                            <Link href="/about" className="text-neutral-400 hover:text-white transition-colors text-sm">
                                About
                            </Link><br />
                            <Link href="/projects" className="text-neutral-400 hover:text-white transition-colors text-sm">
                                Projects
                            </Link><br />
                            <Link href="/contact" className="text-neutral-400 hover:text-white transition-colors text-sm">
                                Contact
                            </Link>
                        </div>
                    </div>

                    {/* Social & Contact */}
                    <div className="space-y-4">
                        <h3 className="font-black text-sm uppercase tracking-widest text-primary-400">Connect</h3>
                        <div className="flex gap-4">
                            <a 
                                href="https://www.linkedin.com/in/abdullah-ashraf-abdullah-8ba90b398" 
                                target="_blank" 
                                rel="noopener noreferrer" 
                                className="inline-flex items-center justify-center w-10 h-10 rounded-lg bg-white/5 border border-white/10 text-neutral-400 hover:bg-primary-500 hover:border-primary-500 hover:text-white transition-all"
                            >
                                <FontAwesomeIcon icon={faLinkedin} />
                            </a>
                            <a 
                                href="https://github.com/abdullahashraf135" 
                                target="_blank" 
                                rel="noopener noreferrer" 
                                className="inline-flex items-center justify-center w-10 h-10 rounded-lg bg-white/5 border border-white/10 text-neutral-400 hover:bg-primary-500 hover:border-primary-500 hover:text-white transition-all"
                            >
                                <FontAwesomeIcon icon={faGithub} />
                            </a>
                            <a 
                                href="mailto:abdullahashraf135@gmail.com" 
                                className="inline-flex items-center justify-center w-10 h-10 rounded-lg bg-white/5 border border-white/10 text-neutral-400 hover:bg-primary-500 hover:border-primary-500 hover:text-white transition-all"
                            >
                                <FontAwesomeIcon icon={faEnvelope} />
                            </a>
                        </div>
                    </div>
                </div>

                {/* Bottom Section */}
                <div className="flex flex-col sm:flex-row justify-between items-center pt-8">
                    <p className="text-neutral-500 text-xs tracking-widest uppercase">
                        &copy; {new Date().getFullYear()} Dev Abdullah. All rights reserved.
                    </p>
                    <button 
                        onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
                        className="inline-flex items-center justify-center gap-2 mt-4 sm:mt-0 px-4 py-2 rounded-lg bg-white/5 border border-white/10 text-neutral-400 hover:bg-primary-500 hover:border-primary-500 hover:text-white transition-all text-xs font-bold uppercase tracking-widest"
                    >
                        Back to Top
                        <FontAwesomeIcon icon={faArrowUp} className="text-[10px]" />
                    </button>
                </div>
            </div>
        </footer>
    )
}
