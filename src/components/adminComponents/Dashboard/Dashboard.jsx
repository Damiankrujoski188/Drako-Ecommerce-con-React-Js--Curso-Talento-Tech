import { Link } from "react-router-dom";
import { useAuth } from "../../../context/AuthContext";
import "./Dashboard.css"

export const Dashboard = () => {
    const {logout} = useAuth();


    return(
        <div className="dashboard">
            <header className="dashboard-header">
                <h2>Panel de Administracion</h2>

                <div className="header-actions">
                    <Link className="btn btn-submit" to="/">
                        Volver a la Tienda
                    </Link>

                    <button className="btn" onClick={logout}>
                        Cerrar Sesion
                    </button>
                </div>
            </header>


            <section className="dashboard-body">
                <h3>Acciones Rapidas</h3>

                <div className="dashboard-actions">
                    <Link to="/admin/products/news" className="btn btn-submit">
                        + Cargar
                    </Link>

                    <Link to="#" className="btn btn-submit disabled">
                        Modificar
                    </Link>
                    
                    <Link to="#" className="btn btn-submit disabled">
                        Eliminar
                    </Link>
                </div>
            </section>

        </div>
    )
}