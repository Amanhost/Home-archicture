import { ExternalLink, Home, Building, Warehouse } from 'lucide-react';

export default function Portfolio() {
  const projects = [
    {
      image: 'https://images.pexels.com/photos/1396122/pexels-photo-1396122.jpeg?auto=compress&cs=tinysrgb&w=800',
      title: 'Modern Family Home',
      category: 'Residential',
      location: 'Plot Size: 1200 sq.ft',
      icon: Home,
    },
    {
      image: 'https://images.pexels.com/photos/1643383/pexels-photo-1643383.jpeg?auto=compress&cs=tinysrgb&w=800',
      title: 'Budget Villa Design',
      category: 'Residential',
      location: 'Plot Size: 2000 sq.ft',
      icon: Home,
    },
    {
      image: 'https://images.pexels.com/photos/259588/pexels-photo-259588.jpeg?auto=compress&cs=tinysrgb&w=800',
      title: 'Duplex House Plan',
      category: 'Residential',
      location: 'Plot Size: 1500 sq.ft',
      icon: Building,
    },
    {
      image: 'https://images.pexels.com/photos/1732414/pexels-photo-1732414.jpeg?auto=compress&cs=tinysrgb&w=800',
      title: 'Contemporary Home',
      category: 'Residential',
      location: 'Plot Size: 1800 sq.ft',
      icon: Home,
    },
    {
      image: 'https://images.pexels.com/photos/2581922/pexels-photo-2581922.jpeg?auto=compress&cs=tinysrgb&w=800',
      title: 'Small Plot Design',
      category: 'Residential',
      location: 'Plot Size: 800 sq.ft',
      icon: Home,
    },
    {
      image: 'https://images.pexels.com/photos/3288102/pexels-photo-3288102.png?auto=compress&cs=tinysrgb&w=800',
      title: 'Commercial Building',
      category: 'Commercial',
      location: 'Plot Size: 3000 sq.ft',
      icon: Warehouse,
    },
  ];

  return (
    <section id="portfolio" className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Our Portfolio</h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Browse through our completed projects and see the quality of work we deliver
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => {
            const Icon = project.icon;
            return (
              <div
                key={index}
                className="group relative overflow-hidden rounded-xl shadow-lg hover:shadow-2xl transition-all"
              >
                <div className="aspect-[4/3] overflow-hidden">
                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                </div>
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity">
                  <div className="absolute bottom-0 left-0 right-0 p-6 text-white">
                    <div className="flex items-center space-x-2 mb-2">
                      <Icon className="w-5 h-5" />
                      <span className="text-sm font-medium">{project.category}</span>
                    </div>
                    <h3 className="text-xl font-bold mb-1">{project.title}</h3>
                    <p className="text-sm text-gray-200">{project.location}</p>
                  </div>
                  <div className="absolute top-4 right-4">
                    <div className="bg-white/20 backdrop-blur-sm p-2 rounded-full">
                      <ExternalLink className="w-5 h-5 text-white" />
                    </div>
                  </div>
                </div>
                <div className="p-6 bg-white">
                  <div className="flex items-center space-x-2 text-blue-600 mb-2">
                    <Icon className="w-4 h-4" />
                    <span className="text-sm font-medium">{project.category}</span>
                  </div>
                  <h3 className="text-lg font-bold text-gray-900 mb-1">{project.title}</h3>
                  <p className="text-sm text-gray-600">{project.location}</p>
                </div>
              </div>
            );
          })}
        </div>

        <div className="text-center mt-12">
          <button
            onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
            className="bg-blue-600 text-white px-8 py-3 rounded-lg font-semibold hover:bg-blue-700 transition-all inline-flex items-center space-x-2"
          >
            <span>Start Your Project</span>
            <ExternalLink size={18} />
          </button>
        </div>
      </div>
    </section>
  );
}
