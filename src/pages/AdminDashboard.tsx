import React, { useEffect, useState } from 'react';

export default function AdminDashboard() {
  const [appointments, setAppointments] = useState<any[]>([]);

  useEffect(() => {
    setAppointments([
      { id: '1', patientName: 'John Doe', phone: '1234567890', date: '2026-08-10', time: '10:00 AM', status: 'Pending' }
    ]);
  }, []);

  return (
    <div className="min-h-screen bg-gray-50 p-8">
      <div className="max-w-6xl mx-auto">
        <h1 className="text-2xl font-bold mb-6 text-gray-800">Admin Dashboard</h1>
        <div className="bg-white shadow rounded-lg overflow-hidden">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-gray-100 border-b">
                <th className="p-4 font-semibold text-gray-600">ID</th>
                <th className="p-4 font-semibold text-gray-600">Patient Name</th>
                <th className="p-4 font-semibold text-gray-600">Phone</th>
                <th className="p-4 font-semibold text-gray-600">Date & Time</th>
                <th className="p-4 font-semibold text-gray-600">Status</th>
              </tr>
            </thead>
            <tbody>
              {appointments.map(app => (
                <tr key={app.id} className="border-b hover:bg-gray-50">
                  <td className="p-4 text-sm text-gray-600">{app.id}</td>
                  <td className="p-4 text-sm text-gray-800 font-medium">{app.patientName}</td>
                  <td className="p-4 text-sm text-gray-600">{app.phone}</td>
                  <td className="p-4 text-sm text-gray-600">{app.date} {app.time}</td>
                  <td className="p-4 text-sm">
                    <span className="px-2 py-1 rounded bg-yellow-100 text-yellow-800 text-xs font-bold">
                      {app.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
