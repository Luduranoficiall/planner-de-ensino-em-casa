(function(root,factory){var api=factory();if(typeof module==="object"&&module.exports)module.exports=api;root.EnsinoCore=api;})(typeof globalThis!=="undefined"?globalThis:this,function(){
"use strict";
function texto(v){return String(v==null?"":v).trim();}
function numero(v){var s=String(v==null?"":v).trim();if(s.indexOf(",")>=0)s=s.replace(/\./g,"").replace(",",".");var n=Number(s);return Number.isFinite(n)?n:NaN;}
function escapeHtml(v){return String(v==null?"":v).replace(/[&<>"']/g,function(c){return {"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c];});}
function dataValida(s){s=texto(s);if(!/^\d{4}-\d{2}-\d{2}$/.test(s))return false;var p=s.split("-").map(Number),d=new Date(Date.UTC(p[0],p[1]-1,p[2]));return d.getUTCFullYear()===p[0]&&d.getUTCMonth()===p[1]-1&&d.getUTCDate()===p[2];}
function somarDias(s,n){var p=s.split("-").map(Number),d=new Date(Date.UTC(p[0],p[1]-1,p[2]));d.setUTCDate(d.getUTCDate()+n);return d.toISOString().slice(0,10);}
function inicioSemana(s){var p=texto(s).split("-").map(Number),d=new Date(Date.UTC(p[0],p[1]-1,p[2])),dia=d.getUTCDay();d.setUTCDate(d.getUTCDate()-(dia===0?6:dia-1));return d.toISOString().slice(0,10);}
function csvCampo(v){var s=String(v==null?"":v);if(/^[=+\-@]/.test(s))s="'"+s;return '"'+s.replace(/"/g,'""')+'"';}
function csv(linhas){return "\ufeff"+linhas.map(function(l){return l.map(csvCampo).join(";");}).join("\r\n");}
function etiquetas(v){return texto(Array.isArray(v)?v.join(","):v).split(",").map(function(x){return x.trim();}).filter(Boolean);}
function sequencia(datas,hoje){var s={};(datas||[]).forEach(function(d){s[d]=1;});var atual=s[hoje]?hoje:somarDias(hoje,-1),n=0;while(s[atual]){n++;atual=somarDias(atual,-1);}return n;}
function contagem(itens,chave){var m={};(itens||[]).forEach(function(i){var k=texto(i[chave])||"Sem categoria";m[k]=(m[k]||0)+1;});return m;}

function validarEstudante(e){var x=[];if(!texto(e&&e.nome))x.push("Informe o nome ou apelido.");return x;}
function validarAtividade(a){var e=[];a=a||{};if(!texto(a.estudanteId))e.push("Escolha quem estudou.");if(!dataValida(a.data))e.push("Informe uma data válida.");if(!texto(a.area))e.push("Informe a área ou matéria.");if(!texto(a.atividade))e.push("Descreva a atividade.");var m=numero(a.minutos);if(!Number.isInteger(m)||m<0||m>1440)e.push("Os minutos devem ser um número inteiro entre 0 e 1440.");if(["planejada","feita"].indexOf(a.situacao)<0)e.push("Escolha a situação.");return e;}
function normalizarAtividade(a){return {id:texto(a.id),estudanteId:texto(a.estudanteId),data:texto(a.data),area:texto(a.area),atividade:texto(a.atividade),minutos:numero(a.minutos),material:texto(a.material),observacao:texto(a.observacao),situacao:texto(a.situacao)};}
function minutosSemana(ats,ref,est){var i=inicioSemana(ref),f=somarDias(i,6);return (ats||[]).filter(function(a){return a.situacao==="feita"&&a.data>=i&&a.data<=f&&(!est||a.estudanteId===est);}).reduce(function(s,a){return s+(numero(a.minutos)||0);},0);}
function diasEstudo(ats,est){var s={};(ats||[]).forEach(function(a){if(a.situacao==="feita"&&(!est||a.estudanteId===est))s[a.data]=1;});return Object.keys(s).length;}
function minutosPorArea(ats,est){var m={};(ats||[]).forEach(function(a){if(a.situacao==="feita"&&(!est||a.estudanteId===est))m[a.area]=(m[a.area]||0)+(numero(a.minutos)||0);});return m;}
function atrasadas(ats,ref){return (ats||[]).filter(function(a){return a.situacao==="planejada"&&a.data<ref;}).length;}
function resumo(ats,ests,ref){ats=ats||[];return {estudantes:(ests||[]).length,feitas:ats.filter(function(a){return a.situacao==="feita";}).length,planejadas:ats.filter(function(a){return a.situacao==="planejada";}).length,atrasadas:atrasadas(ats,ref),minutosSemana:minutosSemana(ats,ref),dias:diasEstudo(ats)};}
function gerarCSV(ats,ests){var n={};(ests||[]).forEach(function(e){n[e.id]=e.nome;});var l=[["Data","Quem estudou","Área ou matéria","Atividade","Minutos","Situação","Material usado","Observação da família"]];(ats||[]).forEach(function(a){l.push([a.data,n[a.estudanteId]||"",a.area,a.atividade,a.minutos,a.situacao==="feita"?"Feita":"Planejada",a.material,a.observacao]);});return csv(l);}

return {escapeHtml:escapeHtml,dataValida:dataValida,inicioSemana:inicioSemana,validarEstudante:validarEstudante,validarAtividade:validarAtividade,normalizarAtividade:normalizarAtividade,minutosSemana:minutosSemana,diasEstudo:diasEstudo,minutosPorArea:minutosPorArea,atrasadas:atrasadas,resumo:resumo,gerarCSV:gerarCSV};
});
