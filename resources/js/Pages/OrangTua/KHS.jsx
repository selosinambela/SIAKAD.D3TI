import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { Head } from '@inertiajs/react';

export default function KHS({ auth, mahasiswa, transkrip, ipk, totalSks }) {
    if (!mahasiswa) {
        return (
            <AuthenticatedLayout
                user={auth.user}
                header={<h2 className="font-semibold text-xl text-gray-800 leading-tight">Monitoring KHS</h2>}
            >
                <Head title="Monitoring KHS" />
                <div className="py-12">
                    <div className="max-w-7xl mx-auto sm:px-6 lg:px-8">
                        <div className="bg-yellow-50 border-l-4 border-yellow-400 p-4">
                            <p className="text-yellow-700">Belum ada data mahasiswa yang terhubung.</p>
                        </div>
                    </div>
                </div>
            </AuthenticatedLayout>
        );
    }

    return (
        <AuthenticatedLayout
            user={auth.user}
            header={<h2 className="font-semibold text-xl text-gray-800 leading-tight">Monitoring KHS</h2>}
        >
            <Head title="Monitoring KHS" />

            <div className="py-12">
                <div className="max-w-7xl mx-auto sm:px-6 lg:px-8">
                    {/* Header Info */}
                    <div className="bg-emerald-600 text-white rounded-lg shadow-lg mb-6 p-6">
                        <div className="flex justify-between items-center">
                            <div>
                                <h3 className="text-2xl font-bold">{mahasiswa.nama}</h3>
                                <p className="opacity-80">NIM: {mahasiswa.nim}</p>
                            </div>
                            <div className="text-right">
                                <div className="text-sm opacity-80">Indeks Prestasi Kumulatif</div>
                                <div className="text-4xl font-bold text-white">{ipk}</div>
                                <div className="text-xs opacity-75 mt-1">Total SKS: {totalSks}</div>
                            </div>
                        </div>
                    </div>

                    <div className="bg-white overflow-hidden shadow-sm sm:rounded-lg">
                        <div className="p-6 text-gray-900">
                            {transkrip && transkrip.length > 0 ? (
                                <div className="overflow-x-auto">
                                    <table className="min-w-full divide-y divide-gray-200">
                                        <thead className="bg-gray-50">
                                            <tr>
                                                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Kode</th>
                                                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Mata Kuliah</th>
                                                <th className="px-6 py-3 text-center text-xs font-medium text-gray-500 uppercase tracking-wider">SKS</th>
                                                <th className="px-6 py-3 text-center text-xs font-medium text-gray-500 uppercase tracking-wider">Nilai Angka</th>
                                                <th className="px-6 py-3 text-center text-xs font-medium text-gray-500 uppercase tracking-wider">Grade</th>
                                            </tr>
                                        </thead>
                                        <tbody className="bg-white divide-y divide-gray-200">
                                            {transkrip.map((mk, idx) => (
                                                <tr key={idx} className="hover:bg-gray-50 transition">
                                                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{mk.kode_mk}</td>
                                                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">{mk.nama_mk}</td>
                                                    <td className="px-6 py-4 whitespace-nowrap text-sm text-center text-gray-700">{mk.sks}</td>
                                                    <td className="px-6 py-4 whitespace-nowrap text-sm text-center text-gray-700">{mk.akhir}</td>
                                                    <td className="px-6 py-4 whitespace-nowrap text-center">
                                                        <span className={`px-2 inline-flex text-xs leading-5 font-bold rounded-full 
                                                            ${mk.grade === 'A' ? 'bg-green-100 text-green-800' :
                                                                mk.grade.startsWith('B') ? 'bg-blue-100 text-blue-800' :
                                                                    mk.grade.startsWith('C') ? 'bg-yellow-100 text-yellow-800' : 'bg-red-100 text-red-800'}`}>
                                                            {mk.grade}
                                                        </span>
                                                    </td>
                                                </tr>
                                            ))}
                                        </tbody>
                                    </table>
                                </div>
                            ) : (
                                <div className="text-center py-8 text-gray-500">
                                    <p>Belum ada data Kartu Hasil Studi (KHS) yang tersedia.</p>
                                </div>
                            )}
                        </div>
                    </div>
                </div>
            </div>
        </AuthenticatedLayout>
    );
}
