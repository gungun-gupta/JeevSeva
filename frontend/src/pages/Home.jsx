import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { PawPrint, MapPin, Heart, ShieldPlus, ArrowRight, Star, ChevronLeft, ChevronRight } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const testimonials = [
  {
    name: "Aarti S.",
    role: "Regular Volunteer",
    quote: "JeevSeva has fundamentally changed how we handle rescues locally. The real-time mapping ensures no call goes unanswered. It's a lifesaver.",
    image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=150&h=150"
  },
  {
    name: "Rajesh M.",
    role: "Adoptive Parent",
    quote: "We found our beloved Max through the Adoptions hub. The process was transparent, and the NGO support was incredible.",
    image: "https://images.unsplash.com/photo-1599566150163-29194dcaad36?auto=format&fit=crop&w=150&h=150"
  },
  {
    name: "Dr. Vinay K.",
    role: "Partner Veterinarian",
    quote: "The triage tools and directory make it so easy for citizens to bring injured strays exactly where they need to go.",
    image: "https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?auto=format&fit=crop&w=150&h=150"
  }
];

const Home = () => {
  const [currentTestimonial, setCurrentTestimonial] = useState(0);

  // Auto-slide testimonials
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTestimonial((prev) => (prev + 1) % testimonials.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  const staggers = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0 }
  };

  return (
    <div className="flex flex-col min-h-screen bg-gray-50 overflow-hidden">
      {/* Hero Section */}
      <section className="relative h-[90vh] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1583337130417-3346a1be7dee?auto=format&fit=crop&w=2000&q=80" 
            alt="Hero Dog Assured" 
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-gray-900/80 to-indigo-900/50"></div>
        </div>
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full">
          <div className="max-w-3xl">
            <motion.div
              initial={{ opacity: 0, y: 50 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
            >
              <div className="inline-block px-4 py-1 rounded-full bg-white/20 text-indigo-100 backdrop-blur-md mb-6 font-semibold uppercase tracking-wider text-sm border border-white/30">
                Join 1,200+ Active Pet Savers
              </div>
              <h1 className="text-5xl md:text-7xl font-extrabold text-white tracking-tight mb-6 leading-tight">
                Be the Hero <br/> They <span className="text-transparent bg-clip-text bg-gradient-to-r from-accent to-yellow-300">Deserve.</span>
              </h1>
              <p className="text-xl text-gray-200 mb-10 leading-relaxed max-w-2xl">
                JeevSeva connects compassionate citizens, volunteers, and rescue centers to report, rescue, and adopt stray animals across your city.
              </p>
              
              <div className="flex flex-col sm:flex-row gap-4">
                <Link to="/report" className="px-8 py-4 bg-primary text-white font-bold rounded-lg shadow-lg hover:shadow-primary/50 hover:-translate-y-1 transition-all flex items-center justify-center gap-2 group">
                  <ShieldPlus className="w-6 h-6 group-hover:scale-110 transition-transform" />
                  Report Emergency
                </Link>
                <Link to="/adoptions" className="px-8 py-4 bg-white/95 text-indigo-900 border border-white font-bold rounded-lg shadow-xl hover:bg-white hover:-translate-y-1 transition-all flex items-center justify-center gap-2 group">
                  <Heart className="w-6 h-6 text-pink-500 group-hover:scale-110 transition-transform" />
                  Find a Companion
                </Link>
              </div>
            </motion.div>
          </div>
        </div>

        {/* Floating badge */}
        <motion.div 
          initial={{ opacity: 0, x: 50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 1, delay: 0.5 }}
          className="hidden lg:flex absolute right-10 bottom-20 glass-dark text-white p-4 rounded-xl items-center gap-4 border border-white/20 shadow-2xl"
        >
          <div className="relative flex h-4 w-4">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-4 w-4 bg-green-500"></span>
          </div>
          <div>
            <p className="font-bold">Live Network</p>
            <p className="text-sm text-gray-300">4 Active Rescues nearby</p>
          </div>
        </motion.div>
      </section>

      {/* Impact Stats */}
      <section className="py-16 bg-white relative -mt-8 rounded-t-3xl z-20 shadow-[0_-10px_40px_rgba(0,0,0,0.1)]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center divide-x divide-gray-100">
            <motion.div whileHover={{ scale: 1.05 }} className="px-4 transition-transform cursor-default">
              <p className="text-5xl font-extrabold text-primary mb-2 drop-shadow-sm">1.2K+</p>
              <p className="text-gray-500 font-medium">Pets Rescued</p>
            </motion.div>
            <motion.div whileHover={{ scale: 1.05 }} className="px-4 transition-transform cursor-default">
              <p className="text-5xl font-extrabold text-secondary mb-2 drop-shadow-sm">850</p>
              <p className="text-gray-500 font-medium">Happy Adoptions</p>
            </motion.div>
            <motion.div whileHover={{ scale: 1.05 }} className="px-4 transition-transform cursor-default">
              <p className="text-5xl font-extrabold text-accent mb-2 drop-shadow-sm">45+</p>
              <p className="text-gray-500 font-medium">Partner Centers</p>
            </motion.div>
            <motion.div whileHover={{ scale: 1.05 }} className="px-4 transition-transform cursor-default">
              <p className="text-5xl font-extrabold text-green-500 mb-2 drop-shadow-sm">300+</p>
              <p className="text-gray-500 font-medium">Active Volunteers</p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Rescue of the Week Spotlight (NEW WIDGET) */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div 
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={staggers}
            className="flex flex-col lg:flex-row bg-white rounded-3xl overflow-hidden shadow-xl border border-gray-100"
          >
            <div className="lg:w-1/2 relative h-96 lg:h-auto overflow-hidden">
              <motion.img 
                whileHover={{ scale: 1.05 }}
                transition={{ duration: 0.5 }}
                src="https://images.unsplash.com/photo-1544568100-847a948585b9?auto=format&fit=crop&w=1000&q=80" 
                alt="Happy rescued dog" 
                className="w-full h-full object-cover"
              />
              <div className="absolute top-4 left-4 glass px-4 py-2 rounded-full font-bold text-primary text-sm tracking-wide">
                ⭐ Rescue of the Week
              </div>
            </div>
            <div className="lg:w-1/2 p-10 lg:p-16 flex flex-col justify-center">
              <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-6">Meet Rocky: From the Highway to a Happy Home.</h2>
              <p className="text-gray-600 mb-6 text-lg leading-relaxed">
                Found injured on the side of NH-53, Rocky's chances were slim. Thanks to a citizen report on JeevSeva, our volunteer team reached him in under 15 minutes. Today, he's fully recovered and loving life in his new forever home.
              </p>
              <Link to="/rescues" className="text-primary font-bold hover:text-indigo-800 flex items-center gap-2 group">
                Read More Stories
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* How it Works / Workflow */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-3xl md:text-5xl font-bold text-gray-900 mb-6">How JeevSeva Works</h2>
            <p className="text-xl text-gray-600">A seamless, tech-driven platform to completely change how rescues operate.</p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-10 relative">
            {/* Connecting line for desktop */}
            <div className="hidden md:block absolute top-[4rem] left-[15%] right-[15%] h-0.5 bg-gradient-to-r from-indigo-200 via-pink-200 to-amber-200 z-0"></div>

            <motion.div 
              initial="hidden" whileInView="visible" viewport={{ once: true }} transition={{ delay: 0.1 }} variants={staggers}
              className="bg-white p-8 rounded-2xl shadow-[0_4px_20px_rgba(0,0,0,0.05)] hover:shadow-xl transition-shadow text-center relative z-10 border border-gray-50 hover:-translate-y-2 duration-300"
            >
              <div className="w-20 h-20 bg-indigo-50 text-primary rounded-full flex items-center justify-center mx-auto mb-6 shadow-inner cursor-pointer hover:bg-primary hover:text-white transition-colors duration-300">
                <MapPin className="w-10 h-10" />
              </div>
              <h3 className="text-xl font-bold mb-3 text-gray-800">1. Pin the Location</h3>
              <p className="text-gray-600">See an injured animal? Quickly drop a pin on our map and upload a photo to our emergency board.</p>
            </motion.div>
            
            <motion.div 
              initial="hidden" whileInView="visible" viewport={{ once: true }} transition={{ delay: 0.3 }} variants={staggers}
              className="bg-white p-8 rounded-2xl shadow-[0_4px_20px_rgba(0,0,0,0.05)] hover:shadow-xl transition-shadow text-center relative z-10 border border-gray-50 hover:-translate-y-2 duration-300"
            >
              <div className="w-20 h-20 bg-pink-50 text-secondary rounded-full flex items-center justify-center mx-auto mb-6 shadow-inner cursor-pointer hover:bg-secondary hover:text-white transition-colors duration-300">
                <ShieldPlus className="w-10 h-10" />
              </div>
              <h3 className="text-xl font-bold mb-3 text-gray-800">2. Real-Time Dispatch</h3>
              <p className="text-gray-600">Verified volunteers nearby get push/socket notifications instantly and race to provide first aid.</p>
            </motion.div>

            <motion.div 
              initial="hidden" whileInView="visible" viewport={{ once: true }} transition={{ delay: 0.5 }} variants={staggers}
              className="bg-white p-8 rounded-2xl shadow-[0_4px_20px_rgba(0,0,0,0.05)] hover:shadow-xl transition-shadow text-center relative z-10 border border-gray-50 hover:-translate-y-2 duration-300"
            >
              <div className="w-20 h-20 bg-amber-50 text-accent rounded-full flex items-center justify-center mx-auto mb-6 shadow-inner cursor-pointer hover:bg-accent hover:text-white transition-colors duration-300">
                <PawPrint className="w-10 h-10" />
              </div>
              <h3 className="text-xl font-bold mb-3 text-gray-800">3. Foster & Love</h3>
              <p className="text-gray-600">Partner centers heal them, and our adoption hub finds them the forever homes they truly deserve.</p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Testimonials Carousel (NEW WIDGET) */}
      <section className="py-24 bg-gray-900 text-white overflow-hidden">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-16">Voices of JeevSeva</h2>
          
          <div className="relative min-h-[250px]">
            <AnimatePresence mode="wait">
              <motion.div
                key={currentTestimonial}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 1.1 }}
                transition={{ duration: 0.4 }}
                className="absolute inset-0 flex flex-col items-center justify-center"
              >
                <img 
                  src={testimonials[currentTestimonial].image} 
                  alt={testimonials[currentTestimonial].name} 
                  className="w-20 h-20 rounded-full border-4 border-indigo-500 mb-6 object-cover shadow-lg"
                />
                <div className="flex gap-1 mb-4 text-accent">
                  {[1,2,3,4,5].map(i => <Star key={i} className="w-4 h-4 fill-current" />)}
                </div>
                <p className="text-xl md:text-2xl font-light italic mb-6 leading-relaxed">
                  "{testimonials[currentTestimonial].quote}"
                </p>
                <h4 className="font-bold text-lg">{testimonials[currentTestimonial].name}</h4>
                <p className="text-indigo-400">{testimonials[currentTestimonial].role}</p>
              </motion.div>
            </AnimatePresence>
            
            {/* Carousel Controls */}
            <div className="absolute top-1/2 -translate-y-1/2 left-0 right-0 flex justify-between px-2 sm:-mx-8">
              <button 
                onClick={() => setCurrentTestimonial(p => (p === 0 ? testimonials.length - 1 : p - 1))}
                className="p-3 rounded-full bg-white/10 text-white hover:bg-white/20 transition group backdrop-blur-sm"
              >
                <ChevronLeft className="w-6 h-6 group-hover:-translate-x-1 transition-transform" />
              </button>
              <button 
                onClick={() => setCurrentTestimonial(p => (p + 1) % testimonials.length)}
                className="p-3 rounded-full bg-white/10 text-white hover:bg-white/20 transition group backdrop-blur-sm"
              >
                <ChevronRight className="w-6 h-6 group-hover:translate-x-1 transition-transform" />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 relative overflow-hidden bg-gradient-to-br from-primary via-indigo-600 to-secondary">
        <div className="absolute inset-0 opacity-10 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-white via-transparent to-transparent"></div>
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={staggers}>
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-6 tracking-tight">Ready to make a difference?</h2>
            <p className="text-indigo-100 text-xl mb-12 max-w-2xl mx-auto leading-relaxed">
              Every second counts for an animal in need. By joining our platform, you become a direct lifeline.
            </p>
            <div className="flex flex-col sm:flex-row justify-center gap-6">
              <Link to="/register?role=volunteer" className="px-10 py-5 bg-white text-primary font-extrabold rounded-xl shadow-2xl hover:shadow-white/20 hover:bg-gray-50 flex items-center justify-center gap-2 transform transition hover:-translate-y-1 text-lg">
                Become a Volunteer <ArrowRight className="w-6 h-6" />
              </Link>
              <Link to="/directory" className="px-10 py-5 border-2 border-white/30 text-white font-bold rounded-xl hover:bg-white/10 transition-colors backdrop-blur-sm text-lg">
                View Rescue Centers
              </Link>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default Home;
