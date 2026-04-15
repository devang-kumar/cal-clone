import { store } from '@/lib/store';
import Sidebar from '@/components/Sidebar';
import { Clock, Globe, Plus, Trash2 } from 'lucide-react';

export default function AvailabilityPage() {
  const availability = store.getAvailability();
  
  const days = [
    { label: 'Sunday', value: 0 },
    { label: 'Monday', value: 1 },
    { label: 'Tuesday', value: 2 },
    { label: 'Wednesday', value: 3 },
    { label: 'Thursday', value: 4 },
    { label: 'Friday', value: 5 },
    { label: 'Saturday', value: 6 },
  ];

  return (
    <div className="flex h-screen overflow-hidden">
      <Sidebar />
      <main className="flex-1 overflow-y-auto bg-white p-8">
        <div className="max-w-5xl mx-auto space-y-8">
          <div className="flex items-center justify-between border-b pb-4">
            <div>
              <h1 className="text-2xl font-bold tracking-tight">Availability</h1>
              <p className="text-sm text-gray-500">Configure when people can book time with you.</p>
            </div>
            <button className="bg-black text-white px-4 py-2 rounded-md text-sm font-medium hover:bg-gray-800 transition-colors">
              Save changes
            </button>
          </div>

          <div className="bg-white border rounded-xl overflow-hidden shadow-sm">
            <div className="p-6 border-b flex items-center justify-between bg-gray-50/50">
              <div className="flex items-center gap-2">
                <Clock className="w-4 h-4 text-gray-500" />
                <span className="font-semibold text-sm">Working Hours</span>
              </div>
              <div className="flex items-center gap-2 text-xs text-gray-500 font-medium border px-2 py-1 rounded bg-white">
                <Globe className="w-3 h-3" />
                {availability.timezone}
              </div>
            </div>

            <div className="divide-y divide-gray-100">
              {days.map((day) => (
                <div key={day.value} className="p-4 flex items-center justify-between hover:bg-gray-50/30 transition-colors">
                  <div className="flex items-center gap-4 w-40">
                    <input 
                      type="checkbox" 
                      className="w-4 h-4 rounded border-gray-300 accent-black"
                      defaultChecked={availability.days.includes(day.value)}
                    />
                    <span className="text-sm font-medium">{day.label}</span>
                  </div>
                  
                  <div className="flex-1 flex items-center gap-4">
                    {availability.days.includes(day.value) ? (
                      <>
                        <div className="flex items-center gap-2">
                          <input 
                            type="time" 
                            className="border rounded px-2 py-1 text-sm outline-none focus:ring-1 focus:ring-black"
                            defaultValue={availability.startTime}
                          />
                          <span className="text-gray-400">-</span>
                          <input 
                            type="time" 
                            className="border rounded px-2 py-1 text-sm outline-none focus:ring-1 focus:ring-black"
                            defaultValue={availability.endTime}
                          />
                        </div>
                        <button className="p-1.5 hover:bg-gray-200 rounded-md transition-colors">
                          <Plus className="w-3.5 h-3.5 text-gray-500" />
                        </button>
                      </>
                    ) : (
                      <span className="text-sm text-gray-400 italic">Unavailable</span>
                    )}
                  </div>
                  
                  {availability.days.includes(day.value) && (
                    <button className="text-gray-400 hover:text-red-500 p-1.5 transition-colors">
                      <Trash2 className="w-4 h-4" />
                    </button>
                  )}
                </div>
              ))}
            </div>
          </div>
          
          <div className="bg-blue-50 border border-blue-100 p-4 rounded-xl flex items-start gap-3">
            <div className="w-5 h-5 bg-blue-500 rounded-full flex items-center justify-center text-white text-[10px] font-bold">i</div>
            <div>
              <p className="text-sm font-semibold text-blue-900">Pro Tip</p>
              <p className="text-xs text-blue-800 opacity-80 mt-1 leading-relaxed">
                Set a timezone to automatically convert your availability to your booker's time. 
                Currently, your schedule is set to {availability.timezone}.
              </p>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
