import React from 'react';
import { Twitter, Instagram, Linkedin, Github, Send } from 'lucide-react';

const Footer = () => {
    return (
        <footer className="w-full bg-black/80 backdrop-blur-xl border-t border-white/10 pt-20 pb-10 px-8 snap-start relative z-10">
            <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
                
                {/* Brand Column */}
                <div className="md:col-span-1">
                    <h2 className="text-2xl font-bold text-white tracking-tighter mb-6">NEXUS EDGE</h2>
                    <p className="text-gray-400 text-sm leading-relaxed mb-6">
                        Redefining the boundaries of human potential through seamless integration of biology and technology.
                    </p>
                    <div className="flex gap-4">
                        <a href="#" className="text-gray-500 hover:text-white transition-colors"><Twitter size={20} /></a>
                        <a href="#" className="text-gray-500 hover:text-white transition-colors"><Instagram size={20} /></a>
                        <a href="#" className="text-gray-500 hover:text-white transition-colors"><Linkedin size={20} /></a>
                        <a href="#" className="text-gray-500 hover:text-white transition-colors"><Github size={20} /></a>
                    </div>
                </div>

                {/* Links Column 1 */}
                <div>
                    <h3 className="text-white font-bold mb-6 tracking-wide">Product</h3>
                    <ul className="space-y-4 text-sm text-gray-500">
                        <li><a href="#" className="hover:text-indigo-400 transition-colors">Neural Interface</a></li>
                        <li><a href="#" className="hover:text-indigo-400 transition-colors">Vision Pro</a></li>
                        <li><a href="#" className="hover:text-indigo-400 transition-colors">EnterpriseOS</a></li>
                        <li><a href="#" className="hover:text-indigo-400 transition-colors">Developers</a></li>
                    </ul>
                </div>

                {/* Links Column 2 */}
                <div>
                    <h3 className="text-white font-bold mb-6 tracking-wide">Company</h3>
                    <ul className="space-y-4 text-sm text-gray-500">
                        <li><a href="#" className="hover:text-indigo-400 transition-colors">About Us</a></li>
                        <li><a href="#" className="hover:text-indigo-400 transition-colors">Carrers</a></li>
                        <li><a href="#" className="hover:text-indigo-400 transition-colors">Press</a></li>
                        <li><a href="#" className="hover:text-indigo-400 transition-colors">Contact</a></li>
                    </ul>
                </div>

                {/* Newsletter */}
                <div>
                    <h3 className="text-white font-bold mb-6 tracking-wide">Stay Updated</h3>
                    <p className="text-gray-500 text-sm mb-4">Join 50,000+ visionaries.</p>
                    <div className="flex items-center bg-white/5 border border-white/10 rounded-lg p-1 focus-within:border-indigo-500/50 transition-colors">
                        <input 
                            type="email" 
                            placeholder="Enter your email" 
                            className="bg-transparent border-none outline-none text-white text-sm px-4 py-2 w-full placeholder-gray-600"
                        />
                        <button className="p-2 bg-indigo-600 hover:bg-indigo-500 text-white rounded-md transition-colors">
                            <Send size={16} />
                        </button>
                    </div>
                </div>
            </div>

            <div className="max-w-7xl mx-auto pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center text-xs text-gray-600">
                <p>&copy; 2026 Nexus Edge Inc. All rights reserved.</p>
                <div className="flex gap-6 mt-4 md:mt-0">
                    <a href="#" className="hover:text-gray-400 transition-colors">Privacy Policy</a>
                    <a href="#" className="hover:text-gray-400 transition-colors">Terms of Service</a>
                    <a href="#" className="hover:text-gray-400 transition-colors">Cookie Settings</a>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
