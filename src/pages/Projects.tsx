import React from 'react';
import { MapPin, Calendar, Users, Award, TrendingUp, CheckCircle } from 'lucide-react';

const Projects = () => {
  const featuredProjects = [
    {
      id: 1,
      name: "Metro Station Construction - Phase 2",
      location: "Delhi, India",
      scope: "Underground metro station construction with integrated commercial complex",
      image: "https://images.pexels.com/photos/1646953/pexels-photo-1646953.jpeg?auto=compress&cs=tinysrgb&w=800",
      duration: "36 months",
      team: "15+ experts",
      value: "₹250 Crores",
      status: "Completed",
      challenges: [
        "Complex underground excavation in dense urban area",
        "Coordination with multiple utility services",
        "Strict environmental compliance requirements"
      ],
      solutions: [
        "Advanced TBM methodology with real-time monitoring",
        "Comprehensive utility relocation planning",
        "Environmental management system implementation"
      ],
      valueAdded: [
        "Reduced construction time by 15%",
        "Zero safety incidents achieved",
        "Cost savings of ₹12 Crores through optimization"
      ]
    },
    {
      id: 2,
      name: "IT Park Infrastructure Development",
      location: "Bangalore, India",
      scope: "Grade-A commercial office complex with state-of-the-art facilities",
      image: "https://images.pexels.com/photos/2219024/pexels-photo-2219024.jpeg?auto=compress&cs=tinysrgb&w=800",
      duration: "24 months",
      team: "12+ experts",
      value: "₹180 Crores",
      status: "Completed",
      challenges: [
        "High-rise construction in seismic zone",
        "Integration of smart building technologies",
        "Sustainable construction requirements"
      ],
      solutions: [
        "Advanced seismic design and analysis",
        "BIM-based coordination for MEP systems",
        "Green building certification process management"
      ],
      valueAdded: [
        "LEED Platinum certification achieved",
        "Advanced project management reduced delays",
        "Quality management prevented major rework"
      ]
    },
    {
      id: 3,
      name: "Highway Expansion Project",
      location: "Mumbai-Pune Corridor",
      scope: "6-lane highway expansion with modern infrastructure",
      image: "https://images.pexels.com/photos/2297961/pexels-photo-2297961.jpeg?auto=compress&cs=tinysrgb&w=800",
      duration: "30 months",
      team: "20+ experts",
      value: "₹320 Crores",
      status: "Ongoing",
      challenges: [
        "Traffic management during construction",
        "Multiple stakeholder coordination",
        "Environmental clearance complexities"
      ],
      solutions: [
        "Phased construction with temporary diversions",
        "Integrated project management approach",
        "Comprehensive environmental monitoring"
      ],
      valueAdded: [
        "Minimal traffic disruption achieved",
        "On-schedule delivery maintained",
        "Environmental compliance ensured"
      ]
    },
    {
      id: 4,
      name: "Residential Township Development",
      location: "Gurgaon, India",
      scope: "Integrated residential township with all modern amenities",
      image: "https://images.pexels.com/photos/1370704/pexels-photo-1370704.jpeg?auto=compress&cs=tinysrgb&w=800",
      duration: "48 months",
      team: "18+ experts",
      value: "₹450 Crores",
      status: "Completed",
      challenges: [
        "Large-scale infrastructure coordination",
        "Quality control across multiple phases",
        "Regulatory compliance management"
      ],
      solutions: [
        "Comprehensive master planning approach",
        "Robust quality management systems",
        "Proactive regulatory liaison"
      ],
      valueAdded: [
        "All phases completed on time",
        "High customer satisfaction achieved",
        "Zero major quality issues"
      ]
    }
  ];

  const projectStats = [
    {
      icon: <Award className="w-8 h-8" />,
      value: "200+",
      label: "Projects Completed",
      description: "Successfully executed projects across various sectors"
    },
    {
      icon: <TrendingUp className="w-8 h-8" />,
      value: "₹2000+ Cr",
      label: "Project Value",
      description: "Total value of projects we've provided consultation for"
    },
    {
      icon: <Users className="w-8 h-8" />,
      value: "50+",
      label: "Happy Clients",
      description: "Satisfied clients who trust our expertise"
    },
    {
      icon: <CheckCircle className="w-8 h-8" />,
      value: "100%",
      label: "Success Rate",
      description: "Track record of delivering successful outcomes"
    }
  ];

  const sectors = [
    "Infrastructure & Transportation",
    "Commercial & Office Buildings",
    "Residential Developments",
    "Industrial & Manufacturing",
    "Healthcare Facilities",
    "Educational Institutions",
    "Government & Public Works",
    "Hospitality & Retail"
  ];

  return (
    <div>
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-blue-900 to-blue-800 text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-4xl mx-auto">
            <h1 className="text-4xl md:text-5xl font-bold mb-6">
              Our Project Portfolio
            </h1>
            <p className="text-xl text-blue-100 leading-relaxed">
              Showcasing our expertise through successful project executions across diverse construction sectors
            </p>
          </div>
        </div>
      </section>

      {/* Project Stats */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {projectStats.map((stat, index) => (
              <div key={index} className="text-center">
                <div className="bg-blue-100 text-blue-600 p-4 rounded-xl w-fit mx-auto mb-4">
                  {stat.icon}
                </div>
                <div className="text-3xl font-bold text-gray-900 mb-2">{stat.value}</div>
                <div className="text-lg font-semibold text-gray-900 mb-2">{stat.label}</div>
                <div className="text-sm text-gray-600">{stat.description}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Projects */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Featured Projects
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Key projects where our expertise made a significant difference in outcomes
            </p>
          </div>

          <div className="space-y-16">
            {featuredProjects.map((project, index) => (
              <div key={project.id} className={`grid grid-cols-1 lg:grid-cols-2 gap-12 items-center ${
                index % 2 === 1 ? 'lg:flex-row-reverse' : ''
              }`}>
                <div className={`order-2 ${index % 2 === 1 ? 'lg:order-1' : 'lg:order-2'}`}>
                  <img
                    src={project.image}
                    alt={project.name}
                    className="w-full h-80 object-cover rounded-2xl shadow-lg"
                  />
                </div>
                
                <div className={`order-1 ${index % 2 === 1 ? 'lg:order-2' : 'lg:order-1'}`}>
                  <div className={`${project.status === 'Completed' ? 'bg-green-100 text-green-800' : 'bg-blue-100 text-blue-800'} px-3 py-1 rounded-full text-sm font-medium w-fit mb-4`}>
                    {project.status}
                  </div>
                  
                  <h3 className="text-2xl md:text-3xl font-bold text-gray-900 mb-4">
                    {project.name}
                  </h3>
                  
                  <p className="text-gray-600 mb-6 leading-relaxed">
                    {project.scope}
                  </p>

                  <div className="grid grid-cols-2 gap-4 mb-6">
                    <div className="flex items-center space-x-2">
                      <MapPin className="w-4 h-4 text-blue-600" />
                      <span className="text-sm text-gray-700">{project.location}</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Calendar className="w-4 h-4 text-blue-600" />
                      <span className="text-sm text-gray-700">{project.duration}</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Users className="w-4 h-4 text-blue-600" />
                      <span className="text-sm text-gray-700">{project.team}</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <TrendingUp className="w-4 h-4 text-blue-600" />
                      <span className="text-sm text-gray-700">{project.value}</span>
                    </div>
                  </div>

                  <div className="space-y-6">
                    <div>
                      <h4 className="font-semibold text-gray-900 mb-3">Key Challenges</h4>
                      <ul className="space-y-2">
                        {project.challenges.map((challenge, challengeIndex) => (
                          <li key={challengeIndex} className="flex items-start space-x-3">
                            <div className="w-2 h-2 bg-red-500 rounded-full mt-2 flex-shrink-0"></div>
                            <span className="text-sm text-gray-700">{challenge}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div>
                      <h4 className="font-semibold text-gray-900 mb-3">Our Solutions</h4>
                      <ul className="space-y-2">
                        {project.solutions.map((solution, solutionIndex) => (
                          <li key={solutionIndex} className="flex items-start space-x-3">
                            <CheckCircle className="w-4 h-4 text-green-500 mt-1 flex-shrink-0" />
                            <span className="text-sm text-gray-700">{solution}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="bg-blue-50 p-4 rounded-xl">
                      <h4 className="font-semibold text-blue-900 mb-3">Value Addition</h4>
                      <ul className="space-y-2">
                        {project.valueAdded.map((value, valueIndex) => (
                          <li key={valueIndex} className="flex items-start space-x-3">
                            <Award className="w-4 h-4 text-blue-600 mt-1 flex-shrink-0" />
                            <span className="text-sm text-blue-800">{value}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Sectors We Serve */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Sectors We Serve
            </h2>
            <p className="text-xl text-gray-600">
              Our expertise spans across diverse construction and infrastructure sectors
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {sectors.map((sector, index) => (
              <div key={index} className="bg-gradient-to-br from-blue-50 to-blue-100 p-6 rounded-xl text-center border border-blue-200 hover:border-blue-300 transition-all duration-300 transform hover:scale-105">
                <div className="font-semibold text-blue-900">
                  {sector}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-blue-800 to-blue-900 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">
            Ready to Make Your Project a Success Story?
          </h2>
          <p className="text-xl mb-8 text-blue-100 max-w-3xl mx-auto">
            Let our expertise help you overcome challenges and achieve exceptional results in your next construction project
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="/contact"
              className="bg-orange-600 hover:bg-orange-700 text-white px-8 py-4 rounded-lg font-semibold text-lg transition-colors inline-flex items-center justify-center"
            >
              Start Your Project Consultation
            </a>
            <a
              href="/services"
              className="bg-white/10 hover:bg-white/20 backdrop-blur-sm text-white border border-white/20 px-8 py-4 rounded-lg font-semibold text-lg transition-colors inline-flex items-center justify-center"
            >
              Explore Our Services
            </a>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Projects;