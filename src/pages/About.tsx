import React from 'react';
import { Award, Users, Target, Shield, CheckCircle, BookOpen, Briefcase, TrendingUp } from 'lucide-react';

const About = () => {
  const coreValues = [
    {
      icon: <Target className="w-8 h-8" />,
      title: "Excellence",
      description: "We strive for excellence in every project, delivering solutions that exceed expectations."
    },
    {
      icon: <Shield className="w-8 h-8" />,
      title: "Integrity",
      description: "Transparent and honest practices form the foundation of all our client relationships."
    },
    {
      icon: <Users className="w-8 h-8" />,
      title: "Collaboration",
      description: "We work closely with our clients as partners to achieve their project objectives."
    },
    {
      icon: <TrendingUp className="w-8 h-8" />,
      title: "Innovation",
      description: "Continuous improvement and adoption of industry best practices in our methodologies."
    }
  ];

  const certifications = [
    "ISO 9001:2015 Quality Management",
    "Project Management Professional (PMP)",
    "Construction Industry Certification",
    "Health, Safety & Environment (HSE) Certified",
    "Contract Management Professional",
    "Quality Assurance & Control Specialist"
  ];

  const achievements = [
    {
      number: "25+",
      label: "Years Experience",
      description: "Decades of construction industry expertise"
    },
    {
      number: "200+",
      label: "Projects Completed",
      description: "Successfully executed projects across various sectors"
    },
    {
      number: "50+",
      label: "Happy Clients",
      description: "Satisfied clients who trust our expertise"
    },
    {
      number: "100%",
      label: "Success Rate",
      description: "Track record of delivering successful outcomes"
    }
  ];

  return (
    <div>
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-blue-900 to-blue-800 text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-4xl md:text-5xl font-bold mb-6">
              About Triaxis Constru Solution
            </h1>
            <p className="text-xl text-blue-100 leading-relaxed">
              Driven by highly experienced and qualified managers with over 25 years of experience in reputed construction companies, delivering expert solutions across various phases of construction projects.
            </p>
          </div>
        </div>
      </section>

      {/* Our Story */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
                Our Story
              </h2>
              <div className="space-y-6 text-gray-600 leading-relaxed">
                <p className="text-lg">
                  Triaxis Constru Solution was founded with a vision to bridge the gap between construction expertise and practical project implementation. Our founders, with their extensive background as Project Managers in reputed construction companies, recognized the need for specialized consultation services.
                </p>
                <p>
                  Having executed various large-size projects and resolved complex issues during different project phases, we understand the challenges faced by construction companies, especially small and medium-sized enterprises.
                </p>
                <p>
                  Our experience spans across technical planning, quality assurance, contractual management, and statutory compliance, making us your comprehensive solution partner for construction challenges.
                </p>
              </div>

              <div className="mt-8 bg-blue-50 p-6 rounded-xl">
                <h3 className="text-xl font-semibold text-blue-900 mb-3">Our Commitment</h3>
                <p className="text-blue-800">
                  We are committed to providing affordable, transparent, and practical solutions that help small and medium construction companies achieve their project goals efficiently and cost-effectively.
                </p>
              </div>
            </div>

            <div className="bg-gradient-to-br from-gray-50 to-gray-100 p-8 rounded-2xl">
              <h3 className="text-2xl font-bold text-gray-900 mb-6">Our Achievements</h3>
              <div className="grid grid-cols-2 gap-6">
                {achievements.map((achievement, index) => (
                  <div key={index} className="text-center">
                    <div className="text-3xl font-bold text-blue-600 mb-2">
                      {achievement.number}
                    </div>
                    <div className="text-lg font-semibold text-gray-900 mb-1">
                      {achievement.label}
                    </div>
                    <div className="text-sm text-gray-600">
                      {achievement.description}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            <div className="bg-white p-8 rounded-2xl shadow-lg">
              <div className="bg-blue-100 text-blue-600 p-3 rounded-lg w-fit mb-6">
                <Target className="w-8 h-8" />
              </div>
              <h2 className="text-2xl font-bold text-gray-900 mb-4">Our Mission</h2>
              <p className="text-gray-600 leading-relaxed">
                To empower construction companies with expert consultation services that ensure project success through technical excellence, quality assurance, and compliant execution. We strive to make professional construction consultation accessible and affordable for businesses of all sizes.
              </p>
            </div>

            <div className="bg-white p-8 rounded-2xl shadow-lg">
              <div className="bg-orange-100 text-orange-600 p-3 rounded-lg w-fit mb-6">
                <Award className="w-8 h-8" />
              </div>
              <h2 className="text-2xl font-bold text-gray-900 mb-4">Our Vision</h2>
              <p className="text-gray-600 leading-relaxed">
                To be the most trusted construction consultation partner, recognized for delivering practical solutions that transform construction challenges into successful project outcomes. We envision a construction industry where every project benefits from expert guidance and best practices.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Core Values */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Our Core Values
            </h2>
            <p className="text-xl text-gray-600">
              The principles that guide everything we do
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {coreValues.map((value, index) => (
              <div key={index} className="text-center group">
                <div className="bg-blue-100 text-blue-600 p-4 rounded-xl w-fit mx-auto mb-4 group-hover:bg-blue-600 group-hover:text-white transition-all duration-300">
                  {value.icon}
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-3">
                  {value.title}
                </h3>
                <p className="text-gray-600 leading-relaxed">
                  {value.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Leadership Team */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Leadership Team
            </h2>
            <p className="text-xl text-gray-600">
              Experienced professionals leading our mission
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-white p-8 rounded-2xl shadow-lg text-center">
              <div className="w-32 h-32 bg-gradient-to-br from-blue-600 to-blue-700 rounded-full mx-auto mb-6 flex items-center justify-center text-white text-4xl font-bold">
                SG
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">Srijit Ghosh</h3>
              <p className="text-blue-600 font-medium mb-4">Founder & CEO</p>
              <p className="text-gray-600 text-sm leading-relaxed">
                25+ years in construction project management with expertise in large-scale infrastructure projects and quality management systems.
              </p>
            </div>

            <div className="bg-white p-8 rounded-2xl shadow-lg text-center">
              <div className="w-32 h-32 bg-gradient-to-br from-orange-600 to-orange-700 rounded-full mx-auto mb-6 flex items-center justify-center text-white text-4xl font-bold">
                EMP
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">Employee 2</h3>
              <p className="text-blue-600 font-medium mb-4">Technical Director</p>
              <p className="text-gray-600 text-sm leading-relaxed">
                Expert in construction methodology, quality planning, and technical feasibility studies with extensive field experience.
              </p>
            </div>

            <div className="bg-white p-8 rounded-2xl shadow-lg text-center">
              <div className="w-32 h-32 bg-gradient-to-br from-green-600 to-green-700 rounded-full mx-auto mb-6 flex items-center justify-center text-white text-4xl font-bold">
                EMP
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">Employee 3</h3>
              <p className="text-blue-600 font-medium mb-4">Contract Specialist</p>
              <p className="text-gray-600 text-sm leading-relaxed">
                Specialist in contract management, claim resolution, and statutory compliance with proven track record in complex projects.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Certifications */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Certifications & Qualifications
            </h2>
            <p className="text-xl text-gray-600">
              Industry-recognized credentials that validate our expertise
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {certifications.map((cert, index) => (
              <div key={index} className="bg-gradient-to-br from-blue-50 to-blue-100 p-6 rounded-xl border border-blue-200 flex items-center space-x-4">
                <div className="bg-blue-600 text-white p-2 rounded-lg flex-shrink-0">
                  {index % 3 === 0 ? <Award className="w-6 h-6" /> : 
                   index % 3 === 1 ? <BookOpen className="w-6 h-6" /> : 
                   <Briefcase className="w-6 h-6" />}
                </div>
                <div>
                  <h3 className="font-semibold text-blue-900">
                    {cert}
                  </h3>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;