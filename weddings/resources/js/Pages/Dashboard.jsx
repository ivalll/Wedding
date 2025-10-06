import AuthenticatedLayout from "../Layouts/AuthenticatedLayout"; // Perbaikan path
import { Head, Link, useForm } from "@inertiajs/react";
import { useState, Fragment } from "react";
import { Dialog, Transition } from "@headlessui/react";

// Komponen untuk input form
function TextInput({
    id,
    name,
    value,
    onChange,
    placeholder,
    required = false,
}) {
    return (
        <input
            id={id}
            name={name}
            value={value}
            onChange={onChange}
            placeholder={placeholder}
            required={required}
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-blue-500 focus:border-blue-500"
        />
    );
}

// Tombol utama
function PrimaryButton({
    children,
    onClick,
    disabled = false,
    type = "button",
}) {
    const primaryColor = "#6D94C5";
    return (
        <button
            type={type}
            onClick={onClick}
            disabled={disabled}
            className="px-6 py-2.5 text-white rounded-lg font-semibold shadow-md transition-transform transform hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed"
            style={{ backgroundColor: primaryColor }}
        >
            {children}
        </button>
    );
}

// Modal untuk membuat undangan baru
function CreateInvitationModal({ isOpen, setIsOpen }) {
    const { data, setData, post, processing, errors, reset } = useForm({
        groom_name: "",
        bride_name: "",
    });

    const closeModal = () => {
        setIsOpen(false);
        reset(); // Reset form fields and errors when modal closes
    };

    const submit = (e) => {
        e.preventDefault();
        post(route("invitations.store"), {
            onSuccess: () => closeModal(),
        });
    };

    return (
        <Transition appear show={isOpen} as={Fragment}>
            <Dialog as="div" className="relative z-50" onClose={closeModal}>
                <Transition.Child
                    as={Fragment}
                    enter="ease-out duration-300"
                    enterFrom="opacity-0"
                    enterTo="opacity-100"
                    leave="ease-in duration-200"
                    leaveFrom="opacity-100"
                    leaveTo="opacity-0"
                >
                    <div className="fixed inset-0 bg-black/30" />
                </Transition.Child>
                <div className="fixed inset-0 overflow-y-auto">
                    <div className="flex min-h-full items-center justify-center p-4 text-center">
                        <Transition.Child
                            as={Fragment}
                            enter="ease-out duration-300"
                            enterFrom="opacity-0 scale-95"
                            enterTo="opacity-100 scale-100"
                            leave="ease-in duration-200"
                            leaveFrom="opacity-100 scale-100"
                            leaveTo="opacity-0 scale-95"
                        >
                            <Dialog.Panel className="w-full max-w-md transform overflow-hidden rounded-2xl bg-white p-6 text-left align-middle shadow-xl transition-all">
                                <Dialog.Title
                                    as="h3"
                                    className="text-xl font-bold leading-6 text-gray-900 mb-4"
                                >
                                    Buat Undangan Baru
                                </Dialog.Title>
                                <form onSubmit={submit} className="space-y-4">
                                    <div>
                                        <label
                                            htmlFor="groom_name"
                                            className="block text-sm font-medium text-gray-700 mb-1"
                                        >
                                            Nama Panggilan Mempelai Pria
                                        </label>
                                        <TextInput
                                            id="groom_name"
                                            name="groom_name"
                                            value={data.groom_name}
                                            onChange={(e) =>
                                                setData(
                                                    "groom_name",
                                                    e.target.value
                                                )
                                            }
                                            placeholder="Contoh: Andi"
                                            required
                                        />
                                        {errors.groom_name && (
                                            <p className="text-red-500 text-xs mt-1">
                                                {errors.groom_name}
                                            </p>
                                        )}
                                    </div>
                                    <div>
                                        <label
                                            htmlFor="bride_name"
                                            className="block text-sm font-medium text-gray-700 mb-1"
                                        >
                                            Nama Panggilan Mempelai Wanita
                                        </label>
                                        <TextInput
                                            id="bride_name"
                                            name="bride_name"
                                            value={data.bride_name}
                                            onChange={(e) =>
                                                setData(
                                                    "bride_name",
                                                    e.target.value
                                                )
                                            }
                                            placeholder="Contoh: Bunga"
                                            required
                                        />
                                        {errors.bride_name && (
                                            <p className="text-red-500 text-xs mt-1">
                                                {errors.bride_name}
                                            </p>
                                        )}
                                    </div>
                                    <div className="mt-6 flex justify-end space-x-3">
                                        <button
                                            type="button"
                                            onClick={closeModal}
                                            className="px-4 py-2 text-gray-600 bg-gray-100 rounded-lg hover:bg-gray-200"
                                        >
                                            Batal
                                        </button>
                                        <PrimaryButton
                                            type="submit"
                                            disabled={processing}
                                        >
                                            {processing
                                                ? "Membuat..."
                                                : "Buat Undangan"}
                                        </PrimaryButton>
                                    </div>
                                </form>
                            </Dialog.Panel>
                        </Transition.Child>
                    </div>
                </div>
            </Dialog>
        </Transition>
    );
}

export default function Dashboard({ auth, invitations }) {
    const [isModalOpen, setIsModalOpen] = useState(false);

    return (
        <AuthenticatedLayout
            user={auth.user}
            header={
                <h2 className="font-semibold text-xl text-gray-800 leading-tight">
                    Dasbor
                </h2>
            }
        >
            <Head title="Dasbor" />

            <div className="py-12">
                <div className="max-w-7xl mx-auto sm:px-6 lg:px-8">
                    <div className="bg-white overflow-hidden shadow-sm sm:rounded-lg">
                        <div className="p-6 text-gray-900">
                            <div className="flex justify-between items-center mb-6">
                                <h3 className="text-2xl font-bold">
                                    Undangan Anda
                                </h3>
                                <PrimaryButton
                                    onClick={() => setIsModalOpen(true)}
                                >
                                    + Buat Undangan Baru
                                </PrimaryButton>
                            </div>

                            {invitations.length === 0 ? (
                                <div className="text-center py-12 border-2 border-dashed border-gray-300 rounded-lg">
                                    <h4 className="text-xl font-medium text-gray-700">
                                        Anda belum memiliki undangan.
                                    </h4>
                                    <p className="text-gray-500 mb-4">
                                        Ayo buat undangan pertama Anda sekarang!
                                    </p>
                                    <PrimaryButton
                                        onClick={() => setIsModalOpen(true)}
                                    >
                                        Buat Undangan Pertama
                                    </PrimaryButton>
                                </div>
                            ) : (
                                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                                    {invitations.map((invitation) => (
                                        <div
                                            key={invitation.id}
                                            className="bg-gray-50 border border-gray-200 rounded-lg p-6 hover:shadow-lg transition-shadow"
                                        >
                                            <h4
                                                className="text-xl font-bold truncate"
                                                style={{ color: "#6D94C5" }}
                                            >
                                                {invitation.groom_name} &{" "}
                                                {invitation.bride_name}
                                            </h4>
                                            <p className="text-sm text-gray-500 mt-2">
                                                URL:{" "}
                                                <span className="font-mono bg-gray-200 px-2 py-1 rounded">
                                                    {invitation.slug}
                                                </span>
                                            </p>
                                            <div className="mt-4 pt-4 border-t border-gray-200 flex justify-end space-x-2">
                                                <Link
                                                    href={`/dashboard/invitations/${invitation.id}/edit`}
                                                    className="text-sm text-blue-600 hover:underline"
                                                >
                                                    Edit
                                                </Link>
                                                <Link
                                                    href={`/${invitation.slug}`}
                                                    target="_blank"
                                                    className="text-sm text-green-600 hover:underline"
                                                >
                                                    Lihat
                                                </Link>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            )}
                        </div>
                    </div>
                </div>
            </div>

            <CreateInvitationModal
                isOpen={isModalOpen}
                setIsOpen={setIsModalOpen}
            />
        </AuthenticatedLayout>
    );
}
