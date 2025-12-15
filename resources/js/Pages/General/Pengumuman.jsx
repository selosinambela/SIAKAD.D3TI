import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { Head } from '@inertiajs/react';

export default function Pengumuman({ auth }) {
    return (
        <AuthenticatedLayout
            user={auth.user}
            header={<h2 className="font-semibold text-xl text-gray-800 leading-tight">Pengumuman</h2>}
        >
            <Head title="Pengumuman" />

            <div className="py-12">
                <div className="max-w-7xl mx-auto sm:px-6 lg:px-8">
                    <div className="bg-white overflow-hidden shadow-sm sm:rounded-lg">
                        <div className="p-6 text-gray-900">
                            <h3 className="text-lg font-bold mb-4">Pengumuman Terbaru</h3>
                            <div className="space-y-4">
                                <div className="p-4 border border-l-4 border-green-500 bg-green-50 rounded shadow-sm">
                                    <h4 className="font-bold text-green-800">Jadwal KRS Semester Genap</h4>
                                    <p className="text-sm text-gray-600 mt-1">14 Desember 2024</p>
                                    <p className="mt-2 text-gray-700">Pengisian KRS untuk semester genap akan dimulai pada tanggal 20 Januari 2025. Harap persiapkan diri dan konsultasi dengan dosen wali.</p>
                                </div>
                                <div className="p-4 border border-l-4 border-blue-500 bg-blue-50 rounded shadow-sm">
                                    <h4 className="font-bold text-blue-800">Pemeliharaan Sistem</h4>
                                    <p className="text-sm text-gray-600 mt-1">10 Desember 2024</p>
                                    <p className="mt-2 text-gray-700">Sistem akan mengalami downtime pada hari Minggu pukul 00:00 - 04:00 WIB untuk pembaruan server.</p>
                                </div>
                                {/* Placeholder for more dynamic announcements functionality */}
                                <div className="text-center py-8 text-gray-500 italic">
                                    Tidak ada pengumuman lainnya saat ini.
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </AuthenticatedLayout>
    );
}
