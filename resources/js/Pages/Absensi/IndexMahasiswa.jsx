import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { Head } from '@inertiajs/react';

export default function IndexMahasiswa({ auth, absensi }) {
    // Group by Mata Kuliah
    const grouped = absensi.reduce((acc, curr) => {
        const mkName = curr.mata_kuliah?.nama_mk || 'Unknown';
        if (!acc[mkName]) acc[mkName] = [];
        acc[mkName].push(curr);
        return acc;
    }, {});

    return (
        <AuthenticatedLayout
            user={auth.user}
            header={<h2 className="font-semibold text-xl text-gray-800 leading-tight">Rekap Absensi Saya</h2>}
        >
            <Head title="Absensi Saya" />

            <div className="py-12">
                <div className="max-w-7xl mx-auto sm:px-6 lg:px-8 space-y-6">
                    {Object.keys(grouped).length === 0 ? (
                        <div className="bg-white p-6 rounded shadow text-center text-gray-500">
                            Belum ada data absensi.
                        </div>
                    ) : (
                        Object.keys(grouped).map((mkName) => (
                            <div key={mkName} className="bg-white overflow-hidden shadow-sm sm:rounded-lg p-6">
                                <h3 className="text-lg font-bold mb-4 border-b pb-2">{mkName}</h3>
                                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                                    {grouped[mkName].map((item) => (
                                        <div key={item.id} className={`p-4 rounded-lg border ${item.status === 'hadir' ? 'bg-green-50 border-green-200' :
                                                item.status === 'alpha' ? 'bg-red-50 border-red-200' :
                                                    'bg-yellow-50 border-yellow-200'
                                            }`}>
                                            <p className="text-sm font-bold text-gray-600">Pertemuan {item.pertemuan_ke}</p>
                                            <p className={`text-lg font-bold uppercase ${item.status === 'hadir' ? 'text-green-700' :
                                                    item.status === 'alpha' ? 'text-red-700' :
                                                        'text-yellow-700'
                                                }`}>
                                                {item.status}
                                            </p>
                                            <p className="text-xs text-gray-400 mt-1">{item.tanggal}</p>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        ))
                    )}
                </div>
            </div>
        </AuthenticatedLayout>
    );
}
