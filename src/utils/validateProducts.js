export const validateProduct = (prod) => {
    const errors = {};

    if(!prod.nombre.trim()){
        errors.nombre = "El nombre del producto es obligatorio";
    }

    if(!prod.precio || prod.precio <= 0 ){
        errors.precio = "El precio debe ser mayor a 0";
    }
    
    if(!prod.descripcion.trim()){
        errors.descripcion = "La descripcion del producto es obligatoria";
    }

    if(!prod.categoria.trim()){
        errors.categoria = "La categoria del producto es obligatoria";
    }

    if(!prod.file){
        errors.imagen = "Debe seleccionar una imagen";
    }

    return errors;
}