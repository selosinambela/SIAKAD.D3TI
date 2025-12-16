import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { Head, useForm } from '@inertiajs/react';
import { useEffect } from 'react';

export default function Create({ auth, orangTuas, dosens }) { // Receive dosens prop
    const { data, setData, post, processing, errors, reset } = useForm({
        name: '',
        username: '',
        email: '',
        password: '',
        password_confirmation: '',
        role: 'mahasiswa',
        nim: '',
        nidn: '',
        phone: '',
        address: '',
        orang_tua_id: '',
        dosen_wali_nidn: '', // New field
    });

    useEffect(() => {
        return () => {
            reset('password', 'password_confirmation');
        };
    }, []);

    const submit = (e) => {
        e.preventDefault();
        post(route('admin.users.store'));
    };

    return (
        <AuthenticatedLayout
            user={auth.user}
            header={<h2 className="font-semibold text-xl text-gray-800 leading-tight">Buat User Baru</h2>}
        >
            <Head title="Create User" />

            <div className="py-12">
                <div className="max-w-2xl mx-auto sm:px-6 lg:px-8">
                    <div className="bg-white overflow-hidden shadow-sm sm:rounded-lg p-6">
                        <form onSubmit={submit}>
                            {/* Role Selection */}
                            <div className="mb-4">
                                <label className="block font-medium text-sm text-gray-700">Role Pengguna</label>
                                <select
                                    className="border-gray-300 focus:border-indigo-500 focus:ring-indigo-500 rounded-md shadow-sm mt-1 block w-full"
                                    value={data.role}
                                    onChange={(e) => setData('role', e.target.value)}
                                >
                                    <option value="mahasiswa">Mahasiswa</option>
                                    <option value="dosen">Dosen</option>
                                    <option value="orang_tua">Orang Tua</option>
                                    <option value="prodi">Admin Prodi</option>
                                </select>
                            </div>

                            {/* Common Fields */}
                            <div className="mb-4">
                                <label className="block font-medium text-sm text-gray-700">Nama Lengkap</label>
                                <input
                                    type="text"
                                    className="border-gray-300 focus:border-indigo-500 focus:ring-indigo-500 rounded-md shadow-sm mt-1 block w-full"
                                    value={data.name}
                                    onChange={(e) => setData('name', e.target.value)}
                                    required
                                />
                                {errors.name && <div className="text-red-600 mt-1">{errors.name}</div>}
                            </div>

                            <div className="mb-4">
                                <label className="block font-medium text-sm text-gray-700">Username (untuk Login)</label>
                                <input
                                    type="text"
                                    className="border-gray-300 focus:border-indigo-500 focus:ring-indigo-500 rounded-md shadow-sm mt-1 block w-full"
                                    value={data.username}
                                    onChange={(e) => setData('username', e.target.value)}
                                    required
                                />
                                {errors.username && <div className="text-red-600 mt-1">{errors.username}</div>}
                            </div>

                            {/* Dynamic Fields based on Role */}
                            {data.role === 'mahasiswa' && (
                                <div className="mb-4 bg-green-50 p-4 rounded border border-green-200 space-y-4">
                                    <div>
                                        <label className="block font-bold text-sm text-green-800">NIM (Nomor Induk Mahasiswa)</label>
                                        <input
                                            type="text"
                                            className="border-gray-300 focus:border-green-500 focus:ring-green-500 rounded-md shadow-sm mt-1 block w-full"
                                            value={data.nim}
                                            onChange={(e) => setData('nim', e.target.value)}
                                            required
                                        />
                                        {errors.nim && <div className="text-red-600 mt-1">{errors.nim}</div>}
                                    </div>

                                    {/* Parent Link Dropdown */}
                                    <div>
                                        <label className="block font-bold text-sm text-green-800">Hubungkan Orang Tua (Opsional)</label>
                                        <select
                                            className="border-gray-300 focus:border-green-500 focus:ring-green-500 rounded-md shadow-sm mt-1 block w-full"
                                            value={data.orang_tua_id}
                                            onChange={(e) => setData('orang_tua_id', e.target.value)}
                                        >
                                            <option value="">-- Pilih Orang Tua --</option>
                                            {orangTuas?.map((ot) => (
                                                <option key={ot.id} value={ot.id}>
                                                    {ot.nama} (ID: {ot.id})
                                                </option>
                                            ))}
                                        </select>
                                        <p className="text-xs text-gray-500 mt-1">*Buat akun Orang Tua terlebih dahulu agar muncul disini.</p>
                                    </div>

                                    {/* PA Link Dropdown */}
                                    <div>
                                        <label className="block font-bold text-sm text-green-800">Dosen Wali / PA</label>
                                        <select
                                            className="border-gray-300 focus:border-green-500 focus:ring-green-500 rounded-md shadow-sm mt-1 block w-full"
                                            value={data.dosen_wali_nidn}
                                            onChange={(e) => setData('dosen_wali_nidn', e.target.value)}
                                        >
                                            <option value="">-- Pilih Dosen Wali --</option>
                                            {dosens?.map((dosen) => (
                                                <option key={dosen.nidn} value={dosen.nidn}>
                                                    {dosen.nama} (NIDN: {dosen.nidn})
                                                </option>
                                            ))}
                                        </select>
                                    </div>
                                </div>
                            )}

                            {data.role === 'dosen' && (
                                <div className="mb-4 bg-blue-50 p-4 rounded border border-blue-200">
                                    <label className="block font-bold text-sm text-blue-800">NIDN (Nomor Induk Dosen)</label>
                                    <input
                                        type="text"
                                        className="border-gray-300 focus:border-blue-500 focus:ring-blue-500 rounded-md shadow-sm mt-1 block w-full"
                                        value={data.nidn}
                                        onChange={(e) => setData('nidn', e.target.value)}
                                        required
                                    />
                                    {errors.nidn && <div className="text-red-600 mt-1">{errors.nidn}</div>}
                                </div>
                            )}

                            <div className="mb-4">
                                <label className="block font-medium text-sm text-gray-700">Email (Opsional)</label>
                                <input
                                    type="email"
                                    className="border-gray-300 focus:border-indigo-500 focus:ring-indigo-500 rounded-md shadow-sm mt-1 block w-full"
                                    value={data.email}
                                    onChange={(e) => setData('email', e.target.value)}
                                />
                                {errors.email && <div className="text-red-600 mt-1">{errors.email}</div>}
                            </div>

                            {/* Additional Info */}
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                                <div>
                                    <label className="block font-medium text-sm text-gray-700">Nomor Telepon / WA</label>
                                    <input
                                        type="text"
                                        className="border-gray-300 focus:border-indigo-500 focus:ring-indigo-500 rounded-md shadow-sm mt-1 block w-full"
                                        value={data.phone}
                                        onChange={(e) => setData('phone', e.target.value)}
                                    />
                                    {errors.phone && <div className="text-red-600 mt-1">{errors.phone}</div>}
                                </div>
                                <div>
                                    <label className="block font-medium text-sm text-gray-700">Alamat</label>
                                    <input
                                        type="text"
                                        className="border-gray-300 focus:border-indigo-500 focus:ring-indigo-500 rounded-md shadow-sm mt-1 block w-full"
                                        value={data.address}
                                        onChange={(e) => setData('address', e.target.value)}
                                    />
                                    {errors.address && <div className="text-red-600 mt-1">{errors.address}</div>}
                                </div>
                            </div>

                            <div className="mb-4">
                                <label className="block font-medium text-sm text-gray-700">Password</label>
                                <input
                                    type="password"
                                    className="border-gray-300 focus:border-indigo-500 focus:ring-indigo-500 rounded-md shadow-sm mt-1 block w-full"
                                    value={data.password}
                                    onChange={(e) => setData('password', e.target.value)}
                                    required
                                />
                                {errors.password && <div className="text-red-600 mt-1">{errors.password}</div>}
                            </div>

                            <div className="mb-4">
                                <label className="block font-medium text-sm text-gray-700">Konfirmasi Password</label>
                                <input
                                    type="password"
                                    className="border-gray-300 focus:border-indigo-500 focus:ring-indigo-500 rounded-md shadow-sm mt-1 block w-full"
                                    value={data.password_confirmation}
                                    onChange={(e) => setData('password_confirmation', e.target.value)}
                                    required
                                />
                            </div>

                            <div className="flex items-center justify-end mt-4">
                                <button
                                    className="ml-4 bg-gray-800 border border-transparent rounded-md font-semibold text-xs text-white uppercase tracking-widest hover:bg-gray-700 active:bg-gray-900 focus:outline-none focus:border-gray-900 focus:ring ring-gray-300 disabled:opacity-25 transition ease-in-out duration-150 px-4 py-2"
                                    disabled={processing}
                                >
                                    Buat User
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            </div>
        </AuthenticatedLayout>
    );
}
