document.querySelectorAll("form input").forEach(function(e,a){var t=e.name;if(t){var l=t.charAt(0).toUpperCase()+t.slice(1);e.id||(e.id="".concat(t,"-").concat(a));var c=document.createElement("label");c.className="field-label",c.htmlFor=e.id,c.textContent=l,e.placeholder=l,e.parentNode.appendChild(c)}});
//# sourceMappingURL=index.ce0bde1f.js.map
