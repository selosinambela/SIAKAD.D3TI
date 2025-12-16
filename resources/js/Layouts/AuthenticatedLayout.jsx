import { useState } from 'react';
import ApplicationLogo from '@/Components/ApplicationLogo';
import Dropdown from '@/Components/Dropdown';
import NavLink from '@/Components/NavLink';
import ResponsiveNavLink from '@/Components/ResponsiveNavLink';
import { Link, usePage } from '@inertiajs/react';

// Define Icon locally to avoid import issues
const Icon = ({ name, className = "w-6 h-6" }) => {
    switch (name) {
        case 'home': return <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6"></path></svg>;
        case 'document-text': return <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"></path></svg>;
        case 'academic-cap': return <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 14l9-5-9-5-9 5 9 5z"></path><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 14l6.16-3.422a12.083 12.083 0 01.665 6.479A11.952 11.952 0 0012 20.055a11.952 11.952 0 00-6.824-2.998 12.078 12.078 0 01.665-6.479L12 14z"></path></svg>;
        case 'calendar': return <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"></path></svg>;
        case 'clock': return <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>;
        case 'pencil': return <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z"></path></svg>;
        case 'users': return <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z"></path></svg>;
        case 'clipboard-list': return <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2"></path></svg>;
        case 'star': return <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M11.049 2.927c.3-.921 1.603-.921 1.902 0l1.519 4.674a1 1 0 00.95.69h4.915c.969 0 1.371 1.24.588 1.81l-3.976 2.888a1 1 0 00-.363 1.118l1.518 4.674c.3.922-.755 1.688-1.538 1.118l-3.976-2.888a1 1 0 00-1.176 0l-3.976 2.888c-.783.57-1.838-.197-1.538-1.118l1.518-4.674a1 1 0 00-.363-1.118l-3.976-2.888c-.784-.57-.38-1.81.588-1.81h4.914a1 1 0 00.951-.69l1.519-4.674z"></path></svg>;
        case 'user-group': return <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" /></svg>;
        case 'chart-bar': return <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 002 2h2a2 2 0 002-2z" /></svg>;
        case 'chart-pie': return <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M11 3.055A9.001 9.001 0 1020.945 13H11V3.055z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M20.488 9H15V3.512A9.025 9.025 0 0120.488 9z" /></svg>;
        case 'document-report': return <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 17v-2m3 2v-4m3 4v-6m2 10H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" /></svg>;
        case 'speakerphone': return <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M11 5.882V19.24a1.76 1.76 0 01-3.417.592l-2.147-6.15M18 13a3 3 0 100-6M5.436 13.683A4.001 4.001 0 017 6h1.832c4.1 0 7.625-1.234 9.168-3v14c-1.543-1.766-5.067-3-9.168-3H7a3.988 3.988 0 01-1.564-.317z" /></svg>;
        case 'question-mark-circle': return <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8.228 9c.549-1.165 2.03-2 3.772-2 2.21 0 4 1.343 4 3 0 1.4-1.278 2.575-3.006 2.907-.542.104-.994.54-.994 1.093m0 3h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>;
        default: return null;
    }
};

export default function Authenticated({ header, children }) {
    const user = usePage().props.auth.user;
    const [showingNavigationDropdown, setShowingNavigationDropdown] = useState(false);
    const [isSidebarOpen, setIsSidebarOpen] = useState(true);

    const toggleSidebar = () => setIsSidebarOpen(!isSidebarOpen);

    // Defensive check
    if (!user) {
        return <div className="p-6 text-center text-red-600">Session expired. Please login again.</div>;
    }

    const menuItems = [
        { name: 'Dashboard', route: 'dashboard', icon: 'home' },
        ...(user.role === 'mahasiswa' ? [
            { name: 'KRS', route: 'krs', icon: 'document-text' },
            { name: 'KHS & Transkrip', href: '/khs', icon: 'clipboard-list' },
            { name: 'Jadwal Kuliah', route: 'jadwal', icon: 'calendar' },
            { name: 'Absensi', route: 'absensi', icon: 'clock' },
            { name: 'Tugas & Quiz', route: 'tugas', icon: 'pencil' },
            { name: 'Prestasi', route: 'prestasi', icon: 'star' },
        ] : []),
        ...(user.role === 'dosen' ? [
            { name: 'Jadwal Mengajar', route: 'jadwal.dosen', icon: 'calendar' },
            { name: 'Persetujuan KRS', route: 'krs.approval', icon: 'document-text' }, // NEW
            { name: 'Input Nilai', route: 'nilai', icon: 'pencil' },
            { name: 'Absensi Mhs', route: 'absensi', icon: 'users' },
            { name: 'Kelola Tugas', route: 'tugas', icon: 'clipboard-list' },
        ] : []),
        ...(user.role === 'prodi' ? [
            { name: 'Manajemen Kurikulum', route: 'kurikulum', icon: 'document-text' },
            { name: 'Monitoring KRS', route: 'krs.monitoring', icon: 'users' },
            // New Features
            { name: 'Manajemen Dosen', route: 'prodi.manajemen_dosen', icon: 'user-group' },
            { name: 'Laporan Akademik', route: 'prodi.laporan_akademik', icon: 'chart-bar' },
            { name: 'Manajemen Pengguna', route: 'admin.users.index', icon: 'users' },
        ] : []),
        ...(user.role === 'orang_tua' ? [
            { name: 'Monitoring Nilai', route: 'monitoring.nilai', icon: 'chart-pie' },
            { name: 'Monitoring Kehadiran', route: 'monitoring.kehadiran', icon: 'clock' },
            { name: 'Monitoring KHS', route: 'monitoring.khs', icon: 'document-report' },
        ] : []),
        // Shared Features
        { name: 'Pengumuman', route: 'pengumuman', icon: 'speakerphone' },
        { name: 'Bantuan', route: 'bantuan', icon: 'question-mark-circle' },
    ];

    return (
        <div className="min-h-screen bg-gray-100 flex">
            {/* Sidebar */}
            <aside className={`bg-emerald-900 text-white transition-all duration-300 ${isSidebarOpen ? 'w-64' : 'w-20'} min-h-screen fixed left-0 top-0 z-20 shadow-xl overflow-y-auto`}>
                <div className={`h-auto py-6 flex flex-col justify-center border-b border-emerald-700 ${!isSidebarOpen ? 'items-center py-2' : 'items-start pl-6'}`}>
                    <div className="flex items-center space-x-3">
                        {/* USU Logo */}
                        <img
                            src="/logo_usu.png"
                            alt="USU Logo"
                            className={`w-10 h-10 object-contain transition-all duration-300 ${!isSidebarOpen && 'w-8 h-8'}`}
                        />
                        <span className={`text-xl font-bold tracking-wider ${!isSidebarOpen && 'hidden'}`}>SIAKAD</span>
                    </div>

                    <div className={`mt-4 transition-all duration-300 ${!isSidebarOpen && 'hidden'}`}>
                        <p className="text-xs font-bold text-emerald-100 uppercase tracking-widest leading-tight">D3 TEKNIK<br />INFORMATIKA</p>
                        <p className="text-emerald-300 mt-1 text-[10px]">Fakultas Vokasi USU</p>
                    </div>
                </div>

                <nav className="mt-6 px-2 space-y-1">
                    {menuItems.map((item, index) => {
                        // FORCE KHS to be a standard anchor tag
                        if (item.name === 'KHS & Transkrip') {
                            return (
                                <a
                                    key={index}
                                    href="/khs"
                                    className={`flex items-center py-3 px-4 rounded-lg transition-all duration-200 group text-emerald-100 hover:bg-emerald-800 hover:text-white ${window.location.pathname === '/khs' ? 'bg-emerald-800 text-white shadow-md' : ''}`}
                                >
                                    <span className="w-6 h-6 flex-shrink-0 transition-transform group-hover:scale-110">
                                        <Icon name={item.icon} />
                                    </span>
                                    <span className={`ml-3 font-medium ${!isSidebarOpen && 'hidden'}`}>{item.name}</span>
                                </a>
                            );
                        }

                        return (
                            <Link
                                key={index}
                                href={item.route ? route(item.route) : '#'}
                                className={`flex items-center py-3 px-4 rounded-lg transition-all duration-200 group ${route().current(item.route)
                                    ? 'bg-emerald-800 text-white shadow-md'
                                    : 'text-emerald-100 hover:bg-emerald-800 hover:text-white'
                                    }`}
                            >
                                <span className="w-6 h-6 flex-shrink-0 transition-transform group-hover:scale-110">
                                    <Icon name={item.icon} />
                                </span>
                                <span className={`ml-3 font-medium ${!isSidebarOpen && 'hidden'}`}>{item.name}</span>
                            </Link>
                        );
                    })}
                </nav>
            </aside>

            {/* Main Content */}
            <div className={`flex-1 flex flex-col transition-all duration-300 ${isSidebarOpen ? 'ml-64' : 'ml-20'}`}>
                {/* Navbar */}
                <header className="bg-white shadow h-16 flex items-center justify-between px-6 sticky top-0 z-10">
                    <button onClick={toggleSidebar} className="text-gray-500 focus:outline-none">
                        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16"></path></svg>
                    </button>

                    <div className="flex items-center">
                        <span className="text-gray-700 mr-4 font-medium">{user.name || user.username} ({user.role})</span>
                        <div className="relative">
                            <Dropdown>
                                <Dropdown.Trigger>
                                    <span className="inline-flex rounded-md">
                                        <button
                                            type="button"
                                            className="inline-flex items-center px-3 py-2 border border-transparent text-sm leading-4 font-medium rounded-md text-gray-500 bg-white hover:text-gray-700 focus:outline-none transition ease-in-out duration-150"
                                        >
                                            <div className="w-8 h-8 rounded-full bg-green-500 text-white flex items-center justify-center">
                                                {(user.name || user.username).charAt(0).toUpperCase()}
                                            </div>
                                        </button>
                                    </span>
                                </Dropdown.Trigger>

                                <Dropdown.Content>
                                    <Dropdown.Link href={route('profile.edit')}>Profile</Dropdown.Link>
                                    <Dropdown.Link href={route('logout')} method="post" as="button">
                                        Log Out
                                    </Dropdown.Link>
                                </Dropdown.Content>
                            </Dropdown>
                        </div>
                    </div>
                </header>

                {/* Page Header */}
                {header && (
                    <header className="bg-white shadow">
                        <div className="max-w-7xl mx-auto py-6 px-4 sm:px-6 lg:px-8">
                            {header}
                        </div>
                    </header>
                )}

                {/* Page Content */}
                <main className="p-6">
                    {children}
                </main>
            </div>
            {/* Floating Action Button for DIRECT KHS ACCESS (Fail-safe) */}
            <a
                href="/khs"
                className="fixed bottom-8 right-8 bg-red-600 text-white p-4 rounded-full shadow-2xl z-50 hover:bg-red-700 hover:scale-110 transition-transform animate-bounce border-4 border-white"
                title="Akses Darurat KHS"
            >
                <div className="flex items-center space-x-2">
                    <span className="text-2xl font-bold">📄</span>
                    <span className="font-bold">BUKA KHS</span>
                </div>
            </a>
        </div>
    );
}
