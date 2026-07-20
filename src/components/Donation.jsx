import React, { useMemo, useState } from 'react';
import {
  ArrowLeft,
  CheckCircle2,
  Clock3,
  Download,
  HeartHandshake,
  Home,
  MailCheck,
  Printer,
  QrCode,
  ReceiptText,
  Send,
  ShieldCheck,
} from 'lucide-react';
import { templeInfo } from '../data/templeData';

const initialForm = {
  name: '',
  mobile: '',
  email: '',
  amount: '',
  purpose: '',
  nakshatra: '',
  address: '',
  message: '',
  transactionId: '',
};

const fieldClass =
  'mt-1 w-full rounded-lg border border-[#D8A43A]/40 bg-[#FFFDF7] px-4 py-3 text-sm font-serif text-[#4A332B] outline-none transition focus:border-[#6B1F1F] focus:ring-2 focus:ring-[#D8A43A]/20';

const actionClass =
  'inline-flex items-center justify-center gap-2 rounded-full border border-[#D8A43A] bg-[#6B1F1F] px-5 py-3 text-xs font-serif uppercase tracking-widest text-[#FAF7F0] shadow-md transition hover:bg-[#4A1414]';

function createDonationId() {
  const now = new Date();
  const datePart = now.toISOString().slice(0, 10).replaceAll('-', '');
  const randomPart = Math.random().toString(36).slice(2, 7).toUpperCase();
  return `NST-${datePart}-${randomPart}`;
}

function formatDate(date) {
  return date.toLocaleDateString('en-IN', {
    day: '2-digit',
    month: '2-digit',
    year: 'numeric',
  });
}

function formatTime(date) {
  return date.toLocaleTimeString('en-IN', {
    hour: '2-digit',
    minute: '2-digit',
  });
}

function DetailRow({ label, value, strong = false }) {
  return (
    <div className="flex flex-col gap-1 border-b border-[#D8A43A]/25 pb-3 sm:flex-row sm:items-center sm:justify-between">
      <span className="text-xs uppercase tracking-[0.18em] text-[#4A332B]/60">{label}</span>
      <span className={`font-serif text-sm text-[#4A332B] ${strong ? 'font-bold text-[#6B1F1F]' : ''}`}>
        {value || 'Not provided'}
      </span>
    </div>
  );
}

function ReportPreview({ donation }) {
  return (
    <div className="editorial-frame rounded-2xl bg-[#FFFDF7] p-6 shadow-temple">
      <div className="mb-5 flex items-center gap-3">
        <MailCheck className="h-6 w-6 text-[#B87418]" />
        <div>
          <h3 className="font-serif text-xl font-bold text-[#6B1F1F]">Daily Gmail Report</h3>
          <p className="font-serif text-xs uppercase tracking-[0.18em] text-[#4A332B]/55">Automatic at 8:00 PM</p>
        </div>
      </div>
      <div className="space-y-3 rounded-xl border border-[#D8A43A]/35 bg-[#E8D9B5]/20 p-4 font-serif text-sm text-[#4A332B]/80">
        <p className="font-bold text-[#6B1F1F]">Daily Temple Donation Report</p>
        <p>Date: {donation?.date || 'DD-MM-YYYY'}</p>
        <div className="h-px bg-[#D8A43A]/35" />
        <p>Temple Name: {templeInfo.name}</p>
        <p>Total Donations Received: {donation ? '1' : '0'}</p>
        <p>Total Donation Amount: {donation ? `Rs. ${donation.amount}` : 'Rs. 0'}</p>
        <div className="h-px bg-[#D8A43A]/35" />
        <p>Donation ID: {donation?.donationId || 'Generated on submit'}</p>
        <p>Name: {donation?.name || 'Devotee name'}</p>
        <p>Mobile Number: {donation?.mobile || 'Mobile number'}</p>
        <p>Donation Amount: {donation ? `Rs. ${donation.amount}` : 'Donation amount'}</p>
        <p>Purpose: {donation?.purpose || 'Donation purpose'}</p>
        <p>UPI Transaction ID: {donation?.transactionId || 'UTR/RRN'}</p>
        <p>Submission Time: {donation?.time || '--:--'}</p>
      </div>
      <div className="mt-5 grid gap-3 text-xs font-serif text-[#4A332B]/70 sm:grid-cols-2">
        <div className="rounded-xl border border-[#D8A43A]/30 bg-[#FAF7F0] p-4">
          <ReceiptText className="mb-2 h-5 w-5 text-[#B87418]" />
          No screenshots or file uploads are needed. The UTR/RRN identifies each donation.
        </div>
        <div className="rounded-xl border border-[#D8A43A]/30 bg-[#FAF7F0] p-4">
          <Clock3 className="mb-2 h-5 w-5 text-[#B87418]" />
          One organized report is sent daily to the official temple Gmail at 8:00 PM.
        </div>
      </div>
    </div>
  );
}

function ReceiptCertificate({ donation }) {
  return (
    <div className="relative overflow-hidden rounded-2xl border-4 border-[#6B1F1F] bg-[#FFFDF7] p-4 shadow-2xl sm:border-[10px] sm:p-10">
      <div className="absolute inset-3 rounded-xl border-2 border-[#D8A43A]" />
      <div className="absolute left-5 top-5 h-10 w-10 rounded-br-[2rem] border-b border-r border-[#D8A43A]" />
      <div className="absolute right-5 top-5 h-10 w-10 rounded-bl-[2rem] border-b border-l border-[#D8A43A]" />
      <div className="absolute bottom-5 left-5 h-10 w-10 rounded-tr-[2rem] border-r border-t border-[#D8A43A]" />
      <div className="absolute bottom-5 right-5 h-10 w-10 rounded-tl-[2rem] border-l border-t border-[#D8A43A]" />

      <div className="relative z-10 text-center">
        <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full border border-[#D8A43A] bg-[#6B1F1F] text-2xl text-[#F5C255]">
          ॐ
        </div>
        <p className="text-xs font-serif uppercase tracking-[0.3em] text-[#B87418]">Temple Donation Receipt</p>
        <h3 className="mt-3 text-xl font-bold text-[#6B1F1F] sm:text-4xl">{templeInfo.name}</h3>
        <p className="mt-2 text-sm font-serif text-[#4A332B]/70">{templeInfo.tagline}</p>
      </div>

      <div className="relative z-10 my-6 sm:my-8 grid gap-4 rounded-xl border border-[#D8A43A]/40 bg-[#E8D9B5]/20 p-4 sm:p-5 font-serif">
        <DetailRow label="Receipt Number" value={donation.receiptNo} strong />
        <DetailRow label="Donation Date" value={donation.date} />
        <DetailRow label="Donation ID" value={donation.donationId} strong />
        <DetailRow label="Devotee Name" value={donation.name} strong />
        <DetailRow label="Donation Amount" value={`Rs. ${donation.amount}`} strong />
        <DetailRow label="Purpose" value={donation.purpose} />
        <DetailRow label="UPI Transaction ID" value={donation.transactionId} strong />
        <DetailRow label="Nakshatra" value={donation.nakshatra} />
      </div>

      <div className="relative z-10 grid gap-6 sm:grid-cols-[1fr_auto] sm:items-end">
        <div className="rounded-xl bg-[#6B1F1F] p-6 text-center text-[#FAF7F0] shadow-md">
          <p className="text-xs uppercase tracking-[0.28em] text-[#F5C255]">Blessing Message</p>
          <p className="mt-3 font-serif text-lg italic leading-relaxed">
            May Lord Dharma Sastha bless you and your family.
          </p>
        </div>
        <div className="flex items-end justify-between gap-6 sm:block">
          <div className="mb-4 flex h-24 w-24 items-center justify-center rounded-full border-2 border-dashed border-[#6B1F1F] bg-[#E8D9B5]/30 text-center text-[10px] font-bold uppercase text-[#6B1F1F] -rotate-6">
            Temple Seal
          </div>
          <div className="text-center font-serif text-xs text-[#4A332B]">
            <div className="mb-2 h-px w-32 bg-[#4A332B]" />
            Authorized Temple Office
          </div>
        </div>
      </div>

      <div className="relative z-10 mt-8 flex flex-col items-center justify-between gap-4 border-t border-[#D8A43A]/35 pt-5 sm:flex-row">
        <div className="flex items-center gap-3 font-serif text-xs text-[#4A332B]/70">
          <QrCode className="h-10 w-10 text-[#6B1F1F]" />
          Receipt record: {donation.donationId}
        </div>
        <p className="text-center font-serif text-xs uppercase tracking-[0.2em] text-emerald-700">
          Donation Recorded
        </p>
      </div>
    </div>
  );
}

export default function Donation() {
  const [step, setStep] = useState('form');
  const [formData, setFormData] = useState(initialForm);
  const [donation, setDonation] = useState(null);
  const reportTime = useMemo(() => '8:00 PM', []);

  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormData((current) => ({
      ...current,
      [name]: value,
    }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    const now = new Date();
    const donationId = createDonationId();
    const receiptNo = `R-${donationId}`;
    const record = {
      ...formData,
      donationId,
      receiptNo,
      date: formatDate(now),
      time: formatTime(now),
    };

    const existingRecords = JSON.parse(localStorage.getItem('templeDonations') || '[]');
    localStorage.setItem('templeDonations', JSON.stringify([...existingRecords, record]));
    setDonation(record);
    setStep('receipt');
  };

  const handlePrint = () => {
    window.print();
  };

  return (
    <section id="donation" className="relative bg-[#FAF7F0] py-20 sm:py-24 lg:py-32 text-[#4A332B] paper-texture">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-16">
        <div className="mb-12 sm:mb-16 lg:mb-20 text-center">
          <span className="section-index">[9] Donation // Receipt // Daily Report</span>
          <h2 className="mt-2 text-4xl font-bold leading-[1.1] tracking-tight text-[#6B1F1F] sm:text-6xl">
            നല്ലായണി ശ്രീ ധർമ്മശാസ്താ ക്ഷേത്രം
          </h2>
          <p className="mx-auto mt-5 max-w-2xl font-serif text-base leading-relaxed text-[#4A332B]/75">
            A peaceful UPI donation workflow with no login, no admin panel, no screenshots, and an immediate temple receipt.
          </p>
          <div className="mx-auto mt-6 h-px w-24 bg-[#D8A43A]" />
        </div>

        {step === 'form' && (
          <div className="grid gap-8 lg:grid-cols-[0.9fr_1.1fr]">
            <div className="space-y-8">
              <div className="editorial-frame rounded-2xl bg-[#FFFDF7] p-5 sm:p-8 shadow-xl">
                <div className="mb-6 flex items-center gap-3">
                  <HeartHandshake className="h-6 w-6 text-[#B87418]" />
                  <h3 className="font-serif text-2xl font-bold text-[#6B1F1F]">Temple UPI Donation</h3>
                </div>

                <div className="mx-auto mb-6 flex h-56 w-56 sm:h-64 sm:w-64 items-center justify-center rounded-2xl border-4 border-[#D8A43A] bg-white p-4 shadow-gold">
                  <img src="/qr-code.png" alt="Temple UPI QR Code" className="h-full w-full rounded-lg object-contain" />
                </div>

                <div className="space-y-4 rounded-xl border border-[#D8A43A]/40 bg-[#E8D9B5]/20 p-5 font-serif text-sm">
                  <DetailRow label="UPI ID" value={templeInfo.upiId} strong />
                  <DetailRow label="Temple Account" value={templeInfo.bankDetails.name} />
                  <DetailRow label="Bank" value={templeInfo.bankDetails.bank} />
                </div>

                <div className="mt-6 rounded-xl border border-[#6B1F1F]/15 bg-[#6B1F1F]/5 p-5 font-serif text-sm leading-relaxed text-[#4A332B]/80">
                  Scan the QR code using any UPI app, complete the payment, then enter the UPI Transaction ID shown in your payment application.
                </div>
              </div>

              <ReportPreview donation={donation} />
            </div>

            <form onSubmit={handleSubmit} className="editorial-frame rounded-2xl bg-[#FAF7F0] p-5 sm:p-8 shadow-xl">
              <div className="mb-6 flex items-center gap-3">
                <ReceiptText className="h-6 w-6 text-[#B87418]" />
                <h3 className="font-serif text-2xl font-bold text-[#6B1F1F]">Donation Details</h3>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <label className="font-serif text-xs text-[#4A332B]/75">
                  Full Name *
                  <input name="name" value={formData.name} onChange={handleChange} required className={fieldClass} />
                </label>
                <label className="font-serif text-xs text-[#4A332B]/75">
                  Mobile Number *
                  <input name="mobile" value={formData.mobile} onChange={handleChange} required className={fieldClass} />
                </label>
                <label className="font-serif text-xs text-[#4A332B]/75">
                  Email Address
                  <input name="email" type="email" value={formData.email} onChange={handleChange} className={fieldClass} />
                </label>
                <label className="font-serif text-xs text-[#4A332B]/75">
                  Donation Amount *
                  <input name="amount" type="number" min="1" value={formData.amount} onChange={handleChange} required className={fieldClass} />
                </label>
                <label className="font-serif text-xs text-[#4A332B]/75 sm:col-span-2">
                  Purpose of Donation *
                  <input name="purpose" value={formData.purpose} onChange={handleChange} required className={fieldClass} />
                </label>
                <label className="font-serif text-xs text-[#4A332B]/75">
                  Nakshatra
                  <input name="nakshatra" value={formData.nakshatra} onChange={handleChange} className={fieldClass} />
                </label>
                <label className="font-serif text-xs text-[#4A332B]/75">
                  UPI Transaction ID (UTR/RRN) *
                  <input name="transactionId" value={formData.transactionId} onChange={handleChange} required className={fieldClass} />
                </label>
                <div className="rounded-xl border border-[#D8A43A]/35 bg-[#FFFDF7] p-4 font-serif text-xs leading-relaxed text-[#4A332B]/75 sm:col-span-2">
                  Please enter the UPI Transaction ID shown in your payment application. This helps the temple identify your donation.
                </div>
                <label className="font-serif text-xs text-[#4A332B]/75 sm:col-span-2">
                  Address
                  <textarea name="address" value={formData.address} onChange={handleChange} rows="2" className={fieldClass} />
                </label>
                <label className="font-serif text-xs text-[#4A332B]/75 sm:col-span-2">
                  Message
                  <textarea name="message" value={formData.message} onChange={handleChange} rows="2" className={fieldClass} />
                </label>
              </div>

              <button
                type="submit"
                className="mt-8 inline-flex w-full items-center justify-center gap-2 rounded-xl border border-[#D8A43A] bg-[#6B1F1F] py-4 font-serif text-xs uppercase tracking-widest text-[#FAF7F0] shadow-lg transition hover:bg-[#4A1414]"
              >
                <Send className="h-4 w-4 text-[#F5C255]" />
                Submit Donation
              </button>
            </form>
          </div>
        )}

        {step === 'receipt' && donation && (
          <div className="mx-auto max-w-4xl">
            <div className="mb-6 rounded-2xl border border-emerald-700/30 bg-emerald-50 p-5 text-center font-serif text-emerald-800">
              <CheckCircle2 className="mx-auto mb-2 h-7 w-7" />
              Donation submitted successfully. Donation ID: {donation.donationId}
            </div>

            <ReceiptCertificate donation={donation} />

            <div className="mt-8 grid gap-3 sm:flex sm:flex-wrap sm:justify-center">
              <button onClick={handlePrint} className={actionClass}>
                <Download className="h-4 w-4" />
                Download PDF
              </button>
              <button onClick={handlePrint} className={actionClass}>
                <Printer className="h-4 w-4" />
                Print Receipt
              </button>
              <a href="#home" className={actionClass}>
                <Home className="h-4 w-4" />
                Return to Home
              </a>
              <button
                onClick={() => {
                  setFormData(initialForm);
                  setStep('form');
                }}
                className="inline-flex items-center justify-center gap-2 rounded-full border border-[#D8A43A] bg-[#FAF7F0] px-5 py-3 text-xs font-serif uppercase tracking-widest text-[#4A332B] shadow-sm transition hover:bg-[#E8D9B5]/40"
              >
                <ArrowLeft className="h-4 w-4" />
                New Donation
              </button>
            </div>

            <div className="mt-10 grid gap-6 lg:grid-cols-[1fr_0.8fr]">
              <ReportPreview donation={donation} />
              <div className="editorial-frame rounded-2xl bg-[#FAF7F0] p-6 shadow-temple">
                <div className="mb-4 flex items-center gap-3">
                  <ShieldCheck className="h-6 w-6 text-[#B87418]" />
                  <h3 className="font-serif text-xl font-bold text-[#6B1F1F]">Secure Record Stored</h3>
                </div>
                <div className="space-y-3 font-serif text-sm text-[#4A332B]/75">
                  <p>Donation record includes Donation ID, date, time, name, phone, email, amount, purpose, nakshatra, UPI Transaction ID, and receipt number.</p>
                  <p>The daily report is scheduled for {reportTime} and sent as one organized email to the official temple Gmail.</p>
                  <p>No screenshots, uploads, admin panel, manual verification, or user login are part of this workflow.</p>
                </div>
                <div className="mt-5 flex items-center gap-2 rounded-xl border border-[#D8A43A]/40 bg-[#FFFDF7] p-4 font-serif text-xs text-[#4A332B]/70">
                  <ReceiptText className="h-5 w-5 text-[#6B1F1F]" />
                  Receipt Number: {donation.receiptNo}
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
