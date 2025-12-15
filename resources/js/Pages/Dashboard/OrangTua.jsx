import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { Head, Link } from '@inertiajs/react';

export default function OrangTua({ auth, students }) {
    return (
        <AuthenticatedLayout
            user={auth.user}
            header={<h2 className="font-semibold text-xl text-gray-800 leading-tight">Dashboard Orang Tua</h2>}
        >
            <Head title="Dashboard Orang Tua" />

            <div className="bg-white p-6 rounded-lg shadow-sm mb-6">
                <h3 className="text-lg font-bold mb-2">Informasi Mahasiswa</h3>
                <div className="flex items-start">
                    <div className="w-16 h-16 bg-gray-200 rounded-full flex items-center justify-center text-2xl mr-4">
                        👤
                    </div>
                    <div>
                        <h4 className="text-xl font-semibold">Ahmad Dani</h4>
                        <p className="text-gray-600">NIM: 220512044</p>
                        <p className="text-gray-600">D3 Teknik Informatika</p>
                    </div>
                </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="bg-white rounded-lg shadow-sm overflow-hidden">
                    <div className="p-4 bg-gray-50 border-b border-gray-100">
                        <h4 className="font-bold text-gray-700">Akademik Terkini</h4>
                    </div>
                    <div className="p-4 space-y-4">
                        <div className="flex justify-between items-center border-b pb-2">
                            <span className="text-gray-600">IPK Semester Ini</span>
                            <span className="font-bold text-lg text-blue-600">3.75</span>
                        </div>
                        <div className="flex justify-between items-center border-b pb-2">
                            <span className="text-gray-600">Total SKS Diambil</span>
                            <span className="font-bold text-lg text-blue-600">22</span>
                        </div>
                        <div className="flex justify-between items-center">
                            <span className="text-gray-600">Status Akademik</span>
                            <span className="bg-green-100 text-green-600 px-2 py-1 rounded text-xs font-bold uppercase">Aktif</span>
                        </div>
                    </div>
                </div>

                <div className="bg-white rounded-lg shadow-sm overflow-hidden">
                    <div className="p-4 bg-gray-50 border-b border-gray-100">
                        <h4 className="font-bold text-gray-700">Kehadiran (Bulan Ini)</h4>
                    </div>
                    <div className="p-4">
                        <div className="flex justify-between text-sm mb-2">
                            <span>Hadir</span>
                            <span className="font-bold text-green-600">92%</span>
                        </div>
                        <div className="w-full bg-gray-200 rounded-full h-2.5 dark:bg-gray-700">
                            <div className="bg-green-600 h-2.5 rounded-full" style={{ width: '92%' }}></div>
                        </div>
                        <p className="text-xs text-gray-500 mt-4">Terakhir update: 12 Dec 2025</p>
                    </div>
                </div>
            </div>
        </AuthenticatedLayout>
    );
}
