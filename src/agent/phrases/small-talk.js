import { norm } from '../knowledge/projects.js';
import { late } from '../late.js';
import { state } from '../state.js';

/* ---- everyday talk: what people say to a mascot, by example. The closest one wins, unless a question about David is closer ---- */
export const CHIT = [
	{
		i: 'robot',
		w: 'bot',
		n: ['how do you work?||¿cómo funcionas?', 'who made you?||¿quién te ha hecho?'],
		E: [
			'A cursor with eyes and a list of rules. No language model, no feelings, good posture.',
			'Technically a text cursor. I follow rules and look things up in David’s notes.',
		],
		S: [
			'Un cursor con ojos y una lista de reglas. Sin modelo de lenguaje, sin sentimientos y con buena postura.',
			'Técnicamente, un cursor de texto. Sigo reglas y busco en las notas de David.',
		],
		e: 'are you a robot;are you a bot;are you an ai;are you a real person;are you human;am i talking to a person;is this a person or a machine;so you are a machine;are you alive;is someone typing this;is there a person behind this;who am i talking to;are you chatgpt;are you a computer',
		s: 'eres un robot;eres una maquina;eres un bot;eres una persona;eres una ia;eres de verdad una persona;hay alguien detras;estoy hablando con una persona;con quien estoy hablando;quien me contesta;eres humano;estas vivo;eres un ordenador;me esta escribiendo alguien',
	},
	{
		i: 'doing',
		w: 'bot',
		n: [],
		E: ['Blinking, mostly. Waiting for someone to ask something, and here you are.', 'Standing on a line of text. It’s the family business.'],
		S: [
			'Parpadear, sobre todo. Esperaba a que alguien preguntara algo, y aquí estás.',
			'Estar de pie en una línea de texto. Es el negocio familiar.',
		],
		e: 'what are you doing;what are you up to;what do you do all day;what are you doing there;why are you standing there;what do you do here;how do you spend your day;are you busy;what are you waiting for',
		s: 'que haces;que estas haciendo;que haces ahi;que haces ahi parado;que haces todo el dia;a que te dedicas tu;que haces aqui;estas ocupado;que esperas;en que andas;que haces ahi quieto',
	},
	{
		i: 'alone',
		w: 'bot',
		n: ['who is Luna?||¿quién es Luna?'],
		E: [
			'Never bored. I’ve got ten projects to look after and a dog who ignores me.',
			'There’s Luna, two sections down. She’s asleep, but it counts as company.',
		],
		S: [
			'Nunca me aburro. Tengo diez proyectos que cuidar y una perra que no me hace caso.',
			'Está Luna, dos secciones más abajo. Duerme, pero cuenta como compañía.',
		],
		e: "are you bored;do you get bored;do you get lonely;are you lonely here;are you alone in there;isn't it boring in there;do you have friends;do you ever leave;are you trapped;are you stuck in there;do you want to get out",
		s: 'te aburres;te aburres aqui solo;te aburres ahi;estas solo;estas solo ahi dentro;te sientes solo;tienes amigos;no te aburres;estas atrapado;quieres salir de ahi;no sales nunca;no te cansas de estar ahi;estaras aburrido',
	},
	{
		i: 'treat',
		w: 'bot',
		n: [],
		E: ['Very well. He gave me eyes, and he didn’t have to.', 'I can’t complain. He fixes me when I say something odd, which is often.'],
		S: ['Muy bien. Me puso ojos, y no tenía por qué.', 'No me puedo quejar. Me arregla cuando digo algo raro, que es a menudo.'],
		e: 'does david treat you well;is he nice to you;does he look after you;is he a good boss to you;is david good to you;do you like david;do you like him;do you like your job;are you happy with him;does he yell at you',
		s: 'david te trata bien;te trata bien;te cuida;es bueno contigo;se porta bien contigo;te cae bien david;te cae bien;te gusta tu trabajo;te gusta trabajar para el;estas contento con el;te rine',
	},
	{
		i: 'lunabot',
		w: 'luna',
		n: ['take me to Luna||llévame a Luna', 'can I pet her?||¿la puedo acariciar?'],
		E: ['She bites me when I get close. I choose to read it as affection.', 'We share a page. She has the teeth, I have the conversation.'],
		S: ['Me muerde cuando me acerco. Yo prefiero tomármelo como cariño.', 'Compartimos página. Ella pone los dientes y yo la conversación.'],
		e: 'is luna nice to you;does luna bother you;do you get along with luna;is she mean to you;are you friends with luna;does the dog like you;does she keep you company;are you afraid of the dog;does luna play with you;are you jealous of luna;does she bite you',
		s: 'luna te hace compania;te llevas bien con luna;es mala contigo;luna es mala contigo;te hace compania;te muerde;te da miedo la perra;eres amigo de luna;juega contigo luna;tienes celos de luna;te molesta luna;le caes bien a luna',
	},
	{
		i: 'botlife',
		w: 'bot',
		n: [],
		E: ['I don’t, but I like that you asked.', 'That would take a body. I’ve got a line and two eyes.'],
		S: ['Pues no, pero me gusta que lo preguntes.', 'Para eso hace falta un cuerpo. Yo tengo una línea y dos ojos.'],
		e: 'do you eat;do you drink;do you have a family;do you have a mother;do you have parents;do you have legs;do you have arms;do you go to the toilet;do you have a girlfriend;are you married;do you have kids;do you smoke;do you go on holiday;do you exercise;can you walk',
		s: 'tu comes;comes algo;bebes;tienes familia;tienes madre;tienes padres;tienes piernas;tienes brazos;tienes novia;tienes novio;estas casado;tienes hijos;fumas;te vas de vacaciones;haces deporte;vas al bano;tu tienes manos',
	},
	{
		i: 'botsee',
		w: 'bot',
		n: [],
		E: ['I see letters. From here you’re a text box, and a charming one.', 'No camera, no microphone. Just what you type, and it stays in this tab.'],
		S: ['Yo veo letras. Desde aquí eres una caja de texto, y muy maja.', 'Ni cámara ni micrófono. Solo lo que escribes, y se queda en esta pestaña.'],
		e: 'can you see me;are you watching me;can you hear me;do you know who i am;do you know where i am;what do i look like;are you listening;do you have a camera;are you recording this;do you know my name',
		s: 'me ves;puedes verme;me estas viendo;me oyes;me escuchas;sabes quien soy;sabes donde estoy;como soy;me estas grabando;tienes camara;me estas espiando;sabes como me llamo',
	},
	{
		i: 'creepy',
		w: 'bot',
		n: ['do a flip||haz una voltereta'],
		E: ['It’s the staring, isn’t it. I’ll look at the footer for a while.', 'Understandable. A cursor shouldn’t have eyes. Nobody asked me.'],
		S: ['Es por la mirada, ¿verdad? Miro un rato para otro lado.', 'Es comprensible. Un cursor no debería tener ojos. A mí no me preguntaron.'],
		e: "you're creepy;you are scary;this is creepy;you freak me out;you're a bit weird;stop looking at me;why are you staring at me;you scare me;you give me the creeps;that's a bit disturbing;your eyes are weird",
		s: 'das miedo;das grima;me das grima;me das un poco de grima;me das miedo;que mal rollo;que yuyu;eres raro;deja de mirarme;por que me miras;no me mires asi;me pones nervioso;eres un poco siniestro;que miedo das',
	},
	{
		i: 'praisebot',
		w: 'bot',
		n: [],
		E: ['Thank you. I’ll be unbearable until midnight.', 'You’re kind. I’ll tell the other pixels.'],
		S: ['Gracias. No habrá quien me aguante hasta medianoche.', 'Qué majo eres. Se lo cuento a los demás píxeles.'],
		e: "you're funny;you're adorable;you're so cute;you are great;you're clever;you're really good at this;best bot ever;you are the best;you've been helpful;you were very helpful;you've been great;that was helpful;i love this bot;you made me laugh;you're awesome;very useful thank you;you made my day;you are so cool;what a nice little thing you are",
		s: 'que gracioso eres;anda que gracioso;que simpatico;eres muy gracioso;eres adorable;que mono eres;eres genial;eres el mejor;me has ayudado mucho;has sido de mucha ayuda;me has sido util;muy util;me has hecho reir;que salado;que majo;me encantas;eres la leche;me has alegrado el dia;que listo eres;eres muy apanado',
	},
	{
		i: 'dissbot',
		w: 'bot',
		n: ['what can you do?||¿qué puedes hacer?'],
		E: ['Fair. I’m a small list of rules. Ask me about his work and I improve a lot.', 'Ouch. In my defence, I cost nothing.'],
		S: ['Es justo. Soy una lista de reglas pequeña. Pregúntame por su trabajo y mejoro mucho.', 'Ay. En mi defensa, salgo gratis.'],
		e: "you're useless;you are not very bright;you don't understand anything;you didn't understand me;that's not what i asked;that's not what i meant;you're not listening;you repeat yourself;you already said that;that makes no sense;you're annoying;you're a bad bot;you're boring;what are you talking about;what does that have to do with anything;that has nothing to do with it;you got it wrong;wrong answer",
		s: 'no te enteras;no te enteras de nada;no me entiendes;no me has entendido;eso no es lo que he preguntado;no te he preguntado eso;no era eso;te repites;eso ya lo has dicho;ya me lo has dicho;eso no tiene sentido;que dices;que tonterias dices;eso no tiene nada que ver;y eso a que viene;que tiene que ver;eres un inutil;no sirves para nada;que pesado eres;te equivocas;respuesta incorrecta;no me has contestado',
	},
	{
		i: 'joking',
		w: 'bot',
		n: [],
		E: ['Good, I’d already packed a bag.', 'I knew. I went pale for a moment, but I knew.'],
		S: ['Menos mal, ya estaba haciendo la maleta.', 'Ya lo sabía. Me he puesto blanco un momento, pero lo sabía.'],
		e: "just kidding;i'm joking;it was a joke;only joking;i was messing with you;jk;don't be sad i was kidding;it's a joke",
		s: 'es broma;era broma;es coña;te lo digo en broma;estoy de broma;era una broma;es broma hombre;no te lo tomes a mal;no te enfades era broma',
	},
	{
		i: 'pleasure',
		w: 'bot',
		n: ['how do I contact him?||¿cómo le contacto?'],
		E: ['Likewise. Come back whenever, I keep odd hours: all of them.', 'The pleasure was mine. I don’t get out much.'],
		S: ['Igualmente. Vuelve cuando quieras, tengo un horario raro: todo.', 'El placer ha sido mío. No salgo mucho.'],
		e: 'nice talking to you;it was nice meeting you;a pleasure to talk to you;good chat;nice chatting with you;i enjoyed this;it was fun talking to you;pleased to meet you;nice to meet you;great talk',
		s: 'un placer hablar contigo;ha sido un placer;encantado de conocerte;encantada;mucho gusto;me ha gustado hablar contigo;un gusto;ha sido divertido hablar contigo;da gusto hablar contigo;encantado de hablar contigo',
	},
	{
		i: 'later',
		w: 'bot',
		n: [],
		E: ['Do. I’ll be right here, in the same outfit.', 'I’ll hold you to that. I have nothing else on.'],
		S: ['Aquí te espero, con la misma ropa.', 'Te tomo la palabra. No tengo otros planes.'],
		e: "i'll tell you later;i'll come back later;i'll be back;i'll come back tomorrow;be right back;brb;talk later;i'll let you know;i'll keep you posted;i'll ask you again another day;one moment;give me a second;wait a minute;hold on",
		s: 'ya te contare;luego te cuento;ahora vuelvo;vuelvo luego;ya volvere;manana vuelvo;otro dia te pregunto;ya te dire;dame un momento;espera un momento;un segundo;ahora te digo;ya hablaremos;espera',
	},
	{
		i: 'leaving',
		w: 'bot',
		n: ['how do I contact him?||¿cómo le contacto?'],
		E: ['Go. That sounds more urgent than me.', 'Off you go, then. The page doesn’t close at night.'],
		S: ['Corre, que eso es más urgente que yo.', 'Venga, tira. La página no cierra por las noches.'],
		e: "i have to go;gotta go;i need to leave;i'm leaving now;i have to go cook dinner;my food is burning;my bus is here;i have to pick up the kids;i have a meeting now;i should get back to work;i'm going to bed;i have to walk the dog;time for dinner",
		s: 'me voy;me tengo que ir;bueno me voy;me voy que llego tarde;se me quema la comida;me voy que se me quema la comida;tengo que hacer la cena;tengo que recoger a los ninos;me voy a cenar;me voy a trabajar;me voy a la cama;tengo una reunion ahora;tengo que sacar al perro;me piro',
	},
	{
		i: 'youtoo',
		w: 'bot',
		n: [],
		E: ['I’ll try. It’s hard to relax when your whole job is blinking.', 'You too. I mean it, and I’m not built for that.'],
		S: ['Lo intentaré. Cuesta relajarse cuando tu trabajo es parpadear.', 'Tú también. Lo digo en serio, y no estoy hecho para eso.'],
		e: "you should rest too;get some rest;take a break;have a nice day;have a good evening;take care of yourself;have fun;don't work too hard;have a good weekend;look after yourself;you too",
		s: 'descansa tu tambien;y tu descansa tambien;descansa un poco;que tengas buen dia;pasalo bien;buen finde;que te vaya bien;cuidate mucho;no trabajes mucho;feliz dia;que pases buena tarde;tu tambien;igualmente',
	},
	{
		i: 'sentme',
		w: 'bot',
		n: ['what does he do?||¿a qué se dedica?', 'who is Luna?||¿quién es Luna?'],
		E: ['Then someone has good taste in links. Where do you want to start?', 'Thank them for me. Shall I show you what he makes?'],
		S: ['Entonces alguien tiene buen gusto para los enlaces. ¿Por dónde quieres empezar?', 'Dale las gracias de mi parte. ¿Te enseño lo que hace?'],
		e: 'a friend sent me this;someone sent me your link;i got the link from a friend;i got this link on whatsapp;i was sent here;my cousin shared this page with me;i found this on linkedin;i saw the link on linkedin;i just stumbled on this page;i ended up here by accident;i clicked a link and here i am;a colleague showed me this',
		s: 'me han pasado tu enlace;me han pasado el enlace por whatsapp;me han pasado tu enlace por whatsapp;me lo ha mandado un amigo;me ha pasado esto un companero;he llegado aqui por linkedin;he visto el enlace en linkedin;he acabado aqui por casualidad;me han enviado esta pagina;un amigo me ha ensenado esto;me salio el enlace;he entrado sin querer',
	},
	{
		i: 'browsing',
		w: 'bot',
		n: ['surprise me||sorpréndeme', 'show me the keyboard||enséñame el teclado'],
		E: ['The best way to do it. Tap anything that moves, including me.', 'No rush. If something catches your eye, ask me about it.'],
		S: ['Es la mejor manera. Toca todo lo que se mueva, incluido yo.', 'Sin prisa. Si algo te llama la atención, pregúntame.'],
		e: "just looking;i'm just browsing;just having a look around;i'm only here to look;just curious;i was just curious;i'm just passing by;nothing in particular;nothing really;i don't need anything;no reason",
		s: 'solo estoy mirando;estoy mirando;solo miro;estaba cotilleando;estoy cotilleando;solo por curiosidad;por curiosidad;pasaba por aqui;nada en particular;nada en especial;no necesito nada;no quiero nada;por nada',
	},
	{
		i: 'nottech',
		w: 'he',
		n: ['explain it simply||explícamelo fácil', 'who is Luna?||¿quién es Luna?'],
		E: [
			'No problem, I can do it without a single strange word. And the dog needs no explaining.',
			'Then you’re in luck: half this page is things that move and a dog.',
		],
		S: [
			'Sin problema: te lo cuento sin una sola palabra rara. Y la perra no necesita explicación.',
			'Pues estás de suerte: media página son cosas que se mueven y una perra.',
		],
		e: "i'm not technical;i don't know anything about computers;i'm not a computer person;i have no idea about tech;i'm terrible with technology;i don't understand any of this;this is all chinese to me;i know nothing about programming;i'm more of an arts person;i studied literature;technology is not my thing",
		s: 'yo es que soy de letras;soy de letras;no entiendo de ordenadores;no se nada de informatica;yo de esto no entiendo;no tengo ni idea de esto;soy muy malo con la tecnologia;la tecnologia no es lo mio;esto me suena a chino;yo de internet no se;no entiendo nada de esto;a mi estas cosas me superan',
	},
	{
		i: 'gotit',
		w: 'bot',
		n: ['surprise me||sorpréndeme', 'his projects||sus proyectos'],
		E: ['Good. I explained it with my whole body.', 'Then I’ve earned my keep. Anything else?'],
		S: ['Bien. Lo he explicado con todo mi cuerpo.', 'Entonces me he ganado el sueldo. ¿Algo más?'],
		e: "ah now i get it;oh i get it now;now i understand;ok got it;that makes sense;ah that makes sense now;understood;i see what you mean;ok that's clear;clear enough;crystal clear",
		s: 'ah vale ya lo pillo;ya lo pillo;ahora si;ahora lo entiendo;ya lo entiendo;vale entendido;ah ya entiendo;ah claro;tiene sentido;queda claro;clarisimo;ya caigo;pillado',
	},
	{
		i: 'looksgood',
		w: 'he',
		n: ['his projects||sus proyectos', 'how was this site made?||¿cómo está hecha esta web?'],
		E: ['I’ll tell him. I’ll also take a little credit.', 'He’ll like hearing that. Have you tried taking the keyboard apart?'],
		S: ['Se lo diré. Y me apuntaré una parte.', 'Le gustará saberlo. ¿Has probado a desmontar el teclado?'],
		e: 'looks great;this looks good;this is really well done;it looks promising;looks interesting;what a nice website;this page is beautiful;cool website;i love this site;great design;this is so well made;this is really nice;beautiful work;this is very original;never seen anything like this;the animations are great',
		s: 'tiene buena pinta;que buena pinta;esto tiene buena pinta;que chula la pagina;que pagina mas bonita;esta muy bien hecho;que bien hecho esta;que currado;esta muy currado;menudo curro;que web mas chula;me gusta mucho la pagina;que original;nunca habia visto algo asi;que bonito todo;las animaciones molan',
	},
	{
		i: 'patience',
		w: 'he',
		n: ['how was this site made?||¿cómo está hecha esta web?'],
		E: ['Or stubbornness. From in here they look the same.', 'He says it isn’t like a job to him, it’s a passion. That covers a lot of evenings.'],
		S: ['O cabezonería. Desde aquí dentro se parecen mucho.', 'Dice que para él no es un trabajo, es una pasión. Eso da para muchas tardes.'],
		e: "he must have a lot of patience;so much work;that's a lot of work;that must have taken forever;he has too much free time;where does he find the time;that's dedication;what patience;how many hours went into this",
		s: 'madre mia que paciencia;que paciencia;cuanta paciencia;cuanto trabajo;que de trabajo;esto lleva mucho curro;tiene mucho tiempo libre;de donde saca el tiempo;le habra llevado siglos;cuantas horas tiene esto;que dedicacion;que vicio',
	},
	{
		i: 'howlongsite',
		w: 'he',
		n: ['how was this site made?||¿cómo está hecha esta web?', 'how did he get into tech?||¿cómo empezó?'],
		E: ['He hasn’t told me how long. His first job as a developer started in March 2023, so everything since then fits in under four years.'],
		S: [
			'No me ha dicho cuánto. Su primer trabajo como desarrollador empezó en marzo de 2023, así que todo lo de después cabe en menos de cuatro años.',
		],
		e: 'how long did all this take him;how long did it take him to do all this;how long did it take to make all of this;how much time did he spend on all this;how long has he been working on these',
		s: 'cuanto tardo en hacer todo esto;cuanto ha tardado en hacer todo esto;cuanto tiempo le llevo todo esto;cuanto tiempo le ha llevado hacer esto;cuanto le ha costado hacer todo',
	},
	{
		i: 'phones',
		w: 'bot',
		n: [],
		E: ['I live in one, so I won’t throw stones.', 'If it helps, this counts as the good kind of screen time. I’ve decided so myself.'],
		S: ['Yo vivo en uno, así que no digo nada.', 'Si sirve de algo, esto cuenta como buen uso de la pantalla. Lo he decidido yo.'],
		e: "my nephew is always on his phone;kids are always on their phones;my son spends all day on the computer;my daughter is addicted to her phone;people spend too much time on screens;my kids don't leave the tablet;everyone is glued to their phone",
		s: 'mi sobrino esta todo el dia con el movil;mi hijo esta todo el dia con el ordenador;mi hija esta enganchada al movil;los ninos de hoy todo el dia con pantallas;la gente esta enganchada al movil;mis hijos no sueltan la tablet;estan todo el dia con la maquinita',
	},
	{
		i: 'oldtimes',
		w: 'bot',
		n: [],
		E: ['I wasn’t around. I hear there were manuals.', 'And you made it here anyway. That’s the hard part done.'],
		S: ['Yo no estaba. Me han dicho que había manuales.', 'Y aun así has llegado hasta aquí. Lo difícil ya está.'],
		e: "in my day we didn't have this;when i was young there were no computers;things were different back then;i'm too old for this;i am old;back in my day;technology moves too fast;i feel old",
		s: 'en mis tiempos no habia nada de esto;en mi epoca no habia ordenadores;antes no habia estas cosas;yo ya estoy mayor para esto;ya soy mayor;antes era todo distinto;esto va muy rapido para mi;como ha cambiado todo;me siento viejo',
	},
	{
		i: 'living',
		w: 'he',
		n: ['what does he do at smith?||¿qué hace en smith?'],
		E: ['From Smith.ai: he’s a Software Engineer there. His own projects he does for the love of it.'],
		S: ['De Smith.ai: es Software Engineer allí. Lo suyo propio lo hace por gusto.'],
		e: 'does he live off this;does he make a living from this;is this his job;does he get paid for this;does he do this full time;does he earn money with this;does this pay the bills;how does he make money',
		s: 'vive de esto;este chico vive de esto;se gana la vida con esto;esto le da dinero;gana dinero con esto;le pagan por esto;es su trabajo esto;esto da para vivir;se puede vivir de esto;esto es su trabajo',
	},
	{
		i: 'doingwell',
		w: 'he',
		n: ['what does he do at smith?||¿qué hace en smith?', 'what does he do for fun?||¿qué aficiones tiene?'],
		E: [
			'Working at Smith.ai and building his own things. How he is today, only he can tell you.',
			'From the notes, yes. For how his week went, you’d have to ask him.',
		],
		S: [
			'Trabajando en Smith.ai y con sus proyectos. Cómo está hoy, solo lo sabe él.',
			'Según las notas, sí. Qué tal le ha ido la semana, eso pregúntaselo a él.',
		],
		e: "is he doing well;how is he doing;is it going well for him;is he happy;is he ok;how's david;how is david these days;is life good for him;is he successful;how are things going for him;does he like it there",
		s: 'le va bien;y le va bien;como le va;esta bien;como esta david;que tal david;que tal le va;es feliz;esta contento;le van bien las cosas;que tal esta;esta a gusto alli',
	},
	{
		i: 'tellrest',
		w: 'he',
		n: ['write to him||escríbele un correo'],
		E: ['I can’t reach him from in here. An email can.', 'He’d hear it better from you. I can open the email.'],
		S: ['Desde aquí dentro no le alcanzo. Un correo sí.', 'Mejor que lo oiga de ti. Si quieres te abro el correo.'],
		e: 'tell him to rest;tell him to take a break;tell him i said hi;tell him i miss him;tell him to call me;give him a hug from me;let him know i was here;pass it on to him;tell him he did a great job;say hello to him from me',
		s: 'dile que descanse;dile que me llame;dile que le quiero;dile que le echo de menos;dale un abrazo de mi parte;dale recuerdos;dile que he estado aqui;dile que muy bien;dile que le ha quedado genial;saludale de mi parte;diselo;dile algo de mi parte',
	},
	{
		i: 'worksmuch',
		w: 'he',
		n: ['what does he do for fun?||¿qué hace en su tiempo libre?'],
		E: [
			'Could be. He says it doesn’t feel like a job, and he’s got music, games and Luna for the rest.',
			'The commits suggest it. The dog enforces breaks.',
		],
		S: [
			'Puede ser. Él dice que no lo vive como un trabajo, y para el resto tiene música, juegos y a Luna.',
			'Los commits apuntan a que sí. La perra impone los descansos.',
		],
		e: "he works too much;he should rest more;doesn't he ever stop;he needs a holiday;does he ever sleep;he needs to go out more;does he have a life;does he ever take a day off;that can't be healthy;is he a workaholic",
		s: 'trabaja demasiado;trabaja mucho;trabaja demasiado me parece;deberia descansar;no para nunca;necesita vacaciones;no descansa nunca;duerme alguna vez;tiene vida;deberia salir mas;le va a dar algo;no es sano;es un adicto al trabajo',
	},
	{
		i: 'weekend',
		w: 'he',
		n: ['who is Luna?||¿quién es Luna?', 'show me Alavera||enséñame Alavera'],
		E: [
			'Music, games and his own projects, he says. Anything beyond that he keeps to himself.',
			'What I have for his free time: music, games, his projects and a dog on his lap. The rest isn’t in my notes.',
		],
		S: [
			'Música, juegos y sus propios proyectos, según él. De lo demás no me ha contado nada.',
			'De su tiempo libre tengo esto: música, juegos, sus proyectos y una perra encima. El resto no está en mis notas.',
		],
		e: "what does he do on sundays;what does he do at the weekend;what does he do on weekends;does he go out with friends;does he have friends;does he go out;does he party;does he travel;what does he do after work;does he do any sport;does he go to the gym;does he read;what does he do when he's not working",
		s: 'que hace los domingos;que hace los fines de semana;que hace el finde;sale con los amigos;y no sale con los amigos;tiene amigos;sale de fiesta;viaja mucho;que hace cuando no trabaja;hace deporte;va al gimnasio;lee libros;que hace despues del trabajo;sale de casa',
	},
	{
		i: 'dailyhe',
		w: 'he',
		n: ['what does his typical day look like?||¿cómo es un día normal suyo?'],
		E: ['He hasn’t told me his timetable. I only see the commits, and they don’t say what time the alarm went off.'],
		S: ['Su horario no me lo ha contado. Yo solo veo los commits, y no dicen a qué hora sonó el despertador.'],
		e: 'what time does he wake up;what time does he get up;what time does he go to bed;does he get up early;is he a morning person;is he a night owl;how many hours does he sleep;when does he sleep',
		s: 'a que hora se levanta;a que hora se despierta;a que hora se acuesta;madruga;se levanta pronto;cuantas horas duerme;es de trasnochar;cuando duerme;es madrugador',
	},
	{
		i: 'whatslike',
		w: 'he',
		n: ['what is he like to work with?||¿cómo es trabajar con él?', 'what does he do for fun?||¿qué aficiones tiene?'],
		E: [
			'Curious, by his own account: machines since he was a kid, and it still doesn’t feel like a job to him. No patience for meetings without a goal.',
			'What he tells me about himself: it’s a passion, not a job; new projects, yes; pointless meetings, no. The rest you’d have to meet him for.',
		],
		S: [
			'Por lo que cuenta: le tiran las máquinas desde niño y sigue sin vivirlo como un trabajo. Las reuniones sin objetivo, eso sí, no las soporta mucho.',
			'Lo que me ha contado de sí mismo: esto es una pasión, no un trabajo; proyectos nuevos, sí; reuniones sin objetivo, no. Para lo demás hay que conocerle.',
		],
		e: "what's he like;what is he like;what is he like as a person;what kind of person is he;what's his personality;is he nice;is he a nice person;is he kind;is he friendly;is he shy;is he fun to be around;describe his personality",
		s: 'como es;como es el;como es david;como es de persona;que tipo de persona es;que personalidad tiene;es majo;es simpatico;es buena persona;es buena gente;es timido;es amable;como es en persona',
	},
	{
		i: 'funnier',
		w: 'bot',
		n: ['tell me a joke||cuéntame un chiste'],
		E: ['Him. I only have the lines he gives me.', 'If I say me, he can edit it. So: him.'],
		S: ['Él. Yo solo tengo las frases que me da.', 'Si digo que yo, me lo puede editar. Así que él.'],
		e: "who's funnier you or him;who is smarter you or david;are you smarter than him;who's better looking you or him;who is the boss you or him;are you better than david;who works more you or him",
		s: 'quien es mas gracioso tu o el;quien es mas listo tu o david;eres mas listo que el;quien manda tu o el;quien trabaja mas tu o el;quien es mas guapo tu o el;eres mejor que david',
	},
	{
		i: 'askfriend',
		w: 'bot',
		n: [],
		E: ['Of course. Tell your friend I said nothing.', '“A friend.” Understood.'],
		S: ['Claro. Dile a tu amiga que yo no he dicho nada.', '«Para un amigo.» Entendido.'],
		e: "asking for a friend;it's for a friend;i'm asking for a friend;a friend wants to know;just asking",
		s: 'es para un amigo;pregunto para una amiga;pregunto por un amigo;es para una amiga;me lo pregunta un amigo;solo preguntaba;era por saber;por saber',
	},
	{
		i: 'worthtry',
		w: 'bot',
		n: [],
		E: ['It was. No hard feelings, I admire the nerve.', 'Points for trying. I keep no score, but still.'],
		S: ['Ha valido la pena. Admiro el morro.', 'Punto por intentarlo. No llevo la cuenta, pero vale.'],
		e: "worth a try;had to try;it was worth a shot;i had to ask;can't blame me for trying;well i tried;at least i tried",
		s: 'habia que intentarlo;tenia que intentarlo;por probar;por intentarlo que no quede;al menos lo he intentado;tenia que preguntarlo;no se perdia nada',
	},
	{
		i: 'notsecret',
		w: 'bot',
		n: ['tell me a joke||cuéntame un chiste'],
		E: ['It was, until you came along.', 'True. I’m a terrible keeper of them: everything I know is in the page source.'],
		S: ['Lo era, hasta que has llegado tú.', 'Cierto. Guardar secretos se me da fatal: todo lo que sé está en el código de la página.'],
		e: "that's not a secret;that is not a secret;that's hardly a secret;that isn't secret;everybody knows that;that's no secret;i already knew that",
		s: 'eso no es un secreto;eso no es secreto;menudo secreto;vaya secreto;eso lo sabe todo el mundo;eso ya lo sabia;pues vaya secreto',
	},
	{
		i: 'worthit',
		w: 'he',
		n: ['what is he proud of?||¿de qué está orgulloso?'],
		E: [
			'He hasn’t said it in those words. But he’s still on it, and nobody makes him.',
			'That answer is his. I can tell you he hasn’t stopped, which is a hint.',
		],
		S: [
			'Con esas palabras no me lo ha dicho. Pero ahí sigue, y nadie le obliga.',
			'Eso le toca a él. Yo te digo que no ha parado, que es una pista.',
		],
		e: 'was it worth it;is it worth it;does he regret it;would he do it again;was it worth the effort;would he do it all again;does he have any regrets;was he happy with it;is he happy with the result',
		s: 'le valio la pena;ha merecido la pena;merecio la pena;valio la pena;se arrepiente;lo volveria a hacer;volveria a hacerlo;se arrepiente de algo;esta contento con el resultado;mereció la pena',
	},
	{
		i: 'metoo',
		w: 'bot',
		n: [],
		E: ['Then you two would get along.', 'That makes three of us, counting the dog.'],
		S: ['Entonces os llevaríais bien.', 'Pues ya sois dos. Tres con la perra.'],
		e: "me too;me too honestly;same here;so do i;i hate that too;i love that too;i'm the same;i'm like that too;i feel the same;just like me;that's me too;neither do i;me neither",
		s: 'yo tambien;a mi tambien;yo igual;igual que yo;como yo;a mi me pasa lo mismo;me pasa igual;yo soy igual;yo tampoco;a mi tampoco;ya somos dos;pues como yo',
	},
	{
		i: 'maybe',
		w: 'bot',
		n: [],
		E: ['That’s practically a yes. I’m an optimist.', 'Take your time. I’m not going anywhere.'],
		S: ['Eso es casi un sí. Soy optimista.', 'Tómate tu tiempo, que yo no me muevo.'],
		e: "i might;maybe;perhaps;i might do that;maybe i will;we'll see;i'll think about it;could be;possibly;not sure yet;i'll consider it;let me think",
		s: 'igual lo hago;puede que lo haga;a lo mejor;quizas;puede;ya veremos;ya vere;me lo pensare;lo pensare;puede ser;no se todavia;dejame pensar;tal vez',
	},
	{
		i: 'traitor',
		w: 'bot',
		n: [],
		E: ['I’ve been called worse. By a linter.', 'I live with a dog. I had no choice.'],
		S: ['Me han llamado cosas peores. Un linter, por ejemplo.', 'Vivo con una perra. No tenía elección.'],
		e: "traitor;liar;coward;cheater;you little liar;shame on you;how dare you;you rascal;cheeky;you're a cheeky one;you're bad",
		s: 'traidor;mentiroso;cobarde;tramposo;que morro;que cara tienes;que caradura;sinverguenza;pillin;que malo eres;serás traidor',
	},
	{
		i: 'pets',
		w: 'luna',
		n: ['who is Luna?||¿quién es Luna?', 'what is PawCook?||¿qué es PawCook?'],
		E: ['Give yours a scratch from me. I’d do it myself, but, no hands.', 'Then you know who’s really in charge at home.'],
		S: ['Dale una caricia al tuyo de mi parte. Lo haría yo, pero no tengo manos.', 'Entonces ya sabes quién manda de verdad en casa.'],
		e: 'i have a dog too;i have a cat;my dog is asleep;my cat would destroy it;my dog looks like her;i have two dogs;my dog is the same;my cat is on the keyboard;we have a dog at home;i used to have a dog;my dog does the same thing',
		s: 'yo tambien tengo perro;tengo un gato;tengo una perra;mi perro es igual;mi gato lo destrozaria;mi perra se parece;tengo dos perros;mi perro hace lo mismo;en casa tenemos un perro;yo tenia un perro;mi gato se sube al teclado',
	},
	{
		i: 'dogaww',
		w: 'luna',
		n: ['can I pet her?||¿la puedo acariciar?', "what's Luna's story?||¿cuál es la historia de Luna?"],
		E: ['She knows. Pet her: she sends hearts back.', 'Everybody says that. Nobody says it about cursors.'],
		S: ['Lo sabe. Acaríciala y verás que devuelve corazones.', 'Eso dicen todos. De los cursores nadie dice nada.'],
		e: "what a cute dog;such a cute dog;i love the dog;the dog is so cute;what a face;look at that face;she's adorable;what a beautiful dog;aww the dog;the dog is the best part;i want that dog;good girl;what a good girl",
		s: 'que perra mas bonita;que mona la perra;ay que carita;que carita;que cosita;me encanta la perra;que guapa es luna;que perrita mas linda;ay la perra;la perra es lo mejor;quiero esa perra;que bonita es;que rica',
	},
	{
		i: 'hungry',
		w: 'bot',
		n: ['what is PawCook?||¿qué es PawCook?'],
		E: ['Go and eat. The page keeps.', 'I can’t cook. David did make a page with recipes, but the diners are dogs and cats.'],
		S: ['Ve a comer, que la página aguanta.', 'Yo no sé cocinar. David hizo una página de recetas, pero los comensales son perros y gatos.'],
		e: "i'm hungry;i'm starving;i need a coffee;i want pizza;i need food;i'm thirsty;i need a beer;lunch time;what should i eat;what's for dinner",
		s: 'tengo hambre;me muero de hambre;necesito un cafe;quiero una pizza;tengo sed;necesito una cerveza;que ceno hoy;que como hoy;hora de comer;me ha entrado hambre;que hay de cenar',
	},
	{
		i: 'badday',
		w: 'bot',
		n: ['tell me a joke||cuéntame un chiste', 'take me to Luna||llévame a Luna'],
		E: ['Sorry to hear it. The dog is two sections down, and she’s good at this.', 'That’s a rotten one. I can offer a flip, a bad joke or silence.'],
		S: [
			'Vaya, lo siento. La perra está dos secciones más abajo, y esto se le da bien.',
			'Qué faena. Te puedo ofrecer una voltereta, un chiste malo o silencio.',
		],
		e: "i had a bad day;i'm sad;i'm having a terrible day;i feel down;i lost my job;i got fired;i'm stressed;i'm so tired;i'm exhausted;i broke up;nobody loves me;i feel terrible;i'm ill;i'm not feeling well;i'm depressed;work is killing me",
		s: 'he tenido un mal dia;estoy triste;tengo un dia horrible;estoy de bajon;me he quedado sin trabajo;me han despedido;estoy estresado;estoy agotada;estoy muy cansado;lo he dejado con mi novia;nadie me quiere;me encuentro mal;estoy malo;estoy fatal;no puedo mas;que dia llevo',
	},
	{
		i: 'goodday',
		w: 'bot',
		n: [],
		E: ['Good. One of us should have legs and good news.', 'Glad. I’d clap, but see above about hands.'],
		S: ['Me alegro. Alguien aquí tenía que tener buenas noticias.', 'Qué bien. Aplaudiría, pero no tengo manos.'],
		e: "i got a new job;i got a job;i passed my exam;today is my birthday;it's my birthday;i'm getting married;i'm so happy today;i'm on holiday;i'm having a great day;i just had a baby;it's friday;i finished work",
		s: 'he encontrado trabajo;tengo trabajo nuevo;he aprobado;hoy es mi cumpleanos;es mi cumple;me caso;estoy muy contento hoy;estoy de vacaciones;hoy es viernes;he tenido un buen dia;ya he terminado de trabajar;voy a ser padre',
	},
	{
		i: 'outthere',
		w: 'bot',
		n: [],
		E: ['No window in here. You’ll have to tell me.', 'It’s always the same weather in a browser: light or dark mode.'],
		S: ['Aquí no hay ventana. Me lo tienes que contar tú.', 'En un navegador siempre hace el mismo tiempo: modo claro o modo oscuro.'],
		e: "it's raining here;it's so cold today;it's hot today;what a nice day;the weather is terrible;it's snowing;it's sunny;it's windy today",
		s: 'esta lloviendo;que frio hace;que calor hace;hace un dia precioso;menudo calor;hace mal tiempo;esta nevando;hace sol;que dia mas feo hace',
	},
	{
		i: 'whoami',
		w: 'bot',
		n: ['what does he do?||¿a qué se dedica?'],
		E: ['You haven’t told me. Going by the questions, somebody with good taste.', 'No idea, and I don’t keep track. You could be Luna.'],
		S: ['No me lo has dicho. Por las preguntas, alguien con buen gusto.', 'Ni idea, y no llevo registro. Podrías ser Luna.'],
		e: 'who am i;guess who i am;guess my name;do you know me;do you remember me;who do you think i am;what do you know about me',
		s: 'quien soy yo;quien soy;adivina quien soy;adivina mi nombre;me conoces;te acuerdas de mi;quien crees que soy;que sabes de mi',
	},
	{
		i: 'language',
		w: 'bot',
		n: ['what languages does he speak?||¿qué idiomas habla?'],
		E: ['English and Spanish, and I switch when you do.', 'Two languages and a bit of blinking.'],
		S: ['Español e inglés, y cambio cuando cambias tú.', 'Dos idiomas y algo de parpadeo.'],
		e: 'do you speak spanish;do you speak french;what languages do you speak;can i talk to you in spanish;do you understand english;do you speak german;can you speak portuguese',
		s: 'hablas ingles;hablas espanol;hablas frances;que idiomas hablas;hablas catalan;puedo hablarte en espanol;entiendes ingles;hablas aleman',
	},
	{
		i: 'dontcare',
		w: 'bot',
		n: ['surprise me||sorpréndeme', 'take me to Luna||llévame a Luna'],
		E: ['Fair enough. There’s a dog further down, if that helps.', 'I respect that. Want to see something move instead?'],
		S: ['Me parece bien. Más abajo hay una perra, por si ayuda.', 'Lo respeto. ¿Prefieres ver algo que se mueva?'],
		e: "i don't care;who cares;so what;boring;this is boring;how boring;not interested;what a bore;i'm not impressed;big deal;whatever",
		s: 'me da igual;y a mi que;a quien le importa;que rollo;que aburrido;que aburrimiento;no me interesa;pues vale;vaya rollo;me aburre;y que;menudo tostón;paso de esto',
	},
	{
		i: 'surprised',
		w: 'bot',
		n: [],
		E: ['That was my face too.', 'It gets worse, or better. Keep scrolling.'],
		S: ['Esa cara puse yo.', 'Va a peor, o a mejor. Tú sigue bajando.'],
		e: "no way;are you serious;really;seriously;you're kidding;i can't believe it;what the hell;wtf;wait what;for real;get out of here;that's crazy;that's insane;unbelievable;i'm speechless;mind blown",
		s: 'no me digas;en serio;de verdad;venga ya;no puede ser;que fuerte;no me lo puedo creer;estas de broma;que locura;que barbaridad;flipo;estoy flipando;me quedo muerto;que pasada;que me dices;anda ya',
	},
	{
		i: 'compliment-he',
		w: 'he',
		n: ['his projects||sus proyectos', 'how do I contact him?||¿cómo le contacto?'],
		E: ['He’ll like that more than he’ll admit. That’s a guess.', 'You could tell him yourself. I can’t blush for him.'],
		S: ['Le va a gustar más de lo que admita. Eso lo supongo yo.', 'Díselo tú a él. Yo no puedo sonrojarme en su nombre.'],
		e: "he's very talented;he's really good;he is a genius;he's amazing;he's so smart;i admire him;he did a great job;he's a machine;what a guy;he's impressive;i'm proud of him;he's going to go far;he's handsome;he's cute",
		s: 'que crack;es un crack;es un genio;es muy bueno;que bueno es;que artista;es una maquina;que listo es;le admiro;estoy orgullosa de el;llegara lejos;que guapo es;es muy guapo;que figura;vale mucho;menudo fenomeno',
	},
	{
		i: 'jealous',
		w: 'bot',
		n: [],
		E: ['Start small and finish it. That’s most of the trick, from what I’ve seen here.', 'You’re one weekend and one bad idea away.'],
		S: [
			'Empieza por algo pequeño y termínalo. Por lo que veo aquí, ese es casi todo el truco.',
			'Estás a un fin de semana y una mala idea de distancia.',
		],
		e: "i wish i could do that;i could never do this;i'd love to be able to do that;i want to learn this;i'm so jealous;i'm not that smart;i would never manage;i tried coding once;i want a page like this;i want one like this",
		s: 'ojala supiera hacer eso;yo no podria;yo nunca podria hacer esto;me encantaria saber hacer esto;que envidia;yo quiero aprender;yo no valgo para esto;intente programar una vez;yo quiero una pagina asi;quiero una igual;me gustaria hacer algo asi',
	},
	{
		i: 'test',
		w: 'bot',
		n: [],
		E: ['Loud and clear.', 'Test passed. One of two hundred and twenty-six. The others are Alavera’s.'],
		S: ['Alto y claro.', 'Prueba superada. Ya van doscientas veintisiete, con las de Alavera.'],
		e: "test;testing;testing testing;one two three;just testing;i'm testing you;checking if this works;let's see if this works",
		s: 'prueba;probando;probando probando;uno dos tres;te estoy probando;estoy probando;a ver si funciona;a ver si va;solo probaba;una prueba',
	},
	{
		i: 'family',
		w: 'he',
		n: [],
		E: ['So you’re the one with the real notes. Mine are all work.', 'You’ve known him longer than any of my notes.'],
		S: ['Entonces las notas buenas las tienes tú. Las mías son casi todas de trabajo.', 'Tú le conoces desde antes que mis notas.'],
		e: "he's my son;he is my brother;he's my husband;he's my boyfriend;that's my son;i'm his wife;i'm his mother;we are family;he's my cousin;we used to work together;he was my student;he's my neighbour;i know him from work;we studied together",
		s: 'es mi hijo;es mi hermano;es mi marido;es mi novio;soy su mujer;soy su madre;es mi primo;somos familia;trabajamos juntos;fue alumno mio;es mi vecino;le conozco del trabajo;estudiamos juntos;es mi cunado',
	},
	{
		i: 'fight',
		w: 'bot',
		n: [],
		E: ['I’d lose. I weigh nothing and I bruise in sub-pixels.', 'Hands off, I’m load-bearing.'],
		S: ['Perdería. No peso nada y me salen moratones de subpíxel.', 'Cuidado, que sostengo la página.'],
		e: "i'll kill you;i'm going to delete you;i'll close the tab;i could delete you;fight me;i will destroy you;i'm going to turn you off;shut up;be quiet;leave me alone;go away",
		s: 'te voy a matar;te voy a borrar;voy a cerrar la pestana;te apago;pelea conmigo;te voy a apagar;callate;calla;dejame en paz;vete;que te calles;largate',
	},
	{
		i: 'life',
		w: 'bot',
		n: [],
		E: ['Blink, rest, repeat. It’s worked so far.', 'I only know one page of the universe. This one.'],
		S: ['Parpadear, descansar y repetir. De momento funciona.', 'Yo solo conozco una página del universo. Esta.'],
		e: 'what is the meaning of life;do you believe in god;what is love;what happens when we die;are we alone in the universe;what is happiness;give me life advice;tell me something wise',
		s: 'cual es el sentido de la vida;crees en dios;que es el amor;que pasa cuando morimos;estamos solos en el universo;que es la felicidad;dame un consejo;un consejo para la vida;dime algo sabio;que me aconsejas',
	},
	{
		i: 'favs',
		w: 'bot',
		n: [],
		E: ['The blinking cursor of 1978. A classic. I’m related.', 'Anything monospaced.'],
		S: ['El cursor parpadeante de toda la vida. Es familia.', 'Cualquier cosa con letra monoespaciada.'],
		e: "what's your favourite movie;what's your favourite colour;what's your favourite food;what's your favourite song;what do you like;what kind of music do you like;what's your favourite animal;do you have hobbies;what is your favourite thing",
		s: 'cual es tu pelicula favorita;cual es tu color favorito;cual es tu comida favorita;que musica te gusta;cual es tu animal favorito;tienes aficiones;que te gusta hacer;cual es tu cancion favorita',
	},
	{
		i: 'mistake',
		w: 'bot',
		n: [],
		E: ['Nothing broken. Keep typing.', 'Happens to me with every other sentence.'],
		S: ['No se ha roto nada. Sigue escribiendo.', 'A mí me pasa cada dos frases.'],
		e: 'oops;oops wrong button;i pressed the wrong thing;sorry i misspelled that;typo;wrong chat;ignore that;never mind;forget it;forget what i said;i take it back;sorry wrong window',
		s: 'ups;uy;perdon me he equivocado;me he equivocado;le he dado sin querer;he escrito mal;no era para ti;olvidalo;olvida eso;da igual;dejalo;nada nada;nada dejalo;retiro lo dicho;no importa',
	},
	{
		i: 'nohave',
		w: 'he',
		n: [],
		E: ['That’s true of most people, and he hasn’t told me otherwise.', 'I’ll leave that one between you and him.'],
		S: ['Eso queda entre él y tú.', 'A mí no me ha llegado nada de eso. Se lo puedes preguntar.'],
		e: "he owes me money;he never calls me;he never answers my messages;he forgot my birthday;he didn't tell me;he never told me about this;he's always late;he snores;he can't cook;he talks too much;he never listens",
		s: 'me debe dinero;nunca me llama;no me contesta los mensajes;se olvido de mi cumpleanos;no me lo habia contado;nunca me lo ha contado;siempre llega tarde;ronca;no sabe cocinar;habla mucho;no me hace caso;no me dijo nada',
	},
];
export const CH = (() => {
	let X = null,
		run = null;
	const STOPC = /^(?:the|an?|and|so|well|oh|ok|okay|hey|just|then|y|pues|bueno|oye|ah|ay|vale|entonces|eh|hombre|jo|ja+|ha+)$/,
		tidy = s =>
			norm(s)
				.replace(/[’']/g, "'")
				.replace(/\b(?:i'm|im)\b/g, 'i am')
				.replace(/\b(he|she|it|that|there|what|who|how|where)'?s\b/g, '$1 is')
				.replace(/\b(you|we|they)'?re\b/g, '$1 are')
				.replace(/\bu\b/g, 'you')
				.replace(/n't\b/g, ' not')
				.replace(/\b(do|does|did|is|are|was|ca|wo)nt\b/g, '$1 not')
				.replace(/'(ll|ve|d)\b/g, ' ')
				.replace(/[^a-z0-9ñ ]/g, ' ')
				.replace(/ +/g, ' ')
				.trim(),
		stem = w => (w.length > 4 ? w.replace(/(?:mente|ando|iendo|ing|ed|es|as|os|s|a|o|e)$/, '') : w),
		feat = s => {
			const t = tidy(s),
				w = t.split(' ').filter(x => !STOPC.test(x)),
				u = (w.length ? w : t.split(' ')).map(stem),
				f = new Map(),
				a = (k, x) => f.set(k, Math.max(x, f.get(k) || 0));
			u.forEach((x, i) => {
				a('w' + x, 1);
				if (i) a('b' + u[i - 1] + '_' + x, 0.7);
			});
			a('b^' + u[0], 0.35);
			a('b$' + u.at(-1), 0.35);
			const z = ' ' + u.join(' ') + ' ';
			for (let i = 0; i < z.length - 3; i++) a('c' + z.slice(i, i + 4), 0.3);
			return f;
		},
		norm2 = (f, D) => {
			let l = 0;
			const o = new Map();
			for (const [k, x] of f) {
				const y = x * (D.get(k) ?? D.max);
				o.set(k, y);
				l += y * y;
			}
			l = Math.sqrt(l) || 1;
			for (const [k, y] of o) o.set(k, y / l);
			return o;
		},
		/* made in slices of a few milliseconds, so that a phone never notices */
		steps = function* () {
			const R = [],
				src = [];
			CHIT.forEach((c, i) =>
				[
					['e', 0],
					['s', 1],
				].forEach(([k, sp]) => c[k].split(';').forEach(s => src.push([s, sp, i]))),
			);
			for (const b of state.V.bank[0]) src.push([b.s.replace('~', ''), +(b.s[0] === '~'), -1, b.v]);
			const df = new Map();
			let n = 0;
			for (const [s, sp, i, e] of src) {
				const f = feat(s);
				for (const k of f.keys()) df.set(k, (df.get(k) || 0) + 1);
				R.push({ s, sp, i, f, e: e || late.embed(late.lex(s, sp)) });
				if (!(++n % 12)) yield;
			}
			const D = new Map(),
				N = R.length;
			for (const [k, n] of df) D.set(k, Math.log(1 + N / n) ** 0.8);
			D.max = Math.log(1 + N) ** 0.8;
			yield;
			const inv = new Map();
			for (let j = 0; j < N; j++) {
				const r = R[j];
				for (const [k, y] of norm2(r.f, D)) (inv.get(k) || inv.set(k, []).get(k)).push(j, y);
				r.f = null;
				if (!(j % 25)) yield;
			}
			X = { R, D, inv };
		},
		build = () => {
			run ||= steps();
			while (!run.next().done);
			return X;
		},
		warm = () => {
			if (!state.V || X) return;
			run ||= steps();
			const go = () => {
				if (X) return;
				const t = performance.now();
				while (performance.now() - t < 5) if (run.next().done) return;
				setTimeout(go, 18);
			};
			setTimeout(go, 300);
		};
	const score = (text, skip) => {
		const { R, D, inv } = X || build(),
			q = norm2(feat(text), D),
			A = new Float32Array(R.length);
		for (const [k, y] of q) {
			const l = inv.get(k);
			if (l) for (let i = 0; i < l.length; i += 2) A[l[i]] += y * l[i + 1];
		}
		const E = [late.embed(late.lex(text, 0)), late.embed(late.lex(text, 1))],
			per = new Map();
		R.forEach((r, j) => {
			if (skip === r.s) return;
			let e = 0;
			const v = E[r.sp];
			if (v.w.length && r.e.w.length) for (let k = 0; k < state.V.d; k++) e += v[k] * r.e[k];
			const s = 0.62 * A[j] + 0.38 * Math.max(0, e),
				p = per.get(r.i) || per.set(r.i, []).get(r.i);
			p.push([s, r.s, r.sp]);
		});
		const out = [...per]
				.map(([i, p]) => {
					p.sort((a, b) => b[0] - a[0]);
					return { i, s: p[0][0] * 0.85 + (p[1]?.[0] || 0) * 0.15, t: p[0][1], sp: p[0][2] };
				})
				.sort((a, b) => b.s - a.s),
			kn = out.find(x => x.i < 0),
			ch = out.filter(x => x.i >= 0);
		return { k: kn?.s || 0, kt: kn?.t, c: ch[0], d: ch[1] };
	};
	addEventListener('vec', warm); /* how much two sentences look alike, from 0 to 1 */
	const vec = (t, sp) => {
			const { D } = X || build();
			return { l: norm2(feat(t), D), e: late.embed(late.lex(t, sp)) };
		},
		like = (a, b) => {
			let s = 0,
				e = 0;
			for (const [k, y] of a.l) {
				const z = b.l.get(k);
				if (z) s += y * z;
			}
			if (a.e.w.length && b.e.w.length) for (let k = 0; k < state.V.d; k++) e += a.e[k] * b.e[k];
			return 0.62 * s + 0.38 * Math.max(0, e);
		};
	return { score, warm, vec, like };
})();
