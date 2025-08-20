import React from "react";
import {
  Phone,
  Mail,
  MapPin,
  Facebook,
  Instagram,
  Linkedin,
} from "lucide-react";

const Footer = () => {
  return (
    <footer className="bg-gray-900 text-white">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Company Info */}
          <div className="space-y-4">
            <h3 className="text-2xl font-bold text-orange-500">E2H Corian</h3>
            <p className="text-gray-300">
              Experts in the fabrication of Corian solid surfaces, LED mirrors,
              aluminum work, and glass work. Quality and customer satisfaction
              are our top priorities.
            </p>
            <div className="flex space-x-4">
              <Facebook className="w-5 h-5 text-gray-400 hover:text-orange-500 cursor-pointer transition-colors" />
              <Instagram className="w-5 h-5 text-gray-400 hover:text-orange-500 cursor-pointer transition-colors" />
              <Linkedin className="w-5 h-5 text-gray-400 hover:text-orange-500 cursor-pointer transition-colors" />
            </div>
          </div>

          {/* Services */}
          <div className="space-y-4">
            <h4 className="text-lg font-semibold">Our Services</h4>
            <ul className="space-y-2 text-gray-300">
              <li className="hover:text-orange-500 cursor-pointer transition-colors">
                Customized Corian Work
              </li>
              <li className="hover:text-orange-500 cursor-pointer transition-colors">
                LED Mirrors
              </li>
              <li className="hover:text-orange-500 cursor-pointer transition-colors">
                Aluminum Work
              </li>
              <li className="hover:text-orange-500 cursor-pointer transition-colors">
                Glass Work
              </li>
              <li className="hover:text-orange-500 cursor-pointer transition-colors">
                Kitchen Countertops
              </li>
              <li className="hover:text-orange-500 cursor-pointer transition-colors">
                Bathroom Vanities
              </li>
            </ul>
          </div>

          {/* Quick Links */}
          <div className="space-y-4">
            <h4 className="text-lg font-semibold">Quick Links</h4>
            <ul className="space-y-2 text-gray-300">
              <li>
                <a
                  href="#home"
                  className="hover:text-orange-500 transition-colors"
                >
                  Home
                </a>
              </li>
              <li>
                <a
                  href="#about"
                  className="hover:text-orange-500 transition-colors"
                >
                  About Us
                </a>
              </li>
              <li>
                <a
                  href="#services"
                  className="hover:text-orange-500 transition-colors"
                >
                  Services
                </a>
              </li>
              <li>
                <a
                  href="#gallery"
                  className="hover:text-orange-500 transition-colors"
                >
                  Gallery
                </a>
              </li>
              <li>
                <a
                  href="#clients"
                  className="hover:text-orange-500 transition-colors"
                >
                  Clients & Projects
                </a>
              </li>
              <li>
                <a
                  href="#contact"
                  className="hover:text-orange-500 transition-colors"
                >
                  Contact
                </a>
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div className="space-y-4">
            <h4 className="text-lg font-semibold">Contact Info</h4>
            <div className="space-y-3 text-gray-300">
              <div className="flex items-center space-x-3">
                <Phone className="w-5 h-5 text-orange-500" />
                <span>+92 315 0599906</span>
              </div>
              <div className="flex items-center space-x-3">
                <Mail className="w-5 h-5 text-orange-500" />
                <span>sardar.murrad@gmail.com</span>
              </div>
              <div className="flex items-start space-x-3">
                <MapPin className="w-5 h-5 text-orange-500 mt-1" />
                <span>
                  Iqbal Town Rd, Iqbal Town
                  <br />
                  Islamabad, Pakistan
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-gray-800 mt-8 pt-8 flex flex-col md:flex-row justify-between items-center">
          <p className="text-gray-400 text-sm">
            © {new Date().getFullYear()} E2H Corian Fabrication. All rights
            reserved.
          </p>
          <p className="text-gray-400 text-sm mt-2 md:mt-0">
            Owner: Sardar Murrad
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
