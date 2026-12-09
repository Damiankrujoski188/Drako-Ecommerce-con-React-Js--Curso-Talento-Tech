import { useEffect, useState } from "react"
import { ItemList } from "../ItemList/ItemList";
import { getProducts } from "../../services/productService";
import "./ItemListContainer.css"

export const ItemListContainer = () => {
    const [products, setProducts] = useState([]);
    const [errors, setErrors] = useState(null);
    const [loading, setLoading] = useState(true)
    
    useEffect(() => {
        getProducts()
            .then((data) => setProducts(data))
            .catch((error) => setErrors(error.message))
            .finally(() => setLoading(false));
    }, [])

    if(loading) return <p className="loading-page">Cargando Productos...</p>;
    if(errors) return <p>{errors}</p>

    return(
        <>
            <ItemList productos={products}/>
        </>

    )




}