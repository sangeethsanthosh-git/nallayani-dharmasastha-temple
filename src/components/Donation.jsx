import React, { useState, useEffect } from 'react';
import { 
  ArrowLeft, CheckCircle2, Clock3, Download, HeartHandshake, Home, 
  MailCheck, Printer, QrCode, ReceiptText, Send, ShieldCheck, 
  Copy, ArrowRight, AlertTriangle 
} from 'lucide-react';
import { 
  TEMPLE_NAME_ML, TEMPLE_TAGLINE_ML, TEMPLE_TAGLINE_EN, 
  TEMPLE_PHONE, UPI_ID, BANK_DETAILS, DAILY_REPORT_TIME, WHATSAPP_NUMBER 
} from '../config/templeConfig';

const NAKSHATRAS = [
  'Ashwini', 'Bharani', 'Karthika', 'Rohini', 'Makayiram', 'Thiruvathira', 
  'Punartham', 'Pooyam', 'Ayilyam', 'Makam', 'Pooram', 'Uthram', 'Atham', 
  'Chithira', 'Chothi', 'Vishakam', 'Anizham', 'Thrikketta', 'Moolam', 
  'Pooradam', 'Uthradam', 'Thiruvonam', 'Avittam', 'Chathayam', 
  'Pooruruttathi', 'Uthrattathi', 'Revathi'
];

const PURPOSES = [
  'General Donation', 'Neyyabhishekam', 'Pushpabhishekam', 
  'Neeranjanam', 'Annadanam', 'Temple Renovation', 'Other'
];

export default function Donation() {
  const [step, setStep] = useState('form'); // 'form' | 'payment' | 'verify' | 'receipt'
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    amount: '',
    purpose: 'General Donation',
    nakshatra: '',
    address: '',
    message: ''
  });
  const [txnId, setTxnId] = useState('');
  const [errors, setErrors] = useState({});
  const [receiptData, setReceiptData] = useState(null);
  const [copied, setCopied] = useState(false);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: '' }));
    }
  };

  const validateForm = () => {
    const newErrors = {};
    if (!formData.name.trim()) newErrors.name = 'Name is required';
    if (!formData.phone.trim()) {
      newErrors.phone = 'Mobile number is required';
    } else if (!/^\d{10}$/.test(formData.phone.replace(/\D/g, ''))) {
      newErrors.phone = 'Valid 10-digit mobile number is required';
    }
    if (!formData.amount || Number(formData.amount) < 1) {
      newErrors.amount = 'Valid amount (min 1) is required';
    }
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const proceedToPayment = () => {
    if (validateForm()) {
      setStep('payment');
    }
  };

  const copyUpiId = () => {
    navigator.clipboard.writeText(UPI_ID);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const submitDonation = () => {
    if (!txnId.trim()) {
      setErrors({ txnId: 'Transaction ID is required' });
      return;
    }

    const date = new Date();
    const dateStr = date.toISOString().split('T')[0].replace(/-/g, '');
    const randomSuffix = Math.random().toString(36).substring(2, 7).toUpperCase();
    const donationId = `NST-${dateStr}-${randomSuffix}`;
    const receiptNo = `R-${donationId}`;

    const newReceipt = {
      donationId,
      receiptNo,
      date: date.toISOString(),
      ...formData,
      txnId
    };

    // Save to local storage
    const existing = JSON.parse(localStorage.getItem('templeDonations') || '[]');
    localStorage.setItem('templeDonations', JSON.stringify([...existing, newReceipt]));

    setReceiptData(newReceipt);
    setStep('receipt');
  };

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="min-h-screen bg-[#FAF7F0] text-[#4A332B] paper-texture py-12 px-4 print:py-0 print:px-0">
      <div className="max-w-4xl mx-auto editorial-frame border border-[#D8A43A] bg-white p-6 md:p-10 shadow-xl relative overflow-hidden print:shadow-none print:border-none print:p-0">
        
        {/* Header - Hidden in print view of other steps, customized in receipt step */}
        {step !== 'receipt' && (
          <div className="text-center mb-10 pb-6 border-b border-[#D8A43A]/30 print:hidden">
            <HeartHandshake className="w-12 h-12 text-[#6B1F1F] mx-auto mb-4" />
            <h1 className="text-3xl font-bold font-malayalam mb-2 text-[#6B1F1F]">Temple Offerings & Donations</h1>
            <p className="text-sm text-gray-600">Support {TEMPLE_NAME_ML}</p>
          </div>
        )}

        {/* STEP 1: Form */}
        {step === 'form' && (
          <div className="grid md:grid-cols-2 gap-10">
            <div className="space-y-6">
              <h2 className="text-xl font-bold text-[#6B1F1F] flex items-center gap-2 border-b border-[#D8A43A]/30 pb-2">
                <ShieldCheck className="w-5 h-5" /> Devotee Details
              </h2>
              
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-semibold mb-1">Full Name *</label>
                  <input type="text" name="name" value={formData.name} onChange={handleInputChange} 
                    className="w-full border border-gray-300 rounded p-2 focus:outline-none focus:border-[#D8A43A]" />
                  {errors.name && <p className="text-red-500 text-xs mt-1">{errors.name}</p>}
                </div>
                
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-semibold mb-1">Mobile *</label>
                    <input type="tel" name="phone" value={formData.phone} onChange={handleInputChange} 
                      className="w-full border border-gray-300 rounded p-2 focus:outline-none focus:border-[#D8A43A]" />
                    {errors.phone && <p className="text-red-500 text-xs mt-1">{errors.phone}</p>}
                  </div>
                  <div>
                    <label className="block text-sm font-semibold mb-1">Email</label>
                    <input type="email" name="email" value={formData.email} onChange={handleInputChange} 
                      className="w-full border border-gray-300 rounded p-2 focus:outline-none focus:border-[#D8A43A]" />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-semibold mb-1">Amount (₹) *</label>
                    <input type="number" name="amount" min="1" value={formData.amount} onChange={handleInputChange} 
                      className="w-full border border-gray-300 rounded p-2 focus:outline-none focus:border-[#D8A43A]" />
                    {errors.amount && <p className="text-red-500 text-xs mt-1">{errors.amount}</p>}
                  </div>
                  <div>
                    <label className="block text-sm font-semibold mb-1">Purpose *</label>
                    <select name="purpose" value={formData.purpose} onChange={handleInputChange} 
                      className="w-full border border-gray-300 rounded p-2 focus:outline-none focus:border-[#D8A43A]">
                      {PURPOSES.map(p => <option key={p} value={p}>{p}</option>)}
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-semibold mb-1">Nakshatra (Star)</label>
                  <select name="nakshatra" value={formData.nakshatra} onChange={handleInputChange} 
                    className="w-full border border-gray-300 rounded p-2 focus:outline-none focus:border-[#D8A43A]">
                    <option value="">Select Nakshatra</option>
                    {NAKSHATRAS.map(n => <option key={n} value={n}>{n}</option>)}
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-semibold mb-1">Address</label>
                  <textarea name="address" value={formData.address} onChange={handleInputChange} rows="2"
                    className="w-full border border-gray-300 rounded p-2 focus:outline-none focus:border-[#D8A43A]"></textarea>
                </div>

                <div>
                  <label className="block text-sm font-semibold mb-1">Message (Optional)</label>
                  <textarea name="message" value={formData.message} onChange={handleInputChange} rows="2"
                    className="w-full border border-gray-300 rounded p-2 focus:outline-none focus:border-[#D8A43A]"></textarea>
                </div>
              </div>
            </div>

            <div className="space-y-6">
              <div className="bg-[#FAF7F0] p-6 border border-[#D8A43A] rounded-lg">
                <h3 className="font-bold text-[#6B1F1F] mb-4 flex items-center gap-2">
                  <QrCode className="w-5 h-5" /> Payment Details
                </h3>
                <div className="text-center mb-6">
                  <img src="/qr-code.png" alt="Temple UPI QR Code" className="w-48 h-48 mx-auto border-4 border-white shadow-md rounded-xl" />
                  <p className="mt-2 text-sm font-medium">Scan to Pay</p>
                </div>
                
                <div className="space-y-3 text-sm">
                  <div className="flex justify-between items-center p-2 bg-white rounded border border-gray-200">
                    <span className="font-medium">UPI ID:</span>
                    <span className="font-mono text-[#6B1F1F]">{UPI_ID}</span>
                  </div>
                  
                  <div className="mt-4 border-t border-[#D8A43A]/30 pt-4">
                    <p className="font-bold mb-2">Bank Details (NEFT/IMPS):</p>
                    <p>Bank: {BANK_DETAILS.bankName}</p>
                    <p>Acc Name: {BANK_DETAILS.accountName}</p>
                    <p>Acc No: <span className="font-mono">{BANK_DETAILS.accountNumber}</span></p>
                    <p>IFSC: <span className="font-mono">{BANK_DETAILS.ifsc}</span></p>
                    <p>Branch: {BANK_DETAILS.branch}</p>
                  </div>
                </div>
              </div>
              
              <button onClick={proceedToPayment} 
                className="w-full bg-[#6B1F1F] text-white py-3 rounded font-bold hover:bg-[#8B2F2F] transition-colors flex items-center justify-center gap-2">
                PROCEED TO PAYMENT <ArrowRight className="w-5 h-5" />
              </button>
            </div>
          </div>
        )}

        {/* STEP 2: Payment Instructions */}
        {step === 'payment' && (
          <div className="max-w-xl mx-auto space-y-6">
            <div className="bg-orange-50 border-l-4 border-orange-500 p-4 mb-6 flex items-start gap-3">
              <AlertTriangle className="w-6 h-6 text-orange-500 shrink-0" />
              <p className="text-sm text-orange-800">
                <strong>Please complete the UPI payment before proceeding.</strong><br/>
                Scan the QR code or use the UPI ID below to pay <span className="font-bold">₹{formData.amount}</span>.
              </p>
            </div>

            <div className="text-center bg-[#FAF7F0] p-8 border border-[#D8A43A] rounded-lg">
              <h2 className="text-2xl font-bold text-[#6B1F1F] mb-6">Make Payment</h2>
              <img src="/qr-code.png" alt="QR Code" className="w-64 h-64 mx-auto border-8 border-white shadow-lg rounded-2xl mb-6" />
              
              <div className="flex items-center justify-center gap-4 mb-4">
                <span className="text-lg font-mono bg-white px-4 py-2 border border-gray-300 rounded">{UPI_ID}</span>
                <button onClick={copyUpiId} className="p-2 bg-gray-200 hover:bg-gray-300 rounded flex items-center gap-2 transition-colors">
                  {copied ? <CheckCircle2 className="w-5 h-5 text-green-600" /> : <Copy className="w-5 h-5" />}
                  <span className="text-sm">{copied ? 'Copied' : 'Copy'}</span>
                </button>
              </div>
            </div>

            <div className="flex gap-4">
              <button onClick={() => setStep('form')} className="flex-1 py-3 border border-gray-400 text-gray-700 rounded font-bold hover:bg-gray-50 flex items-center justify-center gap-2">
                <ArrowLeft className="w-5 h-5" /> GO BACK
              </button>
              <button onClick={() => setStep('verify')} className="flex-1 py-3 bg-[#6B1F1F] text-white rounded font-bold hover:bg-[#8B2F2F] flex items-center justify-center gap-2 shadow-lg">
                I HAVE COMPLETED PAYMENT
              </button>
            </div>
          </div>
        )}

        {/* STEP 3: Verify & Transaction ID */}
        {step === 'verify' && (
          <div className="max-w-xl mx-auto space-y-6">
            <button onClick={() => setStep('payment')} className="text-gray-500 hover:text-[#6B1F1F] flex items-center gap-1 text-sm font-medium mb-4">
              <ArrowLeft className="w-4 h-4" /> Back to payment info
            </button>
            
            <div className="bg-blue-50 border-l-4 border-blue-500 p-4 flex items-start gap-3">
              <ShieldCheck className="w-6 h-6 text-blue-500 shrink-0 mt-0.5" />
              <p className="text-sm text-blue-800">
                <strong>Provide Transaction Details</strong><br/>
                This helps the temple identify your donation. This does NOT verify payment independently. Receipt is generated based on the information you provide.
              </p>
            </div>

            <div className="space-y-4">
              <div>
                <label className="block text-sm font-semibold mb-1">Enter UPI Transaction ID (UTR/RRN) *</label>
                <input type="text" value={txnId} onChange={(e) => { setTxnId(e.target.value); setErrors(prev => ({...prev, txnId: ''})); }} 
                  className="w-full border border-gray-300 rounded p-3 text-lg font-mono focus:outline-none focus:border-[#D8A43A]" 
                  placeholder="e.g. 312345678901" />
                {errors.txnId && <p className="text-red-500 text-xs mt-1">{errors.txnId}</p>}
              </div>
              
              <div className="bg-gray-50 p-4 border border-gray-200 rounded grid grid-cols-2 gap-4 text-sm">
                <div>
                  <span className="text-gray-500 block">Amount</span>
                  <span className="font-bold text-lg">₹{formData.amount}</span>
                </div>
                <div>
                  <span className="text-gray-500 block">Date</span>
                  <span className="font-bold">{new Date().toLocaleDateString()}</span>
                </div>
              </div>
            </div>

            <button onClick={submitDonation} className="w-full py-4 bg-[#6B1F1F] text-white rounded font-bold text-lg hover:bg-[#8B2F2F] shadow-lg flex items-center justify-center gap-2">
              <Send className="w-5 h-5" /> SUBMIT DONATION RECORD
            </button>
          </div>
        )}

        {/* STEP 4: Receipt */}
        {step === 'receipt' && receiptData && (
          <div className="space-y-8">
            <div className="bg-green-50 border border-green-200 p-4 rounded-lg flex flex-col md:flex-row items-center justify-between print:hidden">
              <div className="flex items-center gap-3 text-green-800 mb-4 md:mb-0">
                <CheckCircle2 className="w-6 h-6 text-green-600" />
                <div>
                  <p className="font-bold">Donation record submitted successfully.</p>
                  <p className="text-sm">Donation ID: <span className="font-mono">{receiptData.donationId}</span></p>
                </div>
              </div>
              <div className="flex gap-2">
                <button onClick={handlePrint} className="bg-white border border-gray-300 text-gray-700 px-4 py-2 rounded flex items-center gap-2 hover:bg-gray-50 transition-colors text-sm font-medium shadow-sm">
                  <Printer className="w-4 h-4" /> Print / PDF
                </button>
                <button onClick={() => { setStep('form'); setFormData({...formData, amount: '', purpose: 'General Donation', message: ''}); setTxnId(''); }} 
                  className="bg-[#6B1F1F] text-white px-4 py-2 rounded hover:bg-[#8B2F2F] transition-colors text-sm font-medium shadow-sm">
                  New Donation
                </button>
              </div>
            </div>

            {/* Printable Receipt Area */}
            <div className="receipt-container border-2 border-[#D8A43A] p-8 max-w-2xl mx-auto bg-white relative">
              {/* Decorative Corners */}
              <div className="absolute top-0 left-0 w-8 h-8 border-t-4 border-l-4 border-[#6B1F1F]"></div>
              <div className="absolute top-0 right-0 w-8 h-8 border-t-4 border-r-4 border-[#6B1F1F]"></div>
              <div className="absolute bottom-0 left-0 w-8 h-8 border-b-4 border-l-4 border-[#6B1F1F]"></div>
              <div className="absolute bottom-0 right-0 w-8 h-8 border-b-4 border-r-4 border-[#6B1F1F]"></div>

              <div className="text-center mb-8 pb-6 border-b-2 border-dashed border-[#D8A43A]/50">
                <div className="w-16 h-16 mx-auto bg-orange-100 rounded-full flex items-center justify-center mb-3 border-2 border-orange-300 text-orange-600 font-malayalam text-2xl font-bold">
                  ഓം
                </div>
                <h1 className="text-2xl md:text-3xl font-bold font-malayalam text-[#6B1F1F] mb-1">{TEMPLE_NAME_ML}</h1>
                <p className="text-sm text-gray-600 mb-4">{TEMPLE_TAGLINE_EN}</p>
                <h2 className="text-xl font-bold tracking-widest text-[#D8A43A] uppercase">Donation Receipt</h2>
              </div>

              <div className="flex justify-between items-start mb-8 text-sm">
                <div>
                  <p><span className="text-gray-500 w-24 inline-block">Receipt No:</span> <span className="font-mono font-bold text-[#6B1F1F]">{receiptData.receiptNo}</span></p>
                  <p><span className="text-gray-500 w-24 inline-block">Date:</span> <span>{new Date(receiptData.date).toLocaleString()}</span></p>
                </div>
                <div className="text-right">
                  <p><span className="text-gray-500">Status:</span> <span className="font-bold text-amber-600">Donation Recorded</span></p>
                </div>
              </div>

              <div className="mb-8">
                <table className="w-full text-left">
                  <tbody>
                    <tr className="border-b border-gray-100">
                      <th className="py-3 text-gray-500 w-1/3">Received with thanks from</th>
                      <td className="py-3 font-bold text-lg">{receiptData.name}</td>
                    </tr>
                    <tr className="border-b border-gray-100">
                      <th className="py-3 text-gray-500">The sum of (INR)</th>
                      <td className="py-3 font-bold text-xl text-[#6B1F1F]">₹{receiptData.amount}</td>
                    </tr>
                    <tr className="border-b border-gray-100">
                      <th className="py-3 text-gray-500">Towards (Purpose)</th>
                      <td className="py-3 font-medium">{receiptData.purpose}</td>
                    </tr>
                    {receiptData.nakshatra && (
                      <tr className="border-b border-gray-100">
                        <th className="py-3 text-gray-500">Nakshatra</th>
                        <td className="py-3">{receiptData.nakshatra}</td>
                      </tr>
                    )}
                    <tr className="border-b border-gray-100">
                      <th className="py-3 text-gray-500">Transaction Ref</th>
                      <td className="py-3 font-mono text-sm">{receiptData.txnId}</td>
                    </tr>
                  </tbody>
                </table>
              </div>

              <div className="text-center italic text-[#6B1F1F] font-serif mb-12">
                "May Lord Dharma Sastha bless you and your family"
              </div>

              <div className="flex justify-between items-end mt-12 pt-8">
                <div className="text-center">
                  <div className="w-20 h-20 mx-auto border-2 border-red-800/30 rounded-full flex items-center justify-center rotate-[-15deg] opacity-70 mb-2">
                    <span className="text-[10px] font-bold text-red-800/60 uppercase text-center leading-tight">Temple<br/>Seal</span>
                  </div>
                </div>
                <div className="text-center">
                  <div className="border-b border-gray-800 w-48 mb-2"></div>
                  <p className="text-xs text-gray-600 uppercase tracking-wider">Authorized Signatory</p>
                </div>
              </div>

              <div className="mt-8 pt-4 border-t border-gray-200 flex justify-between items-center text-xs text-gray-400">
                <div className="flex items-center gap-1">
                  <QrCode className="w-4 h-4" /> Ref: {receiptData.donationId}
                </div>
                <div>Swamiye Saranam Ayyappa</div>
              </div>
            </div>

            {/* Daily Report Preview - Print Hidden */}
            <div className="max-w-2xl mx-auto bg-white p-6 border border-gray-200 rounded-lg shadow-sm print:hidden">
              <h3 className="text-lg font-bold text-gray-800 mb-3 flex items-center gap-2">
                <Clock3 className="w-5 h-5 text-blue-600" /> Daily Report Sync
              </h3>
              <p className="text-sm text-gray-600 mb-4">
                Your donation record has been queued. The temple office reviews all online submissions daily at <span className="font-bold">{DAILY_REPORT_TIME}</span> via automated WhatsApp reports.
              </p>
              <div className="bg-gray-50 p-3 rounded font-mono text-xs text-gray-700 whitespace-pre overflow-x-auto border border-gray-200">
                [PREVIEW OF OFFICE REPORT ENTRY]{'\n'}
                Time: {new Date(receiptData.date).toLocaleTimeString()}{'\n'}
                Name: {receiptData.name}{'\n'}
                Amount: ₹{receiptData.amount}{'\n'}
                Purpose: {receiptData.purpose}{'\n'}
                Ref: {receiptData.txnId}
              </div>
            </div>

          </div>
        )}
      </div>
    </div>
  );
}
