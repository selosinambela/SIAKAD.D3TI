import ApplicationLogo from '@/Components/ApplicationLogo';
import { Link } from '@inertiajs/react';

export default function Guest({ children }) {
    return (
        <div className="min-h-screen flex flex-col sm:justify-center items-center pt-6 sm:pt-0 bg-gray-100">
            <div className="w-full sm:max-w-md mt-6 px-6 py-4 bg-white shadow-md overflow-hidden sm:rounded-lg hidden">
                {/* Hidden container, Login.jsx handles its own layout */}
                {children}
            </div>
            {/* We just return children directly because Login.jsx has full page layout. 
                 But for other guest pages, we might need structure. 
                 For now, let's just render children to support the Login.jsx standalone design.
             */}
            {children}
        </div>
    );
}
