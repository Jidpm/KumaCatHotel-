import { useState } from "react";
import { Button } from "./components/ui/button";
import { Card } from "./components/ui/card";
import { Badge } from "./components/ui/badge";
import { LoginDialog } from "./components/LoginDialog";
import { RegisterDialog } from "./components/RegisterDialog";
import { ImageWithFallback } from "./components/figma/ImageWithFallback";
import { Cat, Heart, Shield, Calendar, Phone, Star, Clock, Check } from "lucide-react";

export default function AppVersion2() {
  const [loginOpen, setLoginOpen] = useState(false);
  const [registerOpen, setRegisterOpen] = useState(false);

  const handleSwitchToRegister = () => {
    setLoginOpen(false);
    setRegisterOpen(true);
  };

  const handleSwitchToLogin = () => {
    setRegisterOpen(false);
    setLoginOpen(true);
  };

  return (
    <div className="min-h-screen bg-[#FAF8F5]">
      {/* Top Bar */}
      <div className="bg-[#8B6F47] text-white py-2">
        <div className="container mx-auto px-4 flex justify-between items-center text-sm">
          <div className="flex items-center gap-4">
            <span className="flex items-center gap-1">
              <Phone className="w-4 h-4" />
              02-XXX-XXXX
            </span>
            <span className="flex items-center gap-1">
              <Clock className="w-4 h-4" />
              เปิดบริการ 24/7
            </span>
          </div>
          <Button
            onClick={() => setLoginOpen(true)}
            variant="ghost"
            className="text-white hover:bg-white/20 h-8"
          >
            เข้าสู่ระบบ
          </Button>
        </div>
      </div>

      {/* Header */}
      <header className="bg-white border-b border-[#E8DCC8] sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 bg-[#8B6F47] rounded-full flex items-center justify-center">
                <Cat className="w-6 h-6 text-white" />
              </div>
              <div>
                <div className="text-[#8B6F47]">Kuma Cat Hotel</div>
                <div className="text-xs text-[#A68A64]">Premium Cat Care</div>
              </div>
            </div>

            <nav className="hidden md:flex items-center gap-6">
              <a href="#home" className="text-[#8B6F47] hover:text-[#6F5638]">หน้าแรก</a>
              <a href="#rooms" className="text-[#8B6F47] hover:text-[#6F5638]">ห้องพัก</a>
              <a href="#services" className="text-[#8B6F47] hover:text-[#6F5638]">บริการ</a>
              <a href="#gallery" className="text-[#8B6F47] hover:text-[#6F5638]">แกลเลอรี่</a>
              <a href="#contact" className="text-[#8B6F47] hover:text-[#6F5638]">ติดต่อ</a>
              <Button className="bg-[#8B6F47] hover:bg-[#6F5638] text-white">
                <Calendar className="w-4 h-4 mr-2" />
                จองเลย
              </Button>
            </nav>
          </div>
        </div>
      </header>

      {/* Hero Section - Split Design */}
      <section id="home" className="bg-white">
        <div className="container mx-auto px-4 py-16">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <Badge className="bg-[#F5EFE7] text-[#8B6F47] border-[#D4B896]">
                ⭐ โรงแรมแมว อันดับ 1
              </Badge>
              <h1 className="text-[#8B6F47]">
                บ้านหลังที่สอง<br />
                สำหรับเจ้าขนปุย
              </h1>
              <p className="text-[#A68A64]">
                พักผ่อนใจกับการฝากแมวไว้กับเรา ด้วยบริการดูแลระดับพรีเมียม 
                ห้องพักสะอาด บรรยากาศอบอุ่น และทีมงานมืออาชีพ
              </p>
              <div className="flex flex-wrap gap-4">
                <div className="flex items-center gap-2">
                  <Check className="w-5 h-5 text-[#8B6F47]" />
                  <span className="text-[#8B6F47]">ดูแล 24 ชั่วโมง</span>
                </div>
                <div className="flex items-center gap-2">
                  <Check className="w-5 h-5 text-[#8B6F47]" />
                  <span className="text-[#8B6F47]">กล้องวงจรปิด</span>
                </div>
                <div className="flex items-center gap-2">
                  <Check className="w-5 h-5 text-[#8B6F47]" />
                  <span className="text-[#8B6F47]">สัตวแพทย์ประจำ</span>
                </div>
              </div>
              <div className="flex gap-4">
                <Button className="bg-[#8B6F47] hover:bg-[#6F5638] text-white">
                  เริ่มจองตอนนี้
                </Button>
                <Button variant="outline" className="border-[#8B6F47] text-[#8B6F47] hover:bg-[#F5EFE7]">
                  ดูทัวร์เสมือนจริง
                </Button>
              </div>
            </div>
            <div className="relative">
              <div className="rounded-2xl overflow-hidden shadow-xl">
                <ImageWithFallback
                  src="https://images.unsplash.com/photo-1672764788664-9f5844477a0f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjYXQlMjBob3RlbCUyMGx1eHVyeXxlbnwxfHx8fDE3NjI0ODQwMDB8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
                  alt="Cat Hotel"
                  className="w-full h-[500px] object-cover"
                />
              </div>
              {/* Floating Card */}
              <div className="absolute bottom-4 right-4 bg-white p-4 rounded-lg shadow-lg">
                <div className="flex items-center gap-2 mb-2">
                  <Star className="w-5 h-5 text-yellow-500 fill-yellow-500" />
                  <span className="text-[#8B6F47]">4.9/5.0</span>
                </div>
                <p className="text-sm text-[#A68A64]">จากรีวิว 500+ ครอบครัว</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-12 bg-[#8B6F47]">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center text-white">
            <div>
              <div className="mb-2">500+</div>
              <div className="text-sm text-white/80">ลูกค้าที่ไว้วางใจ</div>
            </div>
            <div>
              <div className="mb-2">10+</div>
              <div className="text-sm text-white/80">ปีของประสบการณ์</div>
            </div>
            <div>
              <div className="mb-2">24/7</div>
              <div className="text-sm text-white/80">บริการตลอดเวลา</div>
            </div>
            <div>
              <div className="mb-2">100%</div>
              <div className="text-sm text-white/80">ความพึงพอใจ</div>
            </div>
          </div>
        </div>
      </section>

      {/* Rooms Section - Grid Layout */}
      <section id="rooms" className="py-20">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-[#8B6F47] mb-4">ห้องพักที่เหมาะกับน้องๆ</h2>
            <p className="text-[#A68A64] max-w-2xl mx-auto">
              ทุกห้องได้รับการออกแบบมาเพื่อความสะดวกสบายและความปลอดภัยสูงสุด
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {/* Standard Room */}
            <Card className="overflow-hidden border-[#E8DCC8] bg-white hover:shadow-xl transition-shadow">
              <div className="h-48 overflow-hidden">
                <ImageWithFallback
                  src="https://images.unsplash.com/photo-1690335466277-7968a05daa74?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjYXQlMjByZWxheGluZ3xlbnwxfHx8fDE3NjI0NDU3ODZ8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
                  alt="Standard Room"
                  className="w-full h-full object-cover hover:scale-110 transition-transform duration-300"
                />
              </div>
              <div className="p-6">
                <Badge className="bg-[#F5EFE7] text-[#8B6F47] mb-3">ยอดนิยม</Badge>
                <h3 className="text-[#8B6F47] mb-2">ห้องสแตนดาร์ด</h3>
                <p className="text-[#A68A64] text-sm mb-4">
                  เหมาะสำหรับแมว 1 ตัว พื้นที่ 2x3 เมตร
                </p>
                <ul className="space-y-2 mb-4">
                  <li className="flex items-center gap-2 text-sm text-[#A68A64]">
                    <Check className="w-4 h-4 text-[#8B6F47]" />
                    กระบะทราย Premium
                  </li>
                  <li className="flex items-center gap-2 text-sm text-[#A68A64]">
                    <Check className="w-4 h-4 text-[#8B6F47]" />
                    ต้นไม้แมว
                  </li>
                  <li className="flex items-center gap-2 text-sm text-[#A68A64]">
                    <Check className="w-4 h-4 text-[#8B6F47]" />
                    กล้องวงจรปิด
                  </li>
                </ul>
                <div className="flex items-center justify-between">
                  <div>
                    <span className="text-[#8B6F47]">฿350</span>
                    <span className="text-sm text-[#A68A64]">/วัน</span>
                  </div>
                  <Button className="bg-[#8B6F47] hover:bg-[#6F5638] text-white">
                    จอง
                  </Button>
                </div>
              </div>
            </Card>

            {/* Deluxe Room */}
            <Card className="overflow-hidden border-[#E8DCC8] bg-white hover:shadow-xl transition-shadow relative">
              <Badge className="absolute top-4 right-4 bg-[#8B6F47] text-white z-10">
                แนะนำ
              </Badge>
              <div className="h-48 overflow-hidden">
                <ImageWithFallback
                  src="https://images.unsplash.com/photo-1638826595775-e2eae86cda8e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjYXQlMjBwbGF5aW5nfGVufDF8fHx8MTc2MjQxNjU5OXww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
                  alt="Deluxe Room"
                  className="w-full h-full object-cover hover:scale-110 transition-transform duration-300"
                />
              </div>
              <div className="p-6">
                <h3 className="text-[#8B6F47] mb-2">ห้องดีลักซ์</h3>
                <p className="text-[#A68A64] text-sm mb-4">
                  เหมาะสำหรับแมว 1-2 ตัว พื้นที่ 3x4 เมตร
                </p>
                <ul className="space-y-2 mb-4">
                  <li className="flex items-center gap-2 text-sm text-[#A68A64]">
                    <Check className="w-4 h-4 text-[#8B6F47]" />
                    ทุกอย่างในห้องสแตนดาร์ด
                  </li>
                  <li className="flex items-center gap-2 text-sm text-[#A68A64]">
                    <Check className="w-4 h-4 text-[#8B6F47]" />
                    พื้นที่เล่นส่วนตัว
                  </li>
                  <li className="flex items-center gap-2 text-sm text-[#A68A64]">
                    <Check className="w-4 h-4 text-[#8B6F47]" />
                    หน้าต่างวิวสวน
                  </li>
                </ul>
                <div className="flex items-center justify-between">
                  <div>
                    <span className="text-[#8B6F47]">฿650</span>
                    <span className="text-sm text-[#A68A64]">/วัน</span>
                  </div>
                  <Button className="bg-[#8B6F47] hover:bg-[#6F5638] text-white">
                    จอง
                  </Button>
                </div>
              </div>
            </Card>

            {/* Suite Room */}
            <Card className="overflow-hidden border-[#E8DCC8] bg-white hover:shadow-xl transition-shadow">
              <div className="h-48 overflow-hidden">
                <ImageWithFallback
                  src="https://images.unsplash.com/photo-1579101324336-b71150dc9378?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2Rlcm4lMjBpbnRlcmlvciUyMGJlaWdlfGVufDF8fHx8MTc2MjQ4NDAwMXww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
                  alt="Suite Room"
                  className="w-full h-full object-cover hover:scale-110 transition-transform duration-300"
                />
              </div>
              <div className="p-6">
                <Badge className="bg-[#8B6F47] text-white mb-3">Premium</Badge>
                <h3 className="text-[#8B6F47] mb-2">ห้องสวีท</h3>
                <p className="text-[#A68A64] text-sm mb-4">
                  เหมาะสำหรับแมว 2-3 ตัว พื้นที่ 4x5 เมตร
                </p>
                <ul className="space-y-2 mb-4">
                  <li className="flex items-center gap-2 text-sm text-[#A68A64]">
                    <Check className="w-4 h-4 text-[#8B6F47]" />
                    ทุกอย่างในห้องดีลักซ์
                  </li>
                  <li className="flex items-center gap-2 text-sm text-[#A68A64]">
                    <Check className="w-4 h-4 text-[#8B6F47]" />
                    ห้องนอนแยก + พื้นที่เล่น
                  </li>
                  <li className="flex items-center gap-2 text-sm text-[#A68A64]">
                    <Check className="w-4 h-4 text-[#8B6F47]" />
                    บริการ VIP
                  </li>
                </ul>
                <div className="flex items-center justify-between">
                  <div>
                    <span className="text-[#8B6F47]">฿950</span>
                    <span className="text-sm text-[#A68A64]">/วัน</span>
                  </div>
                  <Button className="bg-[#8B6F47] hover:bg-[#6F5638] text-white">
                    จอง
                  </Button>
                </div>
              </div>
            </Card>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-[#8B6F47] mb-4">บริการพิเศษ</h2>
            <p className="text-[#A68A64] max-w-2xl mx-auto">
              เพิ่มความสุขให้น้องๆด้วยบริการเสริมของเรา
            </p>
          </div>

          <div className="grid md:grid-cols-4 gap-6">
            <Card className="p-6 text-center bg-[#FAF8F5] border-[#E8DCC8] hover:shadow-lg transition-shadow">
              <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center mx-auto mb-4">
                <Heart className="w-8 h-8 text-[#8B6F47]" />
              </div>
              <h3 className="text-[#8B6F47] mb-2">บริการอาบน้ำ</h3>
              <p className="text-[#A68A64] text-sm mb-3">
                อาบน้ำพร้อมแปรงขน
              </p>
              <span className="text-[#8B6F47]">฿250</span>
            </Card>

            <Card className="p-6 text-center bg-[#FAF8F5] border-[#E8DCC8] hover:shadow-lg transition-shadow">
              <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center mx-auto mb-4">
                <Shield className="w-8 h-8 text-[#8B6F47]" />
              </div>
              <h3 className="text-[#8B6F47] mb-2">ตรวจสุขภาพ</h3>
              <p className="text-[#A68A64] text-sm mb-3">
                โดยสัตวแพทย์
              </p>
              <span className="text-[#8B6F47]">฿500</span>
            </Card>

            <Card className="p-6 text-center bg-[#FAF8F5] border-[#E8DCC8] hover:shadow-lg transition-shadow">
              <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center mx-auto mb-4">
                <Cat className="w-8 h-8 text-[#8B6F47]" />
              </div>
              <h3 className="text-[#8B6F47] mb-2">เล่นกับน้อง</h3>
              <p className="text-[#A68A64] text-sm mb-3">
                เล่นพิเศษ 1 ชั่วโมง
              </p>
              <span className="text-[#8B6F47]">฿150</span>
            </Card>

            <Card className="p-6 text-center bg-[#FAF8F5] border-[#E8DCC8] hover:shadow-lg transition-shadow">
              <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center mx-auto mb-4">
                <Calendar className="w-8 h-8 text-[#8B6F47]" />
              </div>
              <h3 className="text-[#8B6F47] mb-2">รับส่งถึงบ้าน</h3>
              <p className="text-[#A68A64] text-sm mb-3">
                ในเขตใกล้เคียง
              </p>
              <span className="text-[#8B6F47]">฿300</span>
            </Card>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-[#8B6F47] text-white">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-white mb-4">พร้อมที่จะให้น้องได้พักผ่อนแล้วหรือยัง?</h2>
          <p className="text-white/80 mb-8 max-w-2xl mx-auto">
            จองห้องพักสำหรับเจ้าขนปุยของคุณตอนนี้ และรับส่วนลด 10% สำหรับการจองครั้งแรก
          </p>
          <div className="flex gap-4 justify-center">
            <Button className="bg-white text-[#8B6F47] hover:bg-white/90">
              <Calendar className="w-4 h-4 mr-2" />
              จองเลยตอนนี้
            </Button>
            <Button
              onClick={() => setLoginOpen(true)}
              variant="outline"
              className="border-white text-white hover:bg-white/10"
            >
              สร้างบัญชี
            </Button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-[#2C2416] text-white py-12">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-4 gap-8 mb-8">
            <div>
              <div className="flex items-center gap-2 mb-4">
                <div className="w-10 h-10 bg-[#8B6F47] rounded-full flex items-center justify-center">
                  <Cat className="w-5 h-5 text-white" />
                </div>
                <span>Kuma Cat Hotel</span>
              </div>
              <p className="text-sm text-white/60">
                โรงแรมแมวที่คุณไว้วางใจมากที่สุด
              </p>
            </div>
            <div>
              <h4 className="mb-4">เมนูหลัก</h4>
              <ul className="space-y-2 text-sm text-white/60">
                <li><a href="#home">หน้าแรก</a></li>
                <li><a href="#rooms">ห้องพัก</a></li>
                <li><a href="#services">บริการ</a></li>
                <li><a href="#contact">ติดต่อ</a></li>
              </ul>
            </div>
            <div>
              <h4 className="mb-4">บริการ</h4>
              <ul className="space-y-2 text-sm text-white/60">
                <li>ดูแลระยะสั้น</li>
                <li>ดูแลระยะยาว</li>
                <li>บริการอาบน้ำ</li>
                <li>ตรวจสุขภาพ</li>
              </ul>
            </div>
            <div>
              <h4 className="mb-4">ติดต่อเรา</h4>
              <ul className="space-y-2 text-sm text-white/60">
                <li>02-XXX-XXXX</li>
                <li>info@everydaycathotel.com</li>
                <li>กรุงเทพมหานคร</li>
              </ul>
            </div>
          </div>
          <div className="border-t border-white/10 pt-8 text-center text-sm text-white/40">
            © 2025 Kuma Cat Hotel. All rights reserved.
          </div>
        </div>
      </footer>

      <LoginDialog open={loginOpen} onOpenChange={setLoginOpen} onSwitchToRegister={handleSwitchToRegister} />
      <RegisterDialog open={registerOpen} onOpenChange={setRegisterOpen} onSwitchToLogin={handleSwitchToLogin} />
    </div>
  );
}