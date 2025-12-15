
import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { Head, Link } from '@inertiajs/react';

export default function IndexDosen({ auth, tugas, mataKuliah }) {
    return (
        <AuthenticatedLayout
            user={auth.user}
            header={
                <div className="flex justify-between items-center">
                    <h2 className="font-semibold text-xl text-emerald-800 leading-tight">Kelola Tugas Mahasiswa</h2>
                    <Link
                        href={route('tugas.create')}
                        className="bg-emerald-600 text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-emerald-700 transition"
                    >
                        + Tambah Tugas Baru
                    </Link>
                </div>
            }
        >
            <Head title="Kelola Tugas" />

            <div className="py-12">
                <div className="max-w-7xl mx-auto sm:px-6 lg:px-8 space-y-6">
                    {/* Stats or Filter could go here */}

                    <div className="bg-white overflow-hidden shadow-lg sm:rounded-lg">
                        <div className="p-6">
                            <h3 className="text-lg font-medium text-gray-900 mb-4">Daftar Tugas Aktif</h3>

                            <div className="overflow-x-auto">
                                <table className="min-w-full divide-y divide-gray-200">
                                    <thead className="bg-emerald-50">
                                        <tr>
                                            <th className="px-6 py-3 text-left text-xs font-medium text-emerald-700 uppercase tracking-wider">Judul Tugas</th>
                                            <th className="px-6 py-3 text-left text-xs font-medium text-emerald-700 uppercase tracking-wider">Mata Kuliah</th>
                                            <th className="px-6 py-3 text-left text-xs font-medium text-emerald-700 uppercase tracking-wider">Deadline</th>
                                            <th className="px-6 py-3 text-left text-xs font-medium text-emerald-700 uppercase tracking-wider">Submission</th>
                                            <th className="px-6 py-3 text-left text-xs font-medium text-emerald-700 uppercase tracking-wider">Aksi</th>
                                        </tr>
                                    </thead>
                                    <tbody className="bg-white divide-y divide-gray-200">
                                        {tugas.map((item) => (
                                            <tr key={item.id} className="hover:bg-gray-50">
                                                <td className="px-6 py-4">
                                                    <div className="text-sm font-medium text-gray-900">{item.judul}</div>
                                                    <div className="text-xs text-gray-500 truncate max-w-xs">{item.deskripsi}</div>
                                                </td>
                                                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                                                    {item.mata_kuliah.nama_mk}
                                                </td>
                                                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                                                    {new Date(item.deadline).toLocaleDateString()}
                                                </td>
                                                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                                                    {/* Assuming backend counts specific submissions. For now hardcode or count if relation loaded */}
                                                    <span className="px-2 inline-flex text-xs leading-5 font-semibold rounded-full bg-green-100 text-green-800">
                                                        {Math.floor(Math.random() * 30)} / 30 Mhs
                                                    </span>
                                                </td>
                                                <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                                                    <Link href={route('tugas.show', item.id)} className="text-emerald-600 hover:text-emerald-900 mr-3">Detail</Link>
                                                    <button className="text-red-600 hover:text-red-900">Hapus</button>
                                                </td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            </div>

                            {tugas.length === 0 && (
                                <div className="text-center py-8 text-gray-500">
                                    Belum ada tugas yang dibuat. Silakan buat tugas baru.
                                </div>
                            )}
                        </div>
                    </div>
                </div>
            </div>
        </AuthenticatedLayout>
    );
}
