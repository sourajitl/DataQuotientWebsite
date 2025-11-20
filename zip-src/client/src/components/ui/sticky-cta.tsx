import { Calendar } from "lucide-react";

export default function StickyCTA() {
  const scrollToContact = () => {
    const element = document.getElementById('contact');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <div className="sticky-cta" data-testid="sticky-cta">
      <button 
        onClick={scrollToContact}
        className="bg-green-500 text-white px-6 py-3 rounded-full shadow-lg hover:bg-green-600 transition duration-300 flex items-center space-x-2"
        data-testid="sticky-cta-button"
      >
        <Calendar size={20} />
        <span className="hidden sm:inline" data-testid="sticky-cta-text-full">Book a Demo</span>
        <span className="sm:hidden" data-testid="sticky-cta-text-short">Demo</span>
      </button>
    </div>
  );
}
