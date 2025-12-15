
import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { Head, Link } from '@inertiajs/react';

export default function Index({ auth }) {
    // Mock attendance data
    const courses = [
        { id: 1, name: 'Pemrograman Web', presence: 12, alpha: 0, sick: 1, total: 14, percent: 92 },
        { id: 2, name: 'Basis Data', presence: 14, alpha: 0, sick: 0, total: 14, percent: 100 },
        { id: 3, name: 'Jaringan Komputer', presence: 10, alpha: 1, sick: 0, total: 14, percent: 71 },
    ];

    return (
        <AuthenticatedLayout
            user={auth.user}
            header={<h2 className="font-semibold text-xl text-emerald-800 leading-tight">Absensi Perkuliahan</h2>}
        >
            <Head title="Absensi" />

            <div className="py-12">
                <div className="max-w-7xl mx-auto sm:px-6 lg:px-8">
                    <div className="bg-white overflow-hidden shadow-lg sm:rounded-lg p-6">

                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                            {courses.map((course) => (
                                <Link href="#" key={course.id} className="block group">
                                    <div className="bg-white border rounded-xl shadow-sm hover:shadow-md transition p-5 relative overflow-hidden">
                                        <div className={`absolute top-0 right-0 w-24 h-24 transform translate-x-8 -translate-y-8 rounded-full opacity-10 ${course.percent >= 80 ? 'bg-emerald-500' : 'bg-red-500'
                                            }`}></div>

                                        <div className="relative z-10">
                                            <h3 className="font-bold text-lg text-gray-800 group-hover:text-emerald-600 transition">{course.name}</h3>

                                            <div className="mt-4 flex items-center justify-between">
                                                <div className="text-center">
                                                    <div className="text-2xl font-bold text-gray-900">{course.presence}</div>
                                                    <div className="text-xs text-gray-500 uppercase tracking-wide">Hadir</div>
                                                </div>
                                                <div className="text-center">
                                                    <div className="text-2xl font-bold text-red-600">{course.alpha}</div>
                                                    <div className="text-xs text-gray-500 uppercase tracking-wide">Alpha</div>
                                                </div>
                                                <div className="text-center">
                                                    <div className="text-2xl font-bold text-yellow-600">{course.sick}</div>
                                                    <div className="text-xs text-gray-500 uppercase tracking-wide">Ijin/Skt</div>
                                                </div>
                                            </div>

                                            <div className="mt-4">
                                                <div className="flex justify-between text-sm mb-1">
                                                    <span className="font-medium text-gray-600">Kehadiran</span>
                                                    <span className={`font-bold ${course.percent >= 80 ? 'text-emerald-600' : 'text-red-600'}`}>
                                                        {course.percent}%
                                                    </span>
                                                </div>
                                                <div className="w-full bg-gray-200 rounded-full h-2">
                                                    <div
                                                        className={`h-2 rounded-full ${course.percent >= 80 ? 'bg-emerald-500' : 'bg-red-500'}`}
                                                        style={{ width: `${course.percent}%` }}
                                                    ></div>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </Link>
                            ))}
                        </div>

                    </div>
                </div>
            </div>
        </AuthenticatedLayout>
    );
}
