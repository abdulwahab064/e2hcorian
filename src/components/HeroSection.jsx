import React from "react";
import { Button } from "@/components/ui/button";
import { ArrowRight, Phone, MessageCircle } from "lucide-react";
import corianKitchenImg from "../assets/images/corian-kitchen.jpg";

const HeroSection = () => {
  const scrollToSection = (sectionId) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  const handleGetQuote = () => {
    // Scroll to contact section
    scrollToSection("contact");
  };

  const handleContactUs = () => {
    // Open WhatsApp with pre-filled message
    const ownerNumber = "+923150599906";
    const message =
      "Hello! I am interested in your Corian fabrication services. Could you please provide more information?";
    const whatsappUrl = `https://wa.me/${ownerNumber}?text=${encodeURIComponent(
      message
    )}`;
    window.open(whatsappUrl, "_blank");
  };

  return (
    <section
      id="home"
      className="relative h-screen flex items-center justify-center overflow-hidden"
    >
      {/* Background Image */}
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage: `url(${corianKitchenImg})`,
        }}
      >
        {/* Enhanced overlay for better text visibility */}
        <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/60 to-black/40"></div>
        <div className="absolute inset-0"></div>
      </div>

      {/* Animated Background Elements */}
      <div className="absolute inset-0">
        <div className="absolute top-20 left-10 w-32 h-32 bg-orange-500/20 rounded-full animate-pulse"></div>
        <div className="absolute bottom-20 right-10 w-24 h-24 bg-blue-500/20 rounded-full animate-bounce"></div>
        <div className="absolute top-1/2 left-1/4 w-16 h-16 bg-white/10 rounded-full animate-ping"></div>
        <div className="absolute top-1/3 right-1/3 w-20 h-20 bg-orange-400/15 rounded-full animate-pulse animation-delay-1000"></div>
      </div>

      {/* Content */}
      <div className="relative z-10 text-center text-white px-4 max-w-6xl mx-auto pt-0 lg:pt-0">
        <div className="animate-fade-in-up">
          <h1 className="text-3xl md:text-6xl lg:text-7xl font-bold mb-4 md:mb-6 leading-tight drop-shadow-2xl">
            <span className="block text-white drop-shadow-lg">E2H Corian</span>
            <span className="block text-orange-500 drop-shadow-lg">
              Fabrication
            </span>
          </h1>
        </div>

        <div className="animate-fade-in-up animation-delay-200">
          <p className="text-lg md:text-2xl lg:text-3xl mb-3 md:mb-4 font-light text-gray-100 drop-shadow-lg">
            Premium Corian Work, LED Mirrors,
          </p>
          <p className="text-lg md:text-2xl lg:text-3xl mb-6 md:mb-8 font-light text-gray-100 drop-shadow-lg">
            Aluminum & Glass Solutions
          </p>
        </div>

        <div className="animate-fade-in-up animation-delay-400">
          <p className="text-base md:text-xl mb-8 md:mb-12 text-gray-100 max-w-3xl mx-auto drop-shadow-lg">
            Transform your spaces with our expert craftsmanship in Corian
            fabrication, custom LED mirrors, precision aluminum work, and
            elegant glass solutions.
          </p>
        </div>

        <div className="animate-fade-in-up animation-delay-600 flex flex-col sm:flex-row gap-6 justify-center items-center">
          <Button
            onClick={() => scrollToSection("gallery")}
            className="bg-orange-500 hover:bg-orange-600 text-white px-8 py-4 rounded-full text-lg font-semibold transition-all duration-300 hover:scale-105 hover:shadow-2xl group border-2 border-orange-500 hover:border-orange-600"
          >
            View Our Work
            <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </Button>

          <Button
            onClick={handleGetQuote}
            className="bg-transparent border-2 border-white text-white hover:bg-white hover:text-gray-900 px-8 py-4 rounded-full text-lg font-semibold transition-all duration-300 hover:scale-105 hover:shadow-2xl backdrop-blur-sm"
          >
            <Phone className="mr-2 w-5 h-5" />
            Get Free Quote
          </Button>

          <Button
            onClick={handleContactUs}
            className="bg-green-500 hover:bg-green-600 text-white px-8 py-4 rounded-full text-lg font-semibold transition-all duration-300 hover:scale-105 hover:shadow-2xl border-2 border-green-500 hover:border-green-600"
          >
            <MessageCircle className="mr-2 w-5 h-5" />
            Contact Us
          </Button>
        </div>

        {/* Stats Section */}
        {/* <div className="animate-fade-in-up animation-delay-800 mt-16 grid grid-cols-2 md:grid-cols-4 gap-8 max-w-4xl mx-auto">
          <div className="text-center bg-black/30 backdrop-blur-sm rounded-xl p-4 hover:bg-black/40 transition-all duration-300">
            <div className="text-3xl md:text-4xl font-bold text-orange-400 mb-2 drop-shadow-lg">500+</div>
            <div className="text-sm md:text-base text-gray-200 drop-shadow-lg">Projects Completed</div>
          </div>
          <div className="text-center bg-black/30 backdrop-blur-sm rounded-xl p-4 hover:bg-black/40 transition-all duration-300">
            <div className="text-3xl md:text-4xl font-bold text-orange-400 mb-2 drop-shadow-lg">10+</div>
            <div className="text-sm md:text-base text-gray-200 drop-shadow-lg">Years Experience</div>
          </div>
          <div className="text-center bg-black/30 backdrop-blur-sm rounded-xl p-4 hover:bg-black/40 transition-all duration-300">
            <div className="text-3xl md:text-4xl font-bold text-orange-400 mb-2 drop-shadow-lg">100%</div>
            <div className="text-sm md:text-base text-gray-200 drop-shadow-lg">Client Satisfaction</div>
          </div>
          <div className="text-center bg-black/30 backdrop-blur-sm rounded-xl p-4 hover:bg-black/40 transition-all duration-300">
            <div className="text-3xl md:text-4xl font-bold text-orange-400 mb-2 drop-shadow-lg">24/7</div>
            <div className="text-sm md:text-base text-gray-200 drop-shadow-lg">Support Available</div>
          </div>
        </div> */}
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce hidden lg:block">
        <div className="w-6 h-10 border-2 border-white rounded-full flex justify-center backdrop-blur-sm">
          <div className="w-1 h-3 bg-white rounded-full mt-2 animate-pulse"></div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;