function pulsar()
	
	{	
	var cabeceraPagina;
	cabeceraPagina=document.getElementById("cabeceraPagina");
	cabeceraPagina.addEventListener('click',alertClick);
	function alertClick()
	
	{
		alert("El contenido es:" + cabeceraPagina.innerHTML);
	},
}
addEventListener('load',pulsar);	
