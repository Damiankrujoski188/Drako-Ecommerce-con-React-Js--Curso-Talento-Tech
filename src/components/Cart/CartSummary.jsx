import { useCart } from "../Context/CartContext";

export const CartSummary = () => {
    const {getTotalPagar, checkout, cart} = useCart()
    const total = getTotalPagar();
    const envio = 8500
    return(
        <article>
            <p>Productos: ${total.toLocaleString("es-AR")}</p>
            <p>Envio estimado: ${envio.toLocaleString("es-AR")}</p>
            <p>TOTAL: ${(total + envio).toLocaleString("es-AR")}</p>
            <button className="btn-finish" onClick={checkout}>Finalizar Compra</button>
        </article>
    )
};