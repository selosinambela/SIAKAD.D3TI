import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { Head } from '@inertiajs/react';

export default function Kehadiran({ auth }) {
    // Mock data
    const kehadiran = [
        { mata_kuliah: 'Pemrograman Web Lanjut', hadir: 14, absen: 0, izin: 0, sakit: 0, persentase: 100 },
        { mata_kuliah: 'Basis Data', hadir: 12, absen: 1, izin: 1, sakit: 0, persentase: 85 },
        { mata_kuliah: 'Jaringan Komputer', hadir: 13, absen: 0, izin: 1, sakit: 0, persentase: 92 },
    ];

    return (
        <AuthenticatedLayout
            user={auth.user}
            header={<h2 className="font-semibold text-xl text-gray-800 leading-tight">Monitoring Kehadiran Mahasiswa</h2>}
        >
            <Head title="Monitoring Kehadiran" />

            <div className="py-12">
                <div className="max-w-7xl mx-auto sm:px-6 lg:px-8">
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
                        <div className="bg-white overflow-hidden shadow-sm sm:rounded-lg p-6 border-l-4 border-green-500">
                            <h3 className="text-gray-500 text-sm font-medium uppercase">Kehadiran Rata-rata</h3>
                            <p className="text-3xl font-bold text-gray-800 mt-2">92%</p>
                            <p className="text-xs text-green-600 mt-1">Sangat Baik</p>
                        </div>
                    </div>

                    <div className="bg-white overflow-hidden shadow-sm sm:rounded-lg">
                        <div className="p-6 text-gray-900">
                            <h3 className="text-lg font-bold mb-4">Rekap Kehadiran Semester Ini</h3>
                            <div className="overflow-x-auto">
                                <table className="min-w-full divide-y divide-gray-200 border">
                                    <thead className="bg-gray-50">
                                        <tr>
                                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Mata Kuliah</th>
                                            <th className="px-6 py-3 text-center text-xs font-medium text-gray-500 uppercase tracking-wider">Hadir</th>
                                            <th className="px-6 py-3 text-center text-xs font-medium text-gray-500 uppercase tracking-wider">Absen</th>
                                            <th className="px-6 py-3 text-center text-xs font-medium text-gray-500 uppercase tracking-wider">Izin</th>
                                            <th className="px-6 py-3 text-center text-xs font-medium text-gray-500 uppercase tracking-wider">Sakit</th>
                                            <th className="px-6 py-3 text-center text-xs font-medium text-gray-500 uppercase tracking-wider">Persentase</th>
                                        </tr>
                                    </thead>
                                    <tbody className="bg-white divide-y divide-gray-200">
                                        <tbody className="bg-white divide-y divide-gray-200">
                                            {absensi.length > 0 ? (
                                                absensi.map((item, index) => (
                                                    <tr key={index}>
                                                        <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">{item.mata_kuliah.nama_mk}</td>
                                                        <td className="px-6 py-4 whitespace-nowrap text-sm text-center text-green-600 font-bold">{item.status === 'hadir' ? 1 : 0}</td>
                                                        <td className="px-6 py-4 whitespace-nowrap text-sm text-center text-red-500">{item.status === 'alpha' ? 1 : 0}</td>
                                                        <td className="px-6 py-4 whitespace-nowrap text-sm text-center text-yellow-500">{item.status === 'ijin' ? 1 : 0}</td>
                                                        <td className="px-6 py-4 whitespace-nowrap text-sm text-center text-blue-500">{item.status === 'sakit' ? 1 : 0}</td>
                                                        <td className="px-6 py-4 whitespace-nowrap text-center">
                                                            <div className="flex items-center justify-center">
                                                                <span className="px-2 inline-flex text-xs leading-5 font-semibold rounded-full bg-gray-100 text-gray-800">
                                                                    {item.tanggal}
                                                                </span>
                                                            </div>
                                                        </td>
                                                    </tr>
                                                ))
                                            ) : (
                                                <tr>
                                                    <td colSpan="6" className="px-6 py-4 text-center text-gray-500">Belum ada data absensi.</td>
                                                </tr>
                                            )}
                                        </tbody>
                                    </tbody>
                                </table>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </AuthenticatedLayout>
    );
}
