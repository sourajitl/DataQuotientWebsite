import { CheckCircle, Shield, Search, BarChart3 } from "lucide-react";

export default function KeyOfferings() {
  const offerings = [
    {
      icon: <CheckCircle className="h-8 w-8 text-green-500" />,
      title: "AI Ethics Compliance Solutions",
      description: "Ensure your AI systems meet regulatory standards and ethical guidelines."
    },
    {
      icon: <Shield className="h-8 w-8 text-blue-500" />,
      title: "Risk Assessment & Governance",
      description: "Build robust governance frameworks with comprehensive risk evaluation."
    },
    {
      icon: <Search className="h-8 w-8 text-purple-500" />,
      title: "AI Audit & Transparency Tools",
      description: "Advanced auditing capabilities for complete AI system transparency."
    },
    {
      icon: <BarChart3 className="h-8 w-8 text-orange-500" />,
      title: "Customizable Reporting",
      description: "Dynamic dashboards with real-time insights and compliance tracking."
    }
  ];

  return (
    <section className="py-16 bg-gray-50" data-testid="key-offerings-section">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-gray-900 mb-4" data-testid="key-offerings-title">Our Key Offerings</h2>
          <p className="text-xl text-gray-600" data-testid="key-offerings-subtitle">Comprehensive AI ethics solutions for responsible innovation</p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {offerings.map((offering, index) => (
            <div key={index} className="bg-white p-6 rounded-lg shadow-md hover:shadow-lg transition duration-300 fade-in" data-testid={`offering-card-${index}`}>
              <div className="mb-4">
                {offering.icon}
              </div>
              <h3 className="text-xl font-semibold mb-3" data-testid={`offering-title-${index}`}>{offering.title}</h3>
              <p className="text-gray-600" data-testid={`offering-description-${index}`}>{offering.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
