import {Link} from "react-router-dom";
import "./Nav.css";
import { useCart } from "../../context/CartContext";

export const Nav = () => {
    const {getTotalItems} = useCart();
    const totalItems = getTotalItems();

    return(
        <nav className="navbar">
            <ul className="container-nav">
                <li>
                    <Link to={"/"} className="btn default">Home</Link>
                </li>

                <li>
                    <Link to={"/contacto"} className="btn default">Contacto</Link>
                </li>

                <li>
                    <Link to={"/carritoProductos"} className="btn cart">
                        🛒 <span>{totalItems}</span>  
                    </Link>
                </li>
            </ul>
        </nav>
    )
}