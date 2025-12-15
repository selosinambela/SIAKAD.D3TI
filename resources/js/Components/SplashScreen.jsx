import { useEffect, useState } from 'react';

export default function SplashScreen({ onFinish }) {
    const [isVisible, setIsVisible] = useState(true);

    useEffect(() => {
        // Start fading out after 2 seconds
        const timer = setTimeout(() => {
            setIsVisible(false);
        }, 2000);

        // Call onFinish after fade out completes (2s + 0.5s transition)
        const finishTimer = setTimeout(() => {
            onFinish();
        }, 2500);

        return () => {
            clearTimeout(timer);
            clearTimeout(finishTimer);
        };
    }, [onFinish]);

    return (
        <div
            className={`fixed inset-0 z-50 flex flex-col items-center justify-center bg-gradient-to-br from-emerald-900 to-green-900 transition-opacity duration-500 ease-in-out ${isVisible ? 'opacity-100' : 'opacity-0 pointer-events-none'
                }`}
        >
            <div className="flex flex-col items-center animate-pulse">
                <img
                    src="/logo_usu.png"
                    alt="USU Logo"
                    className="w-32 h-32 mb-6 object-contain drop-shadow-2xl"
                />
                <h1 className="text-3xl font-bold text-white tracking-widest text-center">
                    SIAKAD
                </h1>
                <p className="text-xl text-emerald-300 font-medium tracking-wide mt-2 text-center">
                    D3 TEKNIK INFORMATIKA
                </p>
                <p className="text-sm text-emerald-400/70 mt-4 tracking-wider uppercase">
                    Fakultas Vokasi USU
                </p>
            </div>
        </div>
    );
}
