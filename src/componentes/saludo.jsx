const Saludo = (props) => {
  return (
    <div>
      <h1>Hola {props.nombre}</h1>
      <p>Edad: {props.edad}</p>
    </div>
  )
}

export default Saludo
