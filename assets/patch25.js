(function(){if(window.__pbBarLabel)return;window.__pbBarLabel=1;
function EN(){try{return document.documentElement.lang==="en"}catch(e){return false}}
var AR="أضف البوت", ENL="Add to Discord";
function fix(){var els=[].slice.call(document.querySelectorAll("a,button,div,span"));
 for(var i=0;i<els.length;i++){var e=els[i];var t=(e.textContent||"").trim();
  if(t!==AR&&t!==ENL)continue;
  var cs=getComputedStyle(e);if(cs.position!=="fixed"&&cs.position!=="sticky")continue;
  var want=EN()?ENL:AR;if(t!==want){e.textContent=want}}}
fix();setTimeout(fix,700);setTimeout(fix,1800);setInterval(fix,2500);
})();
