import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { Head, Link } from '@inertiajs/react';

export default function OrangTua({ auth, student }) {
    if (!student) {
        return (
            <AuthenticatedLayout
                user={auth.user}
                header={<h2 className="font-semibold text-xl text-gray-800 leading-tight">Dashboard Orang Tua</h2>}
            >
                <Head title="Dashboard Orang Tua" />
                <div className="py-12">
                    <div className="max-w-7xl mx-auto sm:px-6 lg:px-8">
                        <div className="bg-white p-6 rounded-lg shadow-sm border border-orange-200 bg-orange-50 text-orange-800">
                            <strong>Belum ada Mahasiswa yang terhubung.</strong>
                            <p>Silakan hubungi pihak Prodi untuk menautkan akun Anda dengan data Mahasiswa.</p>
                        </div>
                    </div>
                </div>
            </AuthenticatedLayout>
        );
    }

    return (
        <AuthenticatedLayout
            user={auth.user}
            header={<h2 className="font-semibold text-xl text-gray-800 leading-tight">Dashboard Orang Tua</h2>}
        >
            <Head title="Dashboard Orang Tua" />

            <div className="py-12">
                <div className="max-w-7xl mx-auto sm:px-6 lg:px-8">

                    <div className="bg-white p-6 rounded-lg shadow-sm mb-6 border-l-4 border-emerald-500">
                        <h3 className="text-lg font-bold mb-2 text-gray-800">Informasi Mahasiswa</h3>
                        <div className="flex items-start">
                            <div className="w-16 h-16 bg-emerald-100 rounded-full flex items-center justify-center text-3xl mr-4 shadow-sm">
                                🎓
                            </div>
                            <div>
                                <h4 className="text-xl font-bold text-gray-900">{student.nama}</h4>
                                <p className="text-gray-600 font-medium">NIM: {student.nim}</p>
                                <p className="text-emerald-700 font-semibold">{student.prodi}</p>
                            </div>
                        </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div className="bg-white rounded-lg shadow-sm overflow-hidden border border-gray-100">
                            <div className="p-4 bg-gray-50 border-b border-gray-100">
                                <h4 className="font-bold text-gray-700">Akademik Terkini</h4>
                            </div>
                            <div className="p-4 space-y-4">
                                <div className="flex justify-between items-center border-b border-gray-100 pb-2">
                                    <span className="text-gray-600">IPK Semester Ini (Estimasi)</span>
                                    <span className="font-bold text-lg text-emerald-600">{student.ipk}</span>
                                </div>
                                <div className="flex justify-between items-center border-b border-gray-100 pb-2">
                                    <span className="text-gray-600">Total SKS Diambil</span>
                                    <span className="font-bold text-lg text-blue-600">{student.sks}</span>
                                </div>
                                <div className="flex justify-between items-center">
                                    <span className="text-gray-600">Status Akademik</span>
                                    <span className="bg-green-100 text-green-700 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wide">{student.status}</span>
                                </div>
                            </div>
                        </div>

                        <div className="bg-white rounded-lg shadow-sm overflow-hidden border border-gray-100">
                            <div className="p-4 bg-gray-50 border-b border-gray-100">
                                <h4 className="font-bold text-gray-700">Kehadiran (Semester Ini)</h4>
                            </div>
                            <div className="p-4">
                                <div className="flex justify-between text-sm mb-2">
                                    <span className="text-gray-600 font-medium">Persentase Hadir</span>
                                    <span className={`font-bold ${student.attendance >= 75 ? 'text-green-600' : 'text-red-500'}`}>{student.attendance}%</span>
                                </div>
                                <div className="w-full bg-gray-200 rounded-full h-2.5">
                                    <div className={`h-2.5 rounded-full ${student.attendance >= 75 ? 'bg-green-500' : 'bg-red-500'}`} style={{ width: `${student.attendance}%` }}></div>
                                </div>
                                <p className="text-xs text-gray-400 mt-4 italic">Updated via Sistem Absensi</p>
                            </div>
                        </div>
                    </div>

                </div>
            </div>
        </AuthenticatedLayout>
    );
}
