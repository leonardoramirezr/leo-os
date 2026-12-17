// The four sets of mysteries, and for each mystery a passage of the Gospel and a short reflection
// for whoever leads to read aloud before its Padre nuestro.
//
// The passages are the heart of each scene, a few verses long, in the plain Spanish of a Mexican
// parish: «ustedes», not «vosotros». Where verses are skipped, the reference says which were read.
// Neither the Assumption nor the Coronation is told in the Gospels: theirs are the Magnificat, and
// the angel's promise of a reign without end.

export type SetId = 'gozosos' | 'dolorosos' | 'gloriosos' | 'luminosos';

export interface Reading {
	/** «san Lucas»: read as «Evangelio según san Lucas». */
	gospel: string;
	/** Chapter and verses, as a Spanish missal writes them: «1, 26-28. 30-31. 38». */
	verses: string;
	text: string;
}

export interface MysteryText {
	title: string;
	reading: Reading;
	reflection: string;
}

interface MysterySet {
	id: SetId;
	/** As the picker shows it: «Gozosos». */
	name: string;
	/** The days it is prayed on, short. */
	days: string;
	/** The adjective after «misterio», singular. */
	singular: string;
	mysteries: [MysteryText, MysteryText, MysteryText, MysteryText, MysteryText];
}

export const SETS: MysterySet[] = [
	{
		id: 'gozosos',
		name: 'Gozosos',
		days: 'Lun · Sáb',
		singular: 'gozoso',
		mysteries: [
			{
				title: 'La Encarnación del Hijo de Dios',
				reading: {
					gospel: 'san Lucas',
					verses: '1, 26-28. 30-31. 38',
					text: 'Al sexto mes, el ángel Gabriel fue enviado por Dios a una ciudad de Galilea llamada Nazaret, a una virgen desposada con un hombre llamado José, de la casa de David. La virgen se llamaba María. El ángel entró a donde ella estaba y le dijo: «Alégrate, llena de gracia, el Señor está contigo». El ángel le dijo: «No temas, María, porque has hallado gracia ante Dios. Concebirás en tu seno y darás a luz un hijo, y le pondrás por nombre Jesús». María contestó: «Yo soy la esclava del Señor; hágase en mí según tu palabra».'
				},
				reflection:
					'Dios no impone su plan: se lo propone a María y espera su respuesta. Ella no lo entiende todo, pero confía y dice que sí. Pidamos un corazón disponible como el suyo, para recibir con fe lo que Dios nos pida cada día.'
			},
			{
				title: 'La Visitación de Nuestra Señora a su prima santa Isabel',
				reading: {
					gospel: 'san Lucas',
					verses: '1, 39-43. 45',
					text: 'En aquellos días, María se puso en camino y fue de prisa a la montaña, a un pueblo de Judá. Entró en la casa de Zacarías y saludó a Isabel. En cuanto Isabel oyó el saludo de María, el niño saltó en su seno, e Isabel quedó llena del Espíritu Santo. Y exclamando en voz alta, dijo: «¡Bendita tú entre las mujeres y bendito el fruto de tu vientre! ¿Quién soy yo para que la madre de mi Señor venga a verme? Dichosa tú, que has creído, porque se cumplirá lo que te fue anunciado de parte del Señor».'
				},
				reflection:
					'Apenas recibe la noticia, María no se queda en casa: sale de prisa a servir a su prima, que la necesita. Quien lleva a Jesús dentro lo comparte y lleva alegría. Pidamos la gracia de estar atentos a quien nos necesita, empezando por nuestra propia familia.'
			},
			{
				title: 'El Nacimiento del Hijo de Dios',
				reading: {
					gospel: 'san Lucas',
					verses: '2, 4-7. 10-11',
					text: 'José, que era de la casa y familia de David, subió desde Nazaret, en Galilea, a Belén, la ciudad de David, en Judea, para empadronarse junto con María, su esposa, que estaba encinta. Mientras estaban ahí, le llegó a María el tiempo de dar a luz, y dio a luz a su hijo primogénito; lo envolvió en pañales y lo recostó en un pesebre, porque no hubo lugar para ellos en la posada. El ángel dijo a los pastores: «No teman. Les traigo una buena noticia, que causará gran alegría a todo el pueblo: hoy les ha nacido, en la ciudad de David, un salvador, que es el Mesías, el Señor».'
				},
				reflection:
					'El Hijo de Dios nace pobre, en un pesebre, porque no hubo lugar para él. Los primeros en recibir la noticia son unos pastores sencillos. Hagamos lugar a Jesús en nuestra casa y en nuestro corazón, y reconozcámoslo en los que hoy tampoco encuentran lugar.'
			},
			{
				title: 'La Presentación del Niño Jesús en el Templo',
				reading: {
					gospel: 'san Lucas',
					verses: '2, 22. 25. 28-32',
					text: 'Cuando llegaron los días de la purificación, según la ley de Moisés, María y José llevaron al niño a Jerusalén para presentarlo al Señor. Vivía en Jerusalén un hombre llamado Simeón, justo y piadoso, que esperaba el consuelo de Israel, y el Espíritu Santo estaba con él. Simeón tomó al niño en brazos y bendijo a Dios diciendo: «Señor, ahora, según tu palabra, puedes dejar morir en paz a tu siervo, porque mis ojos han visto a tu Salvador, al que has preparado para bien de todos los pueblos: luz que alumbra a las naciones y gloria de tu pueblo, Israel».'
				},
				reflection:
					'María y José cumplen la ley con sencillez y ofrecen a Dios a su hijo. Simeón esperó toda su vida y por fin tuvo en sus brazos al Salvador. Ofrezcamos a Dios a nuestros hijos y a nuestras familias, y aprendamos de Simeón a esperar con paciencia y con fe.'
			},
			{
				title: 'El Niño Jesús perdido y hallado en el Templo',
				reading: {
					gospel: 'san Lucas',
					verses: '2, 41. 43. 46. 48-49. 51',
					text: 'Los padres de Jesús iban cada año a Jerusalén para la fiesta de la Pascua. Al terminar la fiesta, cuando regresaban, el niño Jesús se quedó en Jerusalén sin que sus padres lo supieran. Al cabo de tres días lo encontraron en el templo, sentado en medio de los maestros, escuchándolos y haciéndoles preguntas. Su madre le dijo: «Hijo, ¿por qué te has portado así con nosotros? Tu padre y yo te buscábamos llenos de angustia». Él les respondió: «¿Por qué me buscaban? ¿No sabían que debo ocuparme de las cosas de mi Padre?». Después bajó con ellos a Nazaret y siguió sujeto a su autoridad. Su madre conservaba todas estas cosas en su corazón.'
				},
				reflection:
					'Durante tres días María y José buscan a Jesús con angustia, y no descansan hasta encontrarlo. También nosotros a veces lo perdemos de vista entre el ruido y las prisas. Pidamos la gracia de buscarlo siempre y de encontrarlo en la oración, en su Palabra y en la Eucaristía.'
			}
		]
	},
	{
		id: 'dolorosos',
		name: 'Dolorosos',
		days: 'Mar · Vie',
		singular: 'doloroso',
		mysteries: [
			{
				title: 'La Oración de Jesús en el Huerto',
				reading: {
					gospel: 'san Mateo',
					verses: '26, 36-39',
					text: 'Jesús fue con sus discípulos a un lugar llamado Getsemaní y les dijo: «Siéntense aquí mientras yo voy a orar más allá». Llevó consigo a Pedro y a los dos hijos de Zebedeo, y comenzó a sentir tristeza y angustia. Entonces les dijo: «Mi alma está triste hasta la muerte. Quédense aquí y velen conmigo». Avanzó un poco más, se postró rostro en tierra y oraba diciendo: «Padre mío, si es posible, que pase de mí este cáliz; pero que no se haga como yo quiero, sino como quieres tú».'
				},
				reflection:
					'Jesús siente tristeza y miedo ante lo que viene, y lleva su angustia a la oración. No pide que se haga su voluntad, sino la del Padre. En nuestros momentos difíciles, aprendamos a orar como él: con confianza aunque cueste, y sin dejar solo a quien sufre.'
			},
			{
				title: 'La Flagelación del Señor',
				reading: {
					gospel: 'san Marcos',
					verses: '15, 12-15',
					text: 'Pilato les preguntó de nuevo: «¿Y qué hago con el que ustedes llaman rey de los judíos?». Ellos gritaron: «¡Crucifícalo!». Pilato les dijo: «Pues ¿qué mal ha hecho?». Pero ellos gritaron todavía más fuerte: «¡Crucifícalo!». Pilato, queriendo dar gusto a la multitud, les soltó a Barrabás; y a Jesús, después de mandarlo azotar, lo entregó para que lo crucificaran.'
				},
				reflection:
					'Jesús, inocente, es azotado en silencio, y Pilato lo entrega por quedar bien con la gente. Cada golpe lo recibe por amor a nosotros. Pidamos perdón por las veces que hemos callado ante la injusticia, y ofrezcamos este misterio por quienes hoy sufren violencia.'
			},
			{
				title: 'La Coronación de espinas',
				reading: {
					gospel: 'san Mateo',
					verses: '27, 27-30',
					text: 'Los soldados del gobernador llevaron a Jesús al pretorio y reunieron a toda la tropa alrededor de él. Lo desnudaron, le echaron encima un manto de color escarlata, trenzaron una corona de espinas, se la pusieron en la cabeza y le pusieron una caña en la mano derecha. Luego, arrodillándose ante él, se burlaban diciendo: «¡Viva el rey de los judíos!». Y le escupían, le quitaban la caña y le golpeaban con ella la cabeza.'
				},
				reflection:
					'Los soldados se burlan de Jesús y lo coronan de espinas, sin saber que de verdad es Rey. Él lo soporta con humildad y no responde con odio. Pidamos un corazón humilde, que no busque los primeros lugares, y fuerza para soportar con paciencia las humillaciones.'
			},
			{
				title: 'Jesús con la Cruz a cuestas',
				reading: {
					gospel: 'san Lucas',
					verses: '23, 26-28',
					text: 'Cuando llevaban a Jesús a crucificar, echaron mano de un tal Simón de Cirene, que volvía del campo, y le cargaron la cruz para que la llevara detrás de Jesús. Lo seguía una gran multitud del pueblo y muchas mujeres que se golpeaban el pecho y lloraban por él. Jesús se volvió hacia ellas y les dijo: «Hijas de Jerusalén, no lloren por mí; lloren más bien por ustedes y por sus hijos».'
				},
				reflection:
					'Jesús carga la cruz agotado, y Simón de Cirene le ayuda a llevarla. Cada uno tiene su propia cruz, y nadie tiene que cargarla solo. Pidamos fuerza para llevar la nuestra con amor, y generosidad para ser cireneos de los que están cansados.'
			},
			{
				title: 'La Crucifixión y Muerte de Nuestro Señor',
				reading: {
					gospel: 'san Juan',
					verses: '19, 25-27. 30',
					text: 'Junto a la cruz de Jesús estaban su madre, la hermana de su madre, María, la mujer de Cleofás, y María Magdalena. Al ver a su madre y junto a ella al discípulo que tanto quería, Jesús dijo a su madre: «Mujer, ahí está tu hijo». Luego dijo al discípulo: «Ahí está tu madre». Y desde aquella hora el discípulo se la llevó a vivir con él. Jesús probó el vinagre y dijo: «Todo está cumplido», e inclinando la cabeza, entregó el espíritu.'
				},
				reflection:
					'Desde la cruz, Jesús nos lo da todo: su vida, su perdón y hasta a su propia madre. María permanece de pie junto a su Hijo hasta el final. Recibámosla en nuestra casa, como el discípulo amado, y pidámosle que nos acompañe en la hora de nuestra muerte.'
			}
		]
	},
	{
		id: 'gloriosos',
		name: 'Gloriosos',
		days: 'Mié · Dom',
		singular: 'glorioso',
		mysteries: [
			{
				title: 'La Resurrección del Hijo de Dios',
				reading: {
					gospel: 'san Mateo',
					verses: '28, 1. 5-7',
					text: 'Pasado el sábado, al amanecer del primer día de la semana, María Magdalena y la otra María fueron a ver el sepulcro. El ángel dijo a las mujeres: «No teman. Ya sé que buscan a Jesús, el crucificado. No está aquí; ha resucitado, como lo había dicho. Vengan a ver el lugar donde lo habían puesto. Y ahora vayan de prisa a decir a sus discípulos: “Ha resucitado de entre los muertos e irá delante de ustedes a Galilea; allí lo verán”».'
				},
				reflection:
					'La muerte no tuvo la última palabra: Jesús está vivo. Las mujeres que fueron al sepulcro con tristeza regresan corriendo a anunciar la noticia. Que este misterio nos llene de esperanza ante el dolor y la muerte de nuestros seres queridos, y nos haga testigos alegres de Jesús resucitado.'
			},
			{
				title: 'La Ascensión del Señor al Cielo',
				reading: {
					gospel: 'san Lucas',
					verses: '24, 50-53',
					text: 'Jesús sacó a sus discípulos hasta cerca de Betania y, levantando las manos, los bendijo. Mientras los bendecía, se separó de ellos y fue llevado al cielo. Ellos, después de adorarlo, regresaron a Jerusalén llenos de gozo, y permanecían continuamente en el templo, alabando a Dios.'
				},
				reflection:
					'Jesús se despide bendiciendo a sus discípulos, y ellos no se quedan tristes, sino llenos de alegría. Él va a prepararnos un lugar y sigue con nosotros todos los días. Vivamos con los pies en la tierra y el corazón en el cielo, haciendo el bien mientras llegamos a la casa del Padre.'
			},
			{
				title: 'La Venida del Espíritu Santo sobre los Apóstoles',
				reading: {
					gospel: 'san Juan',
					verses: '20, 19. 21-22',
					text: 'Al anochecer del día de la resurrección, estaban los discípulos en una casa con las puertas cerradas por miedo a los judíos. Se presentó Jesús en medio de ellos y les dijo: «La paz esté con ustedes». De nuevo les dijo Jesús: «La paz esté con ustedes. Como el Padre me ha enviado, así también los envío yo». Después de decir esto, sopló sobre ellos y les dijo: «Reciban el Espíritu Santo».'
				},
				reflection:
					'Los discípulos estaban encerrados por miedo, y el Espíritu Santo los convierte en testigos valientes. María estaba con ellos, orando con la Iglesia naciente. Pidamos que el Espíritu Santo venga sobre nosotros, sobre nuestra familia y nuestra comunidad, y nos dé paz y valor para anunciar a Jesús.'
			},
			{
				title: 'La Asunción de Nuestra Señora a los Cielos',
				reading: {
					gospel: 'san Lucas',
					verses: '1, 46-49',
					text: 'Entonces dijo María: «Mi alma glorifica al Señor y mi espíritu se llena de júbilo en Dios, mi salvador, porque puso sus ojos en la humildad de su esclava. Desde ahora me llamarán dichosa todas las generaciones, porque ha hecho en mí grandes cosas el que todo lo puede. Santo es su nombre».'
				},
				reflection:
					'Al terminar su vida en la tierra, María fue llevada en cuerpo y alma al cielo: Dios engrandece a la humilde esclava que se fió de él. Ella nos muestra a dónde vamos, porque también nosotros estamos llamados a la gloria. Pidámosle que nos ayude a vivir de manera que un día lleguemos a donde ella está.'
			},
			{
				title: 'La Coronación de la Santísima Virgen como Reina de Cielos y Tierra',
				reading: {
					gospel: 'san Lucas',
					verses: '1, 30-33',
					text: 'El ángel le dijo: «No temas, María, porque has hallado gracia ante Dios. Concebirás en tu seno y darás a luz un hijo, y le pondrás por nombre Jesús. Él será grande y será llamado Hijo del Altísimo; el Señor Dios le dará el trono de David, su padre, y reinará sobre la casa de Jacob para siempre, y su reino no tendrá fin».'
				},
				reflection:
					'El reino de Jesús no tendrá fin, y su Madre, que fue la humilde esclava del Señor, es coronada como Reina del cielo y de la tierra. Su manera de reinar es servir e interceder por sus hijos. Pongámonos bajo su amparo y confiémosle nuestras necesidades, como Madre y Reina nuestra.'
			}
		]
	},
	{
		id: 'luminosos',
		name: 'Luminosos',
		days: 'Jue',
		singular: 'luminoso',
		mysteries: [
			{
				title: 'El Bautismo de Jesús en el Jordán',
				reading: {
					gospel: 'san Mateo',
					verses: '3, 13. 16-17',
					text: 'Jesús llegó de Galilea al río Jordán para que Juan lo bautizara. Al salir Jesús del agua, una vez bautizado, se le abrieron los cielos y vio al Espíritu de Dios, que descendía sobre él en forma de paloma. Y se oyó una voz del cielo que decía: «Este es mi Hijo amado, en quien tengo mis complacencias».'
				},
				reflection:
					'Jesús, que no tenía pecado, se pone en la fila de los pecadores para ser bautizado, y el Padre lo presenta como su Hijo amado. Por el bautismo, también nosotros somos hijos amados de Dios. Demos gracias por nuestro bautismo y pidamos vivir como hijos suyos.'
			},
			{
				title: 'La Autorrevelación de Jesús en las bodas de Caná',
				reading: {
					gospel: 'san Juan',
					verses: '2, 1-5. 11',
					text: 'Hubo una boda en Caná de Galilea, y la madre de Jesús estaba ahí. Jesús y sus discípulos también habían sido invitados. Como llegó a faltar el vino, la madre de Jesús le dijo: «Ya no tienen vino». Jesús le contestó: «Mujer, ¿qué podemos hacer tú y yo? Todavía no llega mi hora». Pero ella dijo a los que servían: «Hagan lo que él les diga». Así, en Caná de Galilea, comenzó Jesús sus signos, manifestó su gloria y sus discípulos creyeron en él.'
				},
				reflection:
					'María se da cuenta antes que nadie de lo que les falta a los novios, y se lo presenta a su Hijo. Su consejo sigue siendo el mismo: «Hagan lo que él les diga». Llevemos a María lo que hoy falta en nuestras familias, y escuchemos a Jesús para hacer lo que él nos pida.'
			},
			{
				title: 'El Anuncio del Reino de Dios invitando a la conversión',
				reading: {
					gospel: 'san Marcos',
					verses: '1, 14-18',
					text: 'Después de que arrestaron a Juan el Bautista, Jesús se fue a Galilea para predicar el Evangelio de Dios, y decía: «Se ha cumplido el tiempo y el Reino de Dios ya está cerca. Conviértanse y crean en el Evangelio». Caminaba Jesús por la orilla del lago de Galilea cuando vio a Simón y a su hermano Andrés, que echaban las redes en el lago, pues eran pescadores. Jesús les dijo: «Síganme y haré de ustedes pescadores de hombres». Inmediatamente dejaron las redes y lo siguieron.'
				},
				reflection:
					'Jesús anuncia que el Reino de Dios ya está cerca y nos invita a cambiar de vida. Simón y Andrés lo dejan todo para seguirlo. Pidamos un corazón dispuesto a convertirse cada día, a pedir perdón y a seguir a Jesús sin miedo.'
			},
			{
				title: 'La Transfiguración del Señor',
				reading: {
					gospel: 'san Mateo',
					verses: '17, 1-2. 5',
					text: 'Jesús tomó consigo a Pedro, a Santiago y a Juan, el hermano de Santiago, y los llevó aparte a un monte alto. Ahí se transfiguró en su presencia: su rostro se puso resplandeciente como el sol y sus vestiduras se volvieron blancas como la luz. Todavía estaba hablando Pedro cuando una nube luminosa los cubrió, y de la nube salió una voz que decía: «Este es mi Hijo muy amado, en quien tengo puestas mis complacencias; escúchenlo».'
				},
				reflection:
					'En el monte, Jesús deja ver su gloria para fortalecer a sus amigos antes de la cruz. El Padre nos pide una sola cosa: «Escúchenlo». Pidamos la gracia de escuchar a Jesús en su Palabra y de no perder la esperanza en los momentos oscuros.'
			},
			{
				title: 'La Institución de la Eucaristía',
				reading: {
					gospel: 'san Lucas',
					verses: '22, 14. 19-20',
					text: 'Cuando llegó la hora, Jesús se sentó a la mesa con sus apóstoles. Tomó pan, dio gracias, lo partió y se lo dio, diciendo: «Esto es mi cuerpo, que se entrega por ustedes. Hagan esto en memoria mía». Después de cenar, hizo lo mismo con el cáliz, diciendo: «Este cáliz es la nueva alianza, sellada con mi sangre, que se derrama por ustedes».'
				},
				reflection:
					'En la última cena, Jesús se queda con nosotros para siempre en el pan y el vino consagrados: la Eucaristía es el mayor regalo de su amor. Pidamos valorar la Misa, recibirlo con el alma limpia y visitarlo en el Santísimo Sacramento.'
			}
		]
	}
];

/** The mysteries of each day of the week, Sunday first as `Date.getDay()` counts. */
const BY_DAY: SetId[] = ['gloriosos', 'gozosos', 'dolorosos', 'gloriosos', 'luminosos', 'dolorosos', 'gozosos'];

export function setOfDay(date = new Date()): SetId {
	return BY_DAY[date.getDay()];
}

export function isSetId(value: unknown): value is SetId {
	return SETS.some((set) => set.id === value);
}
