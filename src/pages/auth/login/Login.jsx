// What to name?
import { Link } from "react-router-dom"
import { useState } from "react";

// Ikon dari lucide-react
import { User, Eye, EyeClosed, Check } from "lucide-react"

// Gambar
import authImage from "../../../assets/authImage.png"

// Local component khusus untuk halaman auth
import AuthSubmit from "../../../components/localComponent/auth/AuthSubmit.jsx";
import Divider from "../../../components/localComponent/auth/Divider.jsx";

import useLoginForms from "../../../hooks/auth/useLoginForms.js";

function Login(){
    const { register, errors, isSubmitting, handleSubmit } = useLoginForms({});
    const [showPassword, setShowPassword] = useState(false);

    return(
    <div className="min-h-screen grid grid-cols-1 md:grid-cols-5">
        {/* Gambar */}
        <div className="hidden md:block relative md:col-span-2">
            <img src={authImage} alt="Ilustrasi auth" className="w-140 h-full object-cover"/>
        </div>
        {/* Form Login */}
        <div className="flex items-center justify-center p-7 bg-white md:col-span-3">
            <div className="w-full max-w-md space-y-4 text-center">
                <div>
                    <h1 className="text-3xl font-bold text-orange-500 pb-8 font-">Login</h1>
                    <h3 className="text-3xl font-bold mt-2">Selamat Datang Kembali!</h3>
                    <p className="font-semibold m-1">Masuk untuk melanjutkan ke akun Anda</p>
                </div>
                <form noValidate onSubmit={handleSubmit} className="space-y-6">
                    {/* Email atau Username */}
                    <div>
                        <div className={`flex items-stretch border rounded-lg overflow-hidden focus-within:ring-2 ${
                            errors.identity
                                ? 'border-red-500 focus-within:ring-red-400'
                                : 'border-gray-200 focus-within:ring-orange-400'
                            }`}>
                            <div className="flex items-center justify-center px-4 bg-orange-50 text-orange-500">
                                <User/>
                            </div>
                            <input type="text" placeholder="Email atau Username" {...register('identity')} className="w-full px-4 py-2 rounded-lg focus:outline-none"/>
                        </div>
                        {errors.identity && (<p className="text-red-600 text-sm mt-1 text-left">{errors.identity.message}</p>)}
                    </div>

                    {/* Password */}
                    <div>
                        <div className={`flex items-stretch border rounded-lg overflow-hidden focus-within:ring-2 ${
                            errors.password
                                ? 'border-red-500 focus-within:ring-red-400'
                                : 'border-gray-200 focus-within:ring-orange-400'
                        }`}>
                            <div className="flex items-center justify-center px-4 bg-orange-50 text-orange-500">
                                <User/>
                            </div>
                            <input type={showPassword ? 'text' : 'password'} placeholder="Password" {...register('password')} className="w-full px-4 py-2 rounded-lg focus:outline-none"/>
                            <button type="button" onClick={() => setShowPassword(!showPassword)} className="px-3.5 text-gray-700 hover:text-black transition cursor-pointer">
                                {showPassword ? <EyeClosed/> : <Eye/>}
                            </button>
                        </div>
                        {errors.password && (<p className="text-red-600 text-sm mt-1 text-left">{errors.password.message}</p>)}
                    </div>

                    {/* Remember password? */}
                    <div className="flex justify-between">
                        <label className="flex items-center gap-2.5 text-sm text-gray-800 cursor-pointer select-none">
                            <div className="relative flex items-center">
                                <input type="checkbox" className="peer sr-only"/>
                                <div className="size-5 rounded-md border-[1.5px] border-gray-300 bg-white flex items-center justify-center transition peer-checked:bg-orange-500 peer-checked:border-orange-500 peer-checked:[&_svg]:opacity-100 peer-focus-visible:ring-2 peer-focus-visible:ring-orange-400">
                                    <Check className="text-white opacity-0 transition"/>
                                </div>
                            </div>
                            <span>Ingat saya</span>
                        </label>
                    </div>

                    {/* Tombol Submit */}
                    <AuthSubmit type="submit" disabled={isSubmitting}>{isSubmitting ? 'Loading..' : 'Masuk'}</AuthSubmit>
                </form>
                {/* Divider */}
                <Divider/>
                <span>Belum punya akun? <Link to="/register" className="text-orange-500 hover:underline transition">Daftar Sekarang</Link></span>
            </div>
        </div>
    </div>
    )
}

export default Login