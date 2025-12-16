
import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { Head } from '@inertiajs/react';

export default function Index({ auth, rawSchedule }) {
    // Use the prop from controller, fallback to empty array if undefined
    const schedule = rawSchedule || [];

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
