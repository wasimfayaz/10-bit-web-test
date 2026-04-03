import React from "react";
import { motion, AnimatePresence } from "motion/react";
import { X, Check, ArrowRight } from "lucide-react";

interface ProjectModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const SERVICES = [
  "Cinematic Shooting",
  "Post-Production & Editing",
  "3D Spatial Capture",
  "Brand Identity Design",
  "Digital Architecture",
  "Sound Design"
];

export default function ProjectModal({ isOpen, onClose }: ProjectModalProps) {
  const [step, setStep] = React.useState(1);
  const [formData, setFormData] = React.useState({
    name: "",
    company: "",
    email: "",
    phone: "",
    services: [] as string[],
    message: ""
  });
  const [status, setStatus] = React.useState<'idle' | 'submitting' | 'success' | 'error'>('idle');

  const toggleService = (service: string) => {
    setFormData(prev => ({
      ...prev,
      services: prev.services.includes(service)
        ? prev.services.filter(s => s !== service)
        : [...prev.services, service]
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus('submitting');

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });

      if (response.ok) {
        setStatus('success');
      } else {
        setStatus('error');
      }
    } catch (error) {
      console.error("Submission error:", error);
      setStatus('error');
    }
  };

  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 z-[100] flex items-start md:items-center justify-center p-4 bg-matte-black/90 backdrop-blur-xl overflow-y-auto"
      >
        <motion.div 
          initial={{ scale: 0.9, opacity: 0, y: 20 }}
          animate={{ scale: 1, opacity: 1, y: 0 }}
          exit={{ scale: 0.9, opacity: 0, y: 20 }}
          className="bg-white w-full max-w-2xl relative my-auto"
        >
          <button 
            onClick={onClose}
            className="absolute top-4 right-4 md:top-6 md:right-6 p-2 hover:bg-light-beige transition-colors z-10"
          >
            <X className="w-6 h-6 text-charcoal-brown" />
          </button>

          <div className="p-6 md:p-12">
            {status === 'success' ? (
              <div className="py-20 text-center">
                <div className="w-20 h-20 bg-maroon rounded-full flex items-center justify-center mx-auto mb-8">
                  <Check className="w-10 h-10 text-white" />
                </div>
                <h2 className="text-3xl font-black uppercase tracking-tight mb-4">Transmission Received</h2>
                <p className="text-warm-gray">Our architects will review your project parameters and contact you within 24 hours.</p>
                <button 
                  onClick={onClose}
                  className="mt-12 bg-maroon text-white px-12 py-4 text-[10px] font-bold uppercase tracking-[0.3em] hover:bg-matte-black transition-all"
                >
                  Close
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-8">
                <div className="mb-12">
                  <span className="text-maroon text-[10px] font-bold uppercase tracking-[0.4em] mb-4 block">Project Initiation</span>
                  <h2 className="text-4xl font-black uppercase tracking-tight">Start Your Project</h2>
                </div>

                <div className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <label className="text-[10px] font-bold uppercase tracking-widest text-warm-gray">Full Name</label>
                      <input 
                        required
                        type="text"
                        value={formData.name}
                        onChange={e => setFormData({...formData, name: e.target.value})}
                        className="w-full border-b-2 border-light-beige p-3 focus:border-maroon outline-none transition-colors font-medium"
                        placeholder="John Doe"
                      />
                    </div>
                    <div className="space-y-2">
                      <label className="text-[10px] font-bold uppercase tracking-widest text-warm-gray">Company</label>
                      <input 
                        required
                        type="text"
                        value={formData.company}
                        onChange={e => setFormData({...formData, company: e.target.value})}
                        className="w-full border-b-2 border-light-beige p-3 focus:border-maroon outline-none transition-colors font-medium"
                        placeholder="Acme Corp"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <label className="text-[10px] font-bold uppercase tracking-widest text-warm-gray">Email Address</label>
                      <input 
                        required
                        type="email"
                        value={formData.email}
                        onChange={e => setFormData({...formData, email: e.target.value})}
                        className="w-full border-b-2 border-light-beige p-3 focus:border-maroon outline-none transition-colors font-medium"
                        placeholder="john@example.com"
                      />
                    </div>
                    <div className="space-y-2">
                      <label className="text-[10px] font-bold uppercase tracking-widest text-warm-gray">Contact Number</label>
                      <input 
                        required
                        type="tel"
                        value={formData.phone}
                        onChange={e => setFormData({...formData, phone: e.target.value})}
                        className="w-full border-b-2 border-light-beige p-3 focus:border-maroon outline-none transition-colors font-medium"
                        placeholder="+1 (555) 000-0000"
                      />
                    </div>
                  </div>

                  <div className="space-y-4">
                    <label className="text-[10px] font-bold uppercase tracking-widest text-warm-gray block">Select Services</label>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      {SERVICES.map(service => (
                        <button
                          key={service}
                          type="button"
                          onClick={() => toggleService(service)}
                          className={`p-4 text-left text-[11px] font-bold uppercase tracking-wider border transition-all ${
                            formData.services.includes(service)
                              ? 'bg-maroon border-maroon text-white'
                              : 'border-light-beige hover:border-maroon text-charcoal-brown'
                          }`}
                        >
                          {service}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="space-y-2">
                    <label className="text-[10px] font-bold uppercase tracking-widest text-warm-gray">Project Brief (Optional)</label>
                    <textarea 
                      value={formData.message}
                      onChange={e => setFormData({...formData, message: e.target.value})}
                      className="w-full border-b-2 border-light-beige p-3 focus:border-maroon outline-none transition-colors font-medium min-h-[100px] resize-none"
                      placeholder="Tell us about your vision..."
                    />
                  </div>
                </div>

                <div className="pt-8">
                  <button 
                    disabled={status === 'submitting'}
                    type="submit"
                    className="w-full bg-maroon text-white py-6 text-xs font-bold uppercase tracking-[0.3em] hover:bg-matte-black transition-all disabled:opacity-50 flex items-center justify-center gap-4"
                  >
                    {status === 'submitting' ? 'Transmitting...' : 'Initiate Project'}
                    <ArrowRight className="w-4 h-4" />
                  </button>
                  {status === 'error' && (
                    <p className="text-maroon text-[10px] font-bold uppercase tracking-widest mt-4 text-center">
                      Transmission failed. Please try again or contact us directly.
                    </p>
                  )}
                </div>
              </form>
            )}
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}
