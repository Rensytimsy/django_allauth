"use client"
import { SubmitHandler, useForm } from "react-hook-form"
import { signUp } from "@/lib/allauth"

type SignUp = {
    email: string,
    password1: string,
    password2: string
}

export default function SignUpPage() {

    const {
        register,
        watch,
        formState,
        handleSubmit
    } = useForm<SignUp>()

    
    const onSubmit: SubmitHandler<SignUp> = (data => {
        const {email, password1} = data;
        signUp({email, password1}).then((content) => console.log(content)).then((error) => console.log(error))
    })

    return (
        <div className="min-h-screen w-full flex items-center justify-center bg-gray p-4 md:p-8">

            {/* Main Container Card */}
            <div className="flex flex-col md:flex-row w-full max-w-6xl bg-dark-brown rounded-md overflow-hidden shadow-2xl min-h-[700px]">

                {/* Left Column: Brand & Image */}
                <div className="hidden md:flex md:w-1/2 bg-white relative items-center justify-center p-12 overflow-hidden">
                    <div className="relative z-10 text-center">
                        <img
                            src="../django-auth.png"
                            alt="Aegis Security Banner"
                            className="w-full max-w-md h-auto object-contain rounded-md"
                        />
                        <div className="mt-8">
                            <h1 className="text-2xl font-bold text-black tracking-tight">Join the Network</h1>
                            <p className="text-black mt-2 max-w-xs mx-auto">Enterprise-grade multi-factor authentication, simplified for everyone.</p>
                        </div>
                    </div>
                </div>

                {/* Right Column: Signup Form */}
                <div className="w-full md:w-1/2 p-8 md:p-16 flex flex-col justify-center bg-[#3e2723]">

                    <div className="mb-10 text-center md:text-left">
                        <h2 className="text-4xl font-black text-white tracking-tight">Create Account</h2>
                        <p className="text-zinc-400 mt-3">Start securing your digital identity today.</p>
                    </div>

                    <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">

                        {/* Email Field */}
                        <div className="space-y-2">
                            <label className="text-xs font-bold text-white mb-2 uppercase tracking-tight outline-none">Email Address</label>
                            <input
                                type="email"
                                {...register("email", { required: true })}
                                placeholder="name@company.com"
                                className="w-full px-5 py-4 bg-white text-black rounded-sm outline-none"
                            />
                        </div>

                        {/* Password Field 1 */}
                        <div className="space-y-2">
                            <label className="text-xs font-bold text-white mb-2 uppercase tracking-tight outline-none">Choose Password</label>
                            <input
                                type="password"
                                {...register("password1", { required: true })}
                                placeholder="••••••••"
                                className="w-full px-5 py-4 bg-white text-black rounded-sm outline-none"
                            />
                        </div>

                        {/* Password Field 2 (Confirm) */}
                        <div className="space-y-2">
                            <label className="text-xs font-bold text-white mb-2 uppercase tracking-tight outline-none">Confirm Password</label>
                            <input
                                type="password"
                                {...register("password2", { required: true })}
                                placeholder="••••••••"
                                className="w-full px-5 py-4 bg-white text-black rounded-sm outline-none"
                            />
                        </div>

                        {/* Submit Section */}
                        <div className="pt-4">
                            {/* Button: Glow/Shadows Removed */}
                            <button className="w-full bg-green-400 text-white font-black py-4 rounded-md flex items-center justify-center">
                                Create Account
                            </button>

                            <p className="text-center text-zinc-500 text-sm mt-8">
                                Already have an account?{' '}
                                <a href="/auth/signin" className="text-blue-400 font-bold hover:underline transition-colors">
                                    Log In
                                </a>
                            </p>
                        </div>

                    </form>
                </div>
            </div>
        </div>
    )
}