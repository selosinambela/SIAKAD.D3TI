import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { Head, useForm } from '@inertiajs/react';
import { useState } from 'react';

export default function ShowDosen({ auth, mataKuliah, students }) {
    const defaultPertemuan = 1;
    const { data, setData, post, processing, errors } = useForm({
        mata_kuliah_id: mataKuliah.id,
        pertemuan_ke: defaultPertemuan,
        absensi_data: {} // { nim: 'hadir' }
    });

    const [pertemuan, setPertemuan] = useState(defaultPertemuan);

    const handlePertemuanChange = (e) => {
        setPertemuan(e.target.value);
        setData('pertemuan_ke', e.target.value);
    };

    const handleStatusChange = (nim, status) => {
        setData('absensi_data', {
            ...data.absensi_data,
            [nim]: status
        });
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        post(route('absensi.store'), {
            preserveScroll: true,
            onSuccess: () => alert('Absensi berhasil disimpan!')
        });
    };

    return (
        <AuthenticatedLayout
            user={auth.user}
            header={<h2 className="font-semibold text-xl text-gray-800 leading-tight">Input Absensi: {mataKuliah.nama_mk}</h2>}
        >
            <Head title={`Absensi - ${mataKuliah.nama_mk}`} />

            <div className="py-12">
                <div className="max-w-7xl mx-auto sm:px-6 lg:px-8">
                    <form onSubmit={handleSubmit} className="bg-white overflow-hidden shadow-sm sm:rounded-lg p-6">

                        <div className="mb-6 flex items-center space-x-4">
                            <label className="font-bold text-gray-700">Pertemuan Ke:</label>
                            <select
                                value={pertemuan}
                                onChange={handlePertemuanChange}
                                className="border-gray-300 focus:border-indigo-500 focus:ring-indigo-500 rounded-md shadow-sm"
                            >
                                {[...Array(16)].map((_, i) => (
                                    <option key={i + 1} value={i + 1}>{i + 1}</option>
                                ))}
                            </select>
                        </div>

                        <div className="overflow-x-auto">
                            <table className="w-full text-sm text-left text-gray-500">
                                <thead className="text-xs text-gray-700 uppercase bg-gray-50">
                                    <tr>
                                        <th className="px-6 py-3">NIM</th>
                                        <th className="px-6 py-3">Nama</th>
                                        <th className="px-6 py-3 text-center">Hadir</th>
                                        <th className="px-6 py-3 text-center">Sakit</th>
                                        <th className="px-6 py-3 text-center">Ijin</th>
                                        <th className="px-6 py-3 text-center">Alpha</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {students.map((mhs) => (
                                        <tr key={mhs.nim} className="bg-white border-b hover:bg-gray-50">
                                            <td className="px-6 py-4">{mhs.nim}</td>
                                            <td className="px-6 py-4 font-medium text-gray-900">{mhs.nama}</td>
                                            {['hadir', 'sakit', 'ijin', 'alpha'].map((status) => (
                                                <td key={status} className="px-6 py-4 text-center">
                                                    <input
                                                        type="radio"
                                                        name={`status_${mhs.nim}`}
                                                        value={status}
                                                        checked={data.absensi_data[mhs.nim] === status}
                                                        onChange={() => handleStatusChange(mhs.nim, status)}
                                                        className="w-4 h-4 text-blue-600 bg-gray-100 border-gray-300 focus:ring-blue-500"
                                                    />
                                                </td>
                                            ))}
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>

                        <div className="mt-6 flex justify-end">
                            <button
                                type="submit"
                                disabled={processing}
                                className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:opacity-50"
                            >
                                Simpan Absensi
                            </button>
                        </div>
                    </form>
                </div>
            </div>
        </AuthenticatedLayout>
    );
}
