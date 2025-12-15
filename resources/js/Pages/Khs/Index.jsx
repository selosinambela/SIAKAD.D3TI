import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { Head } from '@inertiajs/react';

export default function Index({ auth, transkrip, ipk, totalSks, mahasiswa }) {
    return (
        <AuthenticatedLayout
            user={auth.user}
            header={<h2 className="font-semibold text-xl text-gray-800 leading-tight">Kartu Hasil Studi (KHS)</h2>}
        >
            <Head title="KHS & Transkrip" />

            <div className="py-12">
                <div className="max-w-7xl mx-auto sm:px-6 lg:px-8">
                    {/* Header Info */}
                    <div className="bg-white overflow-hidden shadow-sm sm:rounded-lg p-6 mb-6">
                        <div className="grid grid-cols-2 gap-4">
                            <div>
                                <p className="text-gray-500 text-sm">Nama Mahasiswa</p>
                                <p className="font-bold text-lg">{mahasiswa.nama}</p>
                            </div>
                            <div>
                                <p className="text-gray-500 text-sm">NIM</p>
                                <p className="font-bold text-lg">{mahasiswa.nim}</p>
                            </div>
                            <div>
                                <p className="text-gray-500 text-sm">Program Studi</p>
                                <p className="font-bold text-lg">D3 Teknik Informatika</p>
                            </div>
                            <div className="mt-4 p-4 bg-emerald-50 border border-emerald-200 rounded-lg">
                                <p className="text-emerald-800 text-sm font-bold uppercase">Indeks Prestasi Kumulatif (IPK)</p>
                                <p className="text-4xl font-extrabold text-emerald-600">{ipk}</p>
                                <p className="text-emerald-600 text-sm">Total {totalSks} SKS</p>
                            </div>
                        </div>
                    </div>

                    {/* Table Transkrip */}
                    <div className="bg-white overflow-hidden shadow-sm sm:rounded-lg p-6">
                        <h3 className="text-lg font-bold mb-4">Rincian Nilai Semester Ini</h3>
                        <div className="overflow-x-auto">
                            <table className="w-full text-sm text-left text-gray-500">
                                <thead className="text-xs text-white uppercase bg-gray-800">
                                    <tr>
                                        <th className="px-6 py-3">Kode MK</th>
                                        <th className="px-6 py-3">Mata Kuliah</th>
                                        <th className="px-6 py-3">SKS</th>
                                        <th className="px-6 py-3 text-center">Tugas</th>
                                        <th className="px-6 py-3 text-center">UTS</th>
                                        <th className="px-6 py-3 text-center">UAS</th>
                                        <th className="px-6 py-3 text-center">Akhir</th>
                                        <th className="px-6 py-3 text-center">Grade</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {transkrip.map((item, idx) => (
                                        <tr key={idx} className="bg-white border-b hover:bg-gray-50">
                                            <td className="px-6 py-4 font-medium">{item.kode_mk}</td>
                                            <td className="px-6 py-4 font-bold text-gray-900">{item.nama_mk}</td>
                                            <td className="px-6 py-4">{item.sks}</td>
                                            <td className="px-6 py-4 text-center">{item.tugas}</td>
                                            <td className="px-6 py-4 text-center">{item.uts}</td>
                                            <td className="px-6 py-4 text-center">{item.uas}</td>
                                            <td className="px-6 py-4 text-center font-semibold">{item.akhir}</td>
                                            <td className="px-6 py-4 text-center">
                                                <span className={`px-2 py-1 rounded text-white font-bold text-xs ${item.grade === 'A' ? 'bg-green-600' :
                                                        item.grade === 'B+' || item.grade === 'B' ? 'bg-blue-600' :
                                                            item.grade === 'C+' || item.grade === 'C' ? 'bg-yellow-500' :
                                                                'bg-red-600'
                                                    }`}>
                                                    {item.grade}
                                                </span>
                                            </td>
                                        </tr>
                                    ))}
                                    {transkrip.length === 0 && (
                                        <tr>
                                            <td colSpan="8" className="px-6 py-4 text-center text-gray-500">
                                                Belum ada data nilai. Pastikan Anda sudah mengisi KRS dan Dosen sudah input nilai.
                                            </td>
                                        </tr>
                                    )}
                                </tbody>
                            </table>
                        </div>
                    </div>
                </div>
            </div>
        </AuthenticatedLayout>
    );
}
