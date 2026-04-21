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

type ConfirmEmail = {
    otp: string
}

export default function ResetPassword() {

    const {
        watch,
        register,
        formState,
        handleSubmit
    } = useForm<ConfirmEmail>()

    const onSubmit: SubmitHandler<ConfirmEmail> = (data => console.log(data))

    return (
        <div className="min-h-screen w-full flex items-center justify-center bg-gray p-4">
            <div className="w-full max-w-md bg-dark-brown rounded-3xl shadow-2xl shadow-slate-200/50 p-10 border border-slate-100">
                <div className="text-center mb-10">
                    <h2 className="text-4xl font-extrabold text-white tracking-tight">Verify Email</h2>
                    <p className="text-white mt-2 text-sm leading-relaxed">
                        We've sent a verification code to <span className="font-semibold text-white">user@example.com</span>
                    </p>
                </div>

                <form onSubmit={handleSubmit(onSubmit)} className="space-y-8">

                    {/* OTP Section */}
                    <div className="flex flex-col items-center gap-4">
                        <label className="text-sm font-bold uppercase tracking-tight text-white">Verification Code</label>
                        <div className="scale-80 lg:scale-100 py-2">
                            <InputOTP maxLength={6} {...register("otp", { required: true })}>
                                <InputOTPGroup className="gap-2">
                                    <InputOTPSlot index={0} className="w-10 h-12 text-lg border-white bg-white" />
                                    <InputOTPSlot index={1} className="w-10 h-12 text-lg border-white bg-white" />
                                    <InputOTPSlot index={2} className="w-10 h-12 text-lg border-white bg-white" />
                                </InputOTPGroup>
                                <InputOTPSeparator className="text-slate-200" />
                                <InputOTPGroup className="gap-2">
                                    <InputOTPSlot index={3} className="w-10 h-12 text-lg border-white bg-white" />
                                    <InputOTPSlot index={4} className="w-10 h-12 text-lg border-white bg-white" />
                                    <InputOTPSlot index={5} className="w-10 h-12 text-lg border-white bg-white" />
                                </InputOTPGroup>
                            </InputOTP>
                        </div>
                    </div>

                    {/* Action Buttons */}
                    <div className="flex flex-col gap-4 pt-2">
                        <button
                            type="submit"
                            className="w-full bg-green-400 font-bold text-whit py-3 text-white rounded-md"
                        >
                            Confirm Account
                        </button>

                        <div className="text-center">
                            <p className="text-sm text-white">
                                Didn't receive the code?{' '}
                                <button
                                    type="button"
                                    className="text-white underline font-bold hover:underline underline-offset-4"
                                >
                                    Resend
                                </button>
                            </p>
                        </div>
                    </div>

                </form>

                {/* Footer Link */}
                <div className="mt-8 text-center  pt-6">
                    <button
                        type="button"
                        className="text-white text-sm font-medium hover:text-white"
                    >
                        ← Back to sign up
                    </button>
                </div>
            </div>
        </div>
    )
}
