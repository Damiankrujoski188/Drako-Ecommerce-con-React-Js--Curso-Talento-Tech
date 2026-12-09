import { Link, useParams } from "react-router-dom";
import "./ProductSuccess.css"

export const ProductSuccess = () => {   
    const {id} = useParams();

    return(
        <section className="success-page">
            <span className="success-icon">✅</span>

            <article className="success-body">
                <h2>Producto cargado correctamente</h2>
                <article className="success-description">
                    <p>ID del producto: <span>{id}</span></p>
                    <p>Puedes cargar otro producto haciendo click en el boton de abajo</p>
                </article>

                <article className="success-actions">
                    <Link className="btn btn-submit" to="/admin">
                        Cargar otro producto
                    </Link>
                </article>
            </article>
        </section>
    )
    
};