import React, { useState, useEffect } from "react";
import {
  Star,
  Users,
  Building,
  Award,
  TrendingUp,
  ArrowRight,
  Quote,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { motion, AnimatePresence } from "framer-motion";

// Import images from src/assets/images

import cheezious from "../assets/images/Cheezious.png";
import dWatson from "../assets/images/dwatson.png";
import kfcLogo from "../assets/images/KFC-Logo.png";
import pcLogo from "../assets/images/pc-logo.png";
import albaik from "../assets/images/AlBaik.png";
import kort from "../assets/images/Kortlogo.png";
import zeta from "../assets/images/zeta.png";
import melthype from "../assets/images/Melthype.png";

const ClientsSection = () => {
  const [currentTestimonial, setCurrentTestimonial] = useState(0);
  const [currentIndex, setCurrentIndex] = useState(0); // ✅ Added

  const scrollToSection = (sectionId) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  const stats = [
    {
      icon: Building,
      number: "500+",
      label: "Projects Completed",
      description:
        "Successfully delivered projects across residential and commercial sectors",
      color: "text-blue-600",
      bgColor: "bg-blue-100",
    },
    {
      icon: Users,
      number: "300+",
      label: "Happy Clients",
      description: "Satisfied customers who trust our quality and service",
      color: "text-green-600",
      bgColor: "bg-green-100",
    },
    {
      icon: Award,
      number: "10+",
      label: "Years Experience",
      description:
        "Decade of expertise in Corian fabrication and related services",
      color: "text-purple-600",
      bgColor: "bg-purple-100",
    },
    {
      icon: TrendingUp,
      number: "98%",
      label: "Client Retention",
      description: "High client satisfaction and repeat business rate",
      color: "text-orange-600",
      bgColor: "bg-orange-100",
    },
  ];

  const testimonials = [
    {
      id: 1,
      name: "Ahmed Hassan",
      company: "Luxury Homes Ltd.",
      rating: 5,
      text: "E2H Corian Fabrication exceeded our expectations. The quality of their Corian work is outstanding, and their attention to detail is remarkable. Highly recommended for any premium project.",
      project: "Residential Kitchen Renovation",
    },
    {
      id: 2,
      name: "Sarah Khan",
      company: "Modern Interiors",
      rating: 5,
      text: "Working with Sardar Murrad and his team was a pleasure. They delivered our LED mirror project on time and within budget. The craftsmanship is top-notch.",
      project: "Commercial Bathroom Fit-out",
    },
    {
      id: 3,
      name: "Michael Roberts",
      company: "Elite Construction",
      rating: 5,
      text: "The aluminum and glass work done by E2H was exceptional. Their professional approach and quality delivery made our project a success. Will definitely work with them again.",
      project: "Office Building Facade",
    },
  ];

  // Animated company names
  const trustedCompanies = [
    { name: "Cheezious", image: cheezious },
    { name: "D Watson", image: dWatson },
    { name: "KFC", image: kfcLogo },
    { name: "PC Hotel", image: pcLogo },
    { name: "Al Baik", image: albaik },
    { name: "Kort", image: kort },
    { name: "Zeta", image: zeta },
    { name: "Melthype", image: melthype },
  ];

  // Auto-rotate testimonials
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentTestimonial((prev) => (prev + 1) % testimonials.length);
    }, 5000);
    return () => clearInterval(interval);
  }, [testimonials.length]);

  // Auto-rotate logos with smooth transition
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % trustedCompanies.length);
    }, 3000);
    return () => clearInterval(interval);
  }, [trustedCompanies.length]);

  const getVisibleCompanies = () => {
    const visible = [];
    for (let i = 0; i < 5; i++) {
      const index = (currentIndex + i) % trustedCompanies.length;
      visible.push({
        ...trustedCompanies[index],
        originalIndex: index,
        position: i,
      });
    }
    return visible;
  };

  const visibleCompanies = getVisibleCompanies();

  return (
    <section id="clients" className="py-16 md:py-20 bg-gray-50">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-12 md:mb-16">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 mb-4 md:mb-6">
            Clients & <span className="text-orange-500">Projects</span>
          </h2>
          <p className="text-lg md:text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
            We take pride in our successful partnerships and the trust our
            clients place in us. Here's what our satisfied customers have to say
            about our work.
          </p>
        </div>

        {/* Stats Grid */}
<div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6 md:gap-8 mb-16 md:mb-20">
          {stats.map((stat, index) => {
            const IconComponent = stat.icon;
            return (
              <div
                key={index}
                className="text-center bg-white p-6 md:p-8 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-2 group"
              >
                <div
                  className={`w-16 h-16 md:w-20 md:h-20 ${stat.bgColor} rounded-2xl flex items-center justify-center mx-auto mb-4 md:mb-6 group-hover:scale-110 group-hover:rotate-6 transition-all duration-500`}
                >
                  <IconComponent
                    className={`w-8 h-8 md:w-10 md:h-10 ${stat.color} group-hover:animate-bounce`}
                  />
                </div>
                <div className="text-2xl md:text-3xl font-bold text-gray-900 mb-2 group-hover:text-orange-500 transition-colors duration-300">
                  {stat.number}
                </div>
                <div className="text-sm md:text-base font-semibold text-gray-800 mb-2">
                  {stat.label}
                </div>
                <div className="text-xs md:text-sm text-gray-600 leading-relaxed">
                  {stat.description}
                </div>
              </div>
            );
          })}
        </div>

        {/* Trusted Companies Carousel */}
        <div className="mb-16 md:mb-20">
          <h3 className="text-2xl md:text-3xl font-bold text-center text-gray-900 mb-8 md:mb-12">
            Trusted by Leading Companies
          </h3>

          <div className="relative overflow-hidden p-8 md:p-12">
            <div className="flex items-center justify-center space-x-8 md:space-x-12 h-50">
              {visibleCompanies.map((company, index) => {
                const isCenter = index === 2;
                const isAdjacent = index === 1 || index === 3;
                const isEdge = index === 0 || index === 4;

                let scale = "scale-50";
                let opacity = "opacity-0";
                let transform = "translate-y-0";

                if (isCenter) {
                  scale = "scale-125";
                  opacity = "opacity-100";
                  transform = "translate-y-0 animate-bounce";
                } else if (isAdjacent) {
                  scale = "scale-90";
                  opacity = "opacity-100";
                  transform = "translate-y-2";
                } else if (isEdge) {
                  scale = "scale-60";
                  opacity = "opacity-30";
                  transform = "translate-y-4";
                }

                return (
                  <div
                    key={`${company.originalIndex}-${currentIndex}`}
                    className={`
            flex-shrink-0 transition-all duration-1000 ease-in-out
            ${scale} ${opacity} ${transform}
            ${isCenter ? "z-10" : "z-0"}
          `}
                    style={{
                      transitionProperty: "transform, opacity",
                      transitionTimingFunction: "cubic-bezier(0.4, 0, 0.2, 1)",
                    }}
                  >
                    <img
                      src={company.image}
                      alt={company.name}
                      className="w-32 h-32 md:w-44 md:h-36 object-contain"
                    />
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Testimonials */}
        <div className="mb-16 md:mb-20">
          <h3 className="text-2xl md:text-3xl font-bold text-center text-gray-900 mb-8 md:mb-12">
            What Our Clients Say
          </h3>

          <div className="max-w-4xl mx-auto">
            <div className="bg-white p-8 md:p-12 rounded-3xl shadow-xl relative overflow-hidden">
              {/* Background decoration */}
              <div className="absolute top-0 right-0 w-32 h-32 bg-orange-100 rounded-full -translate-y-16 translate-x-16 opacity-50"></div>
              <div className="absolute bottom-0 left-0 w-24 h-24 bg-blue-100 rounded-full translate-y-12 -translate-x-12 opacity-50"></div>

              <div className="relative z-10">
                {/* Quote Icon */}
                <div className="w-16 h-16 bg-orange-100 rounded-full flex items-center justify-center mx-auto mb-6">
                  <Quote className="w-8 h-8 text-orange-500" />
                </div>

                {/* Testimonial Content */}
                <div className="text-center">
                  <p className="text-lg md:text-xl text-gray-700 leading-relaxed mb-8 italic">
                    "{testimonials[currentTestimonial].text}"
                  </p>

                  <div className="mb-4">
                    <p className="text-sm text-orange-500 font-medium mb-2">
                      Project: {testimonials[currentTestimonial].project}
                    </p>
                  </div>

                  <div className="flex justify-center mb-4">
                    {[...Array(testimonials[currentTestimonial].rating)].map(
                      (_, i) => (
                        <Star
                          key={i}
                          className="w-5 h-5 text-yellow-400 fill-current"
                        />
                      )
                    )}
                  </div>

                  <div>
                    <p className="text-lg font-semibold text-gray-900">
                      {testimonials[currentTestimonial].name}
                    </p>
                    <p className="text-gray-600">
                      {testimonials[currentTestimonial].company}
                    </p>
                  </div>
                </div>

                {/* Testimonial Navigation Dots */}
                <div className="flex justify-center space-x-2 mt-8">
                  {testimonials.map((_, index) => (
                    <button
                      key={index}
                      onClick={() => setCurrentTestimonial(index)}
                      className={`w-3 h-3 rounded-full transition-all duration-300 ${
                        index === currentTestimonial
                          ? "bg-orange-500 scale-125"
                          : "bg-gray-300 hover:bg-gray-400"
                      }`}
                    />
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Call to Action */}
        <div className="text-center bg-gradient-to-r from-orange-500 to-orange-600 p-8 md:p-12 rounded-3xl text-white">
          <h3 className="text-2xl md:text-3xl font-bold mb-4">
            Ready to Join Our Success Stories?
          </h3>
          <p className="text-lg md:text-xl mb-8 opacity-90">
            Let's discuss your project and create something amazing together.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button
              onClick={() => scrollToSection("contact")}
              className="bg-white text-orange-500 hover:bg-gray-100 px-8 py-3 rounded-full text-lg font-semibold transition-all duration-300 hover:scale-105"
            >
              Start Your Project
              <ArrowRight className="ml-2 w-5 h-5" />
            </Button>
            <Button
              onClick={() => scrollToSection("gallery")}
              variant="outline"
              className="bg-transparent border-2 border-white text-white hover:bg-white hover:text-orange-500 px-8 py-3 rounded-full text-lg font-semibold transition-all duration-300 hover:scale-105"
            >
              View More Testimonials
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ClientsSection;
