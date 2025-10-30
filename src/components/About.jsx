import { FaUsers, FaLeaf, FaAward, FaShieldAlt } from 'react-icons/fa';

const stats = [
  { icon: <FaUsers className="w-8 h-8" />, value: '500+', label: 'Happy Clients' },
  { icon: <FaAward className="w-8 h-8" />, value: '5+', label: 'Years Experience' },
  { icon: <FaLeaf className="w-8 h-8" />, value: '100%', label: 'Eco-Friendly' },
  { icon: <FaShieldAlt className="w-8 h-8" />, value: '100%', label: 'Satisfaction Guaranteed' }
];

const About = () => {
  return (
    <section id="about" className="py-16 bg-gray-50">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <span className="inline-block px-4 py-1 text-sm font-semibold text-primary bg-primary/10 rounded-full mb-4">
            About Us
          </span>
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Why Choose EarthGlow?</h2>
          <div className="w-20 h-1 bg-primary mx-auto mb-6"></div>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto">
            We're committed to providing exceptional cleaning services while being kind to the environment.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mb-16">
          <div className="relative">
            <div className="relative rounded-2xl overflow-hidden shadow-xl">
              <img
                src="https://i.pinimg.com/736x/2b/b5/76/2bb5764a4f76fe8fb9b0e9007a75c021.jpg"
                alt="Professional cleaning team"
                className="w-full h-auto"
              />
             
            </div>
          </div>

          <div>
            <h3 className="text-2xl font-bold text-gray-900 mb-6">Our Story</h3>
            <p className="text-gray-600 mb-6">
              Founded in 2025, EarthGlow started with a simple mission: to provide exceptional cleaning services while being kind to the environment. What began as a small team of dedicated professionals has grown into a trusted name in the cleaning industry.
            </p>
            <p className="text-gray-600 mb-8">
              We believe that a clean space promotes health, happiness, and productivity. Our eco-friendly approach ensures that we not only care for your space but also for the planet we all share.
            </p>
            
            <div className="grid grid-cols-2 gap-6 mb-8">
              {stats.map((stat, index) => (
                <div key={index} className="bg-white p-6 rounded-xl shadow-sm text-center">
                  <div className="text-primary mb-3 flex justify-center">
                    {stat.icon}
                  </div>
                  <div className="text-2xl font-bold text-gray-900 mb-1">{stat.value}</div>
                  <div className="text-gray-600">{stat.label}</div>
                </div>
              ))}
            </div>

            <div className="flex flex-wrap gap-4">
              <button className="btn btn-primary px-6 py-3">
                Learn More About Us
              </button>
              <button className="btn btn-outline px-6 py-3">
                Meet Our Team
              </button>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-2xl shadow-sm p-8 md:p-12">
          <div className="max-w-4xl mx-auto">
            <h3 className="text-2xl font-bold text-gray-900 mb-6 text-center">Our Core Values</h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {[
                {
                  title: 'Eco-Friendly',
                  description: 'We use environmentally friendly cleaning products that are safe for your family and pets.',
                  icon: <FaLeaf className="w-6 h-6 text-primary" />
                },
                {
                  title: 'Professionalism',
                  description: 'Our team is trained, vetted, and committed to delivering exceptional service every time.',
                  icon: <FaAward className="w-6 h-6 text-primary" />
                },
                {
                  title: 'Reliability',
                  description: 'We show up on time, every time, with all the necessary equipment and supplies.',
                  icon: <FaShieldAlt className="w-6 h-6 text-primary" />
                }
              ].map((value, index) => (
                <div key={index} className="text-center p-6 bg-gray-50 rounded-lg">
                  <div className="w-14 h-14 mx-auto mb-4 rounded-full bg-primary/10 flex items-center justify-center">
                    {value.icon}
                  </div>
                  <h4 className="text-xl font-semibold text-gray-900 mb-2">{value.title}</h4>
                  <p className="text-gray-600">{value.description}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;