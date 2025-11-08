import "../navBar/NavBar.css"
import CartWidget from "../cartWidget/CartWidget"

const NavBar = () => {
    return(
        <nav className="nav-container">
            <img alt="logo" src="../OsirisCarLogo.png" className="logo"/>
            <a className="anchor-nav">Productos</a>
            <a className="anchor-nav">Promociones</a>
            <a className="anchor-nav">Guias de Uso</a>
            <CartWidget/>
        </nav>
    )
}


export default NavBar 
