import React, { useState, useEffect, useMemo } from 'react';
import {
  Search,
  Filter,
  Map,
  Star,
  Heart,
  Navigation,
  CheckCircle2,
  Clock,
  MapPin,
  Car,
  Scissors,
  Sparkles,
  Bath,
  Calendar,
  Users,
  X,
  ChevronRight,
  Info,
  ChevronLeft,
  Trash2,
  Tag,
  Home,
  User,
  ArrowLeft,
  Share2,
  Phone,
  MoreVertical,
  AlertCircle,
  SlidersHorizontal,
  ArrowDownWideNarrow
} from 'lucide-react';

// ข้อมูลบริการทั้งหมด 15 รายการ
const serviceData = [
  {
    id: 1,
    category: 'สปา/นวด',
    name: "Nature Spa & Wellness",
    image: "https://images.unsplash.com/photo-1544161515-4ab6ce6db874?auto=format&fit=crop&w=800&q=80",
    rating: 4.9,
    reviews: 420,
    distance: 0.8,
    isAvailableToday: true,
    location: "ทองหล่อ 13",
    description: "ผ่อนคลายร่างกายและจิตใจด้วยบริการนวดระดับพรีเมียมใจกลางทองหล่อ บรรยากาศเงียบสงบพร้อมกลิ่นหอมบำบัด",
    services: [
      { id: 101, title: "นวดแผนไทยโบราณ", duration: "60 นาที", originalPrice: 1200, price: 850 },
      { id: 102, title: "นวดน้ำมันอโรม่า", duration: "90 นาที", originalPrice: 1800, price: 1450 }
    ]
  },
  {
    id: 2,
    category: 'เสริมสวย',
    name: "The Glamour Salon",
    image: "https://images.unsplash.com/photo-1560066984-138dadb4c035?auto=format&fit=crop&w=800&q=80",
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
  {
    id: 3,
    category: 'ล้างรถ',
    name: "Premium Car Detailing",
    image: "https://images.unsplash.com/photo-1520340356584-f9917d1eea6f?auto=format&fit=crop&w=800&q=80",
    rating: 4.8,
    reviews: 128,
    distance: 2.5,
    isAvailableToday: false,
    location: "รัชดาภิเษก",
    description: "ดูแลรถยนต์ที่คุณรักด้วยนวัตกรรมล้างรถและเคลือบเงาระดับพรีเมียม",
    services: [
      { id: 301, title: "ล้างอัดฉีด + เคลือบแว็กซ์", duration: "60 นาที", originalPrice: 600, price: 450 }
    ]
  },
  {
    id: 4,
    category: 'สักคิ้ว',
    name: "Brows Master Studio",
    image: "https://images.unsplash.com/photo-1512496015851-a90fb38ba796?auto=format&fit=crop&w=800&q=80",
    rating: 5.0,
    reviews: 89,
    distance: 1.5,
    isAvailableToday: true,
    location: "อารีย์",
    description: "ผู้เชี่ยวชาญด้านการออกแบบทรงคิ้วให้เข้ากับรูปหน้า เทคนิคจากเกาหลี",
    services: [
      { id: 401, title: "สักคิ้วลายเส้น 6D", duration: "120 นาที", originalPrice: 5900, price: 4500 }
    ]
  },
  {
    id: 5,
    category: 'สปา/นวด',
    name: "Zen Thai Massage",
    image: "https://images.unsplash.com/photo-1600334129128-685c5582fd35?auto=format&fit=crop&w=800&q=80",
    rating: 4.6,
    reviews: 310,
    distance: 0.5,
    isAvailableToday: true,
    location: "สุขุมวิท 24",
    description: "นวดไทยต้นตำรับ บรรยากาศเงียบสงบ ราคาเป็นกันเอง",
    services: [
      { id: 501, title: "นวดไทย", duration: "60 นาที", originalPrice: 500, price: 350 },
      { id: 502, title: "นวดเท้า", duration: "60 นาที", originalPrice: 450, price: 300 }
    ]
  },
  {
    id: 6,
    category: 'เสริมสวย',
    name: "Nail Haven Studio",
    image: "https://images.unsplash.com/photo-1604654894610-df490651e56c?auto=format&fit=crop&w=800&q=80",
    rating: 4.9,
    reviews: 156,
    distance: 1.9,
    isAvailableToday: true,
    location: "เอกมัย",
    description: "ทำเล็บเจล สปามือเท้า ด้วยผลิตภัณฑ์พรีเมียมจากญี่ปุ่น",
    services: [
      { id: 601, title: "ทาสีเจลมือ", duration: "60 นาที", originalPrice: 550, price: 399 }
    ]
  },
  {
    id: 7,
    category: 'ล้างรถ',
    name: "Shiny Wheels Express",
    image: "https://images.unsplash.com/photo-1552930294-6b595f4c2974?auto=format&fit=crop&w=800&q=80",
    rating: 4.5,
    reviews: 95,
    distance: 3.2,
    isAvailableToday: true,
    location: "พระราม 9",
    description: "บริการล้างรถด่วน คุณภาพมาตรฐาน ในราคาสบายกระเป๋า",
    services: [
      { id: 701, title: "ล้างดูดฝุ่นด่วน", duration: "30 นาที", originalPrice: 300, price: 200 }
    ]
  },
  {
    id: 8,
    category: 'สักคิ้ว',
    name: "Lash & Brow Bar",
    image: "https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?auto=format&fit=crop&w=800&q=80",
    rating: 4.8,
    reviews: 204,
    distance: 0.9,
    isAvailableToday: false,
    location: "ลาดพร้าว",
    description: "ลิฟติ้งขนตาและสักคิ้วออมเบร โดยช่างมากประสบการณ์",
    services: [
      { id: 801, title: "ลิฟติ้งขนตา", duration: "60 นาที", originalPrice: 1200, price: 890 }
    ]
  },
  {
    id: 9,
    category: 'สปา/นวด',
    name: "Oasis Urban Retreat",
    image: "https://images.unsplash.com/photo-1515377905703-c4788e51af15?auto=format&fit=crop&w=800&q=80",
    rating: 4.7,
    reviews: 530,
    distance: 2.1,
    isAvailableToday: true,
    location: "สาทร",
    description: "สปาสุดหรูใจกลางย่านธุรกิจ เพื่อการพักผ่อนอย่างสมบูรณ์แบบ",
    services: [
      { id: 901, title: "นวดน้ำมันคลาสสิก", duration: "60 นาที", originalPrice: 1500, price: 1200 }
    ]
  },
  {
    id: 10,
    category: 'เสริมสวย',
    name: "Color Me Bright",
    image: "https://images.unsplash.com/photo-1521590832167-7bcbfaa6381f?auto=format&fit=crop&w=800&q=80",
    rating: 4.4,
    reviews: 112,
    distance: 4.5,
    isAvailableToday: true,
    location: "ปิ่นเกล้า",
    description: "เชี่ยวชาญด้านการทำสีผมแฟชั่นและบำรุงผมเสีย",
    services: [
      { id: 1001, title: "ฟอกสีผม + ทำสี", duration: "240 นาที", originalPrice: 4500, price: 3800 }
    ]
  },
  {
    id: 11,
    category: "ล้างรถ",
    name: "Eco Wash Mobile",
    image: "https://images.unsplash.com/photo-1607860108855-64acf2078ed9?auto=format&fit=crop&w=800&q=80",
    rating: 4.9,
    reviews: 88,
    distance: 0.3,
    isAvailableToday: true,
    location: "พญาไท",
    description: "ล้างรถระบบไอน้ำ ประหยัดน้ำและเป็นมิตรต่อสิ่งแวดล้อม",
    services: [
      { id: 1101, title: "ล้างไอน้ำภายนอก", duration: "45 นาที", originalPrice: 500, price: 400 }
    ]
  },
  {
    id: 12,
    category: "สักคิ้ว",
    name: "Signature Ink Studio",
    image: "https://images.unsplash.com/photo-1590243677242-16e6f43709df?auto=format&fit=crop&w=800&q=80",
    rating: 4.7,
    reviews: 145,
    distance: 5.2,
    isAvailableToday: true,
    location: "บางนา",
    description: "สักคิ้วและฝังสีปากด้วยเทคนิคธรรมชาติ ไม่โป๊ะ",
    services: [
      { id: 1201, title: "ฝังสีปากชมพู", duration: "150 นาที", originalPrice: 4500, price: 3500 }
    ]
  },
  {
    id: 13,
    category: "สปา/นวด",
    name: "Baan Thai Massage",
    image: "https://images.unsplash.com/photo-1519823551278-64ac92734fb1?auto=format&fit=crop&w=800&q=80",
    rating: 4.5,
    reviews: 275,
    distance: 1.1,
    isAvailableToday: true,
    location: "ดินแดง",
    description: "นวดไทยนวดน้ำมัน บรรยากาศอบอุ่นเหมือนอยู่บ้าน",
    services: [
      { id: 1301, title: "นวดคอบ่าไหล่", duration: "45 นาที", originalPrice: 400, price: 299 }
    ]
  },
  {
    id: 14,
    category: "เสริมสวย",
    name: "Gentle Cut Barbershop",
    image: "https://images.unsplash.com/photo-1585747860715-2ba37e788b70?auto=format&fit=crop&w=800&q=80",
    rating: 4.8,
    reviews: 190,
    distance: 2.8,
    isAvailableToday: true,
    location: "อโศก",
    description: "บาร์เบอร์สไตล์คลาสสิกสำหรับคุณสุภาพบุรุษ",
    services: [
      { id: 1401, title: "ตัดผมชายเซ็ตทรง", duration: "45 นาที", originalPrice: 600, price: 450 }
    ]
  },
  {
    id: 15,
    category: "ล้างรถ",
    name: "Glossy Garage",
    image: "https://images.unsplash.com/photo-1599256621730-535171e28e50?auto=format&fit=crop&w=800&q=80",
    rating: 4.7,
    reviews: 64,
    distance: 6.0,
    isAvailableToday: true,
    location: "วัชรพล",
    description: "ศูนย์เคลือบแก้วและฟิล์มกันรอยระดับไฮเอนด์",
    services: [
      { id: 1501, title: "เคลือบแก้ว 9H", duration: "300 นาที", originalPrice: 15000, price: 12900 }
    ]
  }
];

const App = () => {
  const [viewMode, setViewMode] = useState('explore');
  const [bookingTab, setBookingTab] = useState('upcoming');
  const [isLoading, setIsLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const [activeCategory, setActiveCategory] = useState('ทั้งหมด');
  const [sortOption, setSortOption] = useState('ยอดนิยม');
  const [filterNearMe, setFilterNearMe] = useState(false);
  const [filterToday, setFilterToday] = useState(false);
  const [favorites, setFavorites] = useState({});
  const [selectedShop, setSelectedShop] = useState(null);
  const [selectedServiceItem, setSelectedServiceItem] = useState(null);
  const [selectedDate, setSelectedDate] = useState(null);
  const [selectedTime, setSelectedTime] = useState('14:00');
  const [bookingStep, setBookingStep] = useState(0);
  const [notification, setNotification] = useState(null);
  const [confirmedBookings, setConfirmedBookings] = useState([]);

  useEffect(() => {
    const timer = setTimeout(() => setIsLoading(false), 1000);
    return () => clearTimeout(timer);
  }, []);

  const availableDates = useMemo(() => {
    const dates = [];
    const today = new Date();
    const months = ['ม.ค.', 'ก.พ.', 'มี.ค.', 'เม.ย.', 'พ.ค.', 'มิ.ย.', 'ก.ค.', 'ส.ค.', 'ก.ย.', 'ต.ค.', 'พ.ย.', 'ธ.ค.'];
    const days = ['อา.', 'จ.', 'อ.', 'พ.', 'พฤ.', 'ศ.', 'ส.'];

    for (let i = 0; i < 14; i++) {
      const date = new Date();
      date.setDate(today.getDate() + i);
      dates.push({
        fullDate: date,
        dayName: days[date.getDay()],
        dayNumber: date.getDate(),
        monthName: months[date.getMonth()],
        formatted: `${date.getDate()} ${months[date.getMonth()]} ${date.getFullYear() + 543}`
      });
    }
    return dates;
  }, []);

  const categories = [
    { id: 'all', name: 'ทั้งหมด', icon: <Sparkles size={18} /> },
    { id: 'spa', name: 'สปา/นวด', icon: <Bath size={18} /> },
    { id: 'beauty', name: 'เสริมสวย', icon: <Scissors size={18} /> },
    { id: 'car', name: 'ล้างรถ', icon: <Car size={18} /> },
    { id: 'tattoo', name: 'สักคิ้ว', icon: <Sparkles size={18} /> },
  ];

  const filteredServices = useMemo(() => {
    let result = serviceData.filter(service => {
      const matchCategory = activeCategory === 'ทั้งหมด' || service.category === activeCategory;
      const matchSearch = service.name.toLowerCase().includes(searchQuery.toLowerCase());
      const matchToday = filterToday ? service.isAvailableToday : true;
      const matchNear = filterNearMe ? service.distance < 2.0 : true;
      return matchCategory && matchSearch && matchToday && matchNear;
    });

    if (sortOption === 'ราคาถูกที่สุด') {
      result.sort((a, b) => (a.services[0]?.price || 0) - (b.services[0]?.price || 0));
    } else if (sortOption === 'คะแนนสูงสุด') {
      result.sort((a, b) => b.rating - a.rating);
    }

    return result;
  }, [activeCategory, searchQuery, filterToday, filterNearMe, sortOption]);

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

  const handleOpenShop = (shop) => {
    setSelectedShop(shop);
    setViewMode('shop-detail');
    window.scrollTo(0, 0);
  };

  const handleGoBack = () => {
    setSelectedShop(null);
    setViewMode('explore');
  };

  const startBooking = (shop, serviceItem) => {
    setSelectedServiceItem({
      shopName: shop.name,
      shopId: shop.id,
      ...serviceItem
    });
    setSelectedDate(availableDates[0]);
    setSelectedTime('14:00');
    setBookingStep(1);
  };

  const confirmBooking = () => {
    setBookingStep(2);
    const newBooking = {
      bookingId: Math.random().toString(36).substr(2, 9).toUpperCase(),
      date: selectedDate.formatted,
      time: selectedTime,
      status: 'upcoming',
      shopName: selectedServiceItem.shopName,
      serviceTitle: selectedServiceItem.title,
      price: selectedServiceItem.price,
      image: serviceData.find(s => s.name === selectedServiceItem.shopName)?.image,
      location: serviceData.find(s => s.name === selectedServiceItem.shopName)?.location
    };

    setTimeout(() => {
      setConfirmedBookings([newBooking, ...confirmedBookings]);
      setBookingStep(0);
      setSelectedServiceItem(null);
      setNotification("จองบริการสำเร็จแล้ว!");
      setTimeout(() => setNotification(null), 3000);
      setViewMode('bookings');
    }, 2000);
  };

  return (
    <div className="bg-slate-50 min-h-screen pb-20 font-sans text-slate-900 select-none overflow-x-hidden">

      {/* --- Notification Toast --- */}
      {notification && (
        <div className="fixed top-24 left-1/2 -translate-x-1/2 z-[100] bg-slate-900 text-white px-6 py-3 rounded-2xl text-sm shadow-2xl flex items-center gap-2 animate-in fade-in slide-in-from-top-4 duration-300">
          <CheckCircle2 size={18} className="text-green-400" />
          {notification}
        </div>
      )}

      {/* --- PAGE VIEW: EXPLORE --- */}
      {viewMode === 'explore' && (
        <>
          <header className="sticky top-0 z-40 bg-white shadow-sm pt-4 pb-2 transition-all">
            <div className="px-4 flex flex-col gap-3 max-w-5xl mx-auto">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-1">
                  <div className="bg-blue-50 p-1.5 rounded-lg">
                    <MapPin size={16} className="text-blue-600" />
                  </div>
                  <span className="text-sm font-black text-slate-800">กรุงเทพมหานคร</span>
                </div>
                <div className="w-10 h-10 rounded-full bg-slate-100 border-2 border-white shadow-sm overflow-hidden">
                  <img src="https://api.dicebear.com/7.x/avataaars/svg?seed=Lucky" alt="avatar" />
                </div>
              </div>

              <div className="relative group">
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="ค้นหาบริการที่คุณต้องการ..."
                  className="w-full bg-slate-100 border-2 border-transparent focus:border-blue-100 focus:bg-white rounded-2xl py-3.5 pl-12 pr-4 text-sm transition-all outline-none shadow-inner"
                />
              </div>
            </div>

            <div className="flex gap-3 overflow-x-auto px-4 mt-4 no-scrollbar max-w-5xl mx-auto">
              {categories.map((cat) => (
                <button
                  key={cat.id}
                  onClick={() => setActiveCategory(cat.name)}
                  className={`flex items-center gap-2 px-5 py-3 rounded-2xl text-xs font-bold transition-all whitespace-nowrap shadow-sm border-2 ${activeCategory === cat.name ? 'bg-blue-600 text-white border-blue-600' : 'bg-white text-slate-500 border-slate-50'
                    }`}
                >
                  {cat.icon}
                  {cat.name}
                </button>
              ))}
            </div>

            <div className="flex gap-2 overflow-x-auto px-4 mt-3 no-scrollbar py-1 max-w-5xl mx-auto">
              <button className="flex items-center gap-1.5 px-3 py-1.5 bg-slate-100 rounded-full text-[10px] font-black text-slate-600 border border-slate-200 shrink-0">
                <SlidersHorizontal size={12} /> กรอง
              </button>
              {['ยอดนิยม', 'ราคาถูกที่สุด', 'คะแนนสูงสุด'].map((opt) => (
                <button
                  key={opt}
                  onClick={() => setSortOption(opt)}
                  className={`px-4 py-1.5 rounded-full text-[10px] font-black whitespace-nowrap transition-all border ${sortOption === opt
                    ? 'bg-blue-50 border-blue-200 text-blue-700'
                    : 'bg-white border-slate-100 text-slate-400'
                    }`}
                >
                  {opt}
                </button>
              ))}
            </div>
          </header>

          <main className="p-4 pt-2 space-y-6 max-w-5xl mx-auto">
            {/* Today/Near Me Row */}
            <div className="flex gap-3">
              <button
                onClick={() => setFilterNearMe(!filterNearMe)}
                className={`flex-1 py-4 rounded-2xl flex items-center justify-center gap-2 shadow-sm transition-all border-2 ${filterNearMe ? 'bg-blue-50 border-blue-200 text-blue-700' : 'bg-white border-slate-100 text-slate-600'
                  }`}
              >
                <Navigation size={16} />
                <span className="text-sm font-black">ใกล้ฉัน</span>
              </button>
              <button
                onClick={() => setFilterToday(!filterToday)}
                className={`flex-1 py-4 rounded-2xl flex items-center justify-center gap-2 shadow-sm transition-all border-2 ${filterToday ? 'bg-orange-50 border-orange-200 text-orange-700' : 'bg-white border-slate-100 text-slate-600'
                  }`}
              >
                <Clock size={16} />
                <span className="text-sm font-black">ว่างวันนี้</span>
              </button>
            </div>

            <div className="space-y-6">
              {isLoading ? (
                [1, 2, 3].map(n => <div key={n} className="h-64 bg-slate-200 rounded-[2.5rem] animate-pulse" />)
              ) : filteredServices.length > 0 ? (
                filteredServices.map(service => (
                  <ShopCard
                    key={service.id}
                    shop={service}
                    isFav={favorites[service.id]}
                    onFav={() => toggleFavorite(service.id)}
                    onView={() => handleOpenShop(service)}
                  />
                ))
              ) : (
                <EmptyState icon={<Search size={40} />} title="ไม่พบร้านที่คุณต้องการ" desc="ลองปรับตัวกรองใหม่ดูนะคะ" />
              )}
            </div>
          </main>
        </>
      )}

      {/* --- PAGE VIEW: SHOP DETAIL --- */}
      {viewMode === 'shop-detail' && selectedShop && (
        <div className="animate-in slide-in-from-right duration-300 pb-10 max-w-5xl mx-auto">
          <div className="relative h-[40vh] md:h-96 w-full">
            <img src={selectedShop.image} className="w-full h-full object-cover" alt="" />
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-black/30" />

            <div className="absolute top-6 left-4 right-4 flex justify-between">
              <button onClick={handleGoBack} className="p-2.5 bg-white/20 backdrop-blur-md rounded-2xl text-white border border-white/20">
                <ArrowLeft size={24} />
              </button>
              <div className="flex gap-2">
                <button onClick={() => toggleFavorite(selectedShop.id)} className="p-2.5 bg-white/20 backdrop-blur-md rounded-2xl text-white border border-white/20">
                  <Heart size={24} className={favorites[selectedShop.id] ? "fill-red-500 text-red-500" : ""} />
                </button>
                <button className="p-2.5 bg-white/20 backdrop-blur-md rounded-2xl text-white border border-white/20">
                  <Share2 size={24} />
                </button>
              </div>
            </div>

            <div className="absolute bottom-10 left-6 right-6 text-white">
              <div className="flex items-center gap-2 mb-2">
                <span className="bg-blue-600 text-[10px] font-black px-3 py-1 rounded-full uppercase tracking-widest">{selectedShop.category}</span>
                <div className="flex items-center bg-yellow-400 text-black px-2 py-0.5 rounded-lg text-[10px] font-black">
                  <Star size={12} className="fill-black" /> {selectedShop.rating}
                </div>
              </div>
              <h2 className="text-3xl md:text-5xl font-black leading-tight drop-shadow-lg">{selectedShop.name}</h2>
              <p className="text-sm opacity-90 font-medium flex items-center mt-1">
                <MapPin size={14} className="mr-1" /> {selectedShop.location} • {selectedShop.distance} กม.
              </p>
            </div>

            <div className="absolute -bottom-1 w-full h-8 bg-slate-50 rounded-t-[3rem]" />
          </div>

          <main className="px-6 space-y-8 md:mt-6">
            <section>
              <h4 className="font-black text-slate-800 text-lg mb-2">เกี่ยวกับร้าน</h4>
              <p className="text-slate-500 text-sm leading-relaxed">{selectedShop.description}</p>
            </section>

            <section className="space-y-4">
              <div className="flex items-center justify-between">
                <h4 className="font-black text-slate-800 text-lg flex items-center gap-2">
                  <Tag size={18} className="text-blue-600" /> บริการที่เปิดจอง
                </h4>
                <span className="text-xs text-slate-400 font-bold">{selectedShop.services?.length || 0} รายการ</span>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {selectedShop.services?.map((svc) => (
                  <div
                    key={svc.id}
                    onClick={() => startBooking(selectedShop, svc)}
                    className="p-5 bg-white rounded-[2.5rem] border border-slate-100 shadow-sm flex justify-between items-center active:scale-[0.98] transition-all group"
                  >
                    <div className="flex-1 pr-4">
                      <h5 className="font-black text-slate-800 text-base group-hover:text-blue-600 transition-colors">{svc.title}</h5>
                      <p className="text-[10px] text-slate-400 font-bold mt-1 flex items-center gap-1">
                        <Clock size={12} /> {svc.duration} • จองล่วงหน้าขั้นต่ำ 2 ชม.
                      </p>
                      <div className="mt-2 flex items-baseline gap-2">
                        <span className="text-slate-300 text-xs line-through font-bold">฿{svc.originalPrice.toLocaleString()}</span>
                        <span className="text-blue-600 text-2xl font-black">฿{svc.price.toLocaleString()}</span>
                      </div>
                    </div>
                    <div className="bg-blue-50 text-blue-600 p-3 rounded-2xl group-hover:bg-blue-600 group-hover:text-white transition-all">
                      <ChevronRight size={20} />
                    </div>
                  </div>
                ))}
              </div>
            </section>
          </main>
        </div>
      )}

      {/* --- PAGE VIEW: SAVED --- */}
      {viewMode === 'favorites' && (
        <div className="animate-in fade-in duration-300 max-w-5xl mx-auto">
          <header className="bg-white px-6 pt-12 pb-6 shadow-sm flex justify-between items-end">
            <div>
              <h1 className="text-3xl font-black text-slate-800 tracking-tight">ที่บันทึกไว้</h1>
              <p className="text-slate-400 text-sm mt-1 font-bold">{favoriteServices.length} สถานที่ที่คุณชอบ</p>
            </div>
            <div className="bg-blue-100 text-blue-700 p-2.5 rounded-2xl">
              <Heart size={20} fill="currentColor" />
            </div>
          </header>
          <main className="p-4 space-y-4">
            {favoriteServices.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {favoriteServices.map(service => (
                  <div key={service.id} className="bg-white rounded-[2.5rem] overflow-hidden shadow-md border border-slate-50 relative group">
                    <div className="flex p-4 gap-4">
                      <div className="w-24 h-24 rounded-3xl overflow-hidden flex-shrink-0 relative">
                        <img src={service.image} className="w-full h-full object-cover" alt="" />
                      </div>
                      <div className="flex-1 min-w-0 flex flex-col justify-between py-1">
                        <div>
                          <div className="flex justify-between items-start">
                            <span className="text-blue-600 text-[9px] font-black uppercase tracking-widest">{service.category}</span>
                            <button onClick={() => toggleFavorite(service.id)} className="text-red-500">
                              <Heart size={16} fill="currentColor" />
                            </button>
                          </div>
                          <h3 className="font-black text-lg text-slate-800 truncate leading-tight mt-0.5">{service.name}</h3>
                          <p className="text-[10px] text-slate-400 font-bold truncate mt-1">{service.location}</p>
                        </div>
                        <div className="flex items-center justify-between mt-2">
                          <p className="text-blue-600 text-sm font-black italic">เริ่มต้น ฿{service.services?.[0]?.price || 'N/A'}</p>
                          <button onClick={() => handleOpenShop(service)} className="text-[10px] font-black bg-slate-900 text-white px-4 py-1.5 rounded-full">ดูข้อมูล</button>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <EmptyState icon={<Heart size={48} strokeWidth={1.5} />} title="ยังไม่มีรายการที่บันทึกไว้" desc="กดหัวใจที่ร้านที่คุณชอบเพื่อรวบรวมไว้ที่นี่" action={() => setViewMode('explore')} actionText="เริ่มสำรวจบริการ" />
            )}
          </main>
        </div>
      )}

      {/* --- PAGE VIEW: BOOKINGS --- */}
      {viewMode === 'bookings' && (
        <div className="animate-in fade-in duration-300 max-w-5xl mx-auto">
          <header className="bg-white px-6 pt-12 pb-2 shadow-sm">
            <h1 className="text-3xl font-black text-slate-800 tracking-tight">การจอง</h1>
            <div className="flex gap-6 mt-6">
              <button onClick={() => setBookingTab('upcoming')} className={`pb-4 text-sm font-black transition-all relative ${bookingTab === 'upcoming' ? 'text-blue-600' : 'text-slate-400'}`}>กำลังจะมาถึง {bookingTab === 'upcoming' && <div className="absolute bottom-0 left-0 right-0 h-1 bg-blue-600 rounded-full" />}</button>
              <button onClick={() => setBookingTab('history')} className={`pb-4 text-sm font-black transition-all relative ${bookingTab === 'history' ? 'text-blue-600' : 'text-slate-400'}`}>ประวัติที่ผ่านมา {bookingTab === 'history' && <div className="absolute bottom-0 left-0 right-0 h-1 bg-blue-600 rounded-full" />}</button>
            </div>
          </header>
          <main className="p-4 space-y-6">
            {bookingTab === 'upcoming' ? (
              confirmedBookings.length > 0 ? (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {confirmedBookings.map((booking, idx) => (
                    <div key={idx} className="bg-white rounded-[2.5rem] shadow-sm border border-slate-100 overflow-hidden">
                      <div className="bg-blue-600 px-6 py-3 flex justify-between items-center text-white"><div className="flex items-center gap-2"><CheckCircle2 size={14} /><span className="text-[10px] font-black uppercase tracking-widest">นัดหมายยืนยันแล้ว</span></div><span className="text-[10px] font-bold opacity-80">ID: {booking.bookingId}</span></div>
                      <div className="p-6">
                        <div className="flex gap-4"><div className="w-16 h-16 rounded-2xl overflow-hidden flex-shrink-0"><img src={booking.image} className="w-full h-full object-cover" alt="" /></div><div><h3 className="font-black text-lg text-slate-800 leading-tight">{booking.shopName}</h3><p className="text-blue-600 text-xs font-bold mt-0.5">{booking.serviceTitle}</p></div></div>
                        <div className="flex items-center gap-2 my-5"><div className="flex-1 h-[1px] bg-slate-100 border-dashed border-t border-slate-300" /><Scissors size={14} className="text-slate-300" /><div className="flex-1 h-[1px] bg-slate-100 border-dashed border-t border-slate-300" /></div>
                        <div className="grid grid-cols-2 gap-4"><div className="space-y-1"><p className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">วันที่</p><p className="text-sm font-black text-slate-700 flex items-center gap-1.5"><Calendar size={14} className="text-blue-600" /> {booking.date}</p></div><div className="space-y-1"><p className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">เวลา</p><p className="text-sm font-black text-slate-700 flex items-center gap-1.5"><Clock size={14} className="text-blue-600" /> {booking.time} น.</p></div></div>
                        <div className="mt-6 flex gap-3"><button className="flex-1 bg-slate-50 text-slate-700 py-3 rounded-2xl text-[11px] font-black flex items-center justify-center gap-2 border border-slate-100"> ดูเส้นทาง </button><button className="flex-1 bg-blue-50 text-blue-700 py-3 rounded-2xl text-[11px] font-black flex items-center justify-center gap-2 border border-blue-100"> ติดต่อร้าน </button></div>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <EmptyState icon={<Calendar size={48} />} title="ยังไม่มีการจอง" desc="ค้นหาบริการที่คุณสนใจและเริ่มจอง" action={() => setViewMode('explore')} actionText="สำรวจตอนนี้" />
              )
            ) : (<div className="py-10 text-center text-slate-400 italic">ไม่มีประวัติการจอง</div>)}
          </main>
        </div>
      )}

      {/* --- PAGE VIEW: ACCOUNT --- */}
      {viewMode === 'account' && (
        <div className="animate-in fade-in duration-300 max-w-5xl mx-auto">
          <header className="bg-white px-6 pt-12 pb-8 shadow-sm">
            <div className="flex items-center gap-4">
              <div className="w-20 h-20 rounded-full bg-blue-100 border-4 border-white shadow-lg overflow-hidden"><img src="https://api.dicebear.com/7.x/avataaars/svg?seed=Lucky" alt="avatar" /></div>
              <div><h1 className="text-2xl font-black text-slate-800 tracking-tight">คุณธนกฤต</h1><p className="text-slate-400 text-xs font-bold uppercase tracking-wider">สมาชิกระดับ Gold • 2,450 แต้ม</p></div>
            </div>
          </header>
          <main className="p-4 space-y-4">
            <div className="bg-white rounded-[2.5rem] p-6 shadow-sm border border-slate-50 space-y-6">
              {[
                { label: 'ข้อมูลส่วนตัว', icon: <User size={18} /> },
                { label: 'ที่อยู่ที่บันทึกไว้', icon: <MapPin size={18} /> },
                { label: 'วิธีการชำระเงิน', icon: <Navigation size={18} /> },
                { label: 'ศูนย์ช่วยเหลือ', icon: <Info size={18} /> },
              ].map(item => (
                <div key={item.label} className="flex justify-between items-center group cursor-pointer"><div className="flex items-center gap-4"><div className="p-2.5 bg-slate-50 text-slate-400 rounded-xl group-hover:bg-blue-50 group-hover:text-blue-600 transition-colors">{item.icon}</div><span className="text-sm font-black text-slate-700">{item.label}</span></div><ChevronRight size={18} className="text-slate-300" /></div>
              ))}
            </div>
            <button className="w-full bg-red-50 text-red-500 font-black py-5 rounded-[2rem] text-sm mt-4 active:scale-95 transition-transform"> ออกจากระบบ </button>
          </main>
        </div>
      )}

      {/* --- BOOKING MODAL --- */}
      {bookingStep > 0 && (
        <div className="fixed inset-0 z-[110] flex items-end justify-center">
          <div className="absolute inset-0 bg-slate-900/60 backdrop-blur-sm" onClick={() => setBookingStep(0)} />
          <div className="bg-white w-full max-w-lg rounded-t-[3rem] p-8 shadow-2xl relative animate-in slide-in-from-bottom duration-500 overflow-hidden">
            {bookingStep === 1 ? (
              <>
                <div className="w-12 h-1.5 bg-slate-200 rounded-full mx-auto mb-6" />
                <h3 className="text-2xl font-black text-slate-800 mb-1 leading-tight">{selectedServiceItem?.shopName}</h3>
                <p className="text-blue-600 text-xs font-black uppercase tracking-widest mb-6">{selectedServiceItem?.title}</p>
                <div className="space-y-6 mb-8">
                  <div className="space-y-3">
                    <div className="flex justify-between items-center px-1"><p className="text-xs font-black text-slate-800 flex items-center gap-2"><Calendar size={14} className="text-blue-600" /> เลือกวันที่รับบริการ</p><span className="text-[10px] font-bold text-slate-400">{selectedDate?.monthName} 2569</span></div>
                    <div className="flex gap-3 overflow-x-auto no-scrollbar pb-2 -mx-2 px-2">
                      {availableDates.map((date, idx) => (
                        <button key={idx} onClick={() => setSelectedDate(date)} className={`flex-shrink-0 w-16 h-20 rounded-2xl flex flex-col items-center justify-center gap-1 transition-all border-2 ${selectedDate?.formatted === date.formatted ? 'bg-blue-600 border-blue-600 text-white shadow-lg scale-105' : 'bg-white border-slate-50 text-slate-500'}`}><span className="text-[10px] font-black uppercase opacity-60">{date.dayName}</span><span className="text-xl font-black">{date.dayNumber}</span></button>
                      ))}
                    </div>
                  </div>
                  <div className="space-y-3"><p className="text-xs font-black text-slate-800 flex items-center gap-2 px-1"><Clock size={14} className="text-blue-600" /> เลือกช่วงเวลา</p><div className="grid grid-cols-3 gap-2">{['10:00', '11:30', '14:00', '15:30', '17:00', '18:30'].map(t => (<button key={t} onClick={() => setSelectedTime(t)} className={`py-3.5 rounded-2xl text-sm font-bold border-2 transition-all ${selectedTime === t ? 'bg-slate-900 border-slate-900 text-white shadow-lg' : 'bg-white border-slate-50 text-slate-500 hover:border-blue-100'}`}>{t}</button>))}</div></div>
                </div>
                <div className="flex items-center justify-between mb-8 px-2 border-t border-slate-100 pt-6"><div><p className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">ยอดรวมสุทธิ</p><p className="text-2xl font-black text-slate-800">฿{selectedServiceItem?.price.toLocaleString()}</p></div><div className="text-right"><p className="text-[10px] text-blue-600 font-black mb-1">{selectedDate?.formatted}</p><p className="text-[10px] text-slate-400 font-bold">เวลา {selectedTime} น.</p></div></div>
                <button onClick={confirmBooking} className="w-full bg-blue-600 text-white font-black py-5 rounded-[2rem] text-lg active:scale-95 transition-all shadow-xl shadow-blue-100 flex items-center justify-center gap-2"> ยืนยันการจอง <ChevronRight size={20} /> </button>
              </>
            ) : (
              <div className="py-12 text-center space-y-6 animate-in zoom-in"><div className="w-24 h-24 bg-green-100 rounded-full flex items-center justify-center mx-auto text-green-600 shadow-inner"><CheckCircle2 size={48} strokeWidth={3} /></div><div className="space-y-2"><h3 className="text-3xl font-black text-slate-800 leading-none">จองสำเร็จ!</h3><p className="text-slate-400 text-sm font-medium">พบกันวันที่ {selectedDate?.formatted} เวลา {selectedTime} น.</p></div><div className="animate-pulse bg-slate-100 h-2 rounded-full overflow-hidden mx-10"><div className="bg-green-500 h-full w-full origin-left animate-progress" /></div></div>
            )}
          </div>
        </div>
      )}

      {/* --- FOOTER --- */}
      <nav className="fixed bottom-0 inset-x-0 bg-white/95 backdrop-blur-xl border-t border-slate-100 px-6 py-2 flex justify-between items-center z-50 rounded-t-[2rem] shadow-[0_-10px_40px_rgba(0,0,0,0.05)]">
        <div className="flex w-full max-w-5xl mx-auto justify-between">
          <NavIcon icon={<Home size={22} />} label="หน้าแรก" active={viewMode === 'explore' || viewMode === 'shop-detail'} onClick={() => { setSelectedShop(null); setViewMode('explore'); }} />
          <NavIcon icon={<Heart size={22} />} label="ที่บันทึกไว้" active={viewMode === 'favorites'} onClick={() => { setSelectedShop(null); setViewMode('favorites'); }} />
          <NavIcon icon={<Calendar size={22} />} label="การจอง" active={viewMode === 'bookings'} onClick={() => { setSelectedShop(null); setViewMode('bookings'); }} />
          <NavIcon icon={<User size={22} />} label="บัญชี" active={viewMode === 'account'} onClick={() => { setSelectedShop(null); setViewMode('account'); }} />
        </div>
      </nav>
    </div>
  );
};

// --- Helper Components ---
const ShopCard = ({ shop, isFav, onFav, onView }) => (
  <div className="bg-white rounded-[3rem] overflow-hidden shadow-sm border border-slate-50 flex flex-col md:flex-row transition-all active:scale-[0.98] md:hover:shadow-xl md:hover:border-blue-100 group">
    <div className="relative h-60 md:h-auto md:w-80 shrink-0 overflow-hidden" onClick={onView}>
      <img src={shop.image} alt={shop.name} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
      <div className="absolute top-5 left-5 flex flex-col gap-2">
        {shop.isAvailableToday && <span className="bg-orange-500 text-white text-[10px] font-black px-4 py-2 rounded-full shadow-lg flex items-center gap-1.5 animate-pulse"><Clock size={12} strokeWidth={3} /> ว่างวันนี้</span>}
        <span className="bg-white/95 text-slate-800 text-[10px] font-black px-4 py-2 rounded-full shadow-sm flex items-center gap-1.5"><Navigation size={12} className="text-blue-600" /> {shop.distance} กม.</span>
      </div>
      <button onClick={(e) => { e.stopPropagation(); onFav(); }} className={`absolute top-5 right-5 p-3 rounded-[1.2rem] shadow-xl transition-all ${isFav ? 'bg-red-500 text-white animate-bounce-subtle' : 'bg-white/95 text-slate-400'}`}><Heart size={20} className={isFav ? "fill-white" : ""} /></button>
    </div>

    <div className="p-6 md:p-8 flex-1 flex flex-col justify-between">
      <div>
        <div className="flex justify-between items-start mb-2">
          <div className="flex-1 mr-4">
            <span className="text-blue-600 text-[9px] md:text-[11px] font-black uppercase tracking-widest">{shop.category}</span>
            <h3 className="font-black text-2xl md:text-3xl text-slate-800 leading-none mt-1">{shop.name}</h3>
          </div>
          <div className="flex items-center bg-yellow-400 text-white px-2.5 py-1.5 rounded-xl shadow-lg shadow-yellow-100">
            <Star size={14} className="fill-white mr-1" />
            <span className="text-xs font-black">{shop.rating}</span>
          </div>
        </div>
        <p className="text-xs md:text-sm text-slate-400 font-bold mb-4 flex items-center gap-1">
          <MapPin size={14} className="text-blue-600" /> {shop.location}
        </p>
        <p className="hidden md:block text-slate-500 text-sm mb-6 line-clamp-2">{shop.description}</p>
      </div>

      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-t border-slate-50 pt-6">
        <div className="flex flex-col">
          <span className="text-[10px] text-slate-400 font-black uppercase tracking-widest">ราคาเริ่มต้น</span>
          <p className="text-2xl md:text-3xl font-black text-blue-600">฿{shop.services?.[0]?.price.toLocaleString()}</p>
        </div>
        <button onClick={onView} className="w-full md:w-auto md:px-12 bg-slate-900 text-white py-4 rounded-[1.5rem] font-black text-sm active:scale-95 transition-all shadow-xl shadow-slate-200">
          ดูบริการทั้งหมด
        </button>
      </div>
    </div>
  </div>
);

const EmptyState = ({ icon, title, desc, action, actionText }) => (
  <div className="py-20 text-center space-y-5 bg-white rounded-[3rem] border-2 border-dashed border-slate-100 mt-6 px-8 shadow-inner"><div className="bg-slate-50 w-24 h-24 rounded-full flex items-center justify-center mx-auto text-slate-300">{icon}</div><div className="space-y-2"><p className="font-black text-xl text-slate-800 tracking-tight">{title}</p><p className="text-sm text-slate-400 font-medium px-4 leading-relaxed">{desc}</p></div>{action && <button onClick={action} className="bg-blue-600 text-white font-black px-8 py-3.5 rounded-2xl text-xs shadow-lg shadow-blue-100 active:scale-95 transition-transform">{actionText}</button>}</div>
);

const NavIcon = ({ icon, label, active = false, onClick }) => (
  <button onClick={onClick} className={`flex-1 flex flex-col items-center transition-all ${active ? 'text-blue-600 scale-105' : 'text-slate-400 opacity-60'}`}><div className={`${active ? 'animate-bounce-subtle' : ''}`}>{icon}</div><span className={`text-[10px] mt-1.5 font-black uppercase tracking-tighter`}>{label}</span>{active && <div className="w-1 h-1 bg-blue-600 rounded-full mt-0.5 animate-fade-in" />}</button>
);

export default App;