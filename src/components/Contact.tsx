import { useState } from "react";
import { Phone, Mail, MapPin, Clock, Send, MessageCircle } from "lucide-react";
import emailjs from "emailjs-com";

export default function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    plotSize: "",
    budget: "",
    message: "",
  });

  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    emailjs
      .send(
        "service_cn7agso",
        "template_sf5zomv",
        formData,
        "7h2zVXJfRRrsMfrqg",
      )
      .then(() => {
        setSubmitted(true);
        setTimeout(() => setSubmitted(false), 3000);
      })
      .catch((error) => {
        console.error("Email error:", error);
        alert("Failed to send message. Please try again.");
      })
      .finally(() => {
        setLoading(false);
      });

    setFormData({
      name: "",
      email: "",
      phone: "",
      plotSize: "",
      budget: "",
      message: "",
    });
  };

  const whatsappMessage = `Hello, I am ${formData.name}
Email: ${formData.email}
Phone: ${formData.phone}
Plot Size: ${formData.plotSize}
Budget: ${formData.budget}
Message: ${formData.message}`;

  const contactInfo = [
    {
      icon: Phone,
      title: "Phone",
      details: "+91 6393086517",
      link: "tel:+916393086517",
    },
    {
      icon: Mail,
      title: "Email",
      details: "info@civilarchdesign.com",
      link: "mailto:info@civilarchdesign.com",
    },
    {
      icon: MapPin,
      title: "Location",
      details: "Visit us for consultation",
      link: "#",
    },
    {
      icon: Clock,
      title: "Working Hours",
      details: "Mon-Sat: 9AM - 7PM",
      link: "#",
    },
  ];

  return (
    <section
      id="contact"
      className="py-20 bg-gradient-to-br from-gray-50 to-blue-50"
    >
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Get In Touch
          </h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Ready to start your dream project? Contact us today for a free
            consultation
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-12 max-w-6xl mx-auto">
          {/* LEFT — FORM */}
          <div>
            <h3 className="text-2xl font-bold text-gray-900 mb-6">
              Send Us a Message
            </h3>

            {submitted && (
              <div className="bg-green-100 border border-green-400 text-green-700 px-4 py-3 rounded mb-4">
                ✅ Message sent successfully!
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-4">
              <input
                type="text"
                required
                value={formData.name}
                onChange={(e) =>
                  setFormData({ ...formData, name: e.target.value })
                }
                className="w-full px-4 py-3 border border-gray-300 rounded-lg"
                placeholder="Full Name"
              />

              <div className="grid grid-cols-2 gap-4">
                <input
                  type="email"
                  required
                  value={formData.email}
                  onChange={(e) =>
                    setFormData({ ...formData, email: e.target.value })
                  }
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg"
                  placeholder="Email"
                />

                <input
                  type="tel"
                  required
                  value={formData.phone}
                  onChange={(e) =>
                    setFormData({ ...formData, phone: e.target.value })
                  }
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg"
                  placeholder="Phone"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <input
                  type="text"
                  value={formData.plotSize}
                  onChange={(e) =>
                    setFormData({ ...formData, plotSize: e.target.value })
                  }
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg"
                  placeholder="Plot Size (sq.ft)"
                />

                <select
                  value={formData.budget}
                  onChange={(e) =>
                    setFormData({ ...formData, budget: e.target.value })
                  }
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg"
                >
                  <option value="">Budget Range</option>
                  <option value="10-20L">₹10-20 Lakhs</option>
                  <option value="20-30L">₹20-30 Lakhs</option>
                  <option value="30-50L">₹30-50 Lakhs</option>
                  <option value="50L+">₹50+ Lakhs</option>
                </select>
              </div>

              <textarea
                required
                value={formData.message}
                onChange={(e) =>
                  setFormData({ ...formData, message: e.target.value })
                }
                rows={4}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg"
                placeholder="Project Details"
              />

              {/* EMAIL BUTTON */}
              <button
                type="submit"
                disabled={loading}
                className="w-full bg-blue-600 text-white py-4 rounded-lg font-semibold hover:bg-blue-700 transition-all flex items-center justify-center space-x-2"
              >
                <span>{loading ? "Sending..." : "Send Message"}</span>
                <Send size={18} />
              </button>

              {/* WHATSAPP BUTTON */}
              <a
                href={`https://api.whatsapp.com/send?phone=916393086517&text=${encodeURIComponent(whatsappMessage)}`}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full bg-green-600 text-white py-4 rounded-lg font-semibold hover:bg-green-700 transition-all flex items-center justify-center space-x-2"
              >
                <MessageCircle size={18} />
                <span>Chat on WhatsApp</span>
              </a>
            </form>
          </div>

          {/* RIGHT — CONTACT INFO */}
          <div>
            <h3 className="text-2xl font-bold text-gray-900 mb-6">
              Contact Information
            </h3>

            <div className="space-y-6">
              {contactInfo.map((info) => {
                const Icon = info.icon;
                return (
                  <a
                    key={info.title}
                    href={info.link}
                    className="flex items-start space-x-4 p-4 bg-white rounded-lg shadow hover:shadow-lg transition-all"
                  >
                    <div className="bg-blue-100 p-3 rounded-lg">
                      <Icon className="text-blue-600 w-6 h-6" />
                    </div>
                    <div>
                      <p className="font-semibold text-gray-900">
                        {info.title}
                      </p>
                      <p className="text-gray-600">{info.details}</p>
                    </div>
                  </a>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
