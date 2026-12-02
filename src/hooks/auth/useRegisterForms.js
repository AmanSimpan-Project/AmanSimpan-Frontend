import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import z from "zod"

export const RegisterSchema = z.object({
    username: z
        .string()
        .min(6, "Username minimal 6 karakter!")
        .max(20, "Username maksimal 20 karakter!")
        .regex(/^[a-zA-Z0-9_]+$/, "Username hanya boleh huruf, angka, dan underscore (_)"),
    email: z
        .string()
        .email("Email tidak valid!")
        .min(1, 'Email wajib diisi'),
    password: z
        .string()
        .min(8, "Password minimal 8 karakter!")
});

function useRegisterForms(){
    const { register, handleSubmit, formState: {errors, isSubmitting}} = useForm({
        resolver: zodResolver(RegisterSchema),
    });

    const onSubmit = async (data) => {
        await new Promise((resolve) => setTimeout(resolve, 2000));
        console.log('Berhasil membuat akun!');
    }

    return{
        register, errors, isSubmitting, handleSubmit: handleSubmit(onSubmit)
    };
}

export default useRegisterForms