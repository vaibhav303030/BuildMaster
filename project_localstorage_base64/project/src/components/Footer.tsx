import React from 'react';
import { Building, Phone, Mail, MapPin, Facebook, Twitter, Instagram, Linkedin, Youtube } from 'lucide-react';
import { Link as ScrollLink } from 'react-scroll';
import { Link as RouterLink } from 'react-router-dom';

const Footer: React.FC = () => {
  const servicesLinks = [
    { title: 'Residential Construction', to: 'services' },
    { title: 'Commercial Buildings', to: 'services' },
    { title: 'Home Renovations', to: 'services' },
    { title: 'Design-Build Services', to: 'services' },
    { title: 'Project Management', to: 'projects' },
    { title: 'Sustainable Construction', to: 'projects' },
  ];

  const quickLinks = [
    { title: 'Home', to: 'home' },
    { title: 'About', to: 'about' },
    { title: 'Services', to: 'services' },
    { title: 'Projects', to: 'projects' },
    { title: 'Flats', to: 'flats' },
    { title: 'Contact', to: 'contact' },
  ];

  const socialLinks = [
    { icon: Facebook, href: '#' },
    { icon: Twitter, href: '#' },
    { icon: Instagram, href: '#' },
    { icon: Linkedin, href: '#' },
    { icon: Youtube, href: '#' },
  ];

  return (
    <footer className="bg-gray-800 text-gray-300">
      <div className="max-w-7xl mx-auto py-16 px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Column 1: About */}
          <div className="space-y-6">
            <div className="flex items-center space-x-3">
              <Building className="h-8 w-8 text-blue-400" />
              <span className="text-2xl font-bold text-white">BuildMaster</span>
            </div>
            <p className="text-gray-400 leading-relaxed">
              Building excellence through quality craftsmanship and professional service. Your trusted partner for all construction needs since 1998.
            </p>
            <div className="space-y-3">
              <div className="flex items-center space-x-3">
                <Phone className="h-5 w-5 text-blue-400" />
                <span>(555) 123-4567</span>
              </div>
              <div className="flex items-center space-x-3">
                <Mail className="h-5 w-5 text-blue-400" />
                <span>info@BuildMaster.com</span>
              </div>
              <div className="flex items-center space-x-3">
                <MapPin className="h-5 w-5 text-blue-400" />
                <span>123 Construction Blvd, Building City, BC 12345</span>
              </div>
            </div>
            <div>
              <h4 className="font-semibold text-white mb-3">Follow Us</h4>
              <div className="flex space-x-4">
                {socialLinks.map((social, index) => (
                  <a key={index} href={social.href} className="text-gray-400 hover:text-white transition-colors">
                    <social.icon className="h-6 w-6" />
                  </a>
                ))}
              </div>
            </div>
          </div>

          {/* Column 2: Services */}
          <div>
            <h3 className="text-xl font-bold text-white mb-4 relative">
              Our Services
              <span className="absolute bottom-0 left-0 w-12 h-0.5 bg-blue-400"></span>
            </h3>
            <ul className="space-y-3">
              {servicesLinks.map((link, index) => (
                <li key={index}>
                  <ScrollLink to={link.to} smooth={true} duration={500} className="hover:text-white transition-colors cursor-pointer">
                    {link.title}
                  </ScrollLink>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Quick Links */}
          <div>
            <h3 className="text-xl font-bold text-white mb-4 relative">
              Quick Links
              <span className="absolute bottom-0 left-0 w-12 h-0.5 bg-blue-400"></span>
            </h3>
            <ul className="space-y-3">
              {quickLinks.map((link, index) => (
                <li key={index}>
                  <ScrollLink to={link.to} smooth={true} duration={500} className="hover:text-white transition-colors cursor-pointer">
                    {link.title}
                  </ScrollLink>
                </li>
              ))}
            </ul>
            <div className="mt-4 border-t border-gray-700 pt-4">
              <RouterLink to="/admin" className="hover:text-white transition-colors">Admin Panel</RouterLink>
            </div>
          </div>

          {/* Column 4: Newsletter & Certs */}
          <div className="space-y-8">
            <div>
              <h3 className="text-xl font-bold text-white mb-4 relative">
                Stay Updated
                <span className="absolute bottom-0 left-0 w-12 h-0.5 bg-blue-400"></span>
              </h3>
              <p className="text-gray-400 mb-4">
                Subscribe to our newsletter for construction tips, project updates, and industry news.
              </p>
              <form className="flex">
                <input 
                  type="email" 
                  placeholder="Your email" 
                  className="w-full px-4 py-2 rounded-l-md bg-gray-700 text-white border-gray-600 focus:ring-blue-500 focus:border-blue-500"
                />
                <button type="submit" className="bg-blue-600 text-white px-4 py-2 rounded-r-md hover:bg-blue-700 transition-colors">
                  Subscribe
                </button>
              </form>
            </div>
            <div>
              <h3 className="text-xl font-bold text-white mb-4">Certifications</h3>
              <ul className="space-y-2 text-gray-400 list-disc list-inside">
                <li>Licensed General Contractor</li>
                <li>LEED Certified</li>
                <li>Better Business Bureau A+</li>
                <li>OSHA Certified</li>
              </ul>
            </div>
          </div>
        </div>
        <div className="mt-12 border-t border-gray-700 pt-8 text-center text-gray-500">
          <p>&copy; {new Date().getFullYear()} BuildMaster. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
