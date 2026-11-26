import { cva } from "class-variance-authority"
import ButtonHelper from "../../hooks/ButtonHelper.js"

function Button({variant, size, className, children, ...props}){
    return(
        <button className={helper(buttonVariants({ variant, size, className }))} {...props}>{children}</button>
    )
}

const buttonVariants = cva("rounded-md cursor-pointer transition duration-300 ease-in-out disabled:cursor-not-allowed", {
    variants: {
        variant: {
            primary: "bg-orange-500 text-white",
            secondary: "bg-white text-black",
            success: "",
            danger: ""
        },
        shapes: {
            square: "",
            oval: ""
        },
        size: {
            sm: "text-sm px-1 py-0",
            md: "text-base px-2 py-1",
            lg: "text-xl px-4 py-1"
        }
    },
    defaultVariants: {
        variant: "",
        size: "md"
    }
});

export default Button