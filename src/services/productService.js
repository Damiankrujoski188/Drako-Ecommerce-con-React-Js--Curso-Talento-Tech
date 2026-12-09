import { addDoc, collection, doc, getDoc, getDocs } from "firebase/firestore";
import {db} from "../firebase/config.js";

/* 
    TODAS LAS FUNCIONES VAN A UTILIZAR ESTA COLECCION
    LA HACEMOS GLOBAL Y QUE TODAS LA USEN EN VEZ DE DEFINIRLAS
    CREAMOS LA REFERENCIA A LA COLECCION : "products"
*/
const productsRef = collection(db, "products");

/* -------------------------------------------------------------------------- */
/*                              OBTENER PRODUCTOS                             */
/* -------------------------------------------------------------------------- */

export const getProducts = async () => {
    try{
        //Esto no nos trae el objeto products directo, sino un tipo especial de Firestore.
        //Seria como una "foto" de lo que hay en el momento, mas otras cosas. Es un "QuerySnapshot"
        const snapshot = await getDocs(productsRef);
        const productsFormat = snapshot.docs.map((doc) => {
            return {id: doc.id, ...doc.data()};
        })

        return productsFormat;

    }catch(error){
        console.log('Error al traer productos', error);
        throw error;
    }
}

/* -------------------------------------------------------------------------- */
/*                          OBTENER PRODUCTOS POR ID                          */
/* -------------------------------------------------------------------------- */

export const getProductById = async (id) => {
    try{
        // Doc pide la referencia de un documento en cuestión
        const productRef = doc(productsRef, id);
        //Traemos el documento
        const snapshot = await getDoc(productRef);

        //Verificamos si existe
        if(snapshot.exists()){
            const product = {id : snapshot.id, ...snapshot.data()};
            console.log("Doc", product);
            return product;
        }else{
            return null
        }
    }catch(error){
        console.error("Error al traer producto por ID:", error);
        throw error;
    }
};


/* -------------------------------------------------------------------------- */
/*                              ALTA DE PRODUCTO                              */
/* -------------------------------------------------------------------------- */

export const createProduct = async(prod) => {
    try{
        const docRef = await addDoc(productsRef, prod);
        return docRef.id; //opcional

    }catch(error){
        console.log("Error al crear producto: ", error);
        throw error;
        
    }



} 
