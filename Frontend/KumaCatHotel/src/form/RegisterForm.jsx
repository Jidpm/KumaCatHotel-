import { useState } from "react";
import { registerSchema } from "../shema/schema";
import { registerUser } from "../service/registerUser.service";
import { useForm } from "react-hook-form"
import { zodResolver } from '@hookform/resolvers/zod'
import { Button } from "../components/ui/button"
import { Label } from "../components/ui/label";
import { Input } from "../components/ui/input";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage,FormDescription, } from '@/components/ui/form';


export function RegisterForm({ onSuccess, onSwitchToLogin}){
    const [apiError, setApiError] = useState(null)
    const [isSubmitting, setIsSubmitting] = useState(false)

   
    const form= useForm({
        resolver: zodResolver(registerSchema),
        mode: 'onBlur'
    })
    // 1. ฟังก์ชันที่ถูกเรียกเมื่อ Validation ผ่าน
    const onSubmit = async (data) => {
        console.log('data', data)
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
        <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4 mt-4">
                
                {/* แสดง API Error (ถ้ามี) */}
                { apiError && (
                    <div className="pt-2 pb-2 px-4 bg-red-100 border border-red-300 rounded-lg">
                        <p className="text-sm text-red-700 font-medium">❌ ข้อผิดพลาด: {apiError}</p>
                    </div>
                )}

                <div className="grid grid-cols-2 gap-4">
                    {/* Field 1: First Name */}
                    <FormField
                        control={form.control}
                        name="firstName"
                        render={({ field }) => (
                            <FormItem className="space-y-2">
                                <FormLabel className="text-[#8B6F47]">ชื่อ</FormLabel>
                                <FormControl>
                                    <Input id="firstName" type="text" placeholder="ชื่อ" {...field} required />
                                </FormControl>
                                <FormMessage className="text-xs text-red-500" />
                            </FormItem>
                        )}
                    />
                    {/* Field 2: Last Name */}
                    <FormField
                        control={form.control}
                        name="lastName"
                        render={({ field }) => (
                            <FormItem className="space-y-2">
                                <FormLabel className="text-[#8B6F47]">นามสกุล</FormLabel>
                                <FormControl>
                                    <Input id="lastName" type="text" placeholder="นามสกุล" {...field} required />
                                </FormControl>
                                <FormMessage className="text-xs text-red-500" />
                            </FormItem>
                        )}
                    />
                </div>

                {/* Field 3: Email */}
                <FormField
                    control={form.control}
                    name="email"
                    render={({ field }) => (
                        <FormItem className="space-y-2">
                            <FormLabel className="text-[#8B6F47]">อีเมล</FormLabel>
                            <FormControl>
                                <Input id="email" type="text" placeholder="your@email.com" {...field} required />
                            </FormControl>
                            <FormMessage className="text-xs text-red-500" />
                        </FormItem>
                    )}
                />

                {/* Field 4: Password */}
                <FormField
                    control={form.control}
                    name="password"
                    render={({ field }) => (
                        <FormItem className="space-y-2">
                            <FormLabel className="text-[#8B6F47]">รหัสผ่าน</FormLabel>
                            <FormControl>
                                <Input id="password" type="password" placeholder="••••••••" {...field} required />
                            </FormControl>
                            <FormMessage className="text-xs text-red-500" />
                        </FormItem>
                    )}
                />

                {/* Field 5: Confirm Password */}
                <FormField
                    control={form.control}
                    name="confirmPassword"
                    render={({ field }) => (
                        <FormItem className="space-y-2">
                            <FormLabel className="text-[#8B6F47]">ยืนยันรหัสผ่าน</FormLabel>
                            <FormControl>
                                <Input id="confirmPassword" type="password" placeholder="••••••••" {...field} required />
                            </FormControl>
                            <FormMessage className="text-xs text-red-500" />
                        </FormItem>
                    )}
                />

                {/* Field 6: Address */}
                <FormField
                    control={form.control}
                    name="address"
                    render={({ field }) => (
                        <FormItem className="space-y-2">
                            <FormLabel className="text-[#8B6F47]">ที่อยู่</FormLabel>
                            <FormControl>
                                <Input id="address" type="text" placeholder="กรอกที่อยู่ปัจจุบัน" {...field} required />
                            </FormControl>
                            <FormMessage className="text-xs text-red-500" />
                        </FormItem>
                    )}
                />

                <Button 
                    type="submit" 
                    className="w-full bg-[#8B6F47] hover:bg-[#6F5638] text-white" 
                    disabled={isSubmitting}
                >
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
        </Form>
    );

    
}




