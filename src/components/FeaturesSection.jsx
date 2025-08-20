import React from 'react';
import { Shield, Sparkles, Wrench, Award, Users, Clock } from 'lucide-react';

const FeaturesSection = () => {
  const features = [
    {
      icon: Shield,
      title: 'Durable & Long-lasting',
      description: 'Our Corian surfaces are built to withstand daily use while maintaining their beauty for years to come.',
      color: 'bg-blue-100 text-blue-600 group-hover:bg-blue-500'
    },
    {
      icon: Sparkles,
      title: 'Easy to Clean',
      description: 'Non-porous surfaces that resist stains and bacteria, making maintenance simple and hygienic.',
      color: 'bg-green-100 text-green-600 group-hover:bg-green-500'
    },
    {
      icon: Wrench,
      title: 'Fully Repairable',
      description: 'Minor scratches and damages can be easily repaired, ensuring your investment lasts longer.',
      color: 'bg-purple-100 text-purple-600 group-hover:bg-purple-500'
    },
    {
      icon: Award,
      title: 'Premium Quality',
      description: 'We use only the finest materials and employ skilled craftsmen to deliver exceptional results.',
      color: 'bg-orange-100 text-orange-600 group-hover:bg-orange-500'
    },
    {
      icon: Users,
      title: 'Expert Team',
      description: 'Our highly qualified staff brings decades of experience in solid surface fabrication.',
      color: 'bg-red-100 text-red-600 group-hover:bg-red-500'
    },
    {
      icon: Clock,
      title: 'Timely Delivery',
      description: 'We pride ourselves on meeting project timelines while delivering outstanding finished products.',
      color: 'bg-indigo-100 text-indigo-600 group-hover:bg-indigo-500'
    }
  ];

  return (
    <section className="py-12 md:py-16 lg:py-20 bg-gray-50">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-12 md:mb-16">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 mb-4 md:mb-6 animate-fade-in-up">
            Why Choose <span className="text-orange-500">E2H Corian</span>
          </h2>
          <p className="text-lg md:text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed animate-fade-in-up animation-delay-200">
            We combine cutting-edge technology with traditional craftsmanship to 
            deliver superior Corian fabrication services that exceed expectations.
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          {features.map((feature, index) => {
            const IconComponent = feature.icon;
            return (
              <div
                key={index}
                className="group bg-white p-6 md:p-8 rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-500 hover:-translate-y-3 cursor-pointer animate-fade-in-up"
                style={{ animationDelay: `${index * 0.1 + 0.3}s` }}
              >
                {/* Animated Icon Container */}
                <div className={`w-16 h-16 md:w-20 md:h-20 ${feature.color} rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 group-hover:rotate-12 transition-all duration-500 relative overflow-hidden`}>
                  {/* Background pulse effect */}
                  <div className="absolute inset-0 bg-white opacity-0 group-hover:opacity-20 rounded-2xl animate-pulse"></div>
                  
                  {/* Icon with multiple animations */}
                  <IconComponent className="w-8 h-8 md:w-10 md:h-10 group-hover:text-white transition-all duration-500 relative z-10 group-hover:animate-bounce" />
                  
                  {/* Floating particles effect */}
                  <div className="absolute top-1 right-1 w-2 h-2 bg-white rounded-full opacity-0 group-hover:opacity-100 group-hover:animate-ping transition-all duration-500"></div>
                </div>

                {/* Content */}
                <h3 className="text-xl md:text-2xl font-bold text-gray-900 mb-3 md:mb-4 group-hover:text-orange-500 transition-colors duration-300">
                  {feature.title}
                </h3>
                <p className="text-gray-600 leading-relaxed text-sm md:text-base group-hover:text-gray-700 transition-colors duration-300">
                  {feature.description}
                </p>

                {/* Animated bottom border */}
                <div className="w-0 h-1 bg-gradient-to-r from-orange-400 to-orange-600 mt-6 group-hover:w-full transition-all duration-700 rounded-full"></div>
                
                {/* Corner decoration */}
                <div className="absolute top-4 right-4 w-3 h-3 border-t-2 border-r-2 border-orange-300 opacity-0 group-hover:opacity-100 transition-all duration-500 transform rotate-45"></div>
              </div>
            );
          })}
        </div>

        {/* Enhanced Bottom Stats */}
        {/* <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-8 mt-12 md:mt-16">
          {[
            { number: '500+', label: 'Projects Completed', icon: '🏗️' },
            { number: '10+', label: 'Years Experience', icon: '⭐' },
            { number: '100%', label: 'Client Satisfaction', icon: '😊' },
            { number: '24/7', label: 'Support Available', icon: '🔧' }
          ].map((stat, index) => (
            <div key={index} className="text-center group cursor-pointer animate-fade-in-up" style={{ animationDelay: `${index * 0.1 + 1}s` }}>
              <div className="text-2xl mb-2 group-hover:animate-bounce">{stat.icon}</div>
              <div className="text-2xl md:text-4xl font-bold text-orange-500 mb-2 group-hover:scale-110 transition-transform duration-300 group-hover:text-orange-600">
                {stat.number}
              </div>
              <div className="text-sm md:text-base text-gray-600 font-medium group-hover:text-gray-800 transition-colors duration-300">
                {stat.label}
              </div>
            </div>
          ))}
        </div> */}
      </div>
    </section>
  );
};

export default FeaturesSection;

