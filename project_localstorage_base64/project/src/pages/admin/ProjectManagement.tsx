import React, { useState, useEffect } from "react";
import { Plus, Edit, Trash2, Calendar, Tag } from "lucide-react";
import { Project } from "../../types";

const ProjectManagement = () => {
  const [projects, setProjects] = useState<Project[]>([]);
  const [showForm, setShowForm] = useState(false);
  const [editingProject, setEditingProject] = useState<Project | null>(null);

  const initialFormData = {
    id: "",
    title: "",
    category: "",
    status: "",
    image: "",
    description: "",
    year: "",
    duration: "",
  };

  const [formData, setFormData] = useState(initialFormData);
  const [file, setFile] = useState<File | null>(null);
  const [preview, setPreview] = useState<string>("");

  // Fetch projects
  const fetchProjects = async () => {
    try {
      const res = await fetch("http://localhost:5100/api/project/sendData");
      const data = await res.json();
      setProjects(data);
      console.log("Projects fetched:", data);
    } catch (err) {
      console.error("Error fetching projects:", err);
    }
  };

  useEffect(() => {
    fetchProjects();
  }, []);

  // Initialize form when editing
  useEffect(() => {
    if (editingProject) {
      setFormData({
        id: editingProject._id,
        title: editingProject.Title,
        category: editingProject.Category,
        status: editingProject.Status,
        image: editingProject.Image,
        description: editingProject.Description,
        year: editingProject.Year.toString(),
        duration: editingProject.Duration,
      });
      setPreview(editingProject.Image);
    } else {
      setFormData(initialFormData);
      setPreview("");
    }
  }, [editingProject]);

  const handleShowAddForm = () => {
    setEditingProject(null);
    setFormData(initialFormData);
    setFile(null);
    setPreview("");
    setShowForm(true);
  };

  const handleShowEditForm = (project: Project) => {
    setEditingProject(project);
    setShowForm(true);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  // Add or Update project
  const handleSubmit = async (e: React.FormEvent) => {
  e.preventDefault();

  try {
    const form = new FormData();
    form.append("Title", formData.title);
    form.append("Category", formData.category);
    form.append("Status", formData.status);
    form.append("Year", formData.year);
    form.append("Duration", formData.duration);
    form.append("Description", formData.description);

    if (editingProject) {
      form.append("id", formData.id);

      if (file) {
        // only append if new file chosen
        form.append("Image", file);
      } else {
        //Send old filename so backend knows not to change it
        form.append("Image", editingProject.Image);
      }

      await fetch("http://localhost:5100/api/project/updateData", {
        method: "POST",
        body: form,
      });
    } else {
      if (file) {
        form.append("Image", file);
      }
      await fetch("http://localhost:5100/api/project/getData", {
        method: "POST",
        body: form,
      });
    }

    await fetchProjects(); // refresh
  } catch (err) {
    console.error("Error submitting project:", err);
  }

  setShowForm(false);
  setEditingProject(null);
  setFormData(initialFormData);
  setFile(null);
  setPreview("");
};


  // Delete project
  const handleDelete = async (id: string) => {
    if (!window.confirm("Are you sure you want to delete this project?")) return;

    try {
      const res = await fetch("http://localhost:5100/api/project/deleteData", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id }),
      });
      const result = await res.text();
      console.log("Delete response:", result);
      await fetchProjects();
    } catch (err) {
      console.error("Error deleting project:", err);
    }
  };

  const getStatusBadge = (status: string) => {
    const statusStyles = {
      completed: "bg-green-100 text-green-800",
      "in-progress": "bg-blue-100 text-blue-800",
      planning: "bg-orange-100 text-orange-800",
    };
    return statusStyles[status as keyof typeof statusStyles] || "bg-gray-100 text-gray-800";
  };

  const getCategoryBadge = (category: string) => {
    const categoryStyles = {
      residential: "bg-purple-100 text-purple-800",
      commercial: "bg-teal-100 text-teal-800",
      renovations: "bg-indigo-100 text-indigo-800",
    };
    return categoryStyles[category as keyof typeof categoryStyles] || "bg-gray-100 text-gray-800";
  };

  return (
    <div className="p-8">
      {/* Header */}
      <div className="flex justify-between items-center mb-8">
        <div>
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Project Management</h1>
          <p className="text-gray-600">Manage your construction projects and portfolio</p>
        </div>
        <button onClick={handleShowAddForm} className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-lg font-semibold flex items-center transition-colors duration-200">
          <Plus className="h-5 w-5 mr-2" />
          Add Project
        </button>
      </div>

      {/* Projects Grid */}
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {projects.map((project) => (
          <div key={project._id} className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition-shadow duration-300">
            <div className="relative">
              <img src={project.Image ? `${project.Image}` : "https://via.placeholder.com/400x200"} alt={project.Title} className="w-full h-48 object-cover" />
              <div className="absolute top-4 left-4">
                <span className={`px-3 py-1 rounded-full text-xs font-semibold ${getStatusBadge(project.Status)}`}>
                  {project.Status.replace("-", " ").replace(/\b\w/g, (l) => l.toUpperCase())}
                </span>
              </div>
              <div className="absolute top-4 right-4">
                <span className={`px-3 py-1 rounded-full text-xs font-semibold ${getCategoryBadge(project.Category)}`}>
                  {project.Category.charAt(0).toUpperCase() + project.Category.slice(1)}
                </span>
              </div>
            </div>

            <div className="p-6">
              <h3 className="text-xl font-bold text-gray-900 mb-2">{project.Title}</h3>
              <p className="text-gray-600 text-sm mb-4 line-clamp-2">{project.Description}</p>
              <div className="flex items-center justify-between text-sm text-gray-500 mb-4">
                <div className="flex items-center"><Calendar className="h-4 w-4 mr-1" /> {project.Year}</div>
                <div className="flex items-center"><Tag className="h-4 w-4 mr-1" /> {project.Duration}</div>
              </div>
              <div className="flex justify-end space-x-2">
                <button onClick={() => handleShowEditForm(project as any)} className="p-2 text-green-600 hover:bg-green-50 rounded-lg transition-colors duration-200"><Edit className="h-4 w-4" /></button>
                <button onClick={() => handleDelete(project._id)} className="p-2 text-red-600 hover:bg-red-50 rounded-lg transition-colors duration-200"><Trash2 className="h-4 w-4" /></button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Add/Edit Modal */}
      {showForm && (
        <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
            <div className="p-6 border-b border-gray-200">
              <h3 className="text-2xl font-bold text-gray-900">{editingProject ? "Edit Project" : "Add New Project"}</h3>
            </div>
            <form onSubmit={handleSubmit} className="p-6 grid md:grid-cols-2 gap-6">
              {/* Title */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Project Title *</label>
                <input type="text" name="title" value={formData.title} onChange={handleChange} required className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent" placeholder="Enter project title"/>
              </div>
              {/* Category */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Category *</label>
                <select name="category" value={formData.category} onChange={handleChange} required className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent">
                  <option value="">Select category</option>
                  <option value="residential">Residential</option>
                  <option value="commercial">Commercial</option>
                  <option value="renovations">Renovations</option>
                </select>
              </div>
              {/* Status */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Status *</label>
                <select name="status" value={formData.status} onChange={handleChange} required className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent">
                  <option value="">Select status</option>
                  <option value="completed">Completed</option>
                  <option value="in-progress">In Progress</option>
                  <option value="planning">Planning</option>
                </select>
              </div>
              {/* Year */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Year *</label>
                <input type="number" name="year" value={formData.year} onChange={handleChange} required className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent" placeholder="e.g., 2023"/>
              </div>
              {/* Duration */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Duration *</label>
                <input type="text" name="duration" value={formData.duration} onChange={handleChange} required className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent" placeholder="e.g., 6 Months"/>
              </div>
              {/* Image */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Main Image</label>
                <input type="file" accept="image/*" onChange={(e)=>{const f=e.target.files?.[0]||null; setFile(f); setPreview(f?URL.createObjectURL(f):"")}} className="w-full px-4 py-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"/>
                {(preview || formData.image) && <div className="mt-2"><img src={preview || `http://localhost:5100/uploads/${formData.image}`} alt="preview" className="h-32 object-cover rounded"/></div>}
              </div>
              {/* Description */}
              <div className="md:col-span-2">
                <label className="block text-sm font-medium text-gray-700 mb-2">Description *</label>
                <textarea name="description" value={formData.description} onChange={handleChange} required rows={4} className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent" placeholder="Enter project description"/>
              </div>

              {/* Buttons */}
              <div className="md:col-span-2 flex justify-end space-x-4 mt-8">
                <button type="button" onClick={()=>setShowForm(false)} className="px-6 py-3 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 font-semibold transition-colors duration-200">Cancel</button>
                <button type="submit" className="px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 font-semibold transition-colors duration-200">{editingProject?"Update Project":"Add Project"}</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default ProjectManagement;