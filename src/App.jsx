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
  ArrowDownWideNarrow,
  GraduationCap,
  Waves,
  Dumbbell,
  Shirt,
  PawPrint,
  Utensils,
  Activity,
  Stethoscope
} from 'lucide-react';

// Updated Service Data with English Categories to match the new filter list
const serviceData = [
  {
    id: 1,
    category: 'Spa',
    name: "Nature Spa & Wellness",
    image: "https://images.unsplash.com/photo-1544161515-4ab6ce6db874?auto=format&fit=crop&w=800&q=80",
    rating: 4.9,
    reviews: 420,
    distance: 0.8,
    isAvailableToday: true,
    location: "Thong Lo 13",
    description: "Relax your body and mind with premium massage services in the heart of Thong Lo.",
    services: [
      { id: 101, title: "Thai Massage", duration: "60 mins", originalPrice: 1200, price: 850 },
      { id: 102, title: "Aroma Oil Massage", duration: "90 mins", originalPrice: 1800, price: 1450 }
    ]
  },
  {
    id: 2,
    category: 'Beauty Salon',
    name: "The Glamour Salon",
    image: "https://images.unsplash.com/photo-1560066984-138dadb4c035?auto=format&fit=crop&w=800&q=80",
    rating: 4.7,
    reviews: 215,
    distance: 1.2,
    isAvailableToday: true,
    location: "Siam Square",
    description: "Professional stylists ready to transform your look with high-quality imported products.",
    services: [
      { id: 201, title: "Haircut + Blow Dry", duration: "45 mins", originalPrice: 800, price: 550 },
      { id: 202, title: "Organic Hair Color", duration: "180 mins", originalPrice: 3500, price: 2800 }
    ]
  },
  {
    id: 3,
    category: 'Car Care',
    name: "Premium Car Detailing",
    image: "https://images.unsplash.com/photo-1520340356584-f9917d1eea6f?auto=format&fit=crop&w=800&q=80",
    rating: 4.8,
    reviews: 128,
    distance: 2.5,
    isAvailableToday: false,
    location: "Ratchada",
    description: "Care for your beloved car with premium car wash and coating innovations.",
    services: [
      { id: 301, title: "Wash + Wax", duration: "60 mins", originalPrice: 600, price: 450 }
    ]
  },
  {
    id: 4,
    category: 'Eyebrow Tattoo Studio',
    name: "Brows Master Studio",
    image: "https://images.unsplash.com/photo-1512496015851-a90fb38ba796?auto=format&fit=crop&w=800&q=80",
    rating: 5.0,
    reviews: 89,
    distance: 1.5,
    isAvailableToday: true,
    location: "Ari",
    description: "Experts in eyebrow design to suit your face shape using Korean techniques.",
    services: [
      { id: 401, title: "6D Eyebrow Tattoo", duration: "120 mins", originalPrice: 5900, price: 4500 }
    ]
  },
  {
    id: 5,
    category: 'Massage Shop',
    name: "Zen Thai Massage",
    image: "https://images.unsplash.com/photo-1600334129128-685c5582fd35?auto=format&fit=crop&w=800&q=80",
    rating: 4.6,
    reviews: 310,
    distance: 0.5,
    isAvailableToday: true,
    location: "Sukhumvit 24",
    description: "Authentic Thai massage in a peaceful atmosphere at friendly prices.",
    services: [
      { id: 501, title: "Thai Massage", duration: "60 mins", originalPrice: 500, price: 350 },
      { id: 502, title: "Foot Massage", duration: "60 mins", originalPrice: 450, price: 300 }
    ]
  },
  {
    id: 6,
    category: 'Nail Salon',
    name: "Nail Haven Studio",
    image: "https://images.unsplash.com/photo-1604654894610-df490651e56c?auto=format&fit=crop&w=800&q=80",
    rating: 4.9,
    reviews: 156,
    distance: 1.9,
    isAvailableToday: true,
    location: "Ekkamai",
    description: "Gel nails and hand/foot spa with premium Japanese products.",
    services: [
      { id: 601, title: "Gel Manicure", duration: "60 mins", originalPrice: 550, price: 399 }
    ]
  },
  {
    id: 7,
    category: 'Car Care',
    name: "Shiny Wheels Express",
    image: "https://images.unsplash.com/photo-1552930294-6b595f4c2974?auto=format&fit=crop&w=800&q=80",
    rating: 4.5,
    reviews: 95,
    distance: 3.2,
    isAvailableToday: true,
    location: "Rama 9",
    description: "Express car wash service with standard quality at affordable prices.",
    services: [
      { id: 701, title: "Express Wash & Vacuum", duration: "30 mins", originalPrice: 300, price: 200 }
    ]
  },
  {
    id: 8,
    category: 'Nail & Eyelash Extension Salon',
    name: "Lash & Brow Bar",
    image: "https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?auto=format&fit=crop&w=800&q=80",
    rating: 4.8,
    reviews: 204,
    distance: 0.9,
    isAvailableToday: false,
    location: "Lat Phrao",
    description: "Eyelash lifting and ombre eyebrow tattoo by experienced technicians.",
    services: [
      { id: 801, title: "Lash Lifting", duration: "60 mins", originalPrice: 1200, price: 890 }
    ]
  },
  {
    id: 9,
    category: 'Spa',
    name: "Oasis Urban Retreat",
    image: "https://images.unsplash.com/photo-1515377905703-c4788e51af15?auto=format&fit=crop&w=800&q=80",
    rating: 4.7,
    reviews: 530,
    distance: 2.1,
    isAvailableToday: true,
    location: "Sathorn",
    description: "Luxury spa in the heart of the business district for perfect relaxation.",
    services: [
      { id: 901, title: "Classic Oil Massage", duration: "60 mins", originalPrice: 1500, price: 1200 }
    ]
  },
  {
    id: 10,
    category: 'Hair Salon',
    name: "Color Me Bright",
    image: "https://images.unsplash.com/photo-1521590832167-7bcbfaa6381f?auto=format&fit=crop&w=800&q=80",
    rating: 4.4,
    reviews: 112,
    distance: 4.5,
    isAvailableToday: true,
    location: "Pinklao",
    description: "Experts in fashion hair coloring and damaged hair treatment.",
    services: [
      { id: 1001, title: "Bleach + Color", duration: "240 mins", originalPrice: 4500, price: 3800 }
    ]
  },
  {
    id: 11,
    category: 'Car Care',
    name: "Eco Wash Mobile",
    image: "https://images.unsplash.com/photo-1607860108855-64acf2078ed9?auto=format&fit=crop&w=800&q=80",
    rating: 4.9,
    reviews: 88,
    distance: 0.3,
    isAvailableToday: true,
    location: "Phaya Thai",
    description: "Steam car wash, saving water and eco-friendly.",
    services: [
      { id: 1101, title: "Exterior Steam Wash", duration: "45 mins", originalPrice: 500, price: 400 }
    ]
  },
  {
    id: 12,
    category: 'Eyebrow Tattoo Studio',
    name: "Signature Ink Studio",
    image: "https://images.unsplash.com/photo-1590243677242-16e6f43709df?auto=format&fit=crop&w=800&q=80",
    rating: 4.7,
    reviews: 145,
    distance: 5.2,
    isAvailableToday: true,
    location: "Bang Na",
    description: "Natural eyebrow tattoo and lip coloring.",
    services: [
      { id: 1201, title: "Pink Lip Tattoo", duration: "150 mins", originalPrice: 4500, price: 3500 }
    ]
  },
  {
    id: 13,
    category: 'Massage Shop',
    name: "Baan Thai Massage",
    image: "https://images.unsplash.com/photo-1519823551278-64ac92734fb1?auto=format&fit=crop&w=800&q=80",
    rating: 4.5,
    reviews: 275,
    distance: 1.1,
    isAvailableToday: true,
    location: "Din Daeng",
    description: "Thai and oil massage in a cozy home-like atmosphere.",
    services: [
      { id: 1301, title: "Neck & Shoulder Massage", duration: "45 mins", originalPrice: 400, price: 299 }
    ]
  },
  {
    id: 14,
    category: 'Hair Salon',
    name: "Gentle Cut Barbershop",
    image: "https://images.unsplash.com/photo-1585747860715-2ba37e788b70?auto=format&fit=crop&w=800&q=80",
    rating: 4.8,
    reviews: 190,
    distance: 2.8,
    isAvailableToday: true,
    location: "Asoke",
    description: "Classic style barbershop for gentlemen.",
    services: [
      { id: 1401, title: "Men's Cut & Set", duration: "45 mins", originalPrice: 600, price: 450 }
    ]
  },
  {
    id: 15,
    category: 'Car Care',
    name: "Glossy Garage",
    image: "https://images.unsplash.com/photo-1599256621730-535171e28e50?auto=format&fit=crop&w=800&q=80",
    rating: 4.7,
    reviews: 64,
    distance: 6.0,
    isAvailableToday: true,
    location: "Vacharaphol",
    description: "High-end glass coating and protective film center.",
    services: [
      { id: 1501, title: "9H Glass Coating", duration: "300 mins", originalPrice: 15000, price: 12900 }
    ]
  },
  {
    id: 16,
    category: 'Fitness Business',
    name: "Iron Gym",
    image: "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&w=800&q=80",
    rating: 4.6,
    reviews: 150,
    distance: 1.0,
    isAvailableToday: true,
    location: "Sathon",
    description: "Modern gym with state-of-the-art equipment.",
    services: [
      { id: 1601, title: "Day Pass", duration: "1 day", originalPrice: 500, price: 350 }
    ]
  },
  {
    id: 17,
    category: 'Restaurant',
    name: "The Savory Plate",
    image: "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=800&q=80",
    rating: 4.8,
    reviews: 320,
    distance: 0.5,
    isAvailableToday: true,
    location: "Thong Lo",
    description: "Fine dining experience with exquisite flavors.",
    services: [
      { id: 1701, title: "Dinner Reservation", duration: "120 mins", originalPrice: 0, price: 0 } // Reservation only
    ]
  }
];

const App = () => {
  const [viewMode, setViewMode] = useState('explore');
  const [bookingTab, setBookingTab] = useState('upcoming');
  const [isLoading, setIsLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const [activeCategory, setActiveCategory] = useState('All');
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
    const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
    const days = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

    for (let i = 0; i < 14; i++) {
      const date = new Date();
      date.setDate(today.getDate() + i);
      dates.push({
        fullDate: date,
        dayName: days[date.getDay()],
        dayNumber: date.getDate(),
        monthName: months[date.getMonth()],
        formatted: `${date.getDate()} ${months[date.getMonth()]} ${date.getFullYear()}`
      });
    }
    return dates;
  }, []);

  // Update categories list to English
  const categories = [
    { id: 'all', name: 'All', icon: <Sparkles size={18} /> },
    { id: 'beauty', name: 'Beauty Salon', icon: <Scissors size={18} /> },
    { id: 'tattoo', name: 'Eyebrow Tattoo Studio', icon: <Sparkles size={18} /> },
    { id: 'car', name: 'Car Care', icon: <Car size={18} /> },
    { id: 'university', name: 'University', icon: <GraduationCap size={18} /> },
    { id: 'water', name: 'Water Activity Center', icon: <Waves size={18} /> },
    { id: 'fitness', name: 'Fitness Business', icon: <Dumbbell size={18} /> },
    { id: 'massage', name: 'Massage Shop', icon: <Activity size={18} /> },
    { id: 'pool', name: 'Swimming Pool Business', icon: <Waves size={18} /> },
    { id: 'spa', name: 'Spa', icon: <Bath size={18} /> },
    { id: 'dress', name: 'Dress Rent Shop', icon: <Shirt size={18} /> },
    { id: 'nail_lash', name: 'Nail & Eyelash Extension Salon', icon: <Star size={18} /> },
    { id: 'pet', name: 'Pet Funeral Services', icon: <PawPrint size={18} /> },
    { id: 'restaurant', name: 'Restaurant', icon: <Utensils size={18} /> },
    { id: 'pilates', name: 'Pilates Studio', icon: <Activity size={18} /> },
    { id: 'nail', name: 'Nail Salon', icon: <Star size={18} /> },
    { id: 'hair', name: 'Hair Salon', icon: <Scissors size={18} /> },
    { id: 'therapy', name: 'Physical Therapy Clinic', icon: <Stethoscope size={18} /> },
    { id: 'aesthetic', name: 'Aesthetic Clinic', icon: <Sparkles size={18} /> },
  ];

  const filteredServices = useMemo(() => {
    let result = serviceData.filter(service => {
      const matchCategory = activeCategory === 'All' || service.category === activeCategory;
      const matchSearch = service.name.toLowerCase().includes(searchQuery.toLowerCase());
      const matchToday = filterToday ? service.isAvailableToday : true;
      const matchNear = filterNearMe ? service.distance < 2.0 : true;
      return matchCategory && matchSearch && matchToday && matchNear;
    });

    return result;
  }, [activeCategory, searchQuery, filterToday, filterNearMe]);

  const favoriteServices = useMemo(() => {
    return serviceData.filter(service => favorites[service.id]);
  }, [favorites]);

  const toggleFavorite = (id) => {
    setFavorites(prev => ({ ...prev, [id]: !prev[id] }));
    if (!favorites[id]) {
      setNotification("Added to Favorites");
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
      setNotification("Booking Successful!");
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
          <header className="sticky top-0 z-40 bg-white shadow-sm pt-6 pb-2 transition-all">
            <div className="px-4 flex flex-col gap-4 max-w-5xl mx-auto">
              <div className="relative group">
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search services..."
                  className="w-full bg-slate-100 border-2 border-transparent focus:border-blue-100 focus:bg-white rounded-2xl py-3.5 pl-12 pr-4 text-sm transition-all outline-none shadow-inner"
                />
              </div>
            </div>

            {/* Categories Scroll */}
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
          </header>

          <main className="p-4 pt-4 space-y-6 max-w-5xl mx-auto">
            {/* Quick Filters Row (Near Me / Today) */}
            <div className="flex gap-3">
              <button
                onClick={() => setFilterNearMe(!filterNearMe)}
                className={`flex-1 py-4 rounded-2xl flex items-center justify-center gap-2 shadow-sm transition-all border-2 ${filterNearMe ? 'bg-blue-50 border-blue-200 text-blue-700' : 'bg-white border-slate-100 text-slate-600'
                  }`}
              >
                <Navigation size={16} />
                <span className="text-sm font-black">Near Me</span>
              </button>
              <button
                onClick={() => setFilterToday(!filterToday)}
                className={`flex-1 py-4 rounded-2xl flex items-center justify-center gap-2 shadow-sm transition-all border-2 ${filterToday ? 'bg-orange-50 border-orange-200 text-orange-700' : 'bg-white border-slate-100 text-slate-600'
                  }`}
              >
                <Clock size={16} />
                <span className="text-sm font-black">Today</span>
              </button>
            </div>

            {/* --- NEW ROW: Filter Column & Recommend --- */}
            <div className="flex justify-between items-center mt-2 px-1">
              <div className="flex items-center gap-2 text-slate-800">
                <button className="flex items-center gap-2 px-4 py-2 bg-slate-100 rounded-xl font-bold text-xs border border-slate-200 hover:bg-slate-200 transition-colors">
                  <Filter size={16} className="text-slate-600" />
                  Filter
                </button>
              </div>
              <div className="flex items-center gap-2 text-blue-600">
                <span className="text-xs font-black uppercase tracking-wider">Recommended</span>
                <ArrowDownWideNarrow size={16} />
              </div>
            </div>

            {/* Service Cards */}
            <div className="space-y-6">
              {isLoading ? (
                [1, 2, 3].map(n => <div key={n} className="h-48 bg-slate-200 rounded-[2rem] animate-pulse" />)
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
                <EmptyState icon={<Search size={40} />} title="No services found" desc="Try adjusting your filters or search query." />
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
                <MapPin size={14} className="mr-1" /> {selectedShop.location} • {selectedShop.distance} km
              </p>
            </div>

            <div className="absolute -bottom-1 w-full h-8 bg-slate-50 rounded-t-[3rem]" />
          </div>

          <main className="px-6 space-y-8 md:mt-6">
            <section>
              <h4 className="font-black text-slate-800 text-lg mb-2">About</h4>
              <p className="text-slate-500 text-sm leading-relaxed">{selectedShop.description}</p>
            </section>

            <section className="space-y-4">
              <div className="flex items-center justify-between">
                <h4 className="font-black text-slate-800 text-lg flex items-center gap-2">
                  <Tag size={18} className="text-blue-600" /> Services
                </h4>
                <span className="text-xs text-slate-400 font-bold">{selectedShop.services?.length || 0} items</span>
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
                        <Clock size={12} /> {svc.duration} • Book 2 hrs in advance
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
              <h1 className="text-3xl font-black text-slate-800 tracking-tight">Saved</h1>
              <p className="text-slate-400 text-sm mt-1 font-bold">{favoriteServices.length} places you liked</p>
            </div>
            <div className="bg-blue-100 text-blue-700 p-2.5 rounded-2xl">
              <Heart size={20} fill="currentColor" />
            </div>
          </header>
          <main className="p-4 space-y-4">
            {favoriteServices.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {favoriteServices.map(service => (
                  <div key={service.id} className="bg-white rounded-[2rem] overflow-hidden shadow-md border border-slate-50 relative group">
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
                          <p className="text-blue-600 text-sm font-black italic">Start ฿{service.services?.[0]?.price || 'N/A'}</p>
                          <button onClick={() => handleOpenShop(service)} className="text-[10px] font-black bg-slate-900 text-white px-4 py-1.5 rounded-full">View</button>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <EmptyState icon={<Heart size={48} strokeWidth={1.5} />} title="No saved items yet" desc="Tap the heart on places you like to save them here." action={() => setViewMode('explore')} actionText="Start Exploring" />
            )}
          </main>
        </div>
      )}

      {/* --- PAGE VIEW: BOOKINGS --- */}
      {viewMode === 'bookings' && (
        <div className="animate-in fade-in duration-300 max-w-5xl mx-auto">
          <header className="bg-white px-6 pt-12 pb-2 shadow-sm">
            <h1 className="text-3xl font-black text-slate-800 tracking-tight">Bookings</h1>
            <div className="flex gap-6 mt-6">
              <button onClick={() => setBookingTab('upcoming')} className={`pb-4 text-sm font-black transition-all relative ${bookingTab === 'upcoming' ? 'text-blue-600' : 'text-slate-400'}`}>Upcoming {bookingTab === 'upcoming' && <div className="absolute bottom-0 left-0 right-0 h-1 bg-blue-600 rounded-full" />}</button>
              <button onClick={() => setBookingTab('history')} className={`pb-4 text-sm font-black transition-all relative ${bookingTab === 'history' ? 'text-blue-600' : 'text-slate-400'}`}>History {bookingTab === 'history' && <div className="absolute bottom-0 left-0 right-0 h-1 bg-blue-600 rounded-full" />}</button>
            </div>
          </header>
          <main className="p-4 space-y-6">
            {bookingTab === 'upcoming' ? (
              confirmedBookings.length > 0 ? (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {confirmedBookings.map((booking, idx) => (
                    <div key={idx} className="bg-white rounded-[2rem] shadow-sm border border-slate-100 overflow-hidden">
                      <div className="bg-blue-600 px-6 py-3 flex justify-between items-center text-white"><div className="flex items-center gap-2"><CheckCircle2 size={14} /><span className="text-[10px] font-black uppercase tracking-widest">Confirmed</span></div><span className="text-[10px] font-bold opacity-80">ID: {booking.bookingId}</span></div>
                      <div className="p-6">
                        <div className="flex gap-4"><div className="w-16 h-16 rounded-2xl overflow-hidden flex-shrink-0"><img src={booking.image} className="w-full h-full object-cover" alt="" /></div><div><h3 className="font-black text-lg text-slate-800 leading-tight">{booking.shopName}</h3><p className="text-blue-600 text-xs font-bold mt-0.5">{booking.serviceTitle}</p></div></div>
                        <div className="flex items-center gap-2 my-5"><div className="flex-1 h-[1px] bg-slate-100 border-dashed border-t border-slate-300" /><Scissors size={14} className="text-slate-300" /><div className="flex-1 h-[1px] bg-slate-100 border-dashed border-t border-slate-300" /></div>
                        <div className="grid grid-cols-2 gap-4"><div className="space-y-1"><p className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">Date</p><p className="text-sm font-black text-slate-700 flex items-center gap-1.5"><Calendar size={14} className="text-blue-600" /> {booking.date}</p></div><div className="space-y-1"><p className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">Time</p><p className="text-sm font-black text-slate-700 flex items-center gap-1.5"><Clock size={14} className="text-blue-600" /> {booking.time}</p></div></div>
                        <div className="mt-6 flex gap-3"><button className="flex-1 bg-slate-50 text-slate-700 py-3 rounded-2xl text-[11px] font-black flex items-center justify-center gap-2 border border-slate-100"> Map </button><button className="flex-1 bg-blue-50 text-blue-700 py-3 rounded-2xl text-[11px] font-black flex items-center justify-center gap-2 border border-blue-100"> Call </button></div>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <EmptyState icon={<Calendar size={48} />} title="No upcoming bookings" desc="Find a service and book now." action={() => setViewMode('explore')} actionText="Explore Now" />
              )
            ) : (<div className="py-10 text-center text-slate-400 italic">No booking history</div>)}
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
                    <div className="flex justify-between items-center px-1"><p className="text-xs font-black text-slate-800 flex items-center gap-2"><Calendar size={14} className="text-blue-600" /> Select Date</p><span className="text-[10px] font-bold text-slate-400">{selectedDate?.monthName} {selectedDate?.formatted.split(' ')[2]}</span></div>
                    <div className="flex gap-3 overflow-x-auto no-scrollbar pb-2 -mx-2 px-2">
                      {availableDates.map((date, idx) => (
                        <button key={idx} onClick={() => setSelectedDate(date)} className={`flex-shrink-0 w-16 h-20 rounded-2xl flex flex-col items-center justify-center gap-1 transition-all border-2 ${selectedDate?.formatted === date.formatted ? 'bg-blue-600 border-blue-600 text-white shadow-lg scale-105' : 'bg-white border-slate-50 text-slate-500'}`}><span className="text-[10px] font-black uppercase opacity-60">{date.dayName}</span><span className="text-xl font-black">{date.dayNumber}</span></button>
                      ))}
                    </div>
                  </div>
                  <div className="space-y-3"><p className="text-xs font-black text-slate-800 flex items-center gap-2 px-1"><Clock size={14} className="text-blue-600" /> Select Time</p><div className="grid grid-cols-3 gap-2">{['10:00', '11:30', '14:00', '15:30', '17:00', '18:30'].map(t => (<button key={t} onClick={() => setSelectedTime(t)} className={`py-3.5 rounded-2xl text-sm font-bold border-2 transition-all ${selectedTime === t ? 'bg-slate-900 border-slate-900 text-white shadow-lg' : 'bg-white border-slate-50 text-slate-500 hover:border-blue-100'}`}>{t}</button>))}</div></div>
                </div>
                <div className="flex items-center justify-between mb-8 px-2 border-t border-slate-100 pt-6"><div><p className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">Total</p><p className="text-2xl font-black text-slate-800">฿{selectedServiceItem?.price.toLocaleString()}</p></div><div className="text-right"><p className="text-[10px] text-blue-600 font-black mb-1">{selectedDate?.formatted}</p><p className="text-[10px] text-slate-400 font-bold">{selectedTime}</p></div></div>
                <button onClick={confirmBooking} className="w-full bg-blue-600 text-white font-black py-5 rounded-[2rem] text-lg active:scale-95 transition-all shadow-xl shadow-blue-100 flex items-center justify-center gap-2"> Confirm <ChevronRight size={20} /> </button>
              </>
            ) : (
              <div className="py-12 text-center space-y-6 animate-in zoom-in"><div className="w-24 h-24 bg-green-100 rounded-full flex items-center justify-center mx-auto text-green-600 shadow-inner"><CheckCircle2 size={48} strokeWidth={3} /></div><div className="space-y-2"><h3 className="text-3xl font-black text-slate-800 leading-none">Booked!</h3><p className="text-slate-400 text-sm font-medium">See you on {selectedDate?.formatted} at {selectedTime}</p></div><div className="animate-pulse bg-slate-100 h-2 rounded-full overflow-hidden mx-10"><div className="bg-green-500 h-full w-full origin-left animate-progress" /></div></div>
            )}
          </div>
        </div>
      )}

      {/* --- FOOTER --- */}
      <nav className="fixed bottom-0 inset-x-0 bg-white/95 backdrop-blur-xl border-t border-slate-100 px-6 py-2 flex justify-between items-center z-50 rounded-t-[2rem] shadow-[0_-10px_40px_rgba(0,0,0,0.05)]">
        <div className="flex w-full max-w-5xl mx-auto justify-between px-10">
          <NavIcon icon={<Home size={22} />} label="Home" active={viewMode === 'explore' || viewMode === 'shop-detail'} onClick={() => { setSelectedShop(null); setViewMode('explore'); }} />
          <NavIcon icon={<Heart size={22} />} label="Saved" active={viewMode === 'favorites'} onClick={() => { setSelectedShop(null); setViewMode('favorites'); }} />
          <NavIcon icon={<Calendar size={22} />} label="Bookings" active={viewMode === 'bookings'} onClick={() => { setSelectedShop(null); setViewMode('bookings'); }} />
          <NavIcon icon={<User size={22} />} label="Account" active={viewMode === 'account'} onClick={() => { setSelectedShop(null); setViewMode('account'); }} />
        </div>
      </nav>
    </div>
  );
};

// --- Helper Components ---
const ShopCard = ({ shop, isFav, onFav, onView }) => (
  <div className="bg-white rounded-[2rem] overflow-hidden shadow-sm border border-slate-50 flex flex-col md:flex-row transition-all active:scale-[0.98] md:hover:shadow-xl md:hover:border-blue-100 group">
    <div className="relative h-44 md:h-auto md:w-72 shrink-0 overflow-hidden" onClick={onView}>
      <img src={shop.image} alt={shop.name} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
      <div className="absolute top-4 left-4 flex flex-col gap-2">
        {shop.isAvailableToday && <span className="bg-orange-500 text-white text-[10px] font-black px-3 py-1.5 rounded-full shadow-lg flex items-center gap-1 animate-pulse"><Clock size={10} strokeWidth={3} /> Today</span>}
        <span className="bg-white/95 text-slate-800 text-[10px] font-black px-3 py-1.5 rounded-full shadow-sm flex items-center gap-1"><Navigation size={10} className="text-blue-600" /> {shop.distance} km</span>
      </div>
      <button onClick={(e) => { e.stopPropagation(); onFav(); }} className={`absolute top-4 right-4 p-2.5 rounded-xl shadow-xl transition-all ${isFav ? 'bg-red-500 text-white animate-bounce-subtle' : 'bg-white/95 text-slate-400'}`}><Heart size={18} className={isFav ? "fill-white" : ""} /></button>
    </div>

    <div className="p-5 md:p-6 flex-1 flex flex-col justify-between">
      <div>
        <div className="flex justify-between items-start mb-1">
          <div className="flex-1 mr-3">
            <span className="text-blue-600 text-[9px] md:text-[10px] font-black uppercase tracking-widest">{shop.category}</span>
            <h3 className="font-black text-xl md:text-2xl text-slate-800 leading-tight mt-0.5 line-clamp-1">{shop.name}</h3>
          </div>
        </div>
        <p className="text-[10px] md:text-xs text-slate-400 font-bold mb-3 flex items-center gap-1">
          <MapPin size={12} className="text-blue-600" /> {shop.location}
        </p>
        <p className="hidden md:block text-slate-500 text-xs mb-4 line-clamp-2">{shop.description}</p>
      </div>

      <div className="flex flex-col md:flex-row md:items-center justify-between gap-3 border-t border-slate-50 pt-4">
        <div className="flex flex-col">
          <span className="text-[9px] text-slate-400 font-black uppercase tracking-widest">Start From</span>
          <p className="text-xl md:text-2xl font-black text-blue-600">฿{shop.services?.[0]?.price.toLocaleString()}</p>
        </div>
        <button onClick={onView} className="w-full md:w-auto md:px-8 bg-slate-900 text-white py-3 rounded-xl font-black text-xs active:scale-95 transition-all shadow-lg shadow-slate-200">
          View Details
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