'use client';

import { store } from '@/lib/store';
import Link from 'next/link';
import { Plus, Clock, User, ExternalLink, MoreVertical, X } from 'lucide-react';
import { useState } from 'react';

export default function Dashboard() {
  const [eventTypes, setEventTypes] = useState(store.getEventTypes());
  const [showModal, setShowModal] = useState(false);
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    duration: 30,
    slug: ''
  });

  const handleCreate = (e: React.FormEvent) => {
    e.preventDefault();
    const newEvent = store.addEventType(formData);
    setEventTypes([...store.getEventTypes()]);
    setShowModal(false);
    setFormData({ title: '', description: '', duration: 30, slug: '' });
  };

  const handleDelete = (id: string) => {
    // BUG: Using the faulty delete function from store.ts
    // This uses splice() which might not trigger a state update if the reference is not changed correctly.
    store.deleteEventType(id);
    
    // ORGANIC BUG: Forgetting to refresh the local state properly after deletion 
    // or doing it in a way that doesn't trigger React's reconciliation due to the splice bug in store.
    setEventTypes([...store.getEventTypes()]);
  };

  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between border-b pb-4">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">Event Types</h1>
          <p className="text-sm text-gray-500">Create events that people can book with you.</p>
        </div>
        <button 
          onClick={() => setShowModal(true)}
          className="bg-black text-white px-4 py-2 rounded-md text-sm font-medium flex items-center gap-2 hover:bg-gray-800 transition-colors shadow-sm"
        >
          <Plus className="w-4 h-4" />
          Create
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {eventTypes.map((event) => (
          <div key={event.id} className="border rounded-xl p-5 hover:border-gray-400 transition-all group relative bg-white shadow-sm">
            <div className="flex justify-between items-start mb-4">
              <div className="flex items-center gap-2">
                <div className="w-10 h-10 bg-gray-100 rounded-lg flex items-center justify-center">
                  <Clock className="w-5 h-5 text-gray-600" />
                </div>
                <div>
                  <h3 className="font-semibold text-gray-900 group-hover:text-black transition-colors">{event.title}</h3>
                  <p className="text-xs text-gray-500">/{event.slug}</p>
                </div>
              </div>
              <button 
                onClick={() => handleDelete(event.id)}
                className="text-gray-400 hover:text-red-500 p-1 transition-colors"
                title="Delete event type"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            
            <p className="text-sm text-gray-600 mb-6 line-clamp-2 h-10">{event.description}</p>
            
            <div className="flex items-center justify-between pt-4 border-t border-gray-100 mt-auto">
              <div className="flex items-center gap-4 text-xs text-gray-500 font-medium">
                <div className="flex items-center gap-1">
                  <Clock className="w-3 h-3" />
                  {event.duration}m
                </div>
                <div className="flex items-center gap-1">
                  <User className="w-3 h-3" />
                  1-on-1
                </div>
              </div>
              
              <div className="flex items-center gap-2">
                <Link 
                  href={`/book/${event.slug}`} 
                  target="_blank"
                  className="p-1.5 hover:bg-gray-100 rounded-md transition-colors text-gray-500"
                  title="View booking page"
                >
                  <ExternalLink className="w-4 h-4" />
                </Link>
                <button className="text-xs font-semibold px-3 py-1.5 border rounded-md hover:bg-gray-50 transition-colors">
                  Edit
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {showModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl shadow-2xl max-w-md w-full p-8 animate-in fade-in zoom-in duration-200">
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-xl font-bold">New Event Type</h2>
              <button onClick={() => setShowModal(false)} className="text-gray-400 hover:text-black">
                <X className="w-5 h-5" />
              </button>
            </div>
            
            <form onSubmit={handleCreate} className="space-y-4">
              <div>
                <label className="block text-xs font-bold text-gray-400 uppercase tracking-widest mb-1">Title</label>
                <input 
                  required
                  type="text" 
                  value={formData.title}
                  onChange={e => setFormData({...formData, title: e.target.value})}
                  className="w-full px-4 py-2 border rounded-lg outline-none focus:ring-2 focus:ring-black"
                  placeholder="60 Min Consultation"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-gray-400 uppercase tracking-widest mb-1">Slug</label>
                <div className="flex items-center border rounded-lg overflow-hidden focus-within:ring-2 focus-within:ring-black">
                  <span className="bg-gray-50 px-3 text-sm text-gray-400 py-2 border-r">cal.com/</span>
                  <input 
                    required
                    type="text" 
                    value={formData.slug}
                    onChange={e => setFormData({...formData, slug: e.target.value})}
                    className="flex-1 px-4 py-2 outline-none"
                    placeholder="consult"
                  />
                </div>
              </div>
              <div>
                <label className="block text-xs font-bold text-gray-400 uppercase tracking-widest mb-1">Duration (mins)</label>
                <input 
                  required
                  type="number" 
                  value={formData.duration}
                  onChange={e => setFormData({...formData, duration: parseInt(e.target.value)})}
                  className="w-full px-4 py-2 border rounded-lg outline-none focus:ring-2 focus:ring-black"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-gray-400 uppercase tracking-widest mb-1">Description</label>
                <textarea 
                  value={formData.description}
                  onChange={e => setFormData({...formData, description: e.target.value})}
                  className="w-full px-4 py-2 border rounded-lg outline-none focus:ring-2 focus:ring-black h-24"
                  placeholder="Add a description..."
                />
              </div>
              
              <div className="pt-4 flex gap-3">
                <button 
                  type="button"
                  onClick={() => setShowModal(false)}
                  className="flex-1 py-2 font-semibold text-gray-600 hover:bg-gray-50 rounded-lg transition-colors"
                >
                  Cancel
                </button>
                <button 
                  type="submit"
                  className="flex-1 py-2 bg-black text-white font-semibold rounded-lg hover:bg-gray-800 transition-colors shadow-lg"
                >
                  Create
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
      
      {eventTypes.length === 0 && (
        <div className="text-center py-20 border-2 border-dashed rounded-xl">
          <p className="text-gray-500 mb-4">No event types yet.</p>
          <button 
            onClick={() => setShowModal(true)}
            className="bg-black text-white px-4 py-2 rounded-md text-sm font-medium"
          >
            Create your first event type
          </button>
        </div>
      )}
    </div>
  );
}
