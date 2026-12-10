(function(){
"use strict";
var C=window.EnsinoCore, CHAVE="luduran.planner-ensino-em-casa.v1", estado={estudantes:[],atividades:[]};
try{var lido=JSON.parse(localStorage.getItem(CHAVE)||"null");if(lido&&Array.isArray(lido.estudantes)&&Array.isArray(lido.atividades))estado=lido;}catch(e){}
function $(s){return document.querySelector(s);}
function salvar(){try{localStorage.setItem(CHAVE,JSON.stringify(estado));}catch(e){alert("Eu não consegui salvar neste navegador. Baixe o CSV e libere espaço.");}}
function id(){return Date.now().toString(36)+Math.random().toString(36).slice(2,9);}
function hoje(){var d=new Date();return d.getFullYear()+"-"+String(d.getMonth()+1).padStart(2,"0")+"-"+String(d.getDate()).padStart(2,"0");}
function dataBR(s){var p=String(s||"").split("-");return p.length===3?p[2]+"/"+p[1]+"/"+p[0]:s;}
function baixar(nome,conteudo){var a=document.createElement("a");a.href=URL.createObjectURL(new Blob([conteudo],{type:"text/csv;charset=utf-8"}));a.download=nome;a.click();setTimeout(function(){URL.revokeObjectURL(a.href);},500);}
function numeros(itens){$("#resumo").innerHTML=itens.map(function(x){return '<div class="numero"><strong>'+C.escapeHtml(x[1])+"</strong>"+C.escapeHtml(x[0])+"</div>";}).join("");}
function campo(rotulo,valor){return valor?"<p><strong>"+C.escapeHtml(rotulo)+":</strong> "+C.escapeHtml(valor)+"</p>":"";}
$("#imprimir").addEventListener("click",function(){window.print();});
$("#apagar-tudo").addEventListener("click",function(){if(confirm("Apagar todos os dados deste aparelho? Eu não consigo desfazer.")){localStorage.removeItem(CHAVE);location.reload();}});

function nome(idv){var e=estado.estudantes.find(function(x){return x.id===idv;});return e?e.nome:"Removido";}
function render(){var r=C.resumo(estado.atividades,estado.estudantes,hoje());
numeros([["Minutos feitos nesta semana",r.minutosSemana],["Dias com estudo registrado",r.dias],["Atividades feitas",r.feitas],["Planejadas em atraso",r.atrasadas]]);
var areas=C.minutosPorArea(estado.atividades);$("#extra-resumo").innerHTML=Object.keys(areas).length?"<p><strong>Minutos feitos por área:</strong> "+Object.keys(areas).map(function(k){return C.escapeHtml(k)+": "+areas[k];}).join(" · ")+"</p>":"";
$("#select-est").innerHTML=estado.estudantes.map(function(e){return '<option value="'+C.escapeHtml(e.id)+'">'+C.escapeHtml(e.nome)+"</option>";}).join("");
$("#lista-est").innerHTML=estado.estudantes.length?estado.estudantes.map(function(e){return '<article class="cartao"><h3>'+C.escapeHtml(e.nome)+"</h3>"+campo("Etapa anotada",e.etapa)+"<p>"+C.minutosSemana(estado.atividades,hoje(),e.id)+" minutos feitos nesta semana · "+C.diasEstudo(estado.atividades,e.id)+' dias com estudo</p><button type="button" class="secundario" data-apagar-est="'+C.escapeHtml(e.id)+'">Apagar</button></article>';}).join(""):"<p>Cadastre primeiro quem estuda em casa.</p>";
var f=$("#filtro").value,lista=estado.atividades.slice().sort(function(a,b){return b.data.localeCompare(a.data);}).filter(function(a){return f==="todas"||a.situacao===f;});
$("#lista").innerHTML=lista.length?lista.map(function(a){return '<article class="cartao"><span class="etiqueta">'+(a.situacao==="feita"?"Feita":a.data<hoje()?"Planejada em atraso":"Planejada")+"</span><h3>"+C.escapeHtml(a.atividade)+"</h3><p><strong>"+dataBR(a.data)+"</strong> · "+C.escapeHtml(nome(a.estudanteId))+" · "+C.escapeHtml(a.area)+" · "+C.escapeHtml(a.minutos)+" minutos</p>"+campo("Material",a.material)+campo("Observação",a.observacao)+'<div class="acoes"><button type="button" data-editar="'+C.escapeHtml(a.id)+'">Editar</button><button type="button" class="secundario" data-apagar="'+C.escapeHtml(a.id)+'">Apagar</button></div></article>';}).join(""):"<p>Nenhuma atividade neste filtro.</p>";}
$("#form-est").addEventListener("submit",function(ev){ev.preventDefault();var f=ev.target,e={id:id(),nome:f.nome.value.trim(),etapa:f.etapa.value.trim()},er=C.validarEstudante(e);$("#erro-est").textContent=er.join("\n");if(er.length)return;estado.estudantes.push(e);salvar();f.reset();render();});
$("#form").addEventListener("submit",function(ev){ev.preventDefault();var f=ev.target,a=C.normalizarAtividade({id:f.id.value||id(),estudanteId:f.estudanteId.value,data:f.data.value,area:f.area.value,atividade:f.atividade.value,minutos:f.minutos.value,material:f.material.value,observacao:f.observacao.value,situacao:f.situacao.value}),er=C.validarAtividade(a);$("#erro").textContent=er.join("\n");if(er.length)return;var i=estado.atividades.findIndex(function(x){return x.id===a.id;});if(i>=0)estado.atividades[i]=a;else estado.atividades.push(a);salvar();f.reset();f.data.value=hoje();render();});
$("#cancelar").addEventListener("click",function(){$("#form").reset();$("#form").data.value=hoje();render();});
$("#filtro").addEventListener("change",render);
$("#csv").addEventListener("click",function(){baixar("planner-de-ensino-em-casa.csv",C.gerarCSV(estado.atividades,estado.estudantes));});
document.addEventListener("click",function(ev){var e=ev.target.closest("[data-editar],[data-apagar],[data-apagar-est]");if(!e)return;
if(e.dataset.editar){var a=estado.atividades.find(function(x){return x.id===e.dataset.editar;}),f=$("#form");Object.keys(a).forEach(function(k){if(f[k])f[k].value=a[k];});f.scrollIntoView();}
if(e.dataset.apagar&&confirm("Apagar esta atividade?")){estado.atividades=estado.atividades.filter(function(x){return x.id!==e.dataset.apagar;});salvar();render();}
if(e.dataset.apagarEst&&confirm("Apagar este cadastro? As atividades dele também saem.")){estado.atividades=estado.atividades.filter(function(x){return x.estudanteId!==e.dataset.apagarEst;});estado.estudantes=estado.estudantes.filter(function(x){return x.id!==e.dataset.apagarEst;});salvar();render();}});
$("#form").data.value=hoje();render();
})();
