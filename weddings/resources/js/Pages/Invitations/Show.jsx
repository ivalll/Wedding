import { Head } from "@inertiajs/react";
import { Fragment, useEffect, useState } from "react";

// --- Komponen-komponen Kecil ---

function Section({ children, className = "" }) {
    return (
        <section className={`py-16 md:py-20 px-4 ${className}`}>
            <div className="max-w-4xl mx-auto text-center">{children}</div>
        </section>
    );
}

function EventCard({ event }) {
    // Fungsi untuk memformat tanggal ke format Indonesia
    const formatDate = (dateString) => {
        const options = {
            weekday: "long",
            year: "numeric",
            month: "long",
            day: "numeric",
        };
        return new Date(dateString).toLocaleDateString("id-ID", options);
    };

    return (
        <div className="bg-white/80 backdrop-blur-sm rounded-xl shadow-lg p-6 md:p-8 w-full max-w-md mx-auto transform hover:scale-105 transition-transform duration-300">
            <h3 className="text-3xl font-bold" style={{ color: "#6D94C5" }}>
                {event.title}
            </h3>
            <p className="mt-4 text-lg text-gray-700">
                {formatDate(event.event_date)}
            </p>
            <p className="text-lg text-gray-700">
                Pukul {event.start_time} WIB - Selesai
            </p>
            <p className="mt-4 text-gray-600">{event.address}</p>
            {event.map_url && (
                <a
                    href={event.map_url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-block mt-4 px-6 py-2 bg-[#6D94C5] text-white rounded-full hover:bg-[#577a9e] transition-colors duration-300"
                >
                    Lihat Peta
                </a>
            )}
        </div>
    );
}

// --- Komponen Utama Halaman Undangan ---

/**
 * @typedef {object} Event
 * @property {number} id
 * @property {string} title
 * @property {string} event_date
 * @property {string} start_time
 * @property {string} address
 * @property {string} map_url
 */

/**
 * @typedef {object} Invitation
 * @property {number} id
 * @property {string} groom_name
 * @property {string} bride_name
 * @property {string|null} groom_fullname
 * @property {string|null} bride_fullname
 * @property {string|null} groom_parents
 * @property {string|null} bride_parents
 * @property {Event[]} events
 */

/**
 * @param {object} props
 * @param {Invitation} props.invitation
 * @param {string} props.guestName
 */
export default function Show({ invitation, guestName }) {
    const [isOpened, setIsOpened] = useState(false);

    if (!isOpened) {
        return (
            <div className="fixed inset-0 bg-[#6D94C5] flex flex-col items-center justify-center text-white text-center p-4 z-50">
                <Head
                    title={`Undangan Pernikahan ${invitation.groom_name} & ${invitation.bride_name}`}
                />
                <h2 className="text-xl">The Wedding Of</h2>
                <h1 className="text-5xl font-bold my-4">
                    {invitation.groom_name} & {invitation.bride_name}
                </h1>
                <p className="text-lg">Kepada Yth.</p>
                <p className="text-2xl font-semibold mt-2">{guestName}</p>
                <button
                    onClick={() => setIsOpened(true)}
                    className="mt-8 px-8 py-3 bg-white text-[#6D94C5] rounded-full font-bold hover:bg-gray-200 transition-all transform hover:scale-110"
                >
                    Buka Undangan
                </button>
            </div>
        );
    }

    return (
        <Fragment>
            <Head
                title={`Undangan Pernikahan ${invitation.groom_name} & ${invitation.bride_name}`}
            />

            <div className="font-sans bg-gray-50 text-gray-800">
                {/* Hero Section */}
                <header className="min-h-screen flex flex-col items-center justify-center text-center p-4 bg-gradient-to-br from-white to-[#6D94C5]/30">
                    <h2 className="text-xl text-gray-600">The Wedding Of</h2>
                    <h1
                        className="text-6xl md:text-8xl font-extrabold my-4"
                        style={{ color: "#6D94C5" }}
                    >
                        {invitation.groom_name} & {invitation.bride_name}
                    </h1>
                    <p className="text-lg text-gray-700">
                        Kami mengundang Anda untuk merayakan hari bahagia kami.
                    </p>
                </header>

                <main>
                    {/* Informasi Mempelai */}
                    <Section className="bg-white">
                        <p className="text-lg text-gray-600 mb-8">
                            Dengan memohon rahmat dan ridho Tuhan Yang Maha Esa,
                            kami bermaksud menyelenggarakan pernikahan
                            putra-putri kami:
                        </p>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
                            <div className="groom">
                                <h2 className="text-4xl font-bold mb-2">
                                    {invitation.groom_fullname ||
                                        invitation.groom_name}
                                </h2>
                                <p className="text-gray-700">Putra dari</p>
                                <p className="font-semibold">
                                    {invitation.groom_parents}
                                </p>
                            </div>
                            <div
                                className="text-5xl font-bold"
                                style={{ color: "#6D94C5" }}
                            >
                                &
                            </div>
                            <div className="bride">
                                <h2 className="text-4xl font-bold mb-2">
                                    {invitation.bride_fullname ||
                                        invitation.bride_name}
                                </h2>
                                <p className="text-gray-700">Putri dari</p>
                                <p className="font-semibold">
                                    {invitation.bride_parents}
                                </p>
                            </div>
                        </div>
                    </Section>

                    {/* Detail Acara */}
                    <Section className="bg-gradient-to-b from-gray-50 to-[#6D94C5]/20">
                        <h2 className="text-4xl md:text-5xl font-bold mb-12">
                            Save The Date
                        </h2>
                        <div className="flex flex-col space-y-8">
                            {invitation.events.map((event) => (
                                <EventCard key={event.id} event={event} />
                            ))}
                        </div>
                    </Section>
                </main>

                {/* Footer */}
                <footer
                    className="py-12 text-center"
                    style={{ backgroundColor: "#6D94C5", color: "white" }}
                >
                    <p className="text-lg">
                        Merupakan suatu kehormatan dan kebahagiaan bagi kami
                        apabila Bapak/Ibu/Saudara/i berkenan hadir untuk
                        memberikan doa restu.
                    </p>
                    <p className="mt-8 text-3xl font-bold">Terima Kasih</p>
                    <h3 className="text-4xl font-extrabold mt-2">
                        {invitation.groom_name} & {invitation.bride_name}
                    </h3>
                </footer>
            </div>
        </Fragment>
    );
}
