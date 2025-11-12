import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "./ui/dialog";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Label } from "./ui/label";
import { useState } from "react";
import { useForm } from "react-hook-form"

export function RegisterDialog({ open, onOpenChange, onSwitchToLogin }) {
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    password: "",
    confirmPassword: ""
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    
    // Validate passwords match
    if (formData.password !== formData.confirmPassword) {
      alert("รหัสผ่านไม่ตรงกัน กรุณาลองใหม่อีกครั้ง");
      return;
    }
    
    // Handle registration logic here
    console.log("Register:", formData);
    alert("สมัครสมาชิกสำเร็จ!");
    onOpenChange(false);
  };

  const handleChange = (field, value) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const handleSwitchToLogin = (e) => {
    e?.preventDefault();
    console.log("🔄 RegisterDialog: handleSwitchToLogin called");
    console.log("🔄 RegisterDialog: onSwitchToLogin exists?", !!onSwitchToLogin);
    if (onSwitchToLogin) {
      console.log("🔄 RegisterDialog: Calling onSwitchToLogin...");
      onSwitchToLogin();
    } else {
      console.error("❌ RegisterDialog: onSwitchToLogin is undefined!");
    }
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[500px] bg-white border-[#D4B896] max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="text-[#8B6F47]">สมัครสมาชิก</DialogTitle>
          <DialogDescription className="text-[#A68A64]">
            กรอกข้อมูลเพื่อสร้างบัญชีใหม่สำหรับการจองห้องพัก
          </DialogDescription>
        </DialogHeader>
        <form onSubmit={handleSubmit} className="space-y-4 mt-4">
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="firstName" className="text-[#8B6F47]">
                ชื่อ <span className="text-red-500">*</span>
              </Label>
              <Input
                id="firstName"
                type="text"
                placeholder="ชื่อ"
                value={formData.firstName}
                onChange={(e) => handleChange("firstName", e.target.value)}
                className="border-[#D4B896] focus:border-[#8B6F47] bg-[#FAF8F5]"
                required
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="lastName" className="text-[#8B6F47]">
                นามสกุล <span className="text-red-500">*</span>
              </Label>
              <Input
                id="lastName"
                type="text"
                placeholder="นามสกุล"
                value={formData.lastName}
                onChange={(e) => handleChange("lastName", e.target.value)}
                className="border-[#D4B896] focus:border-[#8B6F47] bg-[#FAF8F5]"
                required
              />
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="email" className="text-[#8B6F47]">
              อีเมล <span className="text-red-500">*</span>
            </Label>
            <Input
              id="email"
              type="email"
              placeholder="your@email.com"
              value={formData.email}
              onChange={(e) => handleChange("email", e.target.value)}
              className="border-[#D4B896] focus:border-[#8B6F47] bg-[#FAF8F5]"
              required
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="phone" className="text-[#8B6F47]">
              เบอร์โทรศัพท์ <span className="text-red-500">*</span>
            </Label>
            <Input
              id="phone"
              type="tel"
              placeholder="0XX-XXX-XXXX"
              value={formData.phone}
              onChange={(e) => handleChange("phone", e.target.value)}
              className="border-[#D4B896] focus:border-[#8B6F47] bg-[#FAF8F5]"
              required
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="password" className="text-[#8B6F47]">
              รหัสผ่าน <span className="text-red-500">*</span>
            </Label>
            <Input
              id="password"
              type="password"
              placeholder="••••••••"
              value={formData.password}
              onChange={(e) => handleChange("password", e.target.value)}
              className="border-[#D4B896] focus:border-[#8B6F47] bg-[#FAF8F5]"
              required
              minLength={6}
            />
            <p className="text-xs text-[#A68A64]">รหัสผ่านต้องมีอย่างน้อย 6 ตัวอักษร</p>
          </div>

          <div className="space-y-2">
            <Label htmlFor="confirmPassword" className="text-[#8B6F47]">
              ยืนยันรหัสผ่าน <span className="text-red-500">*</span>
            </Label>
            <Input
              id="confirmPassword"
              type="password"
              placeholder="••••••••"
              value={formData.confirmPassword}
              onChange={(e) => handleChange("confirmPassword", e.target.value)}
              className="border-[#D4B896] focus:border-[#8B6F47] bg-[#FAF8F5]"
              required
              minLength={6}
            />
          </div>

          <div className="pt-2 pb-2 px-4 bg-[#FAF8F5] rounded-lg border border-[#E8DCC8]">
            <p className="text-xs text-[#A68A64]">
              <span className="text-[#8B6F47]">📋 หมายเหตุ:</span> ข้อมูลของคุณจะถูกเก็บรักษาอย่างปลอดภัย 
              และใช้เพื่อวัตถุประสงค์ในการจองห้องพักเท่านั้น
            </p>
          </div>

          <Button
            type="submit"
            className="w-full bg-[#8B6F47] hover:bg-[#6F5638] text-white"
          >
            สมัครสมาชิก
          </Button>

          <div className="text-center text-sm text-[#A68A64]">
            มีบัญชีอยู่แล้ว?{" "}
            <button
              type="button"
              onClick={handleSwitchToLogin}
              className="text-[#8B6F47] hover:underline"
            >
              เข้าสู่ระบบ
            </button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
}


