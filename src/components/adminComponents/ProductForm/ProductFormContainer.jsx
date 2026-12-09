import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { ProductFormUI } from "./ProductFormUI";
import { validateProduct } from "../../../utils/validateProducts";
import { uploadImage } from "../../../services/uploadImage";
import { createProduct } from "../../../services/productService";

export const ProductFormContainer = () => {
    const productsReset = {nombre: "", precio: "", descripcion: "", categoria: ""}
    const navigate = useNavigate();
    const [loading, setLoading] = useState(false);
    const [errors, setErrors] = useState({});
    const [file, setFile] = useState(null);
    const [product, setProduct] = useState(productsReset);


    const handleChange = (e) => {
        const {name, value} = e.target;
        setProduct(prev =>  { return { ...prev, [name]: value }});
        setErrors(prev => { return {...prev, [name] : "" }})
    };
    
    const handleFileChange = (e) => {
        const file = e.target.files[0] || null;
        setFile(file);
        setErrors(prev => {return {...prev, imagen: ""}});
    };

    const handleSubmit = async(e) => {
        e.preventDefault();

        setErrors({});
        setLoading(true);

        //validar inputs
        const newErrors = validateProduct({...product, file});
        if(Object.keys(newErrors).length > 0){
            setErrors(newErrors);
            setLoading(false);
            return;
        }

        try{
            //subida de imagen
            const imgUrl = await uploadImage(file)
            
            //armar la estructura del producto
            const productData={
                ...product,
                precio: Number(product.precio),
                imagen: imgUrl
            }

            //alta
            const id = await createProduct(productData);
            //Vaciar formulario
            setProduct(productsReset);
            setFile(null)

            //Navegar a la pagina de inicio
            navigate(`/admin//products/success/${id}`, { replace: true}); //Replace, reemplaza la url anterior.

        }catch(error){
            setErrors({general: error.message});
        }finally {
            setLoading(false);
        }
    };

    return(
        <ProductFormUI
            product={product}
            errors={errors}
            loading={loading}
            onChange={handleChange}
            onFileChange={handleFileChange}
            onSubmit={handleSubmit}
        />
    )
}; 