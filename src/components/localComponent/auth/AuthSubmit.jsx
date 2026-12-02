function AuthSubmit({children, disabled}){
    return(
        <button disabled={disabled} className="w-full py-2.5 bg-radial from-orange-500 via-orange-400 to-amber-300 text-white font-semibold rounded-lg cursor-pointer transition hover:brightness-105 disabled:opacity-50 disabled:cursor-not-allowed">{children}</button>
    )
}

export default AuthSubmit