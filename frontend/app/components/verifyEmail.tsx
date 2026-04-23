"use client"
import { useForm, SubmitHandler } from "react-hook-form"
import axios from "axios"
import { getSessionToken, getSessions } from "@/lib/allauth"

type EmailConfirm = {
    email: string
}

export default function VerifyEmail({ email_key }: { email_key: string }) {

    const {
        watch,
        register,
        handleSubmit
    } = useForm<EmailConfirm>();

    const onSubmit: SubmitHandler<EmailConfirm> = async () => {
        // 1. initialize session
        await axios.get(
            "http://localhost:8000/_headless/browser/v1/auth/session",
            { withCredentials: true }
        );

        // 2. verify email (NO CSRF HEADER)
        const response = await axios.post(
            `${process.env.NEXT_PUBLIC_BACKEND_URL}/_headless/browser/v1/auth/email/verify`,
            { key: email_key },
            {
                // headers: {
                //     "X-Csrftoken" : "vrQX28RSRSrvqzJmSF1Hog6V1yQCcnSZ"
                // },
                withCredentials: true
            }
        );
        console.log(getSessions())
        console.log(response.data);
    };

    return (
        <div className="min-h-screen w-full flex items-center justify-center bg-slate-50 p-4">
            <div className="max-w-md w-full bg-dark-brown rounded-2xl shadow-xl p-8 text-center border border-slate-100">
                {/* Icon/Visual Element */}
                <div className="mx-auto flex items-center justify-center h-16 w-16 rounded-full mb-6">
                    <svg className="h-8 w-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                    </svg>
                </div>

                <h2 className="text-2xl font-bold text-white mb-2">
                    Verify your email
                </h2>

                <p className="text-white mb-8">
                    You're almost there! Click the button below to confirm your email address and activate your account.
                </p>

                <button
                    onClick={() => onSubmit()}
                    className="w-full bg-green hover:bg-gray hover:text-black text-white font-semibold py-3 px-6 rounded-sm ">
                    Confirm Email Address
                </button>

                <p className="mt-6 text-sm text-white">
                    If you didn't request this, you can safely ignore this email.
                </p>
            </div>
        </div>
    )
}