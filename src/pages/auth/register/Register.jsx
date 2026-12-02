// ??
import { Link } from "react-router-dom"
import { useState } from "react";

// Ikon dari lucide-react
import { User, Mail, Lock, Eye, EyeClosed } from "lucide-react"

// Gambar
import authImage from "../../../assets/authImage.png"

// Local component khusus untuk halaman auth
import AuthSubmit from "../../../components/localComponent/auth/AuthSubmit.jsx";
import Divider from "../../../components/localComponent/auth/Divider.jsx";

import useRegisterForms from "../../../hooks/auth/useRegisterForms.js";

function Register(){
    const { register, errors, isSubmitting, handleSubmit } = useRegisterForms({});
    const [showPassword, setShowPassword] = useState(false);

    return(
        <div className="min-h-screen grid grid-cols-1 md:grid-cols-5">
            {/* Gambar */}
            <div className="hidden md:block relative md:col-span-2">
                <img src={authImage} alt="Ilustrasi auth" className="w-140 h-full object-cover"/>
            </div>
            {/* Form Register */}
            <div className="flex items-center justify-center p-7 bg-white md:col-span-3">
                <div className="w-full max-w-md space-y-4">
                    <div>
                        <h3 className="text-3xl font-bold mt-2">Daftar Akun</h3>
                        <p className="font-semibold m-1">Isi data dibawah ini untuk membuat akun baru.</p>
                    </div>
                    <form noValidate onSubmit={handleSubmit} className="space-y-6">
                        {/* Username */}
                        <div>
                            <label className="font-semibold">Username</label>
                            <div className={`flex items-stretch border rounded-lg overflow-hidden focus-within:ring-2 ${
                                errors.username
                                    ? 'border-red-500 focus-within:ring-red-400'
                                    : 'border-gray-200 focus-within:ring-orange-400'
                                }`}>
                                <div className="flex items-center justify-center px-4 bg-orange-50 text-orange-500">
                                    <User/>
                                </div>
                                <input type="text" placeholder="Masukkan username anda..." {...register('username')} className="w-full px-4 py-2 rounded-lg focus:outline-none"/>
                            </div>
                            {errors.username && (<p className="text-red-600 text-sm mt-1 text-left">{errors.username.message}</p>)}
                        </div>
                        
                        {/* Email */}
                        <div>
                            <label className="font-semibold">Email</label>
                            <div className={`flex items-stretch border rounded-lg overflow-hidden focus-within:ring-2 ${
                                errors.email
                                    ? 'border-red-500 focus-within:ring-red-400'
                                    : 'border-gray-200 focus-within:ring-orange-400'
                                }`}>
                                <div className="flex items-center justify-center px-4 bg-orange-50 text-orange-500">
                                    <Mail/>
                                </div>
                                <input type="email" placeholder="Masukkan email anda..." {...register('email')} className="w-full px-4 py-2 rounded-lg focus:outline-none"/>
                            </div>
                            {errors.email && (<p className="text-red-600 text-sm mt-1 text-left">{errors.email.message}</p>)}
                        </div>

                        {/* Password */}
                        <div>
                            <label className="font-semibold">Password</label>
                            <div className={`flex items-stretch border rounded-lg overflow-hidden focus-within:ring-2 ${
                                errors.password
                                    ? 'border-red-500 focus-within:ring-red-400'
                                    : 'border-gray-200 focus-within:ring-orange-400'
                                }`}>
                                <div className="flex items-center justify-center px-4 bg-orange-50 text-orange-500">
                                    <Lock/>
                                </div>
                                <input type={showPassword ? 'text' : 'password'} placeholder="Masukkan password anda..." {...register('password')} className="w-full px-4 py-2 rounded-lg focus:outline-none"/>
                                <button type="button" onClick={() => setShowPassword(!showPassword)} className="px-3.5 text-gray-700 hover:text-black transition cursor-pointer">
                                    {showPassword ? <EyeClosed/> : <Eye/>}
                                </button>
                            </div>
                            {errors.password && (<p className="text-red-600 text-sm mt-1 text-left">{errors.password.message}</p>)}
                        </div>

                        {/* Tombol Submit */}
                        <AuthSubmit type="submit" disabled={isSubmitting}>{isSubmitting ? 'Loading..' : 'Daftar Sekarang'}</AuthSubmit>
                    </form>
                    {/* Divider */}
                    <Divider/>
                    <div className="text-center">
                        <span>Sudah punya akun? <Link to="/login" className="text-orange-500 hover:underline transition">Masuk di sini</Link></span>
                    </div>
                    
                </div>
            </div>
        </div>
    )
}

export default Register