import { useEffect, useState } from 'react';
import { ArrowRight, Award } from 'lucide-react';
import { Link } from 'react-router-dom';
import AboutSection from './Home/AboutSection';
import ServicesSection from './Home/ServicesSection';
import ProjectsSection from './Home/ProjectsSection';
import FlatsSection from './Home/FlatsSection';
import ContactSection from './Home/ContactSection';
import Footer from '../components/Footer';
import Hhh from "../pages/Hhh";

const Home = () => {
  const [counters, setCounters] = useState({
    projects: 0,
    years: 0,
    satisfaction: 0,
  });

   const [loaded,setLoad]=useState({});
  useEffect(()=>{
       fetch("http://localhost:5100/api/company/sendData")
       .then(res=>res.json())
       .then(data=>{
        setLoad(data);
        console.log("about : :",data);
       })
  },[])

  useEffect(() => {
  if (!loaded.totalProjects) return; // wait for data to load

  const animationStarted = { current: false };

  const animateCounters = () => {
    if (animationStarted.current) return; // prevent re-running animation
    animationStarted.current = true;

    const targets = {
      projects: Number(loaded.totalProjects || 0),
      years: Number(loaded.yearsExperience || 0),
      satisfaction: Number(loaded.clientSatisfaction || 0),
    };

    const duration = 2000;
    const steps = 60;
    const increment = duration / steps;

    let step = 0;
    const timer = setInterval(() => {
      step++;
      const progress = step / steps;

      setCounters({
        projects: Math.floor(targets.projects * progress),
        years: Math.floor(targets.years * progress),
        satisfaction: Math.floor(targets.satisfaction * progress),
      });

      if (step >= steps) {
        clearInterval(timer);
        setCounters(targets);
      }
    }, increment);
  };

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        animateCounters();
      }
    });
  });

  const element = document.getElementById("stats-section");
  if (element) observer.observe(element);

  return () => observer.disconnect();
}, [loaded]);

  return (
    <div className="pt-20">
      {/* Hero Section */}
      <section id="home" className="relative min-h-screen bg-gradient-to-br from-blue-900 via-blue-800 to-teal-700 overflow-hidden">
        <div className="absolute inset-0 bg-black/40"></div>
        <div 
          className="absolute inset-0 bg-cover bg-center opacity-20"
          style={{
            backgroundImage: "url('https://images.pexels.com/photos/834892/pexels-photo-834892.jpeg?auto=compress&cs=tinysrgb&w=1200')"
          }}
        ></div>
        
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-24 sm:pt-32 pb-16">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="text-white text-center lg:text-left">
              <div className="flex items-center justify-center lg:justify-start space-x-2 mb-6">
                <Award className="h-5 w-5 text-yellow-400" />
                <span className="text-yellow-400 font-medium">20+ Years of Excellence</span>
              </div>
              
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold mb-6 leading-tight">
                Building Dreams into{' '}
                <span className="text-yellow-400 block">Reality</span>
              </h1>
              
              <p className="text-lg sm:text-xl mb-8 text-gray-200 leading-relaxed max-w-2xl mx-auto lg:mx-0">
                Premier construction services combining innovative design, quality craftsmanship, 
                and sustainable building practices for residential and commercial projects.
              </p>
              
              <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
                <Link
                  to="/projects"
                  className="bg-blue-600 hover:bg-blue-700 px-6 py-3 sm:px-8 sm:py-4 rounded-lg font-semibold text-lg transition-all duration-300 flex items-center justify-center group"
                >
                  View Our Projects
                  <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
                </Link>
                <Link
                  to="/contact"
                  className="border-2 border-white hover:bg-white hover:text-blue-900 px-6 py-3 sm:px-8 sm:py-4 rounded-lg font-semibold text-lg transition-all duration-300"
                >
                  Get Quote
                </Link>
              </div>
            </div>

            <div className="relative">
              <div className="bg-white/10 backdrop-blur-md rounded-2xl p-8 border border-white/20">
                <div className="flex items-center space-x-3 mb-6">
                  <h3 className="text-xl font-semibold text-white">Quality Guarantee</h3>
                </div>
                <p className="text-gray-200 leading-relaxed">
                  Lifetime warranty on all structural work with comprehensive insurance coverage 
                  and certified professional oversight.
                </p>
              </div>
            </div>
          </div>

          {/* Stats */}
          <div id="stats-section" className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-20">
            <div className="text-center text-white">
              <div className="text-4xl lg:text-5xl font-bold text-yellow-400 mb-2">
                {counters.projects}+
              </div>
              <div className="text-lg text-gray-200">Projects Completed</div>
            </div>
            <div className="text-center text-white">
              <div className="text-4xl lg:text-5xl font-bold text-yellow-400 mb-2">
                {counters.years}+
              </div>
              <div className="text-lg text-gray-200">Years Experience</div>
            </div>
            <div className="text-center text-white">
              <div className="text-4xl lg:text-5xl font-bold text-yellow-400 mb-2">
                {counters.satisfaction}%
              </div>
              <div className="text-lg text-gray-200">Client Satisfaction</div>
            </div>
          </div>
        </div>
      </section>

      <AboutSection />
      <ServicesSection />
      <ProjectsSection />
      <FlatsSection />
      <ContactSection />
      <Footer />
     
    </div>
  );
};

export default Home;