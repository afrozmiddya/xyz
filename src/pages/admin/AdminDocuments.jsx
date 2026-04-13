import { Search, Filter, CheckCircle, XCircle, Download, Eye } from 'lucide-react';
import { useState } from "react";

export function AdminDocuments() {

    // ===== STATE =====
    const [showModal, setShowModal] = useState(false);
    const [selectedStudent, setSelectedStudent] = useState(null);

    // ===== DATA =====
    const documentsList = [
        { id: "CG27-001", student: 'John Doe', doc10th: 'Verified', doc12th: 'Verified', idProof: 'Pending', photo: 'Pending' },
        { id: "CG27-002", student: 'Jane Smith', doc10th: 'Verified', doc12th: 'Verified', idProof: 'Verified', photo: 'Verified' },
        { id: "CG27-003", student: 'Michael Brown', doc10th: 'Pending', doc12th: 'Pending', idProof: 'Pending', photo: 'Pending' },
        { id: "CG27-004", student: 'Emma Wilson', doc10th: 'Verified', doc12th: 'Rejected', idProof: 'Verified', photo: 'Verified' },
    ];

    // ===== STATUS DOT =====
    const renderStatus = (status) => {
        if (status === 'Verified') return <span className="w-2 h-2 rounded-full bg-green-500 mr-2"></span>;
        if (status === 'Rejected') return <span className="w-2 h-2 rounded-full bg-red-500 mr-2"></span>;
        return <span className="w-2 h-2 rounded-full bg-yellow-500 mr-2"></span>;
    };

    // ===== OPEN MODAL =====
    const handleReview = (row) => {
        setSelectedStudent(row);
        setShowModal(true);
    };

    return (
        <div className="space-y-6">

            {/* HEADER */}
            <div>
                <h1 className="text-2xl font-bold">Document Verification</h1>
                <p className="text-gray-500">Review applicant uploaded documents.</p>
            </div>

            {/* TABLE */}
            <div className="bg-card border border-border rounded-xl shadow-sm overflow-hidden">

                {/* TOP BAR */}
                <div className="p-4 border-b border-border flex flex-col sm:flex-row justify-between gap-4">
                    <div className="relative">
                        <Search className="w-5 h-5 absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                        <input
                            type="text"
                            placeholder="Search students..."
                            className="pl-10 pr-4 py-2 border border-border rounded-lg outline-none focus:border-primary transition-colors text-sm w-full sm:w-80"
                        />
                    </div>

                    <button className="flex items-center gap-2 px-4 py-2 border border-border rounded-lg text-sm font-medium hover:bg-gray-50 transition-colors">
                        <Filter className="w-4 h-4" /> Filter
                    </button>
                </div>

                {/* TABLE */}
                <div className="overflow-x-auto">
                    <table className="w-full text-left text-sm whitespace-nowrap">

                        <thead className="bg-gray-50/50 text-gray-500 font-medium border-b border-border">
                            <tr>
                                <th className="px-6 py-4 text-left">Student ID</th>
                                <th className="px-6 py-4 text-left">Student Name</th>
                                <th className="px-6 py-4 text-left">10th</th>
                                <th className="px-6 py-4 text-left">12th</th>
                                <th className="px-6 py-4 text-left">ID</th>
                                <th className="px-6 py-4 text-left">Photo</th>
                                <th className="px-6 py-4 text-right">Action</th>
                            </tr>
                        </thead>

                        <tbody className="divide-y divide-border">
                            {documentsList.map((row, i) => (
                                <tr key={i} className="hover:bg-gray-50/50 transition-colors">

                                    <td className="px-6 py-4 font-medium">{row.id}</td>

                                    <td className="px-6 py-4 font-medium">{row.student}</td>

                                    <td className="px-6 py-4">
                                        <div className="flex items-center">
                                            {renderStatus(row.doc10th)} {row.doc10th}
                                        </div>
                                    </td>

                                    <td className="px-6 py-4">
                                        <div className="flex items-center">
                                            {renderStatus(row.doc12th)} {row.doc12th}
                                        </div>
                                    </td>

                                    <td className="px-6 py-4">
                                        <div className="flex items-center">
                                            {renderStatus(row.idProof)} {row.idProof}
                                        </div>
                                    </td>

                                    <td className="px-6 py-4">
                                        <div className="flex items-center">
                                            {renderStatus(row.photo)} {row.photo}
                                        </div>
                                    </td>

                                    <td className="px-6 py-4 text-right">
                                        <button
                                            onClick={() => handleReview(row)}
                                            className="p-2 hover:bg-gray-100 rounded-lg"
                                        >
                                            <Eye className="w-4 h-4" />
                                        </button>
                                    </td>

                                </tr>
                            ))}
                        </tbody>

                    </table>
                </div>
            </div>

            {/* ===== MODAL ===== */}
            {showModal && selectedStudent && (
                <div className="fixed inset-0 bg-black/40 backdrop-blur-sm flex items-center justify-center z-50">

                    <div className="bg-white w-full max-w-xl rounded-2xl shadow-xl flex flex-col">

                        {/* HEADER */}
                        <div className="p-6 border-b">
                            <h2 className="text-xl font-semibold">
                                Documents of {selectedStudent.student}
                            </h2>
                        </div>

                        {/* BODY */}
                        <div className="p-6 space-y-4">

                            {[
                                { label: "10th Marksheet", key: "doc10th" },
                                { label: "12th Marksheet", key: "doc12th" },
                                { label: "ID Proof", key: "idProof" },
                                { label: "Passport Photo", key: "photo" }
                            ].map((doc, i) => (
                                <div key={i} className="flex justify-between items-center">

                                    <div>
                                        <p className="font-medium">{doc.label}</p>
                                        <div className="flex items-center text-sm text-gray-500">
                                            {renderStatus(selectedStudent[doc.key])}
                                            {selectedStudent[doc.key]}
                                        </div>
                                    </div>

                                    <div className="flex gap-2">

                                        <button className="p-2 hover:bg-gray-100 rounded-lg">
                                            <Download className="w-4 h-4" />
                                        </button>

                                        <button className="p-2 hover:bg-green-100 text-green-600 rounded-lg">
                                            <CheckCircle className="w-4 h-4" />
                                        </button>

                                        <button className="p-2 hover:bg-red-100 text-red-600 rounded-lg">
                                            <XCircle className="w-4 h-4" />
                                        </button>

                                    </div>
                                </div>
                            ))}

                        </div>

                        {/* FOOTER */}
                        <div className="p-4 border-t flex justify-between">

                            <button className="flex items-center gap-2 px-4 py-2 border rounded-lg">
                                <Download className="w-4 h-4" /> Download All
                            </button>

                            <div className="flex gap-2">
                                <button className="flex items-center gap-2 px-4 py-2 bg-green-600 text-white rounded-lg">
                                    <CheckCircle className="w-4 h-4" /> Approve All
                                </button>

                                <button className="flex items-center gap-2 px-4 py-2 bg-red-600 text-white rounded-lg">
                                    <XCircle className="w-4 h-4" /> Reject All
                                </button>

                                <button
                                    onClick={() => setShowModal(false)}
                                    className="px-4 py-2 border rounded-lg"
                                >
                                    Close
                                </button>
                            </div>

                        </div>

                    </div>
                </div>
            )}

        </div>
    );
}