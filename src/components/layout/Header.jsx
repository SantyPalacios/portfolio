import { useState } from "react";
import { useNavigate, useLocation } from "react-router-dom";

export default function Header() {
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const navigate = useNavigate();
    const location = useLocation();

    const handleNavigation = (target) => { // target: 'inicio' | 'proyectos' | '/contact'
        setIsMenuOpen(false);

        if (target === '/contact') {
            navigate('/contact');
            return;
        }

        // Logic for scrolling sections on Home
        if (location.pathname !== '/') {
            navigate('/');
            // Wait for navigation then scroll
            setTimeout(() => {
                const element = document.getElementById(target);
                if (element) element.scrollIntoView({ behavior: 'smooth', block: 'start' });
            }, 100);
        } else {
            const element = document.getElementById(target);
            if (element) {
                element.scrollIntoView({ behavior: 'smooth', block: 'start' });
            }
        }
    };

    return (
        <div className="navbar bg-black text-white px-6 fixed top-0 w-full z-50 shadow-md">
            <div className="flex w-full items-center justify-between">

                {/* Logo / Brand */}
                <div className="flex-1 justify-start">
                    <button onClick={() => handleNavigation('inicio')} className="text-xl font-bold tracking-tighter hover:text-gray-300 transition">
                        SANTY
                    </button>
                </div>

                {/* Mobile Menu Toggle */}
                <div className="lg:hidden ml-auto z-50">
                    <button
                        onClick={() => setIsMenuOpen(!isMenuOpen)}
                        className="btn btn-ghost btn-circle text-white"
                    >
                        {isMenuOpen ? (
                            <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
                            </svg>
                        ) : (
                            <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16" />
                            </svg>
                        )}
                    </button>
                </div>

                {/* Mobile Menu Dropdown */}
                <div className={`absolute top-full left-0 w-full bg-black/95 backdrop-blur-md border-t border-gray-800 shadow-2xl flex flex-col items-center py-6 space-y-4 transition-all duration-300 ease-in-out lg:hidden ${isMenuOpen ? 'opacity-100 translate-y-0 visible' : 'opacity-0 -translate-y-4 invisible pointer-events-none'
                    }`}>
                    <button
                        onClick={() => handleNavigation('inicio')}
                        className="text-lg font-medium hover:text-gray-400 transition"
                    >
                        Inicio
                    </button>
                    <button
                        onClick={() => handleNavigation('proyectos')}
                        className="text-lg font-medium hover:text-gray-400 transition"
                    >
                        Proyectos
                    </button>
                    <button
                        onClick={() => handleNavigation('/contact')}
                        className="text-lg font-medium hover:text-gray-400 transition"
                    >
                        Contacto
                    </button>
                </div>

                {/* Desktop Nav */}
                <div className="hidden lg:flex flex-1 justify-center">
                    <ul className="menu menu-horizontal px-1 gap-6">
                        <li><button onClick={() => handleNavigation('inicio')} className="hover:text-gray-300 font-medium">Inicio</button></li>
                        <li><button onClick={() => handleNavigation('proyectos')} className="hover:text-gray-300 font-medium">Proyectos</button></li>
                        <li><button onClick={() => handleNavigation('/contact')} className="hover:text-gray-300 font-medium">Contacto</button></li>
                    </ul>
                </div>

                <div className="hidden lg:flex flex-1 justify-end">
                    {/* Placeholder for future links like Github/LinkedIn icons */}
                </div>

            </div>
        </div>
    );
}
