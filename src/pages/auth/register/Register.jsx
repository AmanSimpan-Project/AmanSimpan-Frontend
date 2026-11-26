import { User, Mail, Lock, Eye, EyeClosed } from "lucide-react"
import { useState } from "react";

import authImage from "../../../assets/authImage.png"

import AuthSubmit from "../../../components/localComponent/auth/AuthSubmit";
import Divider from "../../../components/localComponent/auth/Divider";

function Register(){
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
                    <form className="space-y-6">
                        {/* Username */}
                        <div>
                            <label className="font-semibold">Username</label>
                            <div className="flex items-stretch border border-gray-200 rounded-lg overflow-hidden focus-within:ring-2 focus-within:ring-orange-400">
                                <div className="flex items-center justify-center px-4 bg-orange-50 text-orange-500">
                                    <User/>
                                </div>
                                <input type="text" placeholder="Masukkan username anda..." className="w-full px-4 py-2 rounded-lg focus:outline-none"/>
                            </div>
                        </div>
                        
                        {/* Email */}
                        <div>
                            <label className="font-semibold">Email</label>
                            <div className="flex items-stretch border border-gray-200 rounded-lg overflow-hidden focus-within:ring-2 focus-within:ring-orange-400">
                                <div className="flex items-center justify-center px-4 bg-orange-50 text-orange-500">
                                    <Mail/>
                                </div>
                                <input type="email" placeholder="Masukkan email anda..." className="w-full px-4 py-2 rounded-lg focus:outline-none"/>
                            </div>
                        </div>
                        

                        {/* Email */}
                        <div>
                            <label className="font-semibold">Password</label>
                            <div className="flex items-stretch border border-gray-200 rounded-lg overflow-hidden focus-within:ring-2 focus-within:ring-orange-400">
                                <div className="flex items-center justify-center px-4 bg-orange-50 text-orange-500">
                                    <Lock/>
                                </div>
                                <input type={showPassword ? 'text' : 'password'} placeholder="Masukkan password anda..." className="w-full px-4 py-2 rounded-lg focus:outline-none"/>
                                <button type="button" onClick={() => setShowPassword(!showPassword)} className="px-3.5 text-gray-700 hover:text-black transition cursor-pointer">
                                    <Eye/>
                                </button>
                            </div>
                        </div>

                        {/* Tombol Submit */}
                        <AuthSubmit type="submit">Daftar Sekarang</AuthSubmit>
                    </form>
                    {/* Divider */}
                    <Divider/>
                    <div className="text-center">
                        <span>Sudah punya akun? <a href="" className="text-orange-500">Masuk di sini</a></span>
                    </div>
                    
                </div>
            </div>
        </div>
    )
}

export default Register