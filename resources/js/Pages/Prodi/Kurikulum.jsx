
import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { Head } from '@inertiajs/react';

export default function Kurikulum({ auth }) {
    const kurikulum = [
        {
            smt: 1, mk: [
                { code: 'TI101', name: 'Algoritma & Pemrograman', sks: 3 },
                { code: 'TI102', name: 'Matematika Diskrit', sks: 2 },
                { code: 'TI103', name: 'Pengantar TI', sks: 2 },
            ]
        },
        {
            smt: 2, mk: [
                { code: 'TI201', name: 'Struktur Data', sks: 3 },
                { code: 'TI202', name: 'Basis Data I', sks: 4 },
            ]
        },
        {
            smt: 3, mk: [
                { code: 'TI301', name: 'Pemrograman Web I', sks: 4 },
                { code: 'TI302', name: 'Jaringan Komputer', sks: 3 },
            ]
        },
        // Add more as needed
    ];

    return (
        <AuthenticatedLayout
            user={auth.user}
            header={<h2 className="font-semibold text-xl text-emerald-800 leading-tight">Manajemen Kurikulum</h2>}
        >
            <Head title="Kurikulum" />

            <div className="py-12">
                <div className="max-w-7xl mx-auto sm:px-6 lg:px-8">
                    <div className="bg-white overflow-hidden shadow-lg sm:rounded-lg p-6">

                        <div className="flex justify-between items-center mb-6">
                            <h3 className="text-lg font-medium text-gray-900">Kurikulum D3 Teknik Informatika</h3>
                            <button className="bg-emerald-600 text-white px-4 py-2 rounded-lg hover:bg-emerald-700 transition">
                                + Tambah Mata Kuliah
                            </button>
                        </div>

                        <div className="space-y-8">
                            {kurikulum.map((smt) => (
                                <div key={smt.smt}>
                                    <h4 className="font-bold text-emerald-700 bg-emerald-50 p-2 rounded-lg mb-3">Semester {smt.smt}</h4>
                                    <table className="min-w-full divide-y divide-gray-200">
                                        <thead className="bg-gray-50">
                                            <tr>
                                                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Kode</th>
                                                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Mata Kuliah</th>
                                                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">SKS</th>
                                                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Aksi</th>
                                            </tr>
                                        </thead>
                                        <tbody className="bg-white divide-y divide-gray-200">
                                            {smt.mk.map((mk) => (
                                                <tr key={mk.code}>
                                                    <td className="px-6 py-4 whitespace-nowrap text-sm font-mono text-gray-600">{mk.code}</td>
                                                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">{mk.name}</td>
                                                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{mk.sks}</td>
                                                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                                                        <button className="text-blue-600 hover:text-blue-900 mr-3">Edit</button>
                                                        <button className="text-red-600 hover:text-red-900">Hapus</button>
                                                    </td>
                                                </tr>
                                            ))}
                                        </tbody>
                                    </table>
                                </div>
                            ))}
                        </div>

                    </div>
                </div>
            </div>
        </AuthenticatedLayout>
    );
}
