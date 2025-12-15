import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { Head, Link } from '@inertiajs/react';

export default function IndexDosen({ auth, mataKuliah }) {
    return (
        <AuthenticatedLayout
            user={auth.user}
            header={<h2 className="font-semibold text-xl text-gray-800 leading-tight">Absensi - Dosen</h2>}
        >
            <Head title="Absensi" />

            <div className="py-12">
                <div className="max-w-7xl mx-auto sm:px-6 lg:px-8">
                    <div className="bg-white overflow-hidden shadow-sm sm:rounded-lg p-6">
                        <h3 className="text-lg font-bold mb-4">Pilih Mata Kuliah</h3>
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                            {mataKuliah.map((mk) => (
                                <Link
                                    key={mk.id}
                                    href={route('absensi.show', mk.id)}
                                    className="block p-6 bg-white border border-gray-200 rounded-lg shadow hover:bg-gray-50 transition"
                                >
                                    <h5 className="mb-2 text-2xl font-bold tracking-tight text-gray-900">{mk.nama_mk}</h5>
                                    <p className="font-normal text-gray-700">{mk.kode_mk} • Smt {mk.semester}</p>
                                    <span className="text-blue-600 mt-4 inline-block text-sm font-semibold">
                                        Input Absensi &rarr;
                                    </span>
                                </Link>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </AuthenticatedLayout>
    );
}
