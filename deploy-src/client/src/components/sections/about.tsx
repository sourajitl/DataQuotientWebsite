export default function About() {
  return (
    <section id="about" className="py-16 bg-white" data-testid="about-section">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="text-3xl font-bold text-gray-900 mb-8 fade-in" data-testid="about-title">About DATAQUOTIENT</h2>
          
          <div className="mb-12 fade-in">
            <img 
              src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&h=600" 
              alt="Professional team working on AI ethics solutions" 
              className="rounded-lg shadow-lg w-full h-64 object-cover mb-8"
              data-testid="about-hero-image"
            />
            
            <div className="bg-primary-50 p-8 rounded-lg">
              <h3 className="text-2xl font-semibold text-primary-800 mb-4" data-testid="about-mission-title">Our Mission</h3>
              <p className="text-lg text-gray-700 mb-6" data-testid="about-mission-text">
                "To empower businesses with intelligent compliance solutions that bridge the gap between innovation and regulation."
              </p>
              
              <h3 className="text-2xl font-semibold text-primary-800 mb-4" data-testid="about-vision-title">Our Vision</h3>
              <p className="text-lg text-gray-700" data-testid="about-vision-text">
                "To make every AI system transparent, trustworthy, and ethically aligned with human values."
              </p>
            </div>
          </div>
          
          <div className="fade-in">
            <p className="text-xl text-gray-600 leading-relaxed" data-testid="about-description">
              DATAQUOTIENT SOLUTION PRIVATE LIMITED is a pioneering company in the AI ethics space, dedicated to ensuring that artificial intelligence serves humanity responsibly. We combine cutting-edge technology with ethical frameworks to deliver solutions that build trust and ensure compliance in an AI-driven world.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
