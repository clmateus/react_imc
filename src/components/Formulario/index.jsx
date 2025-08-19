import { useState } from "react";

const Formulario = () => {
    const [altura, setAltura] = useState(0);
    const [peso, setPeso] = useState(0);
    const [imc, setImc] = useState(0);

    function imcCalc() {
        setImc(peso / (altura * altura));
        console.log(imc);
    }

    return (
        <>
            <form>
                <input type="number" placeholder="Altura" onChange={e => setAltura(e.target.value)}/>
                <input type="number" placeholder="Peso" onChange={e => setPeso(e.target.value)}/>
                <button type="button" onClick={imcCalc}>Calcular</button>
            </form>
            {imc <= 22 ? (
                <h3>Baixo peso</h3>
            ) : imc > 30 ? (
                <h3>Obesidade</h3>
            ) : (
                <h3>Peso normal</h3>
            )}
        </>
    )
}

export default Formulario;  