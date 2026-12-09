import { useNavigate } from "react-router-dom";
import { useAuth } from "../../Context/AuthContext";
import "./Login.css";
import { useState } from "react";


export const Login = () => {
    const valoresIniciales = {email: "", password: "",};
    const navigate = useNavigate();
    const { login } = useAuth();
    const [ formData, setFormData ] = useState(valoresIniciales);
    const [ error, setErrors] = useState("");

    function handleChange(e){
        const { name, value } = e.target;
        setFormData(prev => {return {...prev, [name]: value}});
        setErrors("");
    };  

    async function handleSubmit(e){
        e.preventDefault();
        setErrors("");
        
        try{
            await login(formData.email, formData.password);
            navigate("/admin", { replace: true });
        }
        catch(error){
            console.log(error);
            setErrors("* Credenciales Inválidas. Verifica tu email y password");
        }
    }

    return(
        <section className="contact">
            <div className="contact-container">

                <article className="form-header">
                    <h2>Iniciar Sesión</h2>
                    <p>Ingresa las credenciales para entrar al Sistema</p>
                </article>

                <form onSubmit={handleSubmit} className="form-contact">
                    <article className="form-group">
                        <label>Email</label>
                        <input 
                            type="email"
                            name="email"
                            placeholder="example: admin@admin.com"
                            value={formData.email}
                            onChange={handleChange} />
                    </article>
                    
                    <article className="form-group">
                        <label>Contraseña</label>
                        <input 
                            type="password"
                            name="password"
                            placeholder="Contraseña"
                            value={formData.password}
                            onChange={handleChange} />
                    </article>

                    <article className="form-actions">
                        <button className="btn btn-submit" type="submit">
                            Ingresar al Sistema
                        </button>
                    </article>

                    {error && (
                        <article className="form-errors">
                            <p>{error}</p>
                        </article>
                    )}
                </form>
            </div>

        </section>
        
    )
}