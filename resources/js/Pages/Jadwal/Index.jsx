
import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { Head } from '@inertiajs/react';

export default function Index({ auth }) {
    // Mock schedule data
    const schedule = [
        { day: 'Senin', time: '08:00 - 10:30', mk: 'Pemrograman Web', room: 'Lab Kom 1', dosen: 'Dr. Dosen A' },
        { day: 'Senin', time: '13:00 - 15:30', mk: 'Basis Data', room: 'Lab Kom 2', dosen: 'Dr. Dosen B' },
        { day: 'Selasa', time: '08:00 - 10:30', mk: 'Algoritma', room: 'R. Teori 3', dosen: 'Dr. Dosen C' },
        { day: 'Rabu', time: '10:00 - 12:00', mk: 'Bahasa Inggris', room: 'R. Teori 1', dosen: 'Mrs. English' },
        { day: 'Kamis', time: '08:00 - 11:00', mk: 'Jaringan Komputer', room: 'Lab Jaringan', dosen: 'Mr. Network' },
        { day: 'Jumat', time: '09:00 - 11:00', mk: 'Pancasila', room: 'R. Teori 2', dosen: 'Mr. Panca' },
    ];

    return (
        <AuthenticatedLayout
            user={auth.user}
            header={<h2 className="font-semibold text-xl text-emerald-800 leading-tight">Jadwal Kuliah</h2>}
        >
            <Head title="Jadwal Kuliah" />

            <div className="py-12">
                <div className="max-w-7xl mx-auto sm:px-6 lg:px-8">
                    <div className="bg-white overflow-hidden shadow-lg sm:rounded-lg p-6">

                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                            {['Senin', 'Selasa', 'Rabu', 'Kamis', 'Jumat'].map((day) => (
                                <div key={day} className="bg-emerald-50 rounded-xl p-4 border border-emerald-100 shadow-sm">
                                    <h3 className="font-bold text-lg text-emerald-800 mb-3 border-b border-emerald-200 pb-2">{day}</h3>
                                    <div className="space-y-4">
                                        {schedule.filter(s => s.day === day).length > 0 ? (
                                            schedule.filter(s => s.day === day).map((item, idx) => (
                                                <div key={idx} className="bg-white p-3 rounded-lg border border-gray-100 shadow-sm hover:shadow-md transition">
                                                    <div className="font-semibold text-gray-800">{item.mk}</div>
                                                    <div className="text-sm text-emerald-600 font-medium">{item.time}</div>
                                                    <div className="text-xs text-gray-500 mt-1 flex justify-between">
                                                        <span>📍 {item.room}</span>
                                                        <span>👨‍🏫 {item.dosen}</span>
                                                    </div>
                                                </div>
                                            ))
                                        ) : (
                                            <p className="text-sm text-gray-400 italic">Tidak ada jadwal</p>
                                        )}
                                    </div>
                                </div>
                            ))}
                        </div>

                    </div>
                </div>
            </div>
        </AuthenticatedLayout>
    );
}
