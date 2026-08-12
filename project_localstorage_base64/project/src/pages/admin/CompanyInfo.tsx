import React, { useEffect, useState } from 'react';
import { Save, Building2, Users, Target, Award } from 'lucide-react';

const CompanyInfo = () => {
  const [companyData, setCompanyData] = useState({
    name: 'BuildMaster',
    founded: '1999',
    description: 'For over two decades, BuildMaster has been at the forefront of construction excellence, transforming visions into reality through innovative design and uncompromising quality.',
    mission: 'To deliver exceptional construction services that exceed client expectations while maintaining the highest standards of safety, quality, and environmental responsibility.',
    vision: 'To be the most trusted and innovative construction company, known for transforming dreams into reality through sustainable building practices.',
    address: '123 Construction Avenue, Business District, New Delhi - 110001, India',
    phone: '+91 11 1234 5678',
    email: 'info@BuildMaster.com',
    website: 'www.BuildMaster.com',
    totalProjects: '500',
    yearsExperience: '25',
    teamMembers: '100',
    clientSatisfaction: '98'
  });


  const [isEditing, setIsEditing] = useState(false);
  const [state, setState] = useState(true);

  useEffect(() => {
    fetch("http://localhost:5100/api/company/sendData")
      .then(res => res.json())
      .then(data => {
        if (!data.error && data!=null) {
          setCompanyData(data);
        } else {
          let v = {
            name: 'BuildMaster',
            founded: '1999',
            description: 'For over two decades, BuildMaster has been at the forefront of construction excellence, transforming visions into reality through innovative design and uncompromising quality.',
            mission: 'To deliver exceptional construction services that exceed client expectations while maintaining the highest standards of safety, quality, and environmental responsibility.',
            vision: 'To be the most trusted and innovative construction company, known for transforming dreams into reality through sustainable building practices.',
            address: '123 Construction Avenue, Business District, New Delhi - 110001, India',
            phone: '+91 11 1234 5678',
            email: 'info@BuildMaster.com',
            website: 'www.BuildMaster.com',
            totalProjects: '500',
            yearsExperience: '25',
            teamMembers: '100',
            clientSatisfaction: '98'
          };
          setCompanyData(v);
        }
      })
  }, [state])

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    console.log("chenge :",companyData);
    setCompanyData({
      ...companyData,
      [e.target.name]: e.target.value
    });
  };

  const handleSave = () => {
    // Here you would typically save to your backend
    console.log('Saving company data:', companyData);
    fetch("http://localhost:5100/api/company/getData", {
      method: "POST",
      headers: {
        'content-type': 'application/json'
      },
      body: JSON.stringify(companyData)
    })
      .then(res => res.json())
      .then(resp => {
        if (resp.message) {
          alert(resp.message);
          setState(!state);
        } else {
          alert(resp.error);
        }
      })
      .catch(err => {
        alert("unable to update the data");
      });
    setIsEditing(false);

    // setCompanyInfo(formData);
  };

  return (
    <div className="p-8">
      <div className="flex justify-between items-center mb-8">
        <div>
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Company Information</h1>
          <p className="text-gray-600">Manage your company details and information</p>
        </div>
        <button
          onClick={isEditing ? handleSave : () => setIsEditing(true)}
          className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-lg font-semibold flex items-center transition-colors duration-200"
        >
          <Save className="h-5 w-5 mr-2" />
          {isEditing ? 'Save Changes' : 'Edit Information'}
        </button>
      </div>

      <div className="grid lg:grid-cols-3 gap-8">
        {/* Basic Information */}
        <div className="lg:col-span-2 space-y-8">
          <div className="bg-white rounded-xl shadow-lg p-6">
            <h2 className="text-xl font-bold text-gray-900 mb-6 flex items-center">
              <Building2 className="h-6 w-6 mr-2 text-blue-600" />
              Basic Information
            </h2>

            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Company Name</label>
                <input
                  type="text"
                  name="name"
                  value={companyData.name}
                  onChange={handleChange}
                  disabled={!isEditing}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent disabled:bg-gray-50"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Founded</label>
                <input
                  type="text"
                  name="founded"
                  value={companyData.founded}
                  onChange={handleChange}
                  disabled={!isEditing}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent disabled:bg-gray-50"
                />
              </div>
              <div className="md:col-span-2">
                <label className="block text-sm font-medium text-gray-700 mb-2">Description</label>
                <textarea
                  name="description"
                  value={companyData.description}
                  onChange={handleChange}
                  disabled={!isEditing}
                  rows={4}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent disabled:bg-gray-50"
                />
              </div>
            </div>
          </div>

          {/* Mission & Vision */}
          <div className="bg-white rounded-xl shadow-lg p-6">
            <h2 className="text-xl font-bold text-gray-900 mb-6 flex items-center">
              <Target className="h-6 w-6 mr-2 text-green-600" />
              Mission & Vision
            </h2>

            <div className="space-y-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Mission Statement</label>
                <textarea
                  name="mission"
                  value={companyData.mission}
                  onChange={handleChange}
                  disabled={!isEditing}
                  rows={3}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent disabled:bg-gray-50"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Vision Statement</label>
                <textarea
                  name="vision"
                  value={companyData.vision}
                  onChange={handleChange}
                  disabled={!isEditing}
                  rows={3}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent disabled:bg-gray-50"
                />
              </div>
            </div>
          </div>

          {/* Contact Information */}
          <div className="bg-white rounded-xl shadow-lg p-6">
            <h2 className="text-xl font-bold text-gray-900 mb-6">Contact Information</h2>

            <div className="space-y-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Address</label>
                <textarea
                  name="address"
                  value={companyData.address}
                  onChange={handleChange}
                  disabled={!isEditing}
                  rows={2}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent disabled:bg-gray-50"
                />
              </div>
              <div className="grid md:grid-cols-3 gap-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Phone</label>
                  <input
                    type="text"
                    name="phone"
                    value={companyData.phone}
                    onChange={handleChange}
                    disabled={!isEditing}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent disabled:bg-gray-50"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Email</label>
                  <input
                    type="email"
                    name="email"
                    value={companyData.email}
                    onChange={handleChange}
                    disabled={!isEditing}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent disabled:bg-gray-50"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Website</label>
                  <input
                    type="text"
                    name="website"
                    value={companyData.website}
                    onChange={handleChange}
                    disabled={!isEditing}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent disabled:bg-gray-50"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Statistics */}
        <div className="space-y-6">
          <div className="bg-white rounded-xl shadow-lg p-6">
            <h2 className="text-xl font-bold text-gray-900 mb-6 flex items-center">
              <Award className="h-6 w-6 mr-2 text-purple-600" />
              Company Statistics
            </h2>

            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Total Projects</label>
                <input
                  type="text"
                  name="totalProjects"
                  value={companyData.totalProjects}
                  onChange={handleChange}
                  disabled={!isEditing}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent disabled:bg-gray-50"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Years Experience</label>
                <input
                  type="text"
                  name="yearsExperience"
                  value={companyData.yearsExperience}
                  onChange={handleChange}
                  disabled={!isEditing}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent disabled:bg-gray-50"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Team Members</label>
                <input
                  type="text"
                  name="teamMembers"
                  value={companyData.teamMembers}
                  onChange={handleChange}
                  disabled={!isEditing}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent disabled:bg-gray-50"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Client Satisfaction (%)</label>
                <input
                  type="text"
                  name="clientSatisfaction"
                  value={companyData.clientSatisfaction}
                  onChange={handleChange}
                  disabled={!isEditing}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent disabled:bg-gray-50"
                />
              </div>
            </div>
          </div>

          {/* Preview Stats */}
          <div className="bg-gradient-to-br from-blue-50 to-purple-50 rounded-xl p-6">
            <h3 className="text-lg font-bold text-gray-900 mb-4">Statistics Preview</h3>
            <div className="grid grid-cols-2 gap-4">
              <div className="text-center">
                <div className="text-2xl font-bold text-blue-600">{companyData.totalProjects}+</div>
                <div className="text-sm text-gray-600">Projects</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-green-600">{companyData.yearsExperience}+</div>
                <div className="text-sm text-gray-600">Years</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-purple-600">{companyData.teamMembers}+</div>
                <div className="text-sm text-gray-600">Team</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-orange-600">{companyData.clientSatisfaction}%</div>
                <div className="text-sm text-gray-600">Satisfaction</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CompanyInfo;