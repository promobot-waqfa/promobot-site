(function(){
if(!window.$)window.$=function(id){return document.getElementById(id)};
if(window.__pbOldAdm)return;window.__pbOldAdm=1;
function A(){return(location.hash||'').replace(/^#/,'')==='/admin'}
var P='',busy=false;
function paint(){
if(!A()){P='';return}
var v=document.getElementById('view');
if(!v||typeof viewAdmin!=='function')return;
if(P===location.hash&&v.querySelector('#pbOldMark'))return;
if(busy)return;busy=true;
var go=(typeof loadAdmin==='function')?Promise.resolve().then(function(){return loadAdmin()}).catch(function(){}):Promise.resolve();
go.then(function(){
var h='';try{h=viewAdmin()}catch(e){h=''}
if(h){v.innerHTML='<div id="pbOldMark"></div>'+h;try{bindAdmin()}catch(e){}P=location.hash}
busy=false;
}).catch(function(){busy=false});
}
setTimeout(paint,600);
setInterval(paint,800);
window.addEventListener('hashchange',function(){setTimeout(paint,200)});
})();
