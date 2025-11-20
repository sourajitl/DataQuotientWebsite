import { Linkedin, Twitter, Github } from "lucide-react";

export default function Footer() {
  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <footer className="bg-gray-900 text-white py-12" data-testid="footer">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="md:col-span-2">
            <h3 className="text-2xl font-bold mb-4" data-testid="footer-company-name">DATAQUOTIENT SOLUTION</h3>
            <p className="text-gray-400 mb-4 text-lg" data-testid="footer-tagline">Where AI Meets Ethics</p>
            <p className="text-gray-300 leading-relaxed" data-testid="footer-description">
              Empowering businesses with intelligent compliance solutions that bridge the gap between innovation and regulation.
            </p>
          </div>
          
          <div>
            <h4 className="text-lg font-semibold mb-4" data-testid="footer-quick-links-title">Quick Links</h4>
            <ul className="space-y-2">
              <li><button onClick={() => scrollToSection('home')} className="text-gray-300 hover:text-white transition duration-200" data-testid="footer-link-home">Home</button></li>
              <li><button onClick={() => scrollToSection('about')} className="text-gray-300 hover:text-white transition duration-200" data-testid="footer-link-about">About</button></li>
              <li><button onClick={() => scrollToSection('services')} className="text-gray-300 hover:text-white transition duration-200" data-testid="footer-link-services">Services</button></li>
              <li><button onClick={() => scrollToSection('solutions')} className="text-gray-300 hover:text-white transition duration-200" data-testid="footer-link-solutions">Solutions</button></li>
              <li><button onClick={() => scrollToSection('contact')} className="text-gray-300 hover:text-white transition duration-200" data-testid="footer-link-contact">Contact</button></li>
            </ul>
          </div>
          
          <div>
            <h4 className="text-lg font-semibold mb-4" data-testid="footer-legal-title">Legal</h4>
            <ul className="space-y-2">
              <li><a href="#" className="text-gray-300 hover:text-white transition duration-200" data-testid="footer-link-privacy">Privacy Policy</a></li>
              <li><a href="#" className="text-gray-300 hover:text-white transition duration-200" data-testid="footer-link-terms">Terms of Service</a></li>
              <li><a href="#" className="text-gray-300 hover:text-white transition duration-200" data-testid="footer-link-cookies">Cookie Policy</a></li>
            </ul>
            
            <div className="mt-6">
              <h5 className="font-semibold mb-3" data-testid="footer-social-title">Follow Us</h5>
              <div className="flex space-x-4">
                <a href="#" className="text-gray-400 hover:text-white text-xl transition duration-200" data-testid="footer-social-linkedin">
                  <Linkedin size={20} />
                </a>
                <a href="#" className="text-gray-400 hover:text-white text-xl transition duration-200" data-testid="footer-social-twitter">
                  <Twitter size={20} />
                </a>
                <a href="#" className="text-gray-400 hover:text-white text-xl transition duration-200" data-testid="footer-social-github">
                  <Github size={20} />
                </a>
              </div>
            </div>
          </div>
        </div>
        
        <div className="border-t border-gray-800 mt-8 pt-8 text-center">
          <p className="text-gray-400" data-testid="footer-copyright">
            &copy; 2024 DATAQUOTIENT SOLUTION PRIVATE LIMITED. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
