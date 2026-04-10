import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { ShieldPlus, Camera, MapPin, Send } from 'lucide-react';
import { Input } from '../components/ui/Input';
import Button from '../components/ui/Button';
import { motion } from 'framer-motion';

const reportSchema = z.object({
  petType: z.string().min(1, 'Pet type is required'),
  condition: z.string().min(1, 'Condition is required'),
  city: z.string().min(2, 'City is required'),
  address: z.string().min(5, 'Specific address/landmark is required'),
  description: z.string().min(10, 'Please provide more details'),
  urgencyLevel: z.string()
});

const ReportEmergency = () => {
  const [isLoading, setIsLoading] = useState(false);
  
  const { register, handleSubmit, formState: { errors } } = useForm({
    resolver: zodResolver(reportSchema),
    defaultValues: {
      petType: 'Dog',
      condition: 'injured',
      urgencyLevel: 'Medium'
    }
  });

  const onSubmit = async (data) => {
    setIsLoading(true);
    // Mimic API delay
    setTimeout(() => {
      setIsLoading(false);
      alert('Rescue report submitted successfully! Volunteers have been notified.');
    }, 1500);
  };

  return (
    <div className="min-h-screen bg-gray-50 py-12 px-4 sm:px-6 lg:px-8">
      <motion.div 
        initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}
        className="max-w-4xl mx-auto"
      >
        <div className="bg-gradient-to-r from-red-500 to-red-600 rounded-3xl p-8 md:p-12 mb-8 flex flex-col md:flex-row items-center md:items-start gap-6 shadow-xl text-white">
          <div className="p-4 bg-white/20 rounded-full shrink-0 backdrop-blur-sm border border-white/30">
            <ShieldPlus className="w-12 h-12 text-white" />
          </div>
          <div className="text-center md:text-left">
            <h1 className="text-3xl md:text-4xl font-extrabold mb-3 tracking-tight">Report a Pet Emergency</h1>
            <p className="text-red-100 text-lg max-w-xl">Please provide accurate details. Once submitted, nearby volunteers and ambulances will be instantly notified via our Live Network.</p>
          </div>
        </div>

        <motion.div 
          initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2, duration: 0.5 }}
          className="bg-white rounded-3xl shadow-[0_4px_30px_rgba(0,0,0,0.05)] border border-gray-100 p-8 md:p-12 relative overflow-hidden"
        >
          {/* subtle background pattern */}
          <div className="absolute top-0 right-0 -mr-20 -mt-20 w-64 h-64 rounded-full bg-red-50 opacity-50 blur-3xl pointer-events-none"></div>

          <form onSubmit={handleSubmit(onSubmit)} className="space-y-8 relative z-10">
            <div className="grid md:grid-cols-2 gap-8">
              <div className="w-full flex flex-col gap-2">
                <label className="text-sm font-bold text-gray-700 uppercase tracking-wide">Pet Type <span className="text-red-500">*</span></label>
                <select {...register('petType')} className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-red-500 focus:border-transparent outline-none transition-all font-medium text-gray-800">
                  <option value="Dog">Dog</option>
                  <option value="Cat">Cat</option>
                  <option value="Cow">Cow</option>
                  <option value="Bird">Bird</option>
                  <option value="Other">Other</option>
                </select>
              </div>
              
              <div className="w-full flex flex-col gap-2">
                <label className="text-sm font-bold text-gray-700 uppercase tracking-wide">Condition <span className="text-red-500">*</span></label>
                <select {...register('condition')} className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-red-500 focus:border-transparent outline-none transition-all font-medium text-gray-800">
                  <option value="injured">Injured / Bleeding</option>
                  <option value="sick">Sick / Weak</option>
                  <option value="lost">Lost / Found</option>
                  <option value="abandoned">Abandoned</option>
                </select>
              </div>
            </div>

            <div className="grid md:grid-cols-2 gap-8">
              <div className="w-full flex flex-col gap-2">
                <label className="text-sm font-bold text-gray-700 uppercase tracking-wide">Urgency Level <span className="text-red-500">*</span></label>
                <select {...register('urgencyLevel')} className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-red-500 focus:border-transparent outline-none transition-all font-medium text-gray-800">
                  <option value="Critical">🔴 Critical (Life Threatening)</option>
                  <option value="High">🟠 High</option>
                  <option value="Medium">🟡 Medium</option>
                  <option value="Low">🟢 Low</option>
                </select>
              </div>

              <div className="w-full flex flex-col gap-2">
                 <label className="text-sm font-bold text-gray-700 uppercase tracking-wide">Upload Photo</label>
                 <div className="border-2 border-dashed border-gray-300 rounded-xl p-3 text-center cursor-pointer hover:bg-red-50 hover:border-red-300 transition-colors flex flex-col items-center justify-center h-[52px]">
                   <div className="flex items-center text-sm font-medium text-gray-600"><Camera className="w-5 h-5 mr-2 text-gray-400"/> Click to upload image</div>
                 </div>
              </div>
            </div>

            <div className="pt-6 mt-6 border-t border-gray-100">
              <h3 className="font-bold text-gray-900 mb-6 flex items-center text-lg"><MapPin className="w-6 h-6 mr-2 text-red-500"/> Location Details</h3>
              <div className="grid md:grid-cols-2 gap-8 mb-6">
                <Input label="City *" placeholder="e.g. Raipur" {...register('city')} error={errors.city} className="bg-gray-50 rounded-xl" />
                <Input label="Specific Address / Landmark *" placeholder="Street, nearby landmark..." {...register('address')} error={errors.address} className="bg-gray-50 rounded-xl" />
              </div>
              <div className="w-full flex flex-col gap-2">
                 <label className="text-sm font-bold text-gray-700 uppercase tracking-wide">Detailed Description <span className="text-red-500">*</span></label>
                 <textarea rows={4} {...register('description')} className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-red-500 focus:border-transparent outline-none transition-all font-medium text-gray-800 resize-none" placeholder="Describe the pet's condition and exact location in detail..."></textarea>
                 {errors.description && <p className="text-xs font-bold text-red-500">{errors.description.message}</p>}
              </div>
            </div>

            <div className="pt-8">
              <Button type="submit" className="w-full py-5 text-xl font-extrabold flex gap-3 justify-center rounded-2xl bg-gradient-to-r from-red-600 to-red-500 hover:from-red-700 hover:to-red-600 shadow-xl hover:shadow-red-500/30 transition-all hover:-translate-y-1" isLoading={isLoading}>
                {isLoading ? 'Broadcasting...' : <><Send className="w-6 h-6" /> Alert Network Immediately</>}
              </Button>
              <p className="text-sm font-medium text-center text-gray-500 mt-4">By submitting, you agree to share your contact details securely with nearby verified rescuers.</p>
            </div>
          </form>
        </motion.div>
      </motion.div>
    </div>
  );
};

export default ReportEmergency;
