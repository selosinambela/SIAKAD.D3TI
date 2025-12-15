import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { Head, useForm } from '@inertiajs/react';

export default function Approval({ auth, pendingKrs }) {
    const { post, processing } = useForm();

    const handleAction = (krsId, action) => {
        if (confirm(`Apakah Anda yakin ingin ${action === 'approve' ? 'MENYETUJUI' : 'MENOLAK'} KRS ini?`)) {
            post(route('krs.approve', { id: krsId, action: action }));
        }
    };

    return (
        <AuthenticatedLayout
            user={auth.user}
            header={<h2 className="font-semibold text-xl text-gray-800 leading-tight">Persetujuan KRS</h2>}
        >
            <Head title="Approval KRS" />

            <div className="bg-white overflow-hidden shadow-sm sm:rounded-lg p-6">
                <h3 className="text-lg font-bold mb-4">Daftar Pengajuan KRS Mahasiswa</h3>

                {pendingKrs.length === 0 ? (
                    <p className="text-gray-500 italic">Tidak ada pengajuan KRS yang pending.</p>
                ) : (
                    <div className="overflow-x-auto">
                        <table className="min-w-full text-sm text-left text-gray-500">
                            <thead className="text-xs text-gray-700 uppercase bg-gray-50">
                                <tr>
                                    <th className="px-6 py-3">NIM</th>
                                    <th className="px-6 py-3">Nama Mahasiswa</th>
                                    <th className="px-6 py-3">Semester</th>
                                    <th className="px-6 py-3">Total SKS</th>
                                    <th className="px-6 py-3">Jumlah Matkul</th>
                                    <th className="px-6 py-3 text-center">Aksi</th>
                                </tr>
                            </thead>
                            <tbody>
                                {pendingKrs.map((item) => (
                                    <tr key={item.id} className="bg-white border-b hover:bg-gray-50">
                                        <td className="px-6 py-4">{item.mahasiswa_nim}</td>
                                        <td className="px-6 py-4 font-medium text-gray-900">{item.mahasiswa?.nama || 'Unknown'}</td>
                                        <td className="px-6 py-4">{item.semester}</td>
                                        <td className="px-6 py-4">
                                            {item.mata_kuliah?.reduce((sum, mk) => sum + mk.sks, 0) || 0}
                                        </td>
                                        <td className="px-6 py-4">{item.mata_kuliah?.length || 0}</td>
                                        <td className="px-6 py-4 text-center space-x-2">
                                            <button
                                                onClick={() => handleAction(item.id, 'approve')}
                                                disabled={processing}
                                                className="inline-flex items-center px-3 py-1 bg-green-600 border border-transparent rounded-md font-semibold text-xs text-white uppercase tracking-widest hover:bg-green-700 active:bg-green-900 focus:outline-none focus:border-green-900 focus:ring ring-green-300 disabled:opacity-25 transition ease-in-out duration-150"
                                            >
                                                Setujui
                                            </button>
                                            <button
                                                onClick={() => handleAction(item.id, 'reject')}
                                                disabled={processing}
                                                className="inline-flex items-center px-3 py-1 bg-red-600 border border-transparent rounded-md font-semibold text-xs text-white uppercase tracking-widest hover:bg-red-700 active:bg-red-900 focus:outline-none focus:border-red-900 focus:ring ring-red-300 disabled:opacity-25 transition ease-in-out duration-150"
                                            >
                                                Tolak
                                            </button>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                )}
            </div>
        </AuthenticatedLayout>
    );
}
