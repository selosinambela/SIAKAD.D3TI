import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { Head, Link } from '@inertiajs/react';

export default function Mahasiswa({ auth, mahasiswa }) {
    return (
        <AuthenticatedLayout
            user={auth.user}
            header={<h2 className="font-semibold text-xl text-gray-800 leading-tight">Dashboard Mahasiswa</h2>}
        >
            <Head title="Dashboard" />

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
                {/* Stats Cards */}
                <div className="bg-gradient-to-r from-blue-500 to-blue-600 rounded-xl shadow-lg p-6 text-white transform hover:scale-105 transition-transform duration-300">
                    <div className="flex items-center justify-between">
                        <div>
                            <p className="text-blue-100 text-sm font-medium uppercase">IPK Semester</p>
                            <h3 className="text-3xl font-bold mt-1">3.50</h3>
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
                            <h3 className="text-3xl font-bold mt-1">21</h3>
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
                            <h3 className="text-3xl font-bold mt-1">95%</h3>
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
                        <Link href="#" className="text-blue-600 text-sm hover:underline">Lihat Semua</Link>
                    </div>
                    <div className="space-y-4">
                        {[1, 2, 3].map((item) => (
                            <div key={item} className="flex items-start p-3 bg-gray-50 rounded-lg border-l-4 border-blue-500">
                                <div className="mr-4">
                                    <p className="text-sm font-bold text-gray-800">08:00 - 10:00</p>
                                    <p className="text-xs text-gray-500">Senin, 12 Dec</p>
                                </div>
                                <div>
                                    <h4 className="font-semibold text-gray-700">Pemrograman Web Lanjut</h4>
                                    <p className="text-sm text-gray-500">Lab Komputer 3 • Pak Dosen</p>
                                </div>
                            </div>
                        ))}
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
