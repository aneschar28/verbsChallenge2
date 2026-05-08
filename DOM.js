const verb = document.getElementById("verb");
const traduccion = document.getElementById("traduccion");
const tryagain = document.getElementById("tryagain");
const check = document.getElementById("check");

const preposition = document.getElementById("preposition"); 
const rightpreposition = document.getElementById("rightpreposition");

const score = document.getElementById("score");
const score2 = document.getElementById("score2");
let checkpoint = true;

let i = 0;
let j = 0;
let resultado = 0;
const array = [];


const verbosPrincipales = [
  { verb: "agree", preposition: "with", translation: "estar de acuerdo con" },
  { verb: "agree", preposition: "to", translation: "aceptar" },
  { verb: "apologize", preposition: "for", translation: "disculparse por" },
  { verb: "apply", preposition: "for", translation: "solicitar" },
  { verb: "arrive", preposition: "at", translation: "llegar a (lugares pequeños)" },
  { verb: "arrive", preposition: "in", translation: "llegar a (ciudades o países)" },
  { verb: "ask", preposition: "about", translation: "preguntar sobre" },
  { verb: "ask", preposition: "for", translation: "pedir" },
  { verb: "believe", preposition: "in", translation: "creer en" },
  { verb: "belong", preposition: "to", translation: "pertenecer a" },
  { verb: "borrow", preposition: "from", translation: "pedir prestado de" },
  { verb: "care", preposition: "about", translation: "preocuparse por" },
  { verb: "care", preposition: "for", translation: "cuidar" },
  { verb: "chat", preposition: "with", translation: "charlar con" },
  { verb: "come", preposition: "from", translation: "venir de" },
  { verb: "comment", preposition: "on", translation: "comentar sobre" },
  { verb: "complain", preposition: "about", translation: "quejarse de" },
  { verb: "concentrate", preposition: "on", translation: "concentrarse en" },
  { verb: "consist", preposition: "of", translation: "consistir en" },
  { verb: "convince", preposition: "about", translation: "convencer sobre" },
  { verb: "count", preposition: "on", translation: "contar con" },
  { verb: "deal", preposition: "with", translation: "lidiar con" },
  { verb: "decide", preposition: "on", translation: "decidir sobre" },
  { verb: "depend", preposition: "on", translation: "depender de" },
  { verb: "dream", preposition: "about", translation: "soñar con (pensamientos o sueños)" },
  { verb: "dream", preposition: "of", translation: "soñar con (metas o deseos)" },
  { verb: "escape", preposition: "from", translation: "escapar de" },
  { verb: "excel", preposition: "in", translation: "destacar en" },
  { verb: "focus", preposition: "on", translation: "enfocarse en" },
  { verb: "forget", preposition: "about", translation: "olvidarse de" },
  { verb: "forgive", preposition: "for", translation: "perdonar por" },
  { verb: "graduate", preposition: "from", translation: "graduarse de" },
  { verb: "hear", preposition: "about", translation: "escuchar sobre" },
  { verb: "hear", preposition: "from", translation: "tener noticias de" },
  { verb: "help", preposition: "with", translation: "ayudar con" },
  { verb: "hope", preposition: "for", translation: "esperar" },
  { verb: "insist", preposition: "on", translation: "insistir en" },
  { verb: "joke", preposition: "about", translation: "bromear sobre" },
  { verb: "laugh", preposition: "at", translation: "reírse de" },
  { verb: "learn", preposition: "about", translation: "aprender sobre" },
  { verb: "listen", preposition: "to", translation: "escuchar" },
  { verb: "live", preposition: "in", translation: "vivir en" },
  { verb: "look", preposition: "after", translation: "cuidar" },
  { verb: "look", preposition: "at", translation: "mirar" },
  { verb: "look", preposition: "for", translation: "buscar" },
  { verb: "look", preposition: "into", translation: "investigar" },
  { verb: "pay", preposition: "for", translation: "pagar por" },
  { verb: "plan", preposition: "on", translation: "planear" },
  { verb: "prepare", preposition: "for", translation: "prepararse para" },
  { verb: "protect", preposition: "from", translation: "proteger de" },
  { verb: "provide", preposition: "with", translation: "proveer con" },
  { verb: "react", preposition: "to", translation: "reaccionar a" },
  { verb: "recover", preposition: "from", translation: "recuperarse de" },
  { verb: "refer", preposition: "to", translation: "referirse a" },
  { verb: "rely", preposition: "on", translation: "confiar en" },
  { verb: "reply", preposition: "to", translation: "responder a" },
  { verb: "search", preposition: "for", translation: "buscar" },
  { verb: "smile", preposition: "at", translation: "sonreír a" },
  { verb: "speak", preposition: "about", translation: "hablar sobre" },
  { verb: "speak", preposition: "to", translation: "hablar con" },
  { verb: "spend", preposition: "on", translation: "gastar en" },
  { verb: "study", preposition: "for", translation: "estudiar para" },
  { verb: "suffer", preposition: "from", translation: "sufrir de" },
  { verb: "talk", preposition: "about", translation: "hablar sobre" },
  { verb: "talk", preposition: "to", translation: "hablar con" },
  { verb: "talk", preposition: "with", translation: "hablar con" },
  { verb: "think", preposition: "about", translation: "pensar en" },
  { verb: "think", preposition: "of", translation: "opinar de / pensar en" },
  { verb: "translate", preposition: "into", translation: "traducir a" },
  { verb: "travel", preposition: "to", translation: "viajar a" },
  { verb: "wait", preposition: "for", translation: "esperar" },
  { verb: "worry", preposition: "about", translation: "preocuparse por" },
  { verb: "write", preposition: "about", translation: "escribir sobre" },
  { verb: "work", preposition: "for", translation: "trabajar para" },
  { verb: "work", preposition: "on", translation: "trabajar en" },
  { verb: "ask", preposition: "out", translation: "invitar a salir" },
  { verb: "back", preposition: "up", translation: "apoyar" },
  { verb: "break", preposition: "down", translation: "descomponerse emocionalmente o mecánicamente" },
  { verb: "break", preposition: "up", translation: "terminar una relación" },
  { verb: "bring", preposition: "up", translation: "mencionar un tema" },
  { verb: "call", preposition: "back", translation: "devolver una llamada" },
  { verb: "call", preposition: "off", translation: "cancelar" },
  { verb: "calm", preposition: "down", translation: "calmarse" },
  { verb: "carry", preposition: "on", translation: "continuar" },
  { verb: "catch", preposition: "up with", translation: "ponerse al día con" },
  { verb: "check", preposition: "in", translation: "registrarse" },
  { verb: "check", preposition: "out", translation: "revisar / salir de un hotel" },
  { verb: "clean", preposition: "up", translation: "limpiar" },
  { verb: "come", preposition: "across", translation: "encontrarse con" },
  { verb: "come", preposition: "back", translation: "regresar" },
  { verb: "come", preposition: "in", translation: "entrar" },
  { verb: "come", preposition: "over", translation: "visitar" },
  { verb: "cut", preposition: "off", translation: "interrumpir / cortar" },
  { verb: "do", preposition: "over", translation: "hacer de nuevo" },
  { verb: "dress", preposition: "up", translation: "vestirse elegante" },
  { verb: "drop", preposition: "off", translation: "dejar a alguien en un lugar" },
  { verb: "eat", preposition: "out", translation: "comer fuera" },
  { verb: "end", preposition: "up", translation: "terminar" },
  { verb: "fall", preposition: "apart", translation: "desmoronarse" },
  { verb: "fall", preposition: "behind", translation: "atrasarse" },
  { verb: "fill", preposition: "out", translation: "llenar un formulario" },
  { verb: "find", preposition: "out", translation: "descubrir" },
  { verb: "get", preposition: "along with", translation: "llevarse bien con" },
  { verb: "get", preposition: "away", translation: "escaparse" },
  { verb: "get", preposition: "back", translation: "regresar" },
  { verb: "get", preposition: "by", translation: "arreglárselas" },
  { verb: "get", preposition: "in", translation: "entrar" },
  { verb: "get", preposition: "off", translation: "bajarse" },
  { verb: "get", preposition: "on", translation: "subirse" },
  { verb: "get", preposition: "out", translation: "salir" },
  { verb: "get", preposition: "over", translation: "superar" },
  { verb: "get", preposition: "up", translation: "levantarse" },
  { verb: "give", preposition: "away", translation: "regalar" },
  { verb: "give", preposition: "back", translation: "devolver" },
  { verb: "give", preposition: "up", translation: "rendirse" },
  { verb: "go", preposition: "ahead", translation: "continuar" },
  { verb: "go", preposition: "away", translation: "irse" },
  { verb: "go", preposition: "back", translation: "volver" },
  { verb: "go", preposition: "on", translation: "continuar" },
  { verb: "go", preposition: "out", translation: "salir" },
  { verb: "go", preposition: "through", translation: "pasar por" },
  { verb: "grow", preposition: "up", translation: "crecer" },
  { verb: "hang", preposition: "out", translation: "pasar el rato" },
  { verb: "hang", preposition: "out with", translation: "pasar tiempo con" },
  { verb: "hold", preposition: "on", translation: "esperar" },
  { verb: "keep", preposition: "on", translation: "seguir haciendo algo" },
  { verb: "keep", preposition: "up with", translation: "mantenerse al día con" },
  { verb: "kick", preposition: "out", translation: "expulsar" },
  { verb: "leave", preposition: "out", translation: "omitir" },
  { verb: "let", preposition: "down", translation: "decepcionar" },
  { verb: "log", preposition: "in", translation: "iniciar sesión" },
  { verb: "log", preposition: "out", translation: "cerrar sesión" },
  { verb: "look", preposition: "down on", translation: "menospreciar" },
  { verb: "look", preposition: "forward to", translation: "esperar con ganas" },
  { verb: "look", preposition: "up", translation: "buscar información" },
  { verb: "look", preposition: "up to", translation: "admirar" },
  { verb: "make", preposition: "up", translation: "inventar / reconciliarse" },
  { verb: "move", preposition: "in", translation: "mudarse a" },
  { verb: "move", preposition: "out", translation: "mudarse de" },
  { verb: "pass", preposition: "away", translation: "fallecer" },
  { verb: "pay", preposition: "back", translation: "devolver dinero" },
  { verb: "pick", preposition: "out", translation: "escoger" },
  { verb: "pick", preposition: "up", translation: "recoger / aprender" },
  { verb: "point", preposition: "out", translation: "señalar" },
  { verb: "put", preposition: "away", translation: "guardar" },
  { verb: "put", preposition: "off", translation: "posponer" },
  { verb: "put", preposition: "on", translation: "ponerse ropa" },
  { verb: "put", preposition: "out", translation: "apagar" },
  { verb: "run", preposition: "into", translation: "encontrarse con" },
  { verb: "run", preposition: "out of", translation: "quedarse sin" },
  { verb: "set", preposition: "up", translation: "configurar" },
  { verb: "show", preposition: "up", translation: "aparecer" },
  { verb: "shut", preposition: "down", translation: "cerrar" },
  { verb: "sit", preposition: "down", translation: "sentarse" },
  { verb: "stand", preposition: "up", translation: "levantarse" },
  { verb: "stay", preposition: "up", translation: "quedarse despierto" },
  { verb: "take", preposition: "after", translation: "parecerse a" },
  { verb: "take", preposition: "care of", translation: "cuidar de" },
  { verb: "take", preposition: "off", translation: "quitarse / despegar" },
  { verb: "take", preposition: "out", translation: "sacar" },
  { verb: "talk", preposition: "into", translation: "convencer de" },
  { verb: "tear", preposition: "up", translation: "romper en pedazos" },
  { verb: "throw", preposition: "away", translation: "botar" },
  { verb: "try", preposition: "on", translation: "probarse ropa" },
  { verb: "turn", preposition: "down", translation: "rechazar" },
  { verb: "turn", preposition: "off", translation: "apagar" },
  { verb: "turn", preposition: "on", translation: "encender" },
  { verb: "wake", preposition: "up", translation: "despertarse" },
  { verb: "warm", preposition: "up", translation: "calentar" },
  { verb: "watch", preposition: "out for", translation: "tener cuidado con" },
  { verb: "wear", preposition: "out", translation: "desgastarse" },
  { verb: "work", preposition: "out", translation: "funcionar / ejercitarse" }
];

function contador (){

    i++;
    return i

}

function contador2 (){

    j++;
    return j

}


function scoring () {

   resultado = Math.round(((j)/i)*100);
   score.innerText =  `${resultado}%`;
   score.style.color = score.style.color = `rgb(${(1275/2) - (51 / 8) * resultado}, ${(51 / 8) * resultado - (765/2)}, 0)`;
   
}

function shuffledNumbers(number) {
  

  // crear array [1, 2, 3, ..., number]
  for (let i = 1; i <= number; i++) {
    array.push(i);
  }

  // mezclar array (Fisher-Yates)
  for (let i = array.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));

    [array[i], array[j]] = [array[j], array[i]];
  }

  return array;
}



function newverb() {

    
    verb.innerText = verbosPrincipales[array[i]].verb;
    traduccion.innerText = verbosPrincipales[array[i]].translation;
    preposition.value = "";
    preposition.style.borderColor = "black";
    rightpreposition.innerText = "";
    console.log(verbosPrincipales[array[i]]);
    
    
    
}

function standardizeName(name) {
  return name
    .trim()
    .toLowerCase()

}

function checkingpreposition() {
   
    if (standardizeName(preposition.value) === verbosPrincipales[array[i]].preposition) {
        preposition.style.borderColor = "green"
        contador2();
        
    } else {
        preposition.style.borderColor = "red"
        rightpreposition.innerText = `${verbosPrincipales[array[i]].preposition}`
   
    }

    
}


 

shuffledNumbers(verbosPrincipales.length)
newverb();





check.addEventListener("click", () => {
    if (checkpoint) {
        checkingpreposition();
        contador()
        scoring();
        score2.innerText = i;
        checkpoint = false;
    }
});

tryagain.addEventListener("click", () => {
    newverb();
    checkpoint = true;
});



