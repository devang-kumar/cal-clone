import Link from 'next/link';
import { Calendar, Clock, Settings, User, LayoutDashboard } from 'lucide-react';

export default function Sidebar() {
  return (
    <div className="w-64 border-r h-screen p-4 flex flex-col gap-2 bg-gray-50/50">
      <div className="mb-8 px-2 flex items-center gap-2 font-bold text-xl">
        <div className="w-8 h-8 bg-black rounded flex items-center justify-center text-white text-xs">Cal</div>
        <span>Cal Clone</span>
      </div>
      
      <nav className="flex-1 flex flex-col gap-1">
        <Link href="/dashboard" className="flex items-center gap-3 px-3 py-2 rounded-md hover:bg-gray-200 text-sm font-medium transition-colors">
          <LayoutDashboard className="w-4 h-4" />
          Event Types
        </Link>
        <Link href="/bookings" className="flex items-center gap-3 px-3 py-2 rounded-md hover:bg-gray-200 text-sm font-medium transition-colors">
          <Calendar className="w-4 h-4" />
          Bookings
        </Link>
        <Link href="/availability" className="flex items-center gap-3 px-3 py-2 rounded-md hover:bg-gray-200 text-sm font-medium transition-colors">
          <Clock className="w-4 h-4" />
          Availability
        </Link>
        <Link href="/settings" className="flex items-center gap-3 px-3 py-2 rounded-md hover:bg-gray-200 text-sm font-medium transition-colors">
          <Settings className="w-4 h-4" />
          Settings
        </Link>
      </nav>

      <div className="mt-auto border-t pt-4 px-2 flex items-center gap-3">
        <div className="w-8 h-8 rounded-full bg-gray-300 flex items-center justify-center">
          <User className="w-4 h-4 text-gray-600" />
        </div>
        <div className="flex flex-col">
          <span className="text-sm font-medium">SDE Intern</span>
          <span className="text-xs text-gray-500 italic">Admin Access</span>
        </div>
      </div>
    </div>
  );
}
