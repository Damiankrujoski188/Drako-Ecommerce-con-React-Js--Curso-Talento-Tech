import { useCart } from "../../context/CartContext"
import { CartList } from "./CartList";
import { CartSummary } from "./CartSummary";
import "./CartView.css"


export const CartView = () => {
    const {cart} = useCart();


    return(
        <section className="cart-container">
            <h1>Tu carrito de compras</h1>

            <div className="cart-body">
                {cart.length ? (
                    <> 
                        <CartList/> 
                        <CartSummary item = {cart}/> 
                    </>
                ) : ( 
                   <>
                   <div className="empty-cart">
                        <span>🛒</span>
                        <p>Tu carrito esta vacio</p>
                        <small>Agrega productos para realizar una compra</small>
                   </div>
                   </> 
                )}
            </div>
        </section>
    )
};