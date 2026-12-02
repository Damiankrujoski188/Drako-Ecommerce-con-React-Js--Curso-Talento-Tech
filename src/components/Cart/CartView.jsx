import { useCart } from "../Context/CartContext"
import { CartList } from "./CartList";
import { CartSummary } from "./CartSummary";
import "./CartView.css"


export const CartView = () => {
    const {cart} = useCart();


    return(
        <section className="cart-container">
            <div className="cart-top">
                <h3>Tu carrito de compras</h3>
            </div>

            <div className="car-body">
                {cart.length ? (
                    <> 
                        <CartList/> 
                        <CartSummary item = {cart}/> 
                    </>
                ) : ( 
                   <>
                    <span>🛒</span>
                    <p>Tu carrito esta vacio</p>
                    <small>Agrega productos para realizar una compra</small>
                   </> 
                )};
            </div>
        </section>
    )
};