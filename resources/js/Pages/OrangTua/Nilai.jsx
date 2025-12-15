import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { Head } from '@inertiajs/react';

export default function Nilai({ auth, mahasiswa, nilai }) {
    // Calculate Grade Helper (Same as Controller logic for consistency)
    const getGrade = (n) => {
        if (n >= 85) return 'A';
        if (n >= 80) return 'B+';
        if (n >= 75) return 'B';
        if (n >= 70) return 'C+';
        if (n >= 60) return 'C';
        if (n >= 50) return 'D';
        return 'E';
    };

    return (
        <AuthenticatedLayout
            user={auth.user}
            header={<h2 className="font-semibold text-xl text-gray-800 leading-tight">Monitoring Nilai Mahasiswa</h2>}
        >
            <Head title="Monitoring Nilai" />

            <div className="py-12">
                <div className="max-w-7xl mx-auto sm:px-6 lg:px-8">
                    <div className="bg-white overflow-hidden shadow-sm sm:rounded-lg">
                        <div className="p-6 text-gray-900">
                            <h3 className="text-lg font-bold mb-4">Daftar Nilai Semester Ini</h3>
                            <div className="overflow-x-auto">
                                <table className="min-w-full divide-y divide-gray-200 border">
                                    <thead className="bg-gray-50">
                                        <tr>
                                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Mata Kuliah</th>
                                            <th className="px-6 py-3 text-center text-xs font-medium text-gray-500 uppercase tracking-wider">SKS</th>
                                            <th className="px-6 py-3 text-center text-xs font-medium text-gray-500 uppercase tracking-wider">Tugas</th>
                                            <th className="px-6 py-3 text-center text-xs font-medium text-gray-500 uppercase tracking-wider">UTS</th>
                                            <th className="px-6 py-3 text-center text-xs font-medium text-gray-500 uppercase tracking-wider">UAS</th>
                                            <th className="px-6 py-3 text-center text-xs font-medium text-gray-500 uppercase tracking-wider">Nilai Akhir</th>
                                            <th className="px-6 py-3 text-center text-xs font-medium text-gray-500 uppercase tracking-wider">Grade</th>
                                        </tr>
                                    </thead>
                                    <tbody className="bg-white divide-y divide-gray-200">
                                        {nilai.length > 0 ? (
                                            nilai.map((item, index) => {
                                                const nilaiAkhir = (item.nilai['Tugas'] * 0.3) + (item.nilai['UTS'] * 0.3) + (item.nilai['UAS'] * 0.4);
                                                const grade = getGrade(nilaiAkhir);
                                                return (
                                                    <tr key={index}>
                                                        <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">{item.mata_kuliah.nama_mk}</td>
                                                        <td className="px-6 py-4 whitespace-nowrap text-sm text-center text-gray-500">{item.mata_kuliah.sks}</td>
                                                        <td className="px-6 py-4 whitespace-nowrap text-sm text-center text-gray-500">{item.nilai['Tugas'] || 0}</td>
                                                        <td className="px-6 py-4 whitespace-nowrap text-sm text-center text-gray-500">{item.nilai['UTS'] || 0}</td>
                                                        <td className="px-6 py-4 whitespace-nowrap text-sm text-center text-gray-500">{item.nilai['UAS'] || 0}</td>
                                                        <td className="px-6 py-4 whitespace-nowrap text-sm text-center font-bold text-gray-900">{nilaiAkhir.toFixed(2)}</td>
                                                        <td className="px-6 py-4 whitespace-nowrap text-center">
                                                            <span className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full ${grade === 'A' ? 'bg-green-100 text-green-800' : 'bg-yellow-100 text-yellow-800'}`}>
                                                                {grade}
                                                            </span>
                                                        </td>
                                                    </tr>
                                                );
                                            })
                                        ) : (
                                            <tr>
                                                <td colSpan="7" className="px-6 py-4 text-center text-gray-500">Belum ada data nilai.</td>
                                            </tr>
                                        )}
                                    </tbody>
                                </table>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </AuthenticatedLayout>
    );
}
