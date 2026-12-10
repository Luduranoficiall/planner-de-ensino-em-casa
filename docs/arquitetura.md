# Arquitetura: Planner de Ensino em Casa

## Decisão central

Eu construí HTML, CSS e JavaScript puros, sem framework, sem fonte externa e sem chamada de rede. O produto abre rápido, funciona como arquivo estático e continua fácil de auditar.

## Camadas

1. `assets/core.js` guarda regras puras e funciona no navegador e no Node, para eu testar a mesma lógica que a tela usa.
2. `assets/app.js` guarda estado, eventos, renderização e persistência.
3. `index.html` guarda estrutura semântica, rótulos, avisos e preço.
4. `assets/styles.css` guarda responsividade, foco visível e impressão.

## Modelo e regras próprias

O estudante guarda identificador, nome ou apelido e etapa em texto livre. A atividade guarda estudante, data, área, descrição, minutos inteiros, material, observação e situação. Eu não criei campo de nota oficial, frequência oficial, currículo ou certificado. A semana vai de segunda a domingo e só atividade feita entra nos minutos e nos dias. Planejada com data anterior a hoje aparece em atraso, sem apagar nada sozinho.

## Segurança

A página declara Content Security Policy restritiva em meta. Todo texto da pessoa passa por escape de HTML antes da renderização. O CSV usa aspas, dobra aspas internas e neutraliza campo iniciado por sinal de fórmula. Não há `eval`, script externo ou envio de dados. A CSP em meta não substitui cabeçalhos do servidor em uma publicação futura.

## Acessibilidade e responsividade

Eu usei rótulo em cada campo, link para pular ao conteúdo, foco visível, mensagens com `aria-live`, contraste forte e uma coluna no celular. Os cartões quebram texto longo para evitar sobreposição.

## Persistência

A chave `luduran.planner-ensino-em-casa.v1` guarda o estado no localStorage. Leitura inválida volta para estado vazio sem quebrar a página. Não há sincronização entre aparelhos, e eu digo isso na própria tela.

## Testes e limites

`tests/test.js` prova as regras puras deste produto. A conferência visual e de teclado continua necessária antes de qualquer publicação. Este produto é somente um organizador da rotina da família. Eu não prometo aprendizagem, aprovação, nota ou certificado, não entrego currículo e ele não substitui escola, professor nem qualquer exigência legal ou escolar que se aplique ao seu caso. Confira as regras da sua situação com a fonte oficial competente. Evite registrar dado sensível da criança.
