import React, { useState, useEffect } from 'react';
import { RotateCcw, HelpCircle, MapPin, Gift, CreditCard, Ticket, X, CheckCircle, AlertTriangle, QrCode, Smartphone, Wifi, ShoppingBag, Eye, EyeOff, ChevronRight, ArrowLeft, Clock, Phone } from 'lucide-react';

// --- TAB S9+ CONFIGURATION ---
// Aspect Ratio 16:10 (Standard Tablet Format)
// Theme: User Wireframe (Hard edges, B&W, Readable, No jargon)

const BOTTLE_TYPES = {
  SMALL: { label: '1L', value: 5.00 },
  LARGE: { label: '3L', value: 10.00 }
};

// --- REUSABLE UI COMPONENTS ---
const BackButton = ({ onClick }) => (
  <button
    onClick={onClick}
    className="absolute top-8 left-8 bg-white border-4 border-black px-6 py-3 flex items-center gap-3 z-30 text-lg uppercase font-bold hover:bg-gray-100 shadow-[8px_8px_0_0_rgba(0,0,0,1)] active:translate-y-2 active:translate-x-2 active:shadow-none transition-all"
  >
    <ArrowLeft size={24} strokeWidth={3} /> BACK
  </button>
);

// --- MOBILE SIMULATOR (Scale adjusted for Tablet) ---
const MobileSimulator = ({ type, amount, onConfirm, onCancel, isOpen }) => {
  if (!type) return null;
  const isPaypal = type === 'paypal';

  return (
    <div
      className={`absolute bottom-6 right-8 w-[280px] h-[550px] z-50 transition-transform duration-300 ease-in-out ${isOpen ? 'translate-x-0' : 'translate-x-[150%]'}`}
    >
      <div className="w-full h-full bg-white rounded-[2rem] border-[6px] border-black shadow-[12px_12px_0_0_rgba(0,0,0,1)] overflow-hidden flex flex-col relative font-mono">
        {/* Notch Wireframe */}
        <div className="absolute top-0 left-1/2 transform -translate-x-1/2 w-24 h-5 border-b-4 border-x-4 border-black rounded-b-xl z-20 bg-white"></div>

        <div className="bg-white px-5 pt-4 pb-2 flex justify-between text-xs font-bold text-black border-b-4 border-black">
          <span>19:42</span>
          <div className="flex gap-1 items-center"><Wifi size={14} /> <span>5G</span></div>
        </div>

        <div className="flex-1 flex flex-col p-4 bg-gray-50">
          <div className="mt-4 mb-2 flex items-center justify-center border-4 border-dashed border-black py-2 bg-white">
            {isPaypal ? (
              <span className="text-xl font-black">APP PAYPAL</span>
            ) : (
              <span className="text-xl font-black">APP BINANCE</span>
            )}
          </div>

          <div className="flex-1 flex flex-col items-center justify-center text-center space-y-2 my-4">
            <div className="w-16 h-16 rounded-full overflow-hidden mb-1 border-4 border-black bg-gray-200 flex items-center justify-center">
              <span className="text-[10px] font-bold text-center leading-tight">YOUR<br />PHOTO</span>
            </div>
            <h3 className="text-sm text-black font-bold uppercase">
              YOUR ACCOUNT
            </h3>

            <div className="py-4 border-y-4 border-black w-full bg-white my-4">
              <p className="text-xs text-black font-bold uppercase mb-1">Pending transfer</p>
              <p className="text-4xl font-black text-black">
                +{amount.toFixed(2)} {isPaypal ? '€' : 'USDT'}
              </p>
            </div>

            <div className="w-full bg-white border-4 border-black rounded-none px-3 py-2 text-xs text-left">
              <p>Ref: TX-8892-TEST</p>
            </div>
          </div>

          <div className="mt-auto space-y-3 pb-2">
            <button onClick={onConfirm} className="w-full py-4 bg-black text-white font-bold text-sm uppercase border-4 border-black active:bg-gray-800 shadow-[4px_4px_0_0_rgba(156,163,175,1)]">
              [ ACCEPT FUNDS ]
            </button>
            <button onClick={onCancel} className="w-full text-xs text-black underline uppercase font-bold hover:bg-gray-200 py-2">CANCEL</button>
          </div>
        </div>
      </div>
    </div>
  );
};

// --- HEADER (User Wireframe) ---
const StatusBar = () => {
  const [time, setTime] = useState(new Date());
  useEffect(() => {
    const timer = setInterval(() => setTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="w-full bg-white text-black px-6 py-2 flex justify-between items-center text-sm font-bold border-b-4 border-black shrink-0 h-12 z-20 relative uppercase tracking-wider">
      <span className="flex items-center gap-3">
        <span className="w-3 h-3 bg-green-500 border-2 border-black rounded-none animate-pulse"></span>
        TEST KIOSK
      </span>
      <div className="flex gap-6">
        <span>KIOSK #204 (TRAPPES)</span>
        <span>{time.toLocaleTimeString('en-GB', { hour: '2-digit', minute: '2-digit' })}</span>
      </div>
    </div>
  );
};

// --- MAIN SCREENS ---

const AttractScreen = ({ onStart }) => (
  <div onClick={onStart} className="flex-1 flex flex-row bg-gray-100 text-black cursor-pointer relative overflow-hidden">
    <div className="absolute inset-0 opacity-10" style={{ backgroundImage: 'radial-gradient(#000 2px, transparent 2px)', backgroundSize: '20px 20px' }}></div>

    {/* LEFT COLUMN — Title + CTA */}
    <div className="z-10 flex flex-col items-start justify-center p-12 w-1/2 gap-8">
      <h1 className="text-6xl lg:text-7xl font-black uppercase tracking-tighter leading-tight border-8 border-black px-8 py-6 bg-white shadow-[16px_16px_0_0_rgba(0,0,0,1)]">
        Return your empty<br />proto bottles
      </h1>

      <div className="flex gap-6 text-2xl font-black border-4 border-black px-8 py-4 bg-white shadow-[4px_4px_0_0_rgba(0,0,0,1)]">
        <span>1 LITRE = €5</span>
        <span>|</span>
        <span>3 LITRES = €10</span>
      </div>

      <div className="bg-black text-white px-8 py-4 hover:bg-gray-900 transition-colors">
        <p className="text-2xl font-bold tracking-[0.2em] uppercase animate-pulse">Touch the screen to start</p>
      </div>
    </div>

    {/* RIGHT COLUMN — Large image */}
    <div className="z-10 w-1/2 flex items-center justify-center p-6">
      <img
        src="Affiche CDL V3 02.02.26.png"
        alt="1L and 3L Bottles"
        className="h-full max-h-[90%] w-full object-contain shadow-[16px_16px_0_0_rgba(0,0,0,1)] border-4 border-black bg-white p-4"
      />
    </div>
  </div>
);

const MainMenu = ({ onNavigate }) => (
  <div className="flex-1 bg-white flex flex-col p-8 relative overflow-hidden border-4 border-black m-6 shadow-[16px_16px_0_0_rgba(0,0,0,1)]">

    <div className="flex-1 grid grid-cols-4 grid-rows-2 gap-6 max-w-7xl mx-auto w-full z-10">

      {/* LARGE "DEPOSIT" BUTTON - TAKES UP 3/4 OF THE SCREEN */}
      <button
        onClick={() => onNavigate('deposit')}
        className="col-span-3 row-span-2 bg-yellow-300 border-8 border-black text-black flex flex-col items-center justify-center p-8 group transition-all hover:bg-yellow-400 shadow-[12px_12px_0_0_rgba(0,0,0,1)] active:translate-y-2 active:translate-x-2 active:shadow-none"
      >
        <Gift size={140} className="mb-8 text-black group-hover:scale-110 transition-transform duration-500" strokeWidth={1.5} />
        <span className="text-7xl font-black uppercase text-center leading-tight">COLLECT<br />MY MONEY</span>
        <div className="mt-12 flex gap-6 text-3xl font-black border-4 border-black px-8 py-4 bg-white shadow-[4px_4px_0_0_rgba(0,0,0,1)]">
          <span>1 LITRE = €5</span>
          <span>|</span>
          <span>3 LITRES = €10</span>
        </div>
      </button>

      {/* SECONDARY BUTTONS STACKED ON THE RIGHT */}
      <div className="col-span-1 row-span-2 flex flex-col gap-6">
        <button onClick={() => onNavigate('map')} className="flex-1 bg-gray-100 text-black border-4 border-black flex flex-col items-center justify-center gap-4 shadow-[8px_8px_0_0_rgba(0,0,0,1)] hover:bg-gray-200 active:translate-y-2 active:translate-x-2 active:shadow-none">
          <MapPin size={56} className="text-black" strokeWidth={1.5} />
          <span className="text-xl font-bold uppercase text-center">Kiosk<br />map</span>
        </button>

        <button onClick={() => onNavigate('help')} className="flex-1 bg-gray-200 text-black border-4 border-black flex flex-col items-center justify-center gap-4 shadow-[8px_8px_0_0_rgba(0,0,0,1)] hover:bg-gray-300 active:translate-y-2 active:translate-x-2 active:shadow-none">
          <HelpCircle size={56} strokeWidth={1.5} />
          <span className="text-xl font-bold uppercase text-center">Need<br />help?</span>
        </button>
      </div>
    </div>
  </div>
);

// --- SECONDARY SCREENS ---

const MapScreen = ({ onBack }) => (
  <div className="flex-1 bg-white flex flex-col relative overflow-hidden border-4 border-black m-6 shadow-[16px_16px_0_0_rgba(0,0,0,1)]">
    <BackButton onClick={onBack} />

    <div className="absolute top-8 left-1/2 transform -translate-x-1/2 bg-yellow-300 border-4 border-black px-8 py-4 shadow-[8px_8px_0_0_rgba(0,0,0,1)] z-20">
      <h2 className="text-3xl font-black uppercase">KIOSKS IN TRAPPES (78)</h2>
    </div>

    <div className="flex-1 flex flex-row mt-24 border-t-4 border-black">
      {/* List of kiosks */}
      <div className="w-1/3 border-r-4 border-black bg-gray-50 flex flex-col">
        <div className="p-6 border-b-4 border-black bg-white hover:bg-gray-100 cursor-pointer">
          <h3 className="text-xl font-black uppercase mb-2">📍 Kiosk #204 (Here)</h3>
          <p className="text-gray-600 font-bold">Parking Carrefour Market</p>
          <span className="inline-block mt-3 bg-green-200 text-green-800 border-2 border-black px-2 py-1 text-xs font-bold uppercase">In service</span>
        </div>
        <div className="p-6 border-b-4 border-black bg-gray-50 opacity-70">
          <h3 className="text-xl font-bold uppercase mb-2">📍 Kiosk #188</h3>
          <p className="text-gray-600 font-bold">Parking Aldi Trappes</p>
          <p className="text-sm mt-1 font-mono text-gray-500">Distance: 1.2 km</p>
        </div>
        <div className="p-6 border-b-4 border-black bg-gray-50 opacity-70">
          <h3 className="text-xl font-bold uppercase mb-2">📍 Kiosk #042</h3>
          <p className="text-gray-600 font-bold">Parking Action (Z.I)</p>
          <p className="text-sm mt-1 font-mono text-gray-500">Distance: 3.8 km</p>
        </div>
      </div>

      {/* Wireframe Map of Trappes */}
      <div className="flex-1 bg-gray-200 flex items-center justify-center relative overflow-hidden">
        {/* Fake streets layout to simulate a map */}
        <div className="absolute top-1/2 left-0 w-full h-8 bg-white border-y-4 border-black transform -rotate-[15deg]"></div>
        <div className="absolute top-0 left-1/3 w-8 h-full bg-white border-x-4 border-black transform rotate-12"></div>
        <div className="absolute top-1/4 right-1/4 w-6 h-full bg-white border-x-4 border-black transform -rotate-6"></div>

        {/* Fake parking zones */}
        <div className="absolute top-1/4 left-[30%] w-48 h-32 bg-gray-300 border-4 border-dashed border-black opacity-50 flex items-center justify-center"><span className="font-bold text-gray-500">P (Carrefour)</span></div>
        <div className="absolute bottom-[20%] right-[30%] w-32 h-24 bg-gray-300 border-4 border-dashed border-black opacity-50 flex items-center justify-center"><span className="font-bold text-gray-500">P (Aldi)</span></div>

        {/* Markers */}
        <div className="absolute top-[28%] left-[38%] transform -translate-x-1/2 -translate-y-1/2 z-10 flex flex-col items-center">
          <span className="bg-black text-white text-xs font-bold px-3 py-1 mb-1 border-2 border-white shadow-lg whitespace-nowrap">CARREFOUR (HERE)</span>
          <MapPin size={56} className="text-black fill-yellow-300 animate-bounce" />
        </div>

        <div className="absolute bottom-[25%] right-[35%] transform -translate-x-1/2 -translate-y-1/2 z-10 flex flex-col items-center">
          <span className="bg-white border-2 border-black text-black text-xs font-bold px-3 py-1 mb-1 whitespace-nowrap">ALDI</span>
          <MapPin size={48} className="text-gray-600 fill-white" />
        </div>

        <div className="absolute top-[15%] right-[15%] transform -translate-x-1/2 -translate-y-1/2 z-10 flex flex-col items-center">
          <span className="bg-white border-2 border-black text-black text-xs font-bold px-3 py-1 mb-1 whitespace-nowrap">ACTION</span>
          <MapPin size={48} className="text-gray-600 fill-white" />
        </div>
      </div>
    </div>
  </div>
);

const HelpScreen = ({ onBack }) => (
  <div className="flex-1 bg-white flex flex-col relative overflow-hidden border-4 border-black m-6 shadow-[16px_16px_0_0_rgba(0,0,0,1)]">
    <BackButton onClick={onBack} />

    <div className="flex-1 flex flex-col items-center justify-center p-8 max-w-5xl mx-auto w-full">
      <h2 className="text-5xl font-black uppercase mb-12 border-b-8 border-black pb-4 text-center w-full">
        TECHNICAL SUPPORT
      </h2>

      <div className="grid grid-cols-2 gap-8 w-full">
        {/* Direct contact */}
        <div className="bg-gray-100 border-4 border-black p-8 shadow-[8px_8px_0_0_rgba(0,0,0,1)] flex flex-col items-center text-center">
          <Phone size={64} className="mb-6" strokeWidth={1.5} />
          <h3 className="text-2xl font-black uppercase mb-4">Emergency Hotline</h3>
          <p className="text-lg font-bold text-gray-600 mb-6">Machine jammed or payment issue?</p>
          <div className="bg-white border-4 border-black px-6 py-4 text-3xl font-black w-full">
            01 88 24 55 XX
          </div>
          <p className="mt-4 text-sm font-bold uppercase text-gray-500">Free call • 24/7</p>
        </div>

        {/* Quick FAQ */}
        <div className="bg-gray-100 border-4 border-black p-8 shadow-[8px_8px_0_0_rgba(0,0,0,1)] flex flex-col justify-center">
          <h3 className="text-2xl font-black uppercase mb-6 flex items-center gap-3">
            <Clock size={32} /> Frequently Asked Questions
          </h3>
          <ul className="space-y-6">
            <li className="border-l-4 border-black pl-4">
              <p className="font-black text-lg uppercase">Where is my transfer?</p>
              <p className="text-gray-600 font-bold mt-1">PayPal: Instant. <br />Bank Transfer: 24 to 48h.</p>
            </li>
            <li className="border-l-4 border-black pl-4">
              <p className="font-black text-lg uppercase">The machine rejected my bottle</p>
              <p className="text-gray-600 font-bold mt-1">Make sure it is completely empty (valve purged).</p>
            </li>
          </ul>
        </div>
      </div>
    </div>
  </div>
);

// --- DEPOSIT & PAYMENT FLOW ---

const DepositFlow = ({ onCancel, onFinish }) => {
  const [step, setStep] = useState('insert');
  const [detectedBottle, setDetectedBottle] = useState(null);
  const [sessionTotal, setSessionTotal] = useState(0);

  const simulateInsertion = () => {
    setStep('analyzing');
    setTimeout(() => {
      const isLarge = Math.random() > 0.5;
      const bottle = isLarge ? BOTTLE_TYPES.LARGE : BOTTLE_TYPES.SMALL;
      setDetectedBottle(bottle);
      setSessionTotal(prev => prev + bottle.value);
      setStep('success');
    }, 1500);
  };

  return (
    <div className="flex-1 bg-white text-black flex flex-col p-8 relative overflow-hidden border-4 border-black m-6 shadow-[16px_16px_0_0_rgba(0,0,0,1)]">

      {sessionTotal > 0 && step !== 'success' && (
        <div className="absolute top-6 right-6 bg-white text-black px-6 py-3 font-bold flex items-center gap-3 z-20 border-4 border-black shadow-[8px_8px_0_0_rgba(0,0,0,1)]">
          <ShoppingBag size={24} />
          <span className="text-2xl">BALANCE: €{sessionTotal.toFixed(2)}</span>
        </div>
      )}

      {step === 'insert' && sessionTotal === 0 && (
        <button onClick={onCancel} className="absolute top-6 right-6 text-black bg-white border-4 border-black px-6 py-3 flex items-center gap-2 z-20 text-lg uppercase font-bold hover:bg-gray-100 shadow-[8px_8px_0_0_rgba(0,0,0,1)] active:translate-y-2 active:translate-x-2 active:shadow-none">
          <X size={24} strokeWidth={2} /> CANCEL
        </button>
      )}

      <div className="flex-1 flex flex-col items-center justify-center text-center z-10 w-full max-w-4xl mx-auto">

        {step === 'insert' && (
          <div className="w-full">
            <h2 className="text-2xl font-bold text-black uppercase mb-8 flex items-center justify-center gap-4 border-b-4 border-black pb-4 bg-yellow-300 mx-auto w-max px-8 border-x-4 border-t-4 shadow-[8px_8px_0_0_rgba(0,0,0,1)]">
              <AlertTriangle size={32} strokeWidth={2} />
              WARNING: EMPTY BOTTLES ONLY
            </h2>

            <div className="relative bg-white p-12 border-4 border-dashed border-black mt-8">
              <div className="absolute top-[-18px] left-1/2 transform -translate-x-1/2 bg-white border-4 border-black px-4 py-1 font-bold text-sm uppercase">
                DEPOSIT ZONE
              </div>

              <p className="text-xl mb-8 font-bold text-gray-500 uppercase">PLEASE INSERT YOUR BOTTLE...</p>

              <button onClick={simulateInsertion} className="w-full bg-black hover:bg-gray-800 text-white py-6 font-bold text-xl uppercase shadow-[8px_8px_0_0_rgba(156,163,175,1)] active:translate-y-2 active:translate-x-2 active:shadow-none transition-none animate-pulse hover:animate-none">
                &gt; [TEST] SIMULATE INSERTION
              </button>
            </div>

            {sessionTotal > 0 && (
              <button onClick={() => onFinish(sessionTotal)} className="mt-8 bg-white text-black border-4 border-black px-12 py-6 font-bold text-2xl w-full shadow-[8px_8px_0_0_rgba(0,0,0,1)] hover:bg-gray-100 flex items-center justify-center gap-3 uppercase active:translate-y-2 active:translate-x-2 active:shadow-none">
                COLLECT MY MONEY (€{sessionTotal.toFixed(2)}) <ChevronRight size={28} strokeWidth={3} />
              </button>
            )}
          </div>
        )}

        {step === 'analyzing' && (
          <div className="space-y-6">
            <div className="w-32 h-32 border-8 border-gray-200 border-t-black rounded-full animate-spin mx-auto"></div>
            <h2 className="text-xl font-bold uppercase bg-black text-white px-4 py-2 inline-block">ANALYZING...</h2>
          </div>
        )}

        {step === 'success' && detectedBottle && (
          <div className="w-full max-w-2xl mx-auto">
            <div className="bg-white border-4 border-black p-6 flex items-center justify-between mb-6 shadow-[8px_8px_0_0_rgba(0,0,0,1)]">
              <div className="flex items-center gap-6">
                <CheckCircle size={48} className="text-green-600" strokeWidth={2} />
                <div className="text-left">
                  <p className="text-gray-500 text-sm font-bold uppercase">Bottle recognized</p>
                  <p className="text-3xl font-black text-black">{detectedBottle.label} size</p>
                </div>
              </div>
              <div className="text-black text-4xl font-black bg-green-100 px-6 py-2 border-4 border-black">+€{detectedBottle.value.toFixed(2)}</div>
            </div>

            <div className="bg-gray-100 p-8 border-4 border-black shadow-[8px_8px_0_0_rgba(0,0,0,1)]">
              <p className="text-black font-bold text-sm mb-2 border-b-4 border-black inline-block uppercase">ACCUMULATED TOTAL</p>
              <div className="flex items-baseline justify-center gap-2 text-black mt-4">
                <span className="text-7xl font-black">{sessionTotal.toFixed(2)}</span>
                <span className="text-4xl font-bold">€</span>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-6 mt-8">
              <button onClick={() => setStep('insert')} className="bg-white border-4 border-black text-black hover:bg-gray-100 py-6 font-bold text-xl uppercase shadow-[8px_8px_0_0_rgba(0,0,0,1)] active:translate-y-2 active:translate-x-2 active:shadow-none">
                + Add another
              </button>
              <button onClick={() => onFinish(sessionTotal)} className="bg-black text-white border-4 border-black py-6 font-bold text-xl uppercase shadow-[8px_8px_0_0_rgba(156,163,175,1)] active:translate-y-2 active:translate-x-2 active:shadow-none">
                CASH OUT NOW
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

const PaymentFlow = ({ amount, onReset }) => {
  const [method, setMethod] = useState(null);
  const [status, setStatus] = useState('selection');
  const [showSimulator, setShowSimulator] = useState(false);

  useEffect(() => {
    if (status === 'printing') {
      const timer = setTimeout(() => {
        setStatus('success');
      }, 3000);
      return () => clearTimeout(timer);
    }
  }, [status]);

  const handleCancel = () => {
    setMethod(null); setStatus('selection'); setShowSimulator(false);
  };

  if (status === 'printing') {
    return (
      <div className="flex-1 bg-white border-4 border-black m-6 shadow-[16px_16px_0_0_rgba(0,0,0,1)] text-black flex flex-col items-center justify-center text-center p-8">
        <Ticket size={120} className="mb-8 text-black animate-pulse" strokeWidth={1.5} />
        <h2 className="text-5xl font-black uppercase mb-4 border-b-8 border-black pb-4">PRINTING...</h2>
        <p className="text-2xl font-bold text-gray-500 mb-8">Please wait and collect your voucher below.</p>
      </div>
    );
  }

  if (status === 'success') {
    const isVoucher = method === 'voucher';
    return (
      <div className="flex-1 bg-white border-4 border-black m-6 shadow-[16px_16px_0_0_rgba(0,0,0,1)] text-black flex flex-col items-center justify-center text-center p-8">
        <CheckCircle size={100} className="mb-8 text-green-600" strokeWidth={1.5} />
        <h2 className="text-6xl font-black uppercase mb-4 border-b-8 border-black pb-4">
          {isVoucher ? 'VOUCHER PRINTED!' : 'PAYMENT SENT!'}
        </h2>
        <p className="text-2xl font-bold text-gray-500 mb-8">
          {isVoucher ? 'Don\'t forget to collect your ticket.' : 'Thank you for recycling with Proto Zero.'}
        </p>
        <button onClick={onReset} className="mt-4 bg-black text-white px-16 py-6 font-bold text-2xl uppercase shadow-[8px_8px_0_0_rgba(156,163,175,1)] hover:bg-gray-800 active:translate-y-2 active:translate-x-2 active:shadow-none">
          [ FINISH ]
        </button>
      </div>
    );
  }

  if (status === 'handshake' && method === 'paypal') {
    return (
      <div className="flex-1 bg-white border-4 border-black m-6 shadow-[16px_16px_0_0_rgba(0,0,0,1)] text-black flex flex-row relative overflow-hidden">

        <div className="flex-1 flex flex-col items-center justify-center p-8 border-r-4 border-black z-10 bg-gray-50">
          <h2 className="text-xl font-bold mb-6 uppercase text-center bg-black text-white px-6 py-2">
            PayPal Transfer
          </h2>
          <div className="bg-white p-6 border-4 border-black shadow-[8px_8px_0_0_rgba(0,0,0,1)] mb-8 relative">
            <QrCode size={250} className="text-black" />
          </div>
          <div className="flex items-center gap-3 font-bold bg-white border-4 border-dashed border-black px-6 py-3 text-sm uppercase">
            <Smartphone size={24} /> <span>Waiting for your phone...</span>
          </div>
          <button onClick={handleCancel} className="mt-8 text-black hover:bg-gray-200 border-4 border-black px-6 py-2 text-sm uppercase font-bold shadow-[4px_4px_0_0_rgba(0,0,0,1)] active:translate-y-1 active:translate-x-1 active:shadow-none">CANCEL</button>
        </div>

        <div className="w-5/12 p-8 flex flex-col justify-center bg-white z-10">
          <div className="border-4 border-black p-8 mb-8 bg-gray-100 shadow-[8px_8px_0_0_rgba(0,0,0,1)]">
            <p className="text-sm text-black font-bold uppercase mb-4 border-b-4 border-black inline-block">Amount to receive</p>
            <p className="text-6xl font-black text-black">{amount.toFixed(2)}<span className="text-2xl ml-2">€</span></p>
          </div>

          <div className="mb-8 space-y-4 text-lg font-bold">
            <p className="flex items-center gap-3"><span className="bg-black text-white w-8 h-8 flex items-center justify-center rounded-full">1</span> Scan the QR Code with your camera.</p>
            <p className="flex items-center gap-3"><span className="bg-black text-white w-8 h-8 flex items-center justify-center rounded-full">2</span> Accept the funds on your phone.</p>
          </div>

          <div className="mt-auto">
            <button
              onClick={() => setShowSimulator(!showSimulator)}
              className={`w-full flex items-center justify-center gap-3 py-6 font-bold text-lg uppercase border-4 border-black shadow-[8px_8px_0_0_rgba(0,0,0,1)] active:translate-y-2 active:translate-x-2 active:shadow-none transition-none ${showSimulator ? 'bg-black text-white' : 'bg-yellow-300 text-black'}`}
            >
              {showSimulator ? <EyeOff size={24} /> : <Eye size={24} />}
              {showSimulator ? 'HIDE TEST PHONE' : '[DEMO] SHOW PHONE'}
            </button>
          </div>
        </div>

        <MobileSimulator
          type={method}
          amount={amount}
          onConfirm={() => setStatus('success')}
          onCancel={handleCancel}
          isOpen={showSimulator}
        />
      </div>
    );
  }

  return (
    <div className="flex-1 bg-white border-4 border-black m-6 shadow-[16px_16px_0_0_rgba(0,0,0,1)] text-black flex flex-col p-8">

      <div className="flex justify-between items-center mb-8 border-b-4 border-black pb-6">
        <h2 className="text-2xl font-black bg-black text-white px-6 py-2 uppercase">Choose your payment method</h2>
        <span className="text-5xl font-black text-black bg-gray-200 px-6 py-2 border-4 border-black">{amount.toFixed(2)}€</span>
      </div>

      <div className="grid grid-cols-2 gap-8 max-w-4xl mx-auto w-full h-full pb-4 mt-6">
        <button onClick={() => { setMethod('paypal'); setStatus('handshake'); }} className="bg-white border-4 border-black hover:bg-gray-100 shadow-[8px_8px_0_0_rgba(0,0,0,1)] active:translate-y-2 active:translate-x-2 active:shadow-none p-8 flex flex-col items-center justify-center gap-4 transition-none group">
          <CreditCard size={64} className="text-[#003087]" />
          <span className="block text-3xl font-black text-black uppercase">PAYPAL</span>
        </button>
        <button onClick={() => { setMethod('voucher'); setStatus('printing'); }} className="bg-white border-4 border-black hover:bg-gray-100 shadow-[8px_8px_0_0_rgba(0,0,0,1)] active:translate-y-2 active:translate-x-2 active:shadow-none p-8 flex flex-col items-center justify-center gap-4 transition-none group">
          <Ticket size={64} className="text-black" />
          <span className="block text-3xl font-black text-black uppercase">VOUCHER</span>
        </button>
      </div>
    </div>
  );
};

// --- ROOT APP ---
export default function ProtoZeroUserTesting() {
  const [screen, setScreen] = useState('attract');
  const [totalAmount, setTotalAmount] = useState(0);

  const handleDepositFinish = (amount) => {
    setTotalAmount(amount);
    setScreen('payment');
  };

  return (
    <div className="w-screen h-dvh bg-white flex flex-col overflow-hidden font-sans">
      <div className="relative w-full flex-1 bg-white overflow-hidden flex flex-col ring-8 ring-black">
        <StatusBar />
        <div className="flex-1 relative flex flex-col overflow-hidden">
          {screen === 'attract' && <AttractScreen onStart={() => setScreen('menu')} />}
          {screen === 'menu' && <MainMenu onNavigate={(target) => setScreen(target)} />}

          {/* Secondary navigation screens */}
          {screen === 'map' && <MapScreen onBack={() => setScreen('menu')} />}
          {screen === 'help' && <HelpScreen onBack={() => setScreen('menu')} />}

          {/* Main Flow */}
          {screen === 'deposit' && <DepositFlow onCancel={() => setScreen('menu')} onFinish={handleDepositFinish} />}
          {screen === 'payment' && <PaymentFlow amount={totalAmount} onReset={() => { setTotalAmount(0); setScreen('attract'); }} />}
        </div>
      </div>
    </div>
  );
}