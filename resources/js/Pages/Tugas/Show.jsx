import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { Head, useForm } from '@inertiajs/react';

export default function Show({ auth, tugas, isDosen, mySubmission }) {
    const { data, setData, post, processing, errors } = useForm({
        file: null
    });

    const submitJawaban = (e) => {
        e.preventDefault();
        post(route('tugas.submit', tugas.id));
    };

    return (
        <AuthenticatedLayout
            user={auth.user}
            header={<h2 className="font-semibold text-xl text-gray-800 leading-tight">Detail Tugas</h2>}
        >
            <Head title={`Tugas: ${tugas.judul}`} />

            <div className="py-12">
                <div className="max-w-7xl mx-auto sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-3 gap-6">
                    {/* Kolom Kiri: Detail Soal */}
                    <div className="lg:col-span-2 space-y-6">
                        <div className="bg-white overflow-hidden shadow-sm sm:rounded-lg p-6">
                            <span className="bg-blue-100 text-blue-800 text-xs font-semibold px-2.5 py-0.5 rounded">
                                {tugas.mata_kuliah?.nama_mk}
                            </span>
                            <h3 className="text-2xl font-bold mt-2 text-gray-900">{tugas.judul}</h3>
                            <p className="text-gray-500 text-sm mb-4">Deadline: {new Date(tugas.deadline).toLocaleString("id-ID")}</p>

                            <hr className="my-4" />

                            <div className="prose max-w-none text-gray-800">
                                {tugas.deskripsi}
                            </div>
                        </div>

                        {/* Area Pengumpulan untuk Mahasiswa */}
                        {!isDosen && (
                            <div className="bg-white overflow-hidden shadow-sm sm:rounded-lg p-6">
                                <h4 className="text-lg font-bold mb-4">Pengumpulan Tugas</h4>
                                {mySubmission ? (
                                    <div className="bg-green-50 border border-green-200 rounded-md p-4">
                                        <div className="flex">
                                            <div className="flex-shrink-0">
                                                <svg className="h-5 w-5 text-green-400" viewBox="0 0 20 20" fill="currentColor">
                                                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                                                </svg>
                                            </div>
                                            <div className="ml-3">
                                                <h3 className="text-sm leading-5 font-medium text-green-800">
                                                    Sudah Dikumpulkan
                                                </h3>
                                                <div className="mt-2 text-sm leading-5 text-green-700">
                                                    <p>File: <a href={`/${mySubmission.file_path}`} target="_blank" className="underline font-bold">Lihat File</a></p>
                                                    <p>Waktu: {new Date(mySubmission.submitted_at).toLocaleString("id-ID")}</p>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                ) : (
                                    <form onSubmit={submitJawaban} className="space-y-4">
                                        <div>
                                            <label className="block font-medium text-sm text-gray-700">Upload Jawaban (PDF/DOCX - Max 5MB)</label>
                                            <input
                                                type="file"
                                                onChange={(e) => setData('file', e.target.files[0])}
                                                className="mt-1 block w-full text-sm text-gray-500
                                                    file:mr-4 file:py-2 file:px-4
                                                    file:rounded-full file:border-0
                                                    file:text-sm file:font-semibold
                                                    file:bg-blue-50 file:text-blue-700
                                                    hover:file:bg-blue-100"
                                            />
                                            {errors.file && <p className="text-red-500 text-xs mt-1">{errors.file}</p>}
                                        </div>
                                        <button
                                            type="submit"
                                            disabled={processing}
                                            className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:opacity-50"
                                        >
                                            Upload & Kumpulkan
                                        </button>
                                    </form>
                                )}
                            </div>
                        )}
                    </div>

                    {/* Kolom Kanan: List Pengumpulan (Hanya Dosen) */}
                    {isDosen && (
                        <div className="bg-white overflow-hidden shadow-sm sm:rounded-lg p-6 h-fit">
                            <h4 className="text-lg font-bold mb-4">Mahasiswa yang Mengumpulkan ({tugas.submissions?.length || 0})</h4>
                            <ul className="divide-y divide-gray-200">
                                {tugas.submissions && tugas.submissions.map((sub) => (
                                    <li key={sub.id} className="py-3">
                                        <div className="flex justify-between items-center">
                                            <div>
                                                <p className="text-sm font-medium text-gray-900">{sub.mahasiswa?.nama || sub.mahasiswa_nim}</p>
                                                <p className="text-xs text-gray-500">{new Date(sub.submitted_at).toLocaleString("id-ID")}</p>
                                            </div>
                                            <a
                                                href={`/${sub.file_path}`}
                                                target="_blank"
                                                className="text-blue-600 hover:text-blue-800 text-xs font-bold border border-blue-600 px-2 py-1 rounded"
                                            >
                                                Download
                                            </a>
                                        </div>
                                    </li>
                                ))}
                                {(!tugas.submissions || tugas.submissions.length === 0) && (
                                    <li className="text-gray-500 text-sm italic">Belum ada yang mengumpulkan.</li>
                                )}
                            </ul>
                        </div>
                    )}
                </div>
            </div>
        </AuthenticatedLayout>
    );
}
