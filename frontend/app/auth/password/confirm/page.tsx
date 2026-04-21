"use client"
import { useForm, SubmitHandler } from "react-hook-form"
import { Input } from "@base-ui/react"
import { useState } from "react"
import {
    InputOTP,
    InputOTPSeparator,
    InputOTPGroup,
    InputOTPSlot
} from "@/components/ui/input-otp"


type PasswordConfrim = {
    otppassword: string,
    newpassword: string
}

export default function ConfirmPasswordReset() {
    const [isVerfied, setIsVerified] = useState(false)

    const {
        handleSubmit,
        formState,
        register,
        watch
    } = useForm<PasswordConfrim>();

    const onSubmit: SubmitHandler<PasswordConfrim> = (data => console.log(data))

    return (
        <div className="min-h-screen w-full flex items-center justify-center bg-gray p-4">
            <div className="w-full max-w-md bg-dark-brown rounded-3xl shadow-2xl shadow-slate-200/50 p-10 border border-slate-100">

                {/* Header Section */}
                <div className="text-center mb-10">
                    <h2 className="text-4xl font-bold text-white tracking-wide">Verify Account</h2>
                    <p className="text-white mt-2 text-md">We've sent an 8-digit code to your device.</p>
                </div>

                <form onSubmit={handleSubmit(onSubmit)} className="space-y-8">

                    {/* OTP Section - Centered */}
                    <div className="flex flex-col items-center gap-3">
                        <label className="text-md font-semibold  tracking-tight text-white">Enter OTP Code</label>
                        <div className="scale-80 lg:scale-100"> {/* Scaled up for better touch targets */}
                            <InputOTP maxLength={8} {...register("otppassword", { required: true })}>
                                <InputOTPGroup className="gap-2">
                                    <InputOTPSlot index={0} className="rounded-md border-white text-black bg-white" />
                                    <InputOTPSlot index={1} className="rounded-md border-white text-black bg-white" />
                                </InputOTPGroup>
                                <InputOTPSeparator className="text-slate-300" />
                                <InputOTPGroup className="gap-2">
                                    <InputOTPSlot index={2} className="rounded-md border-white text-black bg-white" />
                                    <InputOTPSlot index={3} className="rounded-md border-white text-black bg-white" />
                                </InputOTPGroup>
                                <InputOTPSeparator className="text-slate-300" />
                                <InputOTPGroup className="gap-2">
                                    <InputOTPSlot index={4} className="rounded-md border-white text-black bg-white" />
                                    <InputOTPSlot index={5} className="rounded-md border-white text-black bg-white" />
                                </InputOTPGroup>
                                <InputOTPSeparator className="text-slate-300" />
                                <InputOTPGroup className="gap-2">
                                    <InputOTPSlot index={6} className="rounded-md border-white text-black bg-white" />
                                    <InputOTPSlot index={7} className="rounded-md border-white text-black bg-white" />
                                </InputOTPGroup>
                            </InputOTP>
                        </div>
                            <p className="text-white mt-3 text-lg">
                                OTP pin <span className={isVerfied ? "text-green-600" : "text-red-400"}>incorrect</span>
                            </p>
                    </div>

                    {/* New Pin Input */}
                    <div className="space-y-2">
                        <label className="block text-md font-semibold text-white">New Security Pin</label>
                        <input
                            type="password"
                            {...register("newpassword", { required: true })}
                            placeholder="Enter 4-digit pin"
                            className="w-full px-4 py-3 bg-white border border-slate-200 rounded-md outline-none"
                        />
                    </div>

                    {/* Action Buttons */}
                    <div className="flex flex-col gap-3 pt-4">
                        <button
                            type="submit"
                            className="w-full bg-green-500 rounded-md py-3 text-white font-bold"
                        >
                            Update Password
                        </button>

                        <button
                            type="button"
                            className="w-full bg-white hover:bg-gay-400 text-slate-500 font-semibold py-2 rounded-md"
                        >
                            Cancel
                        </button>
                    </div>

                </form>
            </div>
        </div>
    )
}