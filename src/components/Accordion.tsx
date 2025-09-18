import React, { useState } from 'react';
import { ChevronDown, HelpCircle, Truck, Shield, RefreshCw, Headphones } from 'lucide-react';

interface AccordionItem {
  id: string;
  title: string;
  content: string;
  icon: React.ReactNode;
}

const Accordion: React.FC = () => {
  const [openItem, setOpenItem] = useState<string>('shipping');

  const accordionData: AccordionItem[] = [
    {
      id: 'shipping',
      title: 'Free Shipping & Delivery',
      content: 'We offer free shipping on all orders over $50. Most orders are processed within 24 hours and delivered within 3-5 business days. Express shipping options are also available for faster delivery.',
      icon: <Truck className="h-5 w-5 text-blue-600" />
    },
    {
      id: 'returns',
      title: 'Easy Returns & Exchanges',
      content: 'Not satisfied with your purchase? We offer hassle-free returns within 30 days of purchase. All items must be in original condition with tags attached. Return shipping is free for defective items.',
      icon: <RefreshCw className="h-5 w-5 text-green-600" />
    },
    {
      id: 'warranty',
      title: 'Quality Guarantee',
      content: 'All our products come with a comprehensive warranty. We stand behind the quality of our items and offer repair or replacement for manufacturing defects within the warranty period.',
      icon: <Shield className="h-5 w-5 text-purple-600" />
    },
    {
      id: 'support',
      title: '24/7 Customer Support',
      content: 'Our dedicated customer support team is available around the clock to help you with any questions or concerns. Reach out via chat, email, or phone for immediate assistance.',
      icon: <Headphones className="h-5 w-5 text-orange-600" />
    },
    {
      id: 'faq',
      title: 'Frequently Asked Questions',
      content: 'Find answers to common questions about sizing, care instructions, order tracking, and more in our comprehensive FAQ section. Most questions are answered instantly.',
      icon: <HelpCircle className="h-5 w-5 text-pink-600" />
    }
  ];

  const toggleItem = (id: string) => {
    setOpenItem(openItem === id ? '' : id);
  };

  return (
    <section className="py-16 lg:py-20 bg-gray-50">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
            Why Choose Us?
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            We're committed to providing exceptional service and quality products that exceed your expectations.
          </p>
        </div>

        <div className="space-y-4">
          {accordionData.map((item) => (
            <div
              key={item.id}
              className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden transition-all duration-300 hover:shadow-md"
            >
              <button
                onClick={() => toggleItem(item.id)}
                className="w-full px-6 py-5 text-left flex items-center justify-between hover:bg-gray-50 transition-colors duration-200"
              >
                <div className="flex items-center space-x-4">
                  {item.icon}
                  <h3 className="text-lg font-semibold text-gray-900">{item.title}</h3>
                </div>
                <ChevronDown
                  className={`h-5 w-5 text-gray-500 transition-transform duration-300 ${
                    openItem === item.id ? 'transform rotate-180' : ''
                  }`}
                />
              </button>
              
              <div
                className={`overflow-hidden transition-all duration-300 ease-in-out ${
                  openItem === item.id ? 'max-h-48 opacity-100' : 'max-h-0 opacity-0'
                }`}
              >
                <div className="px-6 pb-5">
                  <div className="pl-9">
                    <p className="text-gray-600 leading-relaxed">{item.content}</p>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Accordion;