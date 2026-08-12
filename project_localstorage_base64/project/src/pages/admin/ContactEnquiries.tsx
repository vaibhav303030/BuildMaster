import React, { useState,useEffect } from 'react';
import { Mail, Phone, Calendar, MessageSquare, Eye, Reply, Archive } from 'lucide-react';
import { useAdmin } from '../../context/AdminContext';

const ContactEnquiries = () => {
  // const { enquiries } = useAdmin();
  const [state,setState]=useState(true);
  const [enquiries,setEnquiries]=useState([]);
  useEffect(()=>{
    fetch("http://localhost:5100/api/contact/sendData")
    .then(res=>{
      return res.json();
    })
    .then(data=>{
      console.log("data : ",data);
      setEnquiries(data);
    })
  },[state]);
  const [selectedEnquiry, setSelectedEnquiry] = useState(null);
  const [filter, setFilter] = useState('all');

  const filteredEnquiries = filter === 'all' 
    ? enquiries 
    : enquiries.filter(e => e.Status === filter);

  const getStatusBadge = (status: string) => {
    const statusStyles = {
      new: 'bg-orange-100 text-orange-800',
      replied: 'bg-green-100 text-green-800',
      archived: 'bg-gray-100 text-gray-800'
    };
    return statusStyles[status as keyof typeof statusStyles] || 'bg-gray-100 text-gray-800';
  };

  const getTypeIcon = (type: string) => {
    return type === 'flat' ? MessageSquare : Mail;
  };

  const EnquiryModal = ({ enquiry, onClose }: { enquiry: any; onClose: () => void }) => (
    <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
        <div className="p-6 border-b border-gray-200">
          <div className="flex justify-between items-start">
            <div>
              <h3 className="text-2xl font-bold text-gray-900">{enquiry.Name}</h3>
              <div className="flex items-center space-x-4 mt-2 text-sm text-gray-500">
                <span>{enquiry.Date}</span>
                <span className={`px-2 py-1 rounded-full text-xs font-semibold ${getStatusBadge(enquiry.Status || '')}`}>
                  {enquiry.Status ? enquiry.Status.charAt(0).toUpperCase() + enquiry.Status.slice(1) : "Unknown"}
                </span>
              </div>
            </div>
            <button
              onClick={onClose}
              className="text-gray-400 hover:text-gray-600 text-2xl"
            >
              ×
            </button>
          </div>
        </div>
        
        <div className="p-6">
          <div className="grid md:grid-cols-2 gap-6 mb-6">
            <div className="flex items-center space-x-3">
              <Mail className="h-5 w-5 text-gray-400" />
              <div>
                <p className="text-sm text-gray-500">Email</p>
                <p className="font-medium">{enquiry.Email}</p>
              </div>
            </div>
            <div className="flex items-center space-x-3">
              <Phone className="h-5 w-5 text-gray-400" />
              <div>
                <p className="text-sm text-gray-500">Phone</p>
                <p className="font-medium">{enquiry.Phone}</p>
              </div>
            </div>
          </div>

          {enquiry.Subject && (
            <div className="mb-6">
              <p className="text-sm text-gray-500 mb-1">Subject</p>
              <p className="font-medium">{enquiry.Subject}</p>
            </div>
          )}

         

          <div className="mb-6">
            <p className="text-sm text-gray-500 mb-2">Message</p>
            <div className="bg-gray-50 rounded-lg p-4">
              <p className="text-gray-700 leading-relaxed">{enquiry.Message}</p>
            </div>
          </div>

          <div className="flex space-x-4">
            <button className="flex-1 bg-blue-600 text-white py-3 rounded-lg font-semibold hover:bg-blue-700 transition-colors duration-200 flex items-center justify-center" onClick={()=>{
              fetch("http://localhost:5100/api/contact/reply",{
                method:"post",
                headers:{
                  'content-type':'application/json'
                },
                body:JSON.stringify({email:enquiry.Email})
              })
              .then(res=>{return res.json()})
              .then(data=>{
                console.log("ddd : ",data);
                window.open(data.link);
              })
              .catch(err=>alert("unable to reply !"));



              fetch("http://localhost:5100/api/contact/updateStatus",{
                method:"post",
                headers:{
                  'content-type':'application/json'
                },
                body:JSON.stringify({id:enquiry._id,status:"replied"})
              })
              .then(res=>{return res.json()})
              .then(data=>{
                console.log("dmdmd: ",data);
                if(data.message)
                {
                  setState(!state);
                  console.log(data.message);
                }else{
                  console.log("unable to update status !");
                  console.log("updation error : ",data.error);
                }
              })
              
            }}>
              <Reply className="h-5 w-5 mr-2" />
              Reply
            </button>
            <button className="flex-1 bg-gray-600 text-white py-3 rounded-lg font-semibold hover:bg-gray-700 transition-colors duration-200 flex items-center justify-center" onClick={()=>{
              fetch("http://localhost:5100/api/contact/updateStatus",{
                method:"post",
                headers:{
                  'content-type':'application/json'
                },
                body:JSON.stringify({id:enquiry._id,status:"archived"})
              })
              .then(res=>{return res.json()})
              .then(data=>{
                console.log("dmdmd: ",data);
                if(data.message)
                {
                  alert(data.message);
                  setState(!state);
                }else{
                  alert("unable to update status !");
                  console.log("updation error : ",data.error);
                }
              })
              
            }}>
              <Archive className="h-5 w-5 mr-2" />
              Archive
            </button>
          </div>
        </div>
      </div>
    </div>
  );

  return (
    <div className="p-8">
      <div className="flex justify-between items-center mb-8">
        <div>
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Contact Enquiries</h1>
          <p className="text-gray-600">Manage customer enquiries and communications</p>
        </div>
        
        <div className="flex space-x-4">
          <select
            value={filter}
            onChange={(e) => setFilter(e.target.value)}
            className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          >
            <option value="all">All Enquiries</option>
            <option value="new">New</option>
            <option value="replied">Replied</option>
            <option value="archived">Archived</option>
          </select>
        </div>
      </div>

      {/* Enquiries List */}
      <div className="bg-white rounded-xl shadow-lg overflow-hidden">
        <div className="divide-y divide-gray-200">
          {filteredEnquiries.length === 0 ? (
            <div className="p-12 text-center">
              <MessageSquare className="h-12 w-12 text-gray-400 mx-auto mb-4" />
              <h3 className="text-lg font-medium text-gray-900 mb-2">No Enquiries Found</h3>
              <p className="text-gray-500">No enquiries match your current filter.</p>
            </div>
          ) : (
            filteredEnquiries.map((enquiry) => {
              const TypeIcon = getTypeIcon(enquiry.type);
              return (
                <div
                  key={enquiry._id}
                  className="p-6 hover:bg-gray-50 transition-colors duration-200 cursor-pointer"
                  onClick={() => setSelectedEnquiry(enquiry)}
                >
                  <div className="flex items-start justify-between">
                    <div className="flex items-start space-x-4">
                      <div className="bg-blue-100 p-2 rounded-lg">
                        <TypeIcon className="h-5 w-5 text-blue-600" />
                      </div>
                      <div className="flex-1">
                        <div className="flex items-center space-x-3 mb-2">
                          <h3 className="text-lg font-semibold text-gray-900">{enquiry.Name}</h3>
                          <span className={`px-2 py-1 rounded-full text-xs font-semibold ${getStatusBadge(enquiry.Status || '')}`}>
                            {enquiry.Status ? enquiry.Status.charAt(0).toUpperCase() + enquiry.Status.slice(1) : "Unknown"}
                          </span>
                        </div>
                        <p className="text-gray-600 mb-2">{enquiry.Email}</p>
                        {enquiry.Subject && (
                          <p className="font-medium text-gray-900 mb-2">{enquiry.Subject}</p>
                        )}
                        
                        <p className="text-gray-700 line-clamp-2">{enquiry.Message}</p>
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="flex items-center text-sm text-gray-500 mb-2">
                        <Calendar className="h-4 w-4 mr-1" />
                        {enquiry.Date}
                      </div>
                      <button className="text-blue-600 hover:text-blue-800 font-medium text-sm flex items-center">
                        <Eye className="h-4 w-4 mr-1" />
                        View Details
                      </button>
                    </div>
                  </div>
                </div>
              );
            })
          )}
        </div>
      </div>

      {selectedEnquiry && (
        <EnquiryModal
          enquiry={selectedEnquiry}
          onClose={() => setSelectedEnquiry(null)}
        />
      )}
    </div>
  );
};

export default ContactEnquiries;
