import React from 'react';
import { Link } from 'react-router-dom';
import { 
  Wrench, FileText, Shield, Building2, Scale, Target, 
  CheckCircle, ArrowRight, Clock, Users, Award,
  Settings, ClipboardCheck, AlertTriangle, Calculator
} from 'lucide-react';

const Services = () => {
  const technicalServices = [
    {
      icon: <Settings className="w-8 h-8" />,
      title: "Construction Methodology Planning",
      description: "Comprehensive planning and methodology development for efficient construction execution.",
      features: [
        "Detailed work methodology preparation",
        "Resource planning and optimization",
        "Construction sequence planning",
        "Risk mitigation strategies"
      ]
    },
    {
      icon: <ClipboardCheck className="w-8 h-8" />,
      title: "Quality Assurance & Quality Control",
      description: "Robust QA/QC systems to ensure project quality meets industry standards and specifications.",
      features: [
        "Quality plan development",
        "Inspection and testing procedures",
        "Quality control checklists",
        "Non-conformance management"
      ]
    },
    {
      icon: <Target className="w-8 h-8" />,
      title: "Technical Feasibility Studies",
      description: "Detailed analysis of technical aspects to ensure project viability and success.",
      features: [
        "Site analysis and evaluation",
        "Technical risk assessment",
        "Design review and optimization",
        "Construction feasibility analysis"
      ]
    },
    {
      icon: <FileText className="w-8 h-8" />,
      title: "Tender Support Services",
      description: "Complete technical and commercial support for successful tender submissions.",
      features: [
        "Tender document analysis",
        "Technical proposal preparation",
        "Commercial evaluation",
        "Bid strategy development"
      ]
    },
    {
      icon: <Shield className="w-8 h-8" />,
      title: "HSE Plan & JSA Preparation",
      description: "Comprehensive Health, Safety & Environment planning with Job Safety Analysis.",
      features: [
        "HSE policy development",
        "Job Safety Analysis (JSA)",
        "Risk assessment procedures",
        "Safety training programs"
      ]
    }
  ];

  const contractualServices = [
    {
      icon: <Scale className="w-8 h-8" />,
      title: "Claim Management",
      description: "Expert identification, preparation, and management of construction claims.",
      features: [
        "Claim identification and analysis",
        "Documentation and evidence preparation",
        "Claim quantification and pricing",
        "Negotiation support"
      ]
    },
    {
      icon: <Calculator className="w-8 h-8" />,
      title: "Cost Control & Estimation",
      description: "Accurate cost estimation and effective cost control throughout project lifecycle.",
      features: [
        "Detailed cost estimation",
        "Budget monitoring and control",
        "Variation order management",
        "Final account preparation"
      ]
    },
    {
      icon: <AlertTriangle className="w-8 h-8" />,
      title: "Risk Assessment",
      description: "Comprehensive risk identification, analysis, and mitigation strategies.",
      features: [
        "Risk identification workshops",
        "Risk analysis and evaluation",
        "Mitigation strategy development",
        "Risk monitoring and reporting"
      ]
    },
    {
      icon: <Building2 className="w-8 h-8" />,
      title: "Contractual Correspondence",
      description: "Professional management of all contractual communications and documentation.",
      features: [
        "Contract administration",
        "Formal notice preparation",
        "Correspondence management",
        "Record keeping systems"
      ]
    },
    {
      icon: <FileText className="w-8 h-8" />,
      title: "Extra Items & Claims Generation",
      description: "Identification and development of extra items and claims from contract documents.",
      features: [
        "Contract document analysis",
        "Extra work identification",
        "Claim preparation and pricing",
        "Supporting documentation"
      ]
    },
    {
      icon: <Wrench className="w-8 h-8" />,
      title: "Sub-contractor BOQ Preparation",
      description: "Detailed Bill of Quantities preparation for sub-contractor packages.",
      features: [
        "Scope definition and analysis",
        "Detailed quantity measurement",
        "Rate analysis and pricing",
        "BOQ documentation"
      ]
    }
  ];

  const consultationTypes = [
    {
      title: "Project-Based Consultation",
      duration: "Per Project",
      description: "Comprehensive consultation for specific projects with defined scope and deliverables.",
      features: [
        "Dedicated project support",
        "Customized solutions",
        "Fixed-price engagement",
        "Defined deliverables"
      ]
    },
    {
      title: "Monthly Retainer",
      duration: "Monthly",
      description: "Ongoing monthly consultation support for continuous project assistance.",
      features: [
        "Regular consultation calls",
        "Priority support",
        "Flexible engagement",
        "Cost-effective for SMEs"
      ]
    },
    {
      title: "On-Demand Support",
      duration: "As Needed",
      description: "Flexible consultation support available when you need expert advice.",
      features: [
        "Quick response time",
        "Hourly billing",
        "No long-term commitment",
        "Immediate expert access"
      ]
    }
  ];

  return (
    <div>
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-blue-900 to-blue-800 text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-4xl mx-auto">
            <h1 className="text-4xl md:text-5xl font-bold mb-6">
              Our Comprehensive Services
            </h1>
            <p className="text-xl text-blue-100 leading-relaxed">
              Expert construction consultation services spanning technical solutions and contractual & commercial support
            </p>
          </div>
        </div>
      </section>

      {/* Technical Solutions */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              🧱 Technical Solutions
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Comprehensive technical expertise to ensure your construction projects are executed with precision and quality
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {technicalServices.map((service, index) => (
              <div key={index} className="bg-white border border-gray-200 p-8 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1">
                <div className="bg-blue-100 text-blue-600 p-3 rounded-lg w-fit mb-6">
                  {service.icon}
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-4">
                  {service.title}
                </h3>
                <p className="text-gray-600 mb-6 leading-relaxed">
                  {service.description}
                </p>
                <ul className="space-y-3">
                  {service.features.map((feature, featureIndex) => (
                    <li key={featureIndex} className="flex items-start space-x-3">
                      <CheckCircle className="w-5 h-5 text-green-500 mt-0.5 flex-shrink-0" />
                      <span className="text-gray-700 text-sm">{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contractual & Commercial Solutions */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              📑 Contractual & Commercial Solutions
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Expert contractual and commercial support to maximize your project profitability and minimize disputes
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {contractualServices.map((service, index) => (
              <div key={index} className="bg-white border border-gray-200 p-8 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1">
                <div className="bg-orange-100 text-orange-600 p-3 rounded-lg w-fit mb-6">
                  {service.icon}
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-4">
                  {service.title}
                </h3>
                <p className="text-gray-600 mb-6 leading-relaxed">
                  {service.description}
                </p>
                <ul className="space-y-3">
                  {service.features.map((feature, featureIndex) => (
                    <li key={featureIndex} className="flex items-start space-x-3">
                      <CheckCircle className="w-5 h-5 text-green-500 mt-0.5 flex-shrink-0" />
                      <span className="text-gray-700 text-sm">{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Consultation Models */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Flexible Consultation Models
            </h2>
            <p className="text-xl text-gray-600">
              Choose the consultation approach that best fits your project needs and budget
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {consultationTypes.map((type, index) => (
              <div key={index} className={`p-8 rounded-2xl border-2 transition-all duration-300 hover:transform hover:scale-105 ${
                index === 1 ? 'border-blue-500 bg-blue-50 shadow-lg' : 'border-gray-200 bg-white hover:border-blue-300'
              }`}>
                <div className="text-center mb-6">
                  <h3 className="text-2xl font-bold text-gray-900 mb-2">{type.title}</h3>
                  <div className="text-blue-600 font-semibold">{type.duration}</div>
                </div>
                <p className="text-gray-600 mb-6 text-center leading-relaxed">
                  {type.description}
                </p>
                <ul className="space-y-3 mb-8">
                  {type.features.map((feature, featureIndex) => (
                    <li key={featureIndex} className="flex items-center space-x-3">
                      <CheckCircle className="w-5 h-5 text-green-500 flex-shrink-0" />
                      <span className="text-gray-700">{feature}</span>
                    </li>
                  ))}
                </ul>
                <div className="text-center">
                  <Link
                    to="/contact"
                    className={`inline-flex items-center space-x-2 px-6 py-3 rounded-lg font-medium transition-colors ${
                      index === 1
                        ? 'bg-blue-600 text-white hover:bg-blue-700'
                        : 'bg-gray-100 text-gray-900 hover:bg-gray-200'
                    }`}
                  >
                    <span>Get Started</span>
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Our Services */}
      <section className="py-20 bg-gradient-to-br from-blue-900 to-blue-800 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Why Choose Our Services?
            </h2>
            <p className="text-xl text-blue-100 max-w-3xl mx-auto">
              Experience the difference that expert consultation can make for your construction projects
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="bg-white/10 backdrop-blur-sm p-4 rounded-xl w-fit mx-auto mb-4">
                <Award className="w-8 h-8" />
              </div>
              <h3 className="text-xl font-semibold mb-3">25+ Years Experience</h3>
              <p className="text-blue-100">Proven track record in construction industry</p>
            </div>

            <div className="text-center">
              <div className="bg-white/10 backdrop-blur-sm p-4 rounded-xl w-fit mx-auto mb-4">
                <Users className="w-8 h-8" />
              </div>
              <h3 className="text-xl font-semibold mb-3">SME Focused</h3>
              <p className="text-blue-100">Affordable solutions for small & medium enterprises</p>
            </div>

            <div className="text-center">
              <div className="bg-white/10 backdrop-blur-sm p-4 rounded-xl w-fit mx-auto mb-4">
                <Target className="w-8 h-8" />
              </div>
              <h3 className="text-xl font-semibold mb-3">Project Specific</h3>
              <p className="text-blue-100">Customized solutions for your unique requirements</p>
            </div>

            <div className="text-center">
              <div className="bg-white/10 backdrop-blur-sm p-4 rounded-xl w-fit mx-auto mb-4">
                <Clock className="w-8 h-8" />
              </div>
              <h3 className="text-xl font-semibold mb-3">Flexible Engagement</h3>
              <p className="text-blue-100">Monthly contracts and on-demand support available</p>
            </div>
          </div>

          <div className="text-center mt-12">
            <Link
              to="/contact"
              className="bg-orange-600 hover:bg-orange-700 text-white px-8 py-4 rounded-lg font-semibold text-lg transition-all duration-300 inline-flex items-center space-x-2"
            >
              <span>Schedule Your Consultation</span>
              <ArrowRight className="w-5 h-5" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Services;