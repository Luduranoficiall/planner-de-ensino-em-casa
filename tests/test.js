"use strict";const assert=require("assert");const C=require("../assets/core.js");let n=0;function t(a,f){f();n++;console.log("ok "+n+" - "+a);}
t("escape",()=>assert.strictEqual(C.escapeHtml("<b>"),"&lt;b&gt;"));
t("estudante exige nome",()=>{assert.ok(C.validarEstudante({}).length);assert.deepStrictEqual(C.validarEstudante({nome:"Ana"}),[]);});
t("data real",()=>{assert.strictEqual(C.dataValida("2026-02-29"),false);assert.strictEqual(C.dataValida("2026-12-10"),true);});
const A=[{estudanteId:"1",data:"2026-12-07",area:"Leitura",atividade:"Livro",minutos:30,situacao:"feita"},{estudanteId:"1",data:"2026-12-10",area:"Leitura",atividade:"Texto",minutos:20,situacao:"feita"},{estudanteId:"2",data:"2026-12-10",area:"Contas",atividade:"Exercícios",minutos:40,situacao:"feita"},{estudanteId:"1",data:"2026-12-08",area:"Arte",atividade:"Desenho",minutos:60,situacao:"planejada"}];
t("atividade válida",()=>assert.deepStrictEqual(C.validarAtividade(A[0]),[]));
t("minutos inteiros",()=>assert.ok(C.validarAtividade({...A[0],minutos:1.5}).length));
t("semana segunda a domingo",()=>assert.strictEqual(C.inicioSemana("2026-12-13"),"2026-12-07"));
t("minutos da semana só feitas",()=>assert.strictEqual(C.minutosSemana(A,"2026-12-10"),90));
t("minutos por estudante",()=>assert.strictEqual(C.minutosSemana(A,"2026-12-10","1"),50));
t("dias distintos",()=>assert.strictEqual(C.diasEstudo(A),2));
t("por área",()=>assert.deepStrictEqual(C.minutosPorArea(A),{Leitura:50,Contas:40}));
t("atrasadas",()=>assert.strictEqual(C.atrasadas(A,"2026-12-10"),1));
t("resumo",()=>assert.deepStrictEqual(C.resumo(A,[{id:"1"},{id:"2"}],"2026-12-10"),{estudantes:2,feitas:3,planejadas:1,atrasadas:1,minutosSemana:90,dias:2}));
t("normaliza",()=>assert.strictEqual(C.normalizarAtividade({area:" Leitura ",minutos:"30"}).area,"Leitura"));
t("CSV seguro",()=>{const c=C.gerarCSV([{...A[0],atividade:"=2+2"}],[{id:"1",nome:"Ana"}]);assert.ok(c.startsWith("\ufeff")&&c.includes("'=2+2")&&c.includes("Ana"));});
console.log(n+"/"+n+" testes passaram.");
