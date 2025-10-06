import { Link, Head } from "@inertiajs/react";
import { Fragment } from "react";

// Data untuk fitur unggulan agar lebih mudah dikelola
const features = [
    {
        icon: "✨",
        title: "Desain Elegan & Modern",
        description:
            "Pilih dari berbagai template indah yang dirancang secara profesional untuk setiap gaya pernikahan.",
    },
    {
        icon: "💬",
        title: "RSVP & Buku Tamu Digital",
        description:
            "Dapatkan konfirmasi kehadiran dan ucapan selamat dari tamu secara real-time langsung di dasbor Anda.",
    },
    {
        icon: "🔗",
        title: "Mudah Dibagikan",
        description:
            "Bagikan satu link undangan ke semua tamu melalui WhatsApp atau media sosial dengan preview yang menarik.",
    },
    {
        icon: "📱",
        title: "QR Code Check-in Tamu",
        description:
            "Gantikan buku tamu fisik dengan sistem check-in modern untuk proses yang cepat dan bebas antrean.",
    },
    {
        icon: "🖼️",
        title: "Galeri Foto & Cerita",
        description:
            "Bagikan momen pre-wedding dan kisah cinta Anda dalam galeri foto yang menawan.",
    },
    {
        icon: "💖",
        title: "Gratis Selamanya",
        description:
            "Nikmati semua fitur premium tanpa biaya tersembunyi. Fokus pada hari bahagiamu, kami urus undangannya.",
    },
];

export default function Welcome({ auth, canLogin, canRegister }) {
    const primaryColor = "#6D94C5";

    return (
        <Fragment>
            <Head title="Wedding's - Undangan Pernikahan Digital Gratis" />

            <div className="bg-white text-gray-800 antialiased">
                {/* Header Navigasi */}
                <header className="fixed top-0 left-0 right-0 bg-white/80 backdrop-blur-md shadow-sm z-50">
                    <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex justify-between items-center">
                        <Link
                            href="/"
                            className="text-3xl font-bold"
                            style={{ color: primaryColor }}
                        >
                            Wedding's
                        </Link>
                        <div className="flex items-center space-x-4">
                            {canLogin && (
                                <Link
                                    href={route("login")}
                                    className="text-gray-600 hover:text-gray-900 font-medium transition duration-300"
                                >
                                    Login
                                </Link>
                            )}
                            {canRegister && (
                                <Link
                                    href={route("register")}
                                    className="text-white px-5 py-2.5 rounded-lg font-semibold hover:opacity-90 transition duration-300 shadow-md"
                                    style={{ backgroundColor: primaryColor }}
                                >
                                    Daftar Gratis
                                </Link>
                            )}
                        </div>
                    </nav>
                </header>

                <main>
                    {/* Hero Section */}
                    <section className="relative flex items-center justify-center min-h-screen bg-gray-50 pt-24 pb-12 overflow-hidden">
                        <div className="absolute inset-0 bg-gradient-to-br from-white via-transparent to-[#6D94C5]/20"></div>
                        <div className="relative max-w-4xl text-center px-4 z-10">
                            <h1 className="text-5xl md:text-6xl font-extrabold leading-tight mb-4 text-gray-900">
                                Undangan Pernikahan Digital Elegan.{" "}
                                <span style={{ color: primaryColor }}>
                                    Gratis Selamanya.
                                </span>
                            </h1>
                            <p className="text-xl md:text-2xl mb-8 text-gray-600">
                                Rancang momen spesialmu dengan mudah. Cepat,
                                indah, dan tanpa biaya.
                            </p>
                            <Link
                                href={route("register")}
                                className="inline-block text-white px-8 py-4 rounded-full text-lg font-semibold hover:opacity-90 transition duration-300 shadow-lg transform hover:scale-105"
                                style={{ backgroundColor: primaryColor }}
                            >
                                Buat Undangan Sekarang
                            </Link>
                        </div>
                    </section>

                    {/* Fitur Unggulan */}
                    <section id="features" className="py-20 bg-white">
                        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
                            <h2 className="text-4xl font-bold mb-4 text-gray-800">
                                Satu Platform, Semua Kebutuhanmu
                            </h2>
                            <p className="text-lg text-gray-600 mb-12 max-w-2xl mx-auto">
                                Dari manajemen tamu hingga galeri kenangan,
                                semua fitur yang Anda butuhkan ada di sini.
                            </p>
                            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
                                {features.map((feature, index) => (
                                    <div
                                        key={index}
                                        className="bg-gray-50/70 p-8 rounded-xl shadow-sm hover:shadow-lg transition-shadow duration-300 transform hover:-translate-y-1"
                                    >
                                        <div className="text-5xl mb-4">
                                            {feature.icon}
                                        </div>
                                        <h3 className="text-2xl font-semibold mb-2 text-gray-800">
                                            {feature.title}
                                        </h3>
                                        <p className="text-gray-600">
                                            {feature.description}
                                        </p>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </section>

                    {/* CTA Penutup */}
                    <section
                        className="py-20 text-white text-center"
                        style={{ backgroundColor: primaryColor }}
                    >
                        <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent"></div>
                        <div className="relative max-w-4xl mx-auto px-4">
                            <h2 className="text-4xl font-bold mb-6">
                                Momen Bahagiamu, Undangan Sempurnamu. <br />{" "}
                                Mulai Rancang Sekarang!
                            </h2>
                            <Link
                                href={route("register")}
                                className="inline-block bg-white px-8 py-4 rounded-full text-lg font-semibold hover:bg-gray-100 transition duration-300 shadow-lg transform hover:scale-105"
                                style={{ color: primaryColor }}
                            >
                                Daftar Sekarang, Gratis!
                            </Link>
                        </div>
                    </section>
                </main>

                {/* Footer */}
                <footer className="bg-gray-800 text-gray-400 py-8 text-center">
                    <p>
                        &copy; {new Date().getFullYear()} Wedding's. Dibuat
                        dengan ❤️ untuk hari spesialmu.
                    </p>
                </footer>
            </div>
        </Fragment>
    );
}
