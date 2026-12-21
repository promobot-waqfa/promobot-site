(function(){if(window.__pbStat)return;window.__pbStat=1;
function EN(){try{return document.documentElement.lang==="en"}catch(e){return false}}
function fix(){var els=[].slice.call(document.querySelectorAll("div,span,b,strong,h3,h4,p"));
 for(var i=0;i<els.length;i++){var e=els[i];var t=(e.textContent||"").trim();
  if(t!=="61"&&t!=="٦١")continue;
  var p=e.parentElement;if(!p)continue;var pt=(p.innerText||"");
  if(!/slash|command|أمر|أوامر/i.test(pt))continue;
  e.textContent=EN()?"99+":"٩٩+";e.setAttribute("data-stat","1")}}
fix();setTimeout(fix,800);setTimeout(fix,2000);setInterval(fix,3000);
})();
