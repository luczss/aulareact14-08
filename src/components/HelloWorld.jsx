

const HelloWorld = () => {
  
    let nome="fiap";

    function enviar(){
        alert(`Ola, Dev ${nome}`)
    }
  
  
 
    return (
    <>
      <h1>Seja-Bem {nome}</h1>
      <button onClick={enviar}>Clique aqui</button>
    </>
  )
}

export default HelloWorld
