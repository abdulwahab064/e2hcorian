import React from 'react';
import { Button } from '@/components/ui/button';
import { ArrowRight, Hammer, Lightbulb, Wrench, Layers, Phone, Eye } from 'lucide-react';
import corianKitchenImg from '../assets/images/corian-kitchen.jpg';
import ledMirrorImg from '../assets/images/led-mirror.jpg';
import aluminumWorkImg from '../assets/images/aluminum-work.jpg';
import glassWorkImg from '../assets/images/glass-work.jpg';

const ServicesSection = () => {
  const scrollToSection = (sectionId) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleGetQuote = () => {
    scrollToSection('contact');
  };

  const handleViewPortfolio = () => {
    scrollToSection('gallery');
  };

  const services = [
    {
      icon: Hammer,
      title: 'Customized Corian Work',
      description: 'Premium solid surface solutions for kitchens, bathrooms, and commercial spaces. Seamless, durable, and beautiful.',
      image: corianKitchenImg,
      iconColor: 'text-blue-600',
      bgColor: 'bg-blue-100',
      hoverBg: 'group-hover:bg-blue-500',
      features: [
        'Kitchen Countertops',
        'Bathroom Vanities',
        'Reception Desks',
        'Wall Cladding',
        'Custom Shapes & Designs'
      ]
    },
    {
      icon: Lightbulb,
      title: 'LED Mirrors',
      description: 'Modern LED mirrors that combine functionality with style. Perfect for bathrooms, hotels, and commercial spaces.',
      image: ledMirrorImg,
      iconColor: 'text-yellow-600',
      bgColor: 'bg-yellow-100',
      hoverBg: 'group-hover:bg-yellow-500',
      features: [
        'Backlit LED Mirrors',
        'Touch Controls',
        'Anti-fog Technology',
        'Custom Sizes',
        'Energy Efficient'
      ]
    },
    {
      icon: Wrench,
      title: 'Aluminum Work',
      description: 'Precision aluminum fabrication for structural and decorative applications. Lightweight, durable, and versatile.',
      image: aluminumWorkImg,
      iconColor: 'text-gray-600',
      bgColor: 'bg-gray-100',
      hoverBg: 'group-hover:bg-gray-500',
      features: [
        'Structural Frameworks',
        'Decorative Panels',
        'Window Systems',
        'Curtain Walls',
        'Custom Fabrication'
      ]
    },
    {
      icon: Layers,
      title: 'Glass Work',
      description: 'Expert glass installation and fabrication services. From decorative to functional glass solutions.',
      image: glassWorkImg,
      iconColor: 'text-cyan-600',
      bgColor: 'bg-cyan-100',
      hoverBg: 'group-hover:bg-cyan-500',
      features: [
        'Tempered Glass',
        'Decorative Glass',
        'Glass Partitions',
        'Shower Enclosures',
        'Custom Glass Solutions'
      ]
    }
  ];

  return (
    <section id="services" className="py-16 md:py-20 bg-gray-50">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-12 md:mb-16">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 mb-4 md:mb-6">
            Our <span className="text-orange-500">Services</span>
          </h2>
          <p className="text-lg md:text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
            We offer comprehensive fabrication services with expertise in Corian solid surfaces, 
            LED mirrors, aluminum work, and glass solutions. Each project is crafted with precision and care.
          </p>
        </div>

        {/* Services Grid */}
        <div className="space-y-16 md:space-y-20">
          {services.map((service, index) => {
            const IconComponent = service.icon;
            const isEven = index % 2 === 0;
            
            return (
              <div 
                key={index}
                className={`grid grid-cols-1 lg:grid-cols-2 gap-8 md:gap-12 items-center ${
                  isEven ? '' : 'lg:grid-flow-col-dense'
                }`}
              >
                {/* Content */}
                <div className={`space-y-6 ${isEven ? '' : 'lg:col-start-2'}`}>
                  <div className="flex items-center space-x-4">
                    <div className={`w-16 h-16 md:w-20 md:h-20 ${service.bgColor} ${service.hoverBg} rounded-2xl flex items-center justify-center group transition-all duration-500 hover:scale-110 hover:rotate-6 relative overflow-hidden`}>
                      {/* Background pulse effect */}
                      <div className="absolute inset-0 bg-white opacity-0 group-hover:opacity-20 rounded-2xl animate-pulse"></div>
                      
                      {/* Icon with animations */}
                      <IconComponent className={`w-8 h-8 md:w-10 md:h-10 ${service.iconColor} group-hover:text-white transition-all duration-500 relative z-10 group-hover:animate-bounce`} />
                      
                      {/* Floating particles effect */}
                      <div className="absolute top-1 right-1 w-2 h-2 bg-white rounded-full opacity-0 group-hover:opacity-100 group-hover:animate-ping transition-all duration-500"></div>
                    </div>
                    <h3 className="text-2xl md:text-3xl font-bold text-gray-900">{service.title}</h3>
                  </div>
                  
                  <p className="text-lg text-gray-600 leading-relaxed">
                    {service.description}
                  </p>

                  <div className="space-y-3">
                    <h4 className="text-lg font-semibold text-gray-900">What We Offer:</h4>
                    <ul className="space-y-2">
                      {service.features.map((feature, featureIndex) => (
                        <li key={featureIndex} className="flex items-center space-x-3 group">
                          <div className="w-2 h-2 bg-orange-500 rounded-full group-hover:scale-150 transition-transform duration-300"></div>
                          <span className="text-gray-700 group-hover:text-gray-900 transition-colors duration-300">{feature}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <Button 
                    onClick={() => scrollToSection('contact')}
                    className="bg-orange-500 hover:bg-orange-600 text-white px-6 py-3 rounded-full font-semibold transition-all duration-300 hover:scale-105 group shadow-lg hover:shadow-xl"
                  >
                    Learn More
                    <ArrowRight className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" />
                  </Button>
                </div>

                {/* Image */}
                <div className={`relative ${isEven ? '' : 'lg:col-start-1'}`}>
                  <div className="relative overflow-hidden rounded-2xl shadow-2xl group">
                    <img 
                      src={service.image} 
                      alt={service.title}
                      className="w-full h-80 object-cover transition-transform duration-500 group-hover:scale-110"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                    
                    {/* Hover overlay with icon */}
                    <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                      <div className="bg-white/20 backdrop-blur-sm rounded-full p-4">
                        <Eye className="w-8 h-8 text-white" />
                      </div>
                    </div>
                  </div>
                  
                  {/* Floating Badge */}
                  <div className="absolute -top-4 -right-4 bg-orange-500 text-white px-4 py-2 rounded-full text-sm font-semibold shadow-lg animate-pulse">
                    Premium Quality
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Call to Action */}
        <div className="mt-16 md:mt-20 text-center bg-gradient-to-r from-orange-500 to-orange-600 p-8 md:p-12 rounded-3xl text-white">
          <h3 className="text-2xl md:text-3xl font-bold mb-4">Ready to Transform Your Space?</h3>
          <p className="text-lg md:text-xl mb-8 opacity-90">
            Contact us today for a free consultation and quote for your project.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button 
              onClick={handleGetQuote}
              variant="outline"
              className="bg-transparent border-2 border-white text-white hover:bg-white hover:text-orange-500 px-8 py-3 rounded-full text-lg font-semibold transition-all duration-300 hover:scale-105"
            >
              <Phone className="mr-2 w-5 h-5" />
              Get Free Quote
            </Button>
            <Button 
              onClick={handleViewPortfolio}
              className="bg-white text-orange-500 hover:bg-gray-100 px-8 py-3 rounded-full text-lg font-semibold transition-all duration-300 hover:scale-105"
            >
              <Eye className="mr-2 w-5 h-5" />
              View Our Portfolio
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ServicesSection;

