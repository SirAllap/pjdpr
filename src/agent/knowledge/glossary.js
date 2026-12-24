import { evidence } from './evidence.js';
import { has, near, norm } from './projects.js';
import { L, list } from '../language/language.js';
import { state } from '../state.js';

/* ---- what each technology is, what it is for, and where its own documentation lives ----
   name | other names | docs | English | Spanish */
const GLOSS = (() => {
	const T = `
Python|py|docs.python.org/3|A general-purpose language that reads almost like English and takes indentation personally. Good for web backends, data, scripts and most of the AI world.|Un lenguaje de propósito general que se lee casi como inglés y se toma la sangría como algo personal. Vale para backend web, datos, scripts y casi todo el mundo de la IA.
Django|dyango|docs.djangoproject.com|A web framework for Python with the batteries in: database models, admin panel, users, forms and security. You describe the data, it gives you half the website.|Un framework web para Python con las pilas puestas: modelos de datos, panel de administración, usuarios, formularios y seguridad. Tú describes los datos y él te da media web.
Django REST Framework|drf|www.django-rest-framework.org|The layer that turns Django models into a clean API, with permissions and validation included.|La capa que convierte los modelos de Django en una API limpia, con permisos y validación incluidos.
GeoDjango|geo django|docs.djangoproject.com/en/stable/ref/contrib/gis|Django that knows geography: points, routes and "what is within 5 km" as ordinary queries.|Django con geografía: puntos, rutas y «qué hay a menos de 5 km» como consultas normales.
Celery||docs.celeryq.dev|A queue for work nobody should wait for. The website says "done" at once, and Celery sends the emails and builds the reports in the background. No relation to the vegetable, which also takes a while to process.|Una cola para el trabajo que nadie debería esperar. La web contesta «hecho» al momento y Celery manda los correos y genera los informes por detrás. Sin relación con el apio, que también tarda en procesarse.
Redis||redis.io/docs|A database that lives in memory, so it answers in under a millisecond. People use it as a cache, a queue, a message channel or a scoreboard.|Una base de datos que vive en memoria, así que contesta en menos de un milisegundo. Se usa como caché, cola, canal de mensajes o marcador.
PostgreSQL|postgres|www.postgresql.org/docs|A relational database: tables, relations, transactions, and decades of not losing people's data. The default answer when nobody has a strong reason for another one.|Una base de datos relacional: tablas, relaciones, transacciones y décadas sin perder los datos de nadie. La respuesta por defecto cuando no hay una buena razón para usar otra.
PostGIS|post gis|postgis.net/documentation|PostgreSQL with a map in its head: it stores shapes and routes, and measures distances on a round Earth. Flat-Earthers need a different extension.|PostgreSQL con un mapa en la cabeza: guarda formas y rutas y mide distancias sobre una Tierra redonda. Para la plana hace falta otra extensión.
MySQL||dev.mysql.com/doc|A relational database that half the web grew up on. Simple to run, quick to read from, and probably behind a blog you visited today.|Una base de datos relacional con la que creció media web. Fácil de llevar, rápida leyendo, y seguramente detrás de algún blog que has visto hoy.
SQLite||sqlite.org/docs.html|A whole database in one file, with no server. It is in your phone, your browser and probably your car.|Una base de datos entera en un solo fichero, sin servidor. Está en tu móvil, en tu navegador y probablemente en tu coche.
MongoDB|mongo|www.mongodb.com/docs|A database that keeps documents instead of tables, so each record can have its own shape. Freedom now, homework later.|Una base de datos que guarda documentos en vez de tablas, así que cada registro puede tener su forma. Libertad hoy, deberes mañana.
SQL||www.postgresql.org/docs/current/sql.html|The language you ask relational databases in. You say what you want, not how to find it, and it has outlived everything that came to replace it.|El idioma en el que se pregunta a las bases de datos relacionales. Dices qué quieres, no cómo buscarlo, y ha enterrado a todo lo que venía a sustituirlo.
NoSQL|no sql|www.mongodb.com/resources/basics/databases/nosql-explained|The family of databases that aren't tables: documents, key-value, graphs. Handy when the data has no fixed shape, or when there is a mountain of it.|La familia de bases de datos que no son tablas: documentos, clave-valor, grafos. Van bien cuando los datos no tienen forma fija, o cuando hay una montaña.
ORM|orms|docs.djangoproject.com/en/stable/topics/db|A translator between code and database: you work with objects and it writes the SQL. A great help until the day you read what it wrote.|Un traductor entre el código y la base de datos: tú manejas objetos y él escribe el SQL. Una maravilla hasta el día en que lees lo que ha escrito.
JavaScript|js|developer.mozilla.org/en-US/docs/Web/JavaScript|The language of the browser, designed in ten days in 1995 and still paying for some of them. Today it also runs servers, desktop apps and me.|El idioma del navegador, diseñado en diez días en 1995, y algunos aún los estamos pagando. Hoy también mueve servidores, aplicaciones de escritorio y a mí.
TypeScript|ts|www.typescriptlang.org/docs|JavaScript with types: you say what shape things have, and mistakes show up while you write instead of on a Friday night.|JavaScript con tipos: dices qué forma tienen las cosas y los errores salen mientras escribes, no un viernes por la noche.
React|reactjs|react.dev|A library for building screens out of components. You describe how the screen should look for each state, and React works out what to change.|Una librería para montar pantallas con componentes. Describes cómo debe verse la pantalla en cada estado y React calcula qué cambiar.
React Native|reactnative|reactnative.dev/docs/getting-started|React for phones: one codebase in JavaScript, real native buttons on iOS and Android.|React para móviles: un solo código en JavaScript y botones nativos de verdad en iOS y Android.
Next.js|nextjs|nextjs.org/docs|A framework on top of React that adds routes, server rendering and image care, so the page arrives already drawn.|Un framework sobre React que añade rutas, renderizado en el servidor y cuidado de las imágenes, para que la página llegue ya pintada.
Vue|vuejs|vuejs.org/guide|A framework for web interfaces where HTML, logic and styles of a piece live in one file. Gentle to learn, serious enough for big products.|Un framework para interfaces web donde el HTML, la lógica y los estilos de cada pieza viven en un fichero. Amable de aprender y serio para productos grandes.
Redux||redux.js.org|One place for the state of an app, and one strict way to change it. You always know who touched what, and you write a form to touch anything.|Un único sitio para el estado de la app y una única forma estricta de cambiarlo. Siempre sabes quién tocó qué, y para tocar algo rellenas un formulario.
Vite||vite.dev/guide|A build tool for web projects that starts before you have let go of the key. French for "quick", and it means it.|Una herramienta para construir proyectos web que arranca antes de que sueltes la tecla. «Rápido» en francés, y va en serio.
Bun||bun.sh/docs|A JavaScript runtime, package manager, bundler and test runner in one binary. It does what Node.js does with fewer tools and more hurry.|Un entorno para JavaScript, gestor de paquetes, empaquetador y lanzador de tests en un solo binario. Lo que hace Node.js, con menos piezas y más prisa.
Node.js|node|nodejs.org/docs/latest/api|JavaScript outside the browser, mostly on servers. It handles thousands of connections by never standing still waiting for one. Its node_modules folder has its own gravity.|JavaScript fuera del navegador, sobre todo en servidores. Atiende miles de conexiones porque nunca se queda parado esperando a una. Su carpeta node_modules tiene gravedad propia.
Express|expressjs|expressjs.com|The small, bare web framework for Node.js: routes, a bit of middleware, and the rest is your problem.|El framework web pequeño y pelado de Node.js: rutas, algo de middleware, y el resto es cosa tuya.
Electron||www.electronjs.org/docs|A way to build desktop apps with web technology. Each one brings its own Chrome to the party, which is why your RAM goes quiet.|Una forma de hacer aplicaciones de escritorio con tecnología web. Cada una trae su propio Chrome a la fiesta, y por eso la RAM se queda callada.
Tailwind|tailwindcss|tailwindcss.com/docs|CSS in small classes you write straight in the HTML. Looks like a mistake for a day, then you stop naming things "wrapper-inner-2".|CSS en clases pequeñas que escribes en el propio HTML. Parece un error durante un día; luego dejas de llamar a las cosas «wrapper-inner-2».
HTML||developer.mozilla.org/en-US/docs/Web/HTML|The skeleton of every web page: what is a heading, what is a link, what is a button. Not a programming language, and saying so has ended friendships.|El esqueleto de toda página web: qué es un título, qué es un enlace, qué es un botón. No es un lenguaje de programación, y decirlo ha acabado con amistades.
CSS||developer.mozilla.org/en-US/docs/Web/CSS|The language that decides how a page looks. It can draw anything, and centring a div is now officially easy.|El lenguaje que decide cómo se ve una página. Dibuja cualquier cosa, y centrar un div ya es oficialmente fácil.
PHP||www.php.net/docs.php|The language that a huge part of the web still runs on, WordPress included. It has been declared dead every year and keeps coming to work.|El lenguaje con el que sigue funcionando buena parte de la web, WordPress incluido. Lo dan por muerto cada año y sigue fichando.
Laravel||laravel.com/docs|The PHP framework that made PHP elegant: routing, database, queues and mail with a clean syntax.|El framework que volvió elegante a PHP: rutas, base de datos, colas y correo con una sintaxis limpia.
Kotlin||kotlinlang.org/docs|The language Google prefers for Android: it does what Java does with half the typing and far fewer null surprises.|El lenguaje que Google prefiere para Android: hace lo que Java escribiendo la mitad y con muchos menos sustos de null.
Android||developer.android.com/docs|Google's system for phones, tablets, TVs and the odd fridge. Apps for it are mostly written in Kotlin.|El sistema de Google para móviles, tabletas, teles y alguna nevera. Sus aplicaciones se escriben sobre todo en Kotlin.
QML|qt quick|doc.qt.io/qt-6/qtqml-index.html|A language for drawing interfaces that comes with Qt: you declare the pieces and how they move. Many Linux desktops and car dashboards use it.|Un lenguaje para dibujar interfaces que viene con Qt: declaras las piezas y cómo se mueven. Lo usan muchos escritorios Linux y salpicaderos de coche.
Hyprland||wiki.hypr.land|A window manager for Linux that places the windows for you and animates them. You drive it from the keyboard, and then you talk about it at dinner.|Un gestor de ventanas para Linux que coloca las ventanas por ti y las anima. Se maneja con el teclado, y luego se habla de él en las cenas.
Omarchy||omarchy.org|A Linux setup built on Arch and Hyprland that comes ready to use, keyboard first. Think of a furnished flat, for people who like rewiring flats.|Un Linux montado sobre Arch y Hyprland que viene listo para usar y pensado para el teclado. Un piso amueblado, para gente a la que le gusta rehacer la instalación eléctrica.
Arch Linux|arch|wiki.archlinux.org|A Linux you assemble yourself, always on the latest versions. Its users will let you know.|Un Linux que montas tú y que va siempre a la última. Sus usuarios ya te lo harán saber.
Linux||docs.kernel.org|The kernel under most servers, every Android phone and all of the top 500 supercomputers. Also under David's desk.|El núcleo que hay debajo de casi todos los servidores, de todos los móviles Android y de los 500 superordenadores más rápidos. Y de la mesa de David.
Bash|shell script|www.gnu.org/software/bash/manual|The language of the terminal: you chain small commands to do big things. One missing space can also do big things.|El lenguaje de la terminal: encadenas órdenes pequeñas para hacer cosas grandes. Un espacio de menos también hace cosas grandes.
Neovim|nvim|neovim.io/doc|A text editor that runs in the terminal and is driven by the keyboard alone. A modern Vim, with plugins in Lua, and yes, there is a way out: :q|Un editor de texto que vive en la terminal y se maneja solo con el teclado. Un Vim moderno, con plugins en Lua, y sí, se puede salir: :q
Vim||www.vim.org/docs.php|The keyboard-only text editor from 1991. Millions of people know it well because they never found the exit. It is :q|El editor de texto de 1991 que solo usa el teclado. Millones de personas lo conocen bien porque nunca encontraron la salida. Es :q
tmux||github.com/tmux/tmux/wiki|It splits one terminal into many and keeps them alive when you close the laptop. A window manager for people who think windows are too much.|Divide una terminal en muchas y las mantiene vivas cuando cierras el portátil. Un gestor de ventanas para quien opina que las ventanas son demasiado.
Commit|commits|git-scm.com/docs/git-commit|One saved step in a project's history, with a message saying why. In theory. In practice half of them say "fix".|Un paso guardado en la historia de un proyecto, con un mensaje que explica por qué. En teoría. En la práctica, la mitad pone «fix».
Pull request|pull requests,merge request|docs.github.com/pull-requests|A proposal to merge your code, with room for others to read it first. Ten lines get ten comments; a thousand get "looks good".|Una propuesta para unir tu código, con sitio para que otros lo lean antes. Diez líneas reciben diez comentarios; mil reciben «todo bien».
Backend|back end|developer.mozilla.org/docs/Learn_web_development/Extensions/Server-side|The part you don't see: data, rules, permissions and everything that must be right even when the screen is wrong.|La parte que no se ve: datos, reglas, permisos y todo lo que tiene que estar bien aunque la pantalla esté mal.
Frontend|front end|developer.mozilla.org/docs/Learn_web_development|The part you touch: what's on the screen, how it moves and what happens when you press the wrong button.|La parte que tocas: lo que sale en pantalla, cómo se mueve y qué pasa cuando pulsas donde no era.
RAG|retrieval augmented generation|en.wikipedia.org/wiki/Retrieval-augmented_generation|You look up the right documents first and hand them to a language model with the question, so it answers from them and not from memory.|Primero se buscan los documentos adecuados y se le dan al modelo junto con la pregunta, para que conteste con ellos y no de memoria.
Hallucination|hallucinations,alucinacion,alucinaciones|en.wikipedia.org/wiki/Hallucination_(artificial_intelligence)|When a language model says something false with perfect manners. I do it on purpose, only with silly questions, and I confess.|Cuando un modelo de lenguaje dice algo falso con una educación perfecta. Yo lo hago a propósito, solo con preguntas absurdas, y confieso.
Token|tokens|en.wikipedia.org/wiki/Large_language_model#Tokenization|The bite size of a language model: about three quarters of an English word. They read in tokens and they charge in tokens.|El bocado de un modelo de lenguaje: unas tres cuartas partes de una palabra inglesa. Lee en tokens y cobra en tokens.
Git||git-scm.com/doc|It keeps every version of your code, who changed what and when. A time machine with terrible button labels.|Guarda todas las versiones de tu código, quién cambió qué y cuándo. Una máquina del tiempo con los botones mal rotulados.
GitHub||docs.github.com|The place where Git projects live online: code, reviews, issues and a green calendar people look at too much.|El sitio donde viven en línea los proyectos de Git: código, revisiones, incidencias y un calendario verde que la gente mira demasiado.
GitHub Actions|gh actions|docs.github.com/actions|Robots inside GitHub: on every change they run the tests, build the app and ship it, and tell you off if it fails.|Robots dentro de GitHub: con cada cambio pasan los tests, construyen la app y la suben, y si algo falla te riñen.
CI/CD|continuous integration|docs.github.com/actions/get-started/continuous-integration|A pipeline that checks every change and ships it on its own. CI finds out it is broken before your customers do; CD gets it to them once it isn't.|Una cadena que comprueba cada cambio y lo despliega sola. La CI descubre que está roto antes que tus clientes; la CD se lo entrega cuando ya no lo está.
Docker|dockers|docs.docker.com|It packs a program with everything it needs into a container, so it runs the same everywhere. The cure for "it works on my machine": you ship the machine.|Mete un programa con todo lo que necesita en un contenedor, para que funcione igual en todas partes. El remedio al «en mi máquina va»: envías la máquina.
Kubernetes|k8s|kubernetes.io/docs|It runs containers across many servers: restarts them, scales them, spreads them out. Brilliant with hundreds of services, and a big hammer for a blog.|Lleva contenedores repartidos por muchos servidores: los reinicia, los escala y los distribuye. Brillante con cientos de servicios, y un martillo muy grande para un blog.
Terraform||developer.hashicorp.com/terraform/docs|You write your servers and networks as code, and it creates them. The infrastructure gets versions, reviews, and someone to blame.|Escribes tus servidores y redes como código y él los crea. La infraestructura pasa a tener versiones, revisiones y un culpable.
AWS|amazon web services|docs.aws.amazon.com|Amazon's cloud: rented servers, storage, databases and about two hundred other services, each with a name that explains nothing.|La nube de Amazon: servidores, almacenamiento y bases de datos de alquiler, y unos doscientos servicios más con nombres que no explican nada.
Azure||learn.microsoft.com/azure|Microsoft's cloud: servers, databases and AI services for rent, very common where there is already a lot of Microsoft.|La nube de Microsoft: servidores, bases de datos y servicios de IA de alquiler, muy habitual donde ya hay mucho Microsoft.
GCP|google cloud|cloud.google.com/docs|Google's cloud: servers, storage and strong data tools for rent. Fingers crossed your favourite product isn't retired.|La nube de Google: servidores, almacenamiento y buenas herramientas de datos de alquiler. Y a cruzar los dedos para que no jubilen tu producto favorito.
Nginx||nginx.org/en/docs|A web server that stands at the door: it hands out files, spreads visitors across servers and takes the hits. It is said "engine x".|Un servidor web que se pone en la puerta: reparte ficheros, distribuye las visitas entre servidores y aguanta los golpes. Se dice «engine x».
WebSockets|websocket|developer.mozilla.org/en-US/docs/Web/API/WebSockets_API|A connection between browser and server that stays open, so both can talk at any moment. Chats, live scores and card games need it; ordinary pages ask, get an answer and hang up.|Una conexión entre navegador y servidor que se queda abierta, para que los dos hablen cuando quieran. La necesitan los chats, los marcadores y los juegos de cartas; una página normal pregunta, le contestan y cuelga.
REST APIs|rest|developer.mozilla.org/en-US/docs/Glossary/REST|A tidy way for programs to talk over the web: each thing has an address, and you read it, create it, change it or delete it with GET, POST, PUT and DELETE.|Una forma ordenada de que los programas hablen por la web: cada cosa tiene una dirección, y la lees, creas, cambias o borras con GET, POST, PUT y DELETE.
API|apis|developer.mozilla.org/en-US/docs/Glossary/API|The counter where one program asks another for things, with a menu of what can be asked. You order, you don't go into the kitchen.|El mostrador donde un programa le pide cosas a otro, con una carta de lo que se puede pedir. Pides, pero a la cocina no pasas.
GraphQL||graphql.org/learn|A way to ask an API for exactly the fields you want in one trip. The client is happy, and the server learns what a badly nested query is.|Una forma de pedirle a una API justo los campos que quieres, en un viaje. El cliente feliz, y el servidor descubre lo que es una consulta mal anidada.
gRPC||grpc.io/docs|A fast way for services to call each other, in binary and with a strict contract. Good between servers, less friendly with browsers.|Una forma rápida de que los servicios se llamen entre sí, en binario y con un contrato estricto. Bien entre servidores, menos amable con los navegadores.
OpenTelemetry|otel|opentelemetry.io/docs|A standard for programs to report what they are doing: traces, metrics and logs in one format, whatever tool reads them.|Un estándar para que los programas cuenten lo que hacen: trazas, métricas y registros en un formato, lo lea quien lo lea.
Supabase||supabase.com/docs|A ready-made backend on PostgreSQL: database, login, files and live updates without building the server.|Un backend ya montado sobre PostgreSQL: base de datos, acceso de usuarios, ficheros y cambios en directo sin hacer tú el servidor.
LLMs|llm|en.wikipedia.org/wiki/Large_language_model|A model trained on a huge amount of text to predict the next word, which turns out to be enough to write, translate and code. Also to be wrong with great confidence. I'm not one: I'm rules and a search index.|Un modelo entrenado con muchísimo texto para predecir la siguiente palabra, que resulta que basta para escribir, traducir y programar. Y para equivocarse con mucho aplomo. Yo no lo soy: soy reglas y un buscador.
AI agents|ai agent|en.wikipedia.org/wiki/AI_agent|A language model with hands: it plans, uses tools, looks at the result and tries again. An intern who never sleeps and still needs someone to approve the rm.|Un modelo de lenguaje con manos: planifica, usa herramientas, mira el resultado y lo intenta otra vez. Un becario que no duerme y al que hay que aprobarle el rm.
MCP|model context protocol|modelcontextprotocol.io|A common plug for AI models and tools: write the connection once, and any assistant that speaks MCP can use it.|Un enchufe común entre modelos de IA y herramientas: haces la conexión una vez y la usa cualquier asistente que hable MCP.
Claude Code||code.claude.com/docs|A coding agent from Anthropic that works in the terminal: it reads the project, edits files and runs commands, asking first.|Un agente de programación de Anthropic que trabaja en la terminal: lee el proyecto, edita ficheros y lanza órdenes, preguntando antes.
Testing|tests|docs.pytest.org|Code that checks your code. You write it so that future you can change things without holding your breath.|Código que comprueba tu código. Se escribe para que tu yo del futuro pueda cambiar cosas sin contener la respiración.
TDD|test driven development|en.wikipedia.org/wiki/Test-driven_development|Writing the test before the code: it fails, you make it pass, you tidy up. Some swear by it, some swear at it.|Escribir el test antes que el código: falla, haces que pase y ordenas. Hay quien jura por él y hay quien jura en arameo.
Playwright||playwright.dev/docs/intro|It drives a real browser to test a web page like a person would, only faster and without sighing.|Maneja un navegador de verdad para probar una web como lo haría una persona, pero más rápido y sin suspirar.
Cypress||docs.cypress.io|A tool that tests web apps in a real browser, with a window where you watch each step go wrong.|Una herramienta que prueba webs en un navegador de verdad, con una ventana donde ves fallar cada paso.
Angular||angular.dev|Google's full framework for web apps: everything is included, and everything has its place. TypeScript from day one.|El framework completo de Google para aplicaciones web: viene todo incluido y cada cosa tiene su sitio. TypeScript desde el primer día.
Svelte||svelte.dev/docs|A framework that does its work when you build, so very little of it reaches the browser.|Un framework que hace su trabajo al compilar, así que al navegador le llega muy poco.
FastAPI|fast api|fastapi.tiangolo.com|A Python framework for APIs: quick, typed, and it writes its own documentation, which is more than most of us can say.|Un framework de Python para APIs: rápido, con tipos, y escribe su propia documentación, que es más de lo que podemos decir casi todos.
Flask||flask.palletsprojects.com|A tiny web framework for Python. You start with five lines and add only what you need, or end up rebuilding Django.|Un framework web diminuto para Python. Empiezas con cinco líneas y añades solo lo que necesitas, o acabas rehaciendo Django.
Go|golang|go.dev/doc|A small, fast language from Google for servers and tools. It has very few features, and it is proud of every missing one.|Un lenguaje pequeño y rápido de Google para servidores y herramientas. Tiene muy pocas cosas y está orgulloso de cada una que falta.
Rust||www.rust-lang.org/learn|A language as fast as C that refuses to compile until your memory is safe. You argue with the compiler, and it is right.|Un lenguaje tan rápido como C que se niega a compilar hasta que la memoria esté a salvo. Discutes con el compilador, y tiene razón él.
Java||docs.oracle.com/en/java|The language of big companies, banks and old Android. Solid, wordy, and nothing to do with JavaScript, just like a car and a carpet.|El lenguaje de las grandes empresas, los bancos y el Android de antes. Sólido, hablador, y tiene que ver con JavaScript lo que un pan con un panda.
Kafka||kafka.apache.org/documentation|A very large, very fast log where services leave events and others read them at their pace. The name is from the writer, and some configurations honour it.|Un registro enorme y rapidísimo donde unos servicios dejan eventos y otros los leen a su ritmo. El nombre es por el escritor, y hay configuraciones que le hacen honor.
RabbitMQ||www.rabbitmq.com/docs|A post office for programs: one leaves a message, another collects it when it can, and nobody has to wait at the counter.|Una oficina de correos para programas: uno deja el mensaje, otro lo recoge cuando puede y nadie espera en ventanilla.
Elasticsearch|elastic search|www.elastic.co/docs|A search engine you put inside your product: it finds text fast, tolerates typos and eats memory.|Un buscador que metes dentro de tu producto: encuentra texto rápido, tolera erratas y come memoria.
SaaS||en.wikipedia.org/wiki/Software_as_a_service|Software you use through the browser and pay for by the month. Nothing to install, and nothing left when you stop paying.|Software que usas desde el navegador y pagas por meses. Nada que instalar, y nada que te quede cuando dejas de pagar.
Microservices|microservicios|martinfowler.com/articles/microservices.html|One big application cut into small services that talk over the network. Each part moves on its own, and your function calls can now time out.|Una aplicación grande cortada en servicios pequeños que hablan por la red. Cada parte va a su ritmo, y ahora tus llamadas a funciones pueden dar timeout.
Cache|caching|developer.mozilla.org/en-US/docs/Web/HTTP/Guides/Caching|Keeping an answer close so you don't work it out twice. Easy to add; knowing when to throw it away is one of the two hard problems in computing. The others are naming things and off-by-one errors.|Guardar cerca una respuesta para no calcularla dos veces. Ponerla es fácil; saber cuándo tirarla es uno de los dos problemas difíciles de la informática. Los otros son poner nombres y los errores por uno.
JWT|json web token|jwt.io/introduction|A signed note that says who you are, so the server doesn't have to remember you. Anyone can read it and nobody can forge it, so don't keep secrets inside.|Una nota firmada que dice quién eres, para que el servidor no tenga que acordarse de ti. Cualquiera la lee y nadie la falsifica, así que no guardes secretos dentro.
OAuth|oauth2|oauth.net/2|The "sign in with Google" dance: you let one app act for you in another without handing over your password.|El baile de «entrar con Google»: dejas que una app actúe por ti en otra sin darle tu contraseña.
DevOps|dev ops|aws.amazon.com/devops/what-is-devops|The idea that whoever writes the software also cares how it runs. In practice: automation, containers, alerts and a phone at night.|La idea de que quien escribe el software también cuida de cómo funciona. En la práctica: automatizar, contenedores, alertas y un teléfono de noche.
Scrum|agile|scrumguides.org|A way to work in short cycles with a review at the end of each. Used well, you correct course every two weeks. Used badly, it is meetings about meetings.|Una forma de trabajar en ciclos cortos con revisión al final de cada uno. Bien usado, corriges el rumbo cada dos semanas. Mal usado, son reuniones sobre reuniones.
three.js|threejs|threejs.org/docs|A JavaScript library for 3D in the browser. The letters at the top of this page and the keyboard further down are made with it.|Una librería de JavaScript para 3D en el navegador. Las letras de arriba y el teclado de más abajo están hechos con ella.
WebGL||developer.mozilla.org/en-US/docs/Web/API/WebGL_API|The browser's direct line to the graphics card. You can do anything with it, starting with 200 lines for one triangle.|La línea directa del navegador con la tarjeta gráfica. Con ella se puede hacer de todo, empezando por 200 líneas para un triángulo.
Regex|regular expressions|developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Regular_expressions|A tiny language for finding patterns in text. You had one problem, you used a regex, and now you have two. I'm built on several hundred, so be kind.|Un lenguaje diminuto para encontrar patrones en un texto. Tenías un problema, usaste una regex y ahora tienes dos. Yo estoy hecho con cientos, así que un respeto.
Webhook|webhooks|docs.github.com/webhooks/about-webhooks|A "don't call us, we'll call you" between programs: when something happens, one sends a message to an address you gave it.|Un «ya te llamamos nosotros» entre programas: cuando pasa algo, uno manda un mensaje a la dirección que le diste.
Redux Toolkit|rtk|redux-toolkit.js.org|Redux with the paperwork filled in.|Redux con el papeleo ya hecho.
SCSS|sass|sass-lang.com/documentation|CSS with variables, nesting and functions, compiled to plain CSS. Browsers have since copied half of it.|CSS con variables, anidado y funciones, que se compila a CSS normal. Los navegadores ya le han copiado la mitad.
JSON||www.json.org|Plain text for passing data around: keys, values, braces. One comma too many and nothing works.|Texto plano para pasarse datos: claves, valores y llaves. Una coma de más y no funciona nada.
Vial|qmk|get.vial.today/manual|Free software to change what each key of a keyboard does, live and without flashing it. David's six layers are set up with it.|Software libre para cambiar lo que hace cada tecla de un teclado, al momento y sin reprogramarlo. Las seis capas de David están hechas con él.`;
	const L0 = T.trim()
		.split('\n')
		.map(l => {
			const [n, al, u, en, es_] = l.split('|');
			return {
				n,
				u,
				en,
				es: es_,
				keys: [n, ...al.split(',')].filter(Boolean).map(
					x =>
						' ' +
						norm(x)
							.replace(/[^a-z0-9ñ ]/g, ' ')
							.replace(/ +/g, ' ')
							.trim() +
						' ',
				),
			};
		});
	const find = q => {
		const hit = [];
		for (const g of L0)
			for (const k of g.keys) {
				const i = q.indexOf(k);
				if (i >= 0) hit.push({ g, i, l: k.length });
			}
		hit.sort((a, b) => b.l - a.l);
		const out = [];
		for (const h of hit) if (!out.some(o => o.g === h.g || (h.i < o.i + o.l - 1 && h.i + h.l > o.i + 1))) out.push(h);
		return out.sort((a, b) => a.i - b.i).map(h => h.g);
	};
	return { find, all: L0 };
})();
/* two at a time, for the arguments people really have */
const VERSUS = [
	[
		'React',
		'Vue',
		"React gives you the pieces and lets you choose the rest; Vue decides more for you and is quicker to learn. Same job, and the war is mostly between people who aren't shipping.",
		'React te da las piezas y te deja elegir el resto; Vue decide más por ti y se aprende antes. Hacen lo mismo, y la guerra es sobre todo entre gente que no está entregando nada.',
	],
	[
		'SQL',
		'NoSQL',
		"SQL: fixed tables, relations, strong guarantees. NoSQL: flexible shapes, easy to spread out, and you keep the data tidy yourself. If you're unsure, it's SQL.",
		'SQL: tablas fijas, relaciones y garantías fuertes. NoSQL: formas flexibles, fácil de repartir, y el orden lo pones tú. Si dudas, es SQL.',
	],
	[
		'PostgreSQL',
		'MySQL',
		'Both are solid relational databases. PostgreSQL has richer types and stricter habits; MySQL is simpler to run and everywhere. Nobody ever failed because of this choice.',
		'Las dos son relacionales y sólidas. PostgreSQL tiene más tipos y es más estricta; MySQL es más sencilla de llevar y está en todas partes. Nadie ha fracasado por elegir una u otra.',
	],
	[
		'PostgreSQL',
		'MongoDB',
		'PostgreSQL wants to know the shape of your data; MongoDB takes it as it comes. PostgreSQL also stores JSON, so it often ends up doing both jobs.',
		'PostgreSQL quiere saber qué forma tienen tus datos; MongoDB los coge como vengan. PostgreSQL también guarda JSON, así que muchas veces acaba haciendo los dos trabajos.',
	],
	[
		'Docker',
		'Kubernetes',
		'Not rivals: Docker makes the box, Kubernetes runs the warehouse. With three boxes you can carry them yourself.',
		'No compiten: Docker hace la caja y Kubernetes lleva el almacén. Con tres cajas las puedes cargar tú.',
	],
	[
		'Django',
		'FastAPI',
		'Django brings the whole house: database, admin, users. FastAPI brings a very good front door for APIs. Product with users and data: Django. Small quick service: FastAPI.',
		'Django trae la casa entera: base de datos, panel, usuarios. FastAPI trae una puerta muy buena para APIs. Producto con usuarios y datos: Django. Servicio pequeño y rápido: FastAPI.',
	],
	[
		'Django',
		'Flask',
		'Django decides for you, Flask asks what you want. Big product: Django. Weekend: Flask, until Monday.',
		'Django decide por ti, Flask te pregunta qué quieres. Producto grande: Django. Fin de semana: Flask, hasta el lunes.',
	],
	[
		'REST APIs',
		'GraphQL',
		'REST has one address per thing and is easy to cache; GraphQL has one address and lets the client pick the fields. REST until the app really needs the other.',
		'REST tiene una dirección por cosa y se cachea fácil; GraphQL tiene una sola y el cliente elige los campos. REST hasta que la app necesite de verdad lo otro.',
	],
	[
		'TypeScript',
		'JavaScript',
		'TypeScript is JavaScript that reads the contract before signing. Anything that will live longer than a week deserves the types.',
		'TypeScript es JavaScript que se lee el contrato antes de firmar. Todo lo que vaya a durar más de una semana merece los tipos.',
	],
	[
		'Python',
		'JavaScript',
		'Python for the server, data and AI; JavaScript because the browser gives you no choice. Most web products end up with both, like David.',
		'Python para servidor, datos e IA; JavaScript porque el navegador no te da a elegir. Casi todos los productos web acaban con los dos, como David.',
	],
	[
		'Java',
		'JavaScript',
		'They share four letters and a marketing decision from 1995. Nothing else.',
		'Comparten cuatro letras y una decisión de marketing de 1995. Nada más.',
	],
	[
		'Git',
		'GitHub',
		'Git is the tool on your computer that keeps the versions; GitHub is the website where people put them. You can have the first without the second.',
		'Git es la herramienta de tu ordenador que guarda las versiones; GitHub es la web donde la gente las sube. Puedes tener lo primero sin lo segundo.',
	],
	[
		'Redis',
		'PostgreSQL',
		'PostgreSQL is where data lives, Redis is where it hurries. If the power goes, you want it in the first one.',
		'PostgreSQL es donde viven los datos y Redis donde corren. Si se va la luz, los quieres en la primera.',
	],
	[
		'React',
		'Angular',
		'React is a library and you build the framework around it; Angular is the framework. Freedom against rules, as usual.',
		'React es una librería y tú montas el framework alrededor; Angular es el framework. Libertad contra normas, lo de siempre.',
	],
	[
		'Next.js',
		'React',
		'Next.js is React plus a server, routes and opinions. React alone is the engine; Next.js is the car.',
		'Next.js es React más servidor, rutas y opiniones. React solo es el motor; Next.js es el coche.',
	],
	[
		'Bun',
		'Node.js',
		'Node.js is the one every server knows; Bun is newer, quicker to start and brings its tools with it. agentglass runs on Bun.',
		'Node.js es el que conocen todos los servidores; Bun es más nuevo, arranca antes y trae sus herramientas. agentglass funciona con Bun.',
	],
	[
		'Celery',
		'Redis',
		'They work together: Redis holds the list of jobs, Celery does them.',
		'Trabajan juntos: Redis guarda la lista de tareas y Celery las hace.',
	],
	[
		'AWS',
		'Azure',
		'Same idea, different names for everything. Companies usually choose the one they already have a contract with.',
		'La misma idea con otros nombres para todo. Las empresas suelen elegir aquella con la que ya tienen contrato.',
	],
	[
		'Go',
		'Rust',
		'Go: learn it in a weekend, ship on Monday. Rust: fight for a month, then sleep well.',
		'Go: lo aprendes en un fin de semana y entregas el lunes. Rust: peleas un mes y luego duermes bien.',
	],
	[
		'Python',
		'Go',
		'Python is quicker to write, Go is quicker to run. Most of the time the slow part is the database anyway.',
		'Python se escribe antes y Go se ejecuta antes. Casi siempre lo lento es la base de datos.',
	],
];
let glossed = null;
export const GLOSSARY = c => {
	const q =
			' ' +
			norm(c.text)
				.replace(/[^a-z0-9ñ ]/g, ' ')
				.replace(/ +/g, ' ')
				.trim() +
			' ',
		k = c.w.length,
		X = r => r.test(q);
	if (k > 16) return null;
	const he =
		X(/ (?:he|his|trabaja|trabaja con|usa|prefiere|does he|him|david|david s|sabe|domina|usa el|el usa|suyo|suyos|su|lo usa|la usa|usado) /) ||
		X(/ (?:experience|experiencia|years|anos|trabajado|how long|cuanto tiempo|cuanto lleva) /);
	const used = g => evidence(g.n).slice(0, 3),
		his = g => {
			if (!has.has(g.n))
				return near[g.n]
					? L(
							` David hasn't used it in anything I have on file; his closest is ${near[g.n]}.`,
							` David no lo ha usado en nada que yo tenga apuntado; lo más cercano suyo es ${near[g.n]}.`,
						)
					: '';
			const u = used(g);
			return u.length
				? L(
						` David has used it in ${list(u.map(d => (d.id === 'freelance' || /^Self/.test(d.name) ? L('his freelance work', 'su trabajo como autónomo') : d.name)))}.`,
						` David lo ha usado en ${list(u.map(d => (d.id === 'freelance' || /^Self/.test(d.name) ? L('his freelance work', 'su trabajo como autónomo') : d.name)))}.`,
					)
				: '';
		},
		docs = gs => R => gs.forEach(g => R.link(L(`${g.n} docs`, `Documentación de ${g.n}`), 'https://' + g.u)),
		P = (g, o = {}) => {
			glossed = g;
			return {
				k: 'gloss',
				keep: 1,
				topic: undefined,
				src: 'none',
				tell: L(g.en, g.es) + his(g),
				act: docs([g]),
				chips: used(g).length ? used(g) : null,
				next: () =>
					[
						has.has(g.n)
							? L(`how long with ${g.n}?`, `¿cuánto tiempo con ${g.n}?`)
							: near[g.n]
								? L('what does he use instead?', '¿qué usa él en su lugar?')
								: (o => L(`what is ${o.n}?`, `¿qué es ${o.n}?`))(
										GLOSS.all.filter(x => x !== g && /^(?:Docker|PostgreSQL|Celery|WebSockets|Terraform|MCP|Redis|Git|Electron)$/.test(x.n))[
											GLOSS.all.indexOf(g) % 8
										],
									),
						VERSUS.some(v => v.slice(0, 2).includes(g.n))
							? (v => L(`${v[0]} or ${v[1]}?`, `¿${v[0]} o ${v[1]}?`))(VERSUS.find(v => v.slice(0, 2).includes(g.n)))
							: null,
					].filter(Boolean),
				...o,
			};
		};
	const gs = GLOSS.find(q);
	/* and that one? */
	if (state.lastK === 'gloss' && glossed && !gs.length && k < 9) {
		if (X(/ (?:docs?|documentation|documentacion|link|enlace|official|oficial|where can i learn|donde lo aprendo|donde aprendo) /))
			return {
				k: 'gloss',
				keep: 1,
				topic: undefined,
				src: 'none',
				tell: L('Straight from the people who make it:', 'De la gente que lo hace:'),
				act: docs([glossed]),
				next: () => [L(`how long with ${glossed.n}?`, `¿cuánto tiempo con ${glossed.n}?`)],
			};
		if (X(/ (?:para que|que hace|what for|used for|what does it do|what is it for|sirve) /))
			return {
				k: 'gloss',
				keep: 1,
				topic: undefined,
				src: 'none',
				tell: (t => (t.length > 1 ? t.slice(1).join(' ') : t[0]))(L(glossed.en, glossed.es).split(/(?<=[.:]) /)) + his(glossed),
				act: docs([glossed]),
				next: () => [L(`how long with ${glossed.n}?`, `¿cuánto tiempo con ${glossed.n}?`)],
			};
		if (X(/ (?:he|el|david|uses?|usa|used|usado|know|sabe) /) && !X(/ (?:like|gusta|prefer\w*|prefiere) /))
			return { again: L(`has he worked with ${glossed.n}?`, `¿ha trabajado con ${glossed.n}?`) };
		if (X(/ (?:instead|en su lugar|en vez) /))
			return near[glossed.n] ? { again: L(`has he worked with ${near[glossed.n]}?`, `¿ha trabajado con ${near[glossed.n]}?`) } : null;
	}
	if (
		!gs.length ||
		(he && (!X(/ (?:what is|que es|what are|que son) /) || X(/ (?:experience|experiencia|his|su|level|nivel) /))) ||
		(gs[0].n === 'Omarchy' && gs.length === 1)
	)
		return null;
	const v = gs.length === 2 && VERSUS.find(([a, b]) => gs.some(g => g.n === a) && gs.some(g => g.n === b));
	if (v && (X(/ (?:vs|versus|or|o|difference|differences|diferencias?|better|mejor|compare\w*|compara\w*|between|entre) /) || k < 4))
		return {
			k: 'gloss',
			keep: 1,
			topic: undefined,
			src: 'none',
			tell:
				L(v[2], v[3]) +
				(x =>
					x.length === 2
						? L(' David works with both.', ' David trabaja con los dos.')
						: x.length === 1
							? L(` Of the two, David has used ${x[0].n}.`, ` De los dos, David ha usado ${x[0].n}.`)
							: L(' Neither is in David’s work, so I’m quoting folklore.', ' Ninguno está en el trabajo de David, así que cito de oídas.'))(
					gs.filter(g => has.has(g.n)),
				),
			act: docs(gs),
			next: () => gs.map(g => L(`what is ${g.n}?`, `¿qué es ${g.n}?`)),
		};
	if (X(/ (?:mum|mom|mother|madre|abuela|grandma|grandmother|five|5|child|nino|simple|sencillo|plain|cristiano) /)) return null;
	const ask = X(
		/ (?:what is|what s|whats|what are|what was|wtf is|que es|que son|q es|que e|que significa|what does|que hace|explain|explica\w*|define|definicion|meaning|para que|what for|used for|good for|how does|como funciona|tell me about|hablame de|cuentame que|docs|documentation|documentacion|why use|por que usar|when (?:to|should i) use|cuando usar|learn|aprender|know what|sabes que|sabes lo que) /,
	);
	const lead = state.lastK === 'gloss' && k < 6 && /^ (?:and|y|what about|que tal|e) /.test(q);
	if (!ask && !lead) return null;
	if (c.named.some(d => !d.fact && d.type !== 'fact') && !X(/ (?:what is|que es|whats|what s) (?:an? |el |la |un |una )?(?:\w+)(?: \w+)? $/))
		return null;
	if (gs.length === 1) return P(gs[0]);
	if (gs.length < 4)
		return {
			k: 'gloss',
			keep: 1,
			topic: undefined,
			src: 'none',
			tell: gs.map(
				g =>
					g.n +
					': ' +
					(t =>
						t[0].toLowerCase() === t[0]
							? t
							: /^(?:[A-Z][a-z]+ (?:that|with|for)|JavaScript|React|PostgreSQL|Google|Amazon|Microsoft|SQL|CSS|Django|Redux|HTML|PHP)/.test(t)
								? t
								: t)(L(g.en, g.es).split(/(?<=[.:]) (?=[A-ZÁÉÍÓÚ])/)[0]),
			),
			act: docs(gs),
			next: () => [L(`what is ${gs[0].n}?`, `¿qué es ${gs[0].n}?`)],
		};
	return null;
};
