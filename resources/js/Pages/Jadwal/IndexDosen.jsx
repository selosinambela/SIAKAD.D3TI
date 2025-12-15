import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { Head } from '@inertiajs/react';

export default function IndexDosen({ auth }) {
    // Mock Schedule Data
    const days = ['Senin', 'Selasa', 'Rabu', 'Kamis', 'Jumat'];
    const schedule = [
        { id: 1, day: 'Senin', time: '08:00 - 10:30', mk: 'Pemrograman Web', code: 'TI101', room: 'Lab 1', class: 'TI-3A' },
        { id: 2, day: 'Senin', time: '13:00 - 15:30', mk: 'Basis Data', code: 'TI102', room: 'Lab 2', class: 'TI-3B' },
        { id: 3, day: 'Rabu', time: '08:00 - 10:30', mk: 'Algoritma', code: 'TI103', room: 'R 2.1', class: 'TI-1A' },
    ];

    return (
        <AuthenticatedLayout
            user={auth.user}
            header={<h2 className="font-semibold text-xl text-gray-800 leading-tight">Jadwal Mengajar</h2>}
        >
            <Head title="Jadwal Mengajar" />

            <div className="py-12">
                <div className="max-w-7xl mx-auto sm:px-6 lg:px-8">
                    <div className="bg-white overflow-hidden shadow-sm sm:rounded-lg">
                        <div className="p-6 text-gray-900">
                            <h3 className="text-lg font-bold mb-6 text-gray-800">Jadwal Mengajar Semester Ganjil 2025/2026</h3>

                            <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
                                {days.map(day => {
                                    const daySchedule = schedule.filter(s => s.day === day);
                                    return (
                                        <div key={day} className={`border rounded-xl p-4 ${daySchedule.length > 0 ? 'bg-white border-green-200 shadow-sm' : 'bg-gray-50 border-dashed border-gray-200'}`}>
                                            <h4 className={`font-bold text-center mb-4 ${daySchedule.length > 0 ? 'text-green-700' : 'text-gray-400'}`}>{day}</h4>

                                            {daySchedule.length > 0 ? (
                                                <div className="space-y-3">
                                                    {daySchedule.map(item => (
                                                        <div key={item.id} className="bg-green-50 p-3 rounded-lg border border-green-100 hover:shadow-md transition">
                                                            <div className="flex justify-between items-start mb-1">
                                                                <span className="text-xs font-bold text-green-700 bg-white px-2 py-0.5 rounded border border-green-200">{item.time}</span>
                                                            </div>
                                                            <h5 className="font-bold text-gray-800 text-sm leading-tight mb-1">{item.mk}</h5>
                                                            <div className="text-xs text-gray-600 flex flex-col gap-0.5">
                                                                <span className="flex items-center"><svg className="w-3 h-3 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4"></path></svg> {item.room}</span>
                                                                <span className="flex items-center"><svg className="w-3 h-3 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z"></path></svg> {item.class}</span>
                                                            </div>
                                                        </div>
                                                    ))}
                                                </div>
                                            ) : (
                                                <div className="text-center py-4">
                                                    <span className="text-xs text-gray-400">Tidak ada jadwal</span>
                                                </div>
                                            )}
                                        </div>
                                    );
                                })}
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </AuthenticatedLayout>
    );
}
