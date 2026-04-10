import { ArrowRight, MapPin, Clock } from 'lucide-react';
import { Card, CardContent } from '../components/ui/Card';
import Button from '../components/ui/Button';
import { motion } from 'framer-motion';

const Rescues = () => {
  const stories = [
    {
      id: 1,
      title: "Sheru's Incredible Journey",
      location: "Bhilai, Sector 6",
      date: "March 15, 2026",
      image: "https://images.unsplash.com/photo-1543466835-00a7907e9de1?auto=format&fit=crop&q=80&w=800",
      description: "Sheru was found abandoned near the civic center in Bhilai with a severe leg injury. Thanks to a quick report by a local college student through JeevSeva, our volunteer ambulance reached him within 20 minutes. After two weeks of intensive care and surgery at Karuna Animal Rescue, Sheru is now walking again and ready for a loving home!",
      status: "Rescued & Recovering"
    },
    {
      id: 2,
      title: "Saving the Kittens of Telibandha",
      location: "Raipur, Telibandha Lake",
      date: "March 18, 2026",
      image: "https://images.unsplash.com/photo-1514888286974-6c03e2ca1dba?auto=format&fit=crop&q=80&w=800",
      description: "During a heavy downpour, three newborn kittens were stranded near the Telibandha marine drive. A passerby used the emergency report feature. A volunteer from Raipur Stray Support waded through the water, rescued the freezing kittens, and fostered them. They are now healthy, active, and fully vaccinated.",
      status: "Adopted"
    }
  ];

  return (
    <div className="bg-white min-h-screen">
      {/* Head */}
      <section className="bg-indigo-50 py-16 text-center border-b border-indigo-100">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="max-w-2xl mx-auto px-4">
          <h1 className="text-4xl md:text-5xl font-extrabold text-gray-900 mb-4 tracking-tight">Rescue <span className="text-primary">Stories</span></h1>
          <p className="text-xl text-gray-600">Real stories of hope, survival, and compassion right here.</p>
        </motion.div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid md:grid-cols-2 gap-10">
          {stories.map((story, idx) => (
            <motion.div
              key={story.id}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.2, duration: 0.5 }}
            >
              <Card className="overflow-hidden flex flex-col h-full rounded-3xl border-none shadow-[0_8px_30px_rgb(0,0,0,0.08)] hover:shadow-[0_20px_40px_rgb(0,0,0,0.12)] transition-shadow duration-500 group">
                <div className="h-72 overflow-hidden relative">
                  <img src={story.image} alt={story.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
                  <div className="absolute top-4 right-4 glass text-gray-900 px-4 py-1.5 rounded-full text-sm font-bold shadow-md tracking-wide">
                    {story.status}
                  </div>
                  <h3 className="absolute bottom-6 left-6 right-6 text-3xl font-bold text-white drop-shadow-lg leading-tight">{story.title}</h3>
                </div>
                <CardContent className="p-8 flex-grow flex flex-col bg-white">
                  <div className="flex items-center text-sm font-semibold text-gray-500 mb-6 space-x-6">
                    <span className="flex items-center"><MapPin className="w-4 h-4 mr-2 text-primary" /> {story.location}</span>
                    <span className="flex items-center"><Clock className="w-4 h-4 mr-2 text-primary" /> {story.date}</span>
                  </div>
                  <p className="text-gray-600 leading-relaxed mb-8 flex-grow text-lg">
                    {story.description}
                  </p>
                  <Button className="w-full rounded-xl py-4 bg-gray-900 text-white font-bold hover:bg-primary transition-colors flex justify-center items-center gap-2 group-hover:pr-6">
                    Read Full Story <ArrowRight className="w-5 h-5 group-hover:translate-x-2 transition-transform" />
                  </Button>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>

        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-20 relative overflow-hidden bg-gradient-to-br from-indigo-50 to-pink-50 rounded-3xl p-10 md:p-16 text-center border border-indigo-100 shadow-sm"
        >
          <div className="relative z-10">
            <h2 className="text-3xl font-extrabold text-gray-900 mb-4">Have a rescue story to share?</h2>
            <p className="text-gray-600 mb-8 max-w-2xl mx-auto text-lg">Did you rescue a stray or volunteer through JeevSeva? Share your experience to inspire others in your city to join our mission.</p>
            <Button className="px-10 py-4 text-lg font-bold rounded-xl bg-white text-primary shadow-lg border border-gray-100 hover:bg-primary hover:text-white transition-all">
              Submit Your Story
            </Button>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default Rescues;
