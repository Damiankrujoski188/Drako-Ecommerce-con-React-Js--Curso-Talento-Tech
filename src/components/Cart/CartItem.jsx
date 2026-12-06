import { useCart } from "../Context/CartContext";
import { Item } from "../Item/Item";

export const CartItem = ({item}) => {
    const {removeItem} = useCart()
    return(
        <Item {...item}>
            <button 
                className="btn btn-delete" 
                onClick={() => removeItem(item.id)}
            >
                Eliminar
            </button>
        </Item>
    )
};