import { createContext, useContext, useState } from "react";
import { useNavigate } from "react-router-dom";

//  Creamos Contexto
const CartContext = createContext();

//  Custom Hook
export const useCart = () => {
    const context = useContext(CartContext);

    if(!context){
        throw new Error("usecart debe ser utilizado dentro un CartProvider");
    }
    return context;
}

//Proveedor
export const CartProvider =  ({children}) => {
    const navigate = useNavigate();
    const [cart, setCart] = useState([]);

    const isInCart = (item) =>  {
        const inCart = cart.some((element) => element.id === item.id);
        return inCart;
    };

    const addItem = (item) => {
        if(isInCart(item)){
            alert("El producto ya existe en el carrito");
            return;
        };

        setCart((prev) => [...prev, item]);
        alert("Producto Agregado Correctamente")
    }

    const removeItem = (id) => {
        setCart((prev) => prev.filter((element) => element.id !== id));
        alert("Producto eliminado Correctamente");
    }

    const cleanCart = () =>{
        setCart([]);
        alert("Carrito vaciado correctamente");
    }

    const getTotalItems= () =>{
        return cart.length;
    }

    const getTotalPagar = () => {
        return cart.reduce((acc, element) => acc + element.precio,0);
    }
    
    const checkout = () => {
        alert("Compra Finalizada");
        cleanCart();
        navigate("/");
    }

    const values = {
        cart,
        addItem, 
        removeItem, 
        cleanCart, 
        getTotalItems, 
        getTotalPagar, 
        checkout
    }

    return <CartContext.Provider value={values}>
        { children}
    </CartContext.Provider>
} 