import React, { useState, useEffect, useMemo } from 'react';
import {
    demoRequests,
    availableCourses,
    availableTimeSlots
} from '../data/demoRequests'; // Fetches all data directly

/**
 * A responsive modal for booking a pre-defined demo slot or requesting a new one.
 *
 * @param {object} props - The component props.
 * @param {boolean} props.isOpen - Controls whether the modal is open or closed.
 * @param {function} props.onClose - Callback function to close the modal.
 * @param {function} props.onSubmit - Callback function for form submission. It receives the booked/requested data.
 * @param {boolean} [props.darkMode=false] - Toggles dark mode styling.
 * @returns {JSX.Element|null} The rendered modal component or null if not visible.
 */
const DemoModal = ({
  isOpen,
  onClose,
  onSubmit,
  darkMode = false
}) => {
  // State for the two different views
  const [viewMode, setViewMode] = useState('select'); // 'select' or 'request'
  const [selectedSlotId, setSelectedSlotId] = useState(null);

  // State for user input when booking an existing slot
  const [bookingDetails, setBookingDetails] = useState({ name: '', email: '', phone: '' });

  // State for the "request new time" form
  const [requestFormData, setRequestFormData] = useState({ name: '', email: '', course: '', phone: '', date: '', time: '' });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [isVisible, setIsVisible] = useState(false);

  // This is where the modal "fetches" and filters the data
  const availableSlots = useMemo(
    () => demoRequests.filter(r => r.status === 'available'),
    [] // Run only once on component mount
  );

  // Effect to handle the mounting and unmounting animation states
  useEffect(() => {
    if (isOpen) {
      setIsVisible(true);
      document.body.style.overflow = 'hidden';
    } else {
      const timer = setTimeout(() => {
        setIsVisible(false);
        document.body.style.overflow = 'auto';
        // Reset state on close
        setViewMode('select');
        setSelectedSlotId(null);
        setSubmitted(false);
      }, 300);
      return () => clearTimeout(timer);
    }
    return () => { document.body.style.overflow = 'auto'; };
  }, [isOpen]);

  const handleBookingDetailsChange = (e) => {
    setBookingDetails({ ...bookingDetails, [e.target.name]: e.target.value });
  };

  const handleRequestFormChange = (e) => {
    setRequestFormData({ ...requestFormData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    await new Promise(resolve => setTimeout(resolve, 1500));

    let submissionData = {};
    if (viewMode === 'select' && selectedSlotId) {
        submissionData = {
            type: 'book',
            slotId: selectedSlotId,
            userDetails: bookingDetails,
            slotDetails: availableSlots.find(s => s.id === selectedSlotId)
        };
    } else if (viewMode === 'request') {
        submissionData = {
            type: 'request',
            requestDetails: requestFormData
        };
    }

    // The parent component that renders this modal decides what to do with the data
    if (onSubmit) {
      onSubmit(submissionData);
    }

    setIsSubmitting(false);
    setSubmitted(true);

    setTimeout(() => {
      onClose();
    }, 2000);
  };

  if (!isVisible) return null;

  // Dynamic classes for animations and themes (unchanged)
  const modalClasses = `fixed inset-0 z-50 flex items-center justify-center p-4 transition-opacity duration-300 ${isOpen ? 'opacity-100' : 'opacity-0'}`;
  const overlayClasses = `fixed inset-0 bg-black/60 backdrop-blur-sm transition-opacity duration-300 ${isOpen ? 'opacity-100' : 'opacity-0'}`;
  const contentClasses = `relative w-full max-w-lg rounded-2xl shadow-2xl transform transition-all duration-300 ${isOpen ? 'scale-100 opacity-100 translate-y-0' : 'scale-95 opacity-0 translate-y-8'} ${darkMode ? 'bg-gradient-to-br from-gray-800 to-gray-900 text-white' : 'bg-gradient-to-br from-white to-gray-50 text-gray-800'} max-h-[90vh] overflow-hidden flex flex-col border ${darkMode ? 'border-gray-700' : 'border-gray-200'}`;

  const formatDate = (date) => date.toISOString().split('T')[0];
  const today = new Date();
  const maxDate = new Date();
  maxDate.setMonth(today.getMonth() + 3);

  // Renders the list of available slots
  const SelectSlotView = () => (
    <div className="space-y-4">
        <h3 className={`text-lg font-semibold ${darkMode ? 'text-gray-200' : 'text-gray-800'}`}>Choose an Available Demo Slot</h3>
        <div className="space-y-3 max-h-48 overflow-y-auto pr-2">
            {availableSlots.length > 0 ? availableSlots.map(slot => {
                const isSelected = selectedSlotId === slot.id;
                return (
                    <div key={slot.id} onClick={() => setSelectedSlotId(slot.id)}
                        className={`p-3 rounded-lg border-2 cursor-pointer transition-all ${isSelected ? 'bg-blue-50 border-blue-500 dark:bg-blue-900/30' : 'bg-gray-50 border-transparent hover:border-blue-400 dark:bg-gray-700/50'}`}>
                        <p className={`font-semibold ${darkMode ? 'text-white' : 'text-gray-900'}`}>{slot.course}</p>
                        <p className={`text-sm ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>{new Date(slot.preferredDate).toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric' })}</p>
                        <p className={`text-sm ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>{slot.timeSlot} with {slot.trainerAssigned}</p>
                    </div>
                );
            }) : <p className={`text-center py-4 ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>No slots available right now. Please request a time below.</p>}
        </div>

        {selectedSlotId && (
            <div className="space-y-4 pt-4 border-t border-gray-200 dark:border-gray-700">
                <input type="text" name="name" value={bookingDetails.name} onChange={handleBookingDetailsChange} required placeholder="Your Full Name *" className={`w-full px-4 py-3 rounded-xl border ${darkMode ? 'bg-gray-700/50 border-gray-600' : 'bg-white border-gray-300'} focus:outline-none focus:ring-2 focus:ring-blue-500`}/>
                <input type="email" name="email" value={bookingDetails.email} onChange={handleBookingDetailsChange} required placeholder="Your Email Address *" className={`w-full px-4 py-3 rounded-xl border ${darkMode ? 'bg-gray-700/50 border-gray-600' : 'bg-white border-gray-300'} focus:outline-none focus:ring-2 focus:ring-blue-500`}/>
                <input type="tel" name="phone" pattern="[0-9]{10}" title="Please enter a 10-digit phone number" value={bookingDetails.phone} onChange={handleBookingDetailsChange} required placeholder="10-digit Phone Number *" className={`w-full px-4 py-3 rounded-xl border ${darkMode ? 'bg-gray-700/50 border-gray-600' : 'bg-white border-gray-300'} focus:outline-none focus:ring-2 focus:ring-blue-500`}/>
            </div>
        )}

        <button type="button" onClick={() => setViewMode('request')} className="w-full text-sm text-blue-500 hover:underline text-center mt-2">
            Can't find a suitable time? Request a new one.
        </button>
    </div>
  );

  // Renders the form to request a new demo time
  const RequestNewTimeView = () => (
      <div className="space-y-5">
        <button type="button" onClick={() => setViewMode('select')} className="text-sm text-blue-500 hover:underline mb-2">
            &larr; Back to available slots
        </button>
        <input type="text" name="name" value={requestFormData.name} onChange={handleRequestFormChange} required placeholder="Full Name *" className={`w-full px-4 py-3 rounded-xl border ${darkMode ? 'bg-gray-700/50 border-gray-600' : 'bg-white border-gray-300'}`} />
        <input type="email" name="email" value={requestFormData.email} onChange={handleRequestFormChange} required placeholder="Email Address *" className={`w-full px-4 py-3 rounded-xl border ${darkMode ? 'bg-gray-700/50 border-gray-600' : 'bg-white border-gray-300'}`} />
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <select name="course" value={requestFormData.course} onChange={handleRequestFormChange} required className={`w-full px-4 py-3 rounded-xl border ${darkMode ? 'bg-gray-700/50 border-gray-600' : 'bg-white border-gray-300'} appearance-none`}>
                <option value="">Select a course *</option>
                {availableCourses.map(c => <option key={c} value={c}>{c}</option>)}
            </select>
            <input type="date" name="date" value={requestFormData.date} onChange={handleRequestFormChange} required min={formatDate(today)} max={formatDate(maxDate)} className={`w-full px-4 py-3 rounded-xl border ${darkMode ? 'bg-gray-700/50 border-gray-600' : 'bg-white border-gray-300'}`} />
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
             <select name="time" value={requestFormData.time} onChange={handleRequestFormChange} required className={`w-full px-4 py-3 rounded-xl border ${darkMode ? 'bg-gray-700/50 border-gray-600' : 'bg-white border-gray-300'} appearance-none`}>
                <option value="">Select time slot *</option>
                {availableTimeSlots.map(t => <option key={t} value={t}>{t}</option>)}
            </select>
            <input type="tel" name="phone" pattern="[0-9]{10}" title="Please enter a 10-digit phone number" value={requestFormData.phone} onChange={handleRequestFormChange} required placeholder="Phone Number *" className={`w-full px-4 py-3 rounded-xl border ${darkMode ? 'bg-gray-700/50 border-gray-600' : 'bg-white border-gray-300'}`} />
        </div>
      </div>
  );

  return (
    <>
      <div className={overlayClasses} onClick={onClose} aria-hidden="true"></div>
      <div className={modalClasses} role="dialog" aria-modal="true" aria-labelledby="modal-title">
        <div className={contentClasses}>
          <div className={`p-4 sm:p-6 pb-4 flex-shrink-0 border-b ${darkMode ? 'border-gray-700' : 'border-gray-200'}`}>
            <div className="flex justify-between items-start">
              <div>
                <h2 id="modal-title" className="text-xl sm:text-2xl font-bold bg-gradient-to-r from-blue-500 to-purple-500 bg-clip-text text-transparent">
                  Book a Demo Class
                </h2>
                <p className={`text-sm mt-1 ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
                  Experience our premium teaching methodology.
                </p>
              </div>
              <button onClick={onClose} className={`p-1.5 rounded-full ${darkMode ? 'hover:bg-gray-700 text-gray-300' : 'hover:bg-gray-100 text-gray-500'}`}><svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" /></svg></button>
            </div>
          </div>

          <div className="p-4 sm:p-6 flex-grow overflow-y-auto">
            {submitted ? (
              <div className="py-6 text-center flex flex-col items-center justify-center h-full">
                <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4"><svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-green-600" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" /></svg></div>
                <h3 className="text-xl font-semibold mb-2">Thank You!</h3>
                <p className={`${darkMode ? "text-gray-300" : "text-gray-600"}`}>We've received your request and will contact you shortly.</p>
              </div>
            ) : (
              <form onSubmit={handleSubmit}>
                {viewMode === 'select' ? <SelectSlotView /> : <RequestNewTimeView />}
                <button
                  type="submit"
                  disabled={isSubmitting || (viewMode === 'select' && !selectedSlotId)}
                  className={`w-full py-3.5 px-4 rounded-xl font-semibold flex items-center justify-center mt-6 ${isSubmitting || (viewMode === 'select' && !selectedSlotId) ? 'opacity-50 cursor-not-allowed' : ''} bg-gradient-to-r from-blue-500 to-purple-500 hover:from-blue-600 hover:to-purple-600 text-white transition-all duration-300 shadow-lg`}
                >
                  {isSubmitting ? 'Processing...' : (viewMode === 'select' ? 'Book This Slot' : 'Request Demo Class')}
                </button>
              </form>
            )}
          </div>

          <div className={`p-4 text-center border-t flex-shrink-0 ${darkMode ? 'border-gray-700 bg-gray-800/50' : 'border-gray-200 bg-gray-50'}`}>
            <p className="text-xs sm:text-sm flex items-center justify-center">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 mr-1.5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" /></svg>
              <span>Questions? <a href="mailto:support@example.com" className="text-blue-500 hover:underline font-medium">Contact Support</a></span>
            </p>
          </div>
        </div>
      </div>
    </>
  );
};

export default DemoModal;