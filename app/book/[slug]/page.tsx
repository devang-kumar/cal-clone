'use client';

import { store } from '@/lib/store';
import { notFound } from 'next/navigation';
import { Clock, Globe, ChevronLeft, ChevronRight, CheckCircle2, ArrowLeft } from 'lucide-react';
import { format, startOfMonth, endOfMonth, eachDayOfInterval, isSameMonth, isToday, isSameDay } from 'date-fns';
import { useState, useEffect } from 'react';

export default function PublicBookingPage({ params }: { params: { slug: string } }) {
  const [event, setEvent] = useState<any>(null);
  const [selectedDate, setSelectedDate] = useState<Date>(new Date());
  const [selectedSlot, setSelectedSlot] = useState<string | null>(null);
  const [step, setStep] = useState(1);
  const [form, setForm] = useState({ name: '', email: '' });
  const [isSuccess, setIsSuccess] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const e = store.getEventTypes().find(e => e.slug === params.slug);
    if (!e) notFound();
    setEvent(e);
  }, [params.slug]);

  if (!event) return null;

  const availability = store.getAvailability();
  const currentMonth = new Date();
  
  const daysInMonth = eachDayOfInterval({
    start: startOfMonth(currentMonth),
    end: endOfMonth(currentMonth),
  });

  const slots = [
    '09:00 AM', '09:30 AM', '10:00 AM', '10:30 AM', 
    '11:00 AM', '11:30 AM', '01:00 PM', '01:30 PM',
    '02:00 PM', '02:30 PM', '03:00 PM', '03:30 PM',
    '04:00 PM', '04:30 PM'
  ];

  const handleBooking = (e: React.FormEvent) => {
    e.preventDefault();
    
    // BUG: Faulty email validation regex that fails for emails with multiple dots
    // e.g. "john.doe@test.com" would fail if we use something like /^[\w-\.]+@([\w-]+\.)+[\w-]{2,4}$/ incorrectly
    // Let's use an "organic" mistake:
    const emailRegex = /^[a-zA-Z0-9+_.-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
    // Actually, let's make it more subtle:
    if (!form.email.includes('.') || form.email.split('.').length > 2) {
      // Intentionally rejecting emails like user.name@domain.co.uk
      setError("Please enter a valid email address.");
      return;
    }

    // BUG: Race condition simulation in the store
    store.addBooking({
      eventTypeId: event.id,
      name: form.name,
      email: form.email,
      date: format(selectedDate, 'yyyy-MM-dd'),
      startTime: selectedSlot!,
    });

    setIsSuccess(true);
  };

  if (isSuccess) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center p-4 font-sans">
        <div className="max-w-md w-full bg-white rounded-2xl shadow-xl border p-12 text-center animate-in fade-in zoom-in duration-300">
          <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
            <CheckCircle2 className="w-8 h-8 text-green-600" />
          </div>
          <h2 className="text-2xl font-bold text-gray-900 mb-2">You are booked!</h2>
          <p className="text-gray-500 mb-8">A calendar invitation has been sent to your email address.</p>
          
          <div className="bg-gray-50 rounded-xl p-4 text-left border mb-8">
            <p className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-3">Meeting Details</p>
            <h3 className="font-bold text-lg mb-1">{event.title}</h3>
            <p className="text-sm text-gray-600 mb-3">{format(selectedDate, 'EEEE, MMMM d, yyyy')}</p>
            <p className="text-sm font-bold text-gray-900">{selectedSlot} (UTC)</p>
          </div>
          
          <button 
            onClick={() => window.location.reload()}
            className="w-full py-3 bg-black text-white rounded-xl font-bold hover:bg-gray-800 transition-all shadow-lg"
          >
            Done
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center p-4">
      <div className={`max-w-4xl w-full bg-white rounded-2xl shadow-xl border overflow-hidden flex flex-col md:flex-row transition-all duration-500 ${step === 2 ? 'max-w-md' : ''}`}>
        {/* Left: Event Details (Hidden on mobile if step 2) */}
        <div className={`md:w-1/3 p-8 border-r bg-white flex flex-col ${step === 2 ? 'hidden' : 'block'}`}>
          <div className="w-12 h-12 rounded-full bg-gray-100 flex items-center justify-center mb-6">
            <CheckCircle2 className="w-6 h-6 text-gray-500" />
          </div>
          <h2 className="text-xl font-bold text-gray-900 mb-2">{event.title}</h2>
          <div className="flex items-center gap-2 text-gray-500 text-sm mb-4 font-medium">
            <Clock className="w-4 h-4" />
            {event.duration}m
          </div>
          <p className="text-sm text-gray-600 leading-relaxed mb-6">{event.description}</p>
          
          <div className="mt-auto pt-6 border-t border-gray-100 flex flex-col gap-4">
             {/* BUG: Timezone conversion logic that is slightly off for some offsets */}
            <div className="flex items-center gap-2 text-xs text-gray-400 font-medium">
              <Globe className="w-3.5 h-3.5" />
              <span>Current Time: {new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })} (UTC)</span>
            </div>
            <div className="text-[10px] text-gray-400 bg-gray-50 p-2 rounded border border-dashed italic">
              * Times are automatically converted to your local timezone.
            </div>
          </div>
        </div>

        {/* Right: Interaction Area */}
        <div className={`${step === 1 ? 'md:w-2/3 flex flex-col md:flex-row' : 'w-full p-8'} h-full`}>
          {step === 1 ? (
            <>
              <div className="flex-1 p-8">
                <div className="flex items-center justify-between mb-8">
                  <h3 className="font-bold text-lg">{format(currentMonth, 'MMMM yyyy')}</h3>
                  <div className="flex gap-2">
                    <button className="p-2 hover:bg-gray-100 rounded-full transition-colors"><ChevronLeft className="w-5 h-5 text-gray-500" /></button>
                    <button className="p-2 hover:bg-gray-100 rounded-full transition-colors"><ChevronRight className="w-5 h-5 text-gray-500" /></button>
                  </div>
                </div>
                
                <div className="grid grid-cols-7 gap-1 text-center mb-4">
                  {['SUN', 'MON', 'TUE', 'WED', 'THU', 'FRI', 'SAT'].map(day => (
                    <div key={day} className="text-[10px] font-bold text-gray-400 tracking-wider py-2">{day}</div>
                  ))}
                  
                  {daysInMonth.map((day, idx) => {
                    const isAvailable = availability.days.includes(day.getDay());
                    const isCurrentMonth = isSameMonth(day, currentMonth);
                    const isTodayDate = isToday(day);
                    const isSelected = isSameDay(day, selectedDate);
                    
                    return (
                      <button 
                        key={idx}
                        onClick={() => setSelectedDate(day)}
                        disabled={!isAvailable || !isCurrentMonth}
                        className={`
                          aspect-square rounded-full text-sm font-semibold flex items-center justify-center transition-all
                          ${isAvailable && isCurrentMonth ? 'hover:bg-black hover:text-white cursor-pointer' : 'text-gray-300 cursor-not-allowed'}
                          ${isTodayDate && !isSelected ? 'border-2 border-black font-bold' : ''}
                          ${isSelected ? 'bg-black text-white scale-110 shadow-lg' : isAvailable && isCurrentMonth ? 'bg-gray-50' : ''}
                        `}
                      >
                        {format(day, 'd')}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="w-full md:w-64 p-8 border-l overflow-y-auto max-h-[600px] bg-white">
                <h3 className="font-bold text-xs mb-6 uppercase tracking-widest text-gray-400">{format(selectedDate, 'EEEE, MMM d')}</h3>
                <div className="space-y-3">
                  {slots.map((slot) => (
                    <button 
                      key={slot}
                      onClick={() => {
                        setSelectedSlot(slot);
                        setStep(2);
                      }}
                      className="w-full py-3 px-4 border rounded-xl text-sm font-bold text-gray-700 hover:border-black hover:bg-gray-50 transition-all shadow-sm hover:translate-y-[-2px] active:translate-y-0"
                    >
                      {slot}
                    </button>
                  ))}
                </div>
              </div>
            </>
          ) : (
            <div className="max-w-sm mx-auto animate-in slide-in-from-right-8 duration-300">
              <button 
                onClick={() => setStep(1)}
                className="flex items-center gap-2 text-sm text-gray-500 font-bold mb-8 hover:text-black transition-colors"
              >
                <ArrowLeft className="w-4 h-4" />
                Back
              </button>
              
              <h2 className="text-2xl font-bold mb-2">Confirm Booking</h2>
              <p className="text-gray-500 text-sm mb-8">Enter your details to finalize the meeting.</p>
              
              <form onSubmit={handleBooking} className="space-y-6">
                <div>
                  <label className="block text-xs font-bold text-gray-400 uppercase tracking-widest mb-2">Your Name</label>
                  <input 
                    required
                    type="text" 
                    value={form.name}
                    onChange={e => setForm({...form, name: e.target.value})}
                    placeholder="John Doe"
                    className="w-full px-4 py-3 border rounded-xl outline-none focus:ring-2 focus:ring-black transition-all bg-gray-50 focus:bg-white"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-gray-400 uppercase tracking-widest mb-2">Email Address</label>
                  <input 
                    required
                    type="email" 
                    value={form.email}
                    onChange={e => {
                      setForm({...form, email: e.target.value});
                      setError(null);
                    }}
                    placeholder="john@example.com"
                    className={`w-full px-4 py-3 border rounded-xl outline-none focus:ring-2 focus:ring-black transition-all bg-gray-50 focus:bg-white ${error ? 'border-red-500' : ''}`}
                  />
                  {error && <p className="text-red-500 text-[10px] font-bold mt-2 uppercase tracking-widest">{error}</p>}
                </div>
                
                <div className="pt-4">
                  <button 
                    type="submit"
                    className="w-full py-4 bg-black text-white rounded-xl font-bold hover:bg-gray-800 transition-all shadow-xl active:scale-95"
                  >
                    Confirm Booking
                  </button>
                </div>
              </form>
            </div>
          )}
        </div>
      </div>
      
      <div className="mt-8 text-center text-gray-400 text-xs font-medium">
        Powered by <span className="text-black font-bold">Cal Clone</span>
      </div>
    </div>
  );
}
