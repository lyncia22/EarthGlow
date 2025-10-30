import { FaBroom, FaBath, FaHome, FaBuilding, FaLeaf } from 'react-icons/fa';

const services = [
  {
    icon: <FaHome className="w-8 h-8 text-primary" />,
    title: 'Residential Cleaning',
    description: 'Thorough cleaning of your entire home, including living areas, bedrooms, bathrooms, and kitchen.',
    features: ['Dusting & vacuuming', 'Bathroom disinfection', 'Kitchen deep clean', 'Floor care']
  },
  {
    icon: <FaBuilding className="w-8 h-8 text-primary" />,
    title: 'Commercial Cleaning',
    description: 'Professional cleaning services for offices, retail spaces, and commercial properties.',
    features: ['Office cleaning', 'Carpet cleaning', 'Window cleaning', 'Waste removal']
  },
  {
    icon: <FaBath className="w-8 h-8 text-primary" />,
    title: 'Deep Cleaning',
    description: 'Intensive cleaning that reaches the areas often missed during regular cleaning sessions.',
    features: ['Grout cleaning', 'Appliance cleaning', 'Inside cabinets', 'Baseboards & moldings']
  },
  {
    icon: <FaBroom className="w-8 h-8 text-primary" />,
    title: 'Move In/Out Cleaning',
    description: 'Make your new place spotless or leave your old one in perfect condition for the next residents.',
    features: ['Complete interior clean', 'Appliance cleaning', 'Cabinet interiors', 'Light fixtures']
  },
  {
    icon: <FaLeaf className="w-8 h-8 text-primary" />,
    title: 'Eco-Friendly Cleaning',
    description: 'Environmentally friendly cleaning solutions that are safe for your family and pets.',
    features: ['Non-toxic products', 'Safe for kids & pets', 'Sustainable practices', 'Reduced waste']
  }
];

const Services = () => {
  return (
    <section id="services" className="py-16 bg-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Our Cleaning Services</h2>
          <div className="w-20 h-1 bg-primary mx-auto mb-6"></div>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            We offer a wide range of professional cleaning services tailored to meet your specific needs.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <div 
              key={index}
              className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition-shadow duration-300 border border-gray-100"
            >
              <div className="p-2">
                <div className="p-1">
                  <div className="flex items-center justify-center w-16 h-16 mx-auto mb-6 rounded-full bg-primary/10">
                    {service.icon}
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 mb-3 text-center">{service.title}</h3>
                  <p className="text-gray-600 mb-4 text-center">{service.description}</p>
                  
                  <ul className="space-y-2 mb-6">
                    {service.features.map((feature, i) => (
                      <li key={i} className="flex items-center">
                        <svg className="w-5 h-5 text-green-500 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" />
                        </svg>
                        <span className="text-gray-600">{feature}</span>
                      </li>
                    ))}
                  </ul>
                  
                  <button className="w-full py-3 px-6 bg-primary hover:bg-primary-dark text-white font-medium rounded-lg transition-colors">
                    Learn More
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-16 text-center">
          <h3 className="text-2xl font-semibold text-gray-900 mb-6">Not sure which service you need?</h3>
          <p className="text-gray-600 mb-8 max-w-2xl mx-auto">
            Our cleaning experts can help you choose the perfect cleaning service for your home or business.
          </p>
          <button className="btn btn-outline px-8 py-3 text-lg font-semibold">
            Contact Us for a Free Consultation
          </button>
        </div>
      </div>
    </section>
  );
};

export default Services;