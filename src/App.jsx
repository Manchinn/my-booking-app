import React, { useState, useEffect, useMemo } from 'react';
import {
  Search, Filter, Map, Star, Heart, Navigation, CheckCircle2, Clock, MapPin,
  Car, Scissors, Sparkles, Bath, Calendar, Users, X, ChevronRight, Info,
  ChevronLeft, Trash2, Tag, Home, User, ArrowLeft, Share2, Phone, MoreVertical,
  AlertCircle, SlidersHorizontal, ArrowDownWideNarrow, GraduationCap, Waves,
  Dumbbell, Shirt, PawPrint, Utensils, Activity, Stethoscope, Globe, Store,
  CreditCard, Wallet, Smartphone, ShieldCheck, QrCode
} from 'lucide-react';

// --- SERVICE DATA (คงเดิม แต่เปลี่ยนการแสดงผลเป็นไทยใน UI) ---
const serviceData = [
  {
    id: 1,
    category: 'Spa',
    name: "Velora Wellness",
    image: "https://images.unsplash.com/photo-1544161515-4ab6ce6db874?auto=format&fit=crop&w=800&q=80",
    profileImage: "https://images.unsplash.com/photo-1544161515-4ab6ce6db874?auto=format&fit=crop&w=100&q=80",
    rating: 4.9,
    reviews: 420,
    distance: 0.8,
    isAvailableToday: true,
    location: "999 ถ.ประเสริฐมนูกิจ",
    description: "ผ่อนคลายร่างกายและจิตใจด้วยบริการนวดระดับพรีเมียมใจกลางเมือง",
    services: [
      { id: 101, title: "นวดอโรมา", duration: "60 นาที", originalPrice: 1590, price: 1290 },
      { id: 102, title: "นวดแผนไทย", duration: "90 นาที", originalPrice: 1800, price: 1450 }
    ]
  },
  // ... (Other data kept for brevity)
  {
    id: 2,
    category: 'Beauty Salon',
    name: "The Glamour Salon",
    image: "https://images.unsplash.com/photo-1560066984-138dadb4c035?auto=format&fit=crop&w=800&q=80",
    profileImage: "https://images.unsplash.com/photo-1560066984-138dadb4c035?auto=format&fit=crop&w=100&q=80",
    rating: 4.7,
    reviews: 215,
    distance: 1.2,
    isAvailableToday: true,
    location: "สยามสแควร์",
    description: "สไตลิสต์มืออาชีพพร้อมเปลี่ยนลุคใหม่ให้คุณด้วยผลิตภัณฑ์นำเข้าคุณภาพสูง",
    services: [
      { id: 201, title: "ตัดผม + สระไดร์", duration: "45 นาที", originalPrice: 800, price: 550 },
      { id: 202, title: "ทำสีผมออร์แกนิค", duration: "180 นาที", originalPrice: 3500, price: 2800 }
    ]
  },
];

const App = () => {
  // Navigation States
  const [viewMode, setViewMode] = useState('explore');
  const [bookingTab, setBookingTab] = useState('upcoming');
  const [isLoading, setIsLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const [activeCategory, setActiveCategory] = useState('All');
  const [filterNearMe, setFilterNearMe] = useState(false);
  const [filterToday, setFilterToday] = useState(false);
  const [favorites, setFavorites] = useState({});
  const [selectedShop, setSelectedShop] = useState(null);
  const [selectedServiceItem, setSelectedServiceItem] = useState(null);

  // Booking Flow States
  const [selectedDate, setSelectedDate] = useState('วันนี้'); // วันนี้, พรุ่งนี้
  const [selectedTimeSlot, setSelectedTimeSlot] = useState(null); // e.g. "12:30 - 13:30"
  const [phoneNumber, setPhoneNumber] = useState('');
  const [otp, setOtp] = useState(['1', '2', '3', '4', '', '']); // Mock typed OTP
  const [confirmedBookings, setConfirmedBookings] = useState([]);
  const [notification, setNotification] = useState(null);

  useEffect(() => {
    const timer = setTimeout(() => setIsLoading(false), 1000);
    return () => clearTimeout(timer);
  }, []);

  // Categories in English (as requested previously, UI remains Thai)
  const categories = [
    { id: 'all', name: 'All', icon: <Sparkles size={18} /> },
    { id: 'beauty', name: 'Beauty Salon', icon: <Scissors size={18} /> },
    // ...
  ];

  const filteredServices = useMemo(() => {
    return serviceData.filter(service => {
      const matchCategory = activeCategory === 'All' || service.category === activeCategory;
      const matchSearch = service.name.toLowerCase().includes(searchQuery.toLowerCase());
      return matchCategory && matchSearch;
    });
  }, [activeCategory, searchQuery]);

  const favoriteServices = useMemo(() => {
    return serviceData.filter(service => favorites[service.id]);
  }, [favorites]);

  const toggleFavorite = (id) => {
    setFavorites(prev => ({ ...prev, [id]: !prev[id] }));
    if (!favorites[id]) {
      setNotification("เพิ่มในรายการโปรดแล้ว");
      setTimeout(() => setNotification(null), 2000);
    }
  };

  // --- NAVIGATION HANDLERS ---
  const handleOpenShop = (shop) => {
    setSelectedShop(shop);
    setViewMode('shop-detail');
    window.scrollTo(0, 0);
  };

  const startBooking = (shop, serviceItem) => {
    setSelectedServiceItem({ shopName: shop.name, shopId: shop.id, ...serviceItem });
    setViewMode('booking-detail');
    window.scrollTo(0, 0);
  };

  const openTimeSelection = () => {
    setViewMode('time-selection');
  };

  const confirmTimeSelection = () => {
    if (selectedTimeSlot) {
      setViewMode('confirmation');
    }
  };

  const proceedToPayment = () => {
    setViewMode('payment');
  };

  const selectPaymentMethod = () => {
    setViewMode('phone-verify');
  };

  const requestOtp = () => {
    if (phoneNumber.length > 8) {
      setViewMode('otp-verify');
    }
  };

  const verifyOtpAndBook = () => {
    setIsLoading(true);
    setTimeout(() => {
      const newBooking = {
        bookingId: Math.random().toString(36).substr(2, 9).toUpperCase(),
        date: selectedDate,
        time: selectedTimeSlot,
        status: 'upcoming',
        shopName: selectedServiceItem.shopName,
        serviceTitle: selectedServiceItem.title,
        price: selectedServiceItem.price,
        image: serviceData.find(s => s.name === selectedServiceItem.shopName)?.image,
        location: serviceData.find(s => s.name === selectedServiceItem.shopName)?.location
      };
      setConfirmedBookings([newBooking, ...confirmedBookings]);
      setIsLoading(false);
      setViewMode('success');
    }, 1500);
  };

  const handleGoBack = () => {
    const backMap = {
      'shop-detail': 'explore',
      'booking-detail': 'shop-detail',
      'time-selection': 'booking-detail',
      'confirmation': 'time-selection',
      'payment': 'confirmation',
      'phone-verify': 'payment',
      'otp-verify': 'phone-verify',
      'success': 'explore'
    };
    setViewMode(backMap[viewMode] || 'explore');
  };

  return (
    <div className="bg-slate-50 min-h-screen font-sans text-[#0A0A0A] select-none overflow-x-hidden font-['Inter',_sans-serif]">

      {/* --- Notification Toast --- */}
      {notification && (
        <div className="fixed top-24 left-1/2 -translate-x-1/2 z-[100] bg-slate-900 text-white px-6 py-3 rounded-2xl text-sm shadow-2xl flex items-center gap-2 animate-in fade-in slide-in-from-top-4 duration-300">
          <CheckCircle2 size={18} className="text-green-400" />
          {notification}
        </div>
      )}

      {/* --- PAGE VIEW: EXPLORE (HOME) --- */}
      {viewMode === 'explore' && (
        <>
          <header className="sticky top-0 z-40 bg-white shadow-sm pt-6 pb-2 transition-all">
            <div className="px-4 flex flex-col gap-4 max-w-5xl mx-auto">
              <div className="relative group">
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                <input type="text" value={searchQuery} onChange={(e) => setSearchQuery(e.target.value)} placeholder="ค้นหาบริการ..." className="w-full bg-slate-100 border-2 border-transparent focus:border-blue-100 focus:bg-white rounded-2xl py-3.5 pl-12 pr-4 text-sm transition-all outline-none shadow-inner" />
              </div>
            </div>
            <div className="flex gap-3 overflow-x-auto px-4 mt-4 no-scrollbar max-w-5xl mx-auto">
              {categories.map((cat) => (
                <button key={cat.id} onClick={() => setActiveCategory(cat.name)} className={`flex items-center gap-2 px-5 py-3 rounded-2xl text-xs font-bold transition-all whitespace-nowrap shadow-sm border-2 ${activeCategory === cat.name ? 'bg-blue-600 text-white border-blue-600' : 'bg-white text-slate-500 border-slate-50'}`}>{cat.icon}{cat.name}</button>
              ))}
            </div>
          </header>
          <main className="p-4 pt-4 space-y-6 max-w-5xl mx-auto pb-24">
            <div className="flex gap-3">
              <button onClick={() => setFilterNearMe(!filterNearMe)} className={`flex-1 py-4 rounded-2xl flex items-center justify-center gap-2 shadow-sm transition-all border-2 ${filterNearMe ? 'bg-blue-50 border-blue-200 text-[#2D55EB]' : 'bg-white border-slate-100 text-slate-600'}`}><Navigation size={16} /><span className="text-sm font-black">ใกล้ฉัน</span></button>
              <button onClick={() => setFilterToday(!filterToday)} className={`flex-1 py-4 rounded-2xl flex items-center justify-center gap-2 shadow-sm transition-all border-2 ${filterToday ? 'bg-orange-50 border-orange-200 text-orange-700' : 'bg-white border-slate-100 text-slate-600'}`}><Clock size={16} /><span className="text-sm font-black">ว่างวันนี้</span></button>
            </div>
            <div className="space-y-6">
              {isLoading ? ([1, 2, 3].map(n => <div key={n} className="h-48 bg-slate-200 rounded-[2rem] animate-pulse" />)) : filteredServices.length > 0 ? (filteredServices.map(service => <ShopCard key={service.id} shop={service} isFav={favorites[service.id]} onFav={() => toggleFavorite(service.id)} onView={() => handleOpenShop(service)} />)) : (<div className="py-20 text-center text-slate-400">ไม่พบข้อมูลบริการ</div>)}
            </div>
          </main>
        </>
      )}

      {/* --- PAGE VIEW: SHOP DETAIL --- */}
      {viewMode === 'shop-detail' && selectedShop && (
        <div className="animate-in slide-in-from-right duration-300 pb-10 max-w-5xl mx-auto bg-white min-h-screen">
          <div className="relative h-[30vh] w-full">
            <img src={selectedShop.image} className="w-full h-full object-cover" alt="" />
            <button onClick={handleGoBack} className="absolute top-6 left-4 p-2.5 bg-white/20 backdrop-blur-md rounded-2xl text-white border border-white/20"><ArrowLeft size={24} /></button>
          </div>
          <main className="px-6 space-y-6 mt-4">
            <h2 className="text-3xl font-black text-[#07102C]">{selectedShop.name}</h2>
            <p className="text-slate-500 text-sm">{selectedShop.description}</p>
            <div className="space-y-4">
              <h4 className="font-black text-[#07102C] text-lg flex items-center gap-2"><Tag size={18} className="text-[#2D55EB]" /> บริการ</h4>
              {selectedShop.services?.map((svc) => (
                <div key={svc.id} onClick={() => startBooking(selectedShop, svc)} className="p-5 bg-white rounded-[2.5rem] border border-slate-100 shadow-sm flex justify-between items-center active:scale-[0.98] transition-all">
                  <div><h5 className="font-black text-[#07102C] text-base">{svc.title}</h5><div className="mt-1 text-[#2D55EB] text-xl font-black">฿{svc.price.toLocaleString()}</div></div>
                  <div className="bg-[#F2F5FF] text-[#2D55EB] p-3 rounded-2xl"><ChevronRight size={20} /></div>
                </div>
              ))}
            </div>
          </main>
        </div>
      )}

      {/* --- PAGE VIEW: BOOKING DETAIL (DEAL PAGE - BACKGROUND) --- */}
      {viewMode === 'booking-detail' && selectedServiceItem && (
        <div className="bg-white min-h-screen relative pb-32">
          {/* ... (Similar to previous response but with Thai text) ... */}
          <div className="flex justify-between items-center px-4 py-4 pt-12 bg-white sticky top-0 z-20">
            <div className="flex items-center gap-3">
              <div className="w-14 h-14 rounded-full p-0.5 border-[3px] border-[#0036FF] overflow-hidden shrink-0"><img src={selectedShop?.profileImage} className="w-full h-full object-cover rounded-full" /></div>
              <div>
                <h1 className="text-xl font-bold text-[#07102C]">{selectedShop?.name}</h1>
                <div className="flex items-center gap-2 text-[#27C840] font-bold text-sm"><div className="w-2 h-2 bg-[#27C840] rounded-full" /> เปิดอยู่ • ปิดเวลา 22:00 น.</div>
              </div>
            </div>
            <button onClick={handleGoBack} className="w-10 h-10 bg-[#EFEFEF]/80 rounded-full flex items-center justify-center"><X size={20} /></button>
          </div>
          <div className="w-full h-[250px]"><img src={selectedShop?.image} className="w-full h-full object-cover" /></div>
          <div className="px-4 py-6 space-y-6">
            <div className="flex justify-between items-start">
              <h2 className="text-2xl font-bold text-[#0A0A0A] w-2/3">{selectedServiceItem?.title}</h2>
              <span className="text-2xl font-bold text-[#101828]">฿{selectedServiceItem?.price.toLocaleString()}</span>
            </div>
            <p className="text-[#4A5565] text-base leading-relaxed">ผ่อนคลายลึกด้วยน้ำมันหอมระเหยคุณภาพ ช่วยคลายกล้ามเนื้อ ลดความตึงเครียด ฟื้นฟูร่างกาย และจิตใจ</p>

            {/* Recommended Time */}
            <div className="space-y-2">
              <span className="text-[#4A5565] text-lg">เวลาที่แนะนำ</span>
              <div className="bg-[#F2F5FF] rounded-2xl p-4 flex justify-between items-center h-[70px] cursor-pointer" onClick={openTimeSelection}>
                <span className="text-[#2D55EB] text-lg font-bold">{selectedTimeSlot ? `${selectedDate} • ${selectedTimeSlot}` : 'เลือกเวลา'}</span>
                <span className="text-[#6A7282] text-sm flex items-center">เปลี่ยนเวลา <ChevronRight size={16} /></span>
              </div>
            </div>
          </div>
          <div className="fixed bottom-0 w-full bg-white p-4 pb-8 border-t border-slate-100 shadow-[0_-4px_20px_rgba(0,0,0,0.05)]">
            <button onClick={openTimeSelection} className="w-full h-[56px] bg-[#2D55EB] rounded-2xl text-white text-xl font-bold shadow-md">ซื้อบริการ</button>
            <p className="text-center text-[#6A7282] text-sm mt-3">• ยังไม่จองเวลา จนกว่าจะยืนยัน •</p>
          </div>
        </div>
      )}

      {/* --- PAGE VIEW: TIME SELECTION (MODAL - FIGMA EXACT) --- */}
      {viewMode === 'time-selection' && (
        <div className="fixed inset-0 z-50 bg-black/70 flex flex-col justify-end animate-in fade-in duration-200">
          <div className="bg-white w-full rounded-t-[24px] h-[70vh] p-5 flex flex-col animate-in slide-in-from-bottom duration-300 relative">
            {/* Header */}
            <div className="flex justify-between items-center mb-6">
              <div className="flex-1"></div>
              <h3 className="text-[#0A0A0A] text-2xl font-semibold">เลือกเวลาที่ต้องการ</h3>
              <button onClick={() => setViewMode('booking-detail')} className="flex-1 flex justify-end">
                <div className="w-8 h-8 rounded-full border border-slate-300 flex items-center justify-center"><X size={16} className="text-slate-500" /></div>
              </button>
            </div>

            {/* Status Box */}
            <div className={`w-full h-[60px] rounded-xl flex items-center justify-center gap-2 mb-6 border px-4 ${selectedTimeSlot ? 'bg-[#F2F5FF] border-[#2D55EB]' : 'bg-white border-[#E5E7EB]'}`}>
              {selectedTimeSlot ? (
                <span className="text-[#2D55EB] text-lg font-bold">{selectedDate} • {selectedTimeSlot}</span>
              ) : (
                <span className="text-[#0A0A0A] text-lg font-normal">ยังไม่เลือกเวลา</span>
              )}
            </div>

            <div className="flex h-full gap-0 overflow-hidden relative">
              <div className="absolute top-0 bottom-0 left-1/2 w-[1px] bg-[#E5E7EB] -translate-x-1/2"></div>

              {/* Date Column */}
              <div className="w-1/2 pr-2 overflow-y-auto no-scrollbar pt-2">
                <div className="text-[#6A7282] text-xl font-medium text-center mb-6">วันที่</div>
                <div className="space-y-4 flex flex-col items-center">
                  <button onClick={() => setSelectedDate('วันนี้')} className={`text-xl ${selectedDate === 'วันนี้' ? 'font-semibold text-[#101828]' : 'font-normal text-black'}`}>วันนี้</button>
                  <button onClick={() => setSelectedDate('พรุ่งนี้')} className={`text-lg ${selectedDate === 'พรุ่งนี้' ? 'font-semibold text-[#101828]' : 'font-normal text-black'}`}>พรุ่งนี้</button>
                  {[4, 5, 6, 7].map(d => <div key={d} className="text-lg font-normal text-black">{d} ธันวาคม</div>)}
                </div>
              </div>

              {/* Time Column */}
              <div className="w-1/2 pl-2 overflow-y-auto no-scrollbar pt-2">
                <div className="text-[#6A7282] text-xl font-medium text-center mb-6">เวลา</div>
                <div className="space-y-3 flex flex-col items-center w-full px-2">
                  {['09:00', '10:00', '11:00', '12:30 - 13:30', '14:00', '15:00'].map((slot, idx) => (
                    <button
                      key={idx}
                      onClick={() => setSelectedTimeSlot(slot === '12:30 - 13:30' ? '12:30 - 13:30' : null)} // Mock selecting specific slot
                      className={`w-full py-3 rounded-xl text-center text-lg transition-all ${slot === '12:30 - 13:30' && selectedTimeSlot
                          ? 'bg-[#F2F5FF] border-[3px] border-[#2D55EB] text-[#2D55EB] font-bold'
                          : 'bg-white border border-[#E5E7EB] text-[#0A0A0A] font-normal'
                        }`}
                    >
                      {slot} {idx === 3 && '(แนะนำ)'}
                    </button>
                  ))}
                  <div className="w-full text-center text-[#2D55EB] underline mt-2">ดูเวลาทั้งหมด</div>
                </div>
              </div>
            </div>

            {/* Confirm Button */}
            <div className="mt-4 pt-2">
              <button
                onClick={confirmTimeSelection}
                className={`w-full h-[56px] rounded-xl text-white text-xl font-bold flex items-center justify-center shadow-sm ${selectedTimeSlot ? 'bg-[#2D55EB]' : 'bg-[#2D55EB]'}`}
              >
                ยืนยัน
              </button>
            </div>
          </div>
        </div>
      )}

      {/* --- PAGE VIEW: CONFIRMATION SCREEN (FIGMA EXACT) --- */}
      {viewMode === 'confirmation' && (
        <div className="fixed inset-0 z-50 bg-black/70 flex flex-col justify-end animate-in fade-in duration-200">
          <div className="bg-white w-full rounded-t-[24px] p-6 pb-8 flex flex-col gap-6 animate-in slide-in-from-bottom duration-300">
            {/* Header */}
            <div className="flex justify-between items-center">
              <div className="flex-1"></div>
              <h3 className="text-[#0A0A0A] text-2xl font-semibold">ยืนยันการใช้บริการ</h3>
              <button onClick={() => setViewMode('time-selection')} className="flex-1 flex justify-end">
                <div className="w-8 h-8 rounded-full border border-slate-300 flex items-center justify-center"><X size={16} className="text-slate-500" /></div>
              </button>
            </div>

            {/* Service Title */}
            <h2 className="text-[#0A0A0A] text-2xl font-bold text-center mt-2">{selectedServiceItem?.title}</h2>

            {/* Time Box */}
            <div className="bg-[#F2F5FF] rounded-2xl p-4 flex flex-col items-start gap-1 w-full">
              <span className="text-[#797979] text-lg font-normal">เวลาที่เลือก</span>
              <span className="text-[#2D55EB] text-2xl font-bold">{selectedDate} • {selectedTimeSlot}</span>
            </div>

            {/* Info Text */}
            <div className="space-y-4 w-full px-2">
              <div className="flex justify-between text-[#0A0A0A] text-xl font-normal">
                <span>จองคิวเวลานี้ให้คุณ</span>
              </div>
              <div className="flex justify-between text-[#0A0A0A] text-xl font-normal">
                <span>ร้านจะเตรียมบริการรอ</span>
              </div>
            </div>

            {/* Buttons */}
            <div className="space-y-3 mt-4 w-full">
              <button onClick={proceedToPayment} className="w-full h-[56px] bg-[#2D55EB] rounded-2xl text-white text-xl font-bold shadow-md">ยืนยันเวลา & ชำระเงิน</button>
              <button className="w-full text-[#155DFC] text-lg font-medium py-2">หรือ ซื้อไว้ใช้ภายหลัง</button>
            </div>
          </div>
        </div>
      )}

      {/* --- PAGE VIEW: PAYMENT GATEWAY (FIGMA EXACT) --- */}
      {viewMode === 'payment' && (
        <div className="bg-white min-h-screen animate-in slide-in-from-right duration-300 relative font-['Inter']">
          <div className="sticky top-0 bg-white z-10 pt-12 pb-4 px-6 flex items-center justify-between">
            <button onClick={() => setViewMode('confirmation')} className="w-8 h-8 flex items-center justify-center"><ArrowLeft size={24} /></button>
            <h1 className="text-2xl font-semibold">การชำระเงิน</h1>
            <div className="w-8"></div>
          </div>

          <div className="p-6 flex flex-col items-center gap-6">
            <div className="w-full text-center py-2">
              <p className="text-[#6A7282] text-xl mb-2">ยอดชำระรวม (Total)</p>
              <h2 className="text-[#000000] text-5xl font-bold">฿ {selectedServiceItem?.price.toFixed(2)}</h2>
            </div>

            {/* Order Summary Card */}
            <div className="w-full border border-[#E5E7EB] rounded-2xl p-4 flex flex-col gap-4 shadow-sm">
              <h3 className="text-[#0A0A0A] text-2xl font-bold">{selectedServiceItem?.title}</h3>
              <div className="flex items-center gap-3">
                <Store className="text-black" size={24} />
                <span className="text-[#030303] text-xl font-normal">{selectedShop?.name}</span>
              </div>
              <div className="flex items-center gap-3">
                <Calendar className="text-black" size={24} />
                <span className="text-[#030303] text-xl font-normal">{selectedDate}</span>
              </div>
              <div className="flex items-center gap-3">
                <Clock className="text-black" size={24} />
                <span className="text-[#030303] text-xl font-normal">{selectedTimeSlot}</span>
              </div>
            </div>

            {/* Payment Methods */}
            <div className="w-full space-y-4 mt-2">
              <h3 className="text-[#101828] text-2xl font-semibold mb-4">เลือกช่องทางชำระเงิน</h3>

              <button onClick={selectPaymentMethod} className="w-full h-[75px] bg-[#EFF6FF] border-[3px] border-[#2D55EB] rounded-2xl flex items-center px-4 gap-4 relative overflow-hidden">
                <div className="w-8 h-8 flex items-center justify-center relative z-10"><Smartphone size={32} className="text-[#2D55EB]" /></div>
                <span className="text-[#2D55EB] text-xl font-bold relative z-10">Mobile Banking</span>
                {/* Pattern Background (Simulated) */}
                <div className="absolute inset-0 opacity-10 bg-[radial-gradient(#2D55EB_1px,transparent_1px)] [background-size:16px_16px]"></div>
              </button>

              <button className="w-full h-[75px] border-[1.6px] border-[#E5E7EB] rounded-2xl flex items-center px-4 gap-4">
                <div className="w-8 h-8 flex items-center justify-center"><CreditCard size={32} className="text-[#999]" /></div>
                <span className="text-black text-xl font-normal">บัตรเครดิต / เดบิต</span>
              </button>

              <button className="w-full h-[75px] border-[1.6px] border-[#E5E7EB] rounded-2xl flex items-center px-4 gap-4">
                <div className="w-8 h-8 flex items-center justify-center"><Wallet size={32} className="text-[#999]" /></div>
                <span className="text-black text-xl font-normal">Ease Pay</span>
              </button>
            </div>
          </div>

          <div className="fixed bottom-0 w-full p-6 pb-10 bg-white">
            <button onClick={selectPaymentMethod} className="w-full h-[56px] bg-[#2D55EB] rounded-2xl text-white text-2xl font-bold shadow-sm">ชำระเงิน ฿ {selectedServiceItem?.price.toFixed(2)}</button>
          </div>
        </div>
      )}

      {/* --- PAGE VIEW: PHONE VERIFICATION (FIGMA EXACT) --- */}
      {viewMode === 'phone-verify' && (
        <div className="bg-white min-h-screen animate-in slide-in-from-right duration-300 relative font-['Inter']">
          <div className="sticky top-0 bg-white z-10 pt-12 pb-4 px-6 flex items-center justify-between">
            <button onClick={() => setViewMode('payment')} className="w-8 h-8 flex items-center justify-center"><ArrowLeft size={24} /></button>
            <h1 className="text-2xl font-semibold">ยืนยันเบอร์โทรศัพท์</h1>
            <div className="w-8"></div>
          </div>

          <div className="p-6 flex flex-col items-center mt-6 gap-2">
            <h2 className="text-[#101828] text-2xl font-semibold">ยืนยันเบอร์โทรศัพท์</h2>
            <p className="text-[#6A7282] text-xl text-center font-normal">ใช้เพื่อยืนยันการจอง และรับแจ้งเตือน</p>

            <div className="w-full space-y-3 mt-8">
              <label className="text-[#364153] text-2xl font-medium block">เบอร์โทรศัพท์</label>
              <div className="w-full h-[64px] border-[1.6px] border-[#E5E7EB] rounded-2xl flex items-center px-4 gap-3">
                <div className="flex items-center gap-2 pr-3 border-r border-[#D1D5DC] h-6">
                  <span className="text-[#364153] text-2xl font-normal">+66</span>
                </div>
                <input
                  type="tel"
                  value={phoneNumber}
                  onChange={(e) => setPhoneNumber(e.target.value)}
                  placeholder="8X-XXX-XXXX"
                  className="w-full text-2xl text-[#0A0A0A] outline-none placeholder:text-slate-300 font-normal"
                  autoFocus
                />
              </div>
            </div>
          </div>

          <div className="fixed bottom-0 w-full p-6 pb-10 bg-white">
            <button onClick={requestOtp} className={`w-full h-[56px] rounded-2xl text-white text-2xl font-bold shadow-sm ${phoneNumber.length > 8 ? 'bg-[#2D55EB]' : 'bg-slate-300'}`}>รับรหัส OTP</button>
          </div>
        </div>
      )}

      {/* --- PAGE VIEW: OTP VERIFY (FIGMA EXACT) --- */}
      {viewMode === 'otp-verify' && (
        <div className="bg-white min-h-screen animate-in slide-in-from-right duration-300 relative font-['Inter']">
          <div className="sticky top-0 bg-white z-10 pt-12 pb-4 px-6 flex items-center justify-between">
            <button onClick={() => setViewMode('phone-verify')} className="w-8 h-8 flex items-center justify-center"><ArrowLeft size={24} /></button>
            <h1 className="text-2xl font-semibold">ยืนยัน OTP</h1>
            <div className="w-8"></div>
          </div>

          <div className="p-6 flex flex-col items-center mt-6 gap-2">
            <h2 className="text-[#101828] text-2xl font-semibold">กรอกรหัสยืนยัน (OTP)</h2>
            <p className="text-[#6A7282] text-xl text-center font-normal">ส่งรหัสไปที่ +66 {phoneNumber || '08-123-45679'}</p>

            <div className="flex gap-3 justify-center mt-6 mb-4 w-full">
              {otp.map((digit, idx) => (
                <div key={idx} className="w-[50px] h-[56px] bg-white shadow-[0px_1px_5px_rgba(0,0,0,0.15)] rounded-lg flex items-center justify-center text-3xl font-medium text-[#2D2A4A]">
                  {digit}
                </div>
              ))}
            </div>

            <p className="text-[#8A92A6] text-lg font-normal">ส่งรหัสอีกครั้งใน 0:57</p>
          </div>

          <div className="fixed bottom-0 w-full p-6 pb-10 bg-white">
            <button onClick={verifyOtpAndBook} className="w-full h-[56px] bg-[#2D55EB] rounded-2xl text-white text-2xl font-bold shadow-sm">ยืนยัน</button>
          </div>
        </div>
      )}

      {/* --- PAGE VIEW: SUCCESS SCREEN (FIGMA EXACT) --- */}
      {viewMode === 'success' && (
        <div className="bg-white min-h-screen animate-in zoom-in duration-300 relative font-['Inter']">
          <div className="w-full h-[80px] bg-[#2D55EB] pt-12 flex items-center justify-center shadow-none relative z-10">
            <h1 className="text-white text-3xl font-semibold">จองสำเร็จ</h1>
          </div>

          <div className="relative mt-8 px-6 flex flex-col items-center">
            {/* QR Card */}
            <div className="w-full bg-white rounded-2xl shadow-[0px_1px_5px_-4px_rgba(0,0,0,0.25)] p-4 flex flex-col items-center gap-4 mb-4 border border-slate-50">
              <div className="w-[280px] h-[280px] bg-slate-100 flex items-center justify-center rounded-none relative">
                <QrCode size={240} className="text-[#2D2A4A]" />
                {/* Simulated QR Pattern */}
                <div className="absolute inset-4 border-2 border-black/10"></div>
              </div>
              <p className="text-[#364153] text-2xl font-semibold">Booking QR</p>
            </div>

            {/* Service Details Card */}
            <div className="w-full flex items-start gap-4 p-2 mt-4">
              <div className="w-10 h-10 bg-[#2D55EB] rounded-full flex items-center justify-center shrink-0">
                <Scissors className="text-white" size={20} />
              </div>
              <div className="flex-1 space-y-1">
                <h3 className="text-[#101828] text-2xl font-bold leading-tight">{selectedServiceItem?.title}</h3>
                <p className="text-[#4A5565] text-xl font-normal">ร้าน {selectedShop?.name}</p>
                <p className="text-[#4A5565] text-xl font-normal">{selectedDate} • {selectedTimeSlot}</p>
              </div>
            </div>
          </div>

          <div className="fixed bottom-0 w-full p-6 pb-10 bg-white">
            <button onClick={() => setViewMode('explore')} className="w-full h-[56px] bg-[#2D55EB] rounded-2xl text-white text-2xl font-bold shadow-sm">จองเรียบร้อยแล้ว</button>
          </div>
        </div>
      )}

      {/* --- FOOTER (Hidden on booking flow pages) --- */}
      {['explore', 'bookings', 'favorites', 'account'].includes(viewMode) && (
        <nav className="fixed bottom-0 inset-x-0 bg-white/95 backdrop-blur-xl border-t border-slate-100 px-6 py-2 flex justify-between items-center z-50 rounded-t-[2rem] shadow-[0_-10px_40px_rgba(0,0,0,0.05)]">
          <div className="flex w-full max-w-5xl mx-auto justify-between px-10">
            <NavIcon icon={<Home size={22} />} label="Home" active={viewMode === 'explore'} onClick={() => setViewMode('explore')} />
            <NavIcon icon={<Heart size={22} />} label="Saved" active={viewMode === 'favorites'} onClick={() => setViewMode('favorites')} />
            <NavIcon icon={<Calendar size={22} />} label="Bookings" active={viewMode === 'bookings'} onClick={() => setViewMode('bookings')} />
            <NavIcon icon={<User size={22} />} label="Account" active={viewMode === 'account'} onClick={() => setViewMode('account')} />
          </div>
        </nav>
      )}
    </div>
  );
};

// --- Helper Components (ShopCard, NavIcon, EmptyState) ---
// (These components remain the same as previous optimal version)
const ShopCard = ({ shop, isFav, onFav, onView }) => (
  <div className="bg-white rounded-[2rem] overflow-hidden shadow-sm border border-slate-50 flex flex-col md:flex-row transition-all active:scale-[0.98] md:hover:shadow-xl md:hover:border-blue-100 group">
    <div className="relative h-44 md:h-auto md:w-72 shrink-0 overflow-hidden" onClick={onView}>
      <img src={shop.image} alt={shop.name} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
      <div className="absolute top-4 left-4 flex flex-col gap-2">
        {shop.isAvailableToday && <span className="bg-orange-500 text-white text-[10px] font-black px-3 py-1.5 rounded-full shadow-lg flex items-center gap-1 animate-pulse"><Clock size={10} strokeWidth={3} /> Today</span>}
        <span className="bg-white/95 text-slate-800 text-[10px] font-black px-3 py-1.5 rounded-full shadow-sm flex items-center gap-1"><Navigation size={10} className="text-[#2D55EB]" /> {shop.distance} km</span>
      </div>
      <button onClick={(e) => { e.stopPropagation(); onFav(); }} className={`absolute top-4 right-4 p-2.5 rounded-xl shadow-xl transition-all ${isFav ? 'bg-red-500 text-white animate-bounce-subtle' : 'bg-white/95 text-slate-400'}`}><Heart size={18} className={isFav ? "fill-white" : ""} /></button>
    </div>
    <div className="p-5 md:p-6 flex-1 flex flex-col justify-between">
      <div>
        <div className="flex justify-between items-start mb-1">
          <div className="flex-1 mr-3">
            <span className="text-[#2D55EB] text-[9px] md:text-[10px] font-black uppercase tracking-widest">{shop.category}</span>
            <h3 className="font-black text-xl md:text-2xl text-[#07102C] leading-tight mt-0.5 line-clamp-1">{shop.name}</h3>
          </div>
        </div>
        <p className="text-[10px] md:text-xs text-slate-400 font-bold mb-3 flex items-center gap-1">
          <MapPin size={12} className="text-[#2D55EB]" /> {shop.location}
        </p>
        <p className="hidden md:block text-slate-500 text-xs mb-4 line-clamp-2">{shop.description}</p>
      </div>
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-3 border-t border-slate-50 pt-4">
        <div className="flex flex-col">
          <span className="text-[9px] text-slate-400 font-black uppercase tracking-widest">Start From</span>
          <p className="text-xl md:text-2xl font-black text-[#2D55EB]">฿{shop.services?.[0]?.price.toLocaleString()}</p>
        </div>
        <button onClick={onView} className="w-full md:w-auto md:px-8 bg-slate-900 text-white py-3 rounded-xl font-black text-xs active:scale-95 transition-all shadow-lg shadow-slate-200">
          View Details
        </button>
      </div>
    </div>
  </div>
);

const NavIcon = ({ icon, label, active = false, onClick }) => (
  <button onClick={onClick} className={`flex-1 flex flex-col items-center transition-all ${active ? 'text-[#2D55EB] scale-105' : 'text-slate-400 opacity-60'}`}><div className={`${active ? 'animate-bounce-subtle' : ''}`}>{icon}</div><span className={`text-[10px] mt-1.5 font-black uppercase tracking-tighter`}>{label}</span>{active && <div className="w-1 h-1 bg-[#2D55EB] rounded-full mt-0.5 animate-fade-in" />}</button>
);

export default App;