import { useState, useEffect } from 'react';
import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet';
import 'leaflet/dist/leaflet.css';
import { MapPin, Phone, Clock, Mail } from 'lucide-react';
import { Card, CardContent } from '../components/ui/Card';
import Button from '../components/ui/Button';
import { motion, AnimatePresence } from 'framer-motion';

// Fix for leaflet marker icons
import L from 'leaflet';
import icon from 'leaflet/dist/images/marker-icon.png';
import iconShadow from 'leaflet/dist/images/marker-shadow.png';

let DefaultIcon = L.icon({
    iconUrl: icon,
    shadowUrl: iconShadow,
    iconSize: [25, 41],
    iconAnchor: [12, 41]
});
L.Marker.prototype.options.icon = DefaultIcon;

const Directory = () => {
  const [centers, setCenters] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // In a real app we would call /api/centers and /api/vets
    setCenters([
      {
        _id: '1',
        name: 'Karuna Animal Rescue',
        address: 'Sector 5, Near Civic Center',
        city: 'Bhilai',
        contactNumber: '0788-2223334',
        openingHours: '9:00 AM - 8:00 PM',
        location: { lat: 21.1938, lng: 81.3509 },
        serviceTags: ['Shelter', 'Ambulance', 'Vaccination'],
        emergencyAvailability: true,
      },
      {
        _id: '2',
        name: 'Raipur Stray Support',
        address: 'Shankar Nagar Main Road',
        city: 'Raipur',
        contactNumber: '0771-4445556',
        openingHours: '24/7',
        location: { lat: 21.2514, lng: 81.6296 },
        serviceTags: ['Surgery', 'Emergency', 'Adoption'],
        emergencyAvailability: true,
      }
    ]);
    setLoading(false);
  }, []);

  const staggers = {
    hidden: { opacity: 0, x: 20 },
    visible: { opacity: 1, x: 0 }
  };

  return (
    <div className="bg-gray-50 min-h-screen">
      <section className="bg-indigo-900 text-white py-16 mb-10 overflow-hidden relative">
        <div className="absolute inset-0 opacity-20 bg-[url('https://images.unsplash.com/photo-1600880292203-757bb62b4baf?auto=format&fit=crop&w=2000')] bg-cover bg-center"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
          <motion.h1 
            initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} 
            className="text-4xl md:text-5xl font-extrabold mb-4"
          >
            Rescue <span className="text-pink-400">Directory</span>
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.2 }}
            className="text-xl text-indigo-200 max-w-2xl mx-auto"
          >
            Find nearby verified rescue centers, NGOs, and veterinary clinics for stray pet emergencies.
          </motion.p>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
        <div className="grid lg:grid-cols-2 gap-8 h-[700px] mb-10">
          
          <motion.div 
            initial={{ opacity: 0, x: -30 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.5 }}
            className="bg-white rounded-3xl shadow-[0_4px_30px_rgba(0,0,0,0.05)] overflow-hidden z-10 p-2 border border-gray-100 relative h-full shrink-0"
          >
            <div className="absolute top-6 right-6 z-[1000] bg-white/90 backdrop-blur px-4 py-2 rounded-full shadow-lg font-bold text-indigo-900 border border-indigo-50">
              📍 Live Map View
            </div>
            <MapContainer center={[21.2514, 81.6296]} zoom={11} style={{ height: '100%', width: '100%', borderRadius: '1rem' }}>
              <TileLayer url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" attribution="&copy; OpenStreetMap contributors" />
              {centers.map(center => (
                <Marker key={center._id} position={[center.location.lat, center.location.lng]}>
                  <Popup>
                    <strong className="text-gray-900">{center.name}</strong><br />
                    {center.address}<br />
                    <span className="font-bold text-red-500">{center.emergencyAvailability ? 'Emergency Available' : ''}</span>
                  </Popup>
                </Marker>
              ))}
            </MapContainer>
          </motion.div>

          {/* List View */}
          <div className="overflow-y-auto pr-4 space-y-6 h-full custom-scrollbar">
            {centers.map((center, idx) => (
              <motion.div
                key={center._id}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                transition={{ delay: idx * 0.15, duration: 0.4 }}
                variants={staggers}
              >
                <Card className="rounded-3xl border-none shadow-[0_8px_30px_rgb(0,0,0,0.06)] hover:shadow-[0_20px_40px_rgb(0,0,0,0.1)] hover:-translate-y-1 transition-all duration-300 overflow-hidden relative">
                  <CardContent className="p-8">
                    {center.emergencyAvailability && (
                        <div className="absolute top-0 right-0 bg-red-500 text-white text-xs px-4 py-1.5 rounded-bl-3xl font-extrabold tracking-wider shadow-lg">
                          🚨 24/7 EMERGENCY
                        </div>
                    )}
                    <h3 className="text-2xl font-extrabold text-gray-900 mb-2 mt-2 truncate pr-20">{center.name}</h3>
                    <p className="flex items-center text-sm font-medium text-gray-500 mb-6">
                      <MapPin className="w-5 h-5 mr-2 text-primary shrink-0" /> {center.address}, {center.city}
                    </p>
                    
                    <div className="bg-gray-50 rounded-2xl p-4 grid grid-cols-2 gap-4 mb-6 text-sm text-gray-600 font-medium border border-gray-100">
                      <div className="flex items-center">
                        <Phone className="w-5 h-5 mr-2 text-indigo-400" /> <span className="truncate">{center.contactNumber}</span>
                      </div>
                      <div className="flex items-center">
                        <Clock className="w-5 h-5 mr-2 text-amber-400" /> <span className="truncate">{center.openingHours}</span>
                      </div>
                    </div>

                    <div className="flex flex-wrap gap-2 mb-6">
                      {center.serviceTags.map(tag => (
                        <span key={tag} className="bg-white border border-indigo-100 text-indigo-700 text-xs font-bold px-4 py-2 rounded-full shadow-sm">
                          {tag}
                        </span>
                      ))}
                    </div>

                    <Button className="w-full bg-gray-900 border-none hover:bg-primary font-bold py-4 rounded-xl shadow-md hover:shadow-xl transition-all">Get Directions</Button>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>

        </div>
      </div>
    </div>
  );
};

export default Directory;
