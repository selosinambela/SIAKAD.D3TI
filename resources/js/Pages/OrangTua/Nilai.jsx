import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { Head } from '@inertiajs/react';

export default function Nilai({ auth, mahasiswa, nilai }) {
    if (!mahasiswa) {
        return (
            <AuthenticatedLayout
                user={auth.user}
                header={<h2 className="font-semibold text-xl text-gray-800 leading-tight">Monitoring Nilai</h2>}
            >
                <Head title="Monitoring Nilai" />
                <div className="py-12">
                    <div className="max-w-7xl mx-auto sm:px-6 lg:px-8">
                        <div className="bg-yellow-50 border-l-4 border-yellow-400 p-4">
                            <p className="text-yellow-700">Belum ada data mahasiswa yang terhubung.</p>
                        </div>
                    </div>
                </div>
            </AuthenticatedLayout>
        );
    }

    return (
        <AuthenticatedLayout
            user={auth.user}
            header={<h2 className="font-semibold text-xl text-gray-800 leading-tight">Monitoring Nilai</h2>}
        >
            <Head title="Monitoring Nilai" />

            <div className="py-12">
                <div className="max-w-7xl mx-auto sm:px-6 lg:px-8">
                    <div className="bg-white overflow-hidden shadow-sm sm:rounded-lg mb-6">
                        <div className="p-6 text-gray-900 border-b border-gray-200">
                            <h3 className="text-lg font-bold text-gray-800">Transkrip Nilai Sementara: {mahasiswa.nama}</h3>
                            <p className="text-sm text-gray-500">NIM: {mahasiswa.nim}</p>
                        </div>
                    </div>

                    <div className="bg-white overflow-hidden shadow-sm sm:rounded-lg">
                        <div className="p-6 text-gray-900">
                            {nilai && nilai.length > 0 ? (
                                <div className="overflow-x-auto">
                                    <table className="min-w-full divide-y divide-gray-200">
                                        <thead className="bg-gray-50">
                                            <tr>
                                                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Mata Kuliah</th>
                                                <th className="px-6 py-3 text-center text-xs font-medium text-gray-500 uppercase tracking-wider">Tugas</th>
                                                <th className="px-6 py-3 text-center text-xs font-medium text-gray-500 uppercase tracking-wider">UTS</th>
                                                <th className="px-6 py-3 text-center text-xs font-medium text-gray-500 uppercase tracking-wider">UAS</th>
                                                <th className="px-6 py-3 text-center text-xs font-medium text-gray-500 uppercase tracking-wider">Akhir</th>
                                                <th className="px-6 py-3 text-center text-xs font-medium text-gray-500 uppercase tracking-wider">Grade</th>
                                            </tr>
                                        </thead>
                                        <tbody className="bg-white divide-y divide-gray-200">
                                            {nilai.map((n, idx) => {
                                                // Calculate Grade if missing
                                                const tugas = parseFloat(n.nilai_tugas || 0);
                                                const uts = parseFloat(n.nilai_uts || 0);
                                                const uas = parseFloat(n.nilai_uas || 0);

                                                // Assuming logic: 30% Tugas, 30% UTS, 40% UAS
                                                const akhir = (tugas * 0.3) + (uts * 0.3) + (uas * 0.4);

                                                let grade = 'E';
                                                if (akhir >= 85) grade = 'A';
                                                else if (akhir >= 80) grade = 'B+';
                                                else if (akhir >= 75) grade = 'B';
                                                else if (akhir >= 70) grade = 'C+';
                                                else if (akhir >= 60) grade = 'C';
                                                else if (akhir >= 50) grade = 'D';

                                                return (
                                                    <tr key={n.id || idx}>
                                                        <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                                                            {n.mata_kuliah?.nama_mk || '-'} <br />
                                                            <span className="text-xs text-gray-500">{n.mata_kuliah?.kode_mk}</span>
                                                        </td>
                                                        <td className="px-6 py-4 whitespace-nowrap text-sm text-center text-gray-700">{n.nilai_tugas || 0}</td>
                                                        <td className="px-6 py-4 whitespace-nowrap text-sm text-center text-gray-700">{n.nilai_uts || 0}</td>
                                                        <td className="px-6 py-4 whitespace-nowrap text-sm text-center text-gray-700">{n.nilai_uas || 0}</td>
                                                        <td className="px-6 py-4 whitespace-nowrap text-sm text-center font-bold text-gray-900">{akhir.toFixed(2)}</td>
                                                        <td className="px-6 py-4 whitespace-nowrap text-center">
                                                            <span className={`px-2 inline-flex text-xs leading-5 font-bold rounded-full 
                                                                ${grade === 'A' ? 'bg-green-100 text-green-800' :
                                                                    grade.startsWith('B') ? 'bg-blue-100 text-blue-800' :
                                                                        grade.startsWith('C') ? 'bg-yellow-100 text-yellow-800' : 'bg-red-100 text-red-800'}`}>
                                                                {grade}
                                                            </span>
                                                        </td>
                                                    </tr>
                                                );
                                            })}
                                        </tbody>
                                    </table>
                                </div>
                            ) : (
                                <p className="text-gray-500 text-center py-4">Belum ada data nilai.</p>
                            )}
                        </div>
                    </div>
                </div>
            </div>
        </AuthenticatedLayout>
    );
}
