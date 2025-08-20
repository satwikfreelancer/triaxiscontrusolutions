import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, CheckCircle, Users, Award, Clock, Shield, FileText, Building2, Scale, Settings, ClipboardCheck, AlertTriangle } from 'lucide-react';

const Home = () => {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-blue-900 via-blue-800 to-blue-700 text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-4xl md:text-6xl font-bold mb-6 leading-tight">
              Expertise in Technical, Quality, Contract and Statutory Compliance related solution
            </h1>
            <p className="text-xl md:text-2xl mb-8 text-blue-100 max-w-3xl mx-auto">
              We execute online and offline consultation
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                to="/contact"
                className="bg-orange-600 hover:bg-orange-700 text-white px-8 py-4 rounded-lg font-semibold text-lg transition-colors duration-200 flex items-center justify-center"
              >
                Request a Consultation
                <ArrowRight className="ml-2 w-5 h-5" />
              </Link>
              <Link
                to="/services"
                className="border-2 border-white text-white hover:bg-white hover:text-blue-900 px-8 py-4 rounded-lg font-semibold text-lg transition-colors duration-200"
              >
                Explore Services
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Key Services Highlights */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Our Key Services
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto mb-8">
              Comprehensive civil engineering consultation services tailored for your project needs
            </p>
          </div>
          
          {/* Technical Solutions */}
          <div className="mb-16">
            <div className="text-center mb-12">
              <h3 className="text-2xl md:text-3xl font-bold text-gray-900 mb-4">
                🧱 Technical Solutions
              </h3>
              <p className="text-lg text-gray-600">
                Expert technical guidance for construction excellence
              </p>
            </div>
            
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {[
                {
                  icon: <Settings className="w-8 h-8" />,
                  title: "Technical & Contractual Advice",
                  description: "Expert consultation on technical and contractual matters for construction projects"
                },
                {
                  icon: <FileText className="w-8 h-8" />,
                  title: "Tender Support Services",
                  description: "Technical & Commercial Support for successful tender submissions"
                },
                {
                  icon: <ClipboardCheck className="w-8 h-8" />,
                  title: "Quality Plan & Methodology",
                  description: "Preparation of comprehensive Quality Plans and Work methodology"
                },
                {
                  icon: <Shield className="w-8 h-8" />,
                  title: "HSE Plan & JSA",
                  description: "Health, Safety & Environment planning with Job Safety Analysis"
                },
                {
                  icon: <AlertTriangle className="w-8 h-8" />,
                  title: "Statutory Compliance",
                  description: "Consultation and advice on statutory compliance (IR) requirements"
                }
              ].map((service, index) => (
                <div key={index} className="bg-white p-8 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1 border border-gray-100">
                  <div className="bg-blue-100 text-blue-600 p-3 rounded-lg w-fit mb-6">
                    {service.icon}
                  </div>
                  <h4 className="text-xl font-bold text-gray-900 mb-3">
                    {service.title}
                  </h4>
                  <p className="text-gray-600 leading-relaxed">
                    {service.description}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Contractual & Commercial Solutions */}
          <div>
            <div className="text-center mb-12">
              <h3 className="text-2xl md:text-3xl font-bold text-gray-900 mb-4">
                📑 Contractual & Commercial Solutions
              </h3>
              <p className="text-lg text-gray-600">
                Maximize project profitability and minimize disputes
              </p>
            </div>
            
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {[
                {
                  icon: <Scale className="w-8 h-8" />,
                  title: "Contractual Correspondences",
                  description: "Professional management of all contractual communications and documentation"
                },
                {
                  icon: <Building2 className="w-8 h-8" />,
                  title: "Extra Items Generation",
                  description: "Finding out & Generation of Extra items from contract documents"
                },
                {
                  icon: <FileText className="w-8 h-8" />,
                  title: "Claims Generation",
                  description: "Finding out & Generation of Claims from contract documents"
                },
                {
                  icon: <ClipboardCheck className="w-8 h-8" />,
                  title: "Sub-contractor BOQ",
                  description: "Detailed Bill of Quantities preparation for sub-contractor packages"
                },
                {
                  icon: <Users className="w-8 h-8" />,
                  title: "Client Meetings",
                  description: "Direct client consultations and meetings in selected areas"
                }
              ].map((service, index) => (
                <div key={index} className="bg-white p-8 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1 border border-gray-100">
                  <div className="bg-orange-100 text-orange-600 p-3 rounded-lg w-fit mb-6">
                    {service.icon}
                  </div>
                  <h4 className="text-xl font-bold text-gray-900 mb-3">
                    {service.title}
                  </h4>
                  <p className="text-gray-600 leading-relaxed">
                    {service.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
          
          <div className="text-center mt-16">
            <Link
              to="/services"
              className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-4 rounded-lg font-semibold text-lg transition-colors duration-200 inline-flex items-center"
            >
              View All Services
              <ArrowRight className="ml-2 w-5 h-5" />
            </Link>
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Why Choose Triaxis Constru Solution
            </h2>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="bg-blue-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <Award className="w-8 h-8 text-blue-600" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">25+ Years Experience</h3>
              <p className="text-gray-600">Over 25 years of experience in construction industries</p>
            </div>
            
            <div className="text-center">
              <div className="bg-orange-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <Users className="w-8 h-8 text-orange-600" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">SME Focused</h3>
              <p className="text-gray-600">Support to Small and Medium size construction company at affordable cost</p>
            </div>
            
            <div className="text-center">
              <div className="bg-green-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <Shield className="w-8 h-8 text-green-600" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">Project Specific</h3>
              <p className="text-gray-600">Project specific solution with transparent and practical approach</p>
            </div>
            
            <div className="text-center">
              <div className="bg-purple-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <Clock className="w-8 h-8 text-purple-600" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">Flexible Contracts</h3>
              <p className="text-gray-600">Undertake consultation on Monthly contract basis also</p>
            </div>
          </div>
        </div>
      </section>

      {/* Client Testimonials */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Client Testimonials
            </h2>
            <p className="text-xl text-gray-600">
              What our clients say about our services
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            <div className="bg-white p-6 rounded-lg shadow-md">
              <p className="text-gray-600 mb-4 italic">
                "Triaxis provided exceptional technical support for our tender submission. Their expertise helped us win a major project."
              </p>
              <div className="font-semibold text-gray-900">- Construction Company A</div>
            </div>
            
            <div className="bg-white p-6 rounded-lg shadow-md">
              <p className="text-gray-600 mb-4 italic">
                "Their claim management services saved us significant costs on our project. Highly professional team."
              </p>
              <div className="font-semibold text-gray-900">- Infrastructure Developer B</div>
            </div>
            
            <div className="bg-white p-6 rounded-lg shadow-md">
              <p className="text-gray-600 mb-4 italic">
                "The quality planning and HSE documentation provided by Triaxis was comprehensive and practical."
              </p>
              <div className="font-semibold text-gray-900">- Engineering Contractor C</div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-blue-900 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Ready to Get Started?
          </h2>
          <p className="text-xl text-blue-100 mb-8 max-w-2xl mx-auto">
            Contact us today for expert civil engineering consultation tailored to your project needs
          </p>
          <Link
            to="/contact"
            className="bg-orange-600 hover:bg-orange-700 text-white px-8 py-4 rounded-lg font-semibold text-lg transition-colors duration-200 inline-flex items-center"
          >
            Get Free Consultation
            <ArrowRight className="ml-2 w-5 h-5" />
          </Link>
        </div>
      </section>
    </div>
  );
};

export default Home;