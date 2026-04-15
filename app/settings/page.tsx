import Sidebar from '@/components/Sidebar';
import { User, Shield, Bell, Globe } from 'lucide-react';

export default function SettingsPage() {
  const sections = [
    { name: 'Profile', icon: User, description: 'Manage your public profile and account details.' },
    { name: 'Security', icon: Shield, description: 'Configure your passwords and authentication methods.' },
    { name: 'Notifications', icon: Bell, description: 'Control how you receive alerts and updates.' },
    { name: 'Appearance', icon: Globe, description: 'Customize the look and feel of your dashboard.' },
  ];

  return (
    <div className="flex h-screen overflow-hidden">
      <Sidebar />
      <main className="flex-1 overflow-y-auto bg-white p-8">
        <div className="max-w-5xl mx-auto space-y-8">
          <div className="border-b pb-4">
            <h1 className="text-2xl font-bold tracking-tight">Settings</h1>
            <p className="text-sm text-gray-500">Manage your account settings and preferences.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {sections.map((section) => (
              <div key={section.name} className="border rounded-xl p-6 hover:border-gray-400 transition-all bg-white shadow-sm cursor-pointer group">
                <div className="flex items-center gap-4 mb-4">
                  <div className="w-10 h-10 bg-gray-100 rounded-lg flex items-center justify-center group-hover:bg-gray-200 transition-colors">
                    <section.icon className="w-5 h-5 text-gray-600" />
                  </div>
                  <h3 className="font-semibold text-gray-900">{section.name}</h3>
                </div>
                <p className="text-sm text-gray-600 leading-relaxed">{section.description}</p>
              </div>
            ))}
          </div>

          <div className="bg-gray-50 border border-dashed rounded-xl p-8 text-center">
            <p className="text-sm text-gray-500 italic">Advanced settings are currently under development.</p>
          </div>
        </div>
      </main>
    </div>
  );
}
