import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { Head, Link } from '@inertiajs/react';

export default function Dosen({ auth, dosen, stats, todaySchedule }) {
    return (
        <AuthenticatedLayout
            user={auth.user}
            header={<h2 className="font-semibold text-xl text-gray-800 leading-tight">Dashboard Dosen</h2>}
        >
            <Head title="Dashboard Dosen" />

            <div className="py-12">
                <div className="max-w-7xl mx-auto sm:px-6 lg:px-8">

                    {/* Stats Cards */}
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
                        <div className="bg-white p-6 rounded-2xl shadow-lg border border-gray-100 relative overflow-hidden">
                            <div className="absolute top-0 right-0 p-4 opacity-10">
                                <svg className="w-16 h-16 text-emerald-600" fill="currentColor" viewBox="0 0 20 20"><path d="M10.394 2.08a1 1 0 00-.788 0l-7 3a1 1 0 000 1.84L5.25 8.051a.999.999 0 01.356-.257l4-1.714a1 1 0 11.788 1.838L7.667 9.088l1.94.831a1 1 0 00.787 0l7-3a1 1 0 000-1.838l-7-3zM3.31 9.397L5 10.12v4.102a8.969 8.969 0 00-1.05-.174 1 1 0 01-.89-.89 11.115 11.115 0 01.25-3.762zM9.3 16.573A9.026 9.026 0 007 14.935v-3.957l1.818.78a3 3 0 002.364 0l5.508-2.361a11.026 11.026 0 01.25 3.762 1 1 0 01-.89.89 8.968 8.968 0 00-5.35 2.524 1 1 0 01-1.4 0zM6 18a1 1 0 001-1v-2.065a8.935 8.935 0 00-2-.712V17a1 1 0 001 1z" /></svg>
                            </div>
                            <h3 className="text-gray-500 text-sm font-bold uppercase tracking-wider">Total Mata Kuliah</h3>
                            <p className="text-4xl font-extrabold text-gray-800 mt-2">{stats.total_matkul}</p>
                            <Link href="#" className="text-emerald-600 text-sm mt-4 inline-flex items-center hover:underline">
                                Lihat Detail <svg className="w-4 h-4 ml-1" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7"></path></svg>
                            </Link>
                        </div>

                        <div className="bg-gradient-to-br from-emerald-600 to-green-700 p-6 rounded-2xl shadow-lg border border-emerald-500 text-white relative overflow-hidden">
                            <div className="absolute top-0 right-0 p-4 opacity-20">
                                <svg className="w-16 h-16 text-white" fill="currentColor" viewBox="0 0 20 20"><path d="M13 6a3 3 0 11-6 0 3 3 0 016 0zM18 8a2 2 0 11-4 0 2 2 0 014 0zM14 15a4 4 0 00-8 0v3h8v-3zM6 8a2 2 0 11-4 0 2 2 0 014 0zM16 18v-3a5.972 5.972 0 00-.75-2.906A3.005 3.005 0 0119 15v3h-3zM4.75 12.094A5.973 5.973 0 004 15v3H1v-3a3 3 0 013.75-2.906z" /></svg>
                            </div>
                            <h3 className="text-emerald-100 text-sm font-bold uppercase tracking-wider">Mahasiswa Bimbingan</h3>
                            <p className="text-4xl font-extrabold text-white mt-2">{stats.total_bimbingan}</p>
                            <Link href="#" className="text-white text-sm mt-4 inline-flex items-center hover:underline opacity-90">
                                Lihat Daftar <svg className="w-4 h-4 ml-1" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7"></path></svg>
                            </Link>
                        </div>

                        <div className="bg-white p-6 rounded-2xl shadow-lg border border-gray-100">
                            <h3 className="text-gray-500 text-sm font-bold uppercase tracking-wider">Jadwal Mengajar Hari Ini</h3>
                            <p className="text-4xl font-extrabold text-gray-800 mt-2">{stats.total_jadwal_hari_ini} <span className="text-lg font-normal text-gray-400">Kelas</span></p>
                            <Link href="#" className="text-emerald-600 text-sm mt-4 inline-flex items-center hover:underline">
                                Lihat Lengkap <svg className="w-4 h-4 ml-1" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7"></path></svg>
                            </Link>
                        </div>
                    </div>

                    {/* Teaching Schedule Table */}
                    <div className="bg-white rounded-2xl shadow-lg border border-gray-100 overflow-hidden">
                        <div className="p-6 border-b border-gray-100 flex justify-between items-center">
                            <h3 className="text-xl font-bold text-gray-800">Jadwal Mengajar Hari Ini</h3>
                            <span className="bg-emerald-100 text-emerald-800 text-xs font-bold px-3 py-1 rounded-full">Active</span>
                        </div>
                        <div className="overflow-x-auto">
                            <table className="w-full text-sm text-left text-gray-500">
                                <thead className="text-xs text-gray-700 uppercase bg-gray-50">
                                    <tr>
                                        <th className="px-6 py-4 font-bold">Mata Kuliah</th>
                                        <th className="px-6 py-4 font-bold">Kelas</th>
                                        <th className="px-6 py-4 font-bold">Waktu</th>
                                        <th className="px-6 py-4 font-bold">Ruang</th>
                                        <th className="px-6 py-4 font-bold text-center">Aksi</th>
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-gray-100">
                                    {todaySchedule.length > 0 ? (
                                        todaySchedule.map((item, idx) => (
                                            <tr key={idx} className="hover:bg-gray-50 transition-colors">
                                                <td className="px-6 py-4 font-bold text-gray-900">{item.mk_nama}</td>
                                                <td className="px-6 py-4">
                                                    <span className="bg-blue-100 text-blue-800 text-xs font-bold px-2 py-1 rounded">{item.kelas}</span>
                                                </td>
                                                <td className="px-6 py-4 font-medium text-gray-700">{item.waktu}</td>
                                                <td className="px-6 py-4 text-emerald-600 font-semibold">{item.ruang}</td>
                                                <td className="px-6 py-4 text-center">
                                                    <button className="text-white bg-emerald-600 hover:bg-emerald-700 font-medium rounded-lg text-xs px-3 py-2 transition-colors shadow-sm">
                                                        Input Absensi
                                                    </button>
                                                </td>
                                            </tr>
                                        ))
                                    ) : (
                                        <tr>
                                            <td colSpan="5" className="px-6 py-8 text-center text-gray-400 italic">
                                                Tidak ada jadwal mengajar hari ini.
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
