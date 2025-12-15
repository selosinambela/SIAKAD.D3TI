import { Link, Head } from '@inertiajs/react';

export default function Welcome({ auth }) {
    return (
        <>
            <Head title="Welcome" />
            <div className="relative min-h-screen bg-gradient-to-br from-green-400 to-emerald-800 selection:bg-green-300 selection:text-emerald-900 flex flex-col items-center justify-center p-6 overflow-hidden">

                {/* Floating Shapes Animation Background */}
                <div className="absolute inset-0 overflow-hidden pointer-events-none">
                    <div className="absolute -top-24 -left-24 w-96 h-96 bg-green-300 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-blob"></div>
                    <div className="absolute top-0 -right-4 w-96 h-96 bg-emerald-300 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-blob animation-delay-2000"></div>
                    <div className="absolute -bottom-32 left-20 w-96 h-96 bg-teal-300 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-blob animation-delay-4000"></div>
                </div>

                {/* Navbar / Top Right Links */}
                <div className="fixed top-0 right-0 p-6 z-20 flex gap-4">
                    {auth?.user ? (
                        <a
                            href="/dashboard"
                            className="font-bold text-white hover:text-green-100 transition shadow-sm"
                        >
                            Dashboard
                        </a>
                    ) : (
                        <>
                            <a
                                href="/login"
                                className="font-bold text-white hover:text-green-100 transition shadow-sm"
                            >
                                Log in
                            </a>

                            <a
                                href="/register"
                                className="font-bold text-white hover:text-green-100 transition shadow-sm"
                            >
                                Register
                            </a>
                        </>
                    )}
                </div>

                {/* Title Above Box */}
                <div className="z-10 text-center mb-10 transform transition-all hover:scale-105 duration-500">
                    <h1 className="text-4xl md:text-6xl font-extrabold text-white drop-shadow-lg tracking-wide uppercase">
                        SIAKAD D3 TI VOKASI
                    </h1>
                    <p className="text-green-100 mt-2 text-lg font-light tracking-widest">Sistem Informasi Akademik Terintegrasi</p>
                </div>

                {/* Main Hero Card centered */}
                <div className="z-10 w-full max-w-4xl bg-white/95 backdrop-blur-md rounded-3xl shadow-2xl overflow-hidden transform hover:scale-[1.01] transition-all duration-500 border border-white/20">
                    <div className="grid grid-cols-1 md:grid-cols-2">
                        {/* Left Side: Text */}
                        <div className="p-8 md:p-12 flex flex-col justify-center relative">
                            {/* Decorative Top Border Line */}
                            <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-green-400 to-emerald-600"></div>

                            <h2 className="text-3xl font-bold text-gray-800 mb-4 leading-tight">
                                Selamat Datang di <span className="text-emerald-600">Portal Akademik</span>
                            </h2>
                            <p className="text-gray-600 mb-8 leading-relaxed text-sm md:text-base">
                                Sistem Informasi Akademik terintegrasi untuk mahasiswa, dosen, dan orang tua.
                                Kelola Kartu Rencana Studi (KRS), cek absensi, dan pantau nilai akademik dengan mudah.
                            </p>

                            <div className="flex flex-col sm:flex-row gap-4">
                                <a
                                    href="/login"
                                    className="inline-flex justify-center items-center px-8 py-3 bg-gradient-to-r from-emerald-600 to-green-500 text-white font-bold rounded-xl shadow-lg hover:shadow-green-500/50 hover:from-emerald-700 hover:to-green-600 transition-all transform hover:-translate-y-1"
                                >
                                    Login Sekarang &rarr;
                                </a>
                            </div>
                        </div>

                        {/* Right Side: Visual/Logo */}
                        <div className="bg-gradient-to-br from-gray-50 to-gray-100 p-8 md:p-12 flex items-center justify-center relative overflow-hidden group">
                            {/* Decorative circle */}
                            <div className="absolute w-64 h-64 bg-green-100 rounded-full mix-blend-multiply filter blur-xl opacity-70 group-hover:scale-110 transition-transform duration-700"></div>

                            <div className="text-center relative z-10 transition-transform duration-500 group-hover:-translate-y-2">
                                <img
                                    src="/logo_usu.png"
                                    alt="Logo USU"
                                    className="w-32 h-32 mx-auto mb-6 drop-shadow-2xl transform group-hover:rotate-6 transition-transform duration-700"
                                />
                                <h3 className="font-bold text-gray-800 text-xl">Universitas Sumatera Utara</h3>
                                <p className="text-emerald-600 font-medium">Fakultas Vokasi</p>
                                <p className="text-gray-500 text-sm mt-1">Teknik Informatika</p>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Footer Info Below Box */}
                <div className="mt-12 z-10 text-center">
                    <p className="text-white/70 font-medium text-sm tracking-wide">
                        &copy; {new Date().getFullYear()} SIAKAD D3 TI VOKASI USU
                    </p>
                </div>
            </div>

            {/* Styles for blobs */}
            <style>{`
                @keyframes blob {
                    0% { transform: translate(0px, 0px) scale(1); }
                    33% { transform: translate(30px, -50px) scale(1.1); }
                    66% { transform: translate(-20px, 20px) scale(0.9); }
                    100% { transform: translate(0px, 0px) scale(1); }
                }
                .animate-blob {
                    animation: blob 7s infinite;
                }
                .animation-delay-2000 {
                    animation-delay: 2s;
                }
                .animation-delay-4000 {
                    animation-delay: 4s;
                }
            `}</style>
        </>
    );
}
