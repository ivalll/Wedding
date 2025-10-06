import AuthenticatedLayout from "../../Layouts/AuthenticatedLayout";
import { Head, Link, useForm } from "@inertiajs/react";

// -- Komponen UI --
// Idealnya, komponen ini berada di folder terpisah, tapi kita letakkan di sini untuk memastikan file mandiri.
function TextInput({
    label,
    name,
    value,
    onChange,
    placeholder = "",
    error = null,
    type = "text",
    ...props
}) {
    return (
        <div>
            <label
                htmlFor={name}
                className="block text-sm font-medium text-gray-700"
            >
                {label}
            </label>
            <input
                id={name}
                name={name}
                type={type}
                value={value}
                onChange={onChange}
                placeholder={placeholder}
                className={`mt-1 block w-full border-gray-300 rounded-md shadow-sm focus:ring-[#6D94C5] focus:border-[#6D94C5] ${
                    error ? "border-red-500" : ""
                }`}
                {...props}
            />
            {error && <p className="text-sm text-red-600 mt-1">{error}</p>}
        </div>
    );
}

function PrimaryButton({ children, className = "", disabled, ...props }) {
    return (
        <button
            className={
                `inline-flex items-center px-4 py-2 bg-[#6D94C5] border border-transparent rounded-md font-semibold text-xs text-white uppercase tracking-widest hover:bg-[#577a9e] focus:bg-[#577a9e] active:bg-[#4a6886] focus:outline-none focus:ring-2 focus:ring-[#6D94C5] focus:ring-offset-2 transition ease-in-out duration-150 ${
                    disabled && "opacity-25"
                } ` + className
            }
            disabled={disabled}
            {...props}
        >
            {children}
        </button>
    );
}
// -- Akhir Komponen UI --

/**
 * @typedef {object} Event
 * @property {number|null} id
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
 * @param {object} props.auth
 * @param {Invitation} props.invitation
 */
export default function Edit({ auth, invitation }) {
    const { data, setData, patch, errors, processing, recentlySuccessful } =
        useForm({
            groom_name: invitation.groom_name,
            bride_name: invitation.bride_name,
            groom_fullname: invitation.groom_fullname || "",
            bride_fullname: invitation.bride_fullname || "",
            groom_parents: invitation.groom_parents || "",
            bride_parents: invitation.bride_parents || "",
            events: invitation.events || [],
        });

    const handleEventChange = (index, field, value) => {
        const updatedEvents = [...data.events];
        updatedEvents[index][field] = value;
        setData("events", updatedEvents);
    };

    const addEvent = () => {
        setData("events", [
            ...data.events,
            {
                id: null,
                title: "",
                event_date: "",
                start_time: "",
                address: "",
                map_url: "",
            },
        ]);
    };

    const removeEvent = (index) => {
        setData(
            "events",
            data.events.filter((_, i) => i !== index)
        );
    };

    const submit = (e) => {
        e.preventDefault();
        patch(route("invitations.update", invitation.id), {
            preserveScroll: true,
        });
    };

    return (
        <AuthenticatedLayout
            user={auth.user}
            header={
                <div className="flex justify-between items-center">
                    <h2 className="font-semibold text-xl text-gray-800 leading-tight">
                        Edit Undangan: {invitation.groom_name} &{" "}
                        {invitation.bride_name}
                    </h2>
                    <Link
                        href={route("dashboard")}
                        className="text-sm text-gray-600 hover:text-gray-900"
                    >
                        &larr; Kembali ke Dasbor
                    </Link>
                </div>
            }
        >
            <Head title="Edit Undangan" />

            <div className="py-12">
                <div className="max-w-7xl mx-auto sm:px-6 lg:px-8">
                    <form onSubmit={submit}>
                        {/* Bagian Informasi Mempelai */}
                        <div className="bg-white overflow-hidden shadow-sm sm:rounded-lg mb-6">
                            <div className="p-6">
                                <h3 className="text-xl font-semibold border-b pb-3 mb-4">
                                    Informasi Mempelai
                                </h3>
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                    <div className="space-y-4 p-6 bg-gray-50 rounded-lg">
                                        <h4 className="text-lg font-semibold border-b pb-2">
                                            Mempelai Pria
                                        </h4>
                                        <TextInput
                                            label="Nama Panggilan"
                                            value={data.groom_name}
                                            onChange={(e) =>
                                                setData(
                                                    "groom_name",
                                                    e.target.value
                                                )
                                            }
                                            error={errors.groom_name}
                                        />
                                        <TextInput
                                            label="Nama Lengkap"
                                            value={data.groom_fullname}
                                            onChange={(e) =>
                                                setData(
                                                    "groom_fullname",
                                                    e.target.value
                                                )
                                            }
                                            error={errors.groom_fullname}
                                        />
                                        <TextInput
                                            label="Nama Orang Tua"
                                            value={data.groom_parents}
                                            onChange={(e) =>
                                                setData(
                                                    "groom_parents",
                                                    e.target.value
                                                )
                                            }
                                            placeholder="Contoh: Bapak John Doe & Ibu Jane Doe"
                                            error={errors.groom_parents}
                                        />
                                    </div>
                                    <div className="space-y-4 p-6 bg-gray-50 rounded-lg">
                                        <h4 className="text-lg font-semibold border-b pb-2">
                                            Mempelai Wanita
                                        </h4>
                                        <TextInput
                                            label="Nama Panggilan"
                                            value={data.bride_name}
                                            onChange={(e) =>
                                                setData(
                                                    "bride_name",
                                                    e.target.value
                                                )
                                            }
                                            error={errors.bride_name}
                                        />
                                        <TextInput
                                            label="Nama Lengkap"
                                            value={data.bride_fullname}
                                            onChange={(e) =>
                                                setData(
                                                    "bride_fullname",
                                                    e.target.value
                                                )
                                            }
                                            error={errors.bride_fullname}
                                        />
                                        <TextInput
                                            label="Nama Orang Tua"
                                            value={data.bride_parents}
                                            onChange={(e) =>
                                                setData(
                                                    "bride_parents",
                                                    e.target.value
                                                )
                                            }
                                            placeholder="Contoh: Bapak Smith & Ibu Smith"
                                            error={errors.bride_parents}
                                        />
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Bagian Detail Acara */}
                        <div className="bg-white overflow-hidden shadow-sm sm:rounded-lg">
                            <div className="p-6">
                                <h3 className="text-xl font-semibold border-b pb-3 mb-4">
                                    Detail Acara
                                </h3>
                                <div className="space-y-6">
                                    {data.events.map((event, index) => (
                                        <div
                                            key={index}
                                            className="p-4 border rounded-lg bg-gray-50 relative"
                                        >
                                            <button
                                                type="button"
                                                onClick={() =>
                                                    removeEvent(index)
                                                }
                                                className="absolute top-2 right-2 text-red-500 hover:text-red-700 font-bold text-xl"
                                            >
                                                &times;
                                            </button>
                                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                                <TextInput
                                                    label="Nama Acara (cth: Akad Nikah)"
                                                    value={event.title}
                                                    onChange={(e) =>
                                                        handleEventChange(
                                                            index,
                                                            "title",
                                                            e.target.value
                                                        )
                                                    }
                                                    error={
                                                        errors[
                                                            `events.${index}.title`
                                                        ]
                                                    }
                                                />
                                                <TextInput
                                                    type="date"
                                                    label="Tanggal"
                                                    value={event.event_date}
                                                    onChange={(e) =>
                                                        handleEventChange(
                                                            index,
                                                            "event_date",
                                                            e.target.value
                                                        )
                                                    }
                                                    error={
                                                        errors[
                                                            `events.${index}.event_date`
                                                        ]
                                                    }
                                                />
                                                <TextInput
                                                    type="time"
                                                    label="Waktu Mulai"
                                                    value={event.start_time}
                                                    onChange={(e) =>
                                                        handleEventChange(
                                                            index,
                                                            "start_time",
                                                            e.target.value
                                                        )
                                                    }
                                                    error={
                                                        errors[
                                                            `events.${index}.start_time`
                                                        ]
                                                    }
                                                />
                                                <div className="md:col-span-2">
                                                    <TextInput
                                                        label="Alamat Lengkap"
                                                        value={event.address}
                                                        onChange={(e) =>
                                                            handleEventChange(
                                                                index,
                                                                "address",
                                                                e.target.value
                                                            )
                                                        }
                                                        error={
                                                            errors[
                                                                `events.${index}.address`
                                                            ]
                                                        }
                                                    />
                                                </div>
                                                <div className="md:col-span-2">
                                                    <TextInput
                                                        label="Link Google Maps (Opsional)"
                                                        value={event.map_url}
                                                        onChange={(e) =>
                                                            handleEventChange(
                                                                index,
                                                                "map_url",
                                                                e.target.value
                                                            )
                                                        }
                                                        error={
                                                            errors[
                                                                `events.${index}.map_url`
                                                            ]
                                                        }
                                                    />
                                                </div>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                                <button
                                    type="button"
                                    onClick={addEvent}
                                    className="mt-4 text-sm text-[#6D94C5] hover:underline font-semibold"
                                >
                                    + Tambah Acara
                                </button>
                            </div>
                        </div>

                        <div className="flex items-center justify-end mt-6">
                            {recentlySuccessful && (
                                <p className="text-sm text-green-600 mr-3">
                                    Tersimpan.
                                </p>
                            )}
                            <PrimaryButton disabled={processing}>
                                {processing
                                    ? "Menyimpan..."
                                    : "Simpan Semua Perubahan"}
                            </PrimaryButton>
                        </div>
                    </form>
                </div>
            </div>
        </AuthenticatedLayout>
    );
}
