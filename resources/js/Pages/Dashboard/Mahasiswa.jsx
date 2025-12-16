import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { Head, Link } from '@inertiajs/react';

export default function Mahasiswa({ auth, mahasiswa, stats, todaySchedule }) {
    return (
        <AuthenticatedLayout
            user={auth.user}
            header={<h2 className="font-semibold text-xl text-gray-800 leading-tight">Dashboard Mahasiswa</h2>}
        >
            <div className="flex justify-between items-center mb-6">
                <Head title="Dashboard" />
                <a href="/khs" className="px-4 py-2 bg-emerald-600 text-white rounded-lg hover:bg-emerald-700 shadow-md transition-all font-bold anim-pulse">
                    🚀 Akses Cepat KHS & Transkrip
                </a>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
                {/* Stats Cards */}
                <div className="bg-gradient-to-r from-blue-500 to-blue-600 rounded-xl shadow-lg p-6 text-white transform hover:scale-105 transition-transform duration-300">
                    <div className="flex items-center justify-between">
                        <div>
                            <p className="text-blue-100 text-sm font-medium uppercase">IPK Semester {stats.semester}</p>
                            <h3 className="text-3xl font-bold mt-1">{stats.ipk}</h3>
                        </div>
                        <div className="bg-blue-400/30 p-3 rounded-full">
                            <span className="text-2xl">📊</span>
                        </div>
                    </div>
                </div>

                <div className="bg-gradient-to-r from-emerald-500 to-emerald-600 rounded-xl shadow-lg p-6 text-white transform hover:scale-105 transition-transform duration-300">
                    <div className="flex items-center justify-between">
                        <div>
                            <p className="text-emerald-100 text-sm font-medium uppercase">SKS Diambil</p>
                            <h3 className="text-3xl font-bold mt-1">{stats.sks}</h3>
                        </div>
                        <div className="bg-emerald-400/30 p-3 rounded-full">
                            <span className="text-2xl">📚</span>
                        </div>
                    </div>
                </div>

                <div className="bg-gradient-to-r from-purple-500 to-purple-600 rounded-xl shadow-lg p-6 text-white transform hover:scale-105 transition-transform duration-300">
                    <div className="flex items-center justify-between">
                        <div>
                            <p className="text-purple-100 text-sm font-medium uppercase">Kehadiran</p>
                            <h3 className="text-3xl font-bold mt-1">{stats.attendance}%</h3>
                        </div>
                        <div className="bg-purple-400/30 p-3 rounded-full">
                            <span className="text-2xl">⏰</span>
                        </div>
                    </div>
                </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                {/* Schedule Widget */}
                <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-100">
                    <div className="flex items-center justify-between mb-4">
                        <h3 className="text-lg font-bold text-gray-800">Jadwal Hari Ini</h3>
                        <Link href={route('jadwal')} className="text-blue-600 text-sm hover:underline">Lihat Semua</Link>
                    </div>
                    <div className="space-y-4">
                        {todaySchedule.length === 0 ? (
                            <p className="text-gray-500 text-center py-4">Tidak ada jadwal kuliah hari ini.</p>
                        ) : (
                            todaySchedule.map((item) => (
                                <div key={item.id} className="flex items-start p-3 bg-gray-50 rounded-lg border-l-4 border-blue-500">
                                    <div className="mr-4 w-24">
                                        <p className="text-sm font-bold text-gray-800">{item.jam_mulai} - {item.jam_selesai}</p>
                                    </div>
                                    <div>
                                        <h4 className="font-semibold text-gray-700">{item.mk_nama}</h4>
                                        <p className="text-sm text-gray-500">{item.ruangan} • {item.dosen}</p>
                                    </div>
                                </div>
                            ))
                        )}
                    </div>
                </div>

                {/* Notifications / Announcements */}
                <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-100">
                    <div className="flex items-center justify-between mb-4">
                        <h3 className="text-lg font-bold text-gray-800">Pengumuman</h3>
                        <span className="bg-red-100 text-red-600 px-2 py-1 rounded text-xs">Baru</span>
                    </div>
                    <div className="space-y-4">
                        <div className="p-4 bg-yellow-50 rounded-lg border border-yellow-100">
                            <h4 className="font-semibold text-yellow-800">Pengisian KRS Semester Genap</h4>
                            <p className="text-sm text-yellow-700 mt-1">Batas akhir pengisian KRS adalah tanggal 20 Januari 2026. Segera hubungi Dosen Wali jika ada kendala.</p>
                        </div>
                        <div className="p-4 bg-blue-50 rounded-lg border border-blue-100">
                            <h4 className="font-semibold text-blue-800">Jadwal UTS Keluar</h4>
                            <p className="text-sm text-blue-700 mt-1">Jadwal UTS dapat dilihat pada menu Jadwal.</p>
                        </div>
                    </div>
                </div>
            </div>
        </AuthenticatedLayout>
    );
}
