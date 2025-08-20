import React from 'react';
import { Button } from '@/components/ui/button';
import { CheckCircle, Target, Eye, Heart, Award, Users, ArrowRight } from 'lucide-react';
import corianBathroomImg from '../assets/images/corian-bathroom.jpg';

const AboutSection = () => {
  const scrollToSection = (sectionId) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const achievements = [
    'Over 500 successful projects completed',
    '10+ years of industry experience',
    'Certified Corian fabrication specialists',
    'State-of-the-art fabrication facility',
    'Commitment to quality and customer satisfaction'
  ];

  const stats = [
    { number: '500+', label: 'Happy Clients', icon: Users },
  ];

  const values = [
    {
      icon: Target,
      title: 'Our Mission',
      description: 'To provide exceptional Corian fabrication services that exceed client expectations through innovative design, superior craftsmanship, and unwavering commitment to quality.',
      color: 'text-blue-600',
      bgColor: 'bg-blue-100',
      hoverBg: 'group-hover:bg-blue-500'
    },
    {
      icon: Eye,
      title: 'Our Vision',
      description: 'To be the leading Corian fabrication company, recognized for our innovation, reliability, and the transformative spaces we create for our clients.',
      color: 'text-green-600',
      bgColor: 'bg-green-100',
      hoverBg: 'group-hover:bg-green-500'
    },
    {
      icon: Heart,
      title: 'Our Values',
      description: 'Integrity, excellence, and customer satisfaction drive everything we do. We believe in building lasting relationships through honest communication and superior service.',
      color: 'text-red-600',
      bgColor: 'bg-red-100',
      hoverBg: 'group-hover:bg-red-500'
    }
  ];

  return (
    <section id="about" className="py-16 md:py-20 bg-white">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Main About Content */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 md:gap-12 items-center mb-16 md:mb-20">
          <div className="space-y-6">
            <div>
              <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 mb-4 md:mb-6">
                About <span className="text-orange-500">E2H Corian</span>
              </h2>
              <p className="text-lg md:text-xl text-gray-600 leading-relaxed">
                We are experts in the fabrication of Corian solid surfaces, specializing in 
                kitchen countertops, bathroom vanities, LED mirrors, aluminum work, and glass work.
              </p>
            </div>

            <p className="text-lg text-gray-600 leading-relaxed">
              Founded with a vision to transform spaces through premium craftsmanship, 
              E2H Corian Fabrication has established itself as a trusted name in the industry. 
              Under the leadership of <strong>Sardar Murrad</strong>, our team combines 
              traditional expertise with modern technology to deliver exceptional results.
            </p>

            <p className="text-lg text-gray-600 leading-relaxed">
              Quality and customer satisfaction are our top priorities. We take pride in 
              our attention to detail, timely delivery, and the lasting relationships we 
              build with our clients.
            </p>

            <div className="space-y-3">
              {achievements.map((achievement, index) => (
                <div key={index} className="flex items-center space-x-3 group">
                  <CheckCircle className="w-5 h-5 text-orange-500 flex-shrink-0 group-hover:scale-110 group-hover:rotate-12 transition-all duration-300" />
                  <span className="text-gray-700 group-hover:text-gray-900 transition-colors duration-300">{achievement}</span>
                </div>
              ))}
            </div>

            <Button 
              onClick={() => scrollToSection('services')}
              className="bg-orange-500 hover:bg-orange-600 text-white px-8 py-3 rounded-full font-semibold transition-all duration-300 hover:scale-105 group shadow-lg hover:shadow-xl"
            >
              Learn More About Us
              <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </Button>
          </div>

          <div className="relative">
            <div className="relative overflow-hidden rounded-2xl shadow-2xl group">
              <img 
                src={corianBathroomImg} 
                alt="E2H Corian Bathroom Project"
                className="w-full h-96 object-cover transition-transform duration-500 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
            </div>
            
            {/* Floating Stats */}
            <div className="absolute -bottom-6 -left-6 bg-white p-6 rounded-2xl shadow-xl">
              <div className="flex items-center space-x-4">
                <div className="w-12 h-12 bg-orange-100 rounded-full flex items-center justify-center">
                  <Users className="w-6 h-6 text-orange-500" />
                </div>
                <div>
                  <div className="text-2xl font-bold text-gray-900">500+</div>
                  <div className="text-sm text-gray-600">Happy Clients</div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Mission, Vision, Values */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16 md:mb-20">
          {values.map((value, index) => {
            const IconComponent = value.icon;
            return (
              <div key={index} className="text-center group  bg-gray-50 rounded-2xl hover:shadow-lg transition-shadow duration-300 p-6">
                <div className={`w-20 h-20 ${value.bgColor} ${value.hoverBg} rounded-2xl flex items-center justify-center mx-auto mb-6   transition-all duration-500 group-hover:scale-110 group-hover:rotate-6 relative overflow-hidden`}>
                  {/* Background pulse effect */}
                  <div className="absolute inset-0 bg-white opacity-0 group-hover:opacity-20 rounded-2xl animate-pulse "></div>
                  
                  {/* Icon with animations */}
                  <IconComponent className={`w-10 h-10 ${value.color} group-hover:text-white transition-all duration-500 relative z-10 group-hover:animate-bounce`} />
                  
                  {/* Floating particles effect */}
                  <div className="absolute top-1 right-1 w-2 h-2 bg-white rounded-full opacity-0 group-hover:opacity-100 group-hover:animate-ping transition-all duration-500"></div>
                </div>
                
                <h3 className="text-xl md:text-2xl font-bold text-gray-900 mb-4 group-hover:text-orange-500 transition-colors duration-300">
                  {value.title}
                </h3>
                <p className="text-gray-600 leading-relaxed group-hover:text-gray-700 transition-colors duration-300">
                  {value.description}
                </p>
              </div>
            );
          })}
        </div>

        {/* Owner Section */}
        <div className="bg-gradient-to-r from-orange-50 to-orange-100 p-8 md:p-12 rounded-3xl">
          <div className="text-center max-w-4xl mx-auto">
            <div className="w-20 h-20 bg-orange-100 rounded-full flex items-center justify-center mx-auto mb-6 group hover:scale-110 transition-transform duration-300">
              <Award className="w-10 h-10 text-orange-500 group-hover:animate-bounce" />
            </div>
            
            <h3 className="text-2xl md:text-3xl font-bold text-gray-900 mb-4">Meet Our Owner</h3>
            <h4 className="text-xl md:text-2xl font-semibold text-orange-500 mb-6">Sardar Murrad</h4>
            <p className="text-lg text-gray-600 leading-relaxed">
              With over a decade of experience in the fabrication industry, Sardar Murrad founded 
              E2H Corian Fabrication with a passion for creating beautiful, functional spaces. 
              His commitment to excellence and customer satisfaction has made E2H a trusted name 
              in Corian fabrication, LED mirrors, aluminum work, and glass solutions.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;

