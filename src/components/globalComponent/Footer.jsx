import { Link } from "react-router-dom"
import { House, FileText, LayoutGrid, Info, Mail, CircleQuestionMark, BookOpen, Shield } from "lucide-react"
import logo from "../../assets/Logo_AmanSimpan.png"

function Footer(){
    return(
        <div className="bg-orange-50 p-3 grid grid-cols-1 md:grid-cols-4">
            {/* ?? */}
            <div>
                <div>
                    <img src={logo} alt="logo amansimpan" />
                </div>
                <p>Simpan pengetahuan, bagikan informasi, dan kelola barang dengan lebih baik.</p>
                <div>

                </div>
            </div>

            {/* Navigasi */}
            <div>
                <h3 className="font-bold">Navigasi</h3>
                <House/>
                <FileText/>
                <LayoutGrid />
                <Info/>
                <Mail/>
            </div>

            {/* Bantuan */}
            <div>
                <h3 className="font-bold">Bantuan</h3>
                <CircleQuestionMark/>
                <BookOpen/>
                <Shield/>
                <FileText/>
            </div>

            {/* Newsletter */}
            <div>
                <h3 className="font-bold">Newsletter</h3>
                <p>Dapatkan tips penyimpanan dan informasi terbaru dari AmanSimpan</p>
                <form className="space-y-6">
                    <div className="flex items-stretch border border-gray-200 bg-white rounded-lg overflow-hidden focus-within:ring-2 focus-within:ring-orange-400">
                        <div className="flex items-center justify-center px-4 text-orange-500">
                            <Mail/>
                        </div>
                        <input type="email" placeholder="Masukkan email Anda..." className="w-full px-4 py-2 rounded-lg focus:outline-none"/>
                    </div>
                    <button type="submit" className="w-full py-2.5 bg-orange-500 text-white font-semibold rounded-lg hover:bg-orange-600 transition">Login</button>
                </form>
            </div>
        </div>
    )
}

export default Footer