// What is prayed, and in which order: the prayers a rosary opens with in Mexico, five mysteries, each
// a Padre nuestro, ten Avemarías and a Gloria, and then the prayers it ends with. Each prayer is split the way a group
// prays it, the first half said by the one leading (Monitor) and the rest answered by everybody else
// (Pueblo); a few are said by everyone together.
import { SETS, type Reading, type SetId } from './mysteries';

/** A run of a litany's invocations that the people answer the same way. */
export interface LitanyGroup {
	response: string;
	lines: string[];
}

export interface Prayer {
	/** Its place in the rosary, the same whichever mysteries are prayed: what is ticked is a place. */
	id: string;
	title: string;
	/** What a screen reader calls it, where the title alone would be one of ten alike: «Avemaría 3». */
	name: string;
	/** A line under the title: what it is prayed for, or which of the three Avemarías. */
	note?: string;
	/** Missing from the second Avemaría of a mystery on: by then the leader knows it by heart. */
	leader?: string;
	/** Whether everyone says `leader` along with the leader, with nothing for the people to answer. */
	together?: boolean;
	people?: string;
	/** A litany, invocation by invocation, instead of `leader` and `people`. */
	litany?: LitanyGroup[];
}

export interface Section {
	/** «Primer misterio gozoso». */
	heading: string;
	/** «La Encarnación del Hijo de Dios». */
	title: string;
	/** Read aloud before the prayers: only the mysteries have them. */
	reading?: Reading;
	reflection?: string;
	prayers: Prayer[];
}

const ORDINALS = ['Primer', 'Segundo', 'Tercer', 'Cuarto', 'Quinto'];

const OUR_FATHER = {
	title: 'Padre nuestro',
	leader:
		'Padre nuestro, que estás en el cielo, santificado sea tu Nombre; venga a nosotros tu reino; hágase tu voluntad en la tierra como en el cielo.',
	people:
		'Danos hoy nuestro pan de cada día; perdona nuestras ofensas como también nosotros perdonamos a los que nos ofenden; no nos dejes caer en la tentación y líbranos del mal. Amén.'
};

const HAIL_MARY_REST =
	'llena eres de gracia; el Señor es contigo, bendita Tú eres entre todas las mujeres y bendito es el fruto de tu vientre, Jesús.';

const HAIL_MARY = {
	title: 'Avemaría',
	leader: `Dios te salve, María, ${HAIL_MARY_REST}`,
	people:
		'Santa María, Madre de Dios, ruega por nosotros, pecadores, ahora y en la hora de nuestra muerte. Amén.'
};

const GLORY_BE = {
	title: 'Gloria',
	leader: 'Gloria al Padre, y al Hijo, y al Espíritu Santo.',
	people: 'Como era en el principio, ahora y siempre, por los siglos de los siglos. Amén.'
};

/** The five mysteries of a set, in the order they are prayed. */
export function mysteriesOf(id: SetId): Section[] {
	const set = SETS.find((entry) => entry.id === id) ?? SETS[0];

	return set.mysteries.map(({ title, reading, reflection }, index) => {
		const n = index + 1;
		return {
			heading: `${ORDINALS[index]} misterio ${set.singular}`,
			title,
			reading,
			reflection,
			prayers: [
				{ id: `${n}-padre`, name: OUR_FATHER.title, ...OUR_FATHER },
				...Array.from({ length: 10 }, (_, k): Prayer => {
					const place = { id: `${n}-ave-${k + 1}`, name: `${HAIL_MARY.title} ${k + 1}` };
					return k === 0 ? { ...place, ...HAIL_MARY } : { ...place, title: HAIL_MARY.title };
				}),
				{ id: `${n}-gloria`, name: GLORY_BE.title, ...GLORY_BE }
			]
		};
	});
}

/** The Litany of Loreto, with the invocations added since 1980 in the places Rome gave them. */
const LITANY: LitanyGroup[] = [
	{ response: 'Señor, ten piedad.', lines: ['Señor, ten piedad.'] },
	{ response: 'Cristo, ten piedad.', lines: ['Cristo, ten piedad.'] },
	{ response: 'Señor, ten piedad.', lines: ['Señor, ten piedad.'] },
	{ response: 'Cristo, óyenos.', lines: ['Cristo, óyenos.'] },
	{ response: 'Cristo, escúchanos.', lines: ['Cristo, escúchanos.'] },
	{
		response: 'ten piedad de nosotros.',
		lines: [
			'Dios, Padre celestial,',
			'Dios Hijo, Redentor del mundo,',
			'Dios Espíritu Santo,',
			'Santísima Trinidad, un solo Dios,'
		]
	},
	{
		response: 'ruega por nosotros.',
		lines: [
			'Santa María,',
			'Santa Madre de Dios,',
			'Santa Virgen de las vírgenes,',
			'Madre de Cristo,',
			'Madre de la Iglesia,',
			'Madre de misericordia,',
			'Madre de la divina gracia,',
			'Madre de la esperanza,',
			'Madre purísima,',
			'Madre castísima,',
			'Madre siempre virgen,',
			'Madre inmaculada,',
			'Madre amable,',
			'Madre admirable,',
			'Madre del buen consejo,',
			'Madre del Creador,',
			'Madre del Salvador,',
			'Virgen prudentísima,',
			'Virgen digna de veneración,',
			'Virgen digna de alabanza,',
			'Virgen poderosa,',
			'Virgen clemente,',
			'Virgen fiel,',
			'Espejo de justicia,',
			'Trono de la sabiduría,',
			'Causa de nuestra alegría,',
			'Vaso espiritual,',
			'Vaso digno de honor,',
			'Vaso de insigne devoción,',
			'Rosa mística,',
			'Torre de David,',
			'Torre de marfil,',
			'Casa de oro,',
			'Arca de la alianza,',
			'Puerta del cielo,',
			'Estrella de la mañana,',
			'Salud de los enfermos,',
			'Refugio de los pecadores,',
			'Consuelo de los migrantes,',
			'Consuelo de los afligidos,',
			'Auxilio de los cristianos,',
			'Reina de los ángeles,',
			'Reina de los patriarcas,',
			'Reina de los profetas,',
			'Reina de los apóstoles,',
			'Reina de los mártires,',
			'Reina de los confesores,',
			'Reina de las vírgenes,',
			'Reina de todos los santos,',
			'Reina concebida sin pecado original,',
			'Reina asunta a los cielos,',
			'Reina del santísimo Rosario,',
			'Reina de la familia,',
			'Reina de la paz,'
		]
	},
	{ response: 'perdónanos, Señor.', lines: ['Cordero de Dios, que quitas el pecado del mundo,'] },
	{ response: 'escúchanos, Señor.', lines: ['Cordero de Dios, que quitas el pecado del mundo,'] },
	{ response: 'ten piedad de nosotros.', lines: ['Cordero de Dios, que quitas el pecado del mundo,'] }
];

/** The three Avemarías to the Virgin as Daughter, Mother and Spouse, as they are said in Mexico. */
const THREE_HAIL_MARYS: [string, string][] = [
	['Hija de Dios Padre', 'Virgen purísima antes del parto; en tus manos encomendamos nuestra fe para que la ilumines'],
	['Madre de Dios Hijo', 'Virgen purísima en el parto; en tus manos encomendamos nuestra esperanza para que la alientes'],
	[
		'Esposa de Dios Espíritu Santo',
		'Virgen purísima después del parto; en tus manos encomendamos nuestra caridad para que la inflames'
	]
];

/** What comes before the first mystery. */
export const OPENING: Section = {
	heading: 'Antes de los misterios',
	title: 'Oraciones iniciales',
	prayers: [
		{
			id: 'ini-senal',
			title: 'Señal de la cruz',
			name: 'Señal de la cruz',
			together: true,
			leader:
				'Por la señal de la Santa Cruz, de nuestros enemigos líbranos, Señor, Dios nuestro. En el nombre del Padre, y del Hijo, y del Espíritu Santo. Amén.'
		},
		{
			id: 'ini-contricion',
			title: 'Acto de contrición',
			name: 'Acto de contrición',
			together: true,
			leader:
				'Señor mío Jesucristo, Dios y Hombre verdadero, Creador, Padre y Redentor mío; por ser Tú quien eres, bondad infinita, y porque te amo sobre todas las cosas, me pesa de todo corazón haberte ofendido; también me pesa porque puedes castigarme con las penas del infierno. Ayudado de tu divina gracia, propongo firmemente nunca más pecar, confesarme y cumplir la penitencia que me fuere impuesta. Amén.'
		},
		{
			id: 'ini-labios',
			title: 'Señor, abre mis labios',
			name: 'Señor, abre mis labios',
			leader: 'Señor, abre mis labios.',
			people: 'Y mi boca proclamará tu alabanza.'
		},
		{
			id: 'ini-auxilio',
			title: 'Dios mío, ven en mi auxilio',
			name: 'Dios mío, ven en mi auxilio',
			leader: 'Dios mío, ven en mi auxilio.',
			people: 'Señor, date prisa en socorrerme.'
		},
		{ id: 'ini-gloria', name: GLORY_BE.title, ...GLORY_BE }
	]
};

const FOR_THE_POPE = 'Por las intenciones del Papa';

/** What comes after the fifth mystery. */
export const CLOSING: Section = {
	heading: 'Al terminar los misterios',
	title: 'Oraciones finales',
	prayers: [
		...THREE_HAIL_MARYS.map(([title, virtue], index): Prayer => ({
			id: `fin-ave-${index + 1}`,
			title: HAIL_MARY.title,
			name: `${HAIL_MARY.title}, ${title}`,
			note: title,
			leader: `Dios te salve, María Santísima, ${title}, ${virtue}. ${HAIL_MARY_REST[0].toUpperCase()}${HAIL_MARY_REST.slice(1)}`,
			people: HAIL_MARY.people
		})),
		{
			id: 'fin-salve',
			title: 'Salve',
			name: 'Salve',
			together: true,
			leader:
				'Dios te salve, Reina y Madre de misericordia, vida, dulzura y esperanza nuestra; Dios te salve. A ti llamamos los desterrados hijos de Eva; a ti suspiramos, gimiendo y llorando en este valle de lágrimas. Ea, pues, Señora, abogada nuestra, vuelve a nosotros esos tus ojos misericordiosos; y después de este destierro muéstranos a Jesús, fruto bendito de tu vientre. ¡Oh clementísima, oh piadosa, oh dulce Virgen María!'
		},
		{
			id: 'fin-letania',
			title: 'Letanía de la Santísima Virgen',
			name: 'Letanía de la Santísima Virgen',
			litany: LITANY
		},
		{
			id: 'fin-ruega',
			title: 'Ruega por nosotros',
			name: 'Ruega por nosotros',
			leader: 'Ruega por nosotros, santa Madre de Dios.',
			people: 'Para que seamos dignos de alcanzar las promesas de nuestro Señor Jesucristo.'
		},
		{
			id: 'fin-oremos',
			title: 'Oremos',
			name: 'Oremos',
			leader:
				'Te rogamos, Señor Dios nuestro, que nos concedas a nosotros, tus siervos, gozar de continua salud de alma y cuerpo; y que, por la gloriosa intercesión de la bienaventurada siempre Virgen María, nos veamos libres de las tristezas de la vida presente y disfrutemos de las alegrías eternas. Por Cristo nuestro Señor.',
			people: 'Amén.'
		},
		// Their words are written out in every mystery above.
		...[OUR_FATHER, HAIL_MARY, GLORY_BE].map(
			({ title }, index): Prayer => ({
				id: `fin-papa-${index + 1}`,
				title,
				name: `${title}, ${FOR_THE_POPE.toLowerCase()}`,
				note: FOR_THE_POPE
			})
		),
		{
			id: 'fin-consagracion',
			title: 'Consagración a la Virgen',
			name: 'Consagración a la Virgen',
			together: true,
			leader:
				'¡Oh Señora mía! ¡Oh Madre mía! Yo me ofrezco enteramente a ti, y en prueba de mi filial afecto te consagro en este día mis ojos, mis oídos, mi lengua, mi corazón; en una palabra, todo mi ser. Ya que soy todo tuyo, oh Madre de bondad, guárdame y defiéndeme como cosa y posesión tuya. Amén.'
		},
		{
			id: 'fin-dulce-madre',
			title: 'Dulce Madre',
			name: 'Dulce Madre',
			together: true,
			leader:
				'Dulce Madre, no te alejes, tu vista de mí no apartes; ven conmigo a todas partes y solo nunca me dejes. Ya que me proteges tanto, como verdadera Madre, haz que me bendiga el Padre, el Hijo y el Espíritu Santo. Amén.'
		}
	]
};

/** The whole rosary, from the sign of the cross to the last prayer. */
export function rosaryOf(id: SetId): Section[] {
	return [OPENING, ...mysteriesOf(id), CLOSING];
}

/** Every place in the rosary, whichever the mysteries: the opening prayers, 5 × (1 + 10 + 1), the closing. */
export const TOTAL = rosaryOf('gozosos').reduce((sum, section) => sum + section.prayers.length, 0);
