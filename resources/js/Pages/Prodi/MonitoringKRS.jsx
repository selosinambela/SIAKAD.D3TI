
import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { Head } from '@inertiajs/react';

export default function MonitoringKRS({ auth }) {
    const monitoring = [
        { nim: '230001', nama: 'Budi Santoso', status: 'Diajukan', sks: 20 },
        { nim: '230002', nama: 'Siti Aminah', status: 'Disetujui', sks: 22 },
        { nim: '230003', nama: 'Rudi Hartono', status: 'Draft', sks: 18 },
    ];

    return (
        <AuthenticatedLayout
            user={auth.user}
            header={<h2 className="font-semibold text-xl text-emerald-800 leading-tight">Monitoring KRS Mahasiswa</h2>}
        >
            <Head title="Monitoring KRS" />

            <div className="py-12">
                <div className="max-w-7xl mx-auto sm:px-6 lg:px-8">
                    <div className="bg-white overflow-hidden shadow-lg sm:rounded-lg p-6">

                        <div className="overflow-x-auto">
                            <table className="min-w-full divide-y divide-gray-200">
                                <thead className="bg-emerald-50">
                                    <tr>
                                        <th className="px-6 py-3 text-left text-xs font-medium text-emerald-700 uppercase">NIM</th>
                                        <th className="px-6 py-3 text-left text-xs font-medium text-emerald-700 uppercase">Nama Mahasiswa</th>
                                        <th className="px-6 py-3 text-left text-xs font-medium text-emerald-700 uppercase">Total SKS</th>
                                        <th className="px-6 py-3 text-left text-xs font-medium text-emerald-700 uppercase">Status KRS</th>
                                        <th className="px-6 py-3 text-left text-xs font-medium text-emerald-700 uppercase">Aksi</th>
                                    </tr>
                                </thead>
                                <tbody className="bg-white divide-y divide-gray-200">
                                    {monitoring.map((m) => (
                                        <tr key={m.nim}>
                                            <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{m.nim}</td>
                                            <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">{m.nama}</td>
                                            <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{m.sks}</td>
                                            <td className="px-6 py-4 whitespace-nowrap text-sm">
                                                <span className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full ${m.status === 'Disetujui' ? 'bg-green-100 text-green-800' :
                                                        m.status === 'Diajukan' ? 'bg-yellow-100 text-yellow-800' : 'bg-gray-100 text-gray-800'
                                                    }`}>
                                                    {m.status}
                                                </span>
                                            </td>
                                            <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                                                <button className="text-emerald-600 hover:text-emerald-900 mr-3">Detail</button>
                                                {m.status === 'Diajukan' && (
                                                    <button className="text-blue-600 hover:text-blue-900">Validasi</button>
                                                )}
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>

                    </div>
                </div>
            </div>
        </AuthenticatedLayout>
    );
}
