
import { useEffect, useMemo, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import {
  ArrowLeft,
  MapPin,
  CalendarDays,
  Users,
  Wallet,
  UserPlus,
  UserRound,
  Trash2,
  Plus,
  Pencil,
  X,
  Receipt,
  Download,
  IndianRupee,
  CheckCircle2,
  Clock,
  ArrowRight,
  FileText,
  FileSpreadsheet,
} from "lucide-react";

import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

import jsPDF from "jspdf";
import autoTable from "jspdf-autotable";
import * as XLSX from "xlsx";

const getStorage = (key, fallback = []) => {
  try {
    const value = JSON.parse(localStorage.getItem(key));
    return value ?? fallback;
  } catch {
    return fallback;
  }
};

const saveStorage = (key, value) => {
  localStorage.setItem(key, JSON.stringify(value));
};

const getMemberId = (member) => {
  if (!member) return "";

  if (typeof member === "string" || typeof member === "number") {
    return String(member);
  }

  return String(
    member.id ||
      member._id ||
      member.email ||
      ""
  );
};

const getMemberName = (member) =>
  member?.name || member?.fullName || member?.email || "Traveller";

const formatMoney = (amount) =>
  `₹${Number(amount || 0).toLocaleString("en-IN", {
    maximumFractionDigits: 2,
  })}`;

const formatDate = (date) => {
  if (!date) return "Not specified";

  const parsedDate = new Date(date);

  if (Number.isNaN(parsedDate.getTime())) return date;

  return parsedDate.toLocaleDateString("en-IN", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
};

const getOwnerId = (trip) => {
  const owner = trip?.owner;

  if (owner) {
    return getMemberId(owner);
  }

  const creator = trip?.createdBy;

  if (creator) {
    return getMemberId(creator);
  }

  return String(
    trip?.ownerId ||
      trip?.createdById ||
      trip?.userId ||
      ""
  );
};

function MyCreatedTripDetails() {
  const navigate = useNavigate();
  const { tripId } = useParams();

  const [trip, setTrip] = useState(null);
  const [currentUser, setCurrentUser] = useState(null);
  const [isOwner, setIsOwner] = useState(false);
  const [isJoinedMember, setIsJoinedMember] = useState(false);

  const [expenses, setExpenses] = useState([]);
  const [settlements, setSettlements] = useState([]);

  const [showExpenseForm, setShowExpenseForm] = useState(false);
  const [editingExpense, setEditingExpense] = useState(null);
  const [showSettlementForm, setShowSettlementForm] = useState(false);

  const [settlementData, setSettlementData] = useState({
    from: "",
    to: "",
    amount: "",
  });

  const [formData, setFormData] = useState({
    title: "",
    amount: "",
    date: new Date().toISOString().split("T")[0],
    paidBy: "",
    splitType: "equal",
    selectedMembers: [],
    customShares: {},
    note: "",
  });

  const expenseKey = `waygoExpenses_${tripId}`;
  const settlementKey = `waygoSettlements_${tripId}`;

  const canAccessExpenses = isOwner || isJoinedMember;

  // LOAD TRIP AND IDENTIFY CREATOR / JOINED MEMBER

  useEffect(() => {
    const user = getStorage("waygoUser", null);
    const createdTrips = getStorage("waygoCreatedTrips", []);

    setCurrentUser(user);

    const selectedTrip = createdTrips.find(
      (item) => String(item.id) === String(tripId)
    );

    if (!selectedTrip) {
      navigate("/trips", { replace: true });
      return;
    }

    const ownerId = getOwnerId(selectedTrip);
    const userId = getMemberId(user);

    const owner = Boolean(
      user && ownerId && userId && ownerId === userId
    );

    const tripMembers = Array.isArray(selectedTrip.members)
      ? selectedTrip.members
      : [];

    const joinedMember = Boolean(
      user &&
        userId &&
        tripMembers.some((member) => {
          const memberId = getMemberId(member);

          const isAccepted =
            !member?.status ||
            String(member.status).toLowerCase() === "accepted" ||
            String(member.status).toLowerCase() === "joined";

          return memberId === userId && isAccepted;
        })
    );

    setIsOwner(owner);
    setIsJoinedMember(!owner && joinedMember);
    setTrip(selectedTrip);

    if (owner || joinedMember) {
      setExpenses(getStorage(`waygoExpenses_${tripId}`, []));
      setSettlements(getStorage(`waygoSettlements_${tripId}`, []));
    } else {
      setExpenses([]);
      setSettlements([]);
    }
  }, [tripId, navigate]);

  // TRIP MEMBERS

  const members = useMemo(() => {
    if (!trip) return [];

    const allMembers = [
      ...(Array.isArray(trip.members) ? trip.members : []),
      ...(trip.owner ? [trip.owner] : []),
    ];

    const uniqueMembers = new Map();

    allMembers.forEach((member) => {
      const id = getMemberId(member);

      if (id && !uniqueMembers.has(id)) {
        uniqueMembers.set(id, member);
      }
    });

    return Array.from(uniqueMembers.values());
  }, [trip]);

  const totalExpenses = useMemo(
    () =>
      expenses.reduce(
        (total, expense) => total + Number(expense.amount || 0),
        0
      ),
    [expenses]
  );

  const totalBudget = Number(trip?.budget || 0);
  const remainingBudget = totalBudget - totalExpenses;

  const budgetPercentage =
    totalBudget > 0
      ? Math.min((totalExpenses / totalBudget) * 100, 100)
      : 0;

  // MEMBER BALANCES

  const balances = useMemo(() => {
    const result = {};

    members.forEach((member) => {
      const id = getMemberId(member);

      result[id] = {
        id,
        name: getMemberName(member),
        paid: 0,
        share: 0,
        balance: 0,
      };
    });

    expenses.forEach((expense) => {
      const payerId = String(expense.paidBy || "");

      if (result[payerId]) {
        result[payerId].paid += Number(expense.amount || 0);
      }

      (expense.shares || []).forEach((share) => {
        const memberId = String(share.memberId || "");

        if (result[memberId]) {
          result[memberId].share += Number(share.amount || 0);
        }
      });
    });

    Object.values(result).forEach((member) => {
      member.balance = member.paid - member.share;
    });

    settlements.forEach((settlement) => {
      const amount = Number(settlement.amount || 0);

      if (result[settlement.from]) {
        result[settlement.from].balance += amount;
      }

      if (result[settlement.to]) {
        result[settlement.to].balance -= amount;
      }
    });

    return Object.values(result);
  }, [members, expenses, settlements]);

  // SETTLEMENT SUGGESTIONS

  const settlementSuggestions = useMemo(() => {
    const debtors = balances
      .filter((member) => member.balance < -0.01)
      .map((member) => ({
        ...member,
        amount: Math.abs(member.balance),
      }));

    const creditors = balances
      .filter((member) => member.balance > 0.01)
      .map((member) => ({
        ...member,
        amount: member.balance,
      }));

    const suggestions = [];

    let debtorIndex = 0;
    let creditorIndex = 0;

    while (
      debtorIndex < debtors.length &&
      creditorIndex < creditors.length
    ) {
      const debtor = debtors[debtorIndex];
      const creditor = creditors[creditorIndex];

      const amount = Math.min(debtor.amount, creditor.amount);

      if (amount > 0.01) {
        suggestions.push({
          from: debtor.id,
          fromName: debtor.name,
          to: creditor.id,
          toName: creditor.name,
          amount,
        });
      }

      debtor.amount -= amount;
      creditor.amount -= amount;

      if (debtor.amount < 0.01) debtorIndex++;
      if (creditor.amount < 0.01) creditorIndex++;
    }

    return suggestions;
  }, [balances]);

  const dispatchChange = () => {
    window.dispatchEvent(new Event("waygoDataChanged"));
  };

  const updateExpenses = (updatedExpenses) => {
    if (!canAccessExpenses) return;

    setExpenses(updatedExpenses);
    saveStorage(expenseKey, updatedExpenses);
    dispatchChange();
  };

  const updateSettlements = (updatedSettlements) => {
    if (!canAccessExpenses) return;

    setSettlements(updatedSettlements);
    saveStorage(settlementKey, updatedSettlements);
    dispatchChange();
  };

  // EXPENSE FORM

  const resetExpenseForm = () => {
    setFormData({
      title: "",
      amount: "",
      date: new Date().toISOString().split("T")[0],
      paidBy: getMemberId(currentUser),
      splitType: "equal",
      selectedMembers: members.map(getMemberId),
      customShares: {},
      note: "",
    });

    setEditingExpense(null);
    setShowExpenseForm(false);
  };

  const openAddExpense = () => {
    if (!canAccessExpenses) return;

    setFormData({
      title: "",
      amount: "",
      date: new Date().toISOString().split("T")[0],
      paidBy: getMemberId(currentUser),
      splitType: "equal",
      selectedMembers: members.map(getMemberId),
      customShares: {},
      note: "",
    });

    setEditingExpense(null);
    setShowExpenseForm(true);
  };

  const openEditExpense = (expense) => {
    if (!canAccessExpenses) return;

    setEditingExpense(expense);

    setFormData({
      title: expense.title || "",
      amount: String(expense.amount || ""),
      date: expense.date || "",
      paidBy: expense.paidBy || "",
      splitType: expense.splitType || "equal",
      selectedMembers: (expense.shares || []).map((share) =>
        String(share.memberId)
      ),
      customShares: Object.fromEntries(
        (expense.shares || []).map((share) => [
          String(share.memberId),
          String(share.amount),
        ])
      ),
      note: expense.note || "",
    });

    setShowExpenseForm(true);
  };

  const toggleMember = (memberId) => {
    setFormData((previous) => {
      const selected = previous.selectedMembers.includes(memberId);

      return {
        ...previous,
        selectedMembers: selected
          ? previous.selectedMembers.filter((id) => id !== memberId)
          : [...previous.selectedMembers, memberId],
      };
    });
  };

  const getCalculatedShares = () => {
    const amount = Number(formData.amount);

    if (!amount || !formData.selectedMembers.length) {
      return null;
    }

    if (formData.splitType === "equal") {
      const baseShare =
        Math.floor((amount / formData.selectedMembers.length) * 100) / 100;

      let remaining = Math.round(amount * 100);

      return formData.selectedMembers.map((memberId, index) => {
        const shareAmount =
          index === formData.selectedMembers.length - 1
            ? remaining / 100
            : baseShare;

        remaining -= Math.round(shareAmount * 100);

        const member = members.find(
          (item) => getMemberId(item) === memberId
        );

        return {
          memberId,
          memberName: getMemberName(member),
          amount: shareAmount,
        };
      });
    }

    const shares = formData.selectedMembers.map((memberId) => {
      const member = members.find(
        (item) => getMemberId(item) === memberId
      );

      return {
        memberId,
        memberName: getMemberName(member),
        amount: Number(formData.customShares[memberId] || 0),
      };
    });

    const totalShares = shares.reduce(
      (total, share) => total + share.amount,
      0
    );

    if (Math.abs(totalShares - amount) > 0.01) {
      return null;
    }

    return shares;
  };

  const handleSaveExpense = (event) => {
    event.preventDefault();

    if (!canAccessExpenses) return;

    const amount = Number(formData.amount);

    if (!formData.title.trim()) {
      alert("Please enter an expense name.");
      return;
    }

    if (!amount || amount <= 0) {
      alert("Please enter a valid expense amount.");
      return;
    }

    if (!formData.paidBy) {
      alert("Please select who paid.");
      return;
    }

    if (!formData.selectedMembers.length) {
      alert("Please select at least one member.");
      return;
    }

    const shares = getCalculatedShares();

    if (!shares) {
      alert(
        formData.splitType === "custom"
          ? "Custom shares must equal the total expense amount."
          : "Please check the expense split."
      );
      return;
    }

    const payer = members.find(
      (member) => getMemberId(member) === formData.paidBy
    );

    const expense = {
      id: editingExpense?.id || Date.now(),
      title: formData.title.trim(),
      amount,
      date: formData.date,
      paidBy: formData.paidBy,
      paidByName: getMemberName(payer),
      splitType: formData.splitType,
      shares,
      note: formData.note.trim(),
      createdAt:
        editingExpense?.createdAt || new Date().toISOString(),
    };

    const updatedExpenses = editingExpense
      ? expenses.map((item) =>
          item.id === editingExpense.id ? expense : item
        )
      : [...expenses, expense];

    updateExpenses(updatedExpenses);
    resetExpenseForm();
  };

  const handleDeleteExpense = (expenseId) => {
    if (!canAccessExpenses) return;
    if (!window.confirm("Delete this expense?")) return;

    updateExpenses(
      expenses.filter((expense) => expense.id !== expenseId)
    );
  };

  // SETTLEMENT FORM

  const handleRecordSettlement = (event) => {
    event.preventDefault();

    if (!canAccessExpenses) return;

    const amount = Number(settlementData.amount);

    if (
      !settlementData.from ||
      !settlementData.to ||
      !amount ||
      amount <= 0
    ) {
      alert("Please enter valid settlement details.");
      return;
    }

    if (settlementData.from === settlementData.to) {
      alert("Sender and receiver cannot be the same.");
      return;
    }

    const suggestion = settlementSuggestions.find(
      (item) =>
        item.from === settlementData.from &&
        item.to === settlementData.to
    );

    if (!suggestion || amount > suggestion.amount + 0.01) {
      alert("Settlement amount exceeds the outstanding balance.");
      return;
    }

    const settlement = {
      id: Date.now(),
      from: settlementData.from,
      fromName: balances.find(
        (item) => item.id === settlementData.from
      )?.name,
      to: settlementData.to,
      toName: balances.find(
        (item) => item.id === settlementData.to
      )?.name,
      amount,
      date: new Date().toISOString(),
      recordedBy: getMemberId(currentUser),
    };

    updateSettlements([...settlements, settlement]);

    setSettlementData({
      from: "",
      to: "",
      amount: "",
    });

    setShowSettlementForm(false);
  };

  // PDF DOWNLOAD

  const downloadExpensePDF = () => {
    if (!trip || !canAccessExpenses) return;

    const doc = new jsPDF();
    const pageWidth = doc.internal.pageSize.getWidth();

    doc.setFillColor(3, 7, 18);
    doc.rect(0, 0, pageWidth, 38, "F");

    doc.setFontSize(23);
    doc.setTextColor(56, 189, 248);
    doc.setFont("helvetica", "bold");
    doc.text("WAYGO", 14, 17);

    doc.setFontSize(15);
    doc.setTextColor(255, 255, 255);
    doc.text("TRIP EXPENSE REPORT", 14, 29);

    doc.setFontSize(9);
    doc.setTextColor(100, 116, 139);
    doc.text(
      `Generated on ${new Date().toLocaleDateString("en-IN")}`,
      pageWidth - 14,
      45,
      { align: "right" }
    );

    doc.setFontSize(13);
    doc.setTextColor(15, 23, 42);
    doc.text("Trip Information", 14, 53);

    autoTable(doc, {
      startY: 58,
      theme: "grid",
      head: [["Trip Details", "Information"]],
      body: [
        ["Trip Name", trip.title || "N/A"],
        ["Destination", trip.destination || "N/A"],
        ["Start Date", formatDate(trip.startDate)],
        ["End Date", formatDate(trip.endDate)],
        ["Duration", trip.duration || "N/A"],
      ],
      styles: { fontSize: 9, cellPadding: 3 },
      headStyles: { fillColor: [3, 7, 18] },
    });

    let nextY = doc.lastAutoTable.finalY + 12;

    doc.setFontSize(13);
    doc.text("Budget Summary", 14, nextY);

    autoTable(doc, {
      startY: nextY + 5,
      theme: "grid",
      head: [["Description", "Amount"]],
      body: [
        ["Total Budget", formatMoney(totalBudget)],
        ["Total Expenses", formatMoney(totalExpenses)],
        ["Remaining Budget", formatMoney(remainingBudget)],
      ],
      styles: { fontSize: 9, cellPadding: 3 },
      headStyles: { fillColor: [3, 7, 18] },
    });

    nextY = doc.lastAutoTable.finalY + 12;

    doc.setFontSize(13);
    doc.text("Expense Details", 14, nextY);

    autoTable(doc, {
      startY: nextY + 5,
      theme: "striped",
      head: [["Expense", "Date", "Paid By", "Amount"]],
      body:
        expenses.length > 0
          ? expenses.map((expense) => [
              expense.title || "Expense",
              formatDate(expense.date),
              expense.paidByName || "Member",
              formatMoney(expense.amount),
            ])
          : [["No expenses recorded", "-", "-", formatMoney(0)]],
      styles: { fontSize: 8, cellPadding: 3 },
      headStyles: { fillColor: [3, 7, 18] },
    });

    nextY = doc.lastAutoTable.finalY + 12;

    doc.setFontSize(13);
    doc.text("Expense Splits", 14, nextY);

    const splitRows = [];

    expenses.forEach((expense) => {
      (expense.shares || []).forEach((share) => {
        splitRows.push([
          expense.title,
          share.memberName || "Member",
          formatMoney(share.amount),
        ]);
      });
    });

    autoTable(doc, {
      startY: nextY + 5,
      theme: "striped",
      head: [["Expense", "Member", "Share"]],
      body: splitRows.length
        ? splitRows
        : [["No expense splits", "-", "-"]],
      styles: { fontSize: 8, cellPadding: 3 },
      headStyles: { fillColor: [3, 7, 18] },
    });

    nextY = doc.lastAutoTable.finalY + 12;

    doc.setFontSize(13);
    doc.text("Member Balances", 14, nextY);

    autoTable(doc, {
      startY: nextY + 5,
      theme: "grid",
      head: [["Member", "Total Paid", "Total Share", "Balance"]],
      body: balances.map((member) => [
        member.name,
        formatMoney(member.paid),
        formatMoney(member.share),
        member.balance >= 0
          ? `Gets ${formatMoney(member.balance)}`
          : `Owes ${formatMoney(Math.abs(member.balance))}`,
      ]),
      styles: { fontSize: 8, cellPadding: 3 },
      headStyles: { fillColor: [3, 7, 18] },
    });

    nextY = doc.lastAutoTable.finalY + 12;

    doc.setFontSize(13);
    doc.text("Settlement History", 14, nextY);

    autoTable(doc, {
      startY: nextY + 5,
      theme: "striped",
      head: [["From", "To", "Amount", "Date"]],
      body:
        settlements.length > 0
          ? settlements.map((settlement) => [
              settlement.fromName || "Member",
              settlement.toName || "Member",
              formatMoney(settlement.amount),
              formatDate(settlement.date),
            ])
          : [["No settlements recorded", "-", "-", "-"]],
      styles: { fontSize: 8, cellPadding: 3 },
      headStyles: { fillColor: [3, 7, 18] },
    });

    const pageCount = doc.internal.getNumberOfPages();

    for (let page = 1; page <= pageCount; page++) {
      doc.setPage(page);
      doc.setFontSize(8);
      doc.setTextColor(120, 120, 120);

      doc.text(
        "Generated by WAYGO - Group Travel Planning",
        14,
        doc.internal.pageSize.getHeight() - 10
      );

      doc.text(
        `Page ${page} of ${pageCount}`,
        pageWidth - 14,
        doc.internal.pageSize.getHeight() - 10,
        { align: "right" }
      );
    }

    const filename = `${(trip.title || "Trip")
      .replace(/[^a-z0-9]/gi, "_")
      .toLowerCase()}_expense_report.pdf`;

    doc.save(filename);
  };

  // EXCEL DOWNLOAD

  const downloadExpenseExcel = () => {
    if (!trip || !canAccessExpenses) return;

    const workbook = XLSX.utils.book_new();

    const summaryData = [
      ["WAYGO - TRIP EXPENSE REPORT"],
      [],
      ["Trip Name", trip.title || "N/A"],
      ["Destination", trip.destination || "N/A"],
      ["Start Date", formatDate(trip.startDate)],
      ["End Date", formatDate(trip.endDate)],
      ["Duration", trip.duration || "N/A"],
      [],
      ["BUDGET SUMMARY", "Amount (INR)"],
      ["Total Budget", totalBudget],
      ["Total Expenses", totalExpenses],
      ["Remaining Budget", remainingBudget],
      [],
      ["Total Members", members.length],
      ["Total Expenses Recorded", expenses.length],
      ["Total Settlements Recorded", settlements.length],
      ["Report Generated", new Date().toLocaleString("en-IN")],
    ];

    const summarySheet = XLSX.utils.aoa_to_sheet(summaryData);

    summarySheet["!cols"] = [
      { wch: 30 },
      { wch: 30 },
    ];

    XLSX.utils.book_append_sheet(
      workbook,
      summarySheet,
      "Trip Summary"
    );

    const expenseRows = expenses.map((expense) => ({
      Expense: expense.title || "Expense",
      Amount: Number(expense.amount || 0),
      "Paid By": expense.paidByName || "Member",
      Date: formatDate(expense.date),
      "Split Type": expense.splitType || "equal",
      Note: expense.note || "",
    }));

    const expenseSheet = XLSX.utils.json_to_sheet(
      expenseRows.length
        ? expenseRows
        : [{ Expense: "No expenses recorded" }]
    );

    expenseSheet["!cols"] = [
      { wch: 25 },
      { wch: 15 },
      { wch: 22 },
      { wch: 18 },
      { wch: 15 },
      { wch: 35 },
    ];

    XLSX.utils.book_append_sheet(
      workbook,
      expenseSheet,
      "Expenses"
    );

    const splitRows = [];

    expenses.forEach((expense) => {
      (expense.shares || []).forEach((share) => {
        splitRows.push({
          Expense: expense.title || "Expense",
          Member: share.memberName || "Member",
          "Expense Amount": Number(expense.amount || 0),
          "Member Share": Number(share.amount || 0),
          "Split Type": expense.splitType || "equal",
        });
      });
    });

    const splitSheet = XLSX.utils.json_to_sheet(
      splitRows.length
        ? splitRows
        : [{ Expense: "No expense splits recorded" }]
    );

    splitSheet["!cols"] = [
      { wch: 25 },
      { wch: 22 },
      { wch: 20 },
      { wch: 20 },
      { wch: 15 },
    ];

    XLSX.utils.book_append_sheet(
      workbook,
      splitSheet,
      "Expense Splits"
    );

    const balanceRows = balances.map((member) => ({
      Member: member.name,
      "Total Paid": Number(member.paid || 0),
      "Expense Share": Number(member.share || 0),
      "Net Balance": Number(member.balance || 0),
      Status:
        member.balance > 0.01
          ? "Gets Back"
          : member.balance < -0.01
          ? "Owes"
          : "Settled",
    }));

    const balanceSheet = XLSX.utils.json_to_sheet(
      balanceRows.length
        ? balanceRows
        : [{ Member: "No members recorded" }]
    );

    balanceSheet["!cols"] = [
      { wch: 22 },
      { wch: 18 },
      { wch: 18 },
      { wch: 18 },
      { wch: 15 },
    ];

    XLSX.utils.book_append_sheet(
      workbook,
      balanceSheet,
      "Member Balances"
    );

    const settlementRows = settlements.map((settlement) => ({
      "Paid By": settlement.fromName || "Member",
      "Paid To": settlement.toName || "Member",
      Amount: Number(settlement.amount || 0),
      Date: formatDate(settlement.date),
    }));

    const settlementSheet = XLSX.utils.json_to_sheet(
      settlementRows.length
        ? settlementRows
        : [{ "Settlement History": "No settlements recorded" }]
    );

    settlementSheet["!cols"] = [
      { wch: 22 },
      { wch: 22 },
      { wch: 18 },
      { wch: 18 },
    ];

    XLSX.utils.book_append_sheet(
      workbook,
      settlementSheet,
      "Settlements"
    );

    const filename = `${(trip.title || "Trip")
      .replace(/[^a-z0-9]/gi, "_")
      .toLowerCase()}_expense_report.xlsx`;

    XLSX.writeFile(workbook, filename);
  };

  if (!trip) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        Loading trip details...
      </div>
    );
  }

  const itinerary = Array.isArray(trip.itinerary)
    ? trip.itinerary
    : [];

  return (
    <>
      <Navbar />

      <main className="min-h-screen bg-[#F4F7FB] px-4 py-10">
        <div className="max-w-7xl mx-auto">

          {/* HEADER */}

          <div className="flex flex-wrap items-center justify-between gap-4 mb-8">
            <button
              onClick={() => navigate("/trips")}
              className="flex items-center gap-2 text-gray-600 hover:text-[#38BDF8] font-semibold"
            >
              <ArrowLeft size={19} />
              Back to Trips
            </button>

            {canAccessExpenses && (
              <div className="flex flex-wrap items-center gap-3">
                <button
                  onClick={downloadExpensePDF}
                  className="flex items-center gap-2 rounded-xl bg-[#030712] px-5 py-3 text-white font-semibold hover:bg-[#38BDF8] transition"
                >
                  <Download size={19} />
                  Download PDF
                </button>

                <button
                  onClick={downloadExpenseExcel}
                  className="flex items-center gap-2 rounded-xl bg-green-600 px-5 py-3 text-white font-semibold hover:bg-green-700 transition"
                >
                  <FileSpreadsheet size={19} />
                  Download Excel
                </button>
              </div>
            )}
          </div>

          {/* TRIP OVERVIEW */}

          <section className="bg-white rounded-3xl shadow-sm overflow-hidden mb-8">
            <div className="relative h-64 md:h-80">
              {trip.image ? (
                <img
                  src={trip.image}
                  alt={trip.title}
                  className="w-full h-full object-cover"
                />
              ) : (
                <div className="w-full h-full bg-gradient-to-r from-sky-400 to-blue-600" />
              )}

              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />

              <div className="absolute bottom-0 left-0 p-6 md:p-9 text-white">
                <span className="inline-block bg-[#38BDF8] px-3 py-1 rounded-full text-sm font-semibold mb-3">
                  {isOwner
                    ? "Created Trip"
                    : isJoinedMember
                    ? "Joined Trip"
                    : "Group Trip"}
                </span>

                <h1 className="text-3xl md:text-4xl font-bold mb-3">
                  {trip.title}
                </h1>

                <div className="flex flex-wrap gap-5 text-sm md:text-base">
                  <span className="flex items-center gap-2">
                    <MapPin size={18} />
                    {trip.destination}
                  </span>

                  <span className="flex items-center gap-2">
                    <CalendarDays size={18} />
                    {formatDate(trip.startDate)}
                  </span>

                  <span className="flex items-center gap-2">
                    <Users size={18} />
                    {members.length} Members
                  </span>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-5 p-6">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-xl bg-sky-100 text-sky-500 flex items-center justify-center">
                  <CalendarDays />
                </div>

                <div>
                  <p className="text-gray-500 text-sm">Start Date</p>
                  <p className="font-bold text-gray-900">
                    {formatDate(trip.startDate)}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-xl bg-sky-100 text-sky-500 flex items-center justify-center">
                  <Clock />
                </div>

                <div>
                  <p className="text-gray-500 text-sm">Duration</p>
                  <p className="font-bold text-gray-900">
                    {trip.duration || "Not specified"}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-xl bg-sky-100 text-sky-500 flex items-center justify-center">
                  <Users />
                </div>

                <div>
                  <p className="text-gray-500 text-sm">Maximum Members</p>
                  <p className="font-bold text-gray-900">
                    {trip.maxMembers || members.length}
                  </p>
                </div>
              </div>
            </div>
          </section>

          {/* TRIP ITINERARY */}

          <section className="bg-white rounded-3xl shadow-sm p-6 md:p-8 mb-8">
            <div className="mb-7">
              <h2 className="text-2xl font-bold text-gray-900">
                Trip Itinerary
              </h2>

              <p className="text-gray-500 text-sm mt-1">
                Your day-wise travel plan and planned destinations.
              </p>
            </div>

            {itinerary.length > 0 ? (
              <div className="space-y-6">
                {itinerary.map((day, index) => {
                  const places = Array.isArray(day.places)
                    ? day.places
                    : [];

                  return (
                    <div
                      key={day.id || index}
                      className="border border-gray-100 rounded-2xl p-5"
                    >
                      <div className="flex items-center gap-3 mb-5">
                        <div className="w-11 h-11 rounded-xl bg-sky-100 text-sky-600 flex items-center justify-center font-bold">
                          {index + 1}
                        </div>

                        <div>
                          <h3 className="font-bold text-gray-900 text-lg">
                            Day {day.day || index + 1}:{" "}
                            {day.title || "Explore Destination"}
                          </h3>

                          {day.date && (
                            <p className="text-sm text-gray-500">
                              {formatDate(day.date)}
                            </p>
                          )}
                        </div>
                      </div>

                      {places.length > 0 ? (
                        <div className="space-y-3 ml-2">
                          {places.map((place, placeIndex) => {
                            const placeName =
                              typeof place === "string"
                                ? place
                                : place.name ||
                                  place.title ||
                                  "Planned activity";

                            return (
                              <div
                                key={place.id || placeIndex}
                                className="flex gap-4 border-l-2 border-sky-200 pl-5 py-2"
                              >
                                <div className="w-9 h-9 rounded-full bg-sky-50 text-sky-600 flex items-center justify-center shrink-0">
                                  <MapPin size={17} />
                                </div>

                                <div className="flex-1">
                                  <h4 className="font-semibold text-gray-900">
                                    {placeName}
                                  </h4>

                                  {typeof place !== "string" && place.time && (
                                    <p className="text-xs text-sky-600 mt-1 flex items-center gap-1">
                                      <Clock size={13} />
                                      {place.time}
                                    </p>
                                  )}

                                  {typeof place !== "string" && place.notes && (
                                    <p className="text-sm text-gray-500 mt-1">
                                      {place.notes}
                                    </p>
                                  )}
                                </div>
                              </div>
                            );
                          })}
                        </div>
                      ) : (
                        <p className="text-sm text-gray-400">
                          No activities added for this day.
                        </p>
                      )}
                    </div>
                  );
                })}
              </div>
            ) : (
              <div className="text-center py-12 border border-dashed border-gray-200 rounded-2xl">
                <CalendarDays
                  size={42}
                  className="mx-auto text-gray-300 mb-3"
                />

                <h3 className="font-bold text-gray-800">
                  No itinerary available
                </h3>

                <p className="text-sm text-gray-500 mt-2">
                  No day-wise itinerary was saved when this trip was created.
                </p>
              </div>
            )}
          </section>

          {/* JOIN REQUEST - ONLY FOR NON-MEMBERS */}

          {!canAccessExpenses && (
            <section className="bg-white rounded-3xl shadow-sm p-6 md:p-8 mb-8">
              <div className="flex flex-col md:flex-row items-center justify-between gap-6">
                <div>
                  <div className="flex items-center gap-2 mb-2">
                    <Users className="text-[#38BDF8]" size={22} />

                    <h2 className="text-xl font-bold text-gray-900">
                      Join This Trip
                    </h2>
                  </div>

                  <p className="text-gray-500 text-sm max-w-xl">
                    Interested in joining this trip? Send a request to the
                    trip creator. You can participate once your request
                    is accepted.
                  </p>
                </div>

                <button
                  onClick={() => {
                    if (!currentUser) {
                      navigate("/login");
                      return;
                    }

                    navigate(`/trips/${tripId}/join-request`);
                  }}
                  className="flex items-center justify-center gap-2 bg-[#38BDF8] hover:bg-sky-500 text-white px-6 py-3 rounded-xl font-semibold transition w-full md:w-auto"
                >
                  <UserPlus size={19} />
                  Request to Join
                </button>
              </div>
            </section>
          )}

          {/* EXPENSE AND SETTLEMENT MANAGEMENT - CREATOR AND JOINED MEMBERS */}

          {canAccessExpenses && (
            <>
              {/* BUDGET SUMMARY */}

              <section className="mb-8">
                <div className="mb-5">
                  <h2 className="text-2xl font-bold text-gray-900">
                    Trip Budget
                  </h2>

                  <p className="text-gray-500 text-sm mt-1">
                    Track your total trip spending.
                  </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
                  <div className="bg-white rounded-2xl p-6 shadow-sm">
                    <div className="flex items-center justify-between mb-4">
                      <p className="text-gray-500 font-medium">
                        Total Budget
                      </p>
                      <Wallet className="text-sky-500" />
                    </div>

                    <h3 className="text-3xl font-bold text-gray-900">
                      {formatMoney(totalBudget)}
                    </h3>
                  </div>

                  <div className="bg-white rounded-2xl p-6 shadow-sm">
                    <div className="flex items-center justify-between mb-4">
                      <p className="text-gray-500 font-medium">
                        Total Expenses
                      </p>
                      <Receipt className="text-orange-500" />
                    </div>

                    <h3 className="text-3xl font-bold text-gray-900">
                      {formatMoney(totalExpenses)}
                    </h3>
                  </div>

                  <div className="bg-white rounded-2xl p-6 shadow-sm">
                    <div className="flex items-center justify-between mb-4">
                      <p className="text-gray-500 font-medium">
                        Remaining Budget
                      </p>
                      <IndianRupee className="text-green-500" />
                    </div>

                    <h3
                      className={`text-3xl font-bold ${
                        remainingBudget < 0
                          ? "text-red-500"
                          : "text-green-600"
                      }`}
                    >
                      {formatMoney(remainingBudget)}
                    </h3>
                  </div>
                </div>

                <div className="bg-white rounded-2xl p-6 mt-5 shadow-sm">
                  <div className="flex justify-between items-center mb-3">
                    <p className="font-semibold text-gray-800">
                      Budget Usage
                    </p>

                    <p className="text-sm font-semibold text-gray-500">
                      {budgetPercentage.toFixed(1)}%
                    </p>
                  </div>

                  <div className="h-3 bg-gray-100 rounded-full overflow-hidden">
                    <div
                      className={`h-full rounded-full transition-all ${
                        totalExpenses > totalBudget
                          ? "bg-red-500"
                          : "bg-[#38BDF8]"
                      }`}
                      style={{ width: `${budgetPercentage}%` }}
                    />
                  </div>
                </div>
              </section>

              {/* EXPENSE TRACKING */}

              <section className="bg-white rounded-3xl shadow-sm p-6 md:p-8 mb-8">
                <div className="flex flex-wrap justify-between items-center gap-4 mb-7">
                  <div>
                    <h2 className="text-2xl font-bold text-gray-900">
                      Expense Tracking
                    </h2>

                    <p className="text-gray-500 text-sm mt-1">
                      Add and manage your group trip expenses.
                    </p>
                  </div>

                  <button
                    onClick={openAddExpense}
                    className="flex items-center gap-2 bg-[#38BDF8] hover:bg-sky-500 text-white px-5 py-3 rounded-xl font-semibold transition"
                  >
                    <Plus size={19} />
                    Add Expense
                  </button>
                </div>

                {expenses.length === 0 ? (
                  <div className="text-center py-14 border border-dashed border-gray-200 rounded-2xl">
                    <Receipt
                      size={45}
                      className="mx-auto text-gray-300 mb-4"
                    />

                    <h3 className="text-lg font-bold text-gray-800">
                      No expenses yet
                    </h3>

                    <p className="text-gray-500 text-sm mt-2 mb-5">
                      Start adding expenses to track your trip spending.
                    </p>

                    <button
                      onClick={openAddExpense}
                      className="bg-[#38BDF8] text-white px-5 py-2.5 rounded-xl font-semibold"
                    >
                      Add First Expense
                    </button>
                  </div>
                ) : (
                  <div className="space-y-4">
                    {expenses.map((expense) => (
                      <div
                        key={expense.id}
                        className="border border-gray-100 rounded-2xl p-5 hover:shadow-md transition"
                      >
                        <div className="flex flex-wrap justify-between gap-4">
                          <div className="flex gap-4">
                            <div className="w-12 h-12 rounded-xl bg-sky-50 text-sky-500 flex items-center justify-center shrink-0">
                              <Receipt />
                            </div>

                            <div>
                              <h3 className="font-bold text-gray-900">
                                {expense.title}
                              </h3>

                              <p className="text-sm text-gray-500 mt-1">
                                Paid by {expense.paidByName}
                              </p>

                              <p className="text-xs text-gray-400 mt-1">
                                {formatDate(expense.date)}
                              </p>
                            </div>
                          </div>

                          <div className="flex items-center gap-4">
                            <p className="text-xl font-bold text-gray-900">
                              {formatMoney(expense.amount)}
                            </p>

                            <button
                              onClick={() => openEditExpense(expense)}
                              className="p-2 text-gray-500 hover:text-sky-500"
                              title="Edit expense"
                            >
                              <Pencil size={18} />
                            </button>

                            <button
                              onClick={() => handleDeleteExpense(expense.id)}
                              className="p-2 text-gray-500 hover:text-red-500"
                              title="Delete expense"
                            >
                              <Trash2 size={18} />
                            </button>
                          </div>
                        </div>

                        <div className="mt-5 pt-4 border-t border-gray-100">
                          <p className="text-sm font-semibold text-gray-700 mb-3">
                            Expense Split
                          </p>

                          <div className="flex flex-wrap gap-2">
                            {(expense.shares || []).map((share) => (
                              <span
                                key={share.memberId}
                                className="text-xs bg-gray-100 text-gray-700 rounded-lg px-3 py-2"
                              >
                                {share.memberName}: {formatMoney(share.amount)}
                              </span>
                            ))}
                          </div>

                          {expense.note && (
                            <p className="text-sm text-gray-500 mt-3">
                              Note: {expense.note}
                            </p>
                          )}
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </section>

              {/* MEMBER BALANCES */}

              <section className="bg-white rounded-3xl shadow-sm p-6 md:p-8 mb-8">
                <div className="mb-7">
                  <h2 className="text-2xl font-bold text-gray-900">
                    Member Balances
                  </h2>

                  <p className="text-gray-500 text-sm mt-1">
                    See how much each member paid and owes.
                  </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {balances.map((member) => (
                    <div
                      key={member.id}
                      className="border border-gray-100 rounded-2xl p-5"
                    >
                      <div className="flex items-center gap-3 mb-5">
                        <div className="w-11 h-11 rounded-full bg-sky-100 text-sky-600 flex items-center justify-center">
                          <UserRound />
                        </div>

                        <h3 className="font-bold text-gray-900">
                          {member.name}
                        </h3>
                      </div>

                      <div className="grid grid-cols-2 gap-3">
                        <div>
                          <p className="text-xs text-gray-500">Total Paid</p>
                          <p className="font-bold text-gray-900">
                            {formatMoney(member.paid)}
                          </p>
                        </div>

                        <div>
                          <p className="text-xs text-gray-500">
                            Expense Share
                          </p>
                          <p className="font-bold text-gray-900">
                            {formatMoney(member.share)}
                          </p>
                        </div>
                      </div>

                      <div className="mt-4 pt-4 border-t border-gray-100">
                        {member.balance > 0.01 ? (
                          <p className="font-semibold text-green-600">
                            Gets back {formatMoney(member.balance)}
                          </p>
                        ) : member.balance < -0.01 ? (
                          <p className="font-semibold text-red-500">
                            Owes {formatMoney(Math.abs(member.balance))}
                          </p>
                        ) : (
                          <p className="font-semibold text-gray-500">
                            All settled
                          </p>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </section>

              {/* SETTLEMENT SUGGESTIONS */}

              <section className="bg-white rounded-3xl shadow-sm p-6 md:p-8 mb-8">
                <div className="flex flex-wrap justify-between items-center gap-4 mb-7">
                  <div>
                    <h2 className="text-2xl font-bold text-gray-900">
                      Settlement Suggestions
                    </h2>

                    <p className="text-gray-500 text-sm mt-1">
                      Suggested payments to balance group expenses.
                    </p>
                  </div>

                  <button
                    onClick={() => setShowSettlementForm(true)}
                    className="flex items-center gap-2 bg-[#030712] text-white px-5 py-3 rounded-xl font-semibold hover:bg-[#38BDF8] transition"
                  >
                    <CheckCircle2 size={18} />
                    Record Settlement
                  </button>
                </div>

                {settlementSuggestions.length === 0 ? (
                  <div className="text-center py-10 bg-green-50 rounded-2xl">
                    <CheckCircle2
                      size={40}
                      className="mx-auto text-green-500 mb-3"
                    />

                    <h3 className="font-bold text-green-700">
                      Everyone is settled!
                    </h3>

                    <p className="text-sm text-green-600 mt-1">
                      There are no outstanding payments.
                    </p>
                  </div>
                ) : (
                  <div className="space-y-3">
                    {settlementSuggestions.map((item, index) => (
                      <div
                        key={index}
                        className="flex flex-wrap items-center justify-between gap-4 bg-gray-50 rounded-2xl p-5"
                      >
                        <div className="flex flex-wrap items-center gap-3">
                          <span className="font-semibold text-gray-900">
                            {item.fromName}
                          </span>

                          <ArrowRight className="text-sky-500" size={18} />

                          <span className="font-semibold text-gray-900">
                            {item.toName}
                          </span>
                        </div>

                        <div className="font-bold text-sky-600">
                          {formatMoney(item.amount)}
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </section>

              {/* SETTLEMENT HISTORY */}

              <section className="bg-white rounded-3xl shadow-sm p-6 md:p-8 mb-8">
                <h2 className="text-2xl font-bold text-gray-900 mb-2">
                  Settlement History
                </h2>

                <p className="text-gray-500 text-sm mb-6">
                  Previously recorded payments.
                </p>

                {settlements.length === 0 ? (
                  <div className="text-center py-10 border border-dashed border-gray-200 rounded-2xl">
                    <FileText
                      size={38}
                      className="mx-auto text-gray-300 mb-3"
                    />

                    <p className="text-gray-500">
                      No settlements recorded yet.
                    </p>
                  </div>
                ) : (
                  <div className="space-y-3">
                    {settlements.map((settlement) => (
                      <div
                        key={settlement.id}
                        className="flex flex-wrap justify-between items-center gap-4 p-4 rounded-xl bg-gray-50"
                      >
                        <div>
                          <p className="font-semibold text-gray-900">
                            {settlement.fromName} paid {settlement.toName}
                          </p>

                          <p className="text-xs text-gray-500 mt-1">
                            {formatDate(settlement.date)}
                          </p>
                        </div>

                        <p className="font-bold text-green-600">
                          {formatMoney(settlement.amount)}
                        </p>
                      </div>
                    ))}
                  </div>
                )}
              </section>

              {/* TRIP MEMBERS */}

              <section className="bg-white rounded-3xl shadow-sm p-6 md:p-8">
                <div className="flex flex-wrap justify-between items-center gap-4 mb-6">
                  <div>
                    <h2 className="text-2xl font-bold text-gray-900">
                      Trip Members
                    </h2>

                    <p className="text-gray-500 text-sm mt-1">
                      People participating in this trip.
                    </p>
                  </div>

                  {isOwner && (
                    <button
                      onClick={() => navigate(`/trips/${tripId}/invite`)}
                      className="flex items-center gap-2 bg-[#38BDF8] text-white px-5 py-3 rounded-xl font-semibold hover:bg-sky-500 transition"
                    >
                      <UserPlus size={18} />
                      Invite Members
                    </button>
                  )}
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                  {members.map((member) => (
                    <div
                      key={getMemberId(member)}
                      className="flex items-center gap-3 p-4 bg-gray-50 rounded-2xl"
                    >
                      <div className="w-11 h-11 rounded-full bg-sky-100 text-sky-600 flex items-center justify-center font-bold">
                        {getMemberName(member).charAt(0).toUpperCase()}
                      </div>

                      <div className="min-w-0">
                        <p className="font-semibold text-gray-900 truncate">
                          {getMemberName(member)}
                        </p>

                        <p className="text-xs text-gray-500 truncate">
                          {member.email || ""}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </section>
            </>
          )}
        </div>
      </main>

      {/* ADD / EDIT EXPENSE MODAL */}

      {canAccessExpenses && showExpenseForm && (
        <div className="fixed inset-0 z-[100] bg-black/60 flex items-center justify-center p-4">
          <div className="bg-white w-full max-w-xl max-h-[90vh] overflow-y-auto rounded-3xl p-6 md:p-8">
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-2xl font-bold text-gray-900">
                {editingExpense ? "Edit Expense" : "Add Expense"}
              </h2>

              <button
                onClick={resetExpenseForm}
                className="p-2 rounded-full hover:bg-gray-100"
              >
                <X />
              </button>
            </div>

            <form onSubmit={handleSaveExpense} className="space-y-5">
              <div>
                <label className="block text-sm font-semibold mb-2">
                  Expense Name
                </label>

                <input
                  type="text"
                  value={formData.title}
                  onChange={(event) =>
                    setFormData({
                      ...formData,
                      title: event.target.value,
                    })
                  }
                  placeholder="Example: Hotel booking"
                  className="w-full border border-gray-200 rounded-xl px-4 py-3 outline-none focus:border-[#38BDF8]"
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-semibold mb-2">
                  Amount (₹)
                </label>

                <input
                  type="number"
                  min="0.01"
                  step="0.01"
                  value={formData.amount}
                  onChange={(event) =>
                    setFormData({
                      ...formData,
                      amount: event.target.value,
                    })
                  }
                  placeholder="Enter amount"
                  className="w-full border border-gray-200 rounded-xl px-4 py-3 outline-none focus:border-[#38BDF8]"
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-semibold mb-2">
                  Date
                </label>

                <input
                  type="date"
                  value={formData.date}
                  onChange={(event) =>
                    setFormData({
                      ...formData,
                      date: event.target.value,
                    })
                  }
                  className="w-full border border-gray-200 rounded-xl px-4 py-3 outline-none focus:border-[#38BDF8]"
                />
              </div>

              <div>
                <label className="block text-sm font-semibold mb-2">
                  Paid By
                </label>

                <select
                  value={formData.paidBy}
                  onChange={(event) =>
                    setFormData({
                      ...formData,
                      paidBy: event.target.value,
                    })
                  }
                  className="w-full border border-gray-200 rounded-xl px-4 py-3 outline-none focus:border-[#38BDF8]"
                  required
                >
                  <option value="">Select member</option>

                  {members.map((member) => (
                    <option
                      key={getMemberId(member)}
                      value={getMemberId(member)}
                    >
                      {getMemberName(member)}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-sm font-semibold mb-3">
                  Split Expense Between
                </label>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {members.map((member) => {
                    const id = getMemberId(member);

                    return (
                      <label
                        key={id}
                        className={`flex items-center gap-3 border rounded-xl p-3 cursor-pointer ${
                          formData.selectedMembers.includes(id)
                            ? "border-[#38BDF8] bg-sky-50"
                            : "border-gray-200"
                        }`}
                      >
                        <input
                          type="checkbox"
                          checked={formData.selectedMembers.includes(id)}
                          onChange={() => toggleMember(id)}
                          className="accent-sky-500"
                        />

                        <span className="text-sm font-medium">
                          {getMemberName(member)}
                        </span>
                      </label>
                    );
                  })}
                </div>
              </div>

              <div>
                <label className="block text-sm font-semibold mb-3">
                  Split Type
                </label>

                <div className="grid grid-cols-2 gap-3">
                  <button
                    type="button"
                    onClick={() =>
                      setFormData({
                        ...formData,
                        splitType: "equal",
                      })
                    }
                    className={`rounded-xl border py-3 font-semibold ${
                      formData.splitType === "equal"
                        ? "border-[#38BDF8] bg-sky-50 text-sky-600"
                        : "border-gray-200 text-gray-600"
                    }`}
                  >
                    Equal Split
                  </button>

                  <button
                    type="button"
                    onClick={() =>
                      setFormData({
                        ...formData,
                        splitType: "custom",
                      })
                    }
                    className={`rounded-xl border py-3 font-semibold ${
                      formData.splitType === "custom"
                        ? "border-[#38BDF8] bg-sky-50 text-sky-600"
                        : "border-gray-200 text-gray-600"
                    }`}
                  >
                    Custom Split
                  </button>
                </div>
              </div>

              {formData.splitType === "custom" && (
                <div>
                  <label className="block text-sm font-semibold mb-3">
                    Custom Member Shares
                  </label>

                  <div className="space-y-3">
                    {formData.selectedMembers.map((memberId) => {
                      const member = members.find(
                        (item) => getMemberId(item) === memberId
                      );

                      return (
                        <div
                          key={memberId}
                          className="flex items-center justify-between gap-3"
                        >
                          <span className="text-sm font-medium">
                            {getMemberName(member)}
                          </span>

                          <input
                            type="number"
                            min="0"
                            step="0.01"
                            value={formData.customShares[memberId] || ""}
                            onChange={(event) =>
                              setFormData({
                                ...formData,
                                customShares: {
                                  ...formData.customShares,
                                  [memberId]: event.target.value,
                                },
                              })
                            }
                            placeholder="Amount"
                            className="w-32 border border-gray-200 rounded-lg px-3 py-2 outline-none focus:border-[#38BDF8]"
                          />
                        </div>
                      );
                    })}
                  </div>

                  <p className="text-xs text-gray-500 mt-3">
                    Total shares must equal the expense amount.
                  </p>
                </div>
              )}

              <div>
                <label className="block text-sm font-semibold mb-2">
                  Note (Optional)
                </label>

                <textarea
                  rows="3"
                  value={formData.note}
                  onChange={(event) =>
                    setFormData({
                      ...formData,
                      note: event.target.value,
                    })
                  }
                  placeholder="Add expense details..."
                  className="w-full border border-gray-200 rounded-xl px-4 py-3 outline-none focus:border-[#38BDF8] resize-none"
                />
              </div>

              <div className="flex gap-3 pt-3">
                <button
                  type="button"
                  onClick={resetExpenseForm}
                  className="flex-1 border border-gray-200 rounded-xl py-3 font-semibold text-gray-600 hover:bg-gray-50"
                >
                  Cancel
                </button>

                <button
                  type="submit"
                  className="flex-1 bg-[#38BDF8] text-white rounded-xl py-3 font-semibold hover:bg-sky-500"
                >
                  {editingExpense ? "Update Expense" : "Save Expense"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* SETTLEMENT MODAL */}

      {canAccessExpenses && showSettlementForm && (
        <div className="fixed inset-0 z-[100] bg-black/60 flex items-center justify-center p-4">
          <div className="bg-white w-full max-w-md rounded-3xl p-6 md:p-8">
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-xl font-bold">
                Record Settlement
              </h2>

              <button
                onClick={() => setShowSettlementForm(false)}
                className="p-2 rounded-full hover:bg-gray-100"
              >
                <X />
              </button>
            </div>

            <form
              onSubmit={handleRecordSettlement}
              className="space-y-5"
            >
              <div>
                <label className="block text-sm font-semibold mb-2">
                  Paid By
                </label>

                <select
                  value={settlementData.from}
                  onChange={(event) =>
                    setSettlementData({
                      ...settlementData,
                      from: event.target.value,
                    })
                  }
                  className="w-full border border-gray-200 rounded-xl px-4 py-3 outline-none focus:border-[#38BDF8]"
                  required
                >
                  <option value="">Select member</option>

                  {balances
                    .filter((member) => member.balance < -0.01)
                    .map((member) => (
                      <option key={member.id} value={member.id}>
                        {member.name}
                      </option>
                    ))}
                </select>
              </div>

              <div>
                <label className="block text-sm font-semibold mb-2">
                  Paid To
                </label>

                <select
                  value={settlementData.to}
                  onChange={(event) =>
                    setSettlementData({
                      ...settlementData,
                      to: event.target.value,
                    })
                  }
                  className="w-full border border-gray-200 rounded-xl px-4 py-3 outline-none focus:border-[#38BDF8]"
                  required
                >
                  <option value="">Select member</option>

                  {balances
                    .filter((member) => member.balance > 0.01)
                    .map((member) => (
                      <option key={member.id} value={member.id}>
                        {member.name}
                      </option>
                    ))}
                </select>
              </div>

              <div>
                <label className="block text-sm font-semibold mb-2">
                  Amount (₹)
                </label>

                <input
                  type="number"
                  min="0.01"
                  step="0.01"
                  value={settlementData.amount}
                  onChange={(event) =>
                    setSettlementData({
                      ...settlementData,
                      amount: event.target.value,
                    })
                  }
                  placeholder="Enter paid amount"
                  className="w-full border border-gray-200 rounded-xl px-4 py-3 outline-none focus:border-[#38BDF8]"
                  required
                />
              </div>

              <div className="flex gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => setShowSettlementForm(false)}
                  className="flex-1 border border-gray-200 rounded-xl py-3 font-semibold"
                >
                  Cancel
                </button>

                <button
                  type="submit"
                  className="flex-1 bg-[#38BDF8] text-white rounded-xl py-3 font-semibold"
                >
                  Record Payment
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      <Footer />
    </>
  );
}

export default MyCreatedTripDetails;
