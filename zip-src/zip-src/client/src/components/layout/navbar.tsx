import { useState } from "react";
import { Menu, X } from "lucide-react";

export default function Navbar() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
    setIsMobileMenuOpen(false);
  };

  return (
    <nav className="bg-white shadow-lg fixed w-full top-0 z-50" data-testid="navbar">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16">
          <div className="flex items-center">
            <div className="flex-shrink-0">
              <h1 className="text-xl font-bold text-primary-800" data-testid="logo-title">DATAQUOTIENT</h1>
              <p className="text-xs text-gray-600" data-testid="logo-tagline">Where AI Meets Ethics</p>
            </div>
          </div>
          
          <div className="hidden md:flex items-center space-x-8">
            <button onClick={() => scrollToSection('home')} className="text-gray-700 hover:text-primary-600 px-3 py-2 text-sm font-medium transition duration-200" data-testid="nav-home">Home</button>
            <button onClick={() => scrollToSection('about')} className="text-gray-700 hover:text-primary-600 px-3 py-2 text-sm font-medium transition duration-200" data-testid="nav-about">About</button>
            <button onClick={() => scrollToSection('services')} className="text-gray-700 hover:text-primary-600 px-3 py-2 text-sm font-medium transition duration-200" data-testid="nav-services">Services</button>
            <button onClick={() => scrollToSection('solutions')} className="text-gray-700 hover:text-primary-600 px-3 py-2 text-sm font-medium transition duration-200" data-testid="nav-solutions">Solutions</button>
            <button onClick={() => scrollToSection('case-studies')} className="text-gray-700 hover:text-primary-600 px-3 py-2 text-sm font-medium transition duration-200" data-testid="nav-impact">Impact</button>
            <button onClick={() => scrollToSection('contact')} className="text-gray-700 hover:text-primary-600 px-3 py-2 text-sm font-medium transition duration-200" data-testid="nav-contact">Contact</button>
            <button onClick={() => scrollToSection('contact')} className="bg-primary-600 text-white px-4 py-2 rounded-md text-sm font-medium hover:bg-primary-700 transition duration-200" data-testid="nav-book-demo">Book Demo</button>
          </div>
          
          {/* Mobile menu button */}
          <div className="md:hidden flex items-center">
            <button 
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="text-gray-700 hover:text-primary-600 focus:outline-none focus:text-primary-600"
              data-testid="mobile-menu-button"
            >
              {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </div>
      
      {/* Mobile menu */}
      {isMobileMenuOpen && (
        <div className="md:hidden bg-white border-t" data-testid="mobile-menu">
          <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
            <button onClick={() => scrollToSection('home')} className="block w-full text-left px-3 py-2 text-base font-medium text-gray-700 hover:text-primary-600" data-testid="mobile-nav-home">Home</button>
            <button onClick={() => scrollToSection('about')} className="block w-full text-left px-3 py-2 text-base font-medium text-gray-700 hover:text-primary-600" data-testid="mobile-nav-about">About</button>
            <button onClick={() => scrollToSection('services')} className="block w-full text-left px-3 py-2 text-base font-medium text-gray-700 hover:text-primary-600" data-testid="mobile-nav-services">Services</button>
            <button onClick={() => scrollToSection('solutions')} className="block w-full text-left px-3 py-2 text-base font-medium text-gray-700 hover:text-primary-600" data-testid="mobile-nav-solutions">Solutions</button>
            <button onClick={() => scrollToSection('case-studies')} className="block w-full text-left px-3 py-2 text-base font-medium text-gray-700 hover:text-primary-600" data-testid="mobile-nav-impact">Impact</button>
            <button onClick={() => scrollToSection('contact')} className="block w-full text-left px-3 py-2 text-base font-medium text-gray-700 hover:text-primary-600" data-testid="mobile-nav-contact">Contact</button>
          </div>
        </div>
      )}
    </nav>
  );
}
