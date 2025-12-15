import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { Head, useForm } from '@inertiajs/react';

export default function Create({ auth, mataKuliah }) {
    const { data, setData, post, processing, errors } = useForm({
        judul: '',
        deskripsi: '',
        mata_kuliah_id: mataKuliah.length > 0 ? mataKuliah[0].id : '',
        deadline: ''
    });

    const submit = (e) => {
        e.preventDefault();
        post(route('tugas.store'));
    };

    return (
        <AuthenticatedLayout
            user={auth.user}
            header={<h2 className="font-semibold text-xl text-gray-800 leading-tight">Buat Tugas Baru</h2>}
        >
            <Head title="Buat Tugas" />

            <div className="py-12">
                <div className="max-w-2xl mx-auto sm:px-6 lg:px-8">
                    <div className="bg-white overflow-hidden shadow-sm sm:rounded-lg p-6">
                        <form onSubmit={submit} className="space-y-6">
                            <div>
                                <label className="block font-medium text-sm text-gray-700">Mata Kuliah</label>
                                <select
                                    className="border-gray-300 focus:border-indigo-500 focus:ring-indigo-500 rounded-md shadow-sm w-full mt-1"
                                    value={data.mata_kuliah_id}
                                    onChange={(e) => setData('mata_kuliah_id', e.target.value)}
                                >
                                    {mataKuliah.map((mk) => (
                                        <option key={mk.id} value={mk.id}>{mk.nama_mk} ({mk.kode_mk})</option>
                                    ))}
                                </select>
                            </div>

                            <div>
                                <label className="block font-medium text-sm text-gray-700">Judul Tugas</label>
                                <input
                                    type="text"
                                    className="border-gray-300 focus:border-indigo-500 focus:ring-indigo-500 rounded-md shadow-sm w-full mt-1"
                                    value={data.judul}
                                    onChange={(e) => setData('judul', e.target.value)}
                                    placeholder="Contoh: Makalah Pertemuan 3"
                                />
                                {errors.judul && <p className="text-red-500 text-xs mt-1">{errors.judul}</p>}
                            </div>

                            <div>
                                <label className="block font-medium text-sm text-gray-700">Deskripsi / Soal</label>
                                <textarea
                                    className="border-gray-300 focus:border-indigo-500 focus:ring-indigo-500 rounded-md shadow-sm w-full mt-1"
                                    rows="4"
                                    value={data.deskripsi}
                                    onChange={(e) => setData('deskripsi', e.target.value)}
                                    placeholder="Jelaskan detail tugas di sini..."
                                ></textarea>
                            </div>

                            <div>
                                <label className="block font-medium text-sm text-gray-700">Deadline</label>
                                <input
                                    type="datetime-local"
                                    className="border-gray-300 focus:border-indigo-500 focus:ring-indigo-500 rounded-md shadow-sm w-full mt-1"
                                    value={data.deadline}
                                    onChange={(e) => setData('deadline', e.target.value)}
                                />
                                {errors.deadline && <p className="text-red-500 text-xs mt-1">{errors.deadline}</p>}
                            </div>

                            <div className="flex items-center justify-end">
                                <button
                                    type="submit"
                                    className="ml-4 inline-flex items-center px-4 py-2 bg-gray-800 border border-transparent rounded-md font-semibold text-xs text-white uppercase tracking-widest hover:bg-gray-700 active:bg-gray-900 focus:outline-none focus:border-gray-900 focus:ring ring-gray-300 disabled:opacity-25 transition ease-in-out duration-150"
                                    disabled={processing}
                                >
                                    Simpan Tugas
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            </div>
        </AuthenticatedLayout>
    );
}
