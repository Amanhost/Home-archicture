import { Award, Users, TrendingUp, Shield } from 'lucide-react';

export default function About() {
  const stats = [
    { icon: Users, value: '500+', label: 'Happy Clients' },
    { icon: Award, value: '15+', label: 'Years Experience' },
    { icon: TrendingUp, value: '100%', label: 'Success Rate' },
    { icon: Shield, value: 'Licensed', label: 'Professional' },
  ];

  return (
    <section id="about" className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">About Us</h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Professional civil engineering expertise dedicated to bringing your dream home to life
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-12 items-center mb-16">
          <div>
            <img
              src="https://images.pexels.com/photos/3862130/pexels-photo-3862130.jpeg?auto=compress&cs=tinysrgb&w=800"
              alt="Civil engineer working on plans"
              className="rounded-lg shadow-xl"
            />
          </div>

          <div>
            <h3 className="text-2xl font-bold text-gray-900 mb-4">Your Trusted Civil Engineering Partner</h3>
            <p className="text-gray-600 mb-6">
              With over 15 years of experience in civil engineering and architectural design, we specialize
              in creating budget-friendly, structurally sound, and aesthetically pleasing homes for families
              across the region.
            </p>
            <p className="text-gray-600 mb-6">
              Our approach combines technical expertise with a deep understanding of your needs and budget
              constraints. We believe that everyone deserves a well-designed, safe, and beautiful home without
              breaking the bank.
            </p>

            <div className="space-y-4">
              <div className="flex items-start space-x-3">
                <div className="bg-blue-100 p-2 rounded">
                  <Award className="text-blue-600 w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-semibold text-gray-900">Licensed & Certified</h4>
                  <p className="text-gray-600 text-sm">Fully licensed civil engineer with recognized certifications</p>
                </div>
              </div>
              <div className="flex items-start space-x-3">
                <div className="bg-blue-100 p-2 rounded">
                  <Shield className="text-blue-600 w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-semibold text-gray-900">Quality Assured</h4>
                  <p className="text-gray-600 text-sm">Every design meets structural codes and safety standards</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {stats.map((stat) => {
            const Icon = stat.icon;
            return (
              <div key={stat.label} className="bg-gradient-to-br from-blue-50 to-gray-50 p-6 rounded-lg text-center">
                <Icon className="w-10 h-10 text-blue-600 mx-auto mb-3" />
                <p className="text-3xl font-bold text-gray-900 mb-1">{stat.value}</p>
                <p className="text-gray-600 text-sm">{stat.label}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
