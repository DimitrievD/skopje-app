import React from 'react';
import { Book, Bus, MapPin, Users, Briefcase, GraduationCap } from 'lucide-react';

const CityLifePage: React.FC = () => {
    return (
        <div className="city-life-page min-h-screen bg-gray-50">

            {/* Hero */}
            <div className="relative h-[50vh] bg-cover bg-center flex items-center justify-center text-white"
                style={{ backgroundImage: 'linear-gradient(rgba(0,0,0,0.6),rgba(0,0,0,0.6)), url(/images/city-life.jpg)' }}>
                <div className="text-center max-w-3xl px-4">
                    <h1 className="text-5xl font-bold mb-6">Live, Study & Work</h1>
                    <p className="text-xl">Your essential guide to daily life in Skopje. For residents, students, and nomads.</p>
                </div>
            </div>

            <div className="container mx-auto px-4 py-16">

                {/* Public Services */}
                <section className="mb-20">
                    <h2 className="text-3xl font-bold mb-8 flex items-center gap-3">
                        <Bus className="text-blue-600" /> Public Services
                    </h2>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                        <div className="bg-white p-8 rounded-2xl shadow-sm border-l-4 border-blue-600">
                            <h3 className="text-2xl font-bold mb-4">Public Transport (JSP)</h3>
                            <p className="text-gray-600 mb-6">Navigate the city with ease. Check bus routes, schedules, and bus stop locations.</p>
                            <button className="bg-blue-100 text-blue-700 px-6 py-2 rounded-lg font-semibold hover:bg-blue-200">View Bus Maps</button>
                        </div>
                        <div className="bg-white p-8 rounded-2xl shadow-sm border-l-4 border-emerald-600">
                            <h3 className="text-2xl font-bold mb-4 flex items-center gap-2"><Book className="w-6 h-6" /> Public Libraries</h3>
                            <p className="text-gray-600 mb-6">Find quiet study spots and access vast collections at "Braka Miladinovci" and NUB "St. Kliment Ohridski".</p>
                            <button className="bg-emerald-100 text-emerald-700 px-6 py-2 rounded-lg font-semibold hover:bg-emerald-200">Find Libraries</button>
                        </div>
                    </div>
                </section>

                {/* Social & Work */}
                <section className="mb-20">
                    <h2 className="text-3xl font-bold mb-8 flex items-center gap-3">
                        <Users className="text-purple-600" /> Social & Work
                    </h2>
                    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                        {/* Coworking */}
                        <div className="bg-white rounded-xl shadow-sm overflow-hidden group">
                            <div className="h-48 bg-gray-200 relative">
                                <img src="/images/coworking.jpg" alt="Coworking" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                                <div className="absolute top-4 right-4 bg-purple-600 text-white p-2 rounded-full"><Briefcase size={20} /></div>
                            </div>
                            <div className="p-6">
                                <h3 className="text-xl font-bold mb-2">Coworking Spaces</h3>
                                <p className="text-gray-600 mb-4">Public Room, Netaville, and more hubs for digital nomads.</p>
                                <a href="#" className="text-purple-600 font-medium hover:underline">See Locations →</a>
                            </div>
                        </div>

                        {/* Neighborhoods */}
                        <div className="bg-white rounded-xl shadow-sm overflow-hidden group">
                            <div className="h-48 bg-gray-200 relative">
                                <img src="/images/neighborhoods.jpg" alt="Neighborhoods" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                                <div className="absolute top-4 right-4 bg-orange-600 text-white p-2 rounded-full"><MapPin size={20} /></div>
                            </div>
                            <div className="p-6">
                                <h3 className="text-xl font-bold mb-2">Neighborhood Guide</h3>
                                <p className="text-gray-600 mb-4">Find your vibe. From urban Aerodrom to chill Karposh.</p>
                                <a href="#" className="text-orange-600 font-medium hover:underline">Explore Areas →</a>
                            </div>
                        </div>

                        {/* Clubs */}
                        <div className="bg-white rounded-xl shadow-sm overflow-hidden group">
                            <div className="h-48 bg-gray-200 relative">
                                <img src="/images/running.jpg" alt="Clubs" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                                <div className="absolute top-4 right-4 bg-red-600 text-white p-2 rounded-full"><Users size={20} /></div>
                            </div>
                            <div className="p-6">
                                <h3 className="text-xl font-bold mb-2">Community Clubs</h3>
                                <p className="text-gray-600 mb-4">Skopje Run, Vodno Hiking, and sports activities.</p>
                                <a href="#" className="text-red-600 font-medium hover:underline">Join a Club →</a>
                            </div>
                        </div>
                    </div>
                </section>

                {/* Education */}
                <section>
                    <h2 className="text-3xl font-bold mb-8 flex items-center gap-3">
                        <GraduationCap className="text-indigo-600" /> Education
                    </h2>
                    <div className="bg-indigo-50 rounded-3xl p-8 md:p-12">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
                            <div>
                                <h3 className="text-2xl font-bold mb-4">Universities & Faculties</h3>
                                <p className="text-lg text-gray-700 mb-6">
                                    Information for prospective and current students. UKIM, American College, and private institutions.
                                </p>
                                <ul className="space-y-3 mb-8">
                                    <li className="flex items-center gap-2 text-gray-700">✓ UKIM Campus Map</li>
                                    <li className="flex items-center gap-2 text-gray-700">✓ Student Dorms Info</li>
                                    <li className="flex items-center gap-2 text-gray-700">✓ International Student Guide</li>
                                </ul>
                                <button className="bg-indigo-600 text-white px-8 py-3 rounded-full font-bold hover:bg-indigo-700 transition">Student Resources</button>
                            </div>
                            <div className="h-64 md:h-full rounded-2xl overflow-hidden shadow-lg transform rotate-2 hover:rotate-0 transition-transform">
                                <img src="/images/university.jpg" alt="University" className="w-full h-full object-cover" />
                            </div>
                        </div>
                    </div>
                </section>

            </div>
        </div>
    );
};

export default CityLifePage;
