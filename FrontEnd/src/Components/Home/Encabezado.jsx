import React from 'react'
// --> rfec + Enter
function Encabezado() {
    return (
        <>
            {/* header.encabezado>img+nav.menu>a*4 + Enter */}
            <header className="encabezado">
                <img src="" alt="Logo" title='Logotipo' />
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