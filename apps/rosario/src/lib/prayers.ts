// What is prayed, and in which order: five mysteries, each a Padre nuestro, ten Avemarías and a
// Gloria. Each prayer is split the way a group prays it, the first half said by the one leading
// (Monitor) and the rest answered by everybody else (Pueblo).

export interface Prayer {
	/** Its place in the rosary, the same whichever mysteries are prayed: what is ticked is a place. */
	id: string;
	title: string;
	/** What a screen reader calls it, where the title alone would be one of ten alike: «Avemaría 3». */
	name: string;
	/** Missing from the second Avemaría of a mystery on: by then the leader knows it by heart. */
	leader?: string;
	people?: string;
}

export interface Mystery {
	/** «Primer misterio gozoso». */
	heading: string;
	/** «La Encarnación del Hijo de Dios». */
	title: string;
	prayers: Prayer[];
}

export type SetId = 'gozosos' | 'dolorosos' | 'gloriosos' | 'luminosos';

interface MysterySet {
	id: SetId;
	/** As the picker shows it: «Gozosos». */
	name: string;
	/** The days it is prayed on, short. */
	days: string;
	/** The adjective after «misterio», singular. */
	singular: string;
	titles: [string, string, string, string, string];
}

export const SETS: MysterySet[] = [
	{
		id: 'gozosos',
		name: 'Gozosos',
		days: 'Lun · Sáb',
		singular: 'gozoso',
		titles: [
			'La Encarnación del Hijo de Dios',
			'La Visitación de Nuestra Señora a su prima santa Isabel',
			'El Nacimiento del Hijo de Dios',
			'La Presentación del Niño Jesús en el Templo',
			'El Niño Jesús perdido y hallado en el Templo'
		]
	},
	{
		id: 'dolorosos',
		name: 'Dolorosos',
		days: 'Mar · Vie',
		singular: 'doloroso',
		titles: [
			'La Oración de Jesús en el Huerto',
			'La Flagelación del Señor',
			'La Coronación de espinas',
			'Jesús con la Cruz a cuestas',
			'La Crucifixión y Muerte de Nuestro Señor'
		]
	},
	{
		id: 'gloriosos',
		name: 'Gloriosos',
		days: 'Mié · Dom',
		singular: 'glorioso',
		titles: [
			'La Resurrección del Hijo de Dios',
			'La Ascensión del Señor al Cielo',
			'La Venida del Espíritu Santo sobre los Apóstoles',
			'La Asunción de Nuestra Señora a los Cielos',
			'La Coronación de la Santísima Virgen como Reina de Cielos y Tierra'
		]
	},
	{
		id: 'luminosos',
		name: 'Luminosos',
		days: 'Jue',
		singular: 'luminoso',
		titles: [
			'El Bautismo de Jesús en el Jordán',
			'La Autorrevelación de Jesús en las bodas de Caná',
			'El Anuncio del Reino de Dios invitando a la conversión',
			'La Transfiguración del Señor',
			'La Institución de la Eucaristía'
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

const ORDINALS = ['Primer', 'Segundo', 'Tercer', 'Cuarto', 'Quinto'];

const OUR_FATHER = {
	title: 'Padre nuestro',
	leader:
		'Padre nuestro, que estás en el cielo, santificado sea tu Nombre; venga a nosotros tu reino; hágase tu voluntad en la tierra como en el cielo.',
	people:
		'Danos hoy nuestro pan de cada día; perdona nuestras ofensas como también nosotros perdonamos a los que nos ofenden; no nos dejes caer en la tentación y líbranos del mal. Amén.'
};

const HAIL_MARY = {
	title: 'Avemaría',
	leader:
		'Dios te salve, María, llena eres de gracia; el Señor es contigo, bendita Tú eres entre todas las mujeres y bendito es el fruto de tu vientre, Jesús.',
	people:
		'Santa María, Madre de Dios, ruega por nosotros, pecadores, ahora y en la hora de nuestra muerte. Amén.'
};

const GLORY_BE = {
	title: 'Gloria',
	leader: 'Gloria al Padre, y al Hijo, y al Espíritu Santo.',
	people: 'Como era en el principio, ahora y siempre, por los siglos de los siglos. Amén.'
};

/** The rosary of a set of mysteries, in the order it is prayed. */
export function mysteriesOf(id: SetId): Mystery[] {
	const set = SETS.find((entry) => entry.id === id) ?? SETS[0];

	return set.titles.map((title, index) => {
		const n = index + 1;
		return {
			heading: `${ORDINALS[index]} misterio ${set.singular}`,
			title,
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

/** Every place in the rosary, whichever the mysteries: 5 × (1 + 10 + 1). */
export const TOTAL = mysteriesOf('gozosos').reduce((sum, mystery) => sum + mystery.prayers.length, 0);
