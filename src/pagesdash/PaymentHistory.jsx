import React, { useState, useEffect } from "react";
import { useDarkMode } from "../context/DarkModeContext";
import {
  FiDownload,
  FiFileText,
  FiCalendar,
  FiDollarSign,
} from "react-icons/fi";

const PaymentHistory = () => {
  const { darkMode } = useDarkMode();
  const [payments, setPayments] = useState([]);
  const [loading, setLoading] = useState(true);

  // Sample payment data - in a real app, this would come from an API
  useEffect(() => {
    // Simulate API call
    setTimeout(() => {
      setPayments([
        {
          id: 1,
          courseName: "React Masterclass",
          amount: 49.99,
          date: "2023-10-15",
          status: "Completed",
          invoiceId: "INV-001",
          paymentMethod: "Credit Card",
          transactionId: "TXN-ABC123",
        },
        {
          id: 2,
          courseName: "JavaScript Fundamentals",
          amount: 29.99,
          date: "2023-09-22",
          status: "Completed",
          invoiceId: "INV-002",
          paymentMethod: "PayPal",
          transactionId: "TXN-DEF456",
        },
        {
          id: 3,
          courseName: "Node.js Advanced",
          amount: 59.99,
          date: "2023-08-05",
          status: "Refunded",
          invoiceId: "INV-003",
          paymentMethod: "Credit Card",
          transactionId: "TXN-GHI789",
        },
        {
          id: 4,
          courseName: "Python for Data Science",
          amount: 79.99,
          date: "2023-07-18",
          status: "Completed",
          invoiceId: "INV-004",
          paymentMethod: "Debit Card",
          transactionId: "TXN-JKL012",
        },
      ]);
      setLoading(false);
    }, 1000);
  }, []);

  const downloadInvoice = (payment) => {
    // In a real application, this would generate and download a PDF invoice
    const invoiceData = {
      invoiceId: payment.invoiceId,
      courseName: payment.courseName,
      amount: payment.amount,
      date: payment.date,
      status: payment.status,
      paymentMethod: payment.paymentMethod,
      transactionId: payment.transactionId,
      studentName: "John Doe", // This would come from user context
      studentEmail: "john.doe@example.com", // This would come from user context
    };

    // Create a simple text-based invoice (in production, you'd generate a PDF)
    const invoiceContent = `
=== INVOICE ===
Invoice ID: ${invoiceData.invoiceId}
Date: ${new Date(invoiceData.date).toLocaleDateString()}

Student Information:
Name: ${invoiceData.studentName}
Email: ${invoiceData.studentEmail}

Course Details:
Course: ${invoiceData.courseName}
Amount: $${invoiceData.amount}
Status: ${invoiceData.status}

Payment Details:
Method: ${invoiceData.paymentMethod}
Transaction ID: ${invoiceData.transactionId}

Thank you for your purchase!
    `;

    // Create and download the file
    const blob = new Blob([invoiceContent], { type: "text/plain" });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `invoice-${payment.invoiceId}.txt`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    window.URL.revokeObjectURL(url);
  };

  if (loading) {
    return (
      <div
        className={`min-h-screen p-4 ${
          darkMode ? "bg-gray-900" : "bg-gray-50"
        }`}
      >
        <div className="max-w-6xl mx-auto">
          <div className="animate-pulse">
            <div
              className={`h-8 w-48 ${
                darkMode ? "bg-gray-700" : "bg-gray-300"
              } rounded mb-6`}
            ></div>
            {[...Array(4)].map((_, i) => (
              <div
                key={i}
                className={`h-32 ${
                  darkMode ? "bg-gray-800" : "bg-gray-200"
                } rounded-lg mb-4 p-4`}
              >
                <div
                  className={`h-4 ${
                    darkMode ? "bg-gray-700" : "bg-gray-300"
                  } rounded mb-3 w-3/4`}
                ></div>
                <div
                  className={`h-4 ${
                    darkMode ? "bg-gray-700" : "bg-gray-300"
                  } rounded mb-3 w-1/2`}
                ></div>
                <div
                  className={`h-4 ${
                    darkMode ? "bg-gray-700" : "bg-gray-300"
                  } rounded w-1/3`}
                ></div>
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div
      className={`min-h-screen p-4 ${darkMode ? "bg-gray-900" : "bg-gray-50"}`}
    >
      <div className="max-w-6xl mx-auto">
        <div className="flex justify-between items-center mb-6">
          <h1
            className={`text-2xl font-bold ${
              darkMode ? "text-white" : "text-gray-900"
            }`}
          >
            Payment History
          </h1>
          <div className="flex items-center gap-2">
            <FiDollarSign
              className={`${darkMode ? "text-gray-400" : "text-gray-500"}`}
            />
            <span
              className={`text-sm ${
                darkMode ? "text-gray-400" : "text-gray-500"
              }`}
            >
              Total: $
              {payments
                .reduce((sum, payment) => sum + payment.amount, 0)
                .toFixed(2)}
            </span>
          </div>
        </div>

        {payments.length === 0 ? (
          <div
            className={`rounded-lg p-8 text-center ${
              darkMode ? "bg-gray-800" : "bg-white"
            } border ${darkMode ? "border-gray-700" : "border-gray-200"}`}
          >
            <div
              className={`mb-4 ${darkMode ? "text-gray-400" : "text-gray-400"}`}
            >
              <svg
                className="w-16 h-16 mx-auto"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="1.5"
                  d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                ></path>
              </svg>
            </div>
            <p
              className={`text-lg ${
                darkMode ? "text-gray-300" : "text-gray-600"
              }`}
            >
              No payment history found
            </p>
          </div>
        ) : (
          <div className="space-y-4">
            {/* Mobile card view */}
            <div className="block md:hidden">
              {payments.map((payment) => (
                <div
                  key={payment.id}
                  className={`rounded-lg p-4 mb-4 shadow border ${
                    darkMode
                      ? "bg-gray-800 border-gray-700"
                      : "bg-white border-gray-200"
                  }`}
                >
                  <div className="flex justify-between items-start mb-3">
                    <h3
                      className={`font-semibold text-lg ${
                        darkMode ? "text-white" : "text-gray-900"
                      }`}
                    >
                      {payment.courseName}
                    </h3>
                    <span
                      className={`px-2 py-1 text-xs leading-4 font-semibold rounded-full ${
                        payment.status === "Completed"
                          ? `${
                              darkMode
                                ? "bg-green-800 text-green-100"
                                : "bg-green-100 text-green-800"
                            }`
                          : `${
                              darkMode
                                ? "bg-yellow-800 text-yellow-100"
                                : "bg-yellow-100 text-yellow-800"
                            }`
                      }`}
                    >
                      {payment.status}
                    </span>
                  </div>

                  <div className="grid grid-cols-2 gap-2">
                    <div>
                      <p
                        className={`text-sm ${
                          darkMode ? "text-gray-400" : "text-gray-600"
                        }`}
                      >
                        Amount
                      </p>
                      <p
                        className={`font-medium ${
                          darkMode ? "text-white" : "text-gray-900"
                        }`}
                      >
                        ${payment.amount}
                      </p>
                    </div>
                    <div>
                      <p
                        className={`text-sm ${
                          darkMode ? "text-gray-400" : "text-gray-600"
                        }`}
                      >
                        Date
                      </p>
                      <p
                        className={`font-medium ${
                          darkMode ? "text-white" : "text-gray-900"
                        }`}
                      >
                        {new Date(payment.date).toLocaleDateString()}
                      </p>
                    </div>
                    <div>
                      <p
                        className={`text-sm ${
                          darkMode ? "text-gray-400" : "text-gray-600"
                        }`}
                      >
                        Invoice ID
                      </p>
                      <p
                        className={`font-medium ${
                          darkMode ? "text-white" : "text-gray-900"
                        }`}
                      >
                        {payment.invoiceId}
                      </p>
                    </div>
                    <div className="flex justify-end">
                      <button
                        onClick={() => downloadInvoice(payment)}
                        className={`px-3 py-1 rounded-lg text-sm font-medium transition-colors ${
                          darkMode
                            ? "bg-blue-600 hover:bg-blue-700 text-white"
                            : "bg-blue-500 hover:bg-blue-600 text-white"
                        }`}
                        title="Download Invoice"
                      >
                        <FiDownload className="h-4 w-4 inline mr-1" />
                        Download
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <div className="hidden md:block">
              <div
                className={`rounded-lg overflow-hidden shadow ${
                  darkMode ? "bg-gray-800" : "bg-white"
                }`}
              >
                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead>
                      <tr
                        className={`${
                          darkMode ? "bg-gray-700" : "bg-gray-100"
                        }`}
                      >
                        <th
                          className={`px-6 py-3 text-left text-xs font-medium uppercase tracking-wider ${
                            darkMode ? "text-gray-300" : "text-gray-500"
                          }`}
                        >
                          Course
                        </th>
                        <th
                          className={`px-6 py-3 text-left text-xs font-medium uppercase tracking-wider ${
                            darkMode ? "text-gray-300" : "text-gray-500"
                          }`}
                        >
                          Amount
                        </th>
                        <th
                          className={`px-6 py-3 text-left text-xs font-medium uppercase tracking-wider ${
                            darkMode ? "text-gray-300" : "text-gray-500"
                          }`}
                        >
                          Date
                        </th>
                        <th
                          className={`px-6 py-3 text-left text-xs font-medium uppercase tracking-wider ${
                            darkMode ? "text-gray-300" : "text-gray-500"
                          }`}
                        >
                          Status
                        </th>
                        <th
                          className={`px-6 py-3 text-left text-xs font-medium uppercase tracking-wider ${
                            darkMode ? "text-gray-300" : "text-gray-500"
                          }`}
                        >
                          Invoice
                        </th>
                      </tr>
                    </thead>
                    <tbody
                      className={`divide-y ${
                        darkMode ? "divide-gray-600" : "divide-gray-200"
                      }`}
                    >
                      {payments.map((payment) => (
                        <tr
                          key={payment.id}
                          className={`hover:${
                            darkMode ? "bg-gray-700" : "bg-gray-50"
                          }`}
                        >
                          <td className="px-6 py-4 whitespace-nowrap">
                            <div
                              className={`text-sm font-medium ${
                                darkMode ? "text-white" : "text-gray-900"
                              }`}
                            >
                              {payment.courseName}
                            </div>
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap">
                            <div
                              className={`text-sm ${
                                darkMode ? "text-white" : "text-gray-900"
                              }`}
                            >
                              ${payment.amount}
                            </div>
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap">
                            <div
                              className={`text-sm ${
                                darkMode ? "text-white" : "text-gray-900"
                              }`}
                            >
                              {new Date(payment.date).toLocaleDateString()}
                            </div>
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap">
                            <span
                              className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full ${
                                payment.status === "Completed"
                                  ? `${
                                      darkMode
                                        ? "bg-green-800 text-green-100"
                                        : "bg-green-100 text-green-800"
                                    }`
                                  : `${
                                      darkMode
                                        ? "bg-yellow-800 text-yellow-100"
                                        : "bg-yellow-100 text-yellow-800"
                                    }`
                              }`}
                            >
                              {payment.status}
                            </span>
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap text-sm">
                            <div className="flex items-center gap-2">
                              <span
                                className={
                                  darkMode ? "text-white" : "text-gray-900"
                                }
                              >
                                {payment.invoiceId}
                              </span>
                              <button
                                onClick={() => downloadInvoice(payment)}
                                className={`p-1 rounded hover:${
                                  darkMode ? "bg-gray-600" : "bg-gray-100"
                                } transition-colors`}
                                title="Download Invoice"
                              >
                                <FiDownload
                                  className={`h-4 w-4 ${
                                    darkMode ? "text-gray-300" : "text-gray-600"
                                  }`}
                                />
                              </button>
                            </div>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default PaymentHistory;
