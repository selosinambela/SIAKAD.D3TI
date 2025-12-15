import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { Head, Link } from '@inertiajs/react';

export default function Index({ auth, mataKuliah }) {
    return (
        <AuthenticatedLayout
            user={auth.user}
            header={<h2 className="font-semibold text-xl text-gray-800 leading-tight">Input Nilai Mahasiswa</h2>}
        >
            <Head title="Input Nilai" />

            <div className="py-12">
                <div className="max-w-7xl mx-auto sm:px-6 lg:px-8">
                    <div className="bg-white overflow-hidden shadow-sm sm:rounded-lg p-6">
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                            {mataKuliah.map((mk) => (
                                <Link
                                    key={mk.id}
                                    href={route('nilai.show', mk.id)}
                                    className="block p-6 bg-white border border-gray-200 rounded-lg shadow hover:bg-gray-50 transition group"
                                >
                                    <h5 className="mb-2 text-2xl font-bold tracking-tight text-gray-900 group-hover:text-blue-600">{mk.nama_mk}</h5>
                                    <p className="font-normal text-gray-700">{mk.kode_mk} • {mk.sks} SKS</p>
                                    <div className="mt-4 flex items-center text-blue-600 font-semibold text-sm">
                                        Input Nilai
                                        <svg className="w-4 h-4 ml-1" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 8l4 4m0 0l-4 4m4-4H3"></path></svg>
                                    </div>
                                </Link>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </AuthenticatedLayout>
    );
}
