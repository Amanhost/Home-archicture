import { Check, Star } from 'lucide-react';

export default function Pricing() {
  const packages = [
    {
      name: 'Basic',
      price: '₹15,000',
      description: 'Perfect for small plots and simple designs',
      features: [
        '2D Floor Plan',
        'Basic Elevation Design',
        'Structural Layout',
        'Building Plan Approval Drawings',
        'Up to 3 Revisions',
        'Email Support',
      ],
      popular: false,
    },
    {
      name: 'Standard',
      price: '₹30,000',
      description: 'Ideal for medium-sized family homes',
      features: [
        'Detailed 2D Floor Plans',
        '3D Exterior Rendering',
        'Complete Structural Design',
        'Electrical & Plumbing Layout',
        'Interior Layout Planning',
        'Vastu Consultation',
        'Up to 5 Revisions',
        'Phone & Email Support',
        'Construction Guidance',
      ],
      popular: true,
    },
    {
      name: 'Premium',
      price: '₹50,000',
      description: 'Comprehensive solution for complete projects',
      features: [
        'Complete 2D & 3D Designs',
        'Photorealistic 3D Renders',
        'Advanced Structural Engineering',
        'MEP (Mechanical, Electrical, Plumbing)',
        'Interior & Exterior Design',
        'Vastu Compliant Planning',
        'Material Specifications',
        'Cost Estimation',
        'Unlimited Revisions',
        'On-site Consultation',
        'Dedicated Project Manager',
        'Lifetime Support',
      ],
      popular: false,
    },
  ];

  return (
    <section id="pricing" className="py-20 bg-gradient-to-br from-blue-50 to-gray-50">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Pricing Packages</h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Transparent pricing with no hidden costs. Choose a package that fits your budget
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {packages.map((pkg) => (
            <div
              key={pkg.name}
              className={`bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all ${
                pkg.popular ? 'ring-4 ring-blue-600 transform md:scale-105' : ''
              }`}
            >
              {pkg.popular && (
                <div className="bg-blue-600 text-white text-center py-2 rounded-t-2xl font-semibold flex items-center justify-center space-x-2">
                  <Star size={18} fill="currentColor" />
                  <span>Most Popular</span>
                </div>
              )}
              <div className="p-8">
                <h3 className="text-2xl font-bold text-gray-900 mb-2">{pkg.name}</h3>
                <p className="text-gray-600 text-sm mb-4">{pkg.description}</p>
                <div className="mb-6">
                  <span className="text-4xl font-bold text-gray-900">{pkg.price}</span>
                  <span className="text-gray-600 ml-2">/ project</span>
                </div>

                <ul className="space-y-3 mb-8">
                  {pkg.features.map((feature) => (
                    <li key={feature} className="flex items-start space-x-3">
                      <Check className="text-green-500 w-5 h-5 flex-shrink-0 mt-0.5" />
                      <span className="text-gray-700 text-sm">{feature}</span>
                    </li>
                  ))}
                </ul>

                <button
                  onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
                  className={`w-full py-3 rounded-lg font-semibold transition-all ${
                    pkg.popular
                      ? 'bg-blue-600 text-white hover:bg-blue-700'
                      : 'bg-gray-100 text-gray-900 hover:bg-gray-200'
                  }`}
                >
                  Get Started
                </button>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-12 text-center">
          <p className="text-gray-600 mb-4">Need a custom package? Contact us for personalized pricing</p>
          <button
            onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
            className="text-blue-600 font-semibold hover:text-blue-700"
          >
            Request Custom Quote →
          </button>
        </div>
      </div>
    </section>
  );
}
