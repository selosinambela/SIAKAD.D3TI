import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { Head, useForm } from '@inertiajs/react';
import { useState } from 'react';

export default function Show({ auth, mataKuliah, students, history }) {
    const [pertemuan, setPertemuan] = useState(1);
    const [tanggal, setTanggal] = useState(new Date().toISOString().split('T')[0]);

    // Initialize form with defaults
    const { data, setData, post, processing } = useForm({
        mata_kuliah_id: mataKuliah.id,
        pertemuan_ke: 1,
        tanggal: new Date().toISOString().split('T')[0],
        absensi: students.reduce((acc, s) => ({ ...acc, [s.nim]: 'hadir' }), {})
    });

    const handleStatusChange = (nim, status) => {
        setData('absensi', { ...data.absensi, [nim]: status });
    };

    const submit = (e) => {
        e.preventDefault();
        post(route('absensi.store'), {
            preserveScroll: true,
            onSuccess: () => alert('Absensi tersimpan!')
        });
    };

    return (
        <AuthenticatedLayout
            user={auth.user}
            header={
                <div className="flex justify-between items-center">
                    <h2 className="font-semibold text-xl text-gray-800 leading-tight">Absensi: {mataKuliah.nama_mk}</h2>
                    <span className="text-sm text-gray-500">{students.length} Mahasiswa terdaftar</span>
                </div>
            }
        >
            <Head title={`Absensi - ${mataKuliah.nama_mk}`} />

            <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden mb-6">
                <div className="p-6 bg-gray-50 border-b border-gray-200 md:flex justify-between items-end">
                    <div className="md:w-1/3 mb-4 md:mb-0">
                        <label className="block text-sm font-medium text-gray-700 mb-1">Pertemuan Ke-</label>
                        <select
                            value={data.pertemuan_ke}
                            onChange={e => setData('pertemuan_ke', e.target.value)}
                            className="block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500"
                        >
                            {[...Array(16)].map((_, i) => (
                                <option key={i + 1} value={i + 1}>{i + 1}</option>
                            ))}
                        </select>
                    </div>
                    <div className="md:w-1/3 mb-4 md:mb-0 md:mx-4">
                        <label className="block text-sm font-medium text-gray-700 mb-1">Tanggal</label>
                        <input
                            type="date"
                            value={data.tanggal}
                            onChange={e => setData('tanggal', e.target.value)}
                            className="block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500"
                        />
                    </div>
                    <div className="md:w-1/3 flex justify-end">
                        <button
                            onClick={submit}
                            disabled={processing}
                            className="w-full md:w-auto px-6 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 font-bold shadow-sm"
                        >
                            Simpan Absensi
                        </button>
                    </div>
                </div>

                <div className="overflow-x-auto">
                    <table className="w-full text-sm text-left text-gray-500">
                        <thead className="text-xs text-gray-700 uppercase bg-white border-b">
                            <tr>
                                <th className="px-6 py-4">NIM</th>
                                <th className="px-6 py-4">Nama Mahasiswa</th>
                                <th className="px-6 py-4 text-center">Hadir</th>
                                <th className="px-6 py-4 text-center">Ijin</th>
                                <th className="px-6 py-4 text-center">Sakit</th>
                                <th className="px-6 py-4 text-center">Alpha</th>
                            </tr>
                        </thead>
                        <tbody>
                            {students.map((mhs) => (
                                <tr key={mhs.nim} className="bg-white border-b hover:bg-gray-50 transition">
                                    <td className="px-6 py-4 font-medium text-gray-900">{mhs.nim}</td>
                                    <td className="px-6 py-4">{mhs.nama}</td>
                                    {['hadir', 'ijin', 'sakit', 'alpha'].map((status) => (
                                        <td key={status} className="px-6 py-4 text-center">
                                            <input
                                                type="radio"
                                                name={`status-${mhs.nim}`}
                                                value={status}
                                                checked={data.absensi[mhs.nim] === status}
                                                onChange={() => handleStatusChange(mhs.nim, status)}
                                                className={`w-5 h-5 border-gray-300 focus:ring-blue-500 
                                                    ${status === 'hadir' ? 'text-green-600' :
                                                        status === 'ijin' ? 'text-yellow-500' :
                                                            status === 'sakit' ? 'text-blue-500' : 'text-red-500'}`
                                                }
                                            />
                                        </td>
                                    ))}
                                </tr>
                            ))}
                            {students.length === 0 && (
                                <tr>
                                    <td colSpan="6" className="px-6 py-8 text-center text-gray-400">
                                        Belum ada mahasiswa yang mengambil mata kuliah ini (KRS disetujui).
                                    </td>
                                </tr>
                            )}
                        </tbody>
                    </table>
                </div>
            </div>
        </AuthenticatedLayout>
    );
}
