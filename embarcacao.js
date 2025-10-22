function criarBarcoAleatorio() {
    const randomBool = () => Math.random() > 0.5;
    const randomInt = (min, max) => Math.floor(Math.random() * (max - min + 1)) + min;
    return {
        Comprimento: randomInt(4, 10),
        motorizacao: randomInt(0, 100),
        possuiConvesAberto: randomBool(),
        possuiCabinehabitavel: randomBool()
    };
}


const embarcacao = [];
for (let i = 0; i < 50; i++) {
    embarcacao.push(criarBarcoAleatorio());
}


function ehEmbarcacaoMiuda(barco) {
    const condicaoA = (barco.Comprimento <= 5 && barco.motorizacao > 0);
    const condicaoB = (
        barco.Comprimento <= 8 &&
        barco.possuiConvesAberto === true &&
        barco.motorizacao <= 50 &&
        barco.possuiCabinehabitavel === false
    );

    const condicaoC = (
        barco.Comprimento <= 8 &&
        barco.possuiConvesAberto === false &&
        barco.possuiCabinehabitavel === false &&
        barco.motorizacao <= 50
    );
    return condicaoA || condicaoB || condicaoC;
}

const embarcacoesMiudas = embarcacao.filter(ehEmbarcacaoMiuda);

console.log(`Total de embarcações analisadas: ${embarcacao.length}`);
console.log(`Total de embarcações miúdas encontradas: ${embarcacoesMiudas.length}`);
console.log("Lista de embarcações miúdas:", embarcacoesMiudas);