import { useState,useEffect } from 'react';
import { useAdmin } from '../../context/AdminContext';
import { MapPin, Bed, Bath, Square, Heart, Eye, Phone, Calendar, CheckCircle, MessageSquare, Home, User, Mail, X, ChevronLeft, ChevronRight } from 'lucide-react';
import { Flat } from '../../types';

const FlatsSection = () => {
  const [activeFilter, setActiveFilter] = useState('all');
  const [selectedFlat, setSelectedFlat] = useState<Flat | null>(null);
  const [showEnquiryForm, setShowEnquiryForm] = useState(false);
  const [selectedFlatForDetails, setSelectedFlatForDetails] = useState<Flat | null>(null);
  const [showDetailsModal, setShowDetailsModal] = useState(false);

  // const { flats, addEnquiry } = useAdmin();
   const [flats, setFlats] = useState([]);
      useEffect(() => {
        fetch("http://localhost:5100/api/flats")
          .then(res => res.json())
          .then(data => {
            console.log("dataaaaaa : ", data);
            setFlats(data);
          })
      }, []);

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

  const handleEnquirySubmit = async (enquiryForm: { name: string; email: string; phone: string; message: string; }) => {
  if (!selectedFlat) return;

  const enquiryData = {
    ...enquiryForm,
    type: 'flat',
    property: selectedFlat.title,
    date: new Date().toISOString().split('T')[0],
    status: 'new'
  };

  try {
    const response = await fetch("http://localhost:5100/api/enquiry/getData", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(enquiryData),
    });

    const data = await response.json();
    if (response.ok) {
      alert("✅ Enquiry submitted successfully!");
      setShowEnquiryForm(false);
    } else {
      alert("❌ Failed to submit enquiry: " + data.message);
    }
  } catch (error) {
    console.error("Error submitting enquiry:", error);
    alert("Something went wrong while submitting your enquiry!");
  }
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
                <img src={`http://localhost:5100/uploads/${selectedFlatForDetails.imageGallery[currentImageIndex]}`} alt="Flat" className="rounded-lg w-full h-64 object-cover" />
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

  return (
    <div id="flats" className="pt-20">
      {/* Hero Section */}
      <section className="py-12 sm:py-20 bg-gradient-to-br from-teal-50 to-blue-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl sm:text-5xl font-bold text-gray-900 mb-6">Available Flats</h1>
          <div className="w-24 h-1 bg-teal-600 mx-auto mb-8"></div>
          <p className="text-lg sm:text-xl text-gray-600 max-w-4xl mx-auto leading-relaxed">
            Discover your dream home from our collection of premium flats. Each property is carefully 
            designed with modern amenities and prime locations.
          </p>
        </div>
      </section>

      {/* Filter Section */}
      <section className="py-8 sm:py-12 bg-white sticky top-16 sm:top-20 z-40 border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap justify-center gap-2 sm:gap-4">
            {filterOptions.map((option) => (
              <button
                key={option.key}
                onClick={() => setActiveFilter(option.key)}
                className={`px-4 py-2 sm:px-6 sm:py-3 rounded-full font-medium transition-all duration-300 text-sm sm:text-base ${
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

      {/* Flats Grid */}
      <section className="py-12 sm:py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {filteredFlats.map((flat, index) => (
              <div 
                key={flat.id}
                className="bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-xl transition-all duration-500 hover:-translate-y-2 flex flex-col"
                style={{
                  animationDelay: `${index * 100}ms`
                }}
              >
                <div className="relative overflow-hidden">
                  <img 
                    src={`http://localhost:5100/uploads/${flat.image}`}
                    alt={flat.title}
                    className="w-full h-48 object-cover transition-transform duration-500 hover:scale-110"
                  />
                  <div className="absolute top-4 right-4">
                    <span className={`px-3 py-1 rounded-full text-xs font-semibold flex items-center ${
                      flat.category === 'available' 
                        ? 'bg-green-100 text-green-800'
                        : flat.category === 'sold'
                        ? 'bg-red-100 text-red-800'
                        : 'bg-blue-100 text-blue-800'
                    }`}>
                      <CheckCircle className="h-3 w-3 mr-1" />
                      {flat.category.charAt(0).toUpperCase() + flat.category.slice(1)}
                    </span>
                  </div>
                  <button className="absolute top-4 left-4 bg-white/80 p-2 rounded-full text-gray-700 hover:text-red-500 transition-colors">
                    <Heart className="h-5 w-5" />
                  </button>
                </div>

                <div className="p-4 sm:p-6 flex-grow flex flex-col">
                  <h3 className="text-xl sm:text-2xl font-bold text-gray-900 mb-2 truncate">{flat.title}</h3>
                  <div className="flex items-center text-gray-500 mb-4">
                    <MapPin className="h-4 w-4 mr-2 flex-shrink-0" />
                    <span className="truncate">{flat.location}</span>
                  </div>
                  
                  <div className="grid grid-cols-3 gap-4 text-center my-4">
                    <div className="text-sm">
                      <Bed className="h-5 w-5 mx-auto mb-1 text-gray-600" />
                      <span className="font-semibold">{flat.bedrooms}</span> Beds
                    </div>
                    <div className="text-sm">
                      <Bath className="h-5 w-5 mx-auto mb-1 text-gray-600" />
                      <span className="font-semibold">{flat.bathrooms}</span> Baths
                    </div>
                    <div className="text-sm">
                      <Square className="h-5 w-5 mx-auto mb-1 text-gray-600" />
                      <span className="font-semibold">{flat.area}</span> sqft
                    </div>
                  </div>

                  <div className="mt-auto pt-4 border-t">
                    <div className="flex flex-col items-start gap-2">
                      <p className="text-2xl font-bold text-teal-600">₹{flat.price.toLocaleString('en-IN')}</p>
                      <div className="w-full flex gap-2">
                        <button 
                          onClick={() => handleViewDetails(flat)}
                          className="bg-gray-200 text-gray-800 px-4 py-2 rounded-lg font-semibold hover:bg-gray-300 transition-colors w-full text-center"
                        >
                          View Details
                        </button>
                        <button 
                          onClick={() => handleEnquiry(flat)}
                          className="bg-teal-600 text-white px-4 py-2 rounded-lg font-semibold hover:bg-teal-700 transition-colors w-full text-center"
                        >
                          Enquire
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {showDetailsModal && <FlatDetailModal />}

      {/* Featured Properties */}
      {/* <section className="py-12 sm:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12 sm:mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-6">Featured Properties</h2>
            <div className="w-24 h-1 bg-teal-600 mx-auto"></div>
          </div> */}
          {/* Add a carousel or grid for featured properties here */}
        {/* </div> */}
      {/* </section> */}

      {/* How It Works */}
      <section className="py-12 sm:py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12 sm:mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-6">How It Works</h2>
            <div className="w-24 h-1 bg-teal-600 mx-auto"></div>
          </div>
          <div className="grid md:grid-cols-3 gap-8 text-center">
            <div className="p-6">
              <Eye className="h-12 w-12 mx-auto mb-4 text-teal-600" />
              <h3 className="text-xl font-bold mb-2">Find Your Home</h3>
              <p className="text-gray-600">Browse our listings and use filters to find the perfect property that matches your criteria.</p>
            </div>
            <div className="p-6">
              <Calendar className="h-12 w-12 mx-auto mb-4 text-teal-600" />
              <h3 className="text-xl font-bold mb-2">Schedule a Visit</h3>
              <p className="text-gray-600">Contact us to schedule a visit to your chosen properties at your convenience.</p>
            </div>
            <div className="p-6">
              <Phone className="h-12 w-12 mx-auto mb-4 text-teal-600" />
              <h3 className="text-xl font-bold mb-2">Make an Enquiry</h3>
              <p className="text-gray-600">Our team will guide you through the enquiry and purchasing process smoothly.</p>
            </div>
          </div>
        </div>
      </section>

      {showEnquiryForm && <EnquiryModal flat={selectedFlat} onClose={() => setShowEnquiryForm(false)} onSubmit={handleEnquirySubmit} />}
    </div>
  );
};

interface EnquiryModalProps {
  flat: Flat | null;
  onClose: () => void;
  onSubmit: (enquiryForm: { name: string; email: string; phone: string; message: string; }) => void;
}

const EnquiryModal: React.FC<EnquiryModalProps> = ({ flat, onClose, onSubmit }) => {
  const [enquiryForm, setEnquiryForm] = useState({ name: '', email: '', phone: '', message: '' });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit(enquiryForm);
    setEnquiryForm({ name: '', email: '', phone: '', message: '' });
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-60 z-50 flex items-center justify-center p-4 transition-opacity duration-300">
      <div className="bg-white rounded-2xl shadow-2xl max-w-md w-full transform transition-all duration-300 scale-95 hover:scale-100">
        <div className="p-6 sm:p-8">
          <div className="flex justify-between items-start mb-4">
            <div>
              <h3 className="text-2xl font-bold text-gray-900">Property Enquiry</h3>
              <p className="text-gray-600 mt-1">Interested in <span className="font-semibold text-teal-600">{flat?.title}</span>?</p>
            </div>
            <button
              type="button"
              onClick={onClose}
              className="p-2 -m-2 text-gray-400 hover:text-gray-600 hover:bg-gray-100 rounded-full transition-colors"
            >
              <X className="h-5 w-5" />
            </button>
          </div>
          
          <form className="space-y-5" onSubmit={handleSubmit}>
            <div className="relative">
              <User className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400" />
              <input
                type="text"
                placeholder="Your Name"
                value={enquiryForm.name}
                onChange={(e) => setEnquiryForm({ ...enquiryForm, name: e.target.value })}
                required
                className="w-full pl-12 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-transparent transition-shadow"
              />
            </div>
            <div className="relative">
              <Mail className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400" />
              <input
                type="email"
                placeholder="Email Address"
                value={enquiryForm.email}
                onChange={(e) => setEnquiryForm({ ...enquiryForm, email: e.target.value })}
                required
                className="w-full pl-12 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-transparent transition-shadow"
              />
            </div>
            <div className="relative">
              <Phone className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400" />
              <input
                type="tel"
                placeholder="Phone Number"
                value={enquiryForm.phone}
                onChange={(e) => setEnquiryForm({ ...enquiryForm, phone: e.target.value })}
                required
                className="w-full pl-12 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-transparent transition-shadow"
              />
            </div>
            <div className="relative">
              <MessageSquare className="absolute left-4 top-4 h-5 w-5 text-gray-400" />
              <textarea
                placeholder="Your Message"
                rows={4}
                value={enquiryForm.message}
                onChange={(e) => setEnquiryForm({ ...enquiryForm, message: e.target.value })}
                className="w-full pl-12 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-transparent transition-shadow"
              ></textarea>
            </div>
            
            <div className="flex flex-col sm:flex-row space-y-3 sm:space-y-0 sm:space-x-4 pt-4">
              <button
                type="submit"
                className="w-full bg-teal-600 text-white py-3 px-6 rounded-lg font-semibold hover:bg-teal-700 transition-colors duration-300 flex items-center justify-center shadow-md hover:shadow-lg"
              >
                Submit Enquiry
              </button>
              <button
                type="button"
                onClick={onClose}
                className="w-full bg-gray-100 text-gray-700 py-3 px-6 rounded-lg font-semibold hover:bg-gray-200 transition-colors duration-300"
              >
                Cancel
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default FlatsSection;
