(function(){if(window.__pbNoBar)return;window.__pbNoBar=1;
function kill(){var out=0;var els=[].slice.call(document.querySelectorAll("body *"));
 for(var i=0;i<els.length;i++){var e=els[i];var cs=getComputedStyle(e);
  if(cs.position!=="fixed"&&cs.position!=="sticky")continue;
  var r=e.getBoundingClientRect();if(r.height<20||r.height>140)continue;
  if(r.top<window.innerHeight*0.6)continue;
  var t=(e.innerText||"").replace(/\s+/g," ");
  if(/أضف البوت|اضف البوت|Add (to )?Discord|أضف إلى ديسكورد/i.test(t)&&t.length<80){e.style.display="none";e.setAttribute("data-killed","1");out++}}
 return out}
function go(){kill();setTimeout(kill,600);setTimeout(kill,1800)}
go();window.addEventListener("hashchange",function(){setTimeout(go,500)});
setInterval(kill,2500);
})();
