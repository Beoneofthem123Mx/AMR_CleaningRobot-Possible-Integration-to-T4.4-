# Escaparate de Steam: Human Tsunami

Todo lo que hay que subir y pegar en Steamworks para publicar la página de **Próximamente**
(Coming Soon) y empezar a juntar listas de deseados. Los pasos de Steamworks cambian con el tiempo;
confirma cada uno en <https://partner.steamgames.com/doc/store>.

> Lo único que no se puede hacer desde este repositorio es entrar a tu cuenta de Steamworks:
> crear la app, subir los archivos y pulsar "Publicar" lo haces tú. Aquí está todo el material listo.

## 1. Lista de pasos

1. Crea la app en Steamworks y paga la tarifa de Steam Direct (ver `STEAM.es.md`, sección 2).
2. En **Store Page Admin → Basic Info**: nombre `Human Tsunami`, desarrollador, editor, géneros y
   etiquetas (sección 5), idiomas (sección 6), fecha de lanzamiento "Coming soon" o una fecha
   aproximada.
3. En **Description**: pega la descripción corta y la larga (secciones 3 y 4).
4. En **Graphical Assets**: sube las cápsulas, el logo y el héroe de biblioteca (sección 2).
5. En **Trailers**: sube `steam/trailer/human_tsunami_trailer.mp4`.
6. En **Screenshots**: sube al menos 5 de `steam/screenshots/` (el orden recomendado está abajo).
7. Llena la **encuesta de contenido** (sección 7) y los **requisitos del sistema** (sección 8).
8. Pulsa **Mark as ready for review**. Valve revisa la página (suelen ser unos días hábiles).
9. Cuando la aprueben, pulsa **Publish** con visibilidad "Coming Soon". Desde ese momento la gente
   puede añadir el juego a su lista de deseados.
10. Steam exige que la página lleve un tiempo publicada como "Coming Soon" antes de poder vender
    (revisa el plazo vigente en la documentación). Usa ese tiempo para compartir el tráiler.

## 2. Qué archivo va en cada casilla

| Casilla en Steamworks | Tamaño | Archivo |
|---|---|---|
| Header Capsule | 920×430 | `steam/art/out/header_capsule.png` |
| Small Capsule | 462×174 | `steam/art/out/small_capsule.png` |
| Main Capsule | 1232×706 | `steam/art/out/main_capsule.png` |
| Vertical Capsule | 748×896 | `steam/art/out/vertical_capsule.png` |
| Page Background (opcional) | 1438×810 | `steam/art/out/page_background.png` |
| Library Capsule | 600×900 | `steam/art/out/library_capsule.png` |
| Library Hero | 3840×1240 | `steam/art/out/library_hero.png` |
| Library Logo (fondo transparente) | 1280×720 | `steam/art/out/library_logo.png` |
| Community / Client Icon | 512 y 256 px | `steam/art/out/icon_512.png`, `icon_256.png` |
| Tráiler | 1920×1080 | `steam/trailer/human_tsunami_trailer.mp4` |
| Capturas | 1920×1080 | `steam/screenshots/*.png` |

Steamworks rechaza una imagen si el tamaño no coincide exactamente con el que pide ese día. Si
cambió alguno, ajusta el tamaño en `steam/art/render.cjs` y vuelve a ejecutar
`node steam/art/render.cjs`.

**Orden recomendado de capturas** (las primeras cuatro son las que más se ven):

1. `18_street_city.png` (la ciudad de noche a ras de suelo, dentro de la multitud)
2. `38_post_mortem.png` (el análisis "What went wrong?": mapa de calor, causas, línea de tiempo y flujo por puerta; vende la profundidad de estrategia)
3. `02_circus.png` (multitud de colores y elefantes)
4. `34_protest_march.png` (la marcha al atardecer con el camión de sonido y los rascacielos)
5. `25_plan_danger.png` (la fase de plan con las zonas de riesgo marcadas)
6. `39_world_tour.png` (la Gira Mundial: cinco shows seguidos con ventajas)
7. `36_secret_lab_lockdown.png`, `35_bus_terminal.png`, `37_factory.png`, `20_cruise_street.png`, `19_plaza_street.png`, `21_city_rooftops.png`, `03_arena.png` y las demás

## 3. Descripción corta (máximo 300 caracteres)

**English (principal):**

> A crowd-safety strategy game with real crowd physics. Plan barriers, gates and gadgets, make
> live calls during the show, read the post-mortem heat map and fix your plan. 30 venues, a level
> editor and thousands of very floppy people. Cheaper than a coffee.

**Español:**

> Un juego de estrategia de seguridad con física de multitudes real. Planea barreras, puertas y
> gadgets, toma decisiones en vivo durante el show, lee el mapa de calor del desastre y corrige tu
> plan. 30 escenarios, editor de niveles y miles de personitas muy blanditas. Más barato que un café.

## 4. Descripción larga ("About This Game")

**English (principal):**

```
YOU ARE IN CHARGE OF SAFETY. WE ARE SO SORRY.

Human Tsunami is a crowd-management strategy game with real crowd physics, wrapped in a very silly
coat. Every attendee is simulated: pressure builds where the flow meets a wall, a gate or another
crowd, and when it builds for too long, people go down. Your job is to design the event so that
doesn't happen, and to save it live when it starts to.

[h2]A real puzzle under the jokes[/h2]
[list]
[*]Plan on a budget: five kinds of barrier that behave differently under load, gates you can make
narrow or wide, stewards that slow a bottleneck, guards, water, first aid and a shop full of
gadgets (megaphone towers, chill-pill turrets, bouncy castles, hot-dog cannons, exit trampolines).
[*]An empty or half-hearted plan never earns stars: an unmanaged crowd shoves harder. The Crowd
Control meter tells you when your plan is still too thin.
[*]Entrances move and the view turns around between visits, so a memorised solution stops working.
[*]Every venue has its own rule to plan around: a reactor that heats up when people crowd it, a
minefield, conveyor belts, a procession that walks through the crowd, trains and buses that only
take whoever reaches their doors, a laser grid that switches on and off.
[/list]

[h2]Make the call while it happens[/h2]
[list]
[*]Open emergency gates, drop a barrier into a forming crush, send a steward to a new spot,
throw free pizza to pull the crowd away from a hotspot, or use the megaphone at the right moment.
[*]Or don't, and drop a meteor. It counts against you, but it is a very nice meteor.
[/list]

[h2]Learn why it failed[/h2]
After every bad show, "What went wrong?" paints the venue with a pressure heat map, the spots where
people were stuck and where they fell, and names the three worst hotspots with a cause (a jammed
gate, a crush at the front, a squeeze point made by your own barrier, a corner trap) and what to
try next. A timeline shows whether people went down during the show or on the way out, and an
exit-flow chart shows which gate took everybody. Scrub the replay to watch the crush form. The map stays on the floor while you re-plan.

[h2]Endless venues[/h2]
[list]
[*]30 venues, three difficulty levels (Classic, Hard, Nightmare), a daily challenge with a new venue and twist every day, Total Chaos mode and Sandbox.
[*]World Tour: five random shows in a row, a perk after each one, one pancake allowance and no retries.
[*]Photo mode (hide the HUD, freeze the chaos, frame the shot), a colour-blind pressure palette and automatic quality that keeps big crowds smooth on modest PCs.
[*]A level editor: build your own venue, test it and share it on the Steam Workshop (or as a code).
[/list]

[h2]Floppy little people[/h2]
Every attendee is a wobbly toy with dot eyes. They lean, bounce and squash, panic with an O mouth
when squeezed, and go down like rag dolls with X eyes and dizzy stars. Then a tiny ghost floats up.

[h2]Then watch it go wrong[/h2]
[list]
[*]30 venues: a plaza concert, a circus, a stadium, Black Friday at the mall, a cruise ship, the
wedding of the year, a racetrack, the grand opening of a golden toilet, a city festival, a
political rally for a duck, a giant taco, a UFO landing, an airport, lucha libre, a billionaire's
rocket launch, free zoo day, a downhill cheese chase, a zombie walk, a free ice cream beach and a
bootleg theme park, a nuclear plant open day whose reactor heats up when people crowd it, and a battle
reenactment on a field that was definitely, absolutely cleared of mines. Plus a rubber-duck factory
with conveyor belts, a town procession, a protest march for longer naps, a rush-hour metro platform
where trains fill up and leave, a bus terminal, a market full of yelling vendors, a secret lab open house and a kitchen at 3 AM where the whole crowd is cockroaches racing a cleaning robot to a dropped birthday cake.
[*]More than 180 events: lions, penguin parades, robot dogs, mariachis, a booster landing next to
the crowd, a gorilla that steals a phone, mothers-in-law.
[*]34 random twists drawn before every show (giant day, raining cows, a freak snowstorm, an earthquake, killer bees...): free wifi in one corner, a downpour, moon gravity,
Children's Day, the party uncle.
[*]Chaos powers: meteors, a giant bowling ball, an anvil, a cow from the sky, banana peels.
[*]Every show escalates into a final stretch, and secret achievements nobody will tell you how to get.
[/list]

[h2]Read about it in the morning[/h2]
Every show ends with the front page of The Daily Gossip: a headline, a photo taken during the
show and a quote from someone who saw everything and learned nothing.

[h2]More ways to play[/h2]
[list]
[*]Stars unlock venues. Four optional medals per venue, including one for causing a catastrophe.
[*]Total Chaos mode: any event from any venue, anywhere, with two twists at once.
[*]Sandbox mode: no budget, bigger crowds and a button for every disaster.
[*]Free camera, slow-motion replays, ghosts with halos.
[/list]

Nobody real was trampled in the making of this game.
```

**Español:**

```
ESTÁS A CARGO DE LA SEGURIDAD. LO SENTIMOS MUCHO.

Human Tsunami es un juguete de gestión de multitudes visto desde arriba, con física de multitudes
real y un contador que dice PISOTEADOS. Tú planeas el recinto. Luego entran miles de personitas,
suena la música y todo lo que puede cruzar una multitud, la cruza.

[h2]Planéalo[/h2]
[list]
[*]Dibuja cinco tipos de valla: barreras de acero, concreto, cuerda de terciopelo, conos y muros
de espuma. Cada una se comporta distinto cuando se le recarga una multitud, un coche o un elefante.
[*]Abre y cierra puertas, coloca guardias, estaciones de agua, tiendas de primeros auxilios y una
pantalla gigante.
[*]Mira la vista previa del flujo y el mapa de presión. En rojo está la noticia de mañana.
[/list]

[h2]Y luego mira cómo sale mal[/h2]
[list]
[*]30 escenarios: un concierto en la plaza, un circo, un estadio, el Viernes Negro, un crucero, la
boda del año, un hipódromo, la inauguración de un baño de oro, un festival en la ciudad, el mitin
de un pato, un taco gigante, el aterrizaje de un ovni, un aeropuerto, lucha libre, el cohete de un
millonario, el día gratis del zoológico, una carrera de quesos cuesta abajo, una marcha zombi, una
playa con helado gratis, un parque de diversiones pirata, una planta nuclear de puertas abiertas,
una recreación de batalla, una fábrica de patitos de hule, una procesión, una marcha de protesta,
el metro en hora pico, una terminal de autobuses, un mercado, un laboratorio secreto y una cocina
a las 3 AM donde toda la multitud son cucarachas que corren hacia un pastel caído, esquivando al
robot limpiador.
[*]Más de 180 eventos: leones, desfiles de pingüinos, perros robot, mariachis, un propulsor que
aterriza junto al público, un gorila que roba un celular, suegras, una chancla gigante.
[*]34 sorpresas al azar antes de cada show: wifi gratis en una esquina, aguacero, gravedad lunar,
Día del Niño, el tío de la fiesta, una nevada imposible, un terremoto, abejas asesinas.
[*]Tres niveles de dificultad (Clásico, Difícil, Pesadilla) y una recta final en cada show donde
todo se acelera.
[*]Un megáfono con exactamente tres usos.
[/list]

[h2]Léelo en el periódico de mañana[/h2]
Cada show termina con la portada de The Daily Gossip: un titular, una foto tomada durante el show
y la declaración de alguien que lo vio todo y no aprendió nada.

[h2]Más formas de jugar[/h2]
[list]
[*]Las estrellas abren escenarios. Cuatro medallas opcionales por escenario, incluida una por
provocar una catástrofe.
[*]Modo Caos Total: cualquier evento de cualquier escenario, en cualquier lugar, con dos sorpresas.
[*]Modo Sandbox: sin presupuesto, multitudes más grandes y un botón para cada desastre.
[*]Cámara libre, repeticiones en cámara lenta, fantasmas con aureola.
[/list]

Ninguna persona real fue pisoteada durante la creación de este juego.
```

El juego está en inglés. Si subes la descripción en español, marca el español solo en "idioma de
la página de la tienda", no en "interfaz".

## 5. Géneros y etiquetas sugeridos

- **Géneros:** Strategy, Simulation, Indie, Casual.
- **Etiquetas (elige hasta 20, las primeras pesan más):** Strategy, Simulation, Management, Physics,
  Puzzle, Level Editor, Funny, Comedy, Crowd Management, Sandbox, Replay Value, Top-Down, Dark Humor,
  Satire, Singleplayer, Indie, Building, Colorful, 3D, Memes.
- Pon **Strategy** y **Puzzle** delante de Funny/Comedy: así Steam lo muestra a quien busca juegos de
  planificación (Mini Metro, Poly Bridge, Two Point) y no solo a quien busca memes.

## 6. Idiomas

- Interfaz: English.
- Audio y subtítulos: no aplica (el juego no tiene voces).

## 7. Encuesta de contenido (respóndela tú, con honestidad)

Datos que te sirven para contestar:

- Hay muertes por aplastamiento de personas representadas como muñecos de colores, sin sangre ni
  heridas visibles. Los caídos quedan tirados en el suelo y sube un fantasmita con aureola.
- No hay contenido sexual, drogas, lenguaje fuerte ni apuestas con dinero real.
- Hay sátira de política ficticia (un candidato que es un pato), de un millonario ficticio y de
  marcas inventadas. No aparecen personas ni marcas reales.
- Las tragedias por aglomeraciones existen en la vida real. Es probable que parte del público lo
  considere de mal gusto; el tono del juego es de humor absurdo y conviene que la descripción lo
  deje claro, como ya lo hace.

## 8. Requisitos del sistema sugeridos

No se han medido en una tarjeta de video real; son una estimación que conviene comprobar en tu PC
antes de publicarlos.

| | Mínimo | Recomendado |
|---|---|---|
| SO | Windows 10 de 64 bits / Ubuntu 20.04 | Windows 10 u 11 de 64 bits |
| Procesador | Dos núcleos a 2.5 GHz | Cuatro núcleos a 3 GHz |
| Memoria | 4 GB | 8 GB |
| Gráficos | Integrados con WebGL 2 (Intel UHD 620 o similar) | Tarjeta dedicada (GTX 1050 o similar) |
| Almacenamiento | 400 MB | 400 MB |

Si el juego va lento, se pueden apagar los efectos con la tecla **G** o en Options.

## 9. Consejos para juntar listas de deseados

- Sube el tráiler también a TikTok, YouTube Shorts y Reels con el enlace a la página de Steam. El
  juego nació de un TikTok y ahí está su público.
- Los primeros 5 segundos del tráiler ya muestran el contador subiendo; no los cambies.
- Publica GIFs cortos de un solo desastre (el queso, el gorila, el propulsor) en Reddit
  (r/indiegames, r/IndieDev) y en X.
- Apúntate al próximo **Steam Next Fest** con una demo (por ejemplo, 3 escenarios): es la mayor
  fuente de listas de deseados para juegos pequeños.
- Antes de vender, lee la sección 8 de `STEAM.es.md` sobre el origen de la idea.
