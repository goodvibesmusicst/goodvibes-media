// Una entrada por ebook. La clave es la palabra del comentario y la direccion de la pagina (/voz/).
// enPortada:false = la pagina existe, pero no sale en la lista de la portada.
export const ebooks = [
  ["voz","01","guía","cantantes","Tu voz, grabada","como se merece",["Por qué te suenas raro cuando te grabas","Calentamiento de 10 minutos antes de grabar","La distancia al micro, con una prueba de 3 tomas"]],
  ["coro","02","guía","cantantes","El coro","que se pega",["Encuentra el gancho de tu tema","Arma tu coro en 8 compases","Haz que suba la energía frente al verso"]],
  ["maqueta","03","guía","cantantes","Tu maqueta","desde el celular",["Qué cuarto usar y qué app elegir","En qué orden grabar","Qué mandarle al productor"]],
  ["adlibs","04","guía","cantantes","El mapa","de tus voces",["Qué hace cada voz y dónde va","Halla tu armonía sin saber teoría","Un menú de 20 adlibs para probar"]],
  ["lanzamiento","05","guía","cantantes","30 días","para tu lanzamiento",["Qué hacer cada semana antes de salir","Qué videos grabar","La semana después, que todos olvidan"]],
  ["regalias","06","guía","cantantes","Tu música,","tu plata",["Una canción, dos derechos","Por dónde llega la plata","Cómo registrar tu obra en Ecuador"],false],
  ["errores","07","guía","cantantes","Que te rinda","el estudio",["Lo que te quita tiempo antes de llegar","Tres horas de estudio bien usadas","Checklist para la noche anterior"]],
  ["sonido","08","guía","cantantes","Encuentra","tu sonido",["Arma tu mapa de influencias","Di tu sonido en una frase","Cuatro semanas para probarlo"]],
  ["artista","09","plantilla","cantantes","Preséntate","como artista",["Tu bio en tres líneas","Mensajes listos para productores y sellos","Qué va en tu carpeta de artista"]],
  ["mezcla","10","guía","productores","Voces claras","en la mezcla",["La cadena de la voz, en orden","Hazle espacio a la voz en el beat","Prueba final para saber si se entiende"]],
  ["plantilla","11","plantilla","productores","Plantilla GV","para voces",["Las pistas listas para importar a tu DAW","El mapa de buses y grupos","La guía en PDF para armarla paso a paso"]],
  ["precio","12","guía","productores","Ponle precio","a tu beat",["Calcula lo mínimo que puedes cobrar","Arma tres paquetes","Qué responder cuando te piden rebaja"]],
  ["beats","13","guía","productores","Exclusivo","o licencia",["La diferencia, explicada fácil","Cuatro licencias para tu tienda","Nueve puntos del acuerdo"],false],
  ["808","14","guía","productores","808 y kick","sin pelea",["Elige bien antes de mezclar","Afina el 808","Que se oiga hasta en el celular"]],
  ["stems","15","guía","productores","Stems","que no regresan",["Cómo nombrar cada pista","Con efectos o sin efectos","12 puntos antes de enviar"]],
  ["estudio","16","guía","productores","Tu home studio","por etapas",["Lo mínimo para empezar a grabar","Dónde va cada cosa en el cuarto","Tu lista de compra"]],
  ["cabina","17","guía","productores","Dirige","en la cabina",["La mezcla de audífonos que le das al artista","Diez frases para dirigir","Qué hacer si se bloquea"]],
  ["splits","18","hoja","productores","Hoja de splits","para tu tema",["Qué dos cosas se reparten","Tres formas de repartir la obra","Las hojas listas para llenar"],false],
  ["reto","19","reto","productores","Termina","tu beat en 7 días",["Un paso concreto para cada día","Mezcla en dos horas","Sácalo de tu computadora"]],
].map(([id,n,tipo,para,t1,t2,puntos,enPortada=true])=>({id,n,tipo,para,t1,t2,puntos,enPortada}));
