import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { Head, Link } from '@inertiajs/react';

export default function IndexDosen({ auth, mataKuliah }) {
    return (
        <AuthenticatedLayout
            user={auth.user}
            header={<h2 className="font-semibold text-xl text-gray-800 leading-tight">Input Nilai Mahasiswa</h2>}
        >
            <Head title="Input Nilai" />

            <div className="py-12">
                <div className="max-w-7xl mx-auto sm:px-6 lg:px-8">
                    <div className="bg-white overflow-hidden shadow-sm sm:rounded-lg">
                        <div className="p-6 text-gray-900">
                            <h3 className="text-lg font-bold mb-4">Pilih Mata Kuliah</h3>
                            <p className="mb-6 text-gray-600">Pilih mata kuliah yang Anda ampu untuk memasukkan nilai mahasiswa.</p>

                            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                                {mataKuliah.map((mk) => (
                                    <div key={mk.id} className="bg-white border rounded-xl shadow-sm hover:shadow-md transition duration-300 overflow-hidden relative group">
                                        <div className="absolute top-0 left-0 w-1 h-full bg-green-500 transform group-hover:scale-y-110 transition-transform"></div>
                                        <div className="p-6">
                                            <div className="flex justify-between items-start mb-4">
                                                <div>
                                                    <span className="text-xs font-bold text-green-600 uppercase tracking-widest bg-green-50 px-2 py-1 rounded-md">
                                                        {mk.kode_mk}
                                                    </span>
                                                    <h4 className="text-xl font-bold text-gray-800 mt-2 group-hover:text-green-700 transition">
                                                        {mk.nama_mk}
                                                    </h4>
                                                </div>
                                                <div className="p-2 bg-gray-100 rounded-full text-gray-500 group-hover:bg-green-100 group-hover:text-green-600 transition">
                                                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2"></path></svg>
                                                </div>
                                            </div>

                                            <div className="space-y-2 mb-6">
                                                <div className="flex items-center text-sm text-gray-500">
                                                    <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253"></path></svg>
                                                    Semester {mk.semester}
                                                </div>
                                                <div className="flex items-center text-sm text-gray-500">
                                                    <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>
                                                    {mk.sks} SKS
                                                </div>
                                            </div>

                                            <Link
                                                href={route('nilai.show', mk.id)}
                                                className="block w-full text-center py-2 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-green-600 hover:bg-green-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-green-500 transition shadow-lg hover:shadow-green-500/30"
                                            >
                                                Input Nilai &rarr;
                                            </Link>
                                        </div>
                                    </div>
                                ))}
                            </div>

                            {mataKuliah.length === 0 && (
                                <div className="text-center py-12 bg-gray-50 rounded-lg border border-dashed border-gray-300">
                                    <svg className="mx-auto h-12 w-12 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2"></path>
                                    </svg>
                                    <h3 className="mt-2 text-sm font-medium text-gray-900">Belum ada mata kuliah</h3>
                                    <p className="mt-1 text-sm text-gray-500">Anda belum ditugaskan pada mata kuliah apapun semester ini.</p>
                                </div>
                            )}
                        </div>
                    </div>
                </div>
            </div>
        </AuthenticatedLayout>
    );
}
