"use client"

import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { ChangeEvent, ChangeEventHandler, useState } from "react"
import {
    Field,
    FieldDescription,
    FieldGroup,
    FieldLabel,
    FieldSeparator,
} from "@/components/ui/field"
import { Input } from "@/components/ui/input"
import { useForm, SubmitHandler } from "react-hook-form"
import axios from "axios"

type UserSignUp = {
    email: string,
    password: string
}

export default function LoginForm({
    className,
    ...props
}: React.ComponentProps<"div">) {

    const [check, setIsChecked] = useState<boolean>(false)

    const {
        watch,
        register,
        handleSubmit,
        formState
    } = useForm<UserSignUp>();

    const onSubmit: SubmitHandler<UserSignUp> = (async(data) => await axios.post("http://localhost:8000/auth/headless/browser/v1/auth/login", {data}))
    return (
        <div className="min-h-screen w-full flex items-center justify-center bg-zinc-100 p-4">
            <div className="flex flex-col md:flex-row w-full max-w-5xl bg-dark-brown rounded-md overflow-hidden min-h-[600px]">
                <div className="hidden md:flex md:w-1/2 bg-white items-center justify-center">
                    <img
                        src="/django-auth2.jpeg" 
                        alt="Auth UI"
                        className="max-w-full h-full object-cover"
                    />
                </div>

                <div className="w-full md:w-1/2 p-8 md:p-12 flex flex-col justify-center">
                    <div className="text-center mb-8">
                        <h2 className="text-4xl font-bold text-white">Welcome Back</h2>
                        <p className="text-white text-sm mt-2">Secure Aegis Login</p>
                    </div>

                    <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
                        <div className="space-y-1">
                            <label className="text-xs font-medium text-zinc-300 uppercase">Email</label>
                            <input
                                {...register("email", { required: true })}
                                type="email"
                                placeholder="name@company.com"
                                className="w-full px-4 py-3 bg-white border border-zinc-700 text-black rounded-sm outline-none"
                            />
                        </div>

                        <div className="space-y-1">
                            <label className="text-xs font-medium text-zinc-300 uppercase">Password</label>
                            <input
                                {...register("password", { required: true })}
                                type="password"
                                placeholder="••••••••"
                                className="w-full px-4 py-3 bg-white border border-zinc-700 text-black rounded-sm outline-none"
                            />
                        </div>

                        <button
                            type="submit"
                            className="w-full bg-green-400 hover:bg-green-700 text-white font-bold py-3.5 rounded-sm"
                        >
                            Sign In
                        </button>
                    </form>
                </div>
            </div>
        </div>
    )
}
