import React, { useEffect, useState } from 'react';
import { Award, Users, Target, Clock, CheckCircle, Eye, Heart, Shield } from 'lucide-react';

const AboutSection = () => {
  const [counters, setCounters] = useState({
    projects: 0,
    experience: 0,
    team: 0,
    satisfaction: 0,
  });
  const [loaded,setLoad]=useState({});
useEffect(()=>{
     fetch("http://localhost:5100/api/company/sendData")
     .then(res=>res.json())
     .then(data=>{
      setLoad(data);
      console.log("aboutt : :",data);
     })
},[])
 useEffect(() => {
  if (!loaded.totalProjects) return; // wait until data is loaded

  let observer;
  let animationStarted = false;

  const animateCounters = () => {
    if (animationStarted) return; // prevent duplicate animations
    animationStarted = true;

    const targets = {
      projects: Number(loaded.totalProjects || 0),
      experience: Number(loaded.yearsExperience || 0),
      team: Number(loaded.teamMembers || 0),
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
        experience: Math.floor(targets.experience * progress),
        team: Math.floor(targets.team * progress),
        satisfaction: Math.floor(targets.satisfaction * progress),
      });

      if (step >= steps) {
        clearInterval(timer);
        setCounters(targets);
      }
    }, increment);
  };

  observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        animateCounters();
      }
    });
  });

  const element = document.getElementById("impact-section");
  if (element) observer.observe(element);

  return () => observer.disconnect();
}, [loaded]);

  return (
    <div id="about" className="pt-20">
      <section className="py-12 sm:py-20 bg-gradient-to-br from-gray-50 to-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-4xl sm:text-5xl font-bold text-gray-900 mb-6">About BuildMaster</h1>
            <p className="text-lg sm:text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
              For over two decades, BuildMaster has been at the forefront of construction excellence, 
              transforming visions into reality through innovative design and uncompromising quality.
            </p>
          </div>
        </div>
      </section>

      {/* Building Excellence Section */}
      <section className="py-12 sm:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12 sm:mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-6">Building Excellence Since 1999</h2>
            <div className="w-24 h-1 bg-blue-600 mx-auto mb-8"></div>
          </div>

          <div className="grid lg:grid-cols-2 gap-8 lg:gap-16 items-center">
            <div>
              <div className="bg-gradient-to-br from-blue-50 to-teal-50 p-6 sm:p-8 rounded-2xl">
                <h3 className="text-2xl font-bold text-gray-900 mb-6">Founded in 1999</h3>
                <p className="text-gray-700 leading-relaxed mb-6">
                  BuildMaster was established with a simple yet powerful vision: to create exceptional 
                  buildings that stand the test of time while exceeding client expectations. What started 
                  as a small team of dedicated craftsmen has evolved into a leading construction company 
                  known for innovation, quality, and reliability.
                </p>
                <div className="flex items-start space-x-4 mb-4">
                  <CheckCircle className="h-6 w-6 text-green-600 mt-1 flex-shrink-0" />
                  <div>
                    <h4 className="font-semibold text-gray-900 mb-1">Quality First</h4>
                    <p className="text-gray-600">Every project is built to the highest standards</p>
                  </div>
                </div>
                <div className="flex items-start space-x-4">
                  <CheckCircle className="h-6 w-6 text-green-600 mt-1 flex-shrink-0" />
                  <div>
                    <h4 className="font-semibold text-gray-900 mb-1">Innovation Driven</h4>
                    <p className="text-gray-600">Embracing latest construction technologies</p>
                  </div>
                </div>
              </div>
            </div>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <img 
                src="https://images.pexels.com/photos/1216589/pexels-photo-1216589.jpeg?auto=compress&cs=tinysrgb&w=400"
                alt="Construction team"
                className="rounded-lg shadow-lg hover:shadow-xl transition-shadow duration-300"
              />
              <img 
                src="https://images.pexels.com/photos/1216596/pexels-photo-1216596.jpeg?auto=compress&cs=tinysrgb&w=400"
                alt="Modern building"
                className="rounded-lg shadow-lg hover:shadow-xl transition-shadow duration-300 mt-0 sm:mt-8"
              />
              <img 
                src="https://images.pexels.com/photos/1216598/pexels-photo-1216598.jpeg?auto=compress&cs=tinysrgb&w=400"
                alt="Construction site"
                className="rounded-lg shadow-lg hover:shadow-xl transition-shadow duration-300 mt-0 sm:-mt-8"
              />
              <img 
                src="https://images.pexels.com/photos/159306/construction-site-build-construction-work-159306.jpeg?auto=compress&cs=tinysrgb&w=400"
                alt="Building construction"
                className="rounded-lg shadow-lg hover:shadow-xl transition-shadow duration-300"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Mission & Goals */}
      <section className="py-12 sm:py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-8 lg:gap-16">
            <div className="bg-white rounded-2xl p-6 sm:p-8 shadow-lg">
              <div className="bg-blue-100 w-16 h-16 rounded-lg flex items-center justify-center mb-6">
                <Target className="h-8 w-8 text-blue-600" />
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-6">Our Mission</h3>
              <p className="text-gray-700 leading-relaxed">
                {loaded.mission}
              </p>
            </div>

            <div className="bg-white rounded-2xl p-6 sm:p-8 shadow-lg">
              <div className="bg-teal-100 w-16 h-16 rounded-lg flex items-center justify-center mb-6">
                <Eye className="h-8 w-8 text-teal-600" />
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-6">Our Vision</h3>
              <p className="text-gray-700 leading-relaxed">
                {loaded.vision}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Impact in Numbers */}
      <section id="impact-section" className="py-12 sm:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12 sm:mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-6">Our Impact in Numbers</h2>
            <div className="w-24 h-1 bg-blue-600 mx-auto"></div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="text-center bg-gray-50 rounded-2xl p-6 sm:p-8 hover:bg-blue-50 transition-colors duration-300">
              <div className="bg-blue-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-6">
                <Target className="h-8 w-8 text-blue-600" />
              </div>
              <div className="text-4xl font-bold text-blue-600 mb-2">{counters.projects}+</div>
              <div className="text-lg text-gray-700 font-medium">Projects Completed</div>
            </div>

            <div className="text-center bg-gray-50 rounded-2xl p-6 sm:p-8 hover:bg-teal-50 transition-colors duration-300">
              <div className="bg-teal-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-6">
                <Clock className="h-8 w-8 text-teal-600" />
              </div>
              <div className="text-4xl font-bold text-teal-600 mb-2">{counters.experience}+</div>
              <div className="text-lg text-gray-700 font-medium">Years Experience</div>
            </div>

            <div className="text-center bg-gray-50 rounded-2xl p-6 sm:p-8 hover:bg-green-50 transition-colors duration-300">
              <div className="bg-green-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-6">
                <Users className="h-8 w-8 text-green-600" />
              </div>
              <div className="text-4xl font-bold text-green-600 mb-2">{counters.team}+</div>
              <div className="text-lg text-gray-700 font-medium">Team Members</div>
            </div>

            <div className="text-center bg-gray-50 rounded-2xl p-6 sm:p-8 hover:bg-purple-50 transition-colors duration-300">
              <div className="bg-purple-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-6">
                <Award className="h-8 w-8 text-purple-600" />
              </div>
              <div className="text-4xl font-bold text-purple-600 mb-2">{counters.satisfaction}%</div>
              <div className="text-lg text-gray-700 font-medium">Client Satisfaction</div>
            </div>
          </div>
        </div>
      </section>

      {/* Core Values */}
      <section className="py-12 sm:py-20 bg-gradient-to-br from-blue-50 to-teal-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12 sm:mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-6">Our Core Values</h2>
            <div className="w-24 h-1 bg-blue-600 mx-auto mb-8"></div>
            <p className="text-lg sm:text-xl text-gray-600 max-w-3xl mx-auto">
              These values guide every decision we make and every project we undertake
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="bg-white rounded-xl p-6 sm:p-8 shadow-lg hover:shadow-xl transition-shadow duration-300 text-center">
              <div className="bg-blue-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-6">
                <Shield className="h-8 w-8 text-blue-600" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-4">Integrity</h3>
              <p className="text-gray-600 leading-relaxed">
                Honest, transparent communication and ethical business practices in all our dealings.
              </p>
            </div>

            <div className="bg-white rounded-xl p-6 sm:p-8 shadow-lg hover:shadow-xl transition-shadow duration-300 text-center">
              <div className="bg-teal-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-6">
                <Award className="h-8 w-8 text-teal-600" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-4">Excellence</h3>
              <p className="text-gray-600 leading-relaxed">
                Commitment to delivering superior quality in every aspect of our construction services.
              </p>
            </div>

            <div className="bg-white rounded-xl p-6 sm:p-8 shadow-lg hover:shadow-xl transition-shadow duration-300 text-center">
              <div className="bg-green-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-6">
                <Heart className="h-8 w-8 text-green-600" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-4">Customer Focus</h3>
              <p className="text-gray-600 leading-relaxed">
                Putting our clients' needs first and ensuring their complete satisfaction with our work.
              </p>
            </div>

            <div className="bg-white rounded-xl p-6 sm:p-8 shadow-lg hover:shadow-xl transition-shadow duration-300 text-center">
              <div className="bg-purple-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-6">
                <Target className="h-8 w-8 text-purple-600" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-4">Innovation</h3>
              <p className="text-gray-600 leading-relaxed">
                Embracing new technologies and methods to improve our construction processes.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default AboutSection;
