import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { Head, router } from '@inertiajs/react';

export default function Index({ auth, transkrip, ips, ipk, totalSks, mahasiswa, semester, availableSemesters, debug }) {

    const handleSemesterChange = (e) => {
        router.get(route('khs'), { semester: e.target.value }, { preserveState: true, preserveScroll: true });
    };

    const handlePrint = () => {
        window.print();
    };

    return (
        <AuthenticatedLayout
            user={auth.user}
            header={<h2 className="font-semibold text-xl text-gray-800 leading-tight print:hidden">Kartu Hasil Studi (KHS)</h2>}
        >
            <Head title={`KHS Semester ${semester}`} />

            <style>{`
                @media print {
                    @page { margin: 1cm; size: A4; }
                    body { -webkit-print-color-adjust: exact; print-color-adjust: exact; background: white; }
                    .no-print, header, nav, aside { display: none !important; }
                    .print-only { display: block !important; }
                    .shadow-lg, .shadow-xl { box-shadow: none !important; }
                    .bg-gradient-to-r { background: none !important; color: black !important; border: 1px solid #000; }
                    .text-white { color: black !important; }
                    .bg-white { background: transparent !important; }
                    table { width: 100%; border-collapse: collapse; }
                    th, td { border: 1px solid #000 !important; padding: 4px 8px !important; }
                }
            `}</style>

            <div className="py-12">
                <div className="max-w-7xl mx-auto sm:px-6 lg:px-8">

                    {/* Controls (No Print) */}
                    <div className="flex justify-between items-center mb-6 no-print">
                        <div className="flex items-center space-x-4">
                            <label className="font-bold text-gray-700">Pilih Semester:</label>
                            <select
                                value={semester}
                                onChange={handleSemesterChange}
                                className="border-gray-300 focus:border-indigo-500 focus:ring-indigo-500 rounded-md shadow-sm"
                            >
                                {availableSemesters && availableSemesters.length > 0 ? (
                                    availableSemesters.map(sem => (
                                        <option key={sem} value={sem}>Semester {sem}</option>
                                    ))
                                ) : (
                                    <option value={semester}>Semester {semester}</option>
                                )}
                            </select>
                        </div>
                        <button
                            onClick={handlePrint}
                            className="bg-indigo-600 hover:bg-indigo-700 text-white font-bold py-2 px-4 rounded inline-flex items-center transition-colors"
                        >
                            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 17h2a2 2 0 002-2v-4a2 2 0 00-2-2H5a2 2 0 00-2 2v4a2 2 0 002 2h2m2 4h6a2 2 0 002-2v-4a2 2 0 00-2-2H9a2 2 0 00-2 2v4a2 2 0 002 2zm8-12V5a2 2 0 00-2-2H9a2 2 0 00-2 2v4h10z" />
                            </svg>
                            Cetak KHS
                        </button>
                    </div>

                    {/* Header Info */}
                    <div className="bg-gradient-to-r from-emerald-600 to-teal-600 rounded-2xl shadow-xl p-8 mb-8 text-white relative overflow-hidden print:border-2 print:border-black print:text-black">
                        <div className="relative z-10 flex flex-col md:flex-row justify-between items-center">
                            <div className="mb-6 md:mb-0 text-left w-full">
                                <div className="flex justify-between items-start mb-4">
                                    <div>
                                        <h3 className="text-3xl font-bold mb-1 uppercase tracking-wide">{mahasiswa.nama}</h3>
                                        <p className="text-emerald-100 text-lg print:text-black">{mahasiswa.nim}</p>
                                        <p className="text-emerald-100 print:text-black">D3 Teknik Informatika</p>
                                    </div>
                                    <div className="text-right">
                                        <div className="border border-white/40 print:border-black px-4 py-2 rounded">
                                            <span className="font-bold text-xl block">SEMESTER {semester}</span>
                                            <span className="text-xs opacity-75">Tahun Ajaran 2024/2025</span>
                                        </div>
                                    </div>
                                </div>

                                <div className="grid grid-cols-3 gap-4 mt-6 border-t border-white/20 pt-6 print:border-black">
                                    <div className="text-center md:text-left">
                                        <p className="text-sm text-emerald-100 uppercase tracking-wider mb-1 print:text-black">IPS (Smt Ini)</p>
                                        <p className="text-4xl font-bold">{ips}</p>
                                    </div>
                                    <div className="text-center md:text-left">
                                        <p className="text-sm text-emerald-100 uppercase tracking-wider mb-1 print:text-black">IPK (Kumulatif)</p>
                                        <p className="text-4xl font-bold">{ipk}</p>
                                    </div>
                                    <div className="text-center md:text-left">
                                        <p className="text-sm text-emerald-100 uppercase tracking-wider mb-1 print:text-black">Total SKS</p>
                                        <p className="text-4xl font-bold">{totalSks}</p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Table Transkrip */}
                    <div className="bg-white rounded-2xl shadow-lg border border-gray-100 overflow-hidden print:shadow-none print:border-none">
                        <div className="p-6 border-b border-gray-100 no-print">
                            <h3 className="text-xl font-bold text-gray-800">Rincian Hasil Studi</h3>
                        </div>
                        <div className="overflow-x-auto p-0 md:p-6 print:p-0">
                            <table className="w-full text-sm text-left text-gray-500">
                                <thead className="text-xs text-gray-700 uppercase bg-gray-50 border-b print:bg-gray-200">
                                    <tr>
                                        <th className="px-6 py-4 font-bold print:border print:border-black">Kode</th>
                                        <th className="px-6 py-4 font-bold print:border print:border-black">Mata Kuliah</th>
                                        <th className="px-6 py-4 font-bold text-center print:border print:border-black">SKS</th>
                                        <th className="px-6 py-4 font-bold text-center print:border print:border-black">Nilai Angka</th>
                                        <th className="px-6 py-4 font-bold text-center print:border print:border-black">Grade</th>
                                        <th className="px-6 py-4 font-bold text-center print:border print:border-black">Mutu</th>
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-gray-100 print:divide-black">
                                    {transkrip.map((item, idx) => {
                                        // Calculate Mutu (SKS * Bobot) specific for display
                                        const bobotMap = { 'A': 4, 'B+': 3.5, 'B': 3, 'C+': 2.5, 'C': 2, 'D': 1, 'E': 0 };
                                        const mutu = (item.sks * (bobotMap[item.grade] || 0)).toFixed(1);

                                        return (
                                            <tr key={idx} className="hover:bg-gray-50 transition-colors print:hover:bg-transparent">
                                                <td className="px-6 py-4 font-medium text-gray-900 print:border print:border-black">{item.kode_mk}</td>
                                                <td className="px-6 py-4 font-semibold text-gray-800 print:border print:border-black">{item.nama_mk}</td>
                                                <td className="px-6 py-4 text-center print:border print:border-black">{item.sks}</td>
                                                <td className="px-6 py-4 text-center font-bold text-gray-900 print:border print:border-black">{item.akhir}</td>
                                                <td className="px-6 py-4 text-center print:border print:border-black">
                                                    <span className={`px-3 py-1 rounded-full text-white font-bold text-xs shadow-sm no-print ${item.grade === 'A' ? 'bg-green-500' :
                                                        item.grade.startsWith('B') ? 'bg-blue-500' :
                                                            item.grade.startsWith('C') ? 'bg-yellow-500' :
                                                                'bg-red-500'
                                                        }`}>
                                                        {item.grade}
                                                    </span>
                                                    <span className="hidden print:inline font-bold text-black">{item.grade}</span>
                                                </td>
                                                <td className="px-6 py-4 text-center text-gray-900 print:border print:border-black">{mutu}</td>
                                            </tr>
                                        )
                                    })}
                                    {transkrip.length === 0 && (
                                        <tr>
                                            <td colSpan="6" className="px-6 py-12 text-center border print:border-black">
                                                <p className="text-gray-500 font-medium italic">Tidak ada data untuk semester {semester}.</p>
                                            </td>
                                        </tr>
                                    )}
                                </tbody>
                            </table>
                        </div>
                    </div>

                    {/* Signature Area for Print */}
                    <div className="hidden print:flex justify-between mt-16 px-8">
                        <div className="text-center">
                            <p className="mb-16">Mahasiswa,</p>
                            <p className="font-bold underline">{mahasiswa.nama}</p>
                            <p>NIM. {mahasiswa.nim}</p>
                        </div>
                        <div className="text-center">
                            <p className="mb-16">Medan, {new Date().toLocaleDateString('id-ID', { day: 'numeric', month: 'long', year: 'numeric' })}</p>
                            <p className="mb-0">Ketua Program Studi,</p>
                            <p className="mb-16">D3 Teknik Informatika</p>
                            <p className="font-bold underline">Tigias Situmorang, M.Kom</p>
                            <p>NIP. 19800101 200501 1 001</p>
                        </div>
                    </div>

                    {/* DEBUGGER */}
                    {/* <div className="mt-8 p-4 bg-gray-800 text-green-400 rounded text-xs overflow-auto no-print">
                        <p className="font-bold text-white mb-2">DEBUG INFO (Hapus nanti)</p>
                        <pre>{JSON.stringify(debug, null, 2)}</pre>
                    </div> */}

                </div>
            </div>
        </AuthenticatedLayout>
    );
}
