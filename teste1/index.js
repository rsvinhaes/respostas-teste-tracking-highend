1. Um cliente envia um formulário com 3 campos: nome, email e telefone. O webhook recebe os dados no seguinte formato:
{
  "full_name": "Maria Oliveira",
  "contact": {
    "email": "maria@teste.com",
    "phone": "11999998888"
  }
}

Queremos salvar isso em uma tabela de banco de dados chamada leads, que possui 
as colunas: nome, email, telefone.
Explique como você faria o mapeamento entre os campos recebidos e as colunas da tabela.

Resposta

Eu criaria um Endpoint com metodo POST cadastrando os dados nome, email e telefone
com o metodo insert na tabela leads.Endpoint

ex: insert into leads (nome, email, telefone) values (valor_nome, valor_email, valorTelefone)

