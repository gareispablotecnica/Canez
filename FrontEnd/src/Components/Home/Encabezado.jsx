import React from 'react'
// --> rfec + Enter
import Logo from '../../assets/hero.png'
function Encabezado() {
    return (
        <>
            {/* header.encabezado>img+nav.menu>a*4 + Enter */}
            <header className="encabezado">
                {/* <img src={Logo} alt="Logo" title='Logotipo' /> */}
                <nav className="menu">
                    <a href="">Nosotros</a>
                    <a href="">Galeria</a>
                    <a href="">Productos</a>
                    <a href="">Contacto</a>
                </nav>
            </header>
        </>
    )
}

export default Encabezado