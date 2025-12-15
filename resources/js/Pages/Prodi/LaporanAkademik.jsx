import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { Head } from '@inertiajs/react';

export default function LaporanAkademik({ auth, stats }) {
    return (
        <AuthenticatedLayout
            user={auth.user}
            header={<h2 className="font-semibold text-xl text-gray-800 leading-tight">Laporan Akademik</h2>}
        >
            <Head title="Laporan Akademik" />

            <div className="py-12">
                <div className="max-w-7xl mx-auto sm:px-6 lg:px-8">
                    {/* Stats Overview */}
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
                        <div className="bg-white overflow-hidden shadow-sm sm:rounded-lg p-6 border-l-4 border-green-500">
                            <h3 className="text-gray-500 text-sm font-medium uppercase">Total Mahasiswa Aktif</h3>
                            <p className="text-3xl font-bold text-gray-800 mt-2">{stats.total_mahasiswa}</p>
                        </div>
                        <div className="bg-white overflow-hidden shadow-sm sm:rounded-lg p-6 border-l-4 border-blue-500">
                            <h3 className="text-gray-500 text-sm font-medium uppercase">Total Dosen</h3>
                            <p className="text-3xl font-bold text-gray-800 mt-2">{stats.total_dosen}</p>
                        </div>
                        <div className="bg-white overflow-hidden shadow-sm sm:rounded-lg p-6 border-l-4 border-purple-500">
                            <h3 className="text-gray-500 text-sm font-medium uppercase">Total Mata Kuliah</h3>
                            <p className="text-3xl font-bold text-gray-800 mt-2">{stats.total_mk}</p>
                        </div>
                    </div>

                    <div className="bg-white overflow-hidden shadow-sm sm:rounded-lg">
                        <div className="p-6 text-gray-900">
                            <h3 className="text-lg font-bold mb-4">Grafik Performa Akademik</h3>
                            <div className="h-64 bg-gray-50 rounded-lg flex items-center justify-center border border-dashed border-gray-300">
                                <span className="text-gray-500">Grafik Statistik (Chart.js Placeholder)</span>
                            </div>

                            <h3 className="text-lg font-bold mt-8 mb-4">Laporan Tersedia</h3>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                <button className="flex items-center justify-between p-4 bg-gray-50 rounded-lg hover:bg-gray-100 border transition">
                                    <div className="flex items-center">
                                        <div className="p-2 bg-green-100 rounded text-green-600 mr-3">
                                            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 17v-2m3 2v-4m3 4v-6m2 10H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"></path></svg>
                                        </div>
                                        <div className="text-left">
                                            <p className="font-semibold text-gray-800">Laporan IPK Semester</p>
                                            <p className="text-xs text-gray-500">Rekapitulasi IPK seluruh angkatan</p>
                                        </div>
                                    </div>
                                    <span className="text-gray-400">Download PDF</span>
                                </button>

                                <button className="flex items-center justify-between p-4 bg-gray-50 rounded-lg hover:bg-gray-100 border transition">
                                    <div className="flex items-center">
                                        <div className="p-2 bg-blue-100 rounded text-blue-600 mr-3">
                                            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z"></path></svg>
                                        </div>
                                        <div className="text-left">
                                            <p className="font-semibold text-gray-800">Laporan Absensi</p>
                                            <p className="text-xs text-gray-500">Rekap kehadiran dosen & mahasiswa</p>
                                        </div>
                                    </div>
                                    <span className="text-gray-400">Download Excel</span>
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </AuthenticatedLayout>
    );
}
