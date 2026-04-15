import { store } from '@/lib/store';
import Sidebar from '@/components/Sidebar';
import { Calendar, Trash2, Clock, Mail, ChevronRight, Filter } from 'lucide-react';
import { format } from 'date-fns';

export default function BookingsDashboard() {
  const bookings = store.getBookings();
  const eventTypes = store.getEventTypes();

  const getEventTitle = (id: string) => {
    return eventTypes.find(e => e.id === id)?.title || 'Unknown Event';
  };

  return (
    <div className="flex h-screen overflow-hidden">
      <Sidebar />
      <main className="flex-1 overflow-y-auto bg-white p-8">
        <div className="max-w-5xl mx-auto space-y-8">
          <div className="flex items-center justify-between border-b pb-4">
            <div>
              <h1 className="text-2xl font-bold tracking-tight">Bookings</h1>
              <p className="text-sm text-gray-500">View and manage your upcoming and past bookings.</p>
            </div>
            <div className="flex items-center gap-2">
              <button className="flex items-center gap-2 text-sm font-medium border rounded-md px-3 py-1.5 hover:bg-gray-50 transition-colors">
                <Filter className="w-4 h-4" />
                Filter
              </button>
              <button className="bg-black text-white px-4 py-2 rounded-md text-sm font-medium hover:bg-gray-800 transition-colors">
                Upcoming
              </button>
              <button className="text-gray-500 hover:text-gray-700 px-4 py-2 rounded-md text-sm font-medium transition-colors">
                Past
              </button>
            </div>
          </div>

          <div className="bg-white border rounded-xl overflow-hidden shadow-sm">
            <div className="p-4 border-b bg-gray-50/50 flex items-center justify-between text-xs font-bold text-gray-500 uppercase tracking-wider">
              <span className="w-1/3">Booker / Event</span>
              <span className="w-1/4">Date & Time</span>
              <span className="w-1/4">Details</span>
              <span className="w-1/6 text-right">Actions</span>
            </div>
            
            <div className="divide-y divide-gray-100">
              {bookings.map((booking) => (
                <div key={booking.id} className="p-5 flex items-center justify-between hover:bg-gray-50/30 transition-all group">
                  <div className="w-1/3 flex flex-col">
                    <span className="text-sm font-bold text-gray-900 group-hover:text-black transition-colors">{booking.name}</span>
                    <span className="text-xs text-gray-500 flex items-center gap-1 mt-1">
                      <Mail className="w-3 h-3" />
                      {booking.email}
                    </span>
                    <span className="text-[10px] text-gray-400 font-bold uppercase tracking-wider mt-2 border-l-2 border-black pl-2">
                      {getEventTitle(booking.eventTypeId)}
                    </span>
                  </div>

                  <div className="w-1/4 flex flex-col">
                    <span className="text-sm font-medium flex items-center gap-2">
                      <Calendar className="w-3.5 h-3.5 text-gray-500" />
                      {format(new Date(booking.date), 'MMMM d, yyyy')}
                    </span>
                    <span className="text-xs text-gray-500 flex items-center gap-2 mt-1">
                      <Clock className="w-3.5 h-3.5 text-gray-400" />
                      {booking.startTime} (UTC)
                    </span>
                  </div>

                  <div className="w-1/4">
                    <div className="flex items-center gap-2">
                      <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></div>
                      <span className="text-xs font-semibold text-green-700">Confirmed</span>
                    </div>
                  </div>

                  <div className="w-1/6 text-right flex items-center justify-end gap-2">
                    <button className="p-2 hover:bg-gray-100 rounded-md transition-colors text-gray-400 hover:text-gray-600">
                      <ChevronRight className="w-5 h-5" />
                    </button>
                    <button className="p-2 hover:bg-red-50 rounded-md transition-colors text-gray-300 hover:text-red-500">
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
          
          {bookings.length === 0 && (
            <div className="text-center py-24 border-2 border-dashed rounded-xl bg-gray-50/50">
              <p className="text-gray-400 font-medium">No bookings found for the selected period.</p>
            </div>
          )}
        </div>
      </main>
    </div>
  );
}
