// What to name?
import { Link } from "react-router-dom"
import { useState } from "react";

// Ikon dari lucide-react
import { User, Eye, EyeClosed } from "lucide-react"

// Gambar
import authImage from "../../../assets/authImage.png"

// Local component khusus untuk halaman auth
import AuthSubmit from "../../../components/localComponent/auth/AuthSubmit";
import Divider from "../../../components/localComponent/auth/Divider";

function Login(){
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
                <form className="space-y-6">
                    {/* Email atau Username */}
                    <div className="flex items-stretch border border-gray-200 rounded-lg overflow-hidden focus-within:ring-2 focus-within:ring-orange-400">
                        <div className="flex items-center justify-center px-4 bg-orange-50 text-orange-500">
                            <User/>
                        </div>
                        <input type="text" placeholder="Email atau Username" className="w-full px-4 py-2 rounded-lg focus:outline-none"/>
                    </div>

                    {/* Password */}
                    <div className="flex items-stretch border border-gray-200 rounded-lg overflow-hidden focus-within:ring-2 focus-within:ring-orange-400">
                        <div className="flex items-center justify-center px-4 bg-orange-50 text-orange-500">
                            <User/>
                        </div>
                        <input type={showPassword ? 'text' : 'password'} placeholder="Password" className="w-full px-4 py-2 rounded-lg focus:outline-none"/>
                        <button type="button" onClick={() => setShowPassword(!showPassword)} className="px-3.5 text-gray-700 hover:text-black transition cursor-pointer">
                            {showPassword ? <EyeClosed/> : <Eye/>}
                        </button>
                    </div>

                    {/* Remember password? */}
                    <div className="flex justify-between">
                        <div className="space-x-1">
                            <input type="checkbox" className="rounded-lg"/>
                            <span>Ingat saya</span>
                        </div>
                        <a href="" className="text-orange-500">Lupa password?</a>
                    </div>

                    {/* Tombol Submit */}
                    <AuthSubmit type="submit">Masuk</AuthSubmit>
                </form>
                {/* Divider */}
                <Divider/>
                <span>Belum punya akun? <a href="" className="text-orange-500">Daftar Sekarang</a></span>
            </div>
        </div>
    </div>
    )
}

export default Login