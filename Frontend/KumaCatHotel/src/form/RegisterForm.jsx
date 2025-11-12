import { useState } from "react";
import { useForm } from "react-hook-form"
import { registerSchema } from "../shemas/registerSchema";
import { registerUser } from "../service/registerUser.service";
import { zodResolver } from '@hookform/resolvers/zod'
import { Button } from "../components/ui/button"
import { Label } from "../components/ui/label";
import { Input } from "../components/ui/input";


export function RegisterForm({ onSuccess, onSwitchToLogin}){
    const [apiError, setApiError] = useState(null)
    const [isSubmitting, setIsSubmitting] = useState(false)

    const {
        register,
        handleSubmit,
        formState: {errors, isValid}
    } = useForm({
        resolver: zodResolver(registerSchema),
        mode: 'onBlur'
    })
    // 1. ฟังก์ชันที่ถูกเรียกเมื่อ Validation ผ่าน
    const onSubmit = async (data) => {
        setIsSubmitting(true)
        setApiError(null)
        console.log("submit register")
        try {
            await registerUser(data)
            alert('ลงทะเบียนสำเร็จ!! กรุณาเข้าสู่ระบบ')
            onSuccess()
            onSwitchToLogin()
        } catch (error) {
            const errorMessage = error.message || "เกิดข้อผิดพลาดในการลงทะเบียน"
            setApiError(errorMessage)
            console.error('API ERROR!', error)
        } finally {
            setIsSubmitting(false)
        }
    }
   
    return (
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4 mt-4">
            {/* แสดง API Error (ถ้ามี) */}
            { apiError && (
                <div className="pt-2 pb-2 px-4 bg-red-100 border border-red-300 rounded-lg">
                    <p className="text-sm text-red-700 font-medium">❌ ข้อผิดพลาด: {apiError}</p>
                </div>
            )}
            <div className="grid grid-cols-2 gap-4">
                {/* First Name */}
                <div className="space-y-2">
                    <Label htmlFor="firstName" className="text-[#8B6F47]">ชื่อsssss</Label>
                    <Input id="firstName" type="text" placeholder="ชื่อ" {...register("firstName")} required />
                    {errors.firstName && <p className="text-xs text-red-500">{errors.firstName.message}</p>}
                </div>
                {/* Last Name */}
                <div className="space-y-2">
                    <Label htmlFor="lastName" className="text-[#8B6F47]">นามสกุล</Label>
                    <Input id="lastName" type="text" placeholder="นามสกุล" {...register("lastName")} required />
                    {errors.lastName && <p className="text-xs text-red-500">{errors.lastName.message}</p>}
                </div>
            </div>
            {/* Identity (Email/Phone) */}
            <div className="space-y-2">
                <Label htmlFor="identity" className="text-[#8B6F47]">อีเมล หรือ เบอร์โทรศัพท์</Label>
                <Input id="identity" type="text" placeholder="your@email.com หรือ 0XX-XXX-XXXX" {...register("identity")} required />
                {errors.identity && <p className="text-xs text-red-500">{errors.identity.message}</p>}
            </div>

            {/* Password */}
            <div className="space-y-2">
                <Label htmlFor="password" className="text-[#8B6F47]">รหัสผ่าน</Label>
                <Input id="password" type="password" placeholder="••••••••" {...register("password")} required />
                {errors.password && <p className="text-xs text-red-500">{errors.password.message}</p>}
            </div>

            {/* Confirm Password */}
            <div className="space-y-2">
                <Label htmlFor="confirmPassword" className="text-[#8B6F47]">ยืนยันรหัสผ่าน</Label>
                <Input id="confirmPassword" type="password" placeholder="••••••••" {...register("confirmPassword")} required />
                {errors.confirmPassword && <p className="text-xs text-red-500">{errors.confirmPassword.message}</p>}
                {/* Zod refine error สำหรับ confirmPassword จะอยู่ที่ errors.confirmPassword */}
            </div>
            {/* Address (อย่าลืมเพิ่ม Field นี้ตาม Zod Schema) */}
            <div className="space-y-2">
                <Label htmlFor="address" className="text-[#8B6F47]">ที่อยู่</Label>
                <Input id="address" type="text" placeholder="กรอกที่อยู่ปัจจุบัน" {...register("address")} required />
                {errors.address && <p className="text-xs text-red-500">{errors.address.message}</p>}
            </div>


            <Button type="submit" className="w-full bg-[#8B6F47] hover:bg-[#6F5638] text-white" disabled={isSubmitting}>
                {isSubmitting ? 'กำลังลงทะเบียน...' : 'สมัครสมาชิก'}
            </Button>

            <div className="text-center text-sm text-[#A68A64]">
                มีบัญชีอยู่แล้ว?{" "}
                <button
                    type="button"
                    onClick={onSwitchToLogin}
                    className="text-[#8B6F47] hover:underline"
                >
                    เข้าสู่ระบบ
                </button>
            </div>
        </form>
    )
}