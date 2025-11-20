import { Scale, Settings, ClipboardCheck, GraduationCap } from "lucide-react";

export default function Services() {
  const services = [
    {
      icon: <Scale className="text-2xl" />,
      title: "AI Ethics Evaluator",
      description: "Comprehensive evaluation of AI systems for bias, fairness, and transparency. Generate detailed ethics reports with actionable insights and recommendations for improvement.",
      bgColor: "bg-blue-500"
    },
    {
      icon: <Settings className="text-2xl" />,
      title: "AI Governance & Risk Frameworks",
      description: "Build robust governance strategies with comprehensive risk scoring systems and accountability tracking mechanisms for complete AI oversight.",
      bgColor: "bg-green-500"
    },
    {
      icon: <ClipboardCheck className="text-2xl" />,
      title: "Audit & Compliance Automation",
      description: "Automated compliance checks for GDPR, EU AI Act, CCPA, HIPAA, and other regulations. Streamline your compliance processes with intelligent automation.",
      bgColor: "bg-purple-500"
    },
    {
      icon: <GraduationCap className="text-2xl" />,
      title: "Training & Consulting",
      description: "Comprehensive training programs and enterprise consulting services to educate teams and implement best practices in AI ethics and responsible innovation.",
      bgColor: "bg-orange-500"
    }
  ];

  return (
    <section id="services" className="py-16 bg-gray-50" data-testid="services-section">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-gray-900 mb-4 fade-in" data-testid="services-title">Our Services</h2>
          <p className="text-xl text-gray-600 fade-in" data-testid="services-subtitle">Comprehensive AI ethics solutions tailored to your needs</p>
        </div>
        
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {services.map((service, index) => (
            <div key={index} className="bg-white p-8 rounded-lg shadow-md hover:shadow-lg transition duration-300 fade-in" data-testid={`service-card-${index}`}>
              <div className="flex items-center mb-6">
                <div className={`${service.bgColor} text-white p-3 rounded-lg mr-4`}>
                  {service.icon}
                </div>
                <h3 className="text-2xl font-semibold" data-testid={`service-title-${index}`}>{service.title}</h3>
              </div>
              <p className="text-gray-600 text-lg leading-relaxed" data-testid={`service-description-${index}`}>
                {service.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
