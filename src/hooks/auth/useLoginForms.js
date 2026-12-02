import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import z from "zod"

export const LoginSchema = z.object({
    identity: z
        .string()
        .trim()
        .min(1, "Email atau Username wajib diisi!")
        .superRefine((val, ctx) => {
            if(val.includes('@')){
                const isEmail = z.string().email().safeParse(val).success;
                if(!isEmail){
                    ctx.addIssue({
                        code: z.ZodIssueCode.custom,
                        message: "Format email tidak valid",
                    });
                }
            } else {
                if(val.length < 6){
                    ctx.addIssue({
                        code: z.ZodIssueCode.custom,
                        message: "Username minimal 6 karakter"
                    })
                } else if(!/^[a-zA-Z0-9_]+$/.test(val)){
                    ctx.addIssue({
                        code: z.ZodIssueCode.custom,
                        message: "Username hanya boleh huruf, angka, dan underscore (_)"
                    })
                }
            } 
        }),
    password: z
        .string()
        .min(8, "Password minimal 8 karakter!")
});

function useLoginForms(){
    const { register, handleSubmit, formState: {errors, isSubmitting}} = useForm({
        resolver: zodResolver(LoginSchema),
    });

    const onSubmit = async (data) => {
        await new Promise((resolve) => setTimeout(resolve, 2000));
        console.log('Berhasil login!');
    }

    return{
        register, errors, isSubmitting, handleSubmit: handleSubmit(onSubmit)
    };
}

export default useLoginForms