import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { Head, useForm } from '@inertiajs/react';
import { useState } from 'react';

export default function Show({ auth, mataKuliah, students }) {
    // Transform students data to form initial state
    const initialData = {};
    students.forEach(s => {
        const nilaiArr = s.nilai || [];
        const tugas = nilaiArr.find(n => n.jenis_nilai === 'Tugas')?.nilai || '';
        const uts = nilaiArr.find(n => n.jenis_nilai === 'UTS')?.nilai || '';
        const uas = nilaiArr.find(n => n.jenis_nilai === 'UAS')?.nilai || '';

        initialData[s.nim] = { tugas, uts, uas };
    });

    const { data, setData, post, processing, hasErrors } = useForm({
        mata_kuliah_id: mataKuliah.id,
        nilai_data: initialData
    });

    const handleChange = (nim, field, value) => {
        setData('nilai_data', {
            ...data.nilai_data,
            [nim]: {
                ...data.nilai_data[nim],
                [field]: value
            }
        });
    };

    const submit = (e) => {
        e.preventDefault();
        post(route('nilai.store'), {
            preserveScroll: true
        });
    };

    return (
        <AuthenticatedLayout
            user={auth.user}
            header={<h2 className="font-semibold text-xl text-gray-800 leading-tight">Input Nilai: {mataKuliah.nama_mk}</h2>}
        >
            <Head title={`Nilai - ${mataKuliah.nama_mk}`} />

            <div className="py-12">
                <div className="max-w-7xl mx-auto sm:px-6 lg:px-8">
                    <div className="bg-white overflow-hidden shadow-sm sm:rounded-lg p-6">
                        <form onSubmit={submit}>
                            <div className="overflow-x-auto">
                                <table className="w-full text-sm text-left text-gray-500">
                                    <thead className="text-xs text-gray-700 uppercase bg-gray-50">
                                        <tr>
                                            <th className="px-6 py-3">NIM</th>
                                            <th className="px-6 py-3">Nama Mahasiswa</th>
                                            <th className="px-6 py-3 w-32">Tugas (30%)</th>
                                            <th className="px-6 py-3 w-32">UTS (30%)</th>
                                            <th className="px-6 py-3 w-32">UAS (40%)</th>
                                            <th className="px-6 py-3">Prediksi Akhir</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        {students.map((student) => {
                                            const scores = data.nilai_data[student.nim] || { tugas: 0, uts: 0, uas: 0 };
                                            const akhir = (scores.tugas * 0.3) + (scores.uts * 0.3) + (scores.uas * 0.4);

                                            // Simple grade formatting
                                            let grade = 'E';
                                            if (akhir >= 85) grade = 'A';
                                            else if (akhir >= 80) grade = 'B+';
                                            else if (akhir >= 75) grade = 'B';
                                            else if (akhir >= 70) grade = 'C+';
                                            else if (akhir >= 60) grade = 'C';
                                            else if (akhir >= 50) grade = 'D';

                                            return (
                                                <tr key={student.nim} className="bg-white border-b hover:bg-gray-50">
                                                    <td className="px-6 py-4 font-medium text-gray-900">{student.nim}</td>
                                                    <td className="px-6 py-4">{student.nama}</td>
                                                    <td className="px-6 py-4">
                                                        <input
                                                            type="number" min="0" max="100"
                                                            className="w-full border-gray-300 rounded-md shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm"
                                                            value={scores.tugas}
                                                            onChange={(e) => handleChange(student.nim, 'tugas', e.target.value)}
                                                        />
                                                    </td>
                                                    <td className="px-6 py-4">
                                                        <input
                                                            type="number" min="0" max="100"
                                                            className="w-full border-gray-300 rounded-md shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm"
                                                            value={scores.uts}
                                                            onChange={(e) => handleChange(student.nim, 'uts', e.target.value)}
                                                        />
                                                    </td>
                                                    <td className="px-6 py-4">
                                                        <input
                                                            type="number" min="0" max="100"
                                                            className="w-full border-gray-300 rounded-md shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm"
                                                            value={scores.uas}
                                                            onChange={(e) => handleChange(student.nim, 'uas', e.target.value)}
                                                        />
                                                    </td>
                                                    <td className="px-6 py-4 font-bold text-gray-900">
                                                        {akhir.toFixed(1)} ({grade})
                                                    </td>
                                                </tr>
                                            );
                                        })}
                                        {students.length === 0 && (
                                            <tr>
                                                <td colSpan="6" className="px-6 py-4 text-center text-gray-500">
                                                    Belum ada mahasiswa yang mengambil mata kuliah ini (KRS disetujui).
                                                </td>
                                            </tr>
                                        )}
                                    </tbody>
                                </table>
                            </div>

                            <div className="mt-6 flex justify-end">
                                <button
                                    type="submit"
                                    disabled={processing}
                                    className="px-6 py-3 bg-green-600 text-white font-bold rounded-lg hover:bg-green-700 shadow-lg transition disabled:opacity-50"
                                >
                                    Simpan Semua Nilai
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            </div>
        </AuthenticatedLayout>
    );
}
