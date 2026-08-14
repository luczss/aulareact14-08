import img from './assets/img.jpg'
import HelloWorld from './components/HelloWorld';


const App = () => {

//declarando 
let nome = "fiap";
let sobrenome=nome.toUpperCase();

//funçoes
function soma(valor1,valor2){
  return valor1+valor2;
}
//arrow function
const multiplicar=(num1,num2)=>{return num1* num2}

function potencia(base,expoente){
  return base **expoente;
}




  return (
  //fragment  
    <>
     <h1>Seja Bem-Vindo {sobrenome}</h1>
     <p> A soma dos valores é:{soma(2,5)}</p>
     <p>A multiplicaçao dos numeros é: {multiplicar(5,5)}</p>
     <p>A potencia do Numero é:{potencia(2,3)}</p>
     <img src={img}alt="game" width={600}></img>
     <HelloWorld/>
    
    </>
  )
}

export default App
