import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { Head, Link } from '@inertiajs/react';

export default function Index({ auth, tugas, isDosen }) {
    return (
        <AuthenticatedLayout
            user={auth.user}
            header={
                <div className="flex justify-between items-center">
                    <h2 className="font-semibold text-xl text-gray-800 leading-tight">Daftar Tugas</h2>
                    {isDosen && (
                        <Link
                            href={route('tugas.create')}
                            className="bg-blue-600 text-white px-4 py-2 rounded-md text-sm font-medium hover:bg-blue-700"
                        >
                            + Buat Tugas Baru
                        </Link>
                    )}
                </div>
            }
        >
            <Head title="Tugas" />

            <div className="py-12">
                <div className="max-w-7xl mx-auto sm:px-6 lg:px-8">
                    {tugas.length === 0 ? (
                        <div className="bg-white p-6 rounded shadow text-center text-gray-500">
                            Belum ada tugas.
                        </div>
                    ) : (
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                            {tugas.map((item) => (
                                <div key={item.id} className="bg-white border border-gray-200 rounded-lg shadow hover:shadow-lg transition p-6 flex flex-col justify-between">
                                    <div>
                                        <div className="flex justify-between items-start mb-2">
                                            <span className="bg-indigo-100 text-indigo-800 text-xs font-semibold px-2.5 py-0.5 rounded">
                                                {item.mata_kuliah?.nama_mk || 'Umum'}
                                            </span>
                                            <span className="text-gray-500 text-xs">
                                                Deadline: {new Date(item.deadline).toLocaleDateString("id-ID")}
                                            </span>
                                        </div>
                                        <h5 className="mb-2 text-xl font-bold tracking-tight text-gray-900 line-clamp-2">
                                            {item.judul}
                                        </h5>
                                        <p className="mb-3 font-normal text-gray-700 text-sm line-clamp-3">
                                            {item.deskripsi}
                                        </p>
                                    </div>
                                    <Link
                                        href={route('tugas.show', item.id)}
                                        className="inline-flex items-center justify-center px-3 py-2 text-sm font-medium text-center text-white bg-blue-700 rounded-lg hover:bg-blue-800 focus:ring-4 focus:outline-none focus:ring-blue-300"
                                    >
                                        Lihat Detail &rarr;
                                    </Link>
                                </div>
                            ))}
                        </div>
                    )}
                </div>
            </div>
        </AuthenticatedLayout>
    );
}
