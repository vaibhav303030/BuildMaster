import React from 'react';
import { useAdmin } from '../../context/AdminContext';
import {useState,useEffect} from "react";

import { Mail, Phone, User, Home, Calendar, MessageSquare, Check, X } from 'lucide-react';

const FlatEnquiries = () => {
  // const { enquiries, updateEnquiryStatus } = useAdmin();
  const [status,setStatus]=useState(true);
  const updateEnquiryStatus=(id,val)=>{
    console.log("id::",id);
    console.log("val : :",val);
    let obj={
      id:id,
      Status:val
    }
    fetch("http://localhost:5100/api/enquiry/updateStatus",{
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(obj)
    })
    .then(res=>res.text())
    .then(data=>{
      alert(data);
      setStatus(!status);
  })
  .catch(err=>{
    alert("error : "+err);
  })


  }
  const [enquiries, setEnquiry] = useState([]);
        useEffect(() => {
          fetch("http://localhost:5100/api/enquiry/sendData")
            .then(res => res.json())
            .then(data => {
              console.log("dataaaaaa : ", data);
              setEnquiry(data);
            })
        }, [status]);

  const flatEnquiries = enquiries.filter(e => e.Type === 'flat');

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'new':
        return 'bg-blue-100 text-blue-800';
      case 'contacted':
        return 'bg-yellow-100 text-yellow-800';
      case 'resolved':
        return 'bg-green-100 text-green-800';
      case 'archived':
        return 'bg-gray-100 text-gray-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  return (
    <div className="p-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">Flat Enquiries</h1>
        <p className="text-gray-600">Manage and respond to enquiries for your flat listings.</p>
      </div>

      <div className="bg-white rounded-xl shadow-lg overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm text-left text-gray-500">
            <thead className="text-xs text-gray-700 uppercase bg-gray-50">
              <tr>
                <th scope="col" className="px-6 py-3">Client Details</th>
                <th scope="col" className="px-6 py-3">Property</th>
                <th scope="col" className="px-6 py-3">Message</th>
                <th scope="col" className="px-6 py-3">Date</th>
                <th scope="col" className="px-6 py-3">Status</th>
                <th scope="col" className="px-6 py-3">Actions</th>
              </tr>
            </thead>
            <tbody>
              {flatEnquiries.map((enquiry) => (
                <tr key={enquiry._id} className="bg-white border-b hover:bg-gray-50">
                  <td className="px-6 py-4">
                    <div className="flex items-center font-semibold text-gray-900">
                      <User className="h-4 w-4 mr-2 text-gray-400" />
                      {enquiry.Name}
                    </div>
                    <div className="flex items-center text-gray-600 mt-1">
                      <Mail className="h-4 w-4 mr-2 text-gray-400" />
                      {enquiry.Email}
                    </div>
                    <div className="flex items-center text-gray-600 mt-1">
                      <Phone className="h-4 w-4 mr-2 text-gray-400" />
                      {enquiry.Phone}
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex items-center">
                      <Home className="h-4 w-4 mr-2 text-gray-400" />
                      {enquiry.Property}
                    </div>
                  </td>
                  <td className="px-6 py-4 max-w-xs">
                    <p className="truncate">{enquiry.Message}</p>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex items-center">
                      <Calendar className="h-4 w-4 mr-2 text-gray-400" />
                      {new Date(enquiry.Date).toLocaleDateString()}
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <span className={`px-3 py-1 rounded-full font-semibold text-xs ${getStatusBadge(enquiry.Status)}`}>
                      {enquiry.Status.charAt(0).toUpperCase() + enquiry.Status.slice(1)}
                    </span>
                  </td>
                  <td className="px-6 py-4">
                    <select 
                      value={enquiry.Status} 
                      onChange={(e) => updateEnquiryStatus(enquiry._id, e.target.value)}
                      className="bg-gray-50 border border-gray-300 text-gray-900 text-xs rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full p-1.5"
                    >
                      <option value="new">New</option>
                      <option value="contacted">Contacted</option>
                      <option value="resolved">Resolved</option>
                      <option value="archived">Archived</option>
                    </select>
                  </td>
                </tr>
              ))}
              {flatEnquiries.length === 0 && (
                <tr>
                  <td colSpan={6} className="text-center py-12 text-gray-500">
                    No flat enquiries found.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default FlatEnquiries;
