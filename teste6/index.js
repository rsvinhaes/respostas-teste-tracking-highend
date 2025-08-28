// 6. Escreva uma função que receba um objeto e remova todas as propriedades que tenham valor null ou undefined.


function removerPropriedadesNulasOuIndefinidas(obj) {
    const novoObjeto = {};

  for (const chave in obj) {
      if (Object.prototype.hasOwnProperty.call(obj, chave)) {
        const valor = obj[chave];
     
      if (valor !== null && valor !== undefined) {
        novoObjeto[chave] = valor;
      }
    }
  }

  return novoObjeto;
}

const meuObjeto = {
  nome: 'João',
  idade: 30,
  email: null,
  cidade: 'São Paulo',
  cep: undefined,
  telefone: '12345-6789'
};

const objetoLimpo = removerPropriedadesNulasOuIndefinidas(meuObjeto);

console.log("Objeto original:", meuObjeto);
console.log("Objeto limpo:", objetoLimpo);