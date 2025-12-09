"use client";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { signIn } from "next-auth/react";
import { useRouter, useSearchParams } from "next/navigation";

const Schema = z.object({
    emailOrUsername: z.string().min(1, "Required"),
    password: z.string().min(1, "Required"),
});
type FormData = z.infer<typeof Schema>;

export default function StudentLogin(){
    const router = useRouter();
    const search = useSearchParams();
    const next = search?.get("next") || null;

    const [showPw, setShowPw] = useState(false);
    const [serverErr, setServerErr] = useState<string | null>(null);

    const { register, handleSubmit, formState:{errors,isSubmitting} } = useForm<FormData>({
        resolver: zodResolver(Schema),
        mode: "onTouched",
    });

    const onSubmit = async (values: FormData) => {
        setServerErr(null);
        const res = await signIn("credentials", {
            emailOrUsername: values.emailOrUsername,
            password: values.password,
            redirect: false,
        });
        if (!res || res.error){ setServerErr("Invalid credentials or email not verified."); return; }
        router.push(next || "/student/dashboard");
    };

    const FieldError = ({ msg }: { msg?: string }) =>
        msg ? <p className="mt-1 text-sm text-red-700 flex items-center gap-1"><span className="h-4 w-4 grid place-items-center rounded-full bg-red-600 text-white text-[10px]">!</span>{msg}</p> : null;

    return (
        <div className="glass w-full max-w-md rounded-xl p-5 shadow-md">
            <h3 className="mb-1 text-lg font-semibold text-zinc-900">Student Login</h3>
            <p className="mb-4 text-sm text-zinc-700">Sign in with your email/username and password.</p>

            <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
                <div>
                    <label className="block text-sm font-medium mb-1 text-zinc-800">
                        Username or Email<span className="text-red-600">*</span>
                    </label>
                    <input
                        {...register("emailOrUsername")}
                        className={`w-full rounded-md border p-3 text-sm outline-none bg-white/90 ${
                            errors.emailOrUsername ? "border-red-500" : "border-zinc-300 focus:border-[--brand-600]"
                        }`}
                        placeholder="you@example.com"
                        autoComplete="username"
                    />
                    <FieldError msg={errors.emailOrUsername?.message}/>
                </div>

                <div>
                    <label className="block text-sm font-medium mb-1 text-zinc-800">
                        Password<span className="text-red-600">*</span>
                    </label>
                    <div className="relative">
                        <input
                            {...register("password")}
                            type={showPw ? "text" : "password"}
                            className={`w-full rounded-md border p-3 pr-12 text-sm outline-none bg-white/90 ${
                                errors.password ? "border-red-500" : "border-zinc-300 focus:border-[--brand-600]"
                            }`}
                            placeholder="••••••••"
                            autoComplete="current-password"
                        />
                        <button
                            type="button"
                            onClick={()=>setShowPw(s=>!s)}
                            className="absolute right-3 top-1/2 -translate-y-1/2 text-zinc-500 hover:text-zinc-700"
                            aria-label={showPw ? "Hide password" : "Show password"}
                        >{showPw ? "🙈" : "👁️"}</button>
                    </div>
                    <FieldError msg={errors.password?.message}/>
                </div>

                {serverErr && <p className="text-sm text-red-700">{serverErr}</p>}

                <button className="btn-primary w-full" disabled={isSubmitting}>
                    {isSubmitting ? "Signing in..." : "Sign In"}
                </button>
            </form>
        </div>
    );
}
