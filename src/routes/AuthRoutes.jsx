// Import dari library react
import { Route } from "react-router-dom"

// Import halaman
import Login from "../pages/auth/login/Login.jsx"
import Register from "../pages/auth/register/Register.jsx"

const AuthRoutes = () => {
    return(
        <>
            <Route path="/login" element={<Login/>}></Route>
            <Route path="/register" element={<Register/>}></Route>
        </>
    )
}

export default AuthRoutes