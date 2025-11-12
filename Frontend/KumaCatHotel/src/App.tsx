import { useState, useCallback } from "react";
import { Button } from "./components/ui/button";
import { Card } from "./components/ui/card";
import { LoginDialog } from "./components/LoginDialog";
import { RegisterDialog } from "./components/RegisterDialog";
import { RoomDetailDialog } from "./components/RoomDetailDialog";
import { BookingDialog } from "./components/BookingDialog";
import { ProfileDialog } from "./components/ProfileDialog";
import { ImageWithFallback } from "./components/figma/ImageWithFallback";
import { Cat, Heart, Shield, Calendar, Phone, Mail, MapPin, Menu, X, ArrowRight, User } from "lucide-react";

// Room data
const roomsData = [
  {
    id: "standard",
    name: "ห้องสแตนดาร์ด",
    nameEn: "Standard Room",
    price: 350,
    size: "2x3 เมตร",
    capacity: "เหมาะสำหรับแมว 1 ตัว",
    description: "ห้องพักขนาดกะทัดรัด ออกแบบมาเพื่อความสะดวกสบายของน้องแมว พร้อมอุปกรณ์ครบครัน มีพื้นที่พักผ่อนและเล่นที่เหมาะสม รับแสงธรรมชาติจากหน้าต่าง สะอาด ปลอดภัย และมีกล้องวงจรปิดตลอด 24 ชั่วโมง",
    images: [
      "https://images.unsplash.com/photo-1690335466277-7968a05daa74?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjYXQlMjByZWxheGluZ3xlbnwxfHx8fDE3NjI0NDU3ODZ8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      "https://images.unsplash.com/photo-1430025120386-1e6f189a42a8?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjYXQlMjBiZWQlMjBjb3p5fGVufDF8fHx8MTc2MjgyNTE5MHww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      "https://images.unsplash.com/photo-1637311175624-f78cfccec706?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjYXQlMjB0cmVlJTIwdG93ZXJ8ZW58MXx8fHwxNzYyODMxNzc1fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    ],
    features: [
      "กระบะทราย Premium คุณภาพสูง",
      "ต้นไม้แมวขนาดกลาง",
      "กล้องวงจรปิด CCTV",
      "ระบบปรับอากาศอัตโนมัติ",
      "ทำความสะอาดห้องทุกวัน",
      "หน้าต่างรับแสงธรรมชาติ",
    ],
    amenities: [
      { icon: "🛏️", name: "เตียงนอน" },
      { icon: "🚽", name: "กระบะทราย" },
      { icon: "🌳", name: "ต้นไม้แมว" },
      { icon: "🍽️", name: "ชามน้ำ-อาหาร" },
      { icon: "📹", name: "กล้องวงจรปิด" },
      { icon: "❄️", name: "แอร์" },
      { icon: "🪟", name: "หน้าต่าง" },
      { icon: "🧸", name: "ของเล่น" },
    ],
    popular: true,
  },
  {
    id: "deluxe",
    name: "ห้องดีลักซ์",
    nameEn: "Deluxe Room",
    price: 650,
    size: "3x4 เมตร",
    capacity: "เหมาะสำหรับแมว 1-2 ตัว",
    description: "ห้องพักขนาดใหญ่ที่ออกแบบมาเพื่อความสะดวกสบายสูงสุด มีพื้นที่เล่นและพักผ่อนแยกกัน หน้าต่างขนาดใหญ่วิวสวนสวย พร้อมต้นไม้แมวขนาดใหญ่และของเล่นหลากหลาย เหมาะสำหรับแมวที่ชอบพื้นที่กว้างและกิจกรรม",
    images: [
      "https://images.unsplash.com/photo-1638826595775-e2eae86cda8e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjYXQlMjBwbGF5aW5nfGVufDF8fHx8MTc2MjQxNjU5OXww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      "https://images.unsplash.com/photo-1759582373239-6e103ac16ddd?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjYXQlMjB3aW5kb3clMjB2aWV3fGVufDF8fHx8MTc2MjgzMTc3NXww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      "https://images.unsplash.com/photo-1672764788664-9f5844477a0f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjYXQlMjBob3RlbCUyMGx1eHVyeXxlbnwxfHx8fDE3NjI0ODQwMDB8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    ],
    features: [
      "ทุกอย่างในห้องสแตนดาร์ด",
      "ต้นไม้แมวขนาดใหญ่ 2 ต้น",
      "พื้นที่เล่นส่วนตัว",
      "หน้าต่างวิวสวน",
      "ของเล่นหลากหลาย",
      "เตียงนอนพิเศษ 2 ที่",
      "กระบะทรายอัตโนมัติ",
      "มุมผ่อนคลายพิเศษ",
    ],
    amenities: [
      { icon: "🛏️", name: "เตียงนอน 2 ที่" },
      { icon: "🚽", name: "กระบะทรายอัตโนมัติ" },
      { icon: "🌳", name: "ต้นไม้แมว 2 ต้น" },
      { icon: "🍽️", name: "ชามพรีเมียม" },
      { icon: "📹", name: "กล้อง HD" },
      { icon: "❄️", name: "แอร์ 2 เครื่อง" },
      { icon: "🪟", name: "วิวสวน" },
      { icon: "🎾", name: "ของเล่นพิเศษ" },
    ],
    recommended: true,
  },
  {
    id: "suite",
    name: "ห้องสวีท",
    nameEn: "Suite Room",
    price: 950,
    size: "4x5 เมตร",
    capacity: "เหมาะสำหรับแมว 2-3 ตัว",
    description: "ห้องพักระดับพรีเมียมสุดหรู มีห้องนอนแยกและพื้นที่เล่นขนาดใหญ่ พร้อมสิ่งอำนวยความสะดวกครบครัน บริการ VIP ดูแลเป็นพิเศษ เหมาะสำหรับครอบครัวที่มีแมวหลายตัวหรือแมวที่ต้องการความเป็นส่วนตัวและพื้นที่กว้างขวาง พร้อมอาหารพิเศษและของเล่นระดับพรีเมียม",
    images: [
      "https://images.unsplash.com/photo-1579101324336-b71150dc9378?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2Rlcm4lMjBpbnRlcmlvciUyMGJlaWdlfGVufDF8fHx8MTc2MjQ4NDAwMXww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      "https://images.unsplash.com/photo-1672764788664-9f5844477a0f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjYXQlMjBob3RlbCUyMGx1eHVyeXxlbnwxfHx8fDE3NjI0ODQwMDB8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      "https://images.unsplash.com/photo-1727510153658-643787acb16a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjYXQlMjBsaXR0ZXIlMjBib3h8ZW58MXx8fHwxNzYyNzM3OTk3fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      "https://images.unsplash.com/photo-1759582373239-6e103ac16ddd?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjYXQlMjB3aW5kb3clMjB2aWV3fGVufDF8fHx8MTc2MjgzMTc3NXww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    ],
    features: [
      "ทุกอย่างในห้องดีลักซ์",
      "ห้องนอนแยก + ห้องเล่นแยก",
      "ต้นไม้แมวพรีเมียม 3 ต้น",
      "บริการ VIP ดูแลเป็นพิเศษ",
      "อาหารพิเศษตามต้องการ",
      "เตียงนอนหรู 3 ที่",
      "ระเบียงส่วนตัว",
      "ของเล่นพรีเมียม",
      "กล้อง 4K",
      "Live Streaming 24/7",
    ],
    amenities: [
      { icon: "🛏️", name: "เตียงหรู 3 ที่" },
      { icon: "🚽", name: "กระบะทรายอัตโนมัติ x2" },
      { icon: "🌳", name: "ต้นไม้แมว 3 ต้น" },
      { icon: "🍽️", name: "ชามพรีเมียม" },
      { icon: "📹", name: "กล้อง 4K" },
      { icon: "❄️", name: "แอร์ VIP" },
      { icon: "🪟", name: "ระเบียง" },
      { icon: "👑", name: "บริการ VIP" },
    ],
    premium: true,
  },
];

export default function App() {
  const [loginOpen, setLoginOpen] = useState(false);
  const [registerOpen, setRegisterOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [selectedRoom, setSelectedRoom] = useState(null);
  const [roomDetailOpen, setRoomDetailOpen] = useState(false);
  const [bookingOpen, setBookingOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);
  
  // Login state
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [userData, setUserData] = useState(null);

  const handleRoomClick = (room: typeof roomsData[0]) => {
    setSelectedRoom(room);
    setRoomDetailOpen(true);
  };

  const handleBookNow = (room: typeof roomsData[0]) => {
    setSelectedRoom(room);
    setRoomDetailOpen(false);
    setBookingOpen(true);
  };

  const handleSwitchToRegister = useCallback(() => {
    setLoginOpen(false);
    setRegisterOpen(true);
  }, []);

  const handleSwitchToLogin = useCallback(() => {
    setRegisterOpen(false);
    setLoginOpen(true);
  }, []);

  // Handle successful login (simulated)
  const handleLoginSuccess = useCallback(() => {
    setIsLoggedIn(true);
    setUserData({
      name: "สมชาย ใจดี",
      email: "somchai@example.com",
      phone: "081-234-5678",
      address: "กรุงเทพมหานคร",
    });
    setLoginOpen(false);
  }, []);

  // Handle logout
  const handleLogout = useCallback(() => {
    setIsLoggedIn(false);
    setUserData(null);
    setProfileOpen(false);
  }, []);

  return (
    <div className="min-h-screen bg-white">
      {/* Header */}
      <header className="sticky top-0 z-50 bg-white/95 backdrop-blur-sm border-b border-[#E8DCC8]">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Cat className="w-8 h-8 text-[#8B6F47]" />
              <span className="text-[#8B6F47]">Kuma Cat Hotel</span>
            </div>

            {/* Desktop Menu */}
            <nav className="hidden md:flex items-center gap-8">
              <a href="#home" className="text-[#8B6F47] hover:text-[#6F5638] transition-colors">
                หน้าแรก
              </a>
              <a href="#services" className="text-[#8B6F47] hover:text-[#6F5638] transition-colors">
                บริการ
              </a>
              <a href="#rooms" className="text-[#8B6F47] hover:text-[#6F5638] transition-colors">
                ห้องพัก
              </a>
              <a href="#about" className="text-[#8B6F47] hover:text-[#6F5638] transition-colors">
                เกี่ยวกับเรา
              </a>
              <a href="#contact" className="text-[#8B6F47] hover:text-[#6F5638] transition-colors">
                ติดต่อ
              </a>
              {isLoggedIn ? (
                <Button
                  onClick={() => setProfileOpen(true)}
                  variant="outline"
                  className="border-[#8B6F47] text-[#8B6F47] hover:bg-[#F5EFE7] flex items-center gap-2"
                >
                  <User className="w-4 h-4" />
                  โปรไฟล์
                </Button>
              ) : (
                <Button
                  onClick={() => setLoginOpen(true)}
                  className="bg-[#8B6F47] hover:bg-[#6F5638] text-white"
                >
                  เข้าสู่ระบบ
                </Button>
              )}
            </nav>

            {/* Mobile Menu Button */}
            <button
              className="md:hidden text-[#8B6F47]"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>

          {/* Mobile Menu */}
          {mobileMenuOpen && (
            <nav className="md:hidden mt-4 pb-4 flex flex-col gap-4">
              <a href="#home" className="text-[#8B6F47] hover:text-[#6F5638]">
                หน้าแรก
              </a>
              <a href="#services" className="text-[#8B6F47] hover:text-[#6F5638]">
                บริการ
              </a>
              <a href="#rooms" className="text-[#8B6F47] hover:text-[#6F5638]">
                ห้องพัก
              </a>
              <a href="#about" className="text-[#8B6F47] hover:text-[#6F5638]">
                เกี่ยวกับเรา
              </a>
              <a href="#contact" className="text-[#8B6F47] hover:text-[#6F5638]">
                ติดต่อ
              </a>
              {isLoggedIn ? (
                <Button
                  onClick={() => {
                    setProfileOpen(true);
                    setMobileMenuOpen(false);
                  }}
                  variant="outline"
                  className="border-[#8B6F47] text-[#8B6F47] hover:bg-[#F5EFE7] flex items-center gap-2 justify-center"
                >
                  <User className="w-4 h-4" />
                  โปรไฟล์
                </Button>
              ) : (
                <Button
                  onClick={() => {
                    setLoginOpen(true);
                    setMobileMenuOpen(false);
                  }}
                  className="bg-[#8B6F47] hover:bg-[#6F5638] text-white"
                >
                  เข้าสู่ระบบ
                </Button>
              )}
            </nav>
          )}
        </div>
      </header>

      {/* Hero Section */}
      <section id="home" className="relative h-[600px] overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-transparent to-white/50" />
        <ImageWithFallback
          src="https://images.unsplash.com/photo-1672764788664-9f5844477a0f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjYXQlMjBob3RlbCUyMGx1eHVyeXxlbnwxfHx8fDE3NjI0ODQwMDB8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
          alt="Cat Hotel"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="text-center space-y-6 px-4">
            <h1 className="text-white drop-shadow-lg">
              บ้านหลังที่สอง สำหรับเจ้าขนปุยของคุณ
            </h1>
            <p className="text-white drop-shadow-lg max-w-2xl mx-auto">
              โรงแรมแมวระดับพรีเมียม พร้อมดูแลน้องๆด้วยใจ ให้ความอบอุ่นเหมือนอยู่บ้าน
            </p>
            <div className="flex gap-4 justify-center">
              <Button 
                className="bg-[#8B6F47] hover:bg-[#6F5638] text-white"
                onClick={() => {
                  document.getElementById('rooms')?.scrollIntoView({ behavior: 'smooth' });
                }}
              >
                <Calendar className="w-4 h-4 mr-2" />
                จองเลย
              </Button>
              <Button 
                variant="outline" 
                className="bg-white/90 hover:bg-white border-[#D4B896] text-[#8B6F47]"
                onClick={() => {
                  document.getElementById('rooms')?.scrollIntoView({ behavior: 'smooth' });
                }}
              >
                ดูห้องพัก
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="py-20 bg-[#FAF8F5]">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-[#8B6F47] mb-4">บริการของเรา</h2>
            <p className="text-[#A68A64] max-w-2xl mx-auto">
              เราใส่ใจทุกรายละเอียด เพื่อความสุขและความปลอดภัยของแมวของคุณ
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <Card className="p-6 bg-white border-[#E8DCC8] hover:shadow-lg transition-shadow">
              <div className="w-12 h-12 bg-[#F5EFE7] rounded-full flex items-center justify-center mb-4">
                <Heart className="w-6 h-6 text-[#8B6F47]" />
              </div>
              <h3 className="text-[#8B6F47] mb-2">ดูแลด้วยใจ</h3>
              <p className="text-[#A68A64]">
                ทีมงานมืออาชีพคอยดูแลน้องๆตลอด 24 ชั่วโมง ด้วยความรักและเอาใจใส่
              </p>
            </Card>

            <Card className="p-6 bg-white border-[#E8DCC8] hover:shadow-lg transition-shadow">
              <div className="w-12 h-12 bg-[#F5EFE7] rounded-full flex items-center justify-center mb-4">
                <Shield className="w-6 h-6 text-[#8B6F47]" />
              </div>
              <h3 className="text-[#8B6F47] mb-2">ปลอดภัยสูงสุด</h3>
              <p className="text-[#A68A64]">
                ห้องพักมาตรฐานสูง ระบบรักษาความปลอดภัยครบครัน พร้อมกล้องวงจรปิด
              </p>
            </Card>

            <Card className="p-6 bg-white border-[#E8DCC8] hover:shadow-lg transition-shadow">
              <div className="w-12 h-12 bg-[#F5EFE7] rounded-full flex items-center justify-center mb-4">
                <Cat className="w-6 h-6 text-[#8B6F47]" />
              </div>
              <h3 className="text-[#8B6F47] mb-2">กิจกรรมหลากหลาย</h3>
              <p className="text-[#A68A64]">
                พื้นที่เล่นสนุก ของเล่นหลากหลาย และกิจกรรมที่เหมาะกับน้องๆ
              </p>
            </Card>
          </div>
        </div>
      </section>

      {/* Rooms Section */}
      <section id="rooms" className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-[#8B6F47] mb-4">ห้องพักของเรา</h2>
            <p className="text-[#A68A64] max-w-2xl mx-auto">
              เลือกห้องพักที่เหมาะกับน้องๆของคุณ ทุกห้องได้รับการออกแบบมาเพื่อความสะดวกสบาย
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            {roomsData.map((room) => (
              <Card
                key={room.id}
                className="overflow-hidden border-[#E8DCC8] hover:shadow-lg transition-all cursor-pointer group"
                onClick={() => handleRoomClick(room)}
              >
                <div className="relative h-64 overflow-hidden">
                  <ImageWithFallback
                    src={room.images[0]}
                    alt={room.name}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                  />
                  {/* Overlay on hover */}
                  <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-all duration-300 flex items-center justify-center">
                    <div className="opacity-0 group-hover:opacity-100 transition-opacity duration-300 bg-white/90 px-4 py-2 rounded-full flex items-center gap-2">
                      <span className="text-[#8B6F47]">ดูรายละเอียด</span>
                      <ArrowRight className="w-4 h-4 text-[#8B6F47]" />
                    </div>
                  </div>
                  {/* Badges */}
                  {room.popular && (
                    <div className="absolute top-4 left-4">
                      <span className="bg-[#F5EFE7] text-[#8B6F47] px-3 py-1 rounded-full text-sm">
                        ยอดนิยม
                      </span>
                    </div>
                  )}
                  {room.recommended && (
                    <div className="absolute top-4 left-4">
                      <span className="bg-[#8B6F47] text-white px-3 py-1 rounded-full text-sm">
                        แนะนำ
                      </span>
                    </div>
                  )}
                  {room.premium && (
                    <div className="absolute top-4 left-4">
                      <span className="bg-[#8B6F47] text-white px-3 py-1 rounded-full text-sm">
                        Premium
                      </span>
                    </div>
                  )}
                </div>
                <div className="p-6">
                  <h3 className="text-[#8B6F47] mb-2">{room.name}</h3>
                  <p className="text-[#A68A64] mb-4 line-clamp-2">
                    {room.description}
                  </p>
                  <div className="flex justify-between items-center">
                    <span className="text-[#8B6F47]">฿{room.price}/วัน</span>
                    <Button
                      className="bg-[#8B6F47] hover:bg-[#6F5638] text-white"
                      onClick={(e) => {
                        e.stopPropagation();
                        handleRoomClick(room);
                      }}
                    >
                      ดูรายละเอียด
                    </Button>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-20 bg-[#FAF8F5]">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-[#8B6F47] mb-6">เกี่ยวกับเรา</h2>
              <p className="text-[#A68A64] mb-4">
                Kuma Cat Hotel คือโรงแรมแมวที่ก่อตั้งขึ้นด้วยความรักและใส่ใจในสัตว์เลี้ยง
                เราเข้าใจว่าแมวของคุณคือสมาชิกคนสำคัญในครอบครัว
              </p>
              <p className="text-[#A68A64] mb-4">
                ด้วยประสบการณ์กว่า 10 ปี เราพร้อมให้บริการดูแลน้องๆด้วยมาตรฐานสูงสุด
                ในบรรยากาศที่อบอุ่นเหมือนบ้าน
              </p>
              <Button className="bg-[#8B6F47] hover:bg-[#6F5638] text-white">
                เรียนรู้เพิ่มเติม
              </Button>
            </div>
            <div className="h-[400px] rounded-lg overflow-hidden">
              <ImageWithFallback
                src="https://images.unsplash.com/photo-1579101324336-b71150dc9378?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2Rlcm4lMjBpbnRlcmlvciUyMGJlaWdlfGVufDF8fHx8MTc2MjQ4NDAwMXww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
                alt="About Us"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-[#8B6F47] mb-4">ติดต่อเรา</h2>
            <p className="text-[#A68A64] max-w-2xl mx-auto">
              สอบถามข้อมูลหรือจองห้องพักได้ทุกช่องทาง เรายินดีให้บริการ
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8 max-w-4xl mx-auto">
            <Card className="p-6 text-center bg-[#FAF8F5] border-[#E8DCC8]">
              <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center mx-auto mb-4">
                <Phone className="w-6 h-6 text-[#8B6F47]" />
              </div>
              <h3 className="text-[#8B6F47] mb-2">โทรศัพท์</h3>
              <p className="text-[#A68A64]">02-XXX-XXXX</p>
            </Card>

            <Card className="p-6 text-center bg-[#FAF8F5] border-[#E8DCC8]">
              <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center mx-auto mb-4">
                <Mail className="w-6 h-6 text-[#8B6F47]" />
              </div>
              <h3 className="text-[#8B6F47] mb-2">อีเมล</h3>
              <p className="text-[#A68A64]">info@everydaycathotel.com</p>
            </Card>

            <Card className="p-6 text-center bg-[#FAF8F5] border-[#E8DCC8]">
              <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center mx-auto mb-4">
                <MapPin className="w-6 h-6 text-[#8B6F47]" />
              </div>
              <h3 className="text-[#8B6F47] mb-2">ที่อยู่</h3>
              <p className="text-[#A68A64]">กรุงเทพมหานคร</p>
            </Card>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-[#8B6F47] text-white py-12">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-4 gap-8">
            <div>
              <div className="flex items-center gap-2 mb-4">
                <Cat className="w-6 h-6" />
                <span>Kuma Cat Hotel</span>
              </div>
              <p className="text-white/80 text-sm">
                โรงแรมแมวระดับพรีเมียม ดูแลน้องๆด้วยใจ
              </p>
            </div>
            <div>
              <h4 className="mb-4">เมนู</h4>
              <ul className="space-y-2 text-sm text-white/80">
                <li><a href="#home" className="hover:text-white">หน้าแรก</a></li>
                <li><a href="#services" className="hover:text-white">บริการ</a></li>
                <li><a href="#rooms" className="hover:text-white">ห้องพัก</a></li>
                <li><a href="#about" className="hover:text-white">เกี่ยวกับเรา</a></li>
              </ul>
            </div>
            <div>
              <h4 className="mb-4">บริการ</h4>
              <ul className="space-y-2 text-sm text-white/80">
                <li><a href="#" className="hover:text-white">ดูแลระยะสั้น</a></li>
                <li><a href="#" className="hover:text-white">ดูแลระยะยาว</a></li>
                <li><a href="#" className="hover:text-white">บริการอาบน้ำ</a></li>
                <li><a href="#" className="hover:text-white">ตรวจสุขภาพ</a></li>
              </ul>
            </div>
            <div>
              <h4 className="mb-4">ติดตามเรา</h4>
              <p className="text-sm text-white/80">
                ติดตามความน่ารักของน้องๆผ่านโซเชียลมีเดีย
              </p>
            </div>
          </div>
          <div className="border-t border-white/20 mt-8 pt-8 text-center text-sm text-white/60">
            © 2025 Kuma Cat Hotel. All rights reserved.
          </div>
        </div>
      </footer>

      <LoginDialog open={loginOpen} onOpenChange={setLoginOpen} onSwitchToRegister={handleSwitchToRegister} onLoginSuccess={handleLoginSuccess} />
      <RegisterDialog open={registerOpen} onOpenChange={setRegisterOpen} onSwitchToLogin={handleSwitchToLogin} />
      <RoomDetailDialog
        open={roomDetailOpen}
        onOpenChange={setRoomDetailOpen}
        room={selectedRoom}
        onBookNow={handleBookNow}
      />
      <BookingDialog
        open={bookingOpen}
        onOpenChange={setBookingOpen}
        room={selectedRoom}
      />
      <ProfileDialog open={profileOpen} onOpenChange={setProfileOpen} userData={userData} onLogout={handleLogout} />
    </div>
  );
}