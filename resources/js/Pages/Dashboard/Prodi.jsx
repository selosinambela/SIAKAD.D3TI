import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { Head } from '@inertiajs/react';

export default function Prodi({ auth, stats, latestKrs }) {
    return (
        <AuthenticatedLayout
            user={auth.user}
            header={<h2 className="font-semibold text-xl text-gray-800 leading-tight">Dashboard Program Studi</h2>}
        >
            <Head title="Dashboard Prodi" />

            <div className="py-12">
                <div className="max-w-7xl mx-auto sm:px-6 lg:px-8">

                    {/* Stats Overview */}
                    <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
                        {[
                            { label: 'Total Mahasiswa', val: stats.total_mahasiswa, color: 'blue' },
                            { label: 'Total Dosen', val: stats.total_dosen, color: 'indigo' },
                            { label: 'Mata Kuliah', val: stats.total_mata_kuliah, color: 'emerald' },
                            { label: 'Rata-rata IPK', val: stats.rata_ipk, color: 'amber' },
                        ].map((stat, idx) => (
                            <div key={idx} className={`bg-white p-6 rounded-lg shadow-sm border-l-4 border-${stat.color}-500`}>
                                <p className="text-gray-500 text-sm font-medium">{stat.label}</p>
                                <h3 className="text-2xl font-bold text-gray-800 mt-1">{stat.val}</h3>
                            </div>
                        ))}
                    </div>

                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                        {/* Chart Section */}
                        <div className="bg-white p-6 rounded-lg shadow-sm">
                            <h3 className="text-lg font-bold mb-4">Statistik Kehadiran Mahasiswa</h3>
                            <div className="h-64 flex items-center justify-center bg-gray-50 rounded border border-dashed border-gray-300">
                                <span className="text-gray-400 italic">Grafik Statistik (Chart.js Placeholder)</span>
                            </div>
                        </div>

                        {/* Latest KRS Submissions */}
                        <div className="bg-white p-6 rounded-lg shadow-sm">
                            <h3 className="text-lg font-bold mb-4">Pengajuan KRS Terbaru</h3>
                            <div className="space-y-3">
                                {latestKrs && latestKrs.length > 0 ? (
                                    latestKrs.map((krs) => (
                                        <div key={krs.id} className="flex justify-between items-center p-3 hover:bg-gray-50 rounded border border-gray-100 transition">
                                            <div>
                                                <p className="font-semibold text-sm text-gray-800">{krs.nama} <span className="text-gray-500 font-normal">({krs.nim})</span></p>
                                                <p className="text-xs text-gray-500">Semester {krs.semester} • {krs.sks} SKS</p>
                                            </div>
                                            <div className="space-x-2">
                                                <button className="text-xs bg-emerald-100 text-emerald-700 font-semibold px-3 py-1 rounded hover:bg-emerald-200 transition">Detail</button>
                                            </div>
                                        </div>
                                    ))
                                ) : (
                                    <div className="p-4 text-center text-sm text-gray-400 italic bg-gray-50 rounded">
                                        Tidak ada pengajuan KRS baru.
                                    </div>
                                )}
                            </div>
                        </div>
                    </div>

                </div>
            </div>
        </AuthenticatedLayout>
    );
}
