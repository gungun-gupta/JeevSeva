import { useState, useEffect } from 'react';
import { Filter, Search, MapPin, Calendar, Heart } from 'lucide-react';
import { Card, CardContent } from '../components/ui/Card';
import Button from '../components/ui/Button';
import { motion } from 'framer-motion';

const Adoptions = () => {
  const [pets, setPets] = useState([]);
  
  const [searchQuery, setSearchQuery] = useState('');
  const [filterType, setFilterType] = useState('All');

  useEffect(() => {
    // Simulated fetch
    setPets([
      {
        _id: '1',
        name: 'Sheru',
        petType: 'Dog',
        breed: 'Indian Pariah',
        age: '3 months',
        gender: 'Male',
        vaccinated: true,
        image: 'https://images.unsplash.com/photo-1543466835-00a7907e9de1?auto=format&fit=crop&q=80&w=800',
        location: { city: 'Raipur' },
      },
      {
        _id: '2',
        name: 'Mano',
        petType: 'Cat',
        breed: 'Stray Cat',
        age: '1 year',
        gender: 'Female',
        vaccinated: true,
        image: 'https://images.unsplash.com/photo-1514888286974-6c03e2ca1dba?auto=format&fit=crop&q=80&w=800',
        location: { city: 'Bhilai' },
      },
      {
        _id: '3',
        name: 'Luna',
        petType: 'Dog',
        breed: 'Indie Mix',
        age: '2 years',
        gender: 'Female',
        vaccinated: true,
        image: 'https://images.unsplash.com/photo-1534361960057-19889db9621e?auto=format&fit=crop&w=800&q=80',
        location: { city: 'Durg' },
      }
    ]);
  }, []);

  const filteredPets = pets.filter(pet => {
    const term = searchQuery.toLowerCase();
    const matchSearch = pet.name.toLowerCase().includes(term) || pet.breed.toLowerCase().includes(term) || pet.location.city.toLowerCase().includes(term);
    const matchFilter = filterType === 'All' || pet.petType.toLowerCase() === filterType.toLowerCase();
    return matchSearch && matchFilter;
  });

  const staggers = {
    hidden: { opacity: 0, scale: 0.95, y: 20 },
    visible: { opacity: 1, scale: 1, y: 0 }
  };

  return (
    <div className="bg-gray-50 min-h-screen pb-20">
      <div className="bg-indigo-900 text-white py-16 mb-10 overflow-hidden relative">
        <div className="absolute inset-0 opacity-20 bg-[url('https://images.unsplash.com/photo-1548199973-03cce0bbc87b?auto=format&fit=crop&w=2000')] bg-cover bg-center"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <motion.h1 
             initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} 
             className="text-4xl md:text-5xl font-extrabold mb-4"
          >
            Find Your <span className="text-pink-400">Companion</span>
          </motion.h1>
          <motion.p 
             initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.2 }}
             className="text-xl text-indigo-200 max-w-2xl"
          >
            These rescued souls have been treated and fostered. They are now eagerly waiting for a loving forever home.
          </motion.p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div 
          initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
          className="bg-white p-4 rounded-2xl shadow-sm border border-gray-100 flex flex-col md:flex-row justify-between items-center mb-10 gap-4"
        >
          <div className="relative w-full md:w-96">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 w-5 h-5" />
            <input 
              type="text" 
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search by breed, city, or pet type..." 
              className="w-full pl-12 pr-4 py-3 bg-gray-50 border-none rounded-xl focus:ring-2 focus:ring-primary outline-none text-gray-700"
            />
          </div>
          <div className="flex gap-2 w-full md:w-auto">
            <select 
              value={filterType} 
              onChange={(e) => setFilterType(e.target.value)}
              className="w-full md:w-auto h-12 px-4 rounded-xl border border-gray-200 bg-gray-50 focus:ring-2 focus:ring-primary outline-none text-gray-700"
            >
              <option value="All">All Pets</option>
              <option value="Dog">Dogs</option>
              <option value="Cat">Cats</option>
            </select>
          </div>
        </motion.div>

        {filteredPets.length === 0 ? (
          <div className="text-center py-20 bg-white rounded-2xl">
            <p className="text-xl text-gray-500">No pets found matching your criteria.</p>
          </div>
        ) : (
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
            {filteredPets.map((pet, idx) => (
            <motion.div
              key={pet._id}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1, duration: 0.4 }}
              variants={staggers}
            >
              <Card className="group cursor-pointer overflow-hidden rounded-2xl border-none shadow-[0_4px_20px_rgba(0,0,0,0.05)] hover:shadow-[0_10px_30px_rgba(0,0,0,0.1)] transition-all hover:-translate-y-2 duration-300">
                <div className="aspect-[4/3] overflow-hidden relative">
                  <img 
                    src={pet.image} 
                    alt={pet.name} 
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                  {pet.vaccinated && (
                    <div className="absolute top-4 right-4 bg-green-500 text-white text-xs px-3 py-1.5 rounded-full font-bold shadow-lg backdrop-blur-sm">
                      ✓ Vaccinated
                    </div>
                  )}
                  <div className="absolute bottom-4 right-4 translate-y-10 group-hover:translate-y-0 opacity-0 group-hover:opacity-100 transition-all duration-300">
                    <button className="bg-white p-3 rounded-full text-pink-500 shadow-xl hover:bg-pink-50">
                      <Heart className="w-5 h-5 fill-current" />
                    </button>
                  </div>
                </div>
                <CardContent className="p-6">
                  <div className="flex justify-between items-start mb-3">
                    <h3 className="text-2xl font-bold text-gray-900 group-hover:text-primary transition-colors">{pet.name}</h3>
                    <span className="text-xs font-bold text-indigo-700 bg-indigo-50 px-3 py-1 rounded-full border border-indigo-100">{pet.petType}</span>
                  </div>
                  
                  <div className="space-y-3 mb-6 text-sm text-gray-600 font-medium">
                    <div className="flex items-center"><MapPin className="w-4 h-4 mr-3 text-gray-400" /> {pet.location.city}</div>
                    <div className="flex items-center"><Calendar className="w-4 h-4 mr-3 text-gray-400" /> {pet.age} • {pet.gender}</div>
                  </div>
                  
                  <Button className="w-full rounded-xl py-3 font-semibold bg-gray-900 text-white hover:bg-primary transition-colors shadow-none">
                    Meet {pet.name}
                  </Button>
                </CardContent>
              </Card>
            </motion.div>
          ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default Adoptions;
