# Planner de Ensino em Casa

Eu sou Lucas Duran, fundador da Luduranoficiall, e criei este produto web original. Eu criei este organizador para a família planejar atividades, registrar o que foi feito e enxergar a semana de cada estudante sem planilha espalhada.

## Preço

* Português: a partir de R$ 67.
* Inglês: from US$ 14.
* Espanhol: desde 12 €.

## O que eu entrego

* Cadastro de cada estudante com nome ou apelido e etapa anotada pela família.
* Atividades planejadas e feitas, com área, minutos, material e observação.
* Minutos feitos na semana por estudante e por área, dias com estudo e planejadas em atraso.
* Edição, exclusão e filtro de planejadas e feitas.
* CSV, impressão ou PDF pelo navegador, página responsiva e navegável por teclado, sem biblioteca externa.

## Limite importante

Este produto é somente um organizador da rotina da família. Eu não prometo aprendizagem, aprovação, nota ou certificado, não entrego currículo e ele não substitui escola, professor nem qualquer exigência legal ou escolar que se aplique ao seu caso. Confira as regras da sua situação com a fonte oficial competente. Evite registrar dado sensível da criança.

## Privacidade honesta

Eu salvo os dados somente no localStorage do navegador usado. Não há conta, servidor de dados, rastreador, sincronização ou envio para mim. Limpar os dados do navegador apaga os registros. O CSV serve como cópia manual.

## Como rodar

Abra `index.html` em um navegador moderno ou sirva a pasta com qualquer servidor estático. Não há instalação nem dependência de rede.

## Testes

Com Node instalado, rode `node tests/test.js`. A suíte usa somente o módulo `assert` e cobre as regras próprias deste produto, datas, escape de HTML e CSV seguro contra fórmula de planilha.

## Estrutura

* `index.html`: página e textos.
* `assets/styles.css`: visual responsivo e impressão.
* `assets/core.js`: regras puras e testáveis.
* `assets/app.js`: tela, eventos e localStorage.
* `tests/test.js`: testes em Node.
* `docs/arquitetura.md`: decisões e limites.

## Contato

Eu atendo por texto no WhatsApp: https://wa.me/5512996262600

Luduranoficiall. CNPJ MEI 65.222.435/0001-26.
