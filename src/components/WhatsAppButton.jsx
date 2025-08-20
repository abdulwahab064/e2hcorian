import React, { useState } from 'react';
import { MessageCircle, X, ChevronDown, Phone, Mail } from 'lucide-react';

const WhatsAppButton = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [selectedService, setSelectedService] = useState('');
  const [showServices, setShowServices] = useState(false);

  const ownerNumber = '+923150599906';
  
  const services = [
    'Customized Corian Work',
    'LED Mirrors',
    'Aluminum Work',
    'Glass Work',
    'Kitchen Countertops',
    'Bathroom Vanities',
    'General Inquiry'
  ];

const handleWhatsAppClick = () => {
  if (!selectedService) {
    setShowServices(true);
    return;
  }

  const message = `🚀 *New Service Inquiry!*  

🙋‍♂️ *Name:* (Write your name)  
📱 *Phone:* (Write your phone number)  

✨ *Interested Service:* ${selectedService}  
📝 *Message:* Hello! I'm interested in your *${selectedService}* services. Could you please provide more information?  

────────────────  
🌍 *Contacted via Website*`;

  // ✅ FIX: no + sign in the number
  const whatsappUrl = `https://wa.me/923150599906?text=${encodeURIComponent(message)}`;
  window.open(whatsappUrl, '_blank');
  setIsOpen(false);
  setSelectedService('');
  setShowServices(false);
};

  const handleServiceSelect = (service) => {
    setSelectedService(service);
    setShowServices(false);
  };

  const handleDirectCall = () => {
    window.open(`tel:${ownerNumber}`, '_self');
  };

  const handleDirectEmail = () => {
    window.open('mailto:sardar.murrad@gmail.com', '_self');
  };

  return (
    <>
      {/* Main WhatsApp Button */}
      <div className="fixed bottom-6 right-6 z-50">
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="bg-green-500 hover:bg-green-600 text-white p-4 rounded-full shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-110 animate-bounce"
          aria-label="Contact us on WhatsApp"
        >
          <MessageCircle className="w-6 h-6" />
          <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center animate-pulse">
            1
          </span>
        </button>
      </div>

      {/* Contact Options Modal */}
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-end justify-end p-6">
          {/* Backdrop */}
          <div 
            className="absolute inset-0 bg-black/20 backdrop-blur-sm"
            onClick={() => {
              setIsOpen(false);
              setShowServices(false);
              setSelectedService('');
            }}
          ></div>

          {/* Modal Content */}
          <div className="relative bg-white rounded-2xl shadow-2xl p-6 w-full max-w-sm animate-scale-in">
            {/* Header */}
            <div className="flex items-center justify-between mb-6">
              <div className="flex items-center space-x-3">
                <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center">
                  <MessageCircle className="w-6 h-6 text-green-600" />
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-gray-900">Contact E2H Corian</h3>
                  <p className="text-sm text-gray-600">Choose your preferred method</p>
                </div>
              </div>
              <button
                onClick={() => {
                  setIsOpen(false);
                  setShowServices(false);
                  setSelectedService('');
                }}
                className="p-2 hover:bg-gray-100 rounded-full transition-colors"
              >
                <X className="w-5 h-5 text-gray-500" />
              </button>
            </div>

            {/* Contact Options */}
            <div className="space-y-3">
              {/* WhatsApp Option */}
              <div className="border border-gray-200 rounded-xl p-4">
                <div className="flex items-center justify-between mb-3">
                  <div className="flex items-center space-x-3">
                    <MessageCircle className="w-5 h-5 text-green-600" />
                    <span className="font-medium text-gray-900">WhatsApp</span>
                  </div>
                  <span className="text-sm text-gray-500">Recommended</span>
                </div>

                {/* Service Selection */}
                {showServices ? (
                  <div className="space-y-2">
                    <p className="text-sm text-gray-600 mb-3">Select a service:</p>
                    <div className="max-h-40 overflow-y-auto space-y-1">
                      {services.map((service, index) => (
                        <button
                          key={index}
                          onClick={() => handleServiceSelect(service)}
                          className="w-full text-left px-3 py-2 text-sm text-gray-700 hover:bg-green-50 hover:text-green-700 rounded-lg transition-colors"
                        >
                          {service}
                        </button>
                      ))}
                    </div>
                  </div>
                ) : (
                  <div>
                    {selectedService ? (
                      <div className="mb-3">
                        <div className="flex items-center justify-between bg-green-50 p-2 rounded-lg">
                          <span className="text-sm text-green-700">{selectedService}</span>
                          <button
                            onClick={() => {
                              setSelectedService('');
                              setShowServices(true);
                            }}
                            className="text-green-600 hover:text-green-700"
                          >
                            <ChevronDown className="w-4 h-4" />
                          </button>
                        </div>
                      </div>
                    ) : (
                      <button
                        onClick={() => setShowServices(true)}
                        className="w-full flex items-center justify-between p-2 border border-gray-200 rounded-lg hover:border-green-300 transition-colors mb-3"
                      >
                        <span className="text-sm text-gray-600">Select a service</span>
                        <ChevronDown className="w-4 h-4 text-gray-400" />
                      </button>
                    )}

                    <button
                      onClick={handleWhatsAppClick}
                      className="w-full bg-green-500 hover:bg-green-600 text-white py-2 px-4 rounded-lg font-medium transition-colors"
                    >
                      {selectedService ? 'Send WhatsApp Message' : 'Select Service First'}
                    </button>
                  </div>
                )}
              </div>

              {/* Phone Option */}
              <button
                onClick={handleDirectCall}
                className="w-full flex items-center space-x-3 p-4 border border-gray-200 rounded-xl hover:border-blue-300 hover:bg-blue-50 transition-colors group"
              >
                <Phone className="w-5 h-5 text-blue-600" />
                <div className="text-left">
                  <div className="font-medium text-gray-900 group-hover:text-blue-700">Call Directly</div>
                  <div className="text-sm text-gray-600">{ownerNumber}</div>
                </div>
              </button>

              {/* Email Option */}
              <button
                onClick={handleDirectEmail}
                className="w-full flex items-center space-x-3 p-4 border border-gray-200 rounded-xl hover:border-orange-300 hover:bg-orange-50 transition-colors group"
              >
                <Mail className="w-5 h-5 text-orange-600" />
                <div className="text-left">
                  <div className="font-medium text-gray-900 group-hover:text-orange-700">Send Email</div>
                  <div className="text-sm text-gray-600">sardar.murrad@gmail.com</div>
                </div>
              </button>
            </div>

            {/* Footer */}
            <div className="mt-6 pt-4 border-t border-gray-200">
              <p className="text-xs text-gray-500 text-center">
                Available 24/7 for your convenience
              </p>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default WhatsAppButton;

