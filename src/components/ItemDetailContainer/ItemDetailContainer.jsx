import { useEffect, useState } from "react";
import {useParams} from "react-router-dom";
import "./ItemDetailContainer.css"
import { ItemDetail } from "../ItemDetail/ItemDetail";
import { getProductById } from "../../services/productService";

export const ItemDetailContainer = () => {
    const { idItem } = useParams();
    const [itemDetail, setItemDetail] = useState(null);
    const [error, setErrors ] = useState(null);
    const [loading, setLoading ] = useState(true);

    useEffect(()=>{
        //Resetear los estados para volver a renderizar si se elijio otro producto detalle relacionado
        // setItemDetail(null);
        // setLoading(true)
        // setErrors(null)

        getProductById(idItem)
            .then((data) => setItemDetail(data))
            .catch(error => setErrors(error.message))
            .finally(() => setLoading(false))
    },[idItem]);


    if(loading) return <p className="loading-page">Cargando detalles del producto</p>;
    if(error) return <p>{error}</p>;


    return(
        <main>
            <ItemDetail item={itemDetail}/>
        </main>
    )


}