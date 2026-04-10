import { HeartHandshake, Mail, Phone, MapPin } from 'lucide-react';
import { Link } from 'react-router-dom';

const Footer = () => {
  return (
    <footer className="bg-gray-900 text-gray-300 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-4 gap-8">
        <div className="space-y-4">
          <Link to="/" className="flex items-center space-x-2 text-white">
            <HeartHandshake className="h-6 w-6 text-primary" />
            <span className="text-xl font-bold">JeevSeva</span>
          </Link>
          <p className="text-sm">
            A real-world social impact platform connecting stray pets in need with loving homes, volunteers, and rescue centers across India.
          </p>
        </div>

        <div>
          <h3 className="text-white font-semibold mb-4">Quick Links</h3>
          <ul className="space-y-2 text-sm">
            <li><Link to="/adoptions" className="hover:text-primary transition-colors">Adopt a Pet</Link></li>
            <li><Link to="/rescues" className="hover:text-primary transition-colors">Rescue Cases</Link></li>
            <li><Link to="/directory" className="hover:text-primary transition-colors">Centers & Vets</Link></li>
            <li><Link to="/about" className="hover:text-primary transition-colors">About Us</Link></li>
          </ul>
        </div>

        <div>
          <h3 className="text-white font-semibold mb-4">Get Involved</h3>
          <ul className="space-y-2 text-sm">
            <li><Link to="/register?role=volunteer" className="hover:text-primary transition-colors">Become a Volunteer</Link></li>
            <li><Link to="/register?role=center" className="hover:text-primary transition-colors">Register Rescue Center</Link></li>
            <li><Link to="/report" className="hover:text-primary transition-colors">Report a Pet</Link></li>
          </ul>
        </div>

        <div>
          <h3 className="text-white font-semibold mb-4">Contact</h3>
          <ul className="space-y-3 text-sm">
            <li className="flex items-start space-x-3">
              <MapPin className="h-5 w-5 text-gray-400 shrink-0" />
              <span>123 Innovation Street, Tech Park, India</span>
            </li>
            <li className="flex items-center space-x-3">
              <Phone className="h-4 w-4 text-gray-400" />
              <span>+91 98765 43210</span>
            </li>
            <li className="flex items-center space-x-3">
              <Mail className="h-4 w-4 text-gray-400" />
              <span>support@petpal.in</span>
            </li>
          </ul>
        </div>
      </div>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-12 pt-8 border-t border-gray-800 text-sm text-center">
        <p>&copy; {new Date().getFullYear()} JeevSeva. All rights reserved.</p>
      </div>
    </footer>
  );
};

export default Footer;
