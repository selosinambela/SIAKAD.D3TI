import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { Head, Link } from '@inertiajs/react';

export default function Dosen({ auth, dosen }) {
    return (
        <AuthenticatedLayout
            user={auth.user}
            header={<h2 className="font-semibold text-xl text-gray-800 leading-tight">Dashboard Dosen</h2>}
        >
            <Head title="Dashboard Dosen" />

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
                <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
                    <h3 className="text-gray-500 text-sm font-medium uppercase">Total Mata Kuliah</h3>
                    <p className="text-3xl font-bold text-gray-800">4</p>
                    <Link href="#" className="text-blue-500 text-sm mt-2 block">Lihat Detail</Link>
                </div>
                <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
                    <h3 className="text-gray-500 text-sm font-medium uppercase">Mahasiswa Bimbingan</h3>
                    <p className="text-3xl font-bold text-gray-800">25</p>
                    <Link href="#" className="text-blue-500 text-sm mt-2 block">Lihat Daftar</Link>
                </div>
                <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
                    <h3 className="text-gray-500 text-sm font-medium uppercase">Jadwal Hari Ini</h3>
                    <p className="text-3xl font-bold text-gray-800">2 Kelas</p>
                    <Link href="#" className="text-blue-500 text-sm mt-2 block">Lihat Jadwal</Link>
                </div>
            </div>

            <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
                <div className="p-6 border-b border-gray-100">
                    <h3 className="text-lg font-semibold text-gray-800">Jadwal Mengajar</h3>
                </div>
                <div className="overflow-x-auto">
                    <table className="w-full text-sm text-left text-gray-500">
                        <thead className="text-xs text-gray-700 uppercase bg-gray-50">
                            <tr>
                                <th className="px-6 py-3">Mata Kuliah</th>
                                <th className="px-6 py-3">Kelas</th>
                                <th className="px-6 py-3">Waktu</th>
                                <th className="px-6 py-3">Ruang</th>
                                <th className="px-6 py-3">Aksi</th>
                            </tr>
                        </thead>
                        <tbody>
                            <tr className="bg-white border-b hover:bg-gray-50">
                                <td className="px-6 py-4 font-medium text-gray-900">Pemrograman Web</td>
                                <td className="px-6 py-4">TI-3A</td>
                                <td className="px-6 py-4">Senin, 08:00</td>
                                <td className="px-6 py-4">Lab 1</td>
                                <td className="px-6 py-4 text-blue-600 hover:underline cursor-pointer">Absensi</td>
                            </tr>
                            <tr className="bg-white border-b hover:bg-gray-50">
                                <td className="px-6 py-4 font-medium text-gray-900">Basis Data</td>
                                <td className="px-6 py-4">TI-3B</td>
                                <td className="px-6 py-4">Selasa, 10:00</td>
                                <td className="px-6 py-4">Lab 2</td>
                                <td className="px-6 py-4 text-blue-600 hover:underline cursor-pointer">Absensi</td>
                            </tr>
                        </tbody>
                    </table>
                </div>
            </div>
        </AuthenticatedLayout>
    );
}
