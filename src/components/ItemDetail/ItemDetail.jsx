import "./ItemDetail.css";
import { Item } from "../Item/Item";
import { useCart } from "../Context/CartContext";

export const ItemDetail = ({item}) => {
    const {addItem} = useCart();

    return(
        <section className="container-detail">
            <h2 className="detail-title">Detalles de producto {item.nombre}</h2>
            <article className="card-detail">
                <Item {...item} clase= "row">
                    <button className="addCart" onClick={() => {addItem(item)}}>Agregar al carrito</button>
                </Item>
            </article>
        </section>
    )
}