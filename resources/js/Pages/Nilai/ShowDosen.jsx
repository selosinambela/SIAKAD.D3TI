import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { Head, useForm } from '@inertiajs/react';
import { useState } from 'react';

export default function ShowDosen({ auth, mataKuliah, students }) {
    // Transform initial data for form state
    const initialData = {};
    students.forEach(student => {
        // Find existing score for this student & MK
        const existingScore = student.nilai.find(n => n.mata_kuliah_id === mataKuliah.id);
        initialData[student.nim] = {
            tugas: existingScore?.tugas ?? '', // Assuming JSON/multiple columns or just simplified logic
            uts: existingScore?.uts ?? '',
            uas: existingScore?.nilai ?? '', // Mapping 'nilai' to UAS for now as per controller simplicity
        };
    });

    const { data, setData, post, processing, errors, recentlySuccessful } = useForm({
        mata_kuliah_id: mataKuliah.id,
        nilai_data: initialData
    });

    const handleScoreChange = (nim, type, value) => {
        setData('nilai_data', {
            ...data.nilai_data,
            [nim]: {
                ...data.nilai_data[nim],
                [type]: value
            }
        });
    };

    const submit = (e) => {
        e.preventDefault();
        post(route('nilai.store'));
    };

    return (
        <AuthenticatedLayout
            user={auth.user}
            header={<h2 className="font-semibold text-xl text-gray-800 leading-tight">Input Nilai: {mataKuliah.nama_mk} ({mataKuliah.kode_mk})</h2>}
        >
            <Head title={`Input Nilai - ${mataKuliah.nama_mk}`} />

            <div className="py-12">
                <div className="max-w-7xl mx-auto sm:px-6 lg:px-8">
                    <div className="bg-white overflow-hidden shadow-sm sm:rounded-lg">
                        <div className="p-6 text-gray-900">
                            <form onSubmit={submit}>
                                <div className="flex justify-between items-center mb-6">
                                    <div>
                                        <h3 className="text-lg font-bold text-gray-800">Daftar Mahasiswa</h3>
                                        <p className="text-sm text-gray-500">Silakan input nilai Tugas, UTS, dan UAS.</p>
                                    </div>
                                    <button
                                        type="submit"
                                        disabled={processing}
                                        className="bg-green-600 text-white px-6 py-2 rounded-lg font-bold shadow hover:bg-green-700 transition disabled:opacity-50 flex items-center"
                                    >
                                        {processing ? (
                                            <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                                                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                                                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                                            </svg>
                                        ) : null}
                                        Simpan Nilai
                                    </button>
                                </div>

                                {recentlySuccessful && (
                                    <div className="mb-4 bg-green-100 border border-green-400 text-green-700 px-4 py-3 rounded relative">
                                        <strong className="font-bold">Berhasil!</strong>
                                        <span className="block sm:inline"> Data nilai telah disimpan.</span>
                                    </div>
                                )}

                                <div className="overflow-x-auto border rounded-lg">
                                    <table className="min-w-full divide-y divide-gray-200">
                                        <thead className="bg-gray-50">
                                            <tr>
                                                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider w-10">No</th>
                                                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">NIM</th>
                                                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Nama Mahasiswa</th>
                                                <th className="px-6 py-3 text-center text-xs font-medium text-gray-500 uppercase tracking-wider w-32">Tugas (30%)</th>
                                                <th className="px-6 py-3 text-center text-xs font-medium text-gray-500 uppercase tracking-wider w-32">UTS (30%)</th>
                                                <th className="px-6 py-3 text-center text-xs font-medium text-gray-500 uppercase tracking-wider w-32">UAS (40%)</th>
                                                <th className="px-6 py-3 text-center text-xs font-medium text-gray-500 uppercase tracking-wider w-24">Grade</th>
                                            </tr>
                                        </thead>
                                        <tbody className="bg-white divide-y divide-gray-200">
                                            {students.map((student, index) => {
                                                const scores = data.nilai_data[student.nim] || {};
                                                // Simple calculation simulation
                                                const finalScore = (Number(scores.tugas || 0) * 0.3) + (Number(scores.uts || 0) * 0.3) + (Number(scores.uas || 0) * 0.4);
                                                let grade = 'E';
                                                if (finalScore >= 80) grade = 'A';
                                                else if (finalScore >= 70) grade = 'B';
                                                else if (finalScore >= 60) grade = 'C';
                                                else if (finalScore >= 50) grade = 'D';

                                                return (
                                                    <tr key={student.nim} className="hover:bg-gray-50 transition">
                                                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{index + 1}</td>
                                                        <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">{student.nim}</td>
                                                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-700">{student.nama}</td>
                                                        <td className="px-6 py-4 whitespace-nowrap">
                                                            <input
                                                                type="number"
                                                                min="0"
                                                                max="100"
                                                                className="w-full text-center border-gray-300 rounded-md shadow-sm focus:border-green-500 focus:ring focus:ring-green-200 focus:ring-opacity-50"
                                                                value={scores.tugas}
                                                                onChange={(e) => handleScoreChange(student.nim, 'tugas', e.target.value)}
                                                                placeholder="0"
                                                            />
                                                        </td>
                                                        <td className="px-6 py-4 whitespace-nowrap">
                                                            <input
                                                                type="number"
                                                                min="0"
                                                                max="100"
                                                                className="w-full text-center border-gray-300 rounded-md shadow-sm focus:border-green-500 focus:ring focus:ring-green-200 focus:ring-opacity-50"
                                                                value={scores.uts}
                                                                onChange={(e) => handleScoreChange(student.nim, 'uts', e.target.value)}
                                                                placeholder="0"
                                                            />
                                                        </td>
                                                        <td className="px-6 py-4 whitespace-nowrap">
                                                            <input
                                                                type="number"
                                                                min="0"
                                                                max="100"
                                                                className="w-full text-center border-gray-300 rounded-md shadow-sm focus:border-green-500 focus:ring focus:ring-green-200 focus:ring-opacity-50"
                                                                value={scores.uas}
                                                                onChange={(e) => handleScoreChange(student.nim, 'uas', e.target.value)}
                                                                placeholder="0"
                                                            />
                                                        </td>
                                                        <td className="px-6 py-4 whitespace-nowrap text-center">
                                                            <span className={`px-3 py-1 inline-flex text-xs leading-5 font-bold rounded-full 
                                                                ${grade === 'A' ? 'bg-green-100 text-green-800' :
                                                                    grade === 'B' ? 'bg-blue-100 text-blue-800' :
                                                                        grade === 'C' ? 'bg-yellow-100 text-yellow-800' :
                                                                            grade === 'D' ? 'bg-orange-100 text-orange-800' : 'bg-red-100 text-red-800'}`}>
                                                                {grade}
                                                            </span>
                                                        </td>
                                                    </tr>
                                                );
                                            })}
                                        </tbody>
                                    </table>
                                </div>
                            </form>
                        </div>
                    </div>
                </div>
            </div>
        </AuthenticatedLayout>
    );
}
