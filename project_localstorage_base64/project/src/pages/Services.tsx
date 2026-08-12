import React from 'react';
import { Home, Building2, Wrench, Clipboard, Hammer, PaintBucket, Zap, Droplets } from 'lucide-react';

const Services = () => {
  const mainServices = [
    {
      icon: Home,
      title: 'Residential Construction',
      description: 'Custom homes, additions, and complete renovations designed around your lifestyle and budget.',
      features: ['Custom home design', 'Home additions', 'Kitchen & bathroom remodeling', 'Basement finishing']
    },
    {
      icon: Building2,
      title: 'Commercial Buildings',
      description: 'Professional office spaces, retail centers, and industrial facilities built to meet business needs.',
      features: ['Office buildings', 'Retail spaces', 'Warehouses', 'Industrial facilities']
    },
    {
      icon: Wrench,
      title: 'Renovations',
      description: 'Transform existing spaces with our expert renovation services and modern design solutions.',
      features: ['Interior renovations', 'Exterior makeovers', 'Historic restoration', 'Accessibility upgrades']
    },
    {
      icon: Clipboard,
      title: 'Project Management',
      description: 'Professional oversight ensuring your construction project stays on schedule and within budget.',
      features: ['Timeline management', 'Budget control', 'Quality assurance', 'Vendor coordination']
    }
  ];

  const additionalServices = [
    { icon: Hammer, title: 'General Contracting', description: 'Full-service general contracting for all project types' },
    { icon: PaintBucket, title: 'Interior Design', description: 'Professional interior design and space planning' },
    { icon: Zap, title: 'Electrical Services', description: 'Licensed electrical installation and maintenance' },
    { icon: Droplets, title: 'Plumbing Services', description: 'Complete plumbing solutions for residential and commercial' }
  ];

  return (
    <div className="pt-20">
      {/* Hero Section */}
      <section className="py-20 bg-gradient-to-br from-blue-50 to-teal-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-5xl font-bold text-gray-900 mb-6">Our Construction Services</h1>
          <div className="w-24 h-1 bg-blue-600 mx-auto mb-8"></div>
          <p className="text-xl text-gray-600 max-w-4xl mx-auto leading-relaxed">
            We offer comprehensive construction solutions from initial planning to final completion,
            ensuring quality craftsmanship and exceptional client satisfaction at every step.
          </p>
        </div>
      </section>

      {/* Main Services */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12">
            {mainServices.map((service, index) => (
              <div 
                key={index}
                className="bg-gray-50 rounded-2xl p-8 hover:bg-blue-50 transition-all duration-300 hover:-translate-y-2 hover:shadow-xl"
              >
                <div className="bg-blue-100 w-20 h-20 rounded-xl flex items-center justify-center mb-6">
                  <service.icon className="h-10 w-10 text-blue-600" />
                </div>
                <h3 className="text-2xl font-bold text-gray-900 mb-4">{service.title}</h3>
                <p className="text-gray-600 mb-6 leading-relaxed">{service.description}</p>
                <ul className="space-y-2">
                  {service.features.map((feature, idx) => (
                    <li key={idx} className="flex items-center text-gray-700">
                      <div className="w-2 h-2 bg-blue-600 rounded-full mr-3"></div>
                      {feature}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Process Section */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-6">Our Construction Process</h2>
            <div className="w-24 h-1 bg-blue-600 mx-auto mb-8"></div>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              A streamlined approach that ensures quality, efficiency, and client satisfaction
            </p>
          </div>

          <div className="grid md:grid-cols-4 gap-8">
            {[
              { step: '01', title: 'Consultation', description: 'Initial meeting to understand your vision and requirements' },
              { step: '02', title: 'Planning', description: 'Detailed project planning, design, and permit acquisition' },
              { step: '03', title: 'Construction', description: 'Professional construction with regular progress updates' },
              { step: '04', title: 'Completion', description: 'Final inspection, handover, and ongoing support' }
            ].map((item, index) => (
              <div key={index} className="text-center">
                <div className="bg-blue-600 text-white w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-6 text-xl font-bold">
                  {item.step}
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-4">{item.title}</h3>
                <p className="text-gray-600 leading-relaxed">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Additional Services */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-6">Additional Services</h2>
            <div className="w-24 h-1 bg-blue-600 mx-auto"></div>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {additionalServices.map((service, index) => (
              <div 
                key={index}
                className="bg-gradient-to-br from-gray-50 to-gray-100 rounded-xl p-6 hover:from-blue-50 hover:to-teal-50 transition-all duration-300 hover:-translate-y-2 hover:shadow-lg text-center"
              >
                <div className="bg-white w-16 h-16 rounded-lg flex items-center justify-center mx-auto mb-4 shadow-md">
                  <service.icon className="h-8 w-8 text-blue-600" />
                </div>
                <h3 className="text-lg font-bold text-gray-900 mb-3">{service.title}</h3>
                <p className="text-gray-600 text-sm leading-relaxed">{service.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-br from-blue-600 to-teal-700">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl font-bold text-white mb-6">
            Ready to Start Your Project?
          </h2>
          <p className="text-xl text-blue-100 mb-8 max-w-3xl mx-auto">
            Contact us today for a free consultation and let's bring your construction vision to life.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="/contact"
              className="bg-white text-blue-600 hover:bg-gray-100 px-8 py-4 rounded-lg font-semibold text-lg transition-colors duration-300"
            >
              Get Free Quote
            </a>
            <a
              href="/projects"
              className="border-2 border-white text-white hover:bg-white hover:text-blue-600 px-8 py-4 rounded-lg font-semibold text-lg transition-all duration-300"
            >
              View Our Work
            </a>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Services;