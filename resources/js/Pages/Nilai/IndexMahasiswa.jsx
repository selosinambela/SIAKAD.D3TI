import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { Head } from '@inertiajs/react';

export default function IndexMahasiswa({ auth, nilai, ipk, mahasiswa }) {
    return (
        <AuthenticatedLayout
            user={auth.user}
            header={<h2 className="font-semibold text-xl text-gray-800 leading-tight">Transkrip Nilai</h2>}
        >
            <Head title="Nilai Mahasiswa" />

            <div className="bg-white rounded-lg shadow-sm p-6 mb-6 border-l-4 border-blue-500">
                <div className="flex justify-between items-center">
                    <div>
                        <h3 className="text-lg font-bold">Rangkuman Akademik</h3>
                        <p className="text-gray-600">{mahasiswa.nama} ({mahasiswa.nim})</p>
                    </div>
                    <div className="text-right">
                        <p className="text-sm text-gray-500 uppercase">Indeks Prestasi Kumulatif</p>
                        <p className="text-4xl font-bold text-blue-600">{ipk}</p>
                    </div>
                </div>
            </div>

            <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
                <div className="p-4 border-b bg-gray-50">
                    <h3 className="font-semibold text-gray-700">Detail Nilai Semester Ini</h3>
                </div>
                <div className="overflow-x-auto">
                    <table className="w-full text-sm text-left text-gray-500">
                        <thead className="text-xs text-gray-700 uppercase bg-white border-b">
                            <tr>
                                <th className="px-6 py-4">Kode MK</th>
                                <th className="px-6 py-4">Mata Kuliah</th>
                                <th className="px-6 py-4">SKS</th>
                                <th className="px-6 py-4">Jenis</th>
                                <th className="px-6 py-4">Nilai Angka</th>
                                <th className="px-6 py-4">Grade</th>
                            </tr>
                        </thead>
                        <tbody>
                            {nilai.map((n) => (
                                <tr key={n.id} className="bg-white border-b hover:bg-gray-50">
                                    <td className="px-6 py-4 font-medium">{n.mata_kuliah.kode_mk}</td>
                                    <td className="px-6 py-4">{n.mata_kuliah.nama_mk}</td>
                                    <td className="px-6 py-4">{n.mata_kuliah.sks}</td>
                                    <td className="px-6 py-4 uppercase bg-gray-50 rounded px-2 text-xs font-bold">{n.jenis_nilai}</td>
                                    <td className="px-6 py-4 font-bold text-gray-800">{n.nilai}</td>
                                    <td className="px-6 py-4 font-bold text-blue-600">
                                        {n.nilai >= 80 ? 'A' : n.nilai >= 70 ? 'B' : n.nilai >= 60 ? 'C' : 'D'}
                                    </td>
                                </tr>
                            ))}
                            {nilai.length === 0 && (
                                <tr>
                                    <td colSpan="6" className="px-6 py-8 text-center text-gray-400">
                                        Belum ada data nilai yang dipublikasikan.
                                    </td>
                                </tr>
                            )}
                        </tbody>
                    </table>
                </div>
            </div>
        </AuthenticatedLayout>
    );
}
