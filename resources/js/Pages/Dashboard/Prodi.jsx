import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { Head } from '@inertiajs/react';

export default function Prodi({ auth }) {
    return (
        <AuthenticatedLayout
            user={auth.user}
            header={<h2 className="font-semibold text-xl text-gray-800 leading-tight">Dashboard Program Studi</h2>}
        >
            <Head title="Dashboard Prodi" />

            <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
                {[
                    { label: 'Total Mahasiswa', val: '450', color: 'blue' },
                    { label: 'Total Dosen', val: '24', color: 'indigo' },
                    { label: 'Mata Kuliah', val: '42', color: 'emerald' },
                    { label: 'Rata-rata IPK', val: '3.42', color: 'amber' },
                ].map((stat, idx) => (
                    <div key={idx} className={`bg-white p-6 rounded-lg shadow-sm border-l-4 border-${stat.color}-500`}>
                        <p className="text-gray-500 text-sm font-medium">{stat.label}</p>
                        <h3 className="text-2xl font-bold text-gray-800 mt-1">{stat.val}</h3>
                    </div>
                ))}
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <div className="bg-white p-6 rounded-lg shadow-sm">
                    <h3 className="text-lg font-bold mb-4">Statistik Kehadiran Mahasiswa</h3>
                    <div className="h-64 flex items-center justify-center bg-gray-50 rounded border border-dashed border-gray-300">
                        <span className="text-gray-400">Chart Placeholder</span>
                    </div>
                </div>
                <div className="bg-white p-6 rounded-lg shadow-sm">
                    <h3 className="text-lg font-bold mb-4">Pengajuan KRS Terbaru</h3>
                    <div className="space-y-3">
                        {[1, 2, 3].map(i => (
                            <div key={i} className="flex justify-between items-center p-3 hover:bg-gray-50 rounded border border-gray-100">
                                <div>
                                    <p className="font-semibold text-sm">Budi Santoso (2201010{i})</p>
                                    <p className="text-xs text-gray-500">Semester 3 • 21 SKS</p>
                                </div>
                                <div className="space-x-2">
                                    <button className="text-xs bg-green-100 text-green-600 px-2 py-1 rounded hover:bg-green-200">Terima</button>
                                    <button className="text-xs bg-red-100 text-red-600 px-2 py-1 rounded hover:bg-red-200">Tolak</button>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </AuthenticatedLayout>
    );
}
