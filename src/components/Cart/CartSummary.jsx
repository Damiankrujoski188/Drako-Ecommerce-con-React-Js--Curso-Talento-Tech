import { useCart } from "../../context/CartContext";

export const CartSummary = () => {
    const {getTotalPagar, checkout, cart} = useCart()
    const total = getTotalPagar();
    const envio = 8500
    return(
        <article className="summary-container">
            <p>Productos: <span>${total.toLocaleString("es-AR")}</span></p>
            <p>Envio estimado: <span>${envio.toLocaleString("es-AR")}</span></p>
            <p>TOTAL: <span>${(total + envio).toLocaleString("es-AR")}</span></p>
            <article className="form-actions">
                <button className="btn" onClick={checkout}>Finalizar Compra</button>
            </article>
        </article>
    )
};