// components/PDFGenerator.jsx
import React, { useEffect, useState } from "react";
import jsPDF from "jspdf";
import autoTable from "jspdf-autotable";
import { FiDownload, FiEye } from "react-icons/fi";
import axios from "axios";

const PDFGenerator = ({
  customerInfo = {},
  selectedProducts = [],
  className = "",
  showPreview = true,
  showDownload = true,
  buttonSize = "sm",
}) => {
  const [company, setCompany] = useState(null);
  const [loading, setLoading] = useState(true);

  // Fetch company details from backend (with placeholders)
  useEffect(() => {
    const fetchCompanyInfo = async () => {
      try {
        const cached = localStorage.getItem("companyInfo");
        if (cached) {
          setCompany(JSON.parse(cached));
          setLoading(false);
          return;
        }
        const res = await axios.get("/api/company/settings");
        if (res.data?.data) {
          const info = {
            companyName: res.data.data.companyName || "Your Company Name",
            companyAddress:
              res.data.data.companyAddress ||
              "Company Address, City, State, PIN",
            companyEmail: res.data.data.companyEmail || "company@email.com",
            companyPhone: res.data.data.companyPhone || "+91 00000 00000",
            gstin: res.data.data.gstin || "GSTINXXXXXXXXX",
            currency: res.data.data.currency || "₹",
            invoicePrefix: res.data.data.invoicePrefix || "A",
          };
          setCompany(info);
          localStorage.setItem("companyInfo", JSON.stringify(info));
        }
      } catch (error) {
        console.error("Error fetching company info:", error);
        setCompany({
          companyName: "Your Company Name",
          companyAddress: "Company Address, City, State, PIN",
          companyEmail: "company@email.com",
          companyPhone: "+91 00000 00000",
          gstin: "GSTINXXXXXXXXX",
          currency: "₹",
          invoicePrefix: "A",
        });
      } finally {
        setLoading(false);
      }
    };
    fetchCompanyInfo();
  }, []);

  // Calculate total
  const calculateTotal = () => {
    return (selectedProducts || []).reduce((total, product) => {
      return total + (product.price * product.quantity);
    }, 0);
  };

  // Generate PDF
  const generatePDF = () => {
    // Always have fallback placeholders
    const info = company || {
      companyName: "Your Company Name",
      companyAddress: "Company Address, City, State, PIN",
      companyEmail: "company@email.com",
      companyPhone: "+91 00000 00000",
      gstin: "GSTINXXXXXXXXX",
      currency: "₹",
      invoicePrefix: "A",
    };

    const doc = new jsPDF();
    const pageWidth = doc.internal.pageSize.width;
    const pageHeight = doc.internal.pageSize.height;

    const primaryColor = "#111827"; // Dark gray/black
    const secondaryColor = "#6b7280"; // Lighter gray

    // Invoice number & date
    const invoiceNumber = `${info.invoicePrefix}${String(Date.now()).slice(-5)}`;
    const invoiceDate = new Date().toLocaleDateString("en-US", {
      year: "numeric",
      month: "short",
      day: "2-digit",
    });

    // Title
    doc.setFontSize(20).setTextColor(primaryColor).setFont("helvetica", "bold");
    doc.text("INVOICE", 20, 25);

    // Invoice details (right side)
    doc.setFontSize(10).setTextColor(primaryColor).setFont("helvetica", "bold");
    doc.text(`Invoice No: ${invoiceNumber}`, pageWidth - 80, 25);
    doc.text(`Date: ${invoiceDate}`, pageWidth - 80, 32);

    // Line separator
    doc.setDrawColor(200, 200, 200);
    doc.line(20, 40, pageWidth - 20, 40);

    // Company Info
    let yPosition = 55;
    doc.setFontSize(12).setTextColor(primaryColor).setFont("helvetica", "bold");
    doc.text("Billed By", 20, yPosition);

    yPosition += 8;
    doc.setFontSize(11).setFont("helvetica", "bold");
    doc.text(info.companyName, 20, yPosition);

    yPosition += 6;
    doc.setFontSize(10).setFont("helvetica", "normal").setTextColor(secondaryColor);

    if (info.companyAddress) {
      info.companyAddress.split(",").forEach((line) => {
        doc.text(line.trim(), 20, yPosition);
        yPosition += 5;
      });
    }

    doc.text(`GSTIN: ${info.gstin}`, 20, yPosition);
    yPosition += 5;
    doc.text(`Email: ${info.companyEmail}`, 20, yPosition);
    yPosition += 5;
    doc.text(`Phone: ${info.companyPhone}`, 20, yPosition);

    // Customer Info
    let yCust = 55;
    doc.setFontSize(12).setTextColor(primaryColor).setFont("helvetica", "bold");
    doc.text("Billed To", pageWidth / 2, yCust);

    yCust += 8;
    doc.setFontSize(11).setFont("helvetica", "bold");
    doc.text(customerInfo?.name || "Customer Name", pageWidth / 2, yCust);

    yCust += 6;
    doc.setFontSize(10).setFont("helvetica", "normal").setTextColor(secondaryColor);
    if (customerInfo?.address) {
      customerInfo.address.split(",").forEach((line) => {
        doc.text(line.trim(), pageWidth / 2, yCust);
        yCust += 5;
      });
    }
    if (customerInfo?.email) {
      doc.text(`Email: ${customerInfo.email}`, pageWidth / 2, yCust);
      yCust += 5;
    }
    if (customerInfo?.phone) {
      doc.text(`Phone: ${customerInfo.phone}`, pageWidth / 2, yCust);
      yCust += 10;
    }

    // Products Table
    const tableData = (selectedProducts || []).map((p, i) => [
      `${i + 1}. ${p.name || "Product"}${
        p.serialNumber ? `\nSN: ${p.serialNumber}` : ""
      }`,
      (p.quantity || 0).toString(),
      `${info.currency}${(p.price || 0).toLocaleString("en-IN")}`,
      `${info.currency}${((p.quantity || 0) * (p.price || 0)).toLocaleString("en-IN")}`,
    ]);

    autoTable(doc, {
      startY: 110,
      head: [["Item", "Quantity", "Rate", "Amount"]],
      body: tableData,
      theme: "grid",
      styles: { fontSize: 10, cellPadding: 6 },
      headStyles: { fillColor: [17, 24, 39], textColor: 255, fontStyle: "bold" },
      bodyStyles: { textColor: [31, 41, 55] },
      alternateRowStyles: { fillColor: [248, 250, 252] },
      columnStyles: {
        0: { cellWidth: 80 },
        1: { cellWidth: 25, halign: "center" },
        2: { cellWidth: 30, halign: "right" },
        3: { cellWidth: 35, halign: "right" },
      },
    });

    // Total
    const finalY = doc.lastAutoTable?.finalY + 15 || 140;
    const total = calculateTotal();
    doc.setDrawColor(17, 24, 39).setLineWidth(0.5);
    doc.rect(pageWidth - 90, finalY, 70, 20);
    doc.setFontSize(12).setTextColor(primaryColor).setFont("helvetica", "bold");
    doc.text("Total", pageWidth - 85, finalY + 8);
    doc.text(`${info.currency}${total.toLocaleString("en-IN")}`, pageWidth - 50, finalY + 8);

    // Footer
    const footerY = pageHeight - 30;
    doc.setFontSize(9).setTextColor(secondaryColor).setFont("helvetica", "normal");
    doc.text(
      `For any enquiry, email ${info.companyEmail}, call ${info.companyPhone}`,
      20,
      footerY
    );

    return doc;
  };

  const isValid = () =>
    (customerInfo?.name?.trim() || "").length > 0 &&
    (selectedProducts?.length > 0);

  const handleDownload = () => {
    if (!isValid()) return alert("Add customer name & product(s)");
    try {
      const doc = generatePDF();
      doc.save(
        `invoice-${customerInfo.name.replace(/\s+/g, "-")}-${Date.now()}.pdf`
      );
    } catch (err) {
      console.error("PDF generation error:", err);
      alert("Error generating PDF");
    }
  };

  const handlePreview = () => {
    if (!isValid()) return alert("Add customer name & product(s)");
    try {
      const doc = generatePDF();
      window.open(doc.output("datauristring"), "_blank");
    } catch (err) {
      console.error("PDF preview error:", err);
      alert("Error previewing PDF");
    }
  };

  if (loading) return <p>Loading company info...</p>;

  const sizeClasses = {
    sm: "px-3 py-1 text-sm",
    md: "px-4 py-2 text-sm",
    lg: "px-6 py-3 text-base",
  };
  const iconSizes = { sm: "h-4 w-4", md: "h-4 w-4", lg: "h-5 w-5" };
  const baseBtn = `inline-flex items-center border shadow-sm font-medium rounded-md focus:outline-none focus:ring-2 focus:ring-offset-2 ${sizeClasses[buttonSize]}`;

  return (
    <div className={`flex space-x-2 ${className}`}>
      {showPreview && (
        <button
          onClick={handlePreview}
          className={`${baseBtn} border-gray-300 text-gray-700 bg-white hover:bg-gray-50 focus:ring-blue-500`}
        >
          <FiEye className={`mr-2 ${iconSizes[buttonSize]}`} /> Preview PDF
        </button>
      )}
      {showDownload && (
        <button
          onClick={handleDownload}
          className={`${baseBtn} border-transparent text-white bg-blue-600 hover:bg-blue-700 focus:ring-blue-500`}
        >
          <FiDownload className={`mr-2 ${iconSizes[buttonSize]}`} /> Download PDF
        </button>
      )}
    </div>
  );
};

export default PDFGenerator;
