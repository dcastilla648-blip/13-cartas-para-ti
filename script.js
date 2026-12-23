
/* ==========================================
   1. ELEMENTOS PRINCIPALES
========================================== */

const botonComenzar = document.getElementById("comenzar");
const bienvenida = document.querySelector(".bienvenida");
const constelacion = document.getElementById("constelacion");

const estrellas = document.querySelectorAll(".estrella");

const ventanaCarta = document.getElementById("ventana-carta");
const tarjetaModal = document.querySelector(".tarjeta-modal");
const botonCerrar = document.getElementById("cerrar-modal");

const fechaCarta = document.getElementById("fecha-carta");
const tituloCarta = document.getElementById("titulo-carta");
const fraseCarta = document.getElementById("frase-carta");

// Contador
const zonaContador = document.getElementById("zona-contador");
const botonAbrir = document.getElementById("abrir-carta");

const dias = document.getElementById("dias");
const horas = document.getElementById("horas");
const minutos = document.getElementById("minutos");
const segundos = document.getElementById("segundos");

// Sobre y papel
const experienciaSobre = document.getElementById("experiencia-sobre");
const sobre = document.getElementById("sobre");
const solapa = document.getElementById("solapa");

// Contenido de la carta abierta
const numeroContenido = document.querySelector(".numero-carta");
const tituloContenido = document.getElementById("titulo-contenido");
const textoContenido = document.getElementById("texto-contenido");

// Variables de control
let intervaloContador = null;
let fechaSeleccionada = null;

let inicioDeslizamiento = null;
let solapaAbierta = false;

let temporizadorSalida = null;
let temporizadorExpansion = null;
let temporizadorFinal = null;

const musicaFondo = document.getElementById("musica-fondo");

musicaFondo.volume = 0.25;

const musicaCarta = document.getElementById("musica-carta");

musicaCarta.volume = 0.40;

let musicaActiva = musicaFondo;
let musicaSilenciada = false;

const cancionesCartas = {
    "2026-12-25": "Bruno Mars - Count on Me.mp3",
    "2026-12-26": "Jorge Cuellar_ Ysrael Barajas - Reminiscencia.mp3",
    "2026-12-27": "Jorge Cuellar - YUANFEN.mp3",
    "2026-12-28": "Jorge Cuellar - Amor de papel.mp3",
    "2026-12-29": "Morat_ Juanes - 506.mp3",
    "2026-12-30": "Jorge Cuellar_ Ysrael Barajas - IMU.mp3",
    "2026-12-31": "Morat - La Última Vez.mp3",
    "2027-01-01": "Otras Se Pierden.mp3",
    "2027-01-02": "It_s Been A Long_ Long Time.mp3",
    "2027-01-03": "HUMBE - AMOR DE CINE.mp3",
    "2027-01-04": "alex ponce - casi.mp3",
    "2027-01-05": "Jorge Cuellar - AMOR FATI.mp3",
    "2027-01-06": "Jorge Cuellar - SELENE.mp3"
};


/* ==========================================
   2. MODO DE PRUEBA
========================================== */

// true = permite probar todas las cartas.
// false = respeta las fechas de desbloqueo.

const MODO_PRUEBA = false;

/* ==========================================
   REGISTRO DE CARTAS ABIERTAS
========================================== */

// Recuperar las cartas abiertas anteriormente
let cartasAbiertas = JSON.parse(
    localStorage.getItem("cartasAbiertas")
) || [];
console.log("Cartas guardadas:", cartasAbiertas);
console.log("Total:", cartasAbiertas.length);
// Guardar una carta como abierta
function guardarCartaAbierta(fecha) {

    if (!cartasAbiertas.includes(fecha)) {

        cartasAbiertas.push(fecha);

        localStorage.setItem(
            "cartasAbiertas",
            JSON.stringify(cartasAbiertas)
        );
        actualizarContadorEstrellas();

    }

}
// Actualizar el contador de estrellas descubiertas
function actualizarContadorEstrellas() {

    const contador = document.getElementById("estrellas-descubiertas");

    const total = Object.keys(cartas).filter(fecha =>
        cartasAbiertas.includes(fecha)
    ).length;

    contador.textContent = total;

}

/* ==========================================
   ESTADOS VISUALES DE LAS ESTRELLAS
========================================== */


/* ==========================================
   ESTADOS VISUALES DE LAS ESTRELLAS
========================================== */

function actualizarEstadosEstrellas() {

    const ahora = new Date();

    const hoy = [
        ahora.getFullYear(),
        String(ahora.getMonth() + 1).padStart(2, "0"),
        String(ahora.getDate()).padStart(2, "0")
    ].join("-");

    estrellas.forEach(function(estrella) {

        const fecha = estrella.dataset.fecha;

        estrella.classList.remove(
            "estrella-futura",
            "estrella-disponible",
            "estrella-desbloqueada",
            "estrella-abierta"
        );

        // Estado según la fecha
        if (fecha > hoy) {

            estrella.classList.add("estrella-futura");

        } else if (fecha === hoy) {

            estrella.classList.add("estrella-disponible");

        } else {

            estrella.classList.add("estrella-desbloqueada");

        }

        // Comprobar si la carta ya fue abierta
        if (cartasAbiertas.includes(fecha)) {

            estrella.classList.add("estrella-abierta");

        }

    });

}


/* ==========================================
   3. INFORMACIÓN DE LAS 13 CARTAS
========================================== */

const cartas = {

    "2026-12-25": {
    fecha: "25 DE DICIEMBRE",
    titulo: "Un regalo que no viene envuelto",
    frase: "Porque hay regalos que no necesitan moños, solamente palabras sinceras.",
    contenido: `¡Vaya sorpresa, señorita Samanta!

Fíjese usted que hace unos días me encontraba viendo unos videos cuando me topé con una idea que me pareció de lo más bonita. Se trataba de preparar varias cartas para alguien especial, una pequeña sorpresa que se fuera descubriendo con el paso de los días.

Y como a este servidor le pareció una ocurrencia bastante encantadora, decidió ponerse manos a la obra y preparar su propia versión.

No le voy a mentir, hubo que dedicarle su buen rato, pero qué quiere usted que le diga, hay detalles que vale la pena preparar con calma.

Y quisiera aclararle algo: esto no es una petición para que volvamos, tampoco es una súplica ni mucho menos una manera de rogarle algo. No he preparado estas cartas esperando que cambie de opinión. Simplemente quise tener un detalle bonito con usted, porque le guardo cariño y porque hay personas a quienes uno agradece haber conocido.

Así que aquí tiene la primera de trece cartas. Espero que cada una consiga regalarle, aunque sea por un instante, una sonrisa.

¡Feliz Navidad, bonita.`
},

"2026-12-26": {
    fecha: "26 DE DICIEMBRE",
    titulo: "Qué bonita casualidad",
    frase: "A veces, el destino nos regala personas que se convierten en recuerdos inolvidables.",
    contenido: `Fíjese usted, señorita Samanta, que hay recuerdos que tienen la curiosa costumbre de aparecer cuando uno menos los espera.

Y no le voy a negar que, de vez en cuando, me pongo sentimental al recordar tantos momentos que compartimos, las risas, las ocurrencias y lo felices que llegamos a ser. ¡Vaya que vivimos cosas bonitas! Y aunque también hubo sus pequeños tropiezos, me quedo con la fortuna de haber compartido todo aquello con usted.

Esta es mi primera Navidad sin mi princesa, y debo confesarle que se siente un tanto diferente. No sé todavía cómo terminará siendo, pues mientras escribo estas líneas aún no llega la fecha, pero supongo que será una Navidad distinta, una de esas que nos enseñan que las cosas cambian, aunque los recuerdos permanezcan.

También he comprendido algo: por mucho cariño que uno le tenga a alguien, no puede obligar a la vida a tomar un rumbo determinado. A veces, insistir demasiado solamente termina lastimando lo que alguna vez fue bonito.

La vida sigue, señorita, y a uno le corresponde levantarse, aprender de lo vivido y procurar ser mejor persona cada día. No porque los recuerdos deban olvidarse, sino porque también merecemos seguir escribiendo nuevas páginas.

Yo, por mi parte, me quedo con lo bueno, con lo aprendido y hasta con esos poquitos momentos difíciles que también formaron parte de nuestra historia.

Y si algo puedo agradecerle a la vida, es aquella bonita casualidad de haberla conocido.`
},

    "2026-12-27": {
        fecha: "27 DE DICIEMBRE",
        titulo: "Si supieras...",
        frase: "Hay cosas que quizá nunca imaginaste que alguien pensaba de ti.",
        contenido: `Bueno, señorita Samanta, creo que una de las razones por las que existen estas cartas es precisamente esta: hay cosas que siempre quise decirle, pero que por alguna razón no encontraba la manera de expresar.

Y hoy, aprovechando que tengo trece oportunidades para hacerlo, quisiera comenzar por algo que quizá ya se imagina: sus ojos.

Sé que a usted no le encantan demasiado, pero permítame llevarle la contraria, porque para este servidor son una de las cosas más hermosas que ha tenido la fortuna de contemplar.

Y no hablo solamente de su color o de su forma, sino de aquella manera tan suya de mirar. ¡Válgame Dios! Si supiera lo mucho que me gustaba encontrarme con su mirada, especialmente cuando esos ojitos se encontraban con los míos.

No sé si alguna vez se dio cuenta, pero había momentos en los que bastaba con que me mirara para hacerme sentir el hombre más afortunado del lugar.

Y pues me sé de memoria unos ojos que ya no veo. ¡Y qué cosa tan rara! Porque he olvidado fechas, lugares, conversaciones, hasta promesas que algún día juré guardar entre canciones, pero tus ojos no. Todavía recuerdo su color, sus pequeños cambios con el sol, cómo se enchinaban cuando reías y cómo me buscaban cuando nadie más nos veía.

Me sé de memoria tu mirada, aunque ya no soy yo quien la provoca. Y creo que eso es lo que más me toca, porque seguramente hoy alguien más los mira de cerquita. Alguien más sabe cuándo estás triste, aunque digas que estás bien y sonrías porque hay visita. Tal vez alguien más ya descubrió eso que yo tardé meses en aprender: que cuando estabas nerviosa mirabas a otro lado y movías tus manos, y cuando querías un beso no mirabas a ningún otro lado, solo a mí.

Y mira qué ironía: hoy podría cruzarte entre mil personas y reconocerte sin escuchar tu voz, encontrar esos ojos entre la multitud, pero ya no podría preguntarles si todavía se acuerdan de los míos.

Supongo que de eso se trata también perder: dejar de tener algo sin dejar de conocerlo. Porque hace tiempo que ya no sé nada de ti, pero cierro los ojos y todavía sé exactamente cómo me mirabas cuando me querías.

Y quizá un día olvide hasta eso, pero mientras llega ese día, ¡qué triste privilegio el mío! Me sé de memoria unos ojos que ya no veo, que todavía algunas noches los míos siguen buscando sin darse cuenta.`
    },

    "2026-12-28": {
        fecha: "28 DE DICIEMBRE",
        titulo: "Unos cuantos consejos señorita",
        frase: "A veces una sonrisa tiene más luz que mil estrellas.",
        contenido: `¡A ver, señorita! Hoy este servidor ha decidido ponerse un poquito consejero. No se me asuste, que no pienso darle un sermón, solamente quisiera compartirle unas cuantas cosas que espero que recuerde de vez en cuando.

Primero que nada, nunca dude de lo mucho que vale. No permita que un mal día, un comentario desafortunado o un tropiezo le hagan olvidar todas las cosas bonitas que hay en usted.

No tenga miedo de equivocarse. La vida no viene con instrucciones y, aunque a veces uno quisiera tener todas las respuestas, también se aprende caminando, tropezando y volviendo a intentarlo.

Cuide esa sonrisa suya. No la esconda por miedo a lo que puedan pensar los demás. Ríase fuerte, disfrute de las pequeñas cosas y no sienta que necesita una razón extraordinaria para estar feliz.

Y, por favor, no se olvide de usted misma. Cuide su corazón, sus sueños y sus ilusiones. No tiene que poder con todo ni tener la vida resuelta a cada momento. También está bien descansar, pedir ayuda y tomarse las cosas con calma.

Persiga aquello que le haga ilusión, aunque parezca difícil. Ojalá nunca le falten motivos para levantarse con ganas de descubrir qué cosa bonita le tiene preparada la vida.

Y si algún día siente que el mundo le ha dado la espalda, recuerde que por aquí hubo alguien que siempre quiso verla triunfar, que celebró sus alegrías y que deseó de corazón verla feliz. Alguien que, sin importar los caminos que tome la vida, seguirá siendo su fan número uno.

Y yo, por mi parte, todas las noches le pido a Diosito que la cuide mucho. Que la ayude con esos problemas que quizá no le cuenta a nadie, que no permita que tome caminos que puedan hacerle daño y que siempre sepa encontrar el rumbo correcto.

Le pido que le ayude a entender que no está sola, porque, aunque a veces quiera hacerse la fuerte, en el fondo también sigue siendo esa niña que necesita tranquilidad, amor y empatía. Que nunca le falte alguien que la escuche, que la comprenda y que le recuerde que no tiene que cargar con todo ella solita.

También le pido que la acompañe a cumplir cada una de sus metas, incluso aquellas en las que yo ya no tenga un lugar. Porque, si algo tengo claro, es que me dolería mucho verla pasar por momentos difíciles, pero me haría inmensamente feliz saber que está bien, que está creciendo y que está consiguiendo todo aquello que alguna vez soñó.

Y aunque nuestros caminos ya no sean los mismos, créame, señorita, que siempre habrá alguien por aquí alegrándose sinceramente de cada uno de sus logros.

Y hay una cosita más que quisiera pedirle, señorita: nunca permita que alguien la quiera menos de lo que merece. No se conforme con un cariño a medias, no tenga que rogar por atención y jamás piense que pedir amor, respeto y comprensión es pedir demasiado.

Y si alguna vez alguien le pregunta cómo es que sabe que merece tanto cariño, cuéntele que hubo una vez un loco que estuvo profundamente enamorado de usted. Uno que se esmeraba por sacarle una sonrisa, que le escribía cosas bonitas, que le cantaba al oído y que, aun cuando las cosas dejaron de ser como antes, decidió preparar una galaxia entera solamente para ella.

No se lo cuento para que compare a nadie ni para que viva mirando al pasado, sino para que nunca olvide que merece sentirse querida, valorada y especial.

Y si algún día la vida se pone difícil, señorita, no se me achicopale. Que usted tiene mucho por delante y todavía le quedan un montón de cosas bonitas por descubrir.`
},

    "2026-12-29": {
        fecha: "29 DE DICIEMBRE",
        titulo: "Las pequeñas cosas.",
        frase: "Porque lo extraordinario también vive en los detalles más sencillos.",
        contenido: `Fíjese usted, señorita, que a veces uno piensa que los grandes momentos son los que más se quedan en la memoria, pero con el tiempo descubre que también hay pequeñas cosas que terminan ocupando un lugar enorme en el corazón.

Por ejemplo, su mirada. ¡Válgame Dios! No importaba cuánto tiempo llevara conociéndola, todavía conseguía ponerme nervioso cuando me miraba. Y eso que uno quisiera hacerse el interesante, conservar la compostura y aparentar que tiene todo bajo control, pero bastaba con que usted me mirara para echar a perder semejante actuación.

También recuerdo cómo le gustaba dar vueltas, esa risa suya cuando se ponía nerviosa y aquella manera tan particular de hablar rapidísimo cuando tenía muchas cosas que contarme. ¡Y vaya que tenía cosas que contar! A veces hablaba tanto que terminaba por callarla con un beso.

Y qué decir de cuando comíamos juntos. Parecía que nunca se nos acababan las razones para reír. Cualquier tontería podía convertirse en el mejor momento del día.

Ahora que lo pienso, quizá esas eran las cosas que hacían tan especiales nuestros días: no necesitábamos grandes planes ni ocasiones extraordinarias. A veces bastaba con estar juntos para que cualquier momento se volviera un buen recuerdo.

Me hubiera gustado capturar cada instante contigo, guardarlos en una cajita para revivirlos una y otra vez: el escalofrío de nuestras primeras miradas, el temblor de mi mano al tomar la tuya y el calor de tu aliento sobre mi piel.

Me hubiera gustado frenar el tiempo, guardar la dulzura de tu sonrisa y la luz de tus ojos como un tesoro escondido. Pero el amor no está hecho para ser congelado, está hecho para ser vivido. Así que me conformo con atesorar cada momento, sabiendo que, cuando algo se vive de verdad, deja una huella que el tiempo difícilmente puede borrar.

Y sabe, señorita, hay algo que he comprendido con el tiempo. Me di cuenta de que estaba enamorado de usted cuando la perdí, pero descubrí que estaba loco por usted cuando pude verla a lo lejos y verla feliz.

Porque, aunque ya no compartamos aquellos pequeños momentos, me sigue pareciendo bonito saber que puede sonreír, reírse y disfrutar de la vida.

Al final, creo que eso también forma parte de querer a alguien: aprender a agradecer las pequeñas cosas que alguna vez hicieron tan grandes nuestros días.`
},

    "2026-12-30": {
        fecha: "30 DE DICIEMBRE",
        titulo: "Un cumpleaños diferente",
        frase: "No todas las palabras encuentran su momento a la primera.",
        contenido: `Fíjese usted, señorita Samanta, que hoy le toca a este servidor cumplir un año más. Y aunque los cumpleaños suelen ser fechas para celebrar lo que viene, también son buenos momentos para mirar atrás y agradecer lo que la vida nos ha permitido vivir.

Y hablando de cumpleaños, todavía recuerdo muy bien el primero que compartimos.

Un día antes me llevó a comer y me dio un regalote. ¡Vaya sorpresa que me tenía preparada! Ese día hasta a mi papá le dije «amor». JAJAJA. Y después llegó la invitación para acompañarnos a la comida de mi cumpleaños.

Todavía recuerdo aquella gelatina que me preparó. ¡Señorita, le aseguro que ha sido la mejor que he comido en mi vida! También recuerdo que fue la primera vez que entró a mi casa y, jajaja, ya sabe que no pude cumplir aquella promesa, ¿verdad?

Pero ¿sabe algo? No me arrepiento de haberle abierto las puertas de mi casa. Usted hizo muy feliz a todos, pero especialmente a mí.

Y es que consiguió algo que quizá nunca le dije con suficiente claridad: me hizo tener ilusión por celebrar mi cumpleaños. Y eso tiene mucho mérito, porque la verdad es que nunca ha sido una fecha que me guste demasiado.

Y quizá mi regalo de cumpleaños para mí sea poder decirle una vez más, con todo el cariño que le tengo: te amo, mi princesita hermosa.

Y hay algo que quisiera decirle, señorita Samanta. No sé si tenía pensado felicitarme hoy, y si es así, la verdad es que me haría mucha ilusión recibir unas palabras suyas. Pero quiero que sepa algo: si lo hace solamente porque leyó esta carta, no se preocupe, no quisiera que naciera de un compromiso ni que sintiera que tiene que hacerlo. Prefiero que cualquier palabra que venga de usted sea porque realmente le nació decirla.

Este nuevo año trae consigo muchas cosas que todavía desconozco. Espero seguir creciendo, cumplir mis sueños, aprender de mis errores y convertirme poco a poco en alguien de quien pueda sentirme orgulloso.

Y, por supuesto, espero que a usted también le esperen muchísimas cosas bonitas.`
},


    "2026-12-31": {
        fecha: "31 DE DICIEMBRE",
        titulo: "Brindemos por lo vivido",
        frase: "Hay sentimientos que merecen despedir el año con unas palabras.",
        contenido:  `¡Vaya, señorita Samanta! Parece que otro año está a punto de despedirse. Y qué curioso resulta mirar hacia atrás y descubrir cuántas cosas pueden suceder en apenas doce meses. Algunas nos hacen reír, otras nos enseñan a ser más fuertes y unas cuantas se quedan guardadas en el corazón.

No voy a negar que resulta un tanto extraño pensar que esta vez no recibiremos el año juntos. Seguramente habrá momentos en los que me acuerde de cómo imaginábamos estas fechas y de todas aquellas pequeñas ilusiones que alguna vez compartimos.

Y también quisiera pedirle perdón por las veces en las que pude haber sido demasiado insistente. Sé que quizá no siempre supe encontrar la manera correcta de demostrarle todo lo que sentía, pero hay algo que tengo muy claro: usted es el amor de mi vida y no quisiera perderla.

Me gusta demasiado, señorita Samanta. Y es que solo tengo esta vida para demostrarle cuánto la amo. No sé qué nos tenga preparado el futuro, pero quería que supiera que lo que siento por usted ha sido de lo más bonito que me ha tocado vivir.

Al final, solo tenemos esta vida, y yo quería aprovecharla para hacerle saber lo especial que ha sido usted para mí.

Pero tampoco quiero que esta carta se convierta en una tristeza. Prefiero recordar lo bonito, agradecer lo que vivimos y reconocer que, aunque las cosas hayan tomado otro rumbo, hubo momentos que hicieron que aquel año valiera muchísimo la pena.

Así que, señorita, si me permite, quisiera brindar por usted. Por sus alegrías, por sus nuevos comienzos, por cada sueño que consiga cumplir y por todas esas cosas bonitas que todavía le esperan.

Ojalá este nuevo año le regale motivos para reír hasta que le duela el estómago, personas que la quieran sinceramente y experiencias que algún día recuerde con una sonrisa.

Y si algo he aprendido, es que no siempre podemos elegir cómo se escriben las historias, pero sí podemos agradecer los capítulos que tuvimos la fortuna de vivir.

Por eso, esta noche levantaré mi copa por lo que fue, por lo que aprendí y, especialmente, por todo lo bueno que deseo que venga para usted.

¡Feliz Año Nuevo, señorita Samanta!`
},


    "2027-01-01": {
        fecha: "1 DE ENERO",
        titulo: "Una versión nueva de mí",
        frase: "Si pudiera pedir algo bonito para este año, empezaría por desearte felicidad.",
        contenido:  `Cuando el reloj marque las 00:00 y la fecha sea 1/1/2027, se cerrará uno de los capítulos más duros de mi vida.

Termina un año en el que lloré, perdí y aprendí.

Un año más que me puso a prueba más de lo que imaginaba. Perdí cosas que creía para siempre y entendí que no todo el mundo se queda.

Aprendí que amar también duele y que el silencio a veces pesa más que las palabras.

Este año me rompió, pero también me enseñó a levantarme solo, a seguir cuando no podía más. Hoy no solo termina un año, termina una versión de mí que sufrió demasiado, porque, aunque dolió, resistí.

Y ahora estoy listo para el 2027, para vivir y sanar.

Quiero aprender a perdonarme por las veces que no supe hacer las cosas bien, por las decisiones que tomé y por todo aquello que, aunque hubiera querido, no pude cambiar.

Quiero volver a ilusionarme con mis sueños, trabajar por lo que tanto deseo y demostrarme que todavía tengo muchísimo por vivir. No quiero que lo difícil de este año me haga olvidar todas las cosas bonitas que todavía pueden esperarme.

También quiero volver a disfrutar de mí mismo, de mis ocurrencias, de mis pequeños logros y de esas cosas que antes me hacían feliz sin necesitar demasiado. Quiero aprender a estar orgulloso de la persona que soy, incluso cuando todavía tenga cosas por mejorar. Porque entendí que no necesito tenerlo todo resuelto para merecer días bonitos, ni esperar a que alguien llegue para comenzar a vivirlos.

Y si algo quisiera llevarme de este año, es la certeza de que, incluso después de los momentos más complicados, siempre existe la posibilidad de comenzar otra vez.

Y también, jajaja, quiero volver a sentir mariposas por alguien. Quiero volver a esperar un mensaje con nervios, mandar uno y aventar el teléfono por la emoción. Quiero volver a ilusionarme con esos pequeños detalles que hacen que el corazón se sienta contento. Quiero amar otra vez, sin miedo a descubrir lo bonito que puede ser compartir la vida con alguien.

Y quién sabe, jajaja, a lo mejor la vida me sorprende y termino enamorándome otra vez de esa miradita suya. Aunque, por ahora, dejaré que el destino haga sus travesuras.

Sé que también fue un año complicado para ti, pero te deseo lo mejor. Ojalá este 2027 te regale muchísimos motivos para sonreír, que consigas todo aquello por lo que tanto has trabajado y que nunca te falten razones para sentirte orgullosa de ti misma.

Que este año sea bonito para ambos, que podamos crecer, aprender y encontrar felicidad en los caminos que nos toque recorrer.

Y antes de despedirme, señorita, quisiera dejarle una pequeña curiosidad: si estas cartas tienen algo en común, es que ninguna fue escrita por casualidad. Detrás de cada una hay un recuerdo, una sonrisa, una ocurrencia o algo que alguna vez quise decirle y que hoy, por fin, encontré la manera de compartir.

Así que no se me adelante, que todavía quedan unas cuantas sorpresas por descubrir. Y quién sabe, quizá entre tantas palabras encuentre alguna que consiga hacerla sonreír como aquella vez en la que todavía éramos nosotros.

Por ahora, disfrute mucho este comienzo de año. Y recuerde que mañana este servidor tendrá otra historia que contarle.

¡No se me pierda, señorita! Que la siguiente carta ya la está esperando. 🦇

¡Feliz 2027, señorita Samanta!`
},

    "2027-01-02": {
        fecha: "2 DE ENERO",
        titulo: "Todo lo que aprendí de ti",
        frase: "Crecer también significa aprender a querer de una manera más bonita.",
        contenido: `Fíjese usted, señorita Samanta, que hay personas que llegan a nuestra vida sin saber que terminarán enseñándonos tantas cosas. Y lo curioso es que muchas de esas lecciones no llegan en grandes discursos, sino en momentos tan sencillos que uno ni siquiera se da cuenta de que está aprendiendo.

Usted me enseñó que, por complicado que parezca un problema, casi siempre existe una solución. Que a veces basta con respirar, pensar las cosas con calma y no darse por vencido a la primera dificultad.

También me enseñó a tener paciencia. Y eso que usted siempre decía que no era precisamente la persona más paciente del mundo. ¡Vaya ironía, señorita! Resulta que terminó enseñándome algo que quizá ni usted sabía que podía enseñar.

También aprendí que no todas las personas expresan el cariño de la misma manera, que cada quien tiene sus propios tiempos y que escuchar de verdad puede ser una de las formas más bonitas de demostrarle a alguien que nos importa. Quizá antes no comprendía del todo algunas cosas, pero conocerla me ayudó a mirar más allá de mi propia manera de pensar.

Y quizá una de las lecciones más grandes que me dejó usted fue enseñarme a amar a alguien. A demostrar cariño, a cuidar los pequeños detalles y a darlo todo por la persona que uno quiere. Tal vez lo aprendí un poquito tarde y hubo cosas que debí hacer mejor, pero no por eso deja de ser una de las enseñanzas más importantes que me llevo de nuestra historia.

Usted me enseñó lo bonito que puede ser querer a alguien de verdad, y por eso siempre voy a agradecerle haber formado parte de ese aprendizaje.

Supongo que de eso también se trata conocer a alguien: no solamente de los momentos que compartimos, sino de todo aquello que nos llevamos cuando nuestros caminos toman rumbos distintos.

Y hay algo más que quisiera pedirle, señorita: no deje que alguien más le hable de Batman como lo hacía yo. Y si algún día alguien la llama Gatúbela, espero que por un instante recuerde a aquel muchacho que alguna vez soñó con formar una Batifamilia a su lado. ¡Vaya ocurrencias las nuestras! Quién diría que hasta habíamos imaginado toda una vida de superhéroes juntos.

Y, por cierto, todavía tenemos un baile pendiente.

Y hablando de ese baile pendiente, hay algo que quisiera recordarle, señorita: yo siempre quise bailar una sola canción a su lado. It's Been a Long, Long Time. ¿La recuerda? Es aquella canción que me hacía pensar en el Capitán América y en ese momento que tanto esperaba.

Quizá nunca se lo expliqué de esta manera, pero siempre imaginé que algún día tendría la oportunidad de bailar esa canción con usted. Porque, así como Steve Rogers, yo también perdí al amor de mi vida y, de alguna manera, me quedé con la ilusión de volver a encontrarla.

No sé si algún día lleguemos a bailar esa canción, ni si la vida nos tenga preparado un momento parecido. Pero si alguna vez vuelve a escucharla, espero que recuerde que hubo un muchacho que soñaba con tener ese baile con usted.

Y quizá esa sea la diferencia entre el Capitán y yo, señorita: él tuvo la oportunidad de regresar a casa después de tantos años, pero este servidor no puede viajar al pasado y, por más que lo intentó, nunca descubrió cómo teletransportarse. JAJAJA.

Así que me tocará conformarme con guardar aquella ilusión y esperar que, si algún día la vida nos concede ese baile, podamos disfrutarlo como alguna vez lo imaginé.

Así que, señorita Samanta, gracias por las lecciones, por las risas y por todas esas cosas que, sin proponérselo, me ayudó a descubrir de mí mismo.

Espero que yo también le haya dejado algún aprendizaje bonito.

Y si algún día alguien le pregunta qué aprendió de aquel muchacho que se hacía llamar Batman, espero que pueda recordar alguna de sus ocurrencias, alguna sonrisa que le haya sacado o alguna de esas pequeñas locuras que tanto lo caracterizaban. ¡Y si no recuerda ninguna, señorita, tendré que aceptar que me faltó hacer mejor mi trabajo! JAJAJA.

Aunque, pensándolo bien, todavía me queda una misión: conseguir que sonría al menos una vez con cada una de estas cartas. No sé si lo lograré, pero este servidor no piensa rendirse tan fácilmente con semejante propósito.

Así que guarde bien esta carta, señorita, que todavía quedan historias, recuerdos y alguna que otra sorpresa esperando por usted. Y quién sabe, quizá cuando llegue a la última descubra que entre todas ellas había algo que este Batman llevaba mucho tiempo queriendo contarle.

Por ahora no le diré más. ¡Que se supone que las sorpresas no se revelan antes de tiempo! JAJAJA. 🦇`
},

    "2027-01-03": {
        fecha: "3 DE ENERO",
        titulo: "Lo que hoy entiendo",
        frase: "A veces el corazón tiene más historias de las que alcanza a contar.",
        contenido: `Fíjese usted, señorita Samanta, que con el paso del tiempo uno comienza a mirar ciertas cosas de manera diferente. Hay momentos que, mientras los vivimos, no alcanzamos a comprender del todo, pero que después, con un poquito más de experiencia, nos enseñan lo que quizá debimos entender desde el principio.

Y si algo he aprendido al mirar nuestra historia, es que no siempre supe hacer las cosas de la mejor manera.

Hubo ocasiones en las que pude haber escuchado más, tenido más paciencia o simplemente haberme detenido un momento para comprender cómo se sentía usted. A veces uno se concentra tanto en lo que siente que olvida que la otra persona también tiene su propio mundo, sus preocupaciones y sus maneras de ver las cosas.

Hoy entiendo que escuchar no significa simplemente quedarse callado mientras alguien habla. Significa intentar comprender lo que la otra persona necesita, incluso cuando no sabe exactamente cómo expresarlo. Entiendo que hubo momentos en los que quizá necesitaba menos explicaciones de mi parte y más comprensión. Y aunque me habría gustado entenderlo antes, agradezco haberlo aprendido, porque no quiero volver a cometer ese error.

No le digo esto para justificarme, señorita. Al contrario, creo que reconocer los propios errores también es una forma de crecer.

Sé que el cariño, por sí solo, no siempre es suficiente. También hacen falta comprensión, respeto, comunicación y pequeños esfuerzos que demuestren lo que uno siente.

Y aunque no puedo regresar el tiempo para cambiar ciertas cosas, sí puedo aprender de ellas. Quiero llevarme esas lecciones a cada aspecto de mi vida y procurar no cometer los mismos errores con las personas que quiero.

No pretendo que esta carta cambie nada ni que usted tenga que decirme algo al respecto. Simplemente quería reconocerlo, porque nuestra historia también merece ser recordada con honestidad.

Al final, nadie llega a la vida de otra persona siendo perfecto. Pero qué bonito sería que todos tuviéramos la disposición de aprender, mejorar y convertirnos en alguien que sepa querer un poquito mejor.

Y si algún día recuerda nuestra historia, espero que pueda hacerlo sabiendo que también hubo un muchacho que, después de equivocarse, se tomó el tiempo de pensar, aprender y reconocer aquello que pudo haber hecho mejor. No fui perfecto, señorita, pero lo que compartimos fue importante para mí, y precisamente por eso merece que también reconozca mis errores.

Supongo que crecer también consiste en eso: aprender a mirar atrás sin querer cambiarlo todo, pero procurando que lo vivido nos ayude a ser mejores.

Y antes de despedirme, señorita, quisiera dejarle una última cosita.

Si ha llegado hasta aquí, espero que al menos haya conseguido sacarle una sonrisa a ese rostro que tantas veces tuve la fortuna de contemplar. ¡Que tampoco crea que este servidor ha preparado trece cartas para dejarla seria! JAJAJA.

Pero hay algo que quisiera que hiciera: cuando termine de leer todas estas cartas, vuelva a pensar en ellas por un momento. No las mire solamente como trece mensajes separados, sino como pequeñas piezas de una misma historia. Cada una tiene algo que contarle, un recuerdo que compartir, una lección que agradecer o una palabra que quizá llevaba demasiado tiempo esperando salir.

Y tal vez, cuando llegue a la última, consiga comprender por qué este Batman decidió convertir tantos recuerdos en trece pequeñas cartas.

No se me adelante, señorita. Todavía quedan algunas páginas por descubrir y, créame, esta historia aún tiene algo más que contarle. 🦇`
},
    

    "2027-01-04": {
        fecha: "4 DE ENERO",
        titulo: "Aunque no haya sido para siempre",
        frase: "Porque incluso los días inesperados pueden regalarnos algo maravilloso.",
        contenido:  `Fíjese usted, señorita Samanta, que cuando uno comienza una historia bonita, difícilmente se pone a pensar en cómo terminará. Uno simplemente disfruta, hace planes, guarda ilusiones y llega a creer que ciertas personas estarán presentes en todos los capítulos que vienen.

Y creo que eso nos pasó alguna vez.

Hubo un tiempo en el que imaginé muchísimas cosas a su lado. Días que todavía no llegaban, lugares que queríamos conocer y momentos que, en aquel entonces, parecían tener todo el tiempo del mundo para suceder.

Pero la vida tiene sus propias maneras de sorprendernos. A veces cambia los planes, nos lleva por caminos distintos y nos enseña que no todo sucede como lo imaginábamos.

Y a veces pienso en la otra versión de nosotros. La que no dudó, la que no se escondió, la que se tomó de la mano aquella tarde y simplemente se quedó.

La otra versión de nosotros no tuvo miedo, no midió el tiempo ni la razón; solo dejó que las miradas hablaran y que se escuchara de fondo su canción.

En esa historia caminábamos más despacio y nos reíamos sin mirar el reloj. Y cada «tal vez» que nos dijimos terminó convirtiéndose en un «aquí estoy».

La otra versión de nosotros sí se atreve, sí se besa bajo la misma ciudad, sí convierte cada coincidencia en un lugar para quedarse un poquito más.

A veces me pregunto si en algún lugar de este mundo esa historia sí se escribió. Si hay un par de nosotros riendo por todo lo que aquí ya no pasó.

Y mientras el destino decide si vuelve a cruzar nuestros caminos, me gusta pensar que esa otra versión de nosotros no está tan lejos de esta realidad. Porque si algún día volvemos a mirarnos como la primera vez que nos vimos, tal vez no tengamos que imaginarla más. Tal vez esa otra versión de nosotros solo estaba esperando que nos atreviéramos a volver a empezar.

Durante un tiempo pensé que, si algo era verdaderamente bonito, tenía que durar para siempre. Hoy entiendo que su importancia no depende únicamente de cuánto tiempo permanece en nuestra vida.

Porque, aunque nuestra historia no haya continuado como alguna vez imaginamos, eso no cambia lo que significó para mí. No borra las risas, los abrazos, las ocurrencias ni todas esas tardes que hicieron más bonitos mis días.

Y si algún día alguien me pregunta por usted, no quisiera recordarla solamente como alguien que se fue, sino como una persona con quien tuve la fortuna de vivir una etapa muy especial.

No todas las historias necesitan un final perfecto para haber sido maravillosas.

Así que gracias, señorita Samanta, por haber sido parte de la mía. Por los capítulos que escribimos juntos y por todo aquello que, aunque ya pertenezca al pasado, seguirá teniendo un lugar en mis recuerdos.

Y antes de irme, señorita, espero que esta carta le haya sacado aunque sea una sonrisita. Que tampoco quiero que piense que Batman se ha vuelto demasiado serio; todavía me quedan unas cuantas ocurrencias bajo la capa. JAJAJA.

Pero quisiera pedirle algo: cuando termine de leer las trece cartas, tómese un momentito para volver a recorrerlas en su memoria. Quizá entonces descubra que cada una tenía una pequeña razón para estar ahí, y que incluso las historias que parecen hablar de cosas distintas pueden guardar un mismo sentimiento entre sus páginas.

Por ahora no le contaré más. Ya sabe que este servidor es bastante bueno preparando sorpresas, pero no tanto guardando las ganas de contarlas. ¡Todavía nos quedan algunas páginas, señorita! 🦇`
},

    "2027-01-05": {
        fecha: "5 DE ENERO",
        titulo: "Todo lo bonito que le espera",
        frase: "No sabemos qué traerá mañana, pero siempre podemos recibirlo con esperanza.",
        contenido: `¡Caramba, señorita! Si algo quisiera pedirle a la vida para usted, sería que nunca le falten motivos para sentirse feliz.

Quisiera que consiga todo aquello por lo que tanto ha trabajado, que sus esfuerzos den frutos y que algún día pueda mirar hacia atrás y sentirse orgullosa de todo lo que ha logrado.

Ojalá nunca deje de perseguir sus sueños, incluso cuando parezcan demasiado lejanos. Que tenga el valor de intentarlo, la paciencia para esperar y la fuerza para levantarse cuando las cosas no salgan como esperaba.

Deseo que conozca lugares maravillosos, que tenga aventuras que contar, que se rodee de personas que la quieran sinceramente y que encuentre felicidad hasta en los días más sencillos.

Y no se olvide de disfrutar el camino, señorita. No espere a cumplir todas sus metas para permitirse ser feliz. Salga, conozca, ríase hasta que le duela el estómago, tome fotografías de esos días que quisiera recordar para siempre y atrévase a vivir experiencias que algún día pueda contar con una sonrisa. Que la vida no solamente se trata de llegar a donde uno quiere, sino también de disfrutar todo lo bonito que sucede mientras llega.

Espero que nunca pierda esa manera tan suya de reír, que siga descubriendo cosas nuevas y que jamás permita que las dificultades le hagan olvidar lo mucho que vale.

Y si algún día consigue alguno de esos sueños que tanto anhela, espero que se tome un momento para celebrarlo. ¡Nada de hacerse la modesta, señorita! Que cada logro merece su festejo.

No sé qué caminos le tenga preparada la vida, ni qué personas conocerá en ellos, pero de corazón deseo que sean caminos llenos de cosas buenas.

Porque, aunque nuestros caminos ya no sean necesariamente el mismo, eso no significa que haya dejado de desearle lo mejor.

Así que vaya y conquiste el mundo, señorita Samanta. Todavía tiene muchísimas historias por vivir y estoy seguro de que le esperan cosas extraordinarias.

Y si algún día, entre tantas aventuras y cosas bonitas que le tenga preparada la vida, se encuentra recordando estas cartas, espero que lo haga con una sonrisa. No como algo que tenga que cargar consigo, sino como un pequeño recuerdo de alguien que, en su momento, deseó de todo corazón verla cumplir sus sueños.

Porque si algo quisiera que se llevara de estas palabras, señorita Samanta, es que su felicidad siempre será algo digno de celebrar, incluso cuando quien se alegre por ella ya no esté a su lado.

P. D. Una última recomendación de este servidor: no se me olvide comer bien, descansar y darse algún gustito de vez en cuando. ¡Que hasta las personas destinadas a conquistar el mundo necesitan recargar energías!

Y si algún día se convierte en una mujer famosísima, recuerde que este Batman ya le deseaba todo el éxito desde antes. JAJAJA.

Y aunque Batman ya no esté en su día a día, David seguirá deseándole lo mejor. Que la vida la sorprenda con cosas maravillosas, señorita, porque de corazón merece ser muy feliz.

¡PERO SHHH! Esa información es confidencial. No revele la identidad del caballero detrás de la capa. JAJAJA TQM. 🤫🦇`
},

    "2027-01-06": {
        fecha: "6 DE ENERO",
        titulo: "¿Continuará...?",
        frase: "Hay palabras que no buscan una respuesta, solamente encontrar un lugar donde quedarse.",
        contenido:`Fíjese usted, señorita Samanta, que hemos llegado a la última de estas trece cartas. ¡Vaya aventura! Quién diría que aquel pequeño video que encontré terminaría convirtiéndose en tantas palabras, recuerdos y sentimientos.

[[VIDEO_CARD]]

Y quizá se pregunte por qué decidí hacer todo esto de esta manera. La verdad, señorita, es que todavía no me siento capaz de ir a verla. No sé si sería bien recibido y, para serle sincero, tampoco me siento listo para encontrarme con usted, aunque no le voy a negar que me encantaría.

Por eso decidí hacer algo diferente. Sé que esta no es la misma página que aquella idea original, pero tampoco quería limitarme a copiarla y hacer las cartas para después terminar aquí. Quería hacer algo mío, ponerle un poquito de mi imaginación, dedicarle tiempo y conseguir que fuera especial. Quería que cada detalle tuviera algo de mí, que no solamente leyera mis palabras, sino que pudiera descubrir todo lo que preparé detrás de ellas.

Y si se lo pregunta, sí, señorita Samanta, todavía la quiero. Todavía la extraño, todavía me gusta, todavía pienso en usted y todavía la amo. No quería terminar estas cartas sin responderle a esa pregunta, por si alguna vez se le pasó por la cabeza.

Sé que usted me dijo que ya no me ama, y está bien. No voy a discutir sus sentimientos ni a pedirle que sienta algo diferente. Créame que hubo momentos en los que me habría gustado hacer muchas cosas de otra manera. ¡Vaya que hasta llegué a imaginar aparecer en su fiesta montado a caballo! JAJAJA. Ya sabe que siempre había querido que saliéramos así, y yo nunca quise o simplemente no podía hacerlo.

Pero creo que, con el tiempo, aprendí algo. O quizá sería más correcto decir que por fin lo entendí: tengo que ser paciente con la vida. No puedo apresurar las cosas ni decidir cómo deben suceder. Hay momentos en los que simplemente toca dejar que el tiempo siga su curso.

Y quizá estas trece cartas sean mi último gran acto de amor hacia usted. No porque espere que cambie de opinión, ni porque quiera recibir algo a cambio, sino porque quería hacer algo especial con todo este cariño que todavía le tengo.

No espero que responda a cada una de mis palabras, ni que tenga que decirme algo después de leerlas. Solamente espero que le hayan gustado, que haya disfrutado cada pequeño detalle y que, entre tantas historias y recuerdos, este servidor haya conseguido sacarle por lo menos una sonrisa.

Si llegó hasta aquí, primero quisiera agradecerle por haberse tomado el tiempo de leer cada una de ellas. Cada carta guardaba algo distinto, algo que quería contarle y que, de una manera u otra, forma parte de nuestra historia.

No voy a mentirle, señorita. Intenté acostumbrarme a vivir sin usted, seguí adelante, continué persiguiendo mis sueños y aprendiendo de todo lo que pasó. Y aunque he conseguido avanzar, hay algo que todavía quiero decirle.

Cuando imagino mi futuro, cuando pienso en todas esas metas que quiero cumplir, en los lugares que quiero conocer y en la persona en la que deseo convertirme, todavía existe una parte de mí que quisiera compartir todo eso con usted.

No porque no pueda construir mi vida por mi cuenta, sino porque, si pudiera elegir con quién compartir tantas cosas bonitas, todavía me gustaría que fuera usted.

No sé qué piensa usted de todo esto, ni qué siente al leer estas palabras. Tampoco pretendo que tenga una respuesta para mí. Solamente quería ser sincero, como he intentado serlo en cada una de estas cartas.

Y antes de terminar, quisiera aprovechar para desearle un muy feliz cumpleaños a su mami. Espero que pase un día precioso, rodeada de mucho cariño, que disfrute muchísimo y que la vida le regale salud y muchos años más para seguir compartiendo momentos bonitos con su familia. De mi parte, le mando una felicitación muy especial.

No sé si nuestra historia continuará, señorita Samanta. No sé si la vida volverá a cruzar nuestros caminos de una manera distinta o si cada quien seguirá escribiendo su propia historia.

Pero, por ahora, no quisiera ponerle un punto final a algo cuyo futuro desconozco.

¿Continuará...?

P. D. Te amo. ❤️`
},
    }



/* ==========================================
   4. CARGAR EL CONTENIDO DE CADA CARTA
========================================== */

/* ==========================================
   4. CARGAR EL CONTENIDO DE CADA CARTA
========================================== */

const ENLACE_VIDEO =
    "https://www.tiktok.com/@hastael24/photo/7715109347356888353?is_from_webapp=1&sender_device=pc&web_id=7490091265355548166";


function crearTarjetaVideo() {

    const tarjeta = document.createElement("div");
    tarjeta.className = "tarjeta-video";

    const icono = document.createElement("div");
    icono.className = "video-icono";
    icono.textContent = "▶";

    const titulo = document.createElement("h3");
    titulo.textContent = "Este es el video que empezó todo";

    const descripcion = document.createElement("p");
    descripcion.textContent =
        "Una pequeña idea que terminó convirtiéndose en trece cartas.";

    const enlace = document.createElement("a");
    enlace.className = "enlace-video";
    enlace.href = ENLACE_VIDEO;
    enlace.target = "_blank";
    enlace.rel = "noopener noreferrer";
    enlace.textContent = "Entrar a ver el video ↗";

    tarjeta.appendChild(icono);
    tarjeta.appendChild(titulo);
    tarjeta.appendChild(descripcion);
    tarjeta.appendChild(enlace);

    return tarjeta;
}


function cargarContenidoCarta(fecha) {

    const informacion = cartas[fecha];

    if (!informacion) return;

    // Obtener el número de la carta
    const numero = Object.keys(cartas).indexOf(fecha) + 1;

    // Actualizar el papel
    numeroContenido.textContent =
        `CARTA N.º ${String(numero).padStart(2, "0")}`;

    tituloContenido.textContent = informacion.titulo;

    // Limpiar contenido anterior
    textoContenido.replaceChildren();

    // Separar los párrafos
    const parrafos = informacion.contenido
        .split(/\n\s*\n/)
        .filter(parrafo => parrafo.trim() !== "");

    parrafos.forEach(function(parrafo) {

        // Insertar tarjeta del video donde aparece el marcador
        if (parrafo.trim() === "[[VIDEO_CARD]]") {

            textoContenido.appendChild(crearTarjetaVideo());

            return;
        }

        // Crear párrafo normal
        const elemento = document.createElement("p");

        elemento.className = "parrafo-carta";
        elemento.textContent = parrafo;

        textoContenido.appendChild(elemento);

    });

}


/* ==========================================
   5. TRANSICIÓN DE BIENVENIDA
========================================== */

botonComenzar.addEventListener("click", function() {

    // Iniciar música ambiental
    musicaFondo.play().catch(error => {
        console.log("No se pudo iniciar la música:", error);
    });

    bienvenida.classList.add("desaparecer");

    setTimeout(function() {
        constelacion.classList.add("mostrar-universo");
    }, 500);

});


/* ==========================================
   6. CONTADOR REGRESIVO
========================================== */

function actualizarContador(fecha) {

    const fechaDesbloqueo = new Date(`${fecha}T00:00:00`);
    const ahora = new Date();

    const diferencia = fechaDesbloqueo - ahora;

    if (diferencia <= 0) {

        zonaContador.hidden = true;
        botonAbrir.hidden = false;

        if (intervaloContador !== null) {
            clearInterval(intervaloContador);
            intervaloContador = null;
        }

        return;
    }

    zonaContador.hidden = false;
    botonAbrir.hidden = true;

    const totalSegundos = Math.floor(diferencia / 1000);

    const cantidadDias = Math.floor(totalSegundos / 86400);
    const cantidadHoras = Math.floor((totalSegundos % 86400) / 3600);
    const cantidadMinutos = Math.floor((totalSegundos % 3600) / 60);
    const cantidadSegundos = totalSegundos % 60;

    dias.textContent = String(cantidadDias).padStart(2, "0");
    horas.textContent = String(cantidadHoras).padStart(2, "0");
    minutos.textContent = String(cantidadMinutos).padStart(2, "0");
    segundos.textContent = String(cantidadSegundos).padStart(2, "0");

}


/* ==========================================
   7. REINICIAR EL SOBRE
========================================== */

function reiniciarSobre() {

    // Cancelar todas las animaciones pendientes
    clearTimeout(temporizadorSalida);
    clearTimeout(temporizadorExpansion);
    clearTimeout(temporizadorFinal);

    temporizadorSalida = null;
    temporizadorExpansion = null;
    temporizadorFinal = null;

    // Ocultar experiencia
    experienciaSobre.hidden = true;

    // Reiniciar clases
    experienciaSobre.classList.remove(
        "papel-saliendo",
        "papel-expandido"
    );

    sobre.classList.remove(
        "abierto",
        "desaparecer"
    );

    // Reiniciar movimiento
    solapaAbierta = false;
    inicioDeslizamiento = null;

}


/* ==========================================
   8. ABRIR UNA ESTRELLA
========================================== */

estrellas.forEach(function(estrella) {

    estrella.addEventListener("click", function() {

        actualizarEstadosEstrellas();

        const fecha = estrella.dataset.fecha;
        const informacion = cartas[fecha];

        if (!informacion) return;

        fechaSeleccionada = fecha;

        const fechaDesbloqueo = new Date(`${fecha}T00:00:00`);

        const desbloqueada =
            MODO_PRUEBA || new Date() >= fechaDesbloqueo;

        // Reiniciar estados anteriores

        reiniciarSobre();

        if (intervaloContador !== null) {
            clearInterval(intervaloContador);
            intervaloContador = null;
        }

        if (desbloqueada) {

            // Preparar el contenido de la carta

            cargarContenidoCarta(fecha);

            // Mostrar únicamente el sobre

            tarjetaModal.hidden = true;

            experienciaSobre.hidden = false;

        } else {

            // Mostrar información y contador

            tarjetaModal.hidden = false;

            experienciaSobre.hidden = true;

            fechaCarta.textContent = informacion.fecha;
            tituloCarta.textContent = informacion.titulo;
            fraseCarta.textContent = informacion.frase;

            fechaCarta.hidden = false;
            tituloCarta.hidden = false;
            fraseCarta.hidden = false;

            zonaContador.hidden = false;
            botonAbrir.hidden = true;

            actualizarContador(fecha);

            if (intervaloContador === null) {

                intervaloContador = setInterval(function() {
                    actualizarContador(fecha);
                }, 1000);

            }

        }

        musicaFondo.pause();

        ventanaCarta.classList.add("mostrar-modal");

    });

});


/* ==========================================
   9. BOTÓN ABRIR CARTA
========================================== */

botonAbrir.addEventListener("click", function() {

    if (!fechaSeleccionada) return;

    const fechaDesbloqueo =
        new Date(`${fechaSeleccionada}T00:00:00`);

    if (!MODO_PRUEBA && new Date() < fechaDesbloqueo) {
        return;
    }

    // Cargar el contenido correspondiente

    cargarContenidoCarta(fechaSeleccionada);

    reiniciarSobre();

    tarjetaModal.hidden = true;
    experienciaSobre.hidden = false;

});


/* ==========================================
   10. MOVIMIENTO DE LA SOLAPA
========================================== */

solapa.addEventListener("pointerdown", function(evento) {

    if (solapaAbierta) return;

    inicioDeslizamiento = evento.clientY;

    solapa.setPointerCapture(evento.pointerId);

});


solapa.addEventListener("pointerup", function(evento) {

    if (solapaAbierta || inicioDeslizamiento === null) {
        return;
    }

    const movimiento =
        inicioDeslizamiento - evento.clientY;

    if (movimiento > 45) {
        abrirSobre();
    }

    inicioDeslizamiento = null;

});


solapa.addEventListener("pointercancel", function() {
    inicioDeslizamiento = null;
});


/* ==========================================
   11. ANIMACIÓN COMPLETA DEL SOBRE
========================================== */

function abrirSobre() {

    if (solapaAbierta) return;

    solapaAbierta = true;

    // Primera etapa: abrir la solapa
    sobre.classList.add("abierto");

    // Segunda etapa: el papel sale del sobre
    temporizadorSalida = setTimeout(function() {

        experienciaSobre.classList.add("papel-saliendo");

    }, 300);

    // Tercera etapa: el sobre desaparece
    temporizadorExpansion = setTimeout(function() {

        sobre.classList.add("desaparecer");

        // Cuarta etapa: el papel ocupa la pantalla
       temporizadorFinal = setTimeout(function() {

    experienciaSobre.classList.add("papel-expandido");

    reproducirMusicaCarta(fechaSeleccionada);

    // Guardar la carta como descubierta
    guardarCartaAbierta(fechaSeleccionada);

    // Actualizar el brillo de las estrellas
    actualizarEstadosEstrellas();

}, 200);

    }, 1300);

}


/* ==========================================
   12. CERRAR LA VENTANA
========================================== */

function cerrarModal() {

    ventanaCarta.classList.remove("mostrar-modal");

    if (intervaloContador !== null) {

        clearInterval(intervaloContador);
        intervaloContador = null;

    }

    reiniciarSobre();

    musicaCarta.pause();
musicaCarta.currentTime = 0;

musicaActiva = musicaFondo;
actualizarIconoMusica();

    musicaFondo.play().catch(error => {
    console.log("No se pudo reanudar la música:", error);
});

}


botonCerrar.addEventListener("click", cerrarModal);


ventanaCarta.addEventListener("click", function(evento) {

    if (evento.target === ventanaCarta) {
        cerrarModal();
    }

});


document.addEventListener("keydown", function(evento) {

    if (evento.key === "Escape") {
        cerrarModal();
    }

});

// Actualizar el aspecto de las estrellas al iniciar
actualizarEstadosEstrellas();
actualizarContadorEstrellas();

function reproducirMusicaCarta(fecha) {
    const cancion = cancionesCartas[fecha];

    if (!cancion) {
        console.log("No se encontró una canción para esta carta.");
        return;
    }

   musicaFondo.pause();

musicaActiva = musicaCarta;
musicaCarta.src = cancion;
musicaCarta.currentTime = 0;

    musicaCarta.play().catch(error => {
        console.log("No se pudo reproducir la canción:", error);
    });
}

const botonControlMusica = document.getElementById("control-musica");
const iconoMusica = document.getElementById("icono-musica");

botonControlMusica.addEventListener("click", (event) => {
    event.stopPropagation();
    if (musicaActiva.paused) {
        musicaActiva.play().catch(error => {
            console.log("No se pudo reanudar la música:", error);
        });
    } else {
        musicaActiva.pause();
    }

    actualizarIconoMusica();
});

function actualizarIconoMusica() {
    if (musicaActiva.paused) {
        iconoMusica.textContent = "▶";
        botonControlMusica.setAttribute("aria-label", "Reanudar música");
    } else {
        iconoMusica.textContent = "⏸";
        botonControlMusica.setAttribute("aria-label", "Pausar música");
    }
}

const botonSilenciar = document.getElementById("silenciar-musica");
const iconoVolumen = document.getElementById("icono-volumen");

botonSilenciar.addEventListener("click", (event) => {
    event.stopPropagation();
    musicaSilenciada = !musicaSilenciada;

    musicaFondo.muted = musicaSilenciada;
    musicaCarta.muted = musicaSilenciada;

    iconoVolumen.textContent = musicaSilenciada ? "🔇" : "🔊";

    botonSilenciar.setAttribute(
        "aria-label",
        musicaSilenciada ? "Activar sonido" : "Silenciar música"
    );
});
