import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { Head, useForm } from '@inertiajs/react';

export default function IndexMahasiswa({ auth, tugas }) {
    const { data, setData, post, processing, reset } = useForm({
        file: null,
    });

    const submitTugas = (e, tugasId) => {
        e.preventDefault();
        post(route('tugas.submit', tugasId), {
            onSuccess: () => reset(),
        });
    };

    return (
        <AuthenticatedLayout
            user={auth.user}
            header={<h2 className="font-semibold text-xl text-emerald-800 leading-tight">Daftar Tugas & Quiz</h2>}
        >
            <Head title="Tugas" />

            <div className="py-12">
                <div className="max-w-7xl mx-auto sm:px-6 lg:px-8 space-y-6">
                    {tugas.map((item) => (
                        <div key={item.id} className="bg-white overflow-hidden shadow-lg sm:rounded-lg border-l-4 border-emerald-500">
                            <div className="p-6">
                                <div className="flex justify-between items-start">
                                    <div>
                                        <h3 className="text-lg font-bold text-gray-900">{item.judul}</h3>
                                        <p className="text-sm text-emerald-600 font-medium">{item.mata_kuliah.nama_mk}</p>
                                        <p className="mt-2 text-gray-600">{item.deskripsi}</p>
                                    </div>
                                    <div className="text-right">
                                        <span className="px-3 py-1 bg-red-100 text-red-800 rounded-full text-xs font-semibold">
                                            Deadline: {new Date(item.deadline).toLocaleDateString()}
                                        </span>
                                    </div>
                                </div>

                                <div className="mt-6 border-t pt-4">
                                    {item.submissions.length > 0 ? (
                                        <div className="flex items-center text-green-600">
                                            <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path></svg>
                                            <span className="font-medium">Sudah Dikumpulkan</span>
                                        </div>
                                    ) : (
                                        <form onSubmit={(e) => submitTugas(e, item.id)} className="flex items-center space-x-4">
                                            <input
                                                type="file"
                                                className="block w-full text-sm text-gray-500 file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-emerald-50 file:text-emerald-700 hover:file:bg-emerald-100"
                                                onChange={e => setData('file', e.target.files[0])}
                                            />
                                            <button
                                                type="submit"
                                                disabled={processing}
                                                className="bg-emerald-600 text-white px-4 py-2 rounded-lg hover:bg-emerald-700 transition disabled:opacity-50"
                                            >
                                                Upload Jawaban
                                            </button>
                                        </form>
                                    )}
                                </div>
                            </div>
                        </div>
                    ))}

                    {tugas.length === 0 && (
                        <div className="text-center py-12 text-gray-500 bg-white rounded-lg shadow">
                            Belum ada tugas yang diberikan.
                        </div>
                    )}
                </div>
            </div>
        </AuthenticatedLayout>
    );
}
