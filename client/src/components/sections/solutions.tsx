import { Building2, Rocket, University } from "lucide-react";

export default function Solutions() {
  const solutions = [
    {
      icon: <Building2 className="text-3xl text-blue-600" />,
      title: "For Enterprises",
      description: "Comprehensive AI compliance dashboards and ethical monitoring solutions designed for large-scale enterprise environments with complex AI deployments.",
      bgGradient: "from-blue-50 to-blue-100",
      borderColor: "border-blue-200",
      titleColor: "text-blue-800",
      image: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=400"
    },
    {
      icon: <Rocket className="text-3xl text-green-600" />,
      title: "For Startups",
      description: "Pre-built AI compliance modules and plug-and-play solutions that enable startups to launch faster while maintaining ethical standards from day one.",
      bgGradient: "from-green-50 to-green-100",
      borderColor: "border-green-200",
      titleColor: "text-green-800",
      image: "https://images.unsplash.com/photo-1559136555-9303baea8ebd?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=400"
    },
    {
      icon: <University className="text-3xl text-purple-600" />,
      title: "For Governments/NGOs",
      description: "Specialized AI ethics dashboards and societal impact assessment tools designed for public sector organizations and non-governmental entities.",
      bgGradient: "from-purple-50 to-purple-100",
      borderColor: "border-purple-200",
      titleColor: "text-purple-800",
      image: "https://images.unsplash.com/photo-1494145904049-0dca59b4bbad?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=400"
    }
  ];

  return (
    <section id="solutions" className="py-16 bg-white" data-testid="solutions-section">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-gray-900 mb-4 fade-in" data-testid="solutions-title">Solutions by Segment</h2>
          <p className="text-xl text-gray-600 fade-in" data-testid="solutions-subtitle">Tailored AI ethics solutions for every organization</p>
        </div>
        
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {solutions.map((solution, index) => (
            <div key={index} className={`bg-gradient-to-br ${solution.bgGradient} p-8 rounded-lg border ${solution.borderColor} fade-in`} data-testid={`solution-card-${index}`}>
              <img 
                src={solution.image} 
                alt={`${solution.title} illustration`} 
                className="rounded-lg mb-6 w-full h-40 object-cover"
                data-testid={`solution-image-${index}`}
              />
              <div className="mb-4">
                {solution.icon}
              </div>
              <h3 className={`text-2xl font-semibold mb-4 ${solution.titleColor}`} data-testid={`solution-title-${index}`}>{solution.title}</h3>
              <p className="text-gray-700 text-lg leading-relaxed" data-testid={`solution-description-${index}`}>
                {solution.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
