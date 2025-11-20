export default function Hero() {
  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <section id="home" className="gradient-bg text-white pt-20 pb-12" data-testid="hero-section">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center py-16">
          <h1 className="text-4xl md:text-6xl font-bold mb-6 fade-in" data-testid="hero-title">
            Empowering Responsible AI & 
            <span className="text-blue-200"> Ethical Innovation</span>
          </h1>
          <p className="text-xl md:text-2xl mb-8 text-blue-100 max-w-3xl mx-auto fade-in" data-testid="hero-subtitle">
            We build cutting-edge AI Ethics Solutions to ensure compliance, transparency, and trust.
          </p>
          <div className="flex flex-col sm:flex-row justify-center space-y-4 sm:space-y-0 sm:space-x-4 fade-in">
            <button 
              onClick={() => scrollToSection('contact')} 
              className="bg-white text-primary-800 px-8 py-3 rounded-md text-lg font-semibold hover:bg-gray-100 transition duration-200"
              data-testid="hero-cta-get-started"
            >
              Get Started
            </button>
            <button 
              onClick={() => scrollToSection('contact')} 
              className="border-2 border-white text-white px-8 py-3 rounded-md text-lg font-semibold hover:bg-white hover:text-primary-800 transition duration-200"
              data-testid="hero-cta-book-demo"
            >
              Book a Demo
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
