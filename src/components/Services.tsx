import { Home, Ruler, Building2, PenTool, HardHat, CheckSquare } from 'lucide-react';

export default function Services() {
  const services = [
    {
      icon: Home,
      title: 'Home Architecture Design',
      description: 'Complete architectural design services tailored to your budget and requirements with modern aesthetics.',
    },
    {
      icon: Ruler,
      title: 'Structural Design',
      description: 'Safe and efficient structural engineering ensuring your home meets all building codes and regulations.',
    },
    {
      icon: Building2,
      title: '2D & 3D Planning',
      description: 'Detailed 2D floor plans and realistic 3D visualizations to help you see your dream home before construction.',
    },
    {
      icon: PenTool,
      title: 'Interior Layout Planning',
      description: 'Optimized interior space planning for maximum functionality and comfort within your available area.',
    },
    {
      icon: HardHat,
      title: 'Construction Consultation',
      description: 'Expert guidance throughout the construction process, from site inspection to final completion.',
    },
    {
      icon: CheckSquare,
      title: 'Vastu-Compliant Design',
      description: 'Traditional Vastu principles integrated into modern architectural design for positive energy flow.',
    },
  ];

  return (
    <section id="services" className="py-20 bg-gradient-to-br from-gray-50 to-blue-50">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Our Services</h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Comprehensive civil engineering and architectural services to bring your vision to life
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service) => {
            const Icon = service.icon;
            return (
              <div
                key={service.title}
                className="bg-white p-8 rounded-xl shadow-lg hover:shadow-2xl transition-all hover:-translate-y-1"
              >
                <div className="bg-blue-100 w-14 h-14 rounded-lg flex items-center justify-center mb-4">
                  <Icon className="text-blue-600 w-7 h-7" />
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-3">{service.title}</h3>
                <p className="text-gray-600">{service.description}</p>
              </div>
            );
          })}
        </div>

        <div className="mt-16 bg-blue-600 rounded-2xl p-8 md:p-12 text-center text-white">
          <h3 className="text-2xl md:text-3xl font-bold mb-4">Why Choose Our Services?</h3>
          <div className="grid md:grid-cols-3 gap-6 mt-8">
            <div>
              <p className="text-4xl font-bold mb-2">Budget-Friendly</p>
              <p className="text-blue-100">Cost-effective solutions without compromising quality</p>
            </div>
            <div>
              <p className="text-4xl font-bold mb-2">Timely Delivery</p>
              <p className="text-blue-100">Projects completed within agreed timelines</p>
            </div>
            <div>
              <p className="text-4xl font-bold mb-2">Expert Team</p>
              <p className="text-blue-100">Experienced professionals dedicated to your project</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
