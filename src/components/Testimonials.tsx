import { Star, Quote } from "lucide-react";
import aman from "../asset/Image/aman.png";

export default function Testimonials() {
  const testimonials = [
    {
      name: "Aman Prakash",
      location: "Jaunpur",
      rating: 5,
      text: "Outstanding experience! The team designed our dream home while staying perfectly within our budget. The 3D visualizations made every detail crystal clear. Truly professional and highly recommended.",
      image: aman,
    },
    {
      name: "Rajesh Kumar",
      location: "Delhi",
      rating: 5,
      text: "Excellent service! Got my dream home designed within budget. The 3D visuals helped us understand everything perfectly. Highly recommended for anyone building on a budget.",
      image:
        "https://images.pexels.com/photos/2379004/pexels-photo-2379004.jpeg?auto=compress&cs=tinysrgb&w=200",
    },
    {
      name: "Priya Sharma",
      location: "Mumbai",
      rating: 5,
      text: "Very professional and patient. They incorporated all our Vastu requirements without compromising on modern design. The structural plan was perfect and approved without any issues.",
      image:
        "https://images.pexels.com/photos/1239291/pexels-photo-1239291.jpeg?auto=compress&cs=tinysrgb&w=200",
    },
    {
      name: "Amit Patel",
      location: "Ahmedabad",
      rating: 5,
      text: "Best decision we made for our house construction. The detailed plans and constant guidance throughout the project made everything smooth. Worth every rupee!",
      image:
        "https://images.pexels.com/photos/1222271/pexels-photo-1222271.jpeg?auto=compress&cs=tinysrgb&w=200",
    },
    {
      name: "Sunita Reddy",
      location: "Hyderabad",
      rating: 5,
      text: "Amazing work on our small plot. They maximized every inch of space intelligently. The interior layout is so functional and beautiful. Great value for money!",
      image:
        "https://images.pexels.com/photos/774909/pexels-photo-774909.jpeg?auto=compress&cs=tinysrgb&w=200",
    },
    {
      name: "Vikram Singh",
      location: "Jaipur",
      rating: 4,
      text: "Professional approach and timely delivery. The construction consultation was invaluable. They saved us from many potential mistakes and extra costs.",
      image:
        "https://images.pexels.com/photos/1681010/pexels-photo-1681010.jpeg?auto=compress&cs=tinysrgb&w=200",
    },
    {
      name: "Meena Iyer",
      location: "Bangalore",
      rating: 4,
      text: "Trustworthy and reliable. Got exactly what was promised. The structural design is solid and the house has been standing strong for 3 years now. Thank you!",
      image:
        "https://images.pexels.com/photos/1181686/pexels-photo-1181686.jpeg?auto=compress&cs=tinysrgb&w=200",
    },
  ];

  return (
    <section id="testimonials" className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            What Our Clients Say
          </h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Don't just take our word for it. Here's what our satisfied clients
            have to say
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <div
              key={index}
              className="bg-gradient-to-br from-blue-50 to-gray-50 p-8 rounded-xl shadow-lg hover:shadow-2xl transition-all"
            >
              <Quote className="text-blue-600 w-10 h-10 mb-4" />

              <div className="flex mb-4">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <Star
                    key={i}
                    className="w-5 h-5 text-yellow-400 fill-current"
                  />
                ))}
              </div>

              <p className="text-gray-700 mb-6 italic">"{testimonial.text}"</p>

              <div className="flex items-center space-x-4">
                <img
                  src={testimonial.image}
                  alt={testimonial.name}
                  className="w-12 h-12 rounded-full object-cover"
                />
                <div>
                  <p className="font-semibold text-gray-900">
                    {testimonial.name}
                  </p>
                  <p className="text-sm text-gray-600">
                    {testimonial.location}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-12 bg-blue-600 rounded-2xl p-8 text-center text-white">
          <h3 className="text-2xl font-bold mb-2">Join Our Happy Clients</h3>
          <p className="mb-6 text-blue-100">
            500+ families have trusted us with their dream homes
          </p>
          <button
            onClick={() =>
              document
                .getElementById("contact")
                ?.scrollIntoView({ behavior: "smooth" })
            }
            className="bg-white text-blue-600 px-8 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-all"
          >
            Start Your Project Today
          </button>
        </div>
      </div>
    </section>
  );
}
