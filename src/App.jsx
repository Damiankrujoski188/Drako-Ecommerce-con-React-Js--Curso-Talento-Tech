import './App.css'
import { Routes, Route, Navigate} from "react-router-dom";
import { ItemListContainer } from './components/ItemListContainer/ItemListContainer'
import { ItemDetailContainer } from './components/ItemDetailContainer/ItemDetailContainer';
import { FormContainer } from './components/Form/FormContainer';
import { CartView } from './components/Cart/CartView';
import { ProductFormContainer } from './components/adminComponents/ProductForm/ProductFormContainer';
import { ProductSuccess } from './components/adminComponents/ProductSuccess';
import { PublicLayout } from './layouts/PublicLayout';
import { AdminLayout } from './layouts/AdminLayout';
import { Login } from './components/Login/Login';
import { ProtectedRoute } from './components/ProtectedRoute/ProtectedRoute';
import { Dashboard } from './components/adminComponents/Dashboard/Dashboard';

function App() {

  return (
    <>
      {/* -------------------------------------------------------------------------- */
        /*                           RUTAS PUBLICAS                                   */
        /* -------------------------------------------------------------------------- */}
      <Routes>
        <Route element={<PublicLayout/>}>

          <Route path="/" element={<ItemListContainer/>} />
          <Route path= "/carritoProductos" element={<CartView/>}/>
          <Route path= "/contacto" element={<FormContainer/>}/>
          <Route path= "/producto/:idItem" element={<ItemDetailContainer/>}/>
          
        </Route>
        
        {/* Login por fuera de AdminLayout para acceder si no estamos logeados */}
        <Route path='/admin/login' element={<Login/>}/>

        {/* -------------------------------------------------------------------------- */
        /*                                    ADMIN                                   */
        /* -------------------------------------------------------------------------- */}
        <Route
          path="/admin" 
          element={<ProtectedRoute><AdminLayout/></ProtectedRoute>}>

          {/* RUTAS ADMIN */}
          <Route index element={<Navigate to={"dashboard"}/>}></Route>
          <Route path='dashboard' element={<Dashboard/>}  />
          <Route path="products/news" element={<ProductFormContainer/>} />
          <Route path="products/success/:id" element={<ProductSuccess/>}  />

        </Route>

      </Routes>      
    </>
  )
}

export default App 
