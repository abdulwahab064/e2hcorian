import React, { useState } from "react";
import { Button } from "@/components/ui/button";
import { Phone, Mail, MapPin, Clock, MessageCircle } from "lucide-react";

const ContactSection = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    service: "",
    message: "",
  });

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

const handleWhatsApp = () => {
  const ownerNumber = "+923150599906";
  const service = formData.service || "General Inquiry";

  const message = `🚀 *New Service Inquiry!*  

🙋‍♂️ *Name:* ${formData.name || "Not provided"}  
📱 *Phone:* ${formData.phone || "Not provided"}  
📧 *Email:* ${formData.email || "Not provided"}  

✨ *Service:* ${service}  
📝 *Message:* ${formData.message || "No additional details provided."}  

────────────────  
🌍 Submitted via Website Form`;

  const whatsappUrl = `https://wa.me/${ownerNumber}?text=${encodeURIComponent(
    message
  )}`;
  window.open(whatsappUrl, "_blank");
};



  const handleDirectCall = () => {
    window.open("tel:+923150599906", "_self");
  };

  const contactInfo = [
    {
      icon: Phone,
      title: "Phone",
      details: ["+92 315 059 9906", "Available 24/7"],
      action: () => window.open("tel:+923150599906", "_self"),
      color: "text-blue-600",
    },
    {
      icon: Mail,
      title: "Email",
      details: ["sardar.murrad@gmail.com", ""],
      action: () => window.open("mailto:sardar.murrad@gmail.com", "_self"),
      color: "text-orange-600",
    },
    {
      icon: MapPin,
      title: "Address",
      details: ["Iqbal Town Rd, Iqbal Town", "Islamabad, Pakistan"],
      action: () => window.open("https://maps.google.com", "_blank"),
      color: "text-green-600",
    },
    {
      icon: Clock,
      title: "Working Hours",
      details: ["Sat - Thu: Open 24 Hours", "Fri: Closed"],
      action: null,
      color: "text-purple-600",
    },
  ];

  const services = [
    "Customized Corian Work",
    "LED Mirrors",
    "Aluminum Work",
    "Glass Work",
    "Kitchen Countertops",
    "Bathroom Vanities",
    "Other",
  ];

  return (
    <section id="contact" className="py-16 md:py-20 bg-white">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-12 md:mb-16">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 mb-4 md:mb-6">
            Contact <span className="text-orange-500">Us</span>
          </h2>
          <p className="text-lg md:text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
            Ready to transform your space? Get in touch with us today for a free
            consultation and quote. We're here to bring your vision to life.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 md:gap-12 ">
          {/* Contact Form */}
          <div className="bg-gray-50 p-6 md:p-8 rounded-2xl">
            <h3 className="text-2xl md:text-3xl font-bold text-gray-900 mb-6">
              Get Your Quote
            </h3>
            <p className="text-gray-600 mb-6">
              Fill out the form below and we'll contact you via WhatsApp or
              phone with your personalized quote.
            </p>

            <div className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label
                    htmlFor="name"
                    className="block text-sm font-medium text-gray-700 mb-2"
                  >
                    Full Name *
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleInputChange}
                    required
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent transition-colors"
                    placeholder="Your full name"
                  />
                </div>
                <div>
                  <label
                    htmlFor="email"
                    className="block text-sm font-medium text-gray-700 mb-2"
                  >
                    Email Address
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleInputChange}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent transition-colors"
                    placeholder="your.email@example.com"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label
                    htmlFor="phone"
                    className="block text-sm font-medium text-gray-700 mb-2"
                  >
                    Phone Number *
                  </label>
                  <input
                    type="tel"
                    id="phone"
                    name="phone"
                    value={formData.phone}
                    onChange={handleInputChange}
                    required
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent transition-colors"
                    placeholder="+92 XXX XXXXXXX"
                  />
                </div>
                <div>
                  <label
                    htmlFor="service"
                    className="block text-sm font-medium text-gray-700 mb-2"
                  >
                    Service Interested In *
                  </label>
                  <select
                    id="service"
                    name="service"
                    value={formData.service}
                    onChange={handleInputChange}
                    required
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent transition-colors"
                  >
                    <option value="">Select a service</option>
                    {services.map((service, index) => (
                      <option key={index} value={service}>
                        {service}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <label
                  htmlFor="message"
                  className="block text-sm font-medium text-gray-700 mb-2"
                >
                  Project Details
                </label>
                <textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleInputChange}
                  rows={5}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent transition-colors resize-none"
                  placeholder="Tell us about your project requirements, dimensions, timeline, etc..."
                ></textarea>
              </div>

              <div className="flex flex-col sm:flex-row gap-4">
                <Button
                  type="button"
                  onClick={handleWhatsApp}
                  className="flex-1 bg-green-500 hover:bg-green-600 text-white px-6 py-3 rounded-lg font-semibold transition-all duration-300 hover:scale-105"
                >
                  <MessageCircle className="w-5 h-5 mr-2" />
                  Send via WhatsApp
                </Button>
                <Button
                  type="button"
                  onClick={handleDirectCall}
                  className="flex-1 bg-blue-500 hover:bg-blue-600 text-white px-6 py-3 rounded-lg font-semibold transition-all duration-300 hover:scale-105"
                >
                  <Phone className="w-5 h-5 mr-2" />
                  Call Now
                </Button>
              </div>
            </div>
          </div>

          {/* Contact Information */}
          <div className="space-y-8">
            <div>
              <h3 className="text-2xl md:text-3xl font-bold text-gray-900 mb-6">
                Get in Touch
              </h3>
              <p className="text-gray-600 mb-8 leading-relaxed">
                We're here to help you with all your Corian fabrication needs.
                Contact us through any of the following methods:
              </p>
            </div>

            <div className="space-y-6">
              {contactInfo.map((info, index) => {
                const IconComponent = info.icon;
                return (
                  <div
                    key={index}
                    className={`flex items-start space-x-4 p-6 bg-gray-50 rounded-xl hover:bg-gray-100 transition-colors duration-300 ${
                      info.action ? "cursor-pointer" : ""
                    }`}
                    onClick={info.action}
                  >
                    <div
                      className={`w-12 h-12 bg-white rounded-lg flex items-center justify-center flex-shrink-0 shadow-sm`}
                    >
                      <IconComponent className={`w-6 h-6 ${info.color}`} />
                    </div>
                    <div className="flex-1">
                      <h4 className="text-lg font-semibold text-gray-900 mb-2">
                        {info.title}
                      </h4>
                      {info.details.map((detail, detailIndex) => (
                        <p key={detailIndex} className="text-gray-600">
                          {detail}
                        </p>
                      ))}
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Map Placeholder */}
            {/* Embedded Map Section */}
            <div
              className="bg-gray-200 rounded-2xl overflow-hidden"
              onClick={() =>
                window.open(
                  "https://www.google.com/maps/place/Lahore,+Pakistan/",
                  "_blank"
                )
              }
              style={{ cursor: "pointer" }}
            >
              <iframe
  title="E2H Location"
  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3321.293798124794!2d73.1005557!3d33.6495485!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x38dfeb005feaf071%3A0xa4861176684868d2!2sE2H%20Corian%20fabrication%2C%20customized%20Corian%20work%2C%20Led%20mirrors%2C%20Alimunium%20and%20Glass%20work.%20Sardar%20Murrad!5e0!3m2!1sen!2s!4v1753002511371!5m2!1sen!2s"
  className="border-0 w-full h-64 md:h-96"
  allowFullScreen=""
  loading="lazy"
  referrerPolicy="no-referrer-when-downgrade"
/>

            </div>
          </div>
        </div>

        {/* Emergency Contact */}
        <div className="mt-16 text-center bg-gradient-to-r from-orange-500 to-orange-600 p-8 md:p-12 rounded-2xl text-white">
          <h3 className="text-2xl md:text-3xl font-bold mb-4">
            Need Immediate Assistance?
          </h3>
          <p className="text-lg md:text-xl mb-6 opacity-90">
            For urgent inquiries or emergency services, call us directly
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button
              onClick={() => window.open("tel:+923150599906", "_self")}
              className="bg-white text-orange-500 hover:bg-gray-100 px-8 py-3 rounded-full text-lg font-semibold transition-all duration-300 hover:scale-105"
            >
              <Phone className="w-5 h-5 mr-2" />
              Call: +92 315 059 9906
            </Button>
            <Button
              onClick={() => {
                const message =
                  "Hello! I need immediate assistance with my Corian project.";
                const whatsappUrl = `https://wa.me/+923150599906?text=${encodeURIComponent(
                  message
                )}`;
                window.open(whatsappUrl, "_blank");
              }}
              className="bg-green-500 text-white hover:bg-green-600 px-8 py-3 rounded-full text-lg font-semibold transition-all duration-300 hover:scale-105"
            >
              <MessageCircle className="w-5 h-5 mr-2" />
              WhatsApp Now
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;
