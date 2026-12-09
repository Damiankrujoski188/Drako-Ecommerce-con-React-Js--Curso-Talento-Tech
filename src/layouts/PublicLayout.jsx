import { Outlet } from "react-router-dom"
import { Footer } from "../components/Footer/Footer" 
import { Header } from "../components/Header/Header"


export const PublicLayout = () => {
    //Outlet es un tipo de children, para renderizar cada Route que envuelve PublicLayout
    return(
        <>
            <Header/>
            <main className='app'>
                <Outlet/>
            </main>
            <Footer/>
        </>
    )
}