// --> rfec + Enter :)
import React from 'react'
import './Layouts.css'
import Encabezado from './Home/Encabezado'
import Inter from './intermedio/Inter'
import Mains from './Home/Mains'
import Footers from './Home/Footers'
function Layouts() {
    return (
        <>
            <Encabezado />
            <Inter />
            <Mains />
            <Footers />
        </>
    )
}

export default Layouts