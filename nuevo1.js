
var persona={
	nombre:null,
	direccion:null,
	telefono:null,
	setNombre:function(nombre){
		this.nombre=nombre;		
	},
	getNombre:function(){
		return this.nombre;
	},
	setDireccion:function(direccion){
		this.direccion=direccion;		
	},
	getDireccion:function(){
		return this.direccion;
	},
	setTelefono:function(telefono){
		this.telefono=telefono;		
	},
	getTelefono:function(){
		return this.telefono;
	},
}
var fer= Object.create(persona);
fer.setNombre("Fer");
fer.setDireccion("Mar mediterraneo");
fer.setTelefono("5531936743");
alert("nombre:" + fer.getNombre()+  
	"\n direccion: " +fer.getDireccion() +
	"\n telefono: " +fer.getTelefono());