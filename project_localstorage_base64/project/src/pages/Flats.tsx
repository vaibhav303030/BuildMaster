import React, { useState,useEffect } from 'react';
import { useAdmin } from '../context/AdminContext';
import { MapPin, Bed, Bath, Square, Heart, Eye, Phone, Mail, Calendar, CheckCircle, Home, User, X, ChevronLeft, ChevronRight } from 'lucide-react';
import { Flat } from '../types';

const Flats = () => {
  const [activeFilter, setActiveFilter] = useState('all');
  const [selectedFlat, setSelectedFlat] = useState<Flat | null>(null);
  const [showEnquiryForm, setShowEnquiryForm] = useState(false);
  const [selectedFlatForDetails, setSelectedFlatForDetails] = useState<Flat | null>(null);
  const [showDetailsModal, setShowDetailsModal] = useState(false);

  const { flats, addEnquiry } = useAdmin();
 

  const handleViewDetails = (flat: Flat) => {
    setSelectedFlatForDetails(flat);
    setShowDetailsModal(true);
  };
  
  const filterOptions = [
    { key: 'all', label: 'All Properties', count: flats.length },
    { key: 'available', label: 'Available', count: flats.filter(f => f.category === 'available').length },
    { key: 'sold', label: 'Sold', count: flats.filter(f => f.category === 'sold').length },
    { key: 'upcoming', label: 'Upcoming', count: flats.filter(f => f.category === 'upcoming').length }
  ];

  const filteredFlats: Flat[] = activeFilter === 'all'
    ? flats
    : flats.filter((flat: Flat) => flat.category === activeFilter);

  const handleEnquiry = (flat: Flat) => {
    setSelectedFlat(flat);
    setShowEnquiryForm(true);
  };

  const FlatDetailModal = () => {
    const [currentImageIndex, setCurrentImageIndex] = useState(0);

    if (!selectedFlatForDetails) return null;

    const nextImage = () => {
      setCurrentImageIndex((prevIndex) => (prevIndex + 1) % selectedFlatForDetails.imageGallery.length);
    };

    const prevImage = () => {
      setCurrentImageIndex((prevIndex) => (prevIndex - 1 + selectedFlatForDetails.imageGallery.length) % selectedFlatForDetails.imageGallery.length);
    };

    return (
      <div className="fixed inset-0 bg-black bg-opacity-75 z-50 flex items-center justify-center p-4">
        <div className="bg-white rounded-2xl shadow-2xl max-w-4xl w-full transform transition-all duration-300 scale-95 hover:scale-100 overflow-hidden">
          <div className="p-4 border-b border-gray-200 flex justify-between items-center">
            <h3 className="text-2xl font-bold text-gray-800">Flat Details</h3>
            <button onClick={() => setShowDetailsModal(false)} className="text-gray-400 hover:text-gray-600">
              <X className="h-6 w-6" />
            </button>
          </div>
          <div className="flex flex-col md:flex-row">
            <div className="md:w-1/2 p-6">
              <div className="relative">
                <img src={selectedFlatForDetails.imageGallery[currentImageIndex]} alt="Flat" className="rounded-lg w-full h-64 object-cover" />
                {selectedFlatForDetails.imageGallery.length > 1 && (
                  <>
                    <button onClick={prevImage} className="absolute left-2 top-1/2 -translate-y-1/2 bg-white/50 p-1 rounded-full hover:bg-white">
                      <ChevronLeft className="h-6 w-6" />
                    </button>
                    <button onClick={nextImage} className="absolute right-2 top-1/2 -translate-y-1/2 bg-white/50 p-1 rounded-full hover:bg-white">
                      <ChevronRight className="h-6 w-6" />
                    </button>
                  </>
                )}
              </div>
              <div className="flex justify-center mt-2">
                {selectedFlatForDetails.imageGallery.map((_, index) => (
                  <button key={index} onClick={() => setCurrentImageIndex(index)} className={`h-2 w-2 rounded-full mx-1 ${index === currentImageIndex ? 'bg-teal-500' : 'bg-gray-300'}`}></button>
                ))}
              </div>
            </div>
            <div className="md:w-1/2 p-6">
              <h2 className="text-3xl font-bold mb-2">{selectedFlatForDetails.title}</h2>
              <p className="text-gray-600 mb-4">{selectedFlatForDetails.location}</p>
              <p className="text-3xl font-bold text-teal-600 mb-4">₹{selectedFlatForDetails.price.toLocaleString('en-IN')}</p>
              <p className="text-gray-700 mb-4">{selectedFlatForDetails.description}</p>
              <div className="grid grid-cols-2 gap-4 mb-4">
                <div className="flex items-center"><Bed className="h-5 w-5 mr-2 text-teal-500" /> {selectedFlatForDetails.bedrooms} Bedrooms</div>
                <div className="flex items-center"><Bath className="h-5 w-5 mr-2 text-teal-500" /> {selectedFlatForDetails.bathrooms} Bathrooms</div>
                <div className="flex items-center"><Square className="h-5 w-5 mr-2 text-teal-500" /> {selectedFlatForDetails.area} sqft</div>
              </div>
              <div>
                <h4 className="font-bold mb-2">Features:</h4>
                <ul className="list-disc list-inside">
                  {selectedFlatForDetails.features.map((feature, index) => (
                    <li key={index}>{feature}</li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  };

  const EnquiryModal = () => {
    if (!selectedFlat) return null;

    return (
      <div className="fixed inset-0 bg-black bg-opacity-60 z-50 flex items-center justify-center p-4">
        <div className="bg-white rounded-2xl shadow-2xl max-w-lg w-full transform transition-all duration-300 scale-95 hover:scale-100">
          <div className="p-6 border-b border-gray-200 flex justify-between items-center">
            <div className="flex items-center gap-3">
              <div className="bg-teal-100 p-2 rounded-full">
                <Home className="h-6 w-6 text-teal-600" />
              </div>
              <h3 className="text-2xl font-bold text-gray-800">Enquire About Flat</h3>
            </div>
            <button onClick={() => setShowEnquiryForm(false)} className="text-gray-400 hover:text-gray-600">
              <X className="h-6 w-6" />
            </button>
          </div>

          <div className="p-6">
            <div className="bg-gray-50 rounded-lg p-4 mb-6">
              <h4 className="text-lg font-bold text-gray-900">{selectedFlat.title}</h4>
              <div className="flex items-center text-sm text-gray-500 mt-2 gap-4">
                <span className="font-bold text-teal-600">₹{selectedFlat.price.toLocaleString('en-IN')}</span>
                <span>•</span>
                <span>{selectedFlat.location}</span>
                <span>•</span>
                <span>{selectedFlat.bedrooms} BHK</span>
              </div>
            </div>

            <form className="space-y-6">
              <div>
                <label className="flex items-center text-sm font-bold text-gray-700 mb-2">
                  <User className="h-4 w-4 mr-2 text-gray-400" />
                  Full Name *
                </label>
                <input
                  type="text"
                  placeholder="Enter your full name"
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-transparent transition"
                />
              </div>
              <div>
                <label className="flex items-center text-sm font-bold text-gray-700 mb-2">
                  <Mail className="h-4 w-4 mr-2 text-gray-400" />
                  Email Address *
                </label>
                <input
                  type="email"
                  placeholder="Enter your email"
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-transparent transition"
                />
              </div>
              <div>
                <label className="flex items-center text-sm font-bold text-gray-700 mb-2">
                  <Phone className="h-4 w-4 mr-2 text-gray-400" />
                  Phone Number *
                </label>
                <input
                  type="tel"
                  placeholder="Enter your phone number"
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-transparent transition"
                />
              </div>
              <div>
                <label className="flex items-center text-sm font-bold text-gray-700 mb-2">
                  Message
                </label>
                <textarea
                  placeholder="Your message (optional)"
                  rows={4}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-transparent transition"
                ></textarea>
              </div>
            </form>
          </div>

          <div className="p-6 bg-gray-50 rounded-b-2xl">
            <button
              type="submit"
              className="w-full bg-teal-600 text-white py-3.5 rounded-lg font-semibold hover:bg-teal-700 transition-colors duration-300 text-lg shadow-md hover:shadow-lg"
            >
              Submit Enquiry
            </button>
          </div>
        </div>
      </div>
    );
  };

  return (
    <div className="pt-20">
      {/* Hero Section */}
      <section className="py-20 bg-gradient-to-br from-teal-50 to-blue-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-5xl font-bold text-gray-900 mb-6">Available Flats</h1>
          <div className="w-24 h-1 bg-teal-600 mx-auto mb-8"></div>
          <p className="text-xl text-gray-600 max-w-4xl mx-auto leading-relaxed">
            Discover your dream home from our collection of premium flats. Each property is carefully 
            designed with modern amenities and prime locations.
          </p>
        </div>
      </section>

      {/* Filter Section */}
      <section className="py-12 bg-white sticky top-20 z-40 border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap justify-center gap-4">
            {filterOptions.map((option) => (
              <button
                key={option.key}
                onClick={() => setActiveFilter(option.key)}
                className={`px-6 py-3 rounded-full font-medium transition-all duration-300 ${
                  activeFilter === option.key
                    ? 'bg-teal-600 text-white shadow-lg transform scale-105'
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
              >
                {option.label}
                <span className="ml-2 bg-white/20 text-xs px-2 py-1 rounded-full">
                  {option.count}
                </span>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Properties Grid */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredFlats.map((flat, index) => (
              <div 
                key={flat.id}
                className="bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-xl transition-all duration-500 hover:-translate-y-2"
                style={{
                  animationDelay: `${index * 100}ms`
                }}
              >
                <div className="relative overflow-hidden">
                  <img 
                    src={flat.image}
                    alt={flat.title}
                    className="w-full h-64 object-cover transition-transform duration-500 hover:scale-110"
                  />
                  <div className="absolute top-4 left-4">
                    <span className={`px-3 py-2 rounded-full text-sm font-bold ${
                      flat.category === 'available' ? 'bg-green-500 text-white' :
                      flat.category === 'sold' ? 'bg-red-500 text-white' :
                      'bg-blue-500 text-white'
                    }`}>
                      {flat.category === 'available' && (
                        <>
                          <CheckCircle className="inline h-4 w-4 mr-1" />
                          Available
                        </>
                      )}
                      {flat.category === 'sold' && 'Sold'}
                      {flat.category === 'upcoming' && (
                        <>
                          <Calendar className="inline h-4 w-4 mr-1" />
                          Upcoming
                        </>
                      )}
                    </span>
                  </div>
                  <div className="absolute top-4 right-4">
                    <button className="bg-white/90 hover:bg-white p-2 rounded-full transition-colors duration-200">
                      <Heart className="h-5 w-5 text-gray-600 hover:text-red-500" />
                    </button>
                  </div>
                  <div className="absolute bottom-4 left-4">
                    <div className="bg-black/70 text-white px-4 py-2 rounded-lg font-bold text-xl">
                      {flat.price}
                    </div>
                  </div>
                </div>

                <div className="p-6">
                  <div className="flex items-start justify-between mb-4">
                    <h3 className="text-xl font-bold text-gray-900 flex-1">{flat.title}</h3>
                  </div>

                  <div className="flex items-center text-gray-600 mb-4">
                    <MapPin className="h-4 w-4 mr-2 text-teal-600" />
                    <span className="text-sm">{flat.location}</span>
                  </div>

                  <div className="grid grid-cols-3 gap-4 mb-4">
                    <div className="text-center">
                      <div className="flex items-center justify-center mb-1">
                        <Bed className="h-4 w-4 text-gray-500" />
                      </div>
                      <div className="text-sm font-medium">{flat.bedrooms} Bed</div>
                    </div>
                    <div className="text-center">
                      <div className="flex items-center justify-center mb-1">
                        <Bath className="h-4 w-4 text-gray-500" />
                      </div>
                      <div className="text-sm font-medium">{flat.bathrooms} Bath</div>
                    </div>
                    <div className="text-center">
                      <div className="flex items-center justify-center mb-1">
                        <Square className="h-4 w-4 text-gray-500" />
                      </div>
                      <div className="text-sm font-medium">{flat.area} sq ft</div>
                    </div>
                  </div>

                  <p className="text-gray-600 text-sm leading-relaxed mb-4">{flat.description}</p>

                  <div className="flex items-center justify-between pt-4 border-t border-gray-100">
                    <button 
                      onClick={() => handleViewDetails(flat)}
                      className="flex items-center text-teal-600 hover:text-teal-800 font-medium text-sm transition-colors duration-200"
                    >
                      <Eye className="h-4 w-4 mr-1" />
                      View Details
                    </button>
                    {flat.category === 'available' && (
                      <button 
                        onClick={() => handleEnquiry(flat)}
                        className="bg-teal-600 hover:bg-teal-700 text-white px-4 py-2 rounded-lg text-sm font-semibold transition-colors duration-200"
                      >
                        Enquire Now
                      </button>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>

          {filteredFlats.length === 0 && (
            <div className="text-center py-20">
              <div className="text-gray-400 text-6xl mb-4">🏠</div>
              <h3 className="text-2xl font-bold text-gray-700 mb-2">No Properties Found</h3>
              <p className="text-gray-500">Try selecting a different category to view properties.</p>
            </div>
          )}
        </div>
      </section>

      {showDetailsModal && <FlatDetailModal />}

      {/* Location Map Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-6">Prime Locations</h2>
            <div className="w-24 h-1 bg-teal-600 mx-auto mb-8"></div>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              All our properties are strategically located in prime areas with excellent connectivity 
              and access to essential amenities.
            </p>
          </div>

          <div className="bg-gray-100 rounded-2xl h-96 flex items-center justify-center">
            <div className="text-center">
              <MapPin className="h-16 w-16 text-teal-600 mx-auto mb-4" />
              <p className="text-gray-600 text-lg">Interactive Map Coming Soon</p>
              <p className="text-gray-500 text-sm">View all property locations on an interactive map</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-br from-teal-600 to-blue-700">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl font-bold text-white mb-6">
            Found Your Dream Home?
          </h2>
          <p className="text-xl text-teal-100 mb-8 max-w-3xl mx-auto">
            Contact us today to schedule a viewing or get more information about any of our available properties.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="tel:+1234567890"
              className="bg-white text-teal-600 hover:bg-gray-100 px-8 py-4 rounded-lg font-semibold text-lg transition-colors duration-300 flex items-center justify-center"
            >
              <Phone className="mr-2 h-5 w-5" />
              Call Now
            </a>
            <a
              href="/contact"
              className="border-2 border-white text-white hover:bg-white hover:text-teal-600 px-8 py-4 rounded-lg font-semibold text-lg transition-all duration-300 flex items-center justify-center"
            >
              <Mail className="mr-2 h-5 w-5" />
              Contact Us
            </a>
          </div>
        </div>
      </section>

      {showEnquiryForm && <EnquiryModal />}
    </div>
  );
};

export default Flats;