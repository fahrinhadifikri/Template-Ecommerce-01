import React from 'react';
import { Search, ShoppingCart, Shirt, User, Menu, Smartphone, Watch, Monitor, LayoutGrid, ChevronRight, Phone, Mail, MapPin, ShoppingBag, Sofa,
  Utensils,       // Untuk Makanan
  Bath,           // Untuk Perlengkapan Mandi
  Receipt,        // Untuk Bayar Tagihan
  Pill,           // Untuk Obat/Kesehatan
  SprayCan,       // Untuk Kebersihan/Cleaning
  Baby,
  MessageCircle,
  BadgePercentIcon,
 } from 'lucide-react';

// --- DATA DUMMY (Untuk mengisi konten) ---
const smartphones = [
  { 
    id: 1, 
    name: 'Galaxy S22 Ultra', 
    price: 'Rp 14.999.000', 
    discount: 'Save Rp 2.000.000', 
    img: '/image1.png'  // Pastikan ekstensinya benar (.png/.jpg)
  },
  { 
    id: 2, 
    name: 'Galaxy M13 (4GB | 64GB)', 
    price: 'Rp 2.499.000', 
    discount: 'Save Rp 500.000', 
    isSelected: true, 
    img: '/image2.png' 
  },
  { 
    id: 3, 
    name: 'Galaxy M33 (4GB | 64GB)', 
    price: 'Rp 3.499.000', 
    discount: 'Save Rp 400.000', 
    img: '/image3.png' 
  },
  { 
    id: 4, 
    name: 'Galaxy M53 (6GB | 128GB)', 
    price: 'Rp 5.299.000', 
    discount: 'Save Rp 800.000', 
    img: '/image4.png' 
  },
  { 
    id: 5, 
    name: 'Galaxy S22 Ultra', 
    price: 'Rp 14.999.000', 
    discount: 'Save Rp 2.000.000', 
    img: '/image5.png' 
  },
];

const categories = [
  { name: 'Smartphone', icon: <Smartphone /> },
  { name: 'Kosmetik', icon: <ShoppingBag /> },
  { name: 'Elektronik', icon: <Monitor /> },
  { name: 'Fashion', icon: <Shirt /> },
  { name: 'Jam Tangan', icon: <Watch /> },
  { name: 'Dekorasi', icon: <Sofa /> },
  { name: 'Aksesoris', icon: <LayoutGrid /> },
];

const essentials = [
  { name: 'Makanan & Minuman', discount: 'UP to 50% OFF', img: <Utensils /> },
  { name: 'Perlengkapan Mandi', discount: 'UP to 30% OFF', img: <Bath /> },
  { name: 'Bayar Tagihan', discount: 'Cashback 10%', img: <Receipt /> }, // Promo diganti cashback biar relevan
  { name: 'Kesehatan & Obat', discount: 'UP to 20% OFF', img: <Pill /> },
  { name: 'Kebersihan Rumah', discount: 'UP to 40% OFF', img: <SprayCan /> },
  { name: 'Ibu & Bayi', discount: 'UP to 25% OFF', img: <Baby /> },
];

// --- KOMPONEN UTAMA ---

export default function Tokopay() {
  return (
    <div className="font-sans text-gray-800 bg-gray-50 min-h-screen">
      
      {/* 1. HEADER SECTION */}
      <header className="bg-white">
        {/* Top Bar */}
        <div className="bg-gray-100 py-2 text-xs text-gray-500 px-4 md:px-16 flex justify-between items-center">
          
          {/* Kiri: Welcome Message */}
          <p className="font-medium truncate">Selamat Datang di Tokopay!</p>
          
          {/* Kanan: Menu (Disembunyikan di HP agar rapi) */}
          <div className="hidden md:flex items-center gap-6">
            
            {/* Item 1: Customer Service */}
            <div className="flex items-center gap-1.5 hover:text-red-500 cursor-pointer transition">
              <Phone size={14} />
              <span>Customer Service: 123456789</span>
            </div>

            {/* Item 2: Track Order */}
            <div className="flex items-center gap-1.5 hover:text-red-500 cursor-pointer transition">
              <MapPin size={14} />
              <span>Track your order</span>
            </div>

            {/* Item 3: Offers */}
            <div className="flex items-center gap-1.5 hover:text-red-500 cursor-pointer transition">
              <BadgePercentIcon size={14} />
              <span>All Offers</span>
            </div>

          </div>
        </div>

        {/* Main Header */}
        <div className="px-4 md:px-16 py-4 flex items-center justify-between gap-8 border-b border-gray-100">
          {/* Logo */}
          <div className="flex items-center gap-2">
            <div className="p-2 bg-red-50 rounded text-red-500">
              <Menu size={24} />
            </div>
            <h1 className="text-2xl font-bold text-red-500">Tokopay</h1>
          </div>

          {/* Search Bar */}
          <div className="flex-1 max-w-2xl relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-red-500" size={20} />
            <input 
              type="text" 
              placeholder="Search essentials, groceries and more..." 
              className="w-full bg-red-50 py-3 pl-10 pr-4 rounded-lg focus:outline-none text-sm"
            />
          </div>

          {/* User Actions */}
          <div className="flex items-center gap-6 text-sm font-medium">
            <div className="flex items-center gap-2 cursor-pointer">
              <User size={20} />
              <span className="hidden md:inline">Masuk/Daftar</span>
            </div>
            <div className="flex items-center gap-2 cursor-pointer border-l pl-6">
              <ShoppingCart size={20} />
              <span className="hidden md:inline">Keranjang</span>
            </div>
          </div>
        </div>

        {/* Navigation Categories */}
        <div className="px-4 md:px-16 py-3 shadow-sm overflow-x-auto">
          <ul className="flex gap-6 text-sm whitespace-nowrap text-gray-600 font-medium">
            <li className="bg-red-500 text-white px-3 py-1 rounded-full cursor-pointer">Groceries</li>
            <li className="cursor-pointer hover:text-red-500">Premium Fruits</li>
            <li className="cursor-pointer hover:text-red-500">Home & Kitchen</li>
            <li className="cursor-pointer hover:text-red-500">Fashion</li>
            <li className="cursor-pointer hover:text-red-500">Electronics</li>
            <li className="cursor-pointer hover:text-red-500">Beauty</li>
            <li className="cursor-pointer hover:text-red-500">Home Improvement</li>
            <li className="cursor-pointer hover:text-red-500">Sports, Toys & Luggage</li>
          </ul>
        </div>
      </header>

      <main className="px-4 md:px-16 py-8 space-y-12">
        
        {/* 2. HERO SECTION */}
        <section className="bg-slate-900 rounded-3xl overflow-hidden relative text-white flex flex-col md:flex-row items-center p-8 md:p-16 min-h-[400px]">
           <div className="md:w-1/2 z-10 space-y-4">
             <p className="text-xl font-light opacity-90">Harga Online Terbaik untuk smart watches</p>
             <h2 className="text-5xl md:text-6xl font-bold">SMART WEARABLE.</h2>
             <p className="text-2xl font-medium">UP to 80% OFF</p>
             <div className="flex gap-2 mt-4">
                <span className="w-8 h-2 bg-white rounded-full opacity-100"></span>
                <span className="w-2 h-2 bg-white rounded-full opacity-50"></span>
                <span className="w-2 h-2 bg-white rounded-full opacity-50"></span>
             </div>
           </div>
           
            {/* Smartwatch Image Circle */}
           <div className="md:w-1/2 flex justify-center relative">
              <div className="w-64 h-64 md:w-80 md:h-80 bg-slate-700 rounded-full flex items-center justify-center shadow-2xl ring-8 ring-slate-800 overflow-hidden">
                <img 
                  src="/smartwatch.png" 
                  alt="Smartwatch Terbaru" 
                  className="w-full h-full object-cover" 
                />
              </div>
           </div>
           
           {/* Decorative Circles */}
           <div className="absolute top-0 right-0 w-96 h-96 bg-slate-800 rounded-full -translate-y-1/2 translate-x-1/3 opacity-50"></div>
        </section>

        {/* 3. SMARTPHONES SECTION */}
        <section>
          <div className="flex justify-between items-end mb-6">
            <h3 className="text-xl font-bold text-gray-800 border-b-2 border-red-500 pb-1 inline-block">
              Penawaran Terbaik <span className="text-red-500">Smartphones</span>
            </h3>
            <a href="#" className="text-red-500 text-sm flex items-center">Lihat Semua <ChevronRight size={16}/></a>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
            {smartphones.map((phone) => (
              <div 
                key={phone.id} 
                className={`bg-white p-4 rounded-2xl border ${phone.isSelected ? 'border-red-500 shadow-lg' : 'border-gray-100 hover:shadow-md'} transition-all`}
              >
                {/* --- PERUBAHAN DISINI --- */}
                <div className="bg-gray-100 h-40 rounded-xl mb-4 flex items-center justify-center overflow-hidden">
                  <img 
                    src={phone.img}       // Mengambil path dari data (contoh: /image1.png)
                    alt={phone.name}      // Teks alternatif jika gambar gagal load
                    className="w-full h-full object-contain p-2" // Agar gambar pas di tengah & tidak gepeng
                  />
                </div>
                {/* ------------------------ */}

                <h4 className="font-bold text-sm mb-1 truncate">{phone.name}</h4>
                <div className="flex items-center gap-2 mb-2">
                    <span className="font-bold text-sm">{phone.price}</span>
                    <span className="text-xs text-gray-400 line-through">Rp 16jt</span>
                </div>
                <p className="text-xs text-green-600 font-bold border-t pt-2">{phone.discount}</p>
              </div>
            ))}
          </div>
        </section>

        {/* 4. TOP CATEGORIES */}
        <section>
          <div className="flex justify-between items-center mb-6">
            <h3 className="text-xl font-bold text-gray-800 border-b-2 border-red-500 pb-1">Kategori</h3>
            <a href="#" className="text-red-500 text-sm flex items-center">Lihat Semua <ChevronRight size={16}/></a>
          </div>
          
          <div className="flex flex-wrap justify-between gap-4">
            {categories.map((cat, idx) => (
              <div key={idx} className="flex flex-col items-center gap-3 w-24">
                 <div className="w-20 h-20 rounded-full bg-gray-100 flex items-center justify-center text-gray-600 hover:bg-blue-100 hover:text-red-500 transition-colors cursor-pointer">
                    {cat.icon}
                 </div>
                 <span className="text-sm font-medium">{cat.name}</span>
              </div>
            ))}
          </div>
        </section>

        {/* 5. ELECTRONICS BRANDS */}
        <section>
          <div className="flex justify-between items-center mb-6">
            <h3 className="text-xl font-bold text-gray-800 border-b-2 border-red-500 pb-1">Brand Elektronik Terbaik</h3>
            <a href="#" className="text-red-500 text-sm flex items-center">Lihat Semua <ChevronRight size={16}/></a>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* 1. IPHONE (Dark Mode Style) */}
          <div className="bg-gray-900 rounded-2xl p-6 text-white flex items-center justify-between h-40 relative overflow-hidden group">
            <div className="z-10">
              <span className="bg-gray-700 text-xs px-2 py-1 rounded mb-2 inline-block">IPHONE</span>
              <h4 className="text-2xl font-bold">Apple</h4>
              <p className="mt-2 text-sm text-gray-300">UP to 20% OFF</p>
            </div>
            
            {/* --- PEMBUNGKUS GAMBAR (UKURAN TETAP) --- */}
            <div className="w-32 h-32 flex items-center justify-center relative z-10 mr-[-1rem]">
              <img 
                src="/iphone.png" 
                alt="Apple iPhone" 
                // Gambar dipaksa memenuhi pembungkusnya tanpa gepeng
                className="w-full h-full object-contain group-hover:scale-110 transition-transform duration-300" 
              />
            </div>
            {/* ----------------------------------------- */}

            {/* Hiasan background circle */}
            <div className="absolute right-[-20px] bottom-[-20px] w-32 h-32 bg-gray-700 rounded-full opacity-20"></div>
          </div>

          {/* 2. OPPO (Brand Color: Green) */}
          <div className="bg-green-600 rounded-2xl p-6 text-white flex items-center justify-between h-40 relative overflow-hidden group">
            <div className="z-10">
              <span className="bg-green-800 text-xs px-2 py-1 rounded mb-2 inline-block">OPPO</span>
              <h4 className="text-2xl font-bold">Oppo</h4>
              <p className="mt-2 text-sm text-green-100">SuperVOOC Deal</p>
            </div>

            {/* --- PEMBUNGKUS GAMBAR (UKURAN TETAP) --- */}
            <div className="w-32 h-32 flex items-center justify-center relative z-10 mr-[-1rem]">
              <img 
                src="/oppo.png" 
                alt="Oppo Smartphone" 
                className="w-full h-full object-contain group-hover:scale-110 transition-transform duration-300" 
              />
            </div>
            {/* ----------------------------------------- */}

            {/* Hiasan background circle */}
            <div className="absolute right-[-20px] bottom-[-20px] w-32 h-32 bg-green-500 rounded-full opacity-50"></div>
          </div>

          {/* 3. VIVO (Brand Color: Blue) */}
          <div className="bg-blue-600 rounded-2xl p-6 text-white flex items-center justify-between h-40 relative overflow-hidden group">
            <div className="z-10">
              <span className="bg-blue-800 text-xs px-2 py-1 rounded mb-2 inline-block">VIVO</span>
              <h4 className="text-2xl font-bold">Vivo</h4>
              <p className="mt-2 text-sm text-blue-100">Zeiss Camera</p>
            </div>

            {/* --- PEMBUNGKUS GAMBAR (UKURAN TETAP) --- */}
            <div className="w-32 h-32 flex items-center justify-center relative z-10 mr-[-1rem]">
              <img 
                src="/vivo.png" 
                alt="Vivo Smartphone" 
                className="w-full h-full object-contain group-hover:scale-110 transition-transform duration-300" 
              />
            </div>
            {/* ----------------------------------------- */}

            {/* Hiasan background circle */}
            <div className="absolute right-[-20px] bottom-[-20px] w-32 h-32 bg-blue-500 rounded-full opacity-50"></div>
          </div>
          </div>
        </section>

        {/* 6. DAILY ESSENTIALS */}
        <section>
           <div className="flex justify-between items-center mb-6">
            <h3 className="text-xl font-bold text-gray-800 border-b-2 border-red-500 pb-1">Kebutuhan Harian</h3>
            <a href="#" className="text-red-500 text-sm flex items-center">Lihat Semua <ChevronRight size={16}/></a>
          </div>
          
          <div className="grid grid-cols-2 md:grid-cols-6 gap-4">
             {essentials.map((item, idx) => (
               <div key={idx} className="bg-white p-3 rounded-xl border border-gray-100 hover:shadow-md text-center">
                  <div className="bg-gray-50 h-24 rounded-lg mb-2 flex items-center justify-center text-4xl">
                    {item.img}
                  </div>
                  <p className="text-gray-500 text-xs mb-1">{item.name}</p>
                  <p className="font-bold text-sm">{item.discount}</p>
               </div>
             ))}
          </div>
        </section>

      </main>

      {/* 7. FOOTER */}
      <footer className="bg-red-500 text-white pt-16 pb-8 px-4 md:px-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-12">
          
          {/* Brand Info */}
          <div className="space-y-4">
            <h2 className="text-3xl font-bold">Tokopay</h2>
            <div className="space-y-2 text-sm font-medium opacity-90">
              <p className="flex items-center gap-2"><MessageCircle />WhatsApp +6282211026943</p>
              <p className="flex items-center gap-2"><Phone />Call Us +6282211026943</p>
            </div>
            <div className="pt-4">
              <p className="text-sm mb-2 opacity-90">Download App</p>
              <div className="flex gap-2">
                 <div className="bg-black w-24 h-8 rounded flex items-center justify-center text-xs">App Store</div>
                 <div className="bg-black w-24 h-8 rounded flex items-center justify-center text-xs">Google Play</div>
              </div>
            </div>
          </div>

          {/* Most Popular */}
          <div>
            <h4 className="font-bold mb-4 border-b border-white/30 pb-2 inline-block">Kategori Terpopuler</h4>
            <ul className="space-y-2 text-sm opacity-90">
              <li>Staples</li>
              <li>Beverages</li>
              <li>Personal Care</li>
              <li>Home Care</li>
              <li>Baby Care</li>
              <li>Vegetables & Fruits</li>
            </ul>
          </div>

          {/* Customer Service */}
          <div>
            <h4 className="font-bold mb-4 border-b border-white/30 pb-2 inline-block">Customer Services</h4>
            <ul className="space-y-2 text-sm opacity-90">
              <li>Tentang Kami</li>
              <li>Terms & Conditions</li>
              <li>FAQ</li>
              <li>Privacy Policy</li>
              <li>E-waste Policy</li>
              <li>Kebijakan Pembatalan & Pengembalian</li>
            </ul>
          </div>
          
           {/* Decorative Circle (Abstract) */}
           <div className="relative">
             <div className="absolute right-0 top-0 w-40 h-40 border-4 border-white/20 rounded-full"></div>
           </div>

        </div>

        <div className="border-t border-white/30 pt-8 text-center text-sm opacity-75">
           © 2022 All rights reserved. Reliance Retail Ltd.
        </div>
      </footer>
    </div>
  );
}