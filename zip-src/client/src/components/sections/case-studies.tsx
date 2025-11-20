export default function CaseStudies() {
  const caseStudies = [
    {
      title: "Smart Home AI Risk Assessment",
      result: "65% Reduction in Compliance Gaps",
      description: "Implemented comprehensive risk assessment framework for a leading smart home technology company, identifying and addressing critical compliance gaps while maintaining user privacy and system efficiency.",
      image: "https://images.unsplash.com/photo-1556075798-4825dfaaf498?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=400",
      badgeColor: "bg-green-100 text-green-800"
    },
    {
      title: "Healthcare AI Framework",
      result: "GDPR & EU AI Act Compliant in 4 Weeks",
      description: "Deployed rapid compliance framework for a healthcare AI startup, achieving full GDPR and EU AI Act compliance while enabling faster time-to-market for critical medical AI applications.",
      image: "https://images.unsplash.com/photo-1559757148-5c350d0d3c56?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=400",
      badgeColor: "bg-blue-100 text-blue-800"
    }
  ];

  return (
    <section id="case-studies" className="py-16 bg-gray-50" data-testid="case-studies-section">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-gray-900 mb-4 fade-in" data-testid="case-studies-title">Success Stories & Impact</h2>
          <p className="text-xl text-gray-600 fade-in" data-testid="case-studies-subtitle">Real results from our AI ethics implementations</p>
        </div>
        
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {caseStudies.map((study, index) => (
            <div key={index} className="bg-white p-8 rounded-lg shadow-md hover:shadow-lg transition duration-300 fade-in" data-testid={`case-study-card-${index}`}>
              <img 
                src={study.image} 
                alt={`${study.title} case study`} 
                className="rounded-lg mb-6 w-full h-48 object-cover"
                data-testid={`case-study-image-${index}`}
              />
              <h3 className="text-2xl font-semibold mb-4 text-primary-800" data-testid={`case-study-title-${index}`}>{study.title}</h3>
              <div className="flex items-center mb-4">
                <div className={`${study.badgeColor} px-4 py-2 rounded-full text-lg font-semibold`} data-testid={`case-study-result-${index}`}>
                  {study.result}
                </div>
              </div>
              <p className="text-gray-600 text-lg leading-relaxed" data-testid={`case-study-description-${index}`}>
                {study.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
