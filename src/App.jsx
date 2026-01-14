import React from 'react'
import Saludo from './componentes/saludo'

const App = () => {
  console.log('Hola mundo soy Almaaaa')

  const a = 5
  let b = 10
  const Fecha = new Date()

  console.log('La suma de a + b es:', a + b)
  console.log('La fecha actual es:', Fecha.toLocaleDateString())

  return (
    <>
      <Saludo nombre="Alma" edad={25} />
      <Saludo nombre="Yuliana" edad={30} />
      <Saludo nombre="María" edad={28} />
    </>
  )
}

export default App
