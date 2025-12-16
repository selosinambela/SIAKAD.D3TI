import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { Head, useForm } from '@inertiajs/react';
import { useState, useEffect } from 'react';

export default function Index({ auth, krs, availableMataKuliah, mahasiswa, currentSemester }) {
    const [selectedMk, setSelectedMk] = useState([]);
    const currentYear = new Date().getFullYear();
    const academicYear = `${currentYear}/${currentYear + 1}`;

    // Initialize selected if KRS exists
    useEffect(() => {
        if (krs && krs.mata_kuliah) {
            setSelectedMk(krs.mata_kuliah.map(mk => mk.id));
        }
    }, [krs]);

    const { data, setData, post, processing, hasErrors } = useForm({
        mata_kuliah_ids: [],
    });

    const handleCheckboxChange = (mkId) => {
        if (krs && krs.status !== 'draft') return; // Read only if submitted

        let newSelected;
        if (selectedMk.includes(mkId)) {
            newSelected = selectedMk.filter(id => id !== mkId);
        } else {
            newSelected = [...selectedMk, mkId];
        }
        setSelectedMk(newSelected);
        setData('mata_kuliah_ids', newSelected);
    };

    const submitKrs = () => {
        post(route('krs.store'), {
            preserveScroll: true,
            onSuccess: () => {
                // Optional: show toast
            }
        });
    };

    const ajukanKrs = () => {
        post(route('krs.ajukan'));
    }

    const totalSks = availableMataKuliah
        .filter(mk => selectedMk.includes(mk.id))
        .reduce((sum, mk) => sum + mk.sks, 0);

    return (
        <AuthenticatedLayout
            user={auth.user}
            header={<h2 className="font-semibold text-xl text-gray-800 leading-tight">Kartu Rencana Studi (KRS)</h2>}
        >
            <Head title="KRS" />

            <div className="bg-white rounded-lg shadow-sm p-6 mb-6">
                <div className="flex justify-between items-center mb-4">
                    <div>
                        <h3 className="text-lg font-bold">Semester {currentSemester} - {academicYear}</h3>
                        <p className="text-gray-600">Mahasiswa: {mahasiswa.nama} ({mahasiswa.nim})</p>
                    </div>
                    <div className="text-right">
                        <span className={`px-3 py-1 rounded-full text-sm font-semibold ${krs?.status === 'disetujui' ? 'bg-green-100 text-green-800' :
                            krs?.status === 'diajukan' ? 'bg-yellow-100 text-yellow-800' :
                                'bg-gray-100 text-gray-800'
                            }`}>
                            Status: {krs ? krs.status.toUpperCase() : 'BELUM ISI'}
                        </span>
                    </div>
                </div>

                <div className="overflow-x-auto">
                    <table className="w-full text-sm text-left text-gray-500">
                        <thead className="text-xs text-gray-700 uppercase bg-gray-50">
                            <tr>
                                <th className="px-6 py-3">Pilih</th>
                                <th className="px-6 py-3">Kode</th>
                                <th className="px-6 py-3">Mata Kuliah</th>
                                <th className="px-6 py-3">SKS</th>
                                <th className="px-6 py-3">Semester</th>
                            </tr>
                        </thead>
                        <tbody>
                            {availableMataKuliah.map((mk) => (
                                <tr key={mk.id} className="bg-white border-b hover:bg-gray-50">
                                    <td className="px-6 py-4">
                                        <input
                                            type="checkbox"
                                            checked={selectedMk.includes(mk.id)}
                                            onChange={() => handleCheckboxChange(mk.id)}
                                            disabled={krs && krs.status !== 'draft'}
                                            className="w-4 h-4 text-blue-600 bg-gray-100 border-gray-300 rounded focus:ring-blue-500"
                                        />
                                    </td>
                                    <td className="px-6 py-4 font-medium text-gray-900">{mk.kode_mk}</td>
                                    <td className="px-6 py-4">{mk.nama_mk}</td>
                                    <td className="px-6 py-4">{mk.sks}</td>
                                    <td className="px-6 py-4">{mk.semester}</td>
                                </tr>
                            ))}
                        </tbody>
                        <tfoot>
                            <tr className="font-bold text-gray-900 bg-gray-50">
                                <td colSpan="3" className="px-6 py-3 text-right">Total SKS</td>
                                <td className="px-6 py-3">{totalSks}</td>
                                <td></td>
                            </tr>
                        </tfoot>
                    </table>
                </div>

                <div className="mt-6 flex justify-end gap-3">
                    {(!krs || krs.status === 'draft') && (
                        <>
                            <button
                                onClick={submitKrs}
                                disabled={processing}
                                className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:opacity-50"
                            >
                                Simpan Draft
                            </button>
                            {krs && (
                                <button
                                    onClick={ajukanKrs}
                                    className="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700"
                                >
                                    Ajukan KRS
                                </button>
                            )}
                        </>
                    )}
                </div>
            </div>
        </AuthenticatedLayout>
    );
}
