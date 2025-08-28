// 3. Você recebeu uma lista com 1.000 leads em JSON. A API de destino só aceita receber 100 leads por vez.
// Como garantir que todos os 1.000 leads sejam enviados, sem perda e sem repetição?


const registros = {};

for (let i=1; i<=1000; i++) {
  registros[`registro_${i}`] = {
    id: i,
    nome: `Nome ${i}`,
    email: `usuario${i}@exemplo.com`
  };
}

function enviarRegistros(registros,pacote) {
    let tamanho = Object.keys(registros).length;
    let indice  = 0;
    
    while ( indice < tamanho) {
        let registrosPacote = {};
        for ( let i=0; i<pacote; i++ ) {
            registrosPacote[`registro_${indice+1}`] = Object.values(registros)[indice];
            indice++;
        }
        console.log(registrosPacote);
    }
}

var pacote = 100;
enviarRegistros(registros,pacote); 
