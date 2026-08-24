import React, { useState, useEffect, useRef } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { X, Calendar, Clock, Users, User, Phone, Mail, MessageCircle, CheckCircle2 } from 'lucide-react';
import { TEMPLE_NAME_ML, WHATSAPP_NUMBER, DARSHAN_TIMINGS } from '../config/templeConfig';

const initialFormState = {
  date: '',
  time: '',
  devotees: 1,
  name: '',
  phone: '',
  email: '',
  requirements: ''
};

const DarshanBooking = ({ isOpen, onClose }) => {
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState(initialFormState);
  const [errors, setErrors] = useState({});
  const [bookingRef, setBookingRef] = useState('');
  const modalRef = useRef(null);

  // Reset state when opened
  useEffect(() => {
    if (isOpen) {
      setStep(1);
      setFormData(initialFormState);
      setErrors({});
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'auto';
    }
    return () => {
      document.body.style.overflow = 'auto';
    };
  }, [isOpen]);

  // Handle ESC key
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape' && isOpen) {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  // Handle focus trap
  useEffect(() => {
    if (isOpen && modalRef.current) {
      const focusableElements = modalRef.current.querySelectorAll(
        'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])'
      );
      const firstElement = focusableElements[0];
      const lastElement = focusableElements[focusableElements.length - 1];

      const handleTab = (e) => {
        if (e.key === 'Tab') {
          if (e.shiftKey) {
            if (document.activeElement === firstElement) {
              lastElement.focus();
              e.preventDefault();
            }
          } else {
            if (document.activeElement === lastElement) {
              firstElement.focus();
              e.preventDefault();
            }
          }
        }
      };

      if (firstElement) {
        firstElement.focus();
      }
      
      modalRef.current.addEventListener('keydown', handleTab);
      return () => {
        if (modalRef.current) {
          modalRef.current.removeEventListener('keydown', handleTab);
        }
      };
    }
  }, [isOpen]);

  const validate = () => {
    const newErrors = {};
    const today = new Date().toISOString().split('T')[0];

    if (!formData.date) {
      newErrors.date = 'Date is required';
    } else if (formData.date < today) {
      newErrors.date = 'Date must be today or in the future';
    }

    if (!formData.time) {
      newErrors.time = 'Preferred time is required';
    }

    if (!formData.devotees || formData.devotees < 1 || formData.devotees > 20) {
      newErrors.devotees = 'Number of devotees must be between 1 and 20';
    }

    if (!formData.name || formData.name.trim().length < 2) {
      newErrors.name = 'Full name is required (min 2 characters)';
    }

    const phoneRegex = /^[6-9]\d{9}$/;
    if (!formData.phone || !phoneRegex.test(formData.phone)) {
      newErrors.phone = 'Valid 10-digit Indian phone number is required';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }));
    }
  };

  const generateBookingRef = () => {
    const dateStr = formData.date.replace(/-/g, '');
    const randomStr = Math.floor(1000 + Math.random() * 9000);
    return `DB-${dateStr}-${randomStr}`;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (validate()) {
      const ref = generateBookingRef();
      setBookingRef(ref);

      const booking = {
        ...formData,
        reference: ref,
        bookingDate: new Date().toISOString()
      };

      const existingBookings = JSON.parse(localStorage.getItem('templeDarshanBookings') || '[]');
      localStorage.setItem('templeDarshanBookings', JSON.stringify([...existingBookings, booking]));

      setStep(2);
    }
  };

  const handleWhatsAppShare = () => {
    const text = `*Darshan Booking Request*\n\nReference: ${bookingRef}\nName: ${formData.name}\nDate: ${formData.date}\nTime: ${formData.time}\nDevotees: ${formData.devotees}\nPhone: ${formData.phone}${formData.requirements ? `\nNotes: ${formData.requirements}` : ''}`;
    window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`, '_blank');
  };

  // Prevent closing when clicking inside the modal
  const handleModalClick = (e) => {
    e.stopPropagation();
  };

  // Ensure date picker doesn't allow past dates
  const todayDateStr = new Date().toISOString().split('T')[0];

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0"
            style={{ backgroundColor: 'rgba(48, 33, 28, 0.7)' }}
            onClick={onClose}
          />
          <motion.div
            ref={modalRef}
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            transition={{ type: 'spring', damping: 25, stiffness: 300 }}
            className="relative w-full max-w-2xl bg-[#FAF7F0] rounded-lg shadow-2xl border-2 border-[#D8A43A] max-h-[90vh] flex flex-col"
            onClick={handleModalClick}
            role="dialog"
            aria-modal="true"
            aria-labelledby="modal-title"
          >
            {/* Header */}
            <div className="flex-shrink-0 flex items-center justify-between p-4 sm:p-6 border-b border-[#D8A43A]/30">
              <div className="flex flex-col items-center flex-1">
                <span className="text-3xl text-[#D8A43A] mb-1">ॐ</span>
                <h2 id="modal-title" className="text-xl sm:text-2xl font-bold text-[#6B1F1F] text-center font-malayalam font-serif">
                  {step === 1 ? 'ദർശന ബുക്കിംഗ് / Darshan Booking' : 'ദർശന ബുക്കിംഗ് സ്ഥിരീകരണം'}
                </h2>
                {step === 2 && (
                  <h3 className="text-sm font-semibold text-[#4A332B] uppercase tracking-wider mt-1">
                    Booking Confirmation
                  </h3>
                )}
              </div>
              <button
                onClick={onClose}
                className="absolute top-4 right-4 sm:top-6 sm:right-6 p-2 text-[#4A332B] hover:text-[#6B1F1F] hover:bg-[#D8C3A5]/30 rounded-full transition-colors focus:outline-none focus:ring-2 focus:ring-[#D8A43A]"
                aria-label="Close modal"
              >
                <X size={24} />
              </button>
            </div>

            {/* Body */}
            <div className="flex-1 overflow-y-auto p-4 sm:p-6 custom-scrollbar">
              {step === 1 ? (
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    
                    {/* Date */}
                    <div>
                      <label className="block text-sm font-semibold text-[#4A332B] mb-2 flex items-center gap-2">
                        <Calendar size={18} className="text-[#6B1F1F]" /> Date *
                      </label>
                      <input
                        type="date"
                        name="date"
                        value={formData.date}
                        min={todayDateStr}
                        onChange={handleInputChange}
                        className={`w-full p-3 border ${errors.date ? 'border-red-500' : 'border-[#D8A43A]/50'} rounded bg-white text-[#4A332B] focus:outline-none focus:ring-2 focus:ring-[#6B1F1F]`}
                      />
                      {errors.date && <p className="text-red-500 text-xs mt-1">{errors.date}</p>}
                    </div>

                    {/* Preferred Time */}
                    <div>
                      <label className="block text-sm font-semibold text-[#4A332B] mb-2 flex items-center gap-2">
                        <Clock size={18} className="text-[#6B1F1F]" /> Preferred Time *
                      </label>
                      <div className="grid grid-cols-2 gap-3">
                        <label className={`flex items-center justify-center p-3 border rounded cursor-pointer transition-colors ${formData.time === 'Morning' ? 'bg-[#6B1F1F] text-[#FAF7F0] border-[#6B1F1F]' : 'bg-white text-[#4A332B] border-[#D8A43A]/50 hover:bg-[#D8C3A5]/20'}`}>
                          <input
                            type="radio"
                            name="time"
                            value="Morning"
                            checked={formData.time === 'Morning'}
                            onChange={handleInputChange}
                            className="sr-only"
                          />
                          <span className="text-sm font-medium">Morning (5:00 AM - 12:30 PM)</span>
                        </label>
                        <label className={`flex items-center justify-center p-3 border rounded cursor-pointer transition-colors ${formData.time === 'Evening' ? 'bg-[#6B1F1F] text-[#FAF7F0] border-[#6B1F1F]' : 'bg-white text-[#4A332B] border-[#D8A43A]/50 hover:bg-[#D8C3A5]/20'}`}>
                          <input
                            type="radio"
                            name="time"
                            value="Evening"
                            checked={formData.time === 'Evening'}
                            onChange={handleInputChange}
                            className="sr-only"
                          />
                          <span className="text-sm font-medium">Evening (4:30 PM - 8:30 PM)</span>
                        </label>
                      </div>
                      {errors.time && <p className="text-red-500 text-xs mt-1">{errors.time}</p>}
                    </div>

                    {/* Devotees */}
                    <div>
                      <label className="block text-sm font-semibold text-[#4A332B] mb-2 flex items-center gap-2">
                        <Users size={18} className="text-[#6B1F1F]" /> Number of Devotees *
                      </label>
                      <input
                        type="number"
                        name="devotees"
                        min="1"
                        max="20"
                        value={formData.devotees}
                        onChange={handleInputChange}
                        className={`w-full p-3 border ${errors.devotees ? 'border-red-500' : 'border-[#D8A43A]/50'} rounded bg-white text-[#4A332B] focus:outline-none focus:ring-2 focus:ring-[#6B1F1F]`}
                      />
                      {errors.devotees && <p className="text-red-500 text-xs mt-1">{errors.devotees}</p>}
                    </div>

                    {/* Name */}
                    <div>
                      <label className="block text-sm font-semibold text-[#4A332B] mb-2 flex items-center gap-2">
                        <User size={18} className="text-[#6B1F1F]" /> Full Name *
                      </label>
                      <input
                        type="text"
                        name="name"
                        value={formData.name}
                        onChange={handleInputChange}
                        className={`w-full p-3 border ${errors.name ? 'border-red-500' : 'border-[#D8A43A]/50'} rounded bg-white text-[#4A332B] focus:outline-none focus:ring-2 focus:ring-[#6B1F1F]`}
                      />
                      {errors.name && <p className="text-red-500 text-xs mt-1">{errors.name}</p>}
                    </div>

                    {/* Phone */}
                    <div>
                      <label className="block text-sm font-semibold text-[#4A332B] mb-2 flex items-center gap-2">
                        <Phone size={18} className="text-[#6B1F1F]" /> Phone Number *
                      </label>
                      <input
                        type="tel"
                        name="phone"
                        value={formData.phone}
                        onChange={handleInputChange}
                        placeholder="10-digit mobile number"
                        className={`w-full p-3 border ${errors.phone ? 'border-red-500' : 'border-[#D8A43A]/50'} rounded bg-white text-[#4A332B] focus:outline-none focus:ring-2 focus:ring-[#6B1F1F]`}
                      />
                      {errors.phone && <p className="text-red-500 text-xs mt-1">{errors.phone}</p>}
                    </div>

                    {/* Email */}
                    <div>
                      <label className="block text-sm font-semibold text-[#4A332B] mb-2 flex items-center gap-2">
                        <Mail size={18} className="text-[#6B1F1F]" /> Email (Optional)
                      </label>
                      <input
                        type="email"
                        name="email"
                        value={formData.email}
                        onChange={handleInputChange}
                        className="w-full p-3 border border-[#D8A43A]/50 rounded bg-white text-[#4A332B] focus:outline-none focus:ring-2 focus:ring-[#6B1F1F]"
                      />
                    </div>
                  </div>

                  {/* Special Requirements */}
                  <div>
                    <label className="block text-sm font-semibold text-[#4A332B] mb-2">Special Requirements / Notes (Optional)</label>
                    <textarea
                      name="requirements"
                      value={formData.requirements}
                      onChange={handleInputChange}
                      rows="3"
                      className="w-full p-3 border border-[#D8A43A]/50 rounded bg-white text-[#4A332B] focus:outline-none focus:ring-2 focus:ring-[#6B1F1F] resize-none"
                    ></textarea>
                  </div>
                </form>
              ) : (
                <div className="flex flex-col items-center py-6">
                  <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mb-6">
                    <CheckCircle2 size={40} className="text-green-600" />
                  </div>
                  <h4 className="text-xl font-bold text-[#4A332B] mb-2">Booking Submitted Successfully</h4>
                  <p className="text-[#6B1F1F] font-semibold text-lg mb-6 tracking-wide">Ref: {bookingRef}</p>
                  
                  <div className="w-full max-w-md bg-white border border-[#D8A43A]/30 rounded-lg p-6 shadow-sm mb-6">
                    <div className="space-y-4">
                      <div className="flex justify-between border-b border-[#D8C3A5]/30 pb-2">
                        <span className="text-[#4A332B]/70 font-medium text-sm">Name</span>
                        <span className="text-[#4A332B] font-semibold">{formData.name}</span>
                      </div>
                      <div className="flex justify-between border-b border-[#D8C3A5]/30 pb-2">
                        <span className="text-[#4A332B]/70 font-medium text-sm">Date</span>
                        <span className="text-[#4A332B] font-semibold">{formData.date}</span>
                      </div>
                      <div className="flex justify-between border-b border-[#D8C3A5]/30 pb-2">
                        <span className="text-[#4A332B]/70 font-medium text-sm">Time Slot</span>
                        <span className="text-[#4A332B] font-semibold">{formData.time}</span>
                      </div>
                      <div className="flex justify-between border-b border-[#D8C3A5]/30 pb-2">
                        <span className="text-[#4A332B]/70 font-medium text-sm">Devotees</span>
                        <span className="text-[#4A332B] font-semibold">{formData.devotees}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-[#4A332B]/70 font-medium text-sm">Phone</span>
                        <span className="text-[#4A332B] font-semibold">{formData.phone}</span>
                      </div>
                    </div>
                  </div>

                  <div className="bg-[#D8C3A5]/20 p-4 rounded-lg w-full max-w-md border border-[#D8A43A]/40 mb-6">
                    <p className="text-sm text-[#4A332B] text-center font-medium">
                      This is a booking request. Please arrive at the temple during the selected time slot.
                    </p>
                  </div>
                </div>
              )}
            </div>

            {/* Footer */}
            <div className="flex-shrink-0 p-4 sm:p-6 border-t border-[#D8A43A]/30 bg-[#FAF7F0] rounded-b-lg">
              {step === 1 ? (
                <button
                  type="button"
                  onClick={handleSubmit}
                  className="w-full flex items-center justify-center py-3 px-6 bg-[#6B1F1F] text-[#FAF7F0] font-bold rounded shadow hover:bg-[#8B2A2A] transition-colors focus:outline-none focus:ring-4 focus:ring-[#D8A43A]"
                >
                  ദർശനം ബുക്ക് ചെയ്യുക / CONFIRM BOOKING
                </button>
              ) : (
                <div className="flex flex-col sm:flex-row gap-4">
                  <button
                    onClick={handleWhatsAppShare}
                    className="flex-1 flex items-center justify-center gap-2 py-3 px-6 bg-[#25D366] text-white font-bold rounded shadow hover:bg-[#128C7E] transition-colors focus:outline-none focus:ring-4 focus:ring-[#D8A43A]"
                  >
                    <MessageCircle size={20} />
                    Share on WhatsApp
                  </button>
                  <button
                    onClick={onClose}
                    className="flex-1 flex items-center justify-center py-3 px-6 bg-transparent border-2 border-[#6B1F1F] text-[#6B1F1F] font-bold rounded hover:bg-[#6B1F1F] hover:text-[#FAF7F0] transition-colors focus:outline-none focus:ring-4 focus:ring-[#D8A43A]"
                  >
                    CLOSE
                  </button>
                </div>
              )}
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};

export default DarshanBooking;
