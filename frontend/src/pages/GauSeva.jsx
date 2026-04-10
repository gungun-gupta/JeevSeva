import React from 'react';
import { motion } from 'framer-motion';
import { ShieldPlus, Heart, MapPin } from 'lucide-react';
import { Link } from 'react-router-dom';

const GauSeva = () => {
  return (
    <div className="min-h-screen bg-orange-50">
      {/* Hero Section */}
      <section className="relative h-[60vh] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img 
            src="/indian_cow_gauseva.png" 
            alt="Cow rescue in India" 
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-gray-900 via-gray-900/40 to-transparent"></div>
        </div>
        
        <div className="relative z-10 text-center px-4 max-w-4xl mx-auto mt-20">
          <motion.h1 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-5xl md:text-7xl font-extrabold text-white tracking-tight mb-4"
          >
            Gau<span className="text-orange-400">Seva</span>
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="text-xl text-gray-200 mx-auto leading-relaxed"
          >
            A dedicated initiative to rescue, treat, and rehabilitate injured or abandoned cows, ensuring they live with dignity and care.
          </motion.p>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-3 gap-8">
          <motion.div whileHover={{ y: -5 }} className="bg-white p-8 rounded-2xl shadow-sm border border-orange-100 text-center">
            <div className="w-16 h-16 bg-orange-100 text-orange-600 rounded-full flex items-center justify-center mx-auto mb-6">
              <MapPin className="w-8 h-8" />
            </div>
            <h3 className="text-xl font-bold mb-3">Report Injured Cattle</h3>
            <p className="text-gray-600 pb-4">Spotted a cow injured by traffic or disease? Send location and photos instantly.</p>
            <Link to="/report" className="text-orange-600 font-bold hover:text-orange-700">Report Now &rarr;</Link>
          </motion.div>

          <motion.div whileHover={{ y: -5 }} className="bg-white p-8 rounded-2xl shadow-sm border border-orange-100 text-center">
            <div className="w-16 h-16 bg-red-100 text-red-600 rounded-full flex items-center justify-center mx-auto mb-6">
              <ShieldPlus className="w-8 h-8" />
            </div>
            <h3 className="text-xl font-bold mb-3">Ambulance Dispatch</h3>
            <p className="text-gray-600">Our specialized large-animal rescue vehicles and partner Gaushalas respond rapidly.</p>
          </motion.div>

          <motion.div whileHover={{ y: -5 }} className="bg-white p-8 rounded-2xl shadow-sm border border-orange-100 text-center">
            <div className="w-16 h-16 bg-green-100 text-green-600 rounded-full flex items-center justify-center mx-auto mb-6">
              <Heart className="w-8 h-8" />
            </div>
            <h3 className="text-xl font-bold mb-3">Support Gaushalas</h3>
            <p className="text-gray-600 pb-4">Donate feed, medicines, or your time to verified cow shelters in your area.</p>
            <Link to="/directory" className="text-green-600 font-bold hover:text-green-700">Find Shelters &rarr;</Link>
          </motion.div>
        </div>
      </section>

      {/* CTA section */}
      <section className="bg-orange-600 py-16 text-center text-white px-4">
        <h2 className="text-3xl font-bold mb-4">Every life is sacred.</h2>
        <p className="mb-8 max-w-2xl mx-auto text-orange-100 text-lg">Join hands with thousands of volunteers actively protecting and serving cattle.</p>
        <Link to="/register?role=volunteer" className="inline-block px-8 py-3 bg-white text-orange-600 font-bold rounded-xl shadow hover:bg-orange-50 transition">
          Volunteer for GauSeva
        </Link>
      </section>
    </div>
  );
}

export default GauSeva;
