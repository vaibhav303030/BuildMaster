import { Home, Building2, Wrench, Clipboard, Hammer, PaintBucket, Zap, Droplets } from 'lucide-react';

const ServicesSection = () => {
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
    <div id="services" className="pt-20">
      {/* Hero Section */}
      <section className="py-12 sm:py-20 bg-gradient-to-br from-blue-50 to-teal-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl sm:text-5xl font-bold text-gray-900 mb-6">Our Construction Services</h1>
          <div className="w-24 h-1 bg-blue-600 mx-auto mb-8"></div>
          <p className="text-lg sm:text-xl text-gray-600 max-w-4xl mx-auto leading-relaxed">
            We offer comprehensive construction solutions from initial planning to final completion,
            ensuring quality craftsmanship and exceptional client satisfaction at every step.
          </p>
        </div>
      </section>

      {/* Main Services */}
      <section className="py-12 sm:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-8 sm:gap-12">
            {mainServices.map((service, index) => (
              <div 
                key={index}
                className="bg-gray-50 rounded-2xl p-6 sm:p-8 hover:bg-blue-50 transition-all duration-300 hover:-translate-y-2 hover:shadow-xl"
              >
                <div className="bg-blue-100 w-16 h-16 sm:w-20 sm:h-20 rounded-xl flex items-center justify-center mb-6">
                  <service.icon className="h-8 w-8 sm:h-10 sm:w-10 text-blue-600" />
                </div>
                <h3 className="text-2xl font-bold text-gray-900 mb-4">{service.title}</h3>
                <p className="text-gray-600 mb-6 leading-relaxed">{service.description}</p>
                <ul className="space-y-2">
                  {service.features.map((feature, idx) => (
                    <li key={idx} className="flex items-center text-gray-700">
                      <div className="w-2 h-2 bg-blue-600 rounded-full mr-3 flex-shrink-0"></div>
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Process Section */}
      <section className="py-12 sm:py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12 sm:mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-6">Our Construction Process</h2>
            <div className="w-24 h-1 bg-blue-600 mx-auto mb-8"></div>
            <p className="text-lg sm:text-xl text-gray-600 max-w-3xl mx-auto">
              A streamlined approach that ensures quality, efficiency, and client satisfaction
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8">
            {[
              { step: '01', title: 'Consultation', description: 'Initial meeting to understand your vision and requirements' },
              { step: '02', title: 'Planning', description: 'Detailed project planning, design, and permit acquisition' },
              { step: '03', title: 'Construction', description: 'Professional construction with regular progress updates' },
              { step: '04', title: 'Completion', description: 'Final inspection, handover, and ongoing support' }
            ].map((item, index) => (
              <div key={index} className="text-center p-4">
                <div className="bg-blue-600 text-white w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-6 text-xl font-bold">
                  {item.step}
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-2">{item.title}</h3>
                <p className="text-gray-600">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Additional Services */}
      <section className="py-12 sm:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12 sm:mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-6">Additional Services</h2>
            <div className="w-24 h-1 bg-blue-600 mx-auto"></div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {additionalServices.map((service, index) => (
              <div key={index} className="bg-gray-50 rounded-xl p-6 text-center hover:bg-blue-50 transition-colors duration-300">
                <div className="bg-blue-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-6">
                  <service.icon className="h-8 w-8 text-blue-600" />
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-2">{service.title}</h3>
                <p className="text-gray-600">{service.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-12 sm:py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12 sm:mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-6">Why Choose BuildMaster?</h2>
            <div className="w-24 h-1 bg-blue-600 mx-auto"></div>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-white rounded-lg p-6 shadow-md text-center">
              <h3 className="text-xl font-bold text-gray-900 mb-4">Quality Craftsmanship</h3>
              <p className="text-gray-600">Our skilled team ensures every detail is perfect, delivering durable and beautiful results.</p>
            </div>
            <div className="bg-white rounded-lg p-6 shadow-md text-center">
              <h3 className="text-xl font-bold text-gray-900 mb-4">Transparent Pricing</h3>
              <p className="text-gray-600">We provide clear, detailed estimates with no hidden costs, ensuring you stay on budget.</p>
            </div>
            <div className="bg-white rounded-lg p-6 shadow-md text-center">
              <h3 className="text-xl font-bold text-gray-900 mb-4">Timely Completion</h3>
              <p className="text-gray-600">We respect your time and are committed to completing projects on schedule.</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default ServicesSection;
