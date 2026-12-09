import { Link } from "react-router-dom";
import {Item} from "../Item/Item"
import "./ItemList.css";

export const ItemList = ({productos}) => {
    return(
        <>
            {(!productos.length) ? (
                <p className="sin-productos">No hay productos</p>) :(
                <div className="grid-products">
                    {productos.map( product => (
                        <Link style={{textDecoration:"none"}} to={`/producto/${product.id}`} key={product.id}>
                            <Item {...product}/>
                        </Link>
                    ))}
                </div> 
            )}
        </>
    )
    
}