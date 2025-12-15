import { useEffect, useState } from 'react';
import Checkbox from '@/Components/Checkbox';
import SplashScreen from '@/Components/SplashScreen';
import GuestLayout from '@/Layouts/GuestLayout';
import InputError from '@/Components/InputError';
import InputLabel from '@/Components/InputLabel';
import PrimaryButton from '@/Components/PrimaryButton';
import TextInput from '@/Components/TextInput';
import { Head, Link, useForm } from '@inertiajs/react';

export default function Login({ status, canResetPassword }) {
    const { data, setData, post, processing, errors, reset } = useForm({
        username: '',
        password: '',
        remember: false,
    });

    const [activeTab, setActiveTab] = useState('mahasiswa');
    const [showSplash, setShowSplash] = useState(false);

    useEffect(() => {
        // Check if splash has been shown in this session
        const hasSeenSplash = sessionStorage.getItem('hasSeenSplash');
        if (!hasSeenSplash) {
            setShowSplash(true);
            sessionStorage.setItem('hasSeenSplash', 'true');
        }

        return () => {
            reset('password');
        };
    }, []);

    const handleSplashFinish = () => {
        setShowSplash(false);
    };

    const submit = (e) => {
        e.preventDefault();
        post(route('login'));
    };

    const tabs = [
        { id: 'mahasiswa', label: 'Mahasiswa' },
        { id: 'dosen', label: 'Dosen' },
        { id: 'prodi', label: 'Program Studi' },
        { id: 'orang_tua', label: 'Orang Tua' },
    ];

    return (
        <>
            <Head title="Log in" />

            {showSplash && <SplashScreen onFinish={handleSplashFinish} />}

            <div className="flex flex-col items-center justify-center min-h-screen bg-gradient-to-br from-green-500 to-emerald-600 p-4">
                <div className="w-full max-w-md bg-white/90 backdrop-blur-sm rounded-2xl shadow-xl overflow-hidden">
                    <div className="p-6 text-center border-b border-gray-200 bg-gray-50/50">
                        <div className="flex justify-center mb-2">
                            {/* USU Logo */}
                            <img
                                src="/logo_usu.png"
                                alt="Logo USU"
                                className="w-16 h-16 mb-2 drop-shadow-md"
                            />
                        </div>
                        <h2 className="text-2xl font-bold text-gray-800">SIAKAD D3 TI Vokasi</h2>
                        <p className="text-sm text-gray-600">Sistem Informasi Akademik</p>
                    </div>

                    <div className="p-6">
                        <div className="mb-6">
                            <h3 className="text-center text-lg font-medium text-gray-700 mb-4">Masuk ke Akun Anda</h3>
                            <div className="grid grid-cols-4 gap-1 p-1 bg-gray-100 rounded-lg">
                                {tabs.map((tab) => (
                                    <button
                                        key={tab.id}
                                        onClick={() => setActiveTab(tab.id)}
                                        className={`p-2 text-xs font-semibold rounded-md transition-all duration-200 ${activeTab === tab.id
                                            ? 'bg-white text-green-600 shadow-sm'
                                            : 'text-gray-500 hover:text-gray-700'
                                            }`}
                                    >
                                        {tab.label}
                                    </button>
                                ))}
                            </div>
                        </div>

                        {status && <div className="mb-4 font-medium text-sm text-green-600">{status}</div>}

                        <form onSubmit={submit}>
                            <div>
                                <InputLabel htmlFor="username" value="Username" className="text-gray-700" />
                                <TextInput
                                    id="username"
                                    type="text"
                                    name="username"
                                    value={data.username}
                                    className="mt-1 block w-full border-gray-300 focus:border-green-500 focus:ring-green-500 rounded-lg"
                                    isFocused={true}
                                    onChange={(e) => setData('username', e.target.value)}
                                    placeholder="Masukkan username"
                                />
                                <InputError message={errors.username} className="mt-2" />
                            </div>

                            <div className="mt-4">
                                <InputLabel htmlFor="password" value="Password" className="text-gray-700" />
                                <TextInput
                                    id="password"
                                    type="password"
                                    name="password"
                                    value={data.password}
                                    className="mt-1 block w-full border-gray-300 focus:border-green-500 focus:ring-green-500 rounded-lg"
                                    autoComplete="current-password"
                                    onChange={(e) => setData('password', e.target.value)}
                                    placeholder="Masukkan password"
                                />
                                <InputError message={errors.password} className="mt-2" />
                            </div>

                            <div className="block mt-4 flex justify-between items-center">
                                <label className="flex items-center">
                                    <Checkbox
                                        name="remember"
                                        checked={data.remember}
                                        onChange={(e) => setData('remember', e.target.checked)}
                                    />
                                    <span className="ms-2 text-sm text-gray-600">Ingat saya</span>
                                </label>
                                {canResetPassword && (
                                    <Link
                                        href={route('password.request')}
                                        className="underline text-sm text-gray-600 hover:text-gray-900 rounded-md focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500"
                                    >
                                        Lupa password?
                                    </Link>
                                )}
                            </div>

                            <div className="mt-6">
                                <PrimaryButton className="w-full flex justify-center py-3 bg-gradient-to-r from-green-500 to-emerald-500 hover:from-green-600 hover:to-emerald-600 border-none shadow-md transition-all duration-300 transform hover:-translate-y-0.5" disabled={processing}>
                                    Masuk
                                </PrimaryButton>
                            </div>
                        </form>
                    </div>
                </div>
            </div>
        </>
    );
}
