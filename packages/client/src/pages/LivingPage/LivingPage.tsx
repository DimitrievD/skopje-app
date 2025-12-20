import React from 'react';

const LivingPage: React.FC = () => {
    return (
        <div className="min-h-screen bg-gray-50 pt-20">
            <div className="max-w-7xl mx-auto px-4 py-8">
                <h1 className="text-4xl font-bold text-gray-900 mb-6">Living in Skopje</h1>
                <p className="text-lg text-gray-600 mb-8">
                    Essential information for residents, students, and newcomers.
                </p>

                {/* Placeholder Sections */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-100">
                        <h2 className="text-2xl font-bold mb-4">Public Services</h2>
                        <p className="text-gray-600">JSP Transport, Public Libraries, and Municipal Services.</p>
                    </div>
                    <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-100">
                        <h2 className="text-2xl font-bold mb-4">Education</h2>
                        <p className="text-gray-600">Universities, Faculties, and Student Life.</p>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default LivingPage;
