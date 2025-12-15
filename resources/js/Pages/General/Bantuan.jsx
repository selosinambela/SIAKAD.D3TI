import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { Head } from '@inertiajs/react';

export default function Bantuan({ auth }) {
    return (
        <AuthenticatedLayout
            user={auth.user}
            header={<h2 className="font-semibold text-xl text-gray-800 leading-tight">Bantuan & Support</h2>}
        >
            <Head title="Bantuan" />

            <div className="py-12">
                <div className="max-w-7xl mx-auto sm:px-6 lg:px-8">
                    <div className="bg-white overflow-hidden shadow-sm sm:rounded-lg">
                        <div className="p-6 text-gray-900">
                            <h3 className="text-lg font-bold mb-4">Pusat Bantuan</h3>

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                <div className="p-6 bg-gray-50 rounded-lg border">
                                    <h4 className="font-bold text-gray-800 mb-2">Panduan Penggunaan</h4>
                                    <ul className="list-disc list-inside text-gray-700 space-y-2">
                                        <li><a href="#" className="text-green-600 hover:underline">Cara Mengisi KRS</a></li>
                                        <li><a href="#" className="text-green-600 hover:underline">Cara Melihat Nilai</a></li>
                                        <li><a href="#" className="text-green-600 hover:underline">Cara Update Profil</a></li>
                                    </ul>
                                </div>

                                <div className="p-6 bg-gray-50 rounded-lg border">
                                    <h4 className="font-bold text-gray-800 mb-2">Kontak Admin</h4>
                                    <p className="text-gray-700 mb-4">Jika Anda mengalami kendala teknis, silakan hubungi tim IT kami:</p>
                                    <div className="flex items-center space-x-2 text-gray-600">
                                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"></path></svg>
                                        <span>helpdesk@siakad-usu.ac.id</span>
                                    </div>
                                    <div className="flex items-center space-x-2 text-gray-600 mt-2">
                                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"></path></svg>
                                        <span>+62 812-3456-7890</span>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </AuthenticatedLayout>
    );
}
