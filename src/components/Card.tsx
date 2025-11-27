import React from "react";
import { useNavigate } from "react-router-dom";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";

// Crear esquema de validación con Zod
const schema = z.object({
    name: z.string().min(1, "El nombre es obligatorio"),
    email: z.string().email("Email inválido"),
    password: z.string().min(6, "La contraseña debe tener al menos 6 caracteres"),
});

// Tipado de formulario
type FormData = z.infer<typeof schema>;

const Card: React.FC = () => {
    const navigate = useNavigate();

    const { register, handleSubmit, formState: { errors } } = useForm<FormData>({
        resolver: zodResolver(schema),
    });

    const onSubmit = (data: FormData) => {
        console.log(data); // Aquí podrías enviar a tu backend
        navigate("/bienvenida");
    };

    return (
        <div className="d-flex justify-content-center align-items-center vh-100 bg-light">
            <div className="card shadow-lg p-4" style={{ width: "40rem", borderRadius: "1.5rem" }}>
                <div className="card-body">
                    <h2 className="card-title text-center mb-4">Formulario de Registro</h2>

                    <form onSubmit={handleSubmit(onSubmit)}>
                        <div className="mb-3">
                            <label htmlFor="name" className="form-label">Nombre</label>
                            <input type="text" className="form-control" {...register("name")} />
                            {errors.name && <span className="text-danger">{errors.name.message}</span>}
                        </div>

                        <div className="mb-3">
                            <label htmlFor="email" className="form-label">Email</label>
                            <input type="email" className="form-control" {...register("email")} />
                            {errors.email && <span className="text-danger">{errors.email.message}</span>}
                        </div>

                        <div className="mb-4">
                            <label htmlFor="password" className="form-label">Contraseña</label>
                            <input type="password" className="form-control" {...register("password")} />
                            {errors.password && <span className="text-danger">{errors.password.message}</span>}
                        </div>

                        <button type="submit" className="btn btn-primary w-100">Registrarse</button>
                    </form>
                </div>
            </div>
        </div>
    );
};

export default Card;
