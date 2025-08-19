import { useState } from "react";

const Formulario = () => {
    const [altura, setAltura] = useState("");
    const [peso, setPeso] = useState("");
    const [imc, setImc] = useState(null);
    const [classificacao, setClassificacao] = useState('');

    const imcCalc = () => {
        if (!peso || !altura || peso <= 0 || altura <= 0) {
            alert('Por favor, preencha o peso e a altura com valores válidos.');
            return;
        }

        const alturaEmMetros = altura / 100;
        const imcCalculado = peso / (alturaEmMetros * alturaEmMetros);
        setImc(imcCalculado);

        if (imcCalculado < 18.5) {
            setClassificacao('Abaixo do peso normal');
        } else if (imcCalculado >= 18.5 && imcCalculado <= 24.9) {
            setClassificacao('Peso normal');
        } else if (imcCalculado >= 25 && imcCalculado <= 29.9) {
            setClassificacao('Excesso de peso');
        } else if (imcCalculado >= 30 && imcCalculado <= 34.9) {
            setClassificacao('Obesidade classe 1');
        } else if (imcCalculado >= 35 && imcCalculado <= 39.9) {
            setClassificacao('Obesidade classe 2');
        } else {
            setClassificacao('Obesidade classe 3');
        }
    }

    const preventReload = (e) => {
        e.preventDefault();
    }

    return (
        <>
            <form onSubmit={preventReload}>
                <input required min={0} type="number" placeholder="Altura" value={altura} onChange={e => setAltura(e.target.value)} />
                <input required min={0} type="number" placeholder="Peso" value={peso} onChange={e => setPeso(e.target.value)} />
                <button type="submit" onClick={imcCalc}>Calcular</button>
            </form>
            {imc != null && (
                <div>
                    <h2>Seu IMC é: {imc.toFixed(2)}</h2>
                    <p>Isso o classifica como: {classificacao}</p>
                </div>
            )}
        </>
    )
}

export default Formulario;  