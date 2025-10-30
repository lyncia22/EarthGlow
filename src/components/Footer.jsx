import { FaFacebook, FaTwitter, FaInstagram, FaLinkedin, FaMapMarkerAlt, FaPhoneAlt, FaEnvelope, FaClock } from 'react-icons/fa';

const Footer = () => {
  const currentYear = new Date().getFullYear();
  
  const quickLinks = [
    { name: 'Home', link: '#' },
    { name: 'About Us', link: '#about' },
    { name: 'Services', link: '#services' },
    { name: 'Pricing', link: '#' },
    { name: 'Testimonials', link: '#testimonials' },
    { name: 'Contact', link: '#contact' }
  ];

  const services = [
    { name: 'Residential Cleaning', link: '#' },
    { name: 'Commercial Cleaning', link: '#' },
    { name: 'Deep Cleaning', link: '#' },
    { name: 'Move In/Out Cleaning', link: '#' },
    { name: 'Eco-Friendly Cleaning', link: '#' },
    { name: 'Carpet Cleaning', link: '#' }
  ];

  const contactInfo = [
    { 
      icon: <FaMapMarkerAlt className="w-5 h-5" />, 
      text: '988 Simon Mazorodze ,Ruwa ,Harare' 
    },
    { 
      icon: <FaPhoneAlt className="w-5 h-5" />, 
      text: '(+263) 777-708-126',
      link: 'tel:+263777708126'
    },
    { 
      icon: <FaEnvelope className="w-5 h-5" />, 
      text: 'hello@earthglow.com',
      link: 'mailto:hello@earthglow.com'
    },
    { 
      icon: <FaClock className="w-5 h-5" />, 
      text: 'Mon - Fri: 8:00 AM - 6:00 PM' 
    }
  ];

  const socialLinks = [
    { icon: <FaFacebook className="w-5 h-5" />, link: 'https://www.facebook.com/profile.php?id=61582314152914' },
    { icon: <FaTwitter className="w-5 h-5" />, link: 'https://twitter.com' },
    { icon: <FaInstagram className="w-5 h-5" />, link: 'https://instagram.com' },
    { icon: <FaLinkedin className="w-5 h-5" />, link: 'https://linkedin.com' }
  ];

  return (
    <footer className="bg-gray-900 text-white pt-16 pb-8">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          {/* Company Info */}
          <div>
            <h3 className="text-2xl font-bold mb-6">EarthGlow</h3>
            <p className="text-gray-400 mb-6">
              Professional cleaning services that bring sparkle to your home and workplace. We're committed to excellence and customer satisfaction.
            </p>
            <div className="flex space-x-4">
              {socialLinks.map((social, index) => (
                <a 
                  key={index} 
                  href={social.link} 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="w-10 h-10 rounded-full bg-gray-800 flex items-center justify-center text-white hover:bg-primary transition-colors"
                >
                  {social.icon}
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-lg font-semibold mb-6">Quick Links</h4>
            <ul className="space-y-3">
              {quickLinks.map((link, index) => (
                <li key={index}>
                  <a 
                    href={link.link} 
                    className="text-gray-400 hover:text-primary transition-colors"
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="text-lg font-semibold mb-6">Our Services</h4>
            <ul className="space-y-3">
              {services.map((service, index) => (
                <li key={index}>
                  <a 
                    href={service.link} 
                    className="text-gray-400 hover:text-primary transition-colors flex items-start"
                  >
                    <span className="w-1 h-1 bg-primary rounded-full mt-2 mr-2"></span>
                    {service.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="text-lg font-semibold mb-6">Contact Us</h4>
            <ul className="space-y-4">
              {contactInfo.map((item, index) => (
                <li key={index} className="flex items-start">
                  <span className="text-primary mt-1 mr-3">{item.icon}</span>
                  {item.link ? (
                    <a 
                      href={item.link} 
                      className="text-gray-400 hover:text-primary transition-colors"
                    >
                      {item.text}
                    </a>
                  ) : (
                    <span className="text-gray-400">{item.text}</span>
                  )}
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-800 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <p className="text-gray-400 text-sm mb-4 md:mb-0">
              &copy; {currentYear} EarthGlow Cleaning Services. All rights reserved.
            </p>
            <div className="flex space-x-6">
              <a href="#" className="text-gray-400 hover:text-primary text-sm">Privacy Policy</a>
              <a href="#" className="text-gray-400 hover:text-primary text-sm">Terms of Service</a>
              <a href="#" className="text-gray-400 hover:text-primary text-sm">Sitemap</a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;