import { Globe, Lock, TrendingUp, Cloud, Handshake, Zap } from "lucide-react";

export default function WhyChooseUs() {
  const features = [
    {
      icon: <Globe className="text-2xl text-blue-200" />,
      title: "Global AI Compliance Coverage",
      description: "Comprehensive coverage of international AI regulations and standards"
    },
    {
      icon: <Lock className="text-2xl text-blue-200" />,
      title: "Enterprise-Grade Security",
      description: "Bank-level security and encryption for all your sensitive data"
    },
    {
      icon: <TrendingUp className="text-2xl text-blue-200" />,
      title: "Customizable Dashboards",
      description: "Tailored reporting and analytics to meet your specific needs"
    },
    {
      icon: <Cloud className="text-2xl text-blue-200" />,
      title: "Cloud & On-Premise Deployment",
      description: "Flexible deployment options to suit your infrastructure"
    },
    {
      icon: <Handshake className="text-2xl text-blue-200" />,
      title: "Trusted Partner for AI Ethics",
      description: "Proven track record with industry leaders and innovators"
    },
    {
      icon: <Zap className="text-2xl text-blue-200" />,
      title: "Rapid Implementation",
      description: "Quick deployment with minimal disruption to your operations"
    }
  ];

  return (
    <section className="py-16 bg-primary-800 text-white" data-testid="why-choose-us-section">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold mb-4 fade-in" data-testid="why-choose-us-title">Why Choose DATAQUOTIENT</h2>
          <p className="text-xl text-blue-200 fade-in" data-testid="why-choose-us-subtitle">Your trusted partner for responsible AI innovation</p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <div key={index} className="text-center fade-in" data-testid={`why-choose-us-feature-${index}`}>
              <div className="bg-white bg-opacity-10 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                {feature.icon}
              </div>
              <h3 className="text-xl font-semibold mb-3" data-testid={`why-choose-us-feature-title-${index}`}>{feature.title}</h3>
              <p className="text-blue-200" data-testid={`why-choose-us-feature-description-${index}`}>{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
