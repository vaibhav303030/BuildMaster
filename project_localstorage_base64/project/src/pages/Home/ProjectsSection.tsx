import { useEffect, useState } from 'react';
import { useAdmin } from '../../context/AdminContext';
import { CheckCircle, Clock, Eye, Calendar, X, Building, Info } from 'lucide-react';
console.log("hello")
const ProjectsSection = () => {
  const [activeFilter, setActiveFilter] = useState('all');
  const [selectedProject, setSelectedProject] = useState(null);

  // const { projects } = useAdmin();
  const [projects,setProjects]=useState([]);
  useEffect(()=>{
    fetch("http://localhost:5100/api/project/sendData")
    .then(res=>{return res.json()})
    .then(data=>{
      console.log("data : ",data);
      setProjects(data);
    })
  },[])
  console.log("projects : ",projects);

  const filterOptions = [
    { key: 'all', label: 'All Projects', count: projects.length },
    { key: 'residential', label: 'Residential', count: projects.filter(p => p.Category === 'residential').length },
    { key: 'commercial', label: 'Commercial', count: projects.filter(p => p.Category === 'commercial').length },
    { key: 'renovations', label: 'Renovations', count: projects.filter(p => p.Category === 'renovations').length }
  ];

  const filteredProjects = activeFilter === 'all' 
    ? projects 
    : projects.filter(project => project.Category === activeFilter);

  const handleViewDetails = (project) => {
    setSelectedProject(project);
  };

  const ProjectDetailModal = () => {
    if (!selectedProject) return null;

    return (
      <div className="fixed inset-0 bg-black bg-opacity-70 z-50 flex items-center justify-center p-4">
        <div className="bg-white rounded-2xl shadow-2xl max-w-2xl w-full transform transition-all duration-300">
          <div className="relative">
            <img src={selectedProject.image} alt={selectedProject.title} className="w-full h-64 object-cover rounded-t-2xl" />
            <button onClick={() => setSelectedProject(null)} className="absolute top-4 right-4 bg-white/80 rounded-full p-2 hover:bg-white">
              <X className="h-6 w-6 text-gray-700" />
            </button>
          </div>
          <div className="p-6">
            <div className="flex justify-between items-start mb-4">
              <div>
                <h3 className="text-3xl font-bold text-gray-900">{selectedProject.title}</h3>
                <p className="text-gray-500 mt-1">{selectedProject.category.charAt(0).toUpperCase() + selectedProject.category.slice(1)}</p>
              </div>
              <span className={`px-4 py-2 rounded-full text-sm font-semibold flex items-center ${
                selectedProject.status === 'completed' 
                  ? 'bg-green-100 text-green-800'
                  : 'bg-blue-100 text-blue-800'
              }`}>
                {selectedProject.status === 'completed' ? (
                  <><CheckCircle className="h-4 w-4 mr-2" />Completed</>
                ) : (
                  <><Clock className="h-4 w-4 mr-2" />In Progress</>
                )}
              </span>
            </div>
            
            <p className="text-gray-700 leading-relaxed mb-6">{selectedProject.description}</p>

            <div className="grid grid-cols-2 gap-4 text-sm text-gray-600">
              <div className="flex items-center gap-3 bg-gray-50 p-3 rounded-lg">
                <Calendar className="h-5 w-5 text-blue-500" />
                <div>
                  <p className="font-semibold">Year of Completion</p>
                  <p>{selectedProject.year}</p>
                </div>
              </div>
              <div className="flex items-center gap-3 bg-gray-50 p-3 rounded-lg">
                <Clock className="h-5 w-5 text-blue-500" />
                <div>
                  <p className="font-semibold">Project Duration</p>
                  <p>{selectedProject.duration}</p>
                </div>
              </div>
              <div className="flex items-center gap-3 bg-gray-50 p-3 rounded-lg">
                <Building className="h-5 w-5 text-blue-500" />
                <div>
                  <p className="font-semibold">Category</p>
                  <p>{selectedProject.category.charAt(0).toUpperCase() + selectedProject.category.slice(1)}</p>
                </div>
              </div>
              <div className="flex items-center gap-3 bg-gray-50 p-3 rounded-lg">
                <Info className="h-5 w-5 text-blue-500" />
                <div>
                  <p className="font-semibold">Status</p>
                  <p>{selectedProject.status.charAt(0).toUpperCase() + selectedProject.status.slice(1)}</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  };

  return (
    <div id="projects" className="pt-20">
      {/* Hero Section */}
      <section className="py-12 sm:py-20 bg-gradient-to-br from-gray-50 to-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl sm:text-5xl font-bold text-gray-900 mb-6">Our Project Portfolio</h1>
          <div className="w-24 h-1 bg-blue-600 mx-auto mb-8"></div>
          <p className="text-lg sm:text-xl text-gray-600 max-w-4xl mx-auto leading-relaxed">
            Explore our diverse portfolio of completed and ongoing construction projects, 
            showcasing our commitment to quality, innovation, and client satisfaction.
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
                    ? 'bg-blue-600 text-white shadow-lg transform scale-105'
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

      {/* Projects Grid */}
      <section className="py-12 sm:py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {filteredProjects.map((project, index) => (
              <div 
                key={project.id}
                className="bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-xl transition-all duration-500 hover:-translate-y-2"
                style={{
                  animationDelay: `${index * 100}ms`
                }}
              >
                <div className="relative overflow-hidden">
                  <img 
                    src={project.Image}
                    alt={project.Title}
                    className="w-full h-48 object-cover transition-transform duration-500 hover:scale-110"
                  />
                  <div className="absolute top-4 right-4">
                    <span className={`px-3 py-1 rounded-full text-xs font-semibold flex items-center ${
                      project.Status === 'completed' 
                        ? 'bg-green-100 text-green-800'
                        : 'bg-blue-100 text-blue-800'
                    }`}>
                      {project.Status === 'completed' ? (
                        <>
                          <CheckCircle className="h-3 w-3 mr-1" />
                          Completed
                        </>
                      ) : (
                        <>
                          <Clock className="h-3 w-3 mr-1" />
                          In Progress
                        </>
                      )}
                    </span>
                  </div>
                </div>

                <div className="p-4 sm:p-6">
                  <div className="flex items-center justify-between mb-3">
                    <span className="bg-blue-100 text-blue-800 text-xs font-medium px-3 py-1 rounded-full">
                      {project.Category.charAt(0).toUpperCase() + project.Category.slice(1)}
                    </span>
                    <div className="flex items-center text-sm text-gray-500">
                      <Calendar className="h-4 w-4 mr-1.5" />
                      {project.Year}
                    </div>
                  </div>
                  <h3 className="text-xl sm:text-2xl font-bold text-gray-900 mb-3 truncate">{project.Title}</h3>
                  <p className="text-gray-600 leading-relaxed mb-4 h-16 overflow-hidden">{project.Description}</p>
                  
                  <div className="flex justify-between items-center border-t pt-4">
                    <button 
                      onClick={() => handleViewDetails(project)}
                      className="flex items-center text-sm text-gray-600 hover:text-blue-600 transition-colors"
                    >
                      <Eye className="h-4 w-4 mr-2" />
                      <span>View Details</span>
                    </button>
                    <a href="#" className="text-blue-600 font-semibold hover:text-blue-800 transition-colors text-sm">
                      Learn More &rarr;
                    </a>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {filteredProjects.length === 0 && (
            <div className="text-center py-20">
              <div className="text-gray-400 text-6xl mb-4">🏗️</div>
              <h3 className="text-2xl font-bold text-gray-700 mb-2">No Projects Found</h3>
              <p className="text-gray-500">Try selecting a different category to view projects.</p>
            </div>
          )}
        </div>
      </section>

      <ProjectDetailModal />
    </div>
  );
};

export default ProjectsSection;
