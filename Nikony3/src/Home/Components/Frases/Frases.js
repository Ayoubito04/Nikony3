const frases=[
    'La accion vence al miedo',
    'El éxito no es la ausencia del fracaso, sino la persistencia',
    'La persistencia vence al miedo',
    'El dolor es temporal, la felicidad es eterna',
     'No importa cuantas veces caigas, lo que importa es levantarte',
     'Es mejor una vida corta con valor que una vida larga sin valor',
     'La felicidad no es la ausencia del dolor, sino la persistencia',
     'Quien tenga miedo a morir que no nazca'

];
const CrearFrase=()=>{
    const numeroAleatorio=Math.floor(Math.random()*frases.length);
    const fraseSeleccionada=frases[numeroAleatorio];
    const fraseSeleccionadaElemento=document.querySelector('.frase');
    fraseSeleccionadaElemento.textContent=fraseSeleccionada;
}
CrearFrase();

