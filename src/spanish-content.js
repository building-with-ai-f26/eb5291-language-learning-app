import { spanishLessonNotes } from './spanish-lesson-notes.js';

import { createModelLesson } from './model-lesson.js';

function lesson(id, title, pattern, rule, examples) {
  return createModelLesson(id, title, pattern, rule, spanishLessonNotes[id], examples);
}

export const spanishLevels = [
  {
    title: 'Read and write Spanish',
    description: 'Focus on the letters, sounds, accents, and punctuation that are new to English readers.',
    vocabulary: [
      ['eñe', 'name of ñ'], ['año', 'year'],
      ['baño', 'bathroom'], ['sueño', 'sleepiness or dream'],
      ['sílaba', 'syllable'], ['guitarra', 'guitar'],
      ['pingüino', 'penguin'], ['¿Dónde?', 'Where?'],
    ],
    lessons: [
      lesson('enye', 'Ñ, the letter eñe', 'n / ñ', 'Ñ is a separate letter. Its sound is close to the ny in “canyon”, made as one consonant. Keep the tilde when you capitalize it. Año means year and ano means anus, so this spelling changes the word. On most phones, hold n to find ñ.', `
        Ma[ñ]ana descanso. | Tomorrow I’m resting.
        La ni[ñ]a lee. | The little girl reads.
        El ni[ñ]o juega. | The little boy plays.
        Quiero pi[ñ]a. | I want pineapple.
        Tengo sue[ñ]o. | I’m sleepy.
        Mi mu[ñ]eca está aquí. | My doll is here.
        El a[ñ]o termina pronto. | The year ends soon.
        El ba[ñ]o está al fondo. | The bathroom is at the back.
        Es muy peque[ñ]o. | It is very small.
        Vivo en Espa[ñ]a. | I live in Spain.
        [Ñ]oquis para cenar. | Gnocchi for dinner.
      `),
      lesson('accents', 'Stress and accent marks', 'café · árbol · música', 'Stress is the syllable you say more strongly. Words ending in a vowel, n, or s normally stress the next-to-last syllable. Other endings normally stress the last. A written accent can mark an exception, and words stressed on the third-to-last syllable take one. Pairs such as sí and si can also use an accent to distinguish meanings.', `
        Tomo caf[é]. | I drink coffee.
        El [á]rbol da sombra. | The tree provides shade.
        Escucho m[ú]sica. | I listen to music.
        El autob[ú]s llega. | The bus arrives.
        Su n[ú]mero es siete. | Their number is seven.
        Hoy es s[á]bado. | Today is Saturday.
        El m[é]dico trabaja aquí. | The doctor works here.
        El l[á]piz está en la mesa. | The pencil is on the table.
        Quiero otro men[ú]. | I want another menu.
        Llego el mi[é]rcoles. | I arrive on Wednesday.
        El algod[ó]n es suave. | Cotton is soft.
      `),
      lesson('signs', 'Opening question and exclamation marks', '¿…? / ¡…!', 'Put ¿ or ¡ where the question or exclamation starts, and close it with ? or !. An introductory phrase can stay outside the signs. A closing question mark or exclamation mark already ends the sentence, so no period is added after it.', `
        [¿Vienes hoy?] | Are you coming today?
        [¡Qué alegría!] | What a joy!
        [¿Dónde está Ana?] | Where is Ana?
        [¡Hace mucho calor!] | It’s really hot!
        [¿Tienes tiempo?] | Do you have time?
        [¡Buen viaje!] | Have a good trip!
        [¿Puedo pasar?] | May I come in?
        [¡Cuidado con el perro!] | Watch out for the dog!
        Marta, [¿cómo te va?] | Marta, how’s it going?
        [¡Qué sorpresa!] | What a surprise!
        Por cierto, [¿a qué hora abre?] | By the way, what time does it open?
      `),
      lesson('bv-h', 'Silent h and the spellings b and v', 'hola · vino · barco', 'Spanish h is silent in words such as hola and hora. In ch, the two letters together represent a different sound. B and v represent the same consonant sound in standard Spanish. Learn their spellings with the words. A short pair such as hola and ola shows why the written h still matters.', `
        Digo [hola] a Luis. | I say hello to Luis. | ola
        La [hora] cambia. | The time changes. | ora
        Bebo [vino] tinto. | I drink red wine. | bino
        El [barco] sale. | The boat leaves. | varco
        La [vaca] come hierba. | The cow eats grass. | baca
        No hay [hielo]. | There is no ice. | ielo
        Mi [hermana] vive aquí. | My sister lives here. | ermana
        El [huevo] está listo. | The egg is ready. | uevo
        La [ventana] está abierta. | The window is open. | bentana
        El [burro] carga cajas. | The donkey carries boxes. | vurro
        El [hotel] queda cerca. | The hotel is nearby. | otel
      `),
      lesson('r-rr', 'Tap r and trill rr', 'pero / perro', 'Between vowels, one r usually marks a quick tongue tap and rr marks a trill. At the start of a word, a single r spells the trill, as in rosa. Touch the ridge just behind your upper teeth for the tap. For the trill, let a relaxed tongue vibrate in the airflow.', `
        Es ca[r]o. | It’s expensive.
        El ca[rr]o es nuevo. | The car is new.
        Quiero ir, pe[r]o no puedo. | I want to go, but I can’t.
        El pe[rr]o ladra. | The dog barks.
        La [r]osa es roja. | The rose is red.
        La pe[r]a está madura. | The pear is ripe.
        El co[r]o canta. | The choir sings.
        [R]aúl llega tarde. | Raúl arrives late.
        La ba[rr]a es larga. | The bar is long.
        El lo[r]o habla. | The parrot talks.
        El ce[rr]o queda lejos. | The hill is far away.
      `),
      lesson('g-j', 'G, j, gu, and gü', 'gente · guitarra · pingüino', 'G before e or i sounds like Spanish j, often with friction toward the back of the mouth. The exact sound varies by region. Use gu before e or i for the hard sound of gato, with a silent u. Write gü before e or i when you also pronounce the u.', `
        La [g]ente espera. | The people are waiting.
        Toco la [gu]itarra. | I play the guitar.
        El pin[gü]ino nada. | The penguin swims.
        El [g]ato duerme. | The cat sleeps.
        Ella es bilin[gü]e. | She is bilingual.
        El [j]ardín tiene flores. | The garden has flowers.
        La ci[gü]eña vuela. | The stork flies.
        El [gu]iso está listo. | The stew is ready.
        El [g]igante sonríe. | The giant smiles.
        La [j]irafa come hojas. | The giraffe eats leaves.
        La man[gu]era pierde agua. | The hose leaks water.
      `),
    ],
  },
  {
    title: 'Build your first sentences',
    description: 'Introduce yourself, choose articles, describe things, and say what is where.',
    vocabulary: [
      ['vecino', 'neighbor'], ['mapa', 'map'],
      ['llave', 'key'], ['flor', 'flower'],
      ['mochila', 'backpack'], ['silla', 'chair'],
      ['cajón', 'drawer'], ['frente a', 'across from'],
    ],
    lessons: [
      lesson('register', 'Greetings and tú versus usted', '¿Cómo estás? / ¿Cómo está usted?', 'Use tú with familiar singular address and usted when the setting calls for respectful distance. Usted takes third-person verb forms. Customs vary by region. Some regions use vos in familiar speech. Listen to how people address you and follow their lead.', `
        ¿Cómo [estás], Luis? | How are you, Luis? (familiar)
        ¿Cómo [está usted], señora? | How are you, ma’am? (formal)
        Hola, ¿cómo te [llamas]? | Hello, what’s your name? (familiar)
        Buenas tardes, ¿cómo se [llama]? | Good afternoon, what’s your name? (formal)
        ¿De dónde [eres], Ana? | Where are you from, Ana? (familiar)
        ¿De dónde [es usted], señor? | Where are you from, sir? (formal)
        ¿[Tienes] un minuto, Pablo? | Do you have a minute, Pablo? (familiar)
        ¿[Tiene usted] una reserva? | Do you have a reservation? (formal)
        Buenas noches, ¿cómo te [sientes]? | Good evening, how do you feel? (familiar)
        ¿Cómo se [siente], doctor? | How do you feel, doctor? (formal)
        ¿[Necesitas] ayuda, amiga? | Do you need help, friend? (familiar)
      `),
      lesson('articles', 'Articles and noun gender', 'el / la · un / una', 'Use el or la for a definite singular noun and un or una for an indefinite one. Learn the article with each noun. Many nouns ending in o are masculine and many ending in a are feminine, with common exceptions such as el mapa and la mano.', `
        Busco [el] libro. | I’m looking for the book.
        Cierro [la] puerta. | I close the door.
        Quiero [un] café. | I want a coffee.
        Compro [una] mesa. | I buy a table.
        Leo [el] mapa. | I read the map.
        Me duele [la] mano. | My hand hurts.
        Veo [una] película. | I watch a movie.
        Traigo [un] regalo. | I bring a gift.
        [La] foto está aquí. | The photo is here.
        [El] problema es fácil. | The problem is easy.
        Necesito [una] maleta. | I need a suitcase.
      `),
      lesson('plurals', 'Plural nouns and articles', 'los mapas · las flores', 'Most nouns ending in a vowel add s. Many ending in a consonant add es. A final z changes to c before es, as in luz → luces. The definite articles become los and las. The indefinite articles become unos and unas.', `
        Limpio las [mesas]. | I clean the tables.
        Abro los [libros]. | I open the books.
        Corto las [flores]. | I cut the flowers.
        Apago las [luces]. | I turn off the lights.
        Leo unos [poemas]. | I read some poems.
        Veo unos [animales]. | I see some animals.
        Traigo unas [llaves]. | I bring some keys.
        Compro unos [lápices]. | I buy some pencils.
        Los [autobuses] salen. | The buses leave.
        Cierro las [ventanas]. | I close the windows.
        Oigo varias [voces]. | I hear several voices.
      `),
      lesson('ser-identity', 'Ser for identity and origin', 'soy · eres · es · somos · son', 'Use ser to identify someone, describe origin, or say what someone does. The forms include soy, eres, es, somos, and son. Use de before a place of origin. A profession after ser often has no article unless you add a description or other modifier.', `
        Yo [soy] de Lima. | I am from Lima.
        Tú [eres] mi vecino. | You are my neighbor.
        Alba [es] arquitecta. | Alba is an architect.
        Nosotros [somos] hermanos. | We are siblings.
        Ellas [son] de Chile. | They are from Chile.
        Mi padre [es] carpintero. | My father is a carpenter.
        Yo [soy] estudiante. | I am a student.
        Ustedes [son] de México. | You all are from Mexico.
        Nuestra amiga [es] Ana. | Our friend is Ana.
        Tú [eres] de Cádiz. | You are from Cádiz.
        Nosotros [somos] músicos. | We are musicians.
      `),
      lesson('adjective-agreement', 'Describe people and things', 'un coche rojo · las casas blancas', 'Adjectives commonly follow the noun. Many adjectives ending in o change to a with a feminine noun. Adjectives ending in e usually keep the same singular form for either gender. Match the number as well. Some adjectives go before the noun, sometimes with a change of emphasis or meaning.', `
        Veo un coche [rojo]. | I see a red car.
        Las casas [blancas] brillan al sol. | The white houses shine in the sun.
        Busco una mesa [redonda]. | I’m looking for a round table.
        Tengo dos zapatos [negros]. | I have two black shoes.
        La noche es [tranquila]. | The night is quiet.
        Los mapas son [útiles]. | The maps are useful.
        La mochila [verde] es mía. | The green backpack is mine.
        El puente [antiguo] sigue abierto. | The old bridge is still open.
        Compro manzanas [amarillas]. | I buy yellow apples.
        Las paredes son [azules]. | The walls are blue.
        Necesitamos sillas [cómodas]. | We need comfortable chairs.
      `),
      lesson('hay-estar', 'Hay and estar for places', 'hay · está · están', 'Use hay to introduce what exists or is available. Hay stays the same with singular and plural nouns. Use está or están to locate something already identified. This lesson focuses on people and things. Events use ser for their location.', `
        [Hay] una farmacia cerca. | There is a pharmacy nearby.
        La farmacia [está] aquí. | The pharmacy is here.
        [Hay] dos sillas libres. | There are two free chairs.
        Mis gafas [están] en la mesa. | My glasses are on the table.
        La estación [está] a la derecha. | The station is on the right.
        [Hay] pan en la cocina. | There is bread in the kitchen.
        Los baños [están] al fondo. | The bathrooms are at the back.
        [Hay] un puente en el pueblo. | There is a bridge in the village.
        El mercado [está] frente al parque. | The market is across from the park.
        [Hay] varias bicicletas afuera. | There are several bicycles outside.
        Las llaves [están] en el cajón. | The keys are in the drawer.
      `),
    ],
  },
  {
    title: 'Talk about everyday life',
    description: 'Use the present tense for habits, routines, preferences, and questions.',
    vocabulary: [
      ['cerrar', 'to close'], ['volver', 'to return'],
      ['pedir', 'to ask for or order'], ['salir', 'to leave'],
      ['acostarse', 'to go to bed'], ['despertarse', 'to wake up'],
      ['nunca', 'never'], ['¿Cuándo?', 'When?'],
    ],
    lessons: [
      lesson('regular-present', 'Regular present tense', 'hablo · comes · vivimos', 'Remove the infinitive ending and add a present-tense ending. For yo, regular -ar, -er, and -ir verbs end in o. For tú, use as with -ar and es with -er or -ir. Nosotros uses amos, emos, or imos. Spanish often leaves the subject pronoun out when the verb makes it clear.', `
        Yo [trabajo] en casa. | I work at home.
        Tú [comes] fruta. | You eat fruit.
        Nosotros [vivimos] aquí. | We live here.
        Ella [escribe] cartas. | She writes letters.
        Ellos [compran] pan. | They buy bread.
        Nosotros [bebemos] agua. | We drink water.
        Yo [escucho] la radio. | I listen to the radio.
        Ustedes [abren] la tienda. | You all open the shop.
        Tú [cantas] bien. | You sing well.
        Marta [vende] flores. | Marta sells flowers.
        Nosotros [estudiamos] juntos. | We study together.
      `),
      lesson('stem-changes', 'Present tense stem changes', 'pienso · duermo · pido', 'Some verbs change the stressed vowel in their stem. Pensar changes e to ie, dormir changes o to ue, and pedir changes e to i. The nosotros form usually keeps the original vowel in the present. Learn the change along with the verb.', `
        Yo [pienso] en el viaje. | I think about the trip.
        Tú [duermes] mucho. | You sleep a lot.
        Ella [pide] un té. | She orders a tea.
        Nosotros [pensamos] en ti. | We think about you.
        Ellos [vuelven] pronto. | They come back soon.
        Nosotros [dormimos] bien. | We sleep well.
        Yo [cierro] la ventana. | I close the window.
        ¿[Puedes] venir mañana? | Can you come tomorrow?
        Él [repite] la frase. | He repeats the phrase.
        Nosotros [volvemos] el lunes. | We come back on Monday.
        Ellas [prefieren] trenes. | They prefer trains.
      `),
      lesson('irregular-yo', 'Common irregular yo forms', 'hago · salgo · conozco', 'Some common verbs have a special first-person present form. Learn pairs such as hacer → hago, salir → salgo, and conocer → conozco. A special yo form does not predict every other form. For example, hacer has hago and haces.', `
        [Hago] la cena. | I make dinner.
        [Salgo] temprano. | I leave early.
        [Conozco] a tu hermana. | I know your sister.
        [Pongo] el libro aquí. | I put the book here.
        [Traigo] mi cuaderno. | I bring my notebook.
        [Digo] la verdad. | I tell the truth.
        [Vengo] en tren. | I come by train.
        [Sé] tu nombre. | I know your name.
        [Doy] dinero a mi hijo. | I give money to my son.
        [Veo] la costa. | I see the coast.
        [Oigo] un ruido. | I hear a noise.
      `),
      lesson('gustar', 'Gustar and other reactions', 'me gusta · me gustan', 'In me gusta el café, el café is what pleases me. Use gusta for one thing or an infinitive, and gustan for plural things. Me, te, le, nos, and les tell you who feels that way. Encantar works similarly.', `
        Me [gusta] el café. | I like coffee.
        Te [gustan] los perros. | You like dogs.
        A Ana le [gusta] nadar. | Ana likes swimming.
        Nos [encanta] este barrio. | We love this neighborhood.
        Les [gustan] las montañas. | They like the mountains.
        Me [gustan] los libros cortos. | I like short books.
        Le [encantan] las fresas. | She loves strawberries.
        Nos [gusta] cocinar juntos. | We like cooking together.
        ¿Te [gusta] esta canción? | Do you like this song?
        Me [encanta] caminar aquí. | I love walking here.
        A Luisa le [gustan] las películas de misterio. | Luisa likes mystery movies.
      `),
      lesson('reflexives', 'Reflexive verbs and routines', 'me levanto · se acuestan', 'Reflexive and pronominal verbs use me, te, se, nos, or se with the subject. Put the pronoun before a conjugated verb in a simple present sentence. With a body part, Spanish commonly uses a definite article, as in me lavo las manos.', `
        Yo [me levanto] temprano. | I get up early.
        Tú [te duchas] por la noche. | You shower at night.
        Ana [se peina] antes de salir. | Ana combs her hair before leaving.
        Nosotras [nos vestimos] para la fiesta. | We get dressed for the party.
        Ellos [se acuestan] tarde. | They go to bed late.
        Yo [me lavo] las manos. | I wash my hands.
        Él [se afeita] los lunes. | He shaves on Mondays.
        ¿Tú [te despiertas] a las ocho? | Do you wake up at eight?
        Nosotros [nos levantamos] juntos. | We get up together.
        Yo [me pongo] el abrigo. | I put on my coat.
        Ustedes [se preparan] para el viaje. | You all get ready for the trip.
      `),
      lesson('questions-negation', 'Question words and negation', 'qué · dónde · nunca · no', 'Question words such as qué, dónde, and cuándo take written accents when they ask for information. Put no before the conjugated verb to make a basic negative. Words such as nunca can go before the verb without no, or after it with no before the verb.', `
        ¿[Qué] buscas? | What are you looking for?
        ¿[Dónde] vives? | Where do you live?
        ¿[Cuándo] abre el museo? | When does the museum open?
        Yo [no] trabajo hoy. | I don’t work today.
        Ella [nunca] llega tarde. | She never arrives late.
        ¿[Quién] prepara la comida? | Who is preparing the food?
        ¿[Por qué] lloras? | Why are you crying?
        ¿[Cómo] se escribe tu apellido? | How do you write your last name?
        No leo ahí [nunca]. | I never read there.
        ¿[Cuánto] cuesta el pan? | How much does the bread cost?
        [No] entiendo la pregunta. | I don’t understand the question.
      `),
    ],
  },
  {
    title: 'Make plans and get things done',
    description: 'Talk about time and prices, make requests, and find your way through common situations.',
    vocabulary: [
      ['precio', 'price'], ['entrada', 'admission ticket'],
      ['tener sed', 'to be thirsty'], ['tener prisa', 'to be in a hurry'],
      ['reservar', 'to book'], ['salida', 'exit or departure'],
      ['recto', 'straight ahead'], ['recibo', 'receipt'],
    ],
    lessons: [
      lesson('numbers-time', 'Numbers, prices, and time', 'es la una · son las dos · cuesta diez', 'Use es la una for one o’clock and son las with other hours. Use a la or a las to say when an event takes place. Use cuesta for the price of one thing and cuestan for several. Prices and times use the same numbers in different phrases.', `
        [Es la una]. | It’s one o’clock.
        [Son las dos]. | It’s two o’clock.
        Llegamos [a las cinco]. | We arrive at five.
        El libro [cuesta diez euros]. | The book costs ten euros.
        Las entradas [cuestan veinte euros]. | The tickets cost twenty euros.
        [Son las tres y media]. | It’s half past three.
        La clase empieza [a la una]. | Class starts at one.
        El boleto [cuesta quince pesos]. | The ticket costs fifteen pesos.
        [Son las ocho y cuarto]. | It’s a quarter past eight.
        La reunión es [a las seis]. | The meeting is at six.
        [Son las nueve menos cinco]. | It’s five to nine.
      `),
      lesson('tener', 'Everyday expressions with tener', 'tener hambre · tener años · tener que', 'Spanish uses tener with hunger, thirst, age, cold, and other states often expressed with “be” in English. Say tengo veinte años for age. Use tener que plus an infinitive when someone has to do something.', `
        [Tengo hambre]. | I’m hungry.
        Ella [tiene frío]. | She’s cold.
        Tú [tienes veinte años]. | You’re twenty years old.
        Nosotros [tenemos prisa]. | We’re in a hurry.
        [Tengo que salir]. | I have to leave.
        Ellas [tienen sed]. | They’re thirsty.
        Él [tiene miedo]. | He’s afraid.
        ¿[Tienes sueño]? | Are you sleepy?
        [Tenemos que pagar]. | We have to pay.
        Mi hermana [tiene dieciséis años]. | My sister is sixteen.
        Hoy no [tengo ganas de correr]. | I don’t feel like running today.
      `),
      lesson('near-future', 'Plans with ir a', 'voy a · vas a · vamos a', 'For intentions and upcoming events, use a present form of ir, then a, then an infinitive. In voy a cocinar, voy carries the person and cocinar stays in the infinitive. Compare the plan voy a cocinar with the destination voy a casa.', `
        [Voy a cocinar] esta noche. | I’m going to cook tonight.
        ¿[Vas a venir] mañana? | Are you going to come tomorrow?
        Eva [va a estudiar] aquí. | Eva is going to study here.
        [Vamos a tomar] el tren. | We’re going to take the train.
        Ellos [van a salir] tarde. | They’re going to leave late.
        Yo [voy a llamar] a Marta. | I’m going to call Marta.
        [Vamos a visitar] el museo. | We’re going to visit the museum.
        Ella [va a preparar] el desayuno. | She’s going to make breakfast.
        ¿[Vas a comprar] entradas? | Are you going to buy tickets?
        Yo no [voy a trabajar] el domingo. | I’m not going to work on Sunday.
        Los niños [van a jugar] afuera. | The children are going to play outside.
      `),
      lesson('want-can', 'Want and can with an infinitive', 'quiero pedir · ¿puedes ayudar?', 'Conjugate querer or poder for the subject, then use the infinitive for the next verb. Quiero salir expresses a wish and puedo salir expresses ability or permission. As a question, ¿Puedes…? can be a request.', `
        [Quiero pedir] un postre. | I want to order dessert.
        No [puedo entrar]. | I can’t come in.
        ¿[Puedes ayudarme]? | Can you help me?
        Ellos [quieren viajar]. | They want to travel.
        [Podemos caminar] juntos. | We can walk together.
        ¿[Quieres probar] esto? | Do you want to try this?
        [Quiero aprender] a bailar. | I want to learn to dance.
        ¿[Puedo sentarme] aquí? | May I sit here?
        [Queremos reservar] una mesa. | We want to book a table.
        Marta no [puede conducir] hoy. | Marta can’t drive today.
        ¿[Pueden esperar] diez minutos? | Can you all wait ten minutes?
      `),
      lesson('polite-requests', 'Polite requests and directions', 'sigue · siga · dígame', 'Add por favor to a request when appropriate. A familiar affirmative command often looks like the él form, as in gira. Formal usted commands often switch the vowel, as in gire. Some commands are irregular. In affirmative commands, attached object pronouns may require a written accent.', `
        [Gira] aquí, Marta. | Turn here, Marta. (familiar)
        [Gire] a la derecha, por favor. | Turn right, please. (formal)
        [Sigue] recto, Luis. | Keep straight, Luis. (familiar)
        [Siga] recto, señora. | Keep straight, ma’am. (formal)
        [Dígame] su nombre, por favor. | Tell me your name, please. (formal)
        [Pasa] adelante, Ana. | Come on in, Ana. (familiar)
        [Espere] aquí, por favor. | Wait here, please. (formal)
        [Cruza] la calle, Pablo. | Cross the street, Pablo. (familiar)
        [Tome] la primera salida, señor. | Take the first exit, sir. (formal)
        [Abre] la ventana, Julia. | Open the window, Julia. (familiar)
        [Siéntese], por favor. | Sit down, please. (formal)
      `),
      lesson('object-pronouns', 'Direct and indirect object pronouns', 'lo veo · le escribo · se lo doy', 'Use lo, la, los, or las for a direct object in the forms practiced here. Le and les can mark the recipient. Put pronouns before the conjugated verb in a simple statement. When le or les would come before lo, la, los, or las, it changes to se. Some regions use le for certain direct objects.', `
        El libro, [lo] leo mañana. | I’ll read the book tomorrow.
        A Ana [le] escribo un correo. | I write Ana an email.
        Las llaves, [las] guardo aquí. | I keep the keys here.
        La tarjeta, [se la] doy a Luis. | I give the card to Luis.
        A mis padres [les] mando fotos. | I send my parents photos.
        Los billetes, [los] compro en línea. | I buy the tickets online.
        La carta, [la] envío hoy. | I send the letter today.
        El vaso, [se lo] paso a Marta. | I pass the glass to Marta.
        A la profesora [le] explico el problema. | I explain the problem to the teacher.
        Las entradas, [se las] doy a mis amigos. | I give the tickets to my friends.
        Los platos, [los] lavo después. | I wash the dishes later.
      `),
    ],
  },
  {
    title: 'Tell stories about the past',
    description: 'Report finished events, describe the background, and connect a past experience to now.',
    vocabulary: [
      ['ayer', 'yesterday'], ['antes', 'before'],
      ['mientras', 'while'], ['todavía', 'still or yet'],
      ['al final', 'in the end'], ['andén', 'platform'],
      ['perder', 'to lose or miss'], ['volver', 'to come back'],
    ],
    lessons: [
      lesson('preterite', 'Completed events in the preterite', 'hablé · comiste · vivieron', 'Use the preterite for an event you present as complete. Regular -ar verbs use -é for yo, -aste for tú, and -aron for ellos. Regular -er and -ir verbs use -í, -iste, and -ieron in those forms. Accent marks distinguish forms such as habló and hablo.', `
        Ayer [hablé] con Alba. | Yesterday I spoke with Alba.
        Tú [comiste] arroz. | You ate rice.
        Ellos [vivieron] allí un año. | They lived there for a year.
        Marta [compró] pan. | Marta bought bread.
        Nosotros [bebimos] agua. | We drank water.
        Ayer [escribí] una carta. | Yesterday I wrote a letter.
        Tú [vendiste] la bicicleta. | You sold the bicycle.
        Luis [abrió] la tienda. | Luis opened the shop.
        Ellas [cantaron] en la fiesta. | They sang at the party.
        El lunes [caminé] diez kilómetros. | On Monday I walked ten kilometers.
        Los invitados [salieron] a las diez. | The guests left at ten.
      `),
      lesson('irregular-past', 'Common irregular preterites', 'fui · tuve · hice · pude', 'Some common past forms have new stems, such as tuv- and pud-. Examples are tuve, tuvo, and tuvieron. Hacer has hice and hizo. Ser and ir share fui, fuiste, fue, fuimos, and fueron. Context tells you which verb is meant.', `
        Ayer [fui] al cine. | Yesterday I went to the cinema.
        [Tuve] fiebre el lunes. | I had a fever on Monday.
        Ana [hizo] la cena. | Ana made dinner.
        No [pude] abrir la puerta. | I couldn’t open the door.
        Ellas [fueron] al teatro. | They went to the theater.
        Yo [puse] el vaso en la mesa. | I put the glass on the table.
        Luis [vino] en bicicleta. | Luis came by bicycle.
        Nosotros [fuimos] los ganadores. | We were the winners.
        [Dijeron] la verdad. | They told the truth.
        Ayer [estuve] en casa. | Yesterday I was at home.
        Mi hermana [trajo] un pastel. | My sister brought a cake.
      `),
      lesson('imperfect', 'Habits and background with the imperfect', 'jugaba · vivía · era · iba', 'Use the imperfect for past habits, descriptions, or situations you present as ongoing. Regular -ar verbs use endings such as -aba. Regular -er and -ir verbs use -ía. Ser, ir, and ver have irregular stems in the imperfect.', `
        De niño [jugaba] afuera. | As a child I used to play outside.
        Antes [vivía] en Lima. | I used to live in Lima.
        La casa [era] muy vieja. | The house was very old.
        Mi abuelo [iba] al mercado los sábados. | My grandfather used to go to the market on Saturdays.
        Siempre [leíamos] juntos. | We always read together back then.
        De pequeña [veía] dibujos animados. | As a little girl I used to watch cartoons.
        Mis vecinos [tenían] un huerto. | My neighbors used to have a vegetable garden.
        Antes [trabajábamos] de noche. | We used to work at night.
        En aquel entonces [había] un cine aquí. | Back then there was a cinema here.
        El jardín [estaba] lleno de flores. | The garden was full of flowers.
        Cada verano [nadaban] en el río. | Every summer they used to swim in the river.
      `),
      lesson('past-contrast', 'Choose preterite or imperfect in a story', 'llovía cuando salí', 'Use the imperfect to set a scene or describe an action in progress. Use the preterite for a completed event that moves the story forward. Both can appear in one sentence. The choice depends on how you present the event.', `
        [Llovía] cuando salí. | It was raining when I went out.
        Dormía cuando [sonó] el teléfono. | I was sleeping when the phone rang.
        Ana [leía] cuando entré. | Ana was reading when I came in.
        Mientras cocinaba, se [apagó] la luz. | While I was cooking, the light went out.
        [Hacía] frío cuando llegamos. | It was cold when we arrived.
        El tren [llegó] mientras esperábamos. | The train arrived while we were waiting.
        Cuando abrí la ventana, [nevaba]. | When I opened the window, it was snowing.
        Íbamos al parque cuando [vimos] un zorro. | We were going to the park when we saw a fox.
        El bebé [dormía] cuando volví. | The baby was sleeping when I came back.
        Mientras hablábamos, la puerta se [abrió]. | While we were talking, the door opened.
        Cuando encendí la luz, todo [estaba] en silencio. | When I turned on the light, everything was quiet.
      `),
      lesson('present-perfect', 'Present perfect and experiences', 'he visto · hemos comido', 'Use a present form of haber plus a past participle, as in he visto. The participle stays the same with haber. The present perfect often links a past event to the present or describes experience. Regional preferences differ, especially with recent finished events.', `
        Nunca [he visto] nieve. | I’ve never seen snow.
        [Hemos comido] aquí varias veces. | We’ve eaten here several times.
        ¿[Has hecho] la tarea? | Have you done the homework?
        Ella [ha leído] ese libro. | She has read that book.
        Ellos ya [han vuelto]. | They’ve already come back.
        Todavía no [he escrito] la carta. | I haven’t written the letter yet.
        ¿Alguna vez [has viajado] solo? | Have you ever traveled alone?
        [Hemos abierto] todas las ventanas. | We’ve opened all the windows.
        Marta [ha perdido] las llaves. | Marta has lost her keys.
        Los niños ya [han puesto] la mesa. | The children have already set the table.
        Este año [he aprendido] mucho. | I’ve learned a lot this year.
      `),
      lesson('story-links', 'Link events and explain why', 'primero · luego · porque · así que', 'Primero, luego, and al final organize events. Porque introduces the reason. Así que introduces the result. Compare me fui porque era tarde with era tarde, así que me fui. The same facts appear in a different order.', `
        [Primero] compramos los billetes. | First we bought the tickets.
        [Luego] fuimos al andén. | Then we went to the platform.
        Salí [porque] tenía prisa. | I left because I was in a hurry.
        Llovía, [así que] tomé un taxi. | It was raining, so I took a taxi.
        [Al final] encontramos la llave. | In the end we found the key.
        [Antes] de cenar, puse la mesa. | Before dinner, I set the table.
        Llegué tarde [porque] perdí el autobús. | I arrived late because I missed the bus.
        Había mucho ruido, [así que] cerramos las ventanas. | It was very noisy, so we closed the windows.
        [Al final] ganó el equipo local. | In the end the home team won.
        [Primero] leí las instrucciones. | First I read the instructions.
        Ana llamó [mientras] yo cocinaba. | Ana called while I was cooking.
      `),
    ],
  },
  {
    title: 'Explain, compare, and make suggestions',
    description: 'Nuance your descriptions, express reasons and goals, and talk about wishes, possibilities, and comparisons.',
    vocabulary: [
      ['listo', 'clever or ready, depending on the verb'], ['amable', 'kind'],
      ['tormenta', 'storm'], ['cómodo', 'comfortable'],
      ['maleta', 'suitcase'], ['ojalá', 'hopefully'],
      ['repetir', 'to repeat'], ['cuenta', 'bill or account'],
    ],
    lessons: [
      lesson('ser-estar-nuance', 'Ser and estar with adjectives', 'es aburrido · está aburrido', 'With some adjectives, ser describes a characteristic while estar describes a state or how something seems in a situation. The choice can change the meaning. Es aburrido means boring and está aburrido means bored. Learn common contrasts in context.', `
        El espectáculo [es aburrido]. | The show is boring.
        Ahora Luis [está aburrido]. | Luis is bored now.
        La sopa [está fría]. | The soup is cold right now.
        Mi vecina [es lista]. | My neighbor is clever.
        Marta ya [está lista]. | Marta is ready now.
        El ejercicio [es fácil]. | The exercise is easy.
        Como persona, Ana [es tranquila]. | Ana is a calm person.
        Los plátanos todavía [están verdes]. | The bananas are still unripe.
        El bebé [está despierto]. | The baby is awake.
        El panadero [es amable]. | The baker is kind.
        Las bolsas [están llenas] ahora. | The bags are full now.
      `),
      lesson('por-para', 'Por and para in context', 'por el parque · para Ana', 'Para often points toward a destination, recipient, deadline, or purpose. Por often indicates movement through a place, a reason, an exchange, or a means of communication. Compare un regalo para Ana with gracias por el regalo.', `
        Paseamos [por] el parque. | We walk through the park.
        Este regalo es [para] Ana. | This gift is for Ana.
        Gracias [por] venir. | Thank you for coming.
        Salimos [para] Sevilla mañana. | We leave for Seville tomorrow.
        Te llamo [por] teléfono. | I’ll call you by phone.
        Estudio [para] aprender. | I study in order to learn.
        La tarea es [para] el viernes, como muy tarde. | The assignment is due by Friday at the latest.
        Pagué diez euros [por] el libro. | I paid ten euros for the book.
        El tren pasa [por] Toledo. | The train goes through Toledo.
        Este mensaje es [para] tus vecinos. | This message is for your neighbors.
        No salimos [por] la tormenta. | We didn’t go out because of the storm.
      `),
      lesson('comparisons', 'Comparisons and superlatives', 'más… que · tan… como · el mejor', 'Use más que or menos que around the quality to compare degrees. Use tan plus an adjective plus como for equality. With mejor and peor, skip más. Use el, la, los, or las plus a comparative expression to pick out the greatest or least among a group.', `
        Leo es [más alto que] Ana. | Leo is taller than Ana.
        Esta calle es [menos ancha que] la otra. | This street is less wide than the other.
        Alba es [tan rápida como] Marta. | Alba is as fast as Marta.
        Este café es [mejor que] el otro. | This coffee is better than the other one.
        Es [el más barato] del mercado. | It’s the cheapest at the market.
        La ruta de hoy fue [peor que] la de ayer. | Today’s route was worse than yesterday’s.
        Esta chaqueta es [más cómoda que] la negra. | This jacket is more comfortable than the black one.
        Ana es [la más alta] de la clase. | Ana is the tallest in the class.
        El tren es [tan puntual como] el autobús. | The train is as punctual as the bus.
        Este resultado es [mejor que] el anterior. | This result is better than the previous one.
        La maleta azul es [menos pesada que] la roja. | The blue suitcase is less heavy than the red one.
      `),
      lesson('subjunctive', 'Wishes and requests with the subjunctive', 'quiero que vengas · espero que puedas', 'Wishes, requests, and hopes often use que plus a subjunctive when the second clause has its own subject. Quiero salir keeps the same subject and uses an infinitive. Quiero que salgas switches the subject. Regular -ar verbs use endings with e in the present subjunctive, while -er and -ir verbs use endings with a.', `
        Quiero que [vengas] mañana. | I want you to come tomorrow.
        Espero que Marta [pueda] salir. | I hope Marta can go out.
        Te pido que [cierres] la puerta. | I ask you to close the door.
        Prefiero que ellos [hablen] primero. | I prefer that they speak first.
        Queremos que Ana [viva] cerca. | We want Ana to live nearby.
        Espero que ustedes [coman] bien. | I hope you all eat well.
        Le pido a Luis que [escriba] la fecha. | I ask Luis to write the date.
        Queremos que tú [aprendas] español. | We want you to learn Spanish.
        Espero que el tren [llegue] a tiempo. | I hope the train arrives on time.
        Les pido que me [escuchen]. | I ask you all to listen to me.
        Mi madre quiere que yo [limpie] la cocina. | My mother wants me to clean the kitchen.
      `),
      lesson('conditional', 'Polite and hypothetical ideas with the conditional', 'podría · me gustaría · haríamos', 'The conditional can soften a request or describe what someone would do in a hypothetical situation. Regular verbs add endings such as -ía, -ías, and -íamos to the infinitive. Some common stems change, as in poder → podría and hacer → haría.', `
        ¿[Podrías] repetirlo? | Could you repeat it?
        Me [gustaría] un té. | I would like a tea.
        Con más tiempo, [viajaríamos] más. | With more time, we would travel more.
        En tu lugar, yo [haría] una pausa. | In your place, I would take a break.
        ¿Me [diría] la hora, por favor? | Would you tell me the time, please?
        En una casa más grande [tendrían] más espacio. | In a bigger house they would have more room.
        ¿[Podría] pagar con tarjeta? | Could I pay by card?
        Nos [gustaría] visitar Perú. | We would like to visit Peru.
        Con ayuda, Ana [terminaría] hoy. | With help, Ana would finish today.
        Yo [pondría] la planta aquí. | I would put the plant here.
        ¿[Vendrías] con nosotros? | Would you come with us?
      `),
    ],
  },
];
