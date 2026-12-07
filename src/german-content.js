import { createModelLesson } from './model-lesson.js';

function lesson(id, title, pattern, rule, notes, sentences) {
  return createModelLesson(id, title, pattern, rule, notes.split(' | '), sentences);
}

export const germanLevels = [
  {
    title: 'Read and pronounce German',
    description: 'Start with the letters and sound patterns that work differently from English.',
    vocabulary: [['der Bär', 'bear'], ['die Tür', 'door'], ['die Straße', 'street'], ['das Wasser', 'water'], ['die Zeit', 'time'], ['das Buch', 'book'], ['der Schnee', 'snow'], ['der Stift', 'pen']],
    lessons: [
      lesson('umlauts', 'Umlauts: ä, ö, and ü', 'Bär · schön · Tür', 'The dots change the vowel. Ä is often close to an e sound. For ö, start with an e-like tongue position and round your lips. For ü, keep your tongue as for ee and round your lips. If those letters are unavailable, ae, oe, and ue are usual substitutes in writing.', 'Bär has an ä sound. Compare it with the a in bar. | Round your lips during ö in schön. | For ü in Tür, keep the tongue forward and round the lips.', `
        Der B[ä]r schläft. | The bear is sleeping.
        Das ist sch[ö]n. | That is beautiful.
        Die T[ü]r ist offen. | The door is open.
        Ich m[ö]chte Tee. | I would like tea.
        Die M[ä]use laufen. | The mice run.
        Die K[ü]che ist klein. | The kitchen is small.
        Ich esse K[ä]se. | I eat cheese.
        Sie h[ö]rt Musik. | She listens to music.
        Die Bl[ü]ten duften. | The blossoms are fragrant.
        Der L[ö]ffel liegt hier. | The spoon is lying here.
        Der Apfel ist gr[ü]n. | The apple is green.
      `),
      lesson('sharp-s', 'Eszett and double s', 'Straße · Wasser · heiß', 'In German and Austrian standard spelling, use ß after a long vowel or diphthong when spelling this sharp s sound. After a short vowel, the same sound is often written ss. Swiss standard spelling uses ss in place of ß. These exercises use the spelling with ß.', 'The long a in Straße is followed by ß. | The a in Wasser is short, so the spelling uses ss. | Ei is a diphthong. The s sound after it in heiß is written ß.', `
        Die Stra[ß]e ist breit. | The street is wide.
        Ich trinke Wa[ss]er. | I drink water.
        Der Tee ist hei[ß]. | The tea is hot.
        Die Ta[ss]e ist leer. | The cup is empty.
        Das ist gro[ß]. | That is large.
        Wir mü[ss]en gehen. | We have to go.
        Der Flu[ss] ist tief. | The river is deep.
        Sie i[ss]t Reis. | She eats rice.
        Der Fu[ß] tut weh. | The foot hurts.
        Das Hemd ist wei[ß]. | The shirt is white.
        Ich wei[ß] es. | I know it.
      `),
      lesson('noun-capitals', 'Capitalize nouns and compounds', 'das Buch · die Haustür', 'Capitalize German nouns wherever they appear in a sentence. A compound noun is usually written as one word. Its last part generally determines its gender: die Tür gives die Haustür and das Buch gives das Wörterbuch.', 'Buch is capitalized even after ein. | Haustür is one noun, made up of Haus and Tür. | The final part of Wörterbuch is Buch, so the compound takes das.', `
        Ich lese ein [Buch]. | I read a book.
        Die [Haustür] ist zu. | The front door is closed. | Haus Tür
        Das [Wörterbuch] ist neu. | The dictionary is new. | Wörter Buch
        Wir trinken [Kaffee]. | We drink coffee.
        Sie fährt mit dem [Fahrrad]. | She rides a bicycle.
        Das [Kinderzimmer] ist hell. | The children’s room is bright.
        Er kauft [Brot]. | He buys bread.
        Meine [Zahnbürste] ist blau. | My toothbrush is blue. | Zahn Bürste
        Die [Sonnenbrille] liegt hier. | The sunglasses are here. | Sonnen Brille
        Ich warte am [Bahnhof]. | I’m waiting at the train station. | Bahn Hof
        Der [Regenschirm] ist nass. | The umbrella is wet. | Regen Schirm
      `),
      lesson('vowel-pairs', 'Read ei, ie, eu, and äu', 'mein · Liebe · heute · Häuser', 'Ei sounds roughly like English eye. Ie usually spells a long ee sound. Eu and äu both sound roughly like oy in boy. The spelling äu often connects a word to one with au, as in Haus and Häuser.', 'Ei in mein sounds roughly like eye. | Ie in Liebe is a long ee sound. | Eu in heute sounds roughly like oy, unlike the two letters read separately.', `
        Das ist m[ei]n Buch. | That is my book.
        L[ie]be ist wichtig. | Love is important.
        H[eu]te ist Montag. | Today is Monday.
        Die H[äu]ser sind alt. | The houses are old.
        Ich schr[ei]be viel. | I write a lot.
        S[ie]ben Kinder spielen. | Seven children are playing.
        Der Fr[eu]nd kommt später. | The friend is coming later.
        Die B[äu]me sind hoch. | The trees are tall.
        Das T[ie]r schläft. | The animal is sleeping.
        Die Z[ei]t vergeht. | Time passes.
        Das ist n[eu]. | That is new.
      `),
      lesson('ch', 'Two common ch sounds', 'ich · Buch', 'In standard pronunciation, ch in ich and Licht has a light sound near the middle of the tongue. After a, o, u, or au it often has a rougher sound farther back, as in Bach and Buch. This is a useful starting pattern. Some borrowed words have other pronunciations.', 'Ich uses the lighter sound after i. | Buch uses the rougher sound after u. | Acht uses the rougher sound after a.', `
        I[ch] bin hier. | I am here.
        Das Bu[ch] ist neu. | The book is new.
        Es ist a[ch]t Uhr. | It is eight o’clock.
        Das Li[ch]t ist an. | The light is on.
        Der Ba[ch] ist kalt. | The stream is cold.
        Die Kü[ch]e ist sauber. | The kitchen is clean.
        Sie spri[ch]t leise. | She speaks quietly.
        Die Na[ch]t ist still. | The night is quiet.
        Wir brau[ch]en Salz. | We need salt.
        Das Mäd[ch]en lacht. | The girl is laughing.
        Er su[ch]t seine Tasche. | He is looking for his bag.
      `),
      lesson('sh-sounds', 'Sch, sp, and st', 'Schule · spielen · Stadt', 'Sch represents a sound close to English sh. At the beginning of a word stem, sp and st are usually pronounced like shp and sht in standard German. Write spielen and Stadt with sp and st even though you hear a sh-like beginning.', 'Sch in Schule is one consonant sound. | At the start of spielen, sp sounds roughly like shp. | At the start of Stadt, st sounds roughly like sht.', `
        Die [Sch]ule ist nah. | The school is nearby.
        Wir [sp]ielen Karten. | We play cards.
        Die [St]adt ist groß. | The city is large.
        Der [Sch]nee schmilzt. | The snow is melting.
        Sie [sp]richt langsam. | She speaks slowly.
        Die [St]raße ist leer. | The street is empty.
        Der Fi[sch] schwimmt. | The fish is swimming.
        Ich [sp]are Geld. | I save money.
        Mein [St]ift ist blau. | My pen is blue.
        Der Ti[sch] steht dort. | The table is standing there.
        Die [Sp]orthalle ist offen. | The sports hall is open.
      `),
    ],
  },
  {
    title: 'Make your first sentences',
    description: 'Greet people, learn nouns with their articles, and build statements and questions.',
    vocabulary: [['Guten Tag', 'hello or good day'], ['heißen', 'to be called'], ['der Tisch', 'table'], ['das Fenster', 'window'], ['die Zeitung', 'newspaper'], ['das Geld', 'money'], ['das Kind', 'child'], ['morgen', 'tomorrow']],
    lessons: [
      lesson('greetings', 'Greetings and du versus Sie', 'Wie heißt du? · Wie heißen Sie?', 'Use du for informal singular address and Sie for formal address. Formal Sie is capitalized and normally uses the same verb form as the infinitive. The informal plural is ihr. Follow the other person’s lead when choosing how to address them.', 'Heißt goes with du. | Formal Sie takes heißen and stays capitalized. | Kommst signals familiar singular address in this question.', `
        Wie [heißt du]? | What is your name? (informal)
        Wie [heißen Sie]? | What is your name? (formal)
        Woher [kommst du]? | Where are you from? (informal)
        Wo [wohnen Sie]? | Where do you live? (formal)
        Wie geht es [dir]? | How are you? (informal)
        Wie geht es [Ihnen]? | How are you? (formal)
        [Hast du] Zeit? | Do you have time? (informal)
        [Haben Sie] eine Reservierung? | Do you have a reservation? (formal)
        Was [trinkst du] gern? | What do you like to drink? (informal)
        [Sprechen Sie] Englisch? | Do you speak English? (formal)
        Wann [kommt ihr]? | When are you all coming? (informal plural)
      `),
      lesson('gender', 'Learn nouns with der, die, and das', 'der Tisch · die Lampe · das Fenster', 'German nouns have masculine, feminine, or neuter grammatical gender. Learn the noun with its article. In subject position, the definite articles are der, die, and das. The indefinite forms are ein, eine, and ein.', 'Tisch is masculine and the subject, so use der. | Lampe is feminine. Here die means the. | Fenster is neuter, so its singular subject article is das.', `
        [Der] Tisch ist rund. | The table is round.
        [Die] Lampe ist hell. | The lamp is bright.
        [Das] Fenster ist offen. | The window is open.
        [Ein] Hund bellt. | A dog barks.
        [Eine] Katze schläft. | A cat sleeps.
        [Ein] Buch liegt hier. | A book is lying here.
        [Die] Zeitung ist auf dem Boden. | The newspaper is on the floor.
        [Das] Brot ist frisch. | The bread is fresh.
        [Der] Apfel ist rot. | The apple is red.
        [Eine] Flasche steht dort. | A bottle is standing there.
        [Ein] Kind lacht. | A child laughs.
      `),
      lesson('plural', 'Plural forms and plural die', 'Bücher · Blumen · Autos', 'German plural nouns have several patterns. Some add -e, -er, -n, -en, or -s, and some add an umlaut or have no new ending. Learn the plural with the noun. The definite subject article is die for plurals of all genders.', 'Buch changes to Bücher with an umlaut and -er. | Blume adds n to make Blumen. | Auto adds s. The plural article is die.', `
        Die [Bücher] sind neu. | The books are new.
        Die [Blumen] sind gelb. | The flowers are yellow.
        Die [Autos] sind teuer. | The cars are expensive.
        Die [Kinder] spielen. | The children are playing.
        Die [Stühle] sind bequem. | The chairs are comfortable.
        Die [Fenster] sind offen. | The windows are open.
        Die [Äpfel] sind süß. | The apples are sweet.
        Die [Tassen] sind blau. | The cups are blue.
        Die [Männer] warten. | The men are waiting.
        Die [Hände] sind kalt. | The hands are cold.
        Die [Lampen] sind an. | The lamps are on.
      `),
      lesson('sein-haben', 'Sein and haben', 'ich bin · du bist · wir haben', 'Use sein for identity and state, and haben for possession. Learn the irregular forms in short phrases: ich bin, du bist, er ist, wir sind and ich habe, du hast, er hat, wir haben. German generally keeps its subject pronouns.', 'Ich takes bin, the first-person form of sein. | Du takes bist. | Wir takes haben. Zeit is something the speakers have.', `
        Ich [bin] müde. | I am tired.
        Du [bist] hier. | You are here.
        Wir [haben] Zeit. | We have time.
        Er [ist] Lehrer. | He is a teacher.
        Sie [hat] ein Fahrrad. | She has a bicycle.
        Ihr [seid] pünktlich. | You all are punctual. (informal)
        Ich [habe] Hunger. | I am hungry.
        Du [hast] einen Schlüssel. | You have a key.
        Die Kinder [sind] laut. | The children are loud.
        Er [hat] einen Termin. | He has an appointment.
        Wir [sind] bereit. | We are ready.
      `),
      lesson('verb-second', 'Statements and the second position', 'Heute gehe ich · Ich gehe heute', 'In a standard main statement, the conjugated verb comes second by sentence element, which may be several words. You can start with the subject, a time, or another element. If something other than the subject comes first, the subject normally follows the verb in these examples.', 'Heute is first. The verb gehe is second, followed by ich. | The entire phrase Am Montag counts as one element. | Wir is first, leaving the time later in the sentence.', `
        Heute [gehe ich] ins Kino. | Today I’m going to the cinema.
        Am Montag [arbeitet Mia] zu Hause. | On Monday Mia works from home.
        [Wir essen] heute draußen. | We’re eating outside today.
        Morgen [kommt der Bus] später. | Tomorrow the bus comes later.
        Um acht Uhr [beginnt der Kurs]. | At eight the course begins.
        [Sie liest] am Abend. | She reads in the evening.
        Nach der Schule [spielen die Kinder] im Park. | After school the children play in the park.
        Im Sommer [schwimme ich] oft. | In summer I swim often.
        [Leo schreibt] heute einen Brief. | Leo is writing a letter today.
        Vor dem Essen [trinken wir] Wasser. | Before eating we drink water.
        In Berlin [wohnt meine Schwester]. | In Berlin lives my sister.
      `),
      lesson('questions', 'Yes/no questions and question words', 'Kommst du? · Wo wohnst du?', 'Put the conjugated verb first in a yes/no question. If you use a question word such as wo, wann, or warum, put it first and the verb next. German uses a closing question mark, with no inverted opening mark.', 'Kommst comes first because the answer can be yes or no. | Wo is first and wohnst follows it. | Wann asks about time, followed by beginnt.', `
        [Kommst du] mit? | Are you coming along?
        [Wo wohnst du]? | Where do you live?
        [Wann beginnt] der Film? | When does the film start?
        [Hat Mia] Zeit? | Does Mia have time?
        [Was liest du]? | What are you reading?
        [Warum lacht] Leo? | Why is Leo laughing?
        [Trinken Sie] Kaffee? | Do you drink coffee? (formal)
        [Wie viel kostet] das Ticket? | How much does the ticket cost?
        [Wer kommt] morgen? | Who is coming tomorrow?
        [Woher kommt] dieser Zug? | Where does this train come from?
        [Spielt ihr] heute Fußball? | Are you all playing football today?
      `),
    ],
  },
  {
    title: 'Talk about everyday life',
    description: 'Use cases and verb forms to describe people, routines, and preferences.',
    vocabulary: [['den Hund', 'the dog, as a direct object'], ['dem Kind', 'to the child'], ['die Tasche', 'bag'], ['helfen', 'to help'], ['die Jacke', 'jacket'], ['aufstehen', 'to get up'], ['einkaufen', 'to shop'], ['kein', 'no or not any']],
    lessons: [
      lesson('accusative', 'The accusative for direct objects', 'der → den · ein → einen', 'A direct object often takes the accusative case. Masculine der changes to den and ein changes to einen. Feminine die/eine and neuter das/ein look the same in nominative and accusative.', 'Hund is a masculine direct object, so der becomes den. | Tasche is feminine, so eine stays the same. | Kind is neuter, so das stays the same here.', `
        Ich sehe [den] Hund. | I see the dog.
        Sie kauft [eine] Tasche. | She buys a bag.
        Wir hören [das] Kind. | We hear the child.
        Er liest [einen] Brief. | He reads a letter.
        Ich öffne [die] Tür. | I open the door.
        Wir brauchen [ein] Messer. | We need a knife.
        Leo sucht [den] Schlüssel. | Leo looks for the key.
        Ich bestelle [einen] Tee. | I order a tea.
        Mia nimmt [das] Fahrrad. | Mia takes the bicycle.
        Du trägst [eine] Brille. | You wear glasses.
        Sie besucht [die] Bibliothek. | She visits the library.
      `),
      lesson('dative', 'The dative for recipients and helfen', 'dem Mann · der Frau · den Kindern', 'A recipient often takes the dative. Some verbs, including helfen, also require it. Definite articles become dem for masculine and neuter, der for feminine, and den for plural. A plural dative noun usually adds -n unless it already ends in -n or -s.', 'The child receives the book. Neuter das becomes dem. | Helfen takes a dative complement. Feminine die becomes der. | The children receive the balls. Use den and the plural dative Kindern.', `
        Ich gebe [dem Kind] ein Buch. | I give the child a book.
        Er hilft [der Frau]. | He helps the woman.
        Wir geben [den Kindern] Bälle. | We give the children balls.
        Ich schenke [dem Mann] Blumen. | I give the man flowers as a gift.
        Sie zeigt [ihrer Schwester] das Foto. | She shows her sister the photo.
        Du hilfst [deinem Freund]. | You help your friend.
        Mia dankt [der Lehrerin]. | Mia thanks the teacher.
        Wir geben [den Gästen] Wasser. | We give the guests water.
        Paul erzählt [seinem Sohn] eine Geschichte. | Paul tells his son a story.
        Die Tasche gehört [dem Mädchen]. | The bag belongs to the girl.
        Ich schicke [meinen Eltern] eine Karte. | I send my parents a card.
      `),
      lesson('adjectives', 'Describe things after sein or before a noun', 'Die Jacke ist warm · die warme Jacke', 'An adjective after sein keeps its basic form. Before a noun, it takes an ending. In these nominative examples after der, die, and das, a singular adjective generally ends in -e. After plural die, it usually ends in -en.', 'Warm is after ist, so it has no ending. | In die warme Jacke, the adjective comes before the noun and adds -e. | After plural die, klein takes -en.', `
        Die Jacke ist [warm]. | The jacket is warm.
        Die [warme] Jacke hängt hier. | The warm jacket is hanging here.
        Die [kleinen] Fenster sind offen. | The small windows are open.
        Der [rote] Bus kommt. | The red bus is coming.
        Das Meer ist [ruhig]. | The sea is calm.
        Die [alten] Bücher liegen oben. | The old books are up top.
        Der [runde] Tisch steht draußen. | The round table is outside.
        Das [helle] Zimmer gefällt mir. | I like the bright room.
        Die Straßen sind [leer]. | The streets are empty.
        Die [grünen] Äpfel sind süß. | The green apples are sweet.
        Das Kleid ist [lang]. | The dress is long.
      `),
      lesson('present', 'Present tense and stem changes', 'ich spreche · du sprichst · er fährt', 'Regular present verbs use endings like -e for ich, -st for du, and -t for er, sie, or es. Some common verbs change a stem vowel with du and er, sie, or es. Compare sprechen with sprichst and fahren with fährt. Wir usually keeps the infinitive form.', 'Ich uses -e, with the original vowel of sprechen. | Du takes -st. In sprechen, e changes to i. | Fahren changes a to ä in fährt.', `
        Ich [spreche] Deutsch. | I speak German.
        Du [sprichst] leise. | You speak quietly.
        Er [fährt] nach Köln. | He travels to Cologne.
        Wir [lernen] zusammen. | We learn together.
        Ihr [wohnt] in Bonn. | You all live in Bonn.
        Du [liest] die Zeitung. | You read the newspaper.
        Sie [nimmt] den Zug. | She takes the train.
        Ich [arbeite] heute. | I work today.
        Ihr [esst] um zwölf. | You all eat at twelve.
        Mia [sieht] einen Vogel. | Mia sees a bird.
        Wir [schreiben] einen Bericht. | We write a report.
      `),
      lesson('separable', 'Separable verbs', 'Ich stehe früh auf.', 'Some verb prefixes split from the verb in a main statement. Conjugate the base verb and put the prefix at the end. In the infinitive, the prefix rejoins it: aufstehen, anrufen, einkaufen.', 'Aufstehen splits into stehe and auf. The prefix goes at the end. | Anrufen splits and places an after the person being called. | Einkaufen uses the prefix ein after the rest of the sentence.', `
        Ich stehe um sieben [auf]. | I get up at seven.
        Rufst du Mia [an]? | Are you calling Mia?
        Wir kaufen heute [ein]. | We’re doing the shopping today.
        Der Zug kommt um neun [an]. | The train arrives at nine.
        Mach bitte das Fenster [zu]. | Please close the window.
        Sie hört um fünf [auf]. | She stops at five.
        Du machst die Tür [auf]. | You open the door.
        Ich nehme einen Regenschirm [mit]. | I take an umbrella with me.
        Wann fängt der Film [an]? | When does the film start?
        Wir steigen hier [aus]. | We get off here.
        Leg bitte das Handy [weg]. | Please put the phone away.
      `),
      lesson('negation', 'Negate with nicht or kein', 'kein Auto · heute nicht', 'Use kein to negate an indefinite noun or a noun with no article. It takes endings like ein. Use nicht to negate a verb, description, or a specific part of a sentence. Put nicht directly before an adjective you are negating.', 'Auto is neuter. Kein Auto means no car. | Nicht negates the description kalt. | Käse is masculine and a direct object here, so use keinen.', `
        Ich habe [kein] Auto. | I don’t have a car.
        Das Wasser ist [nicht] kalt. | The water is not cold.
        Wir kaufen [keinen] Käse. | We aren’t buying any cheese.
        Sie liest heute [nicht]. | She is not reading today.
        Das ist [keine] gute Idee. | That is not a good idea.
        Er hat [keine] Geschwister. | He has no siblings.
        Ich finde den Film [nicht] langweilig. | I don’t find the film boring.
        Sie braucht [keinen] Regenschirm. | She doesn’t need an umbrella.
        Es gibt [keine] Karten mehr. | There are no tickets left.
        Der Hund ist [nicht] im Garten. | The dog is not in the garden.
        Wir haben [kein] Problem. | We have no problem.
      `),
    ],
  },
  {
    title: 'Make plans and get around',
    description: 'Say what you can or need to do, ask for directions, and give practical instructions.',
    vocabulary: [['können', 'can or be able to'], ['müssen', 'must or have to'], ['der Termin', 'appointment'], ['Viertel', 'quarter'], ['gegenüber', 'across from'], ['der Ausgang', 'exit'], ['die Haltestelle', 'stop'], ['die Rechnung', 'bill']],
    lessons: [
      lesson('modals', 'Modal verbs and the sentence bracket', 'Ich kann heute kommen.', 'Conjugate the modal verb, such as können, müssen, wollen, or dürfen. In a simple main clause, put the other verb in its infinitive at the end. Möchte is a common polite way to express that you would like something.', 'Kann is the conjugated modal. Schwimmen stays in the infinitive at the end. | Müssen marks necessity. Gehen stays at the end. | Möchte softens the request. Bezahlen remains an infinitive.', `
        Ich [kann] gut schwimmen. | I can swim well.
        Wir [müssen] jetzt gehen. | We have to go now.
        Ich [möchte] mit Karte bezahlen. | I’d like to pay by card.
        Du [darfst] hier sitzen. | You are allowed to sit here.
        Er [will] heute kochen. | He wants to cook today.
        Ihr [könnt] morgen kommen. | You all can come tomorrow.
        Mia [muss] früh aufstehen. | Mia has to get up early.
        [Darf] ich das Fenster öffnen? | May I open the window?
        Paul [möchte] das Museum besuchen. | Paul would like to visit the museum.
        Wir [wollen] in Wien bleiben. | We want to stay in Vienna.
        Du [sollst] deine Mutter anrufen. | You’re supposed to call your mother.
      `),
      lesson('time', 'Clock time and calendar phrases', 'um acht · am Montag · halb sieben', 'Use um for a clock time, am for most days, and im for months. Halb sieben means half an hour before seven, or 6:30. In writing and schedules, a precise form such as sechs Uhr dreißig is useful.', 'Um introduces the exact hour. | Am introduces Montag. | Halb sieben counts toward seven and means 6:30.', `
        Der Kurs beginnt [um acht]. | The course begins at eight.
        Wir treffen uns [am Montag]. | We meet on Monday.
        Es ist [halb sieben]. | It is half past six.
        Der Laden öffnet [um neun Uhr]. | The shop opens at nine o’clock.
        Ich fahre [im Mai] nach Bonn. | I’m going to Bonn in May.
        Wir essen [am Sonntag] zusammen. | We’re eating together on Sunday.
        Der Zug fährt [um Viertel nach zwei]. | The train leaves at a quarter past two.
        [Im Oktober] beginnt das Semester. | The semester starts in October.
        Es ist [Viertel vor elf]. | It is a quarter to eleven.
        Ich habe [am Freitag] frei. | I have Friday off.
        Der Termin ist [um halb vier]. | The appointment is at half past three.
      `),
      lesson('two-way', 'Location or destination with two-way prepositions', 'in der Küche · in die Küche', 'Prepositions such as in, auf, unter, and an can take the dative for location or the accusative for a destination. Ask wo? about location and wohin? about a destination. Movement within a place can still use the dative.', 'In der Küche describes location. | In die Küche describes where someone is going. | Auf dem Tisch describes where the book already is.', `
        Ich bin [in der Küche]. | I am in the kitchen.
        Ich gehe [in die Küche]. | I go into the kitchen.
        Das Buch liegt [auf dem Tisch]. | The book is on the table.
        Er legt das Buch [auf den Tisch]. | He puts the book on the table.
        Die Katze schläft [unter dem Bett]. | The cat sleeps under the bed.
        Die Katze kriecht [unter das Bett]. | The cat crawls under the bed.
        Die Kinder spielen [im Garten]. | The children play in the garden.
        Mia hängt das Bild [an die Wand]. | Mia hangs the picture on the wall.
        Der Stuhl steht [neben dem Fenster]. | The chair is next to the window.
        Leo stellt die Lampe [neben das Sofa]. | Leo puts the lamp next to the sofa.
        Der Hund läuft [in den Park]. | The dog runs into the park.
      `),
      lesson('dative-preps', 'Fixed dative prepositions', 'mit dem Bus · bei meiner Schwester', 'Common prepositions that require the dative include mit, nach, aus, bei, von, and zu. The article changes to fit the noun. Some combinations contract, such as zu dem → zum and zu der → zur.', 'Mit always takes the dative, so der Bus becomes dem Bus. | Bei takes the dative. Meine changes to meiner. | Zum is a contraction of zu dem.', `
        Wir fahren [mit dem Bus]. | We travel by bus.
        Ich bin [bei meiner Schwester]. | I’m at my sister’s place.
        Mia geht [zum Bahnhof]. | Mia goes to the station.
        Das Geschenk ist [von meinen Eltern]. | The gift is from my parents.
        Er kommt [aus der Schweiz]. | He comes from Switzerland.
        Wir gehen [zur Apotheke]. | We’re going to the pharmacy.
        Sie fährt [mit ihrer Freundin]. | She travels with her friend.
        Das Paket kommt [aus dem Ausland]. | The parcel comes from abroad.
        [Nach dem Essen] gehen wir spazieren. | After eating we go for a walk.
        Der Brief ist [von einem Kollegen]. | The letter is from a colleague.
        Er arbeitet [bei einer Bank]. | He works at a bank.
      `),
      lesson('commands', 'Directions and requests', 'Komm bitte · Nehmen Sie bitte …', 'Use a command to give a direction or make a request. An informal singular command often uses the verb stem, as in komm. Formal commands put the verb form before Sie. An informal plural command uses the ihr verb form without ihr. Bitte makes a request more polite.', 'Komm addresses one person informally. | A formal command places Nehmen before Sie. | Informal plural wartet comes from ihr wartet, without ihr.', `
        [Komm] bitte herein. | Please come in. (informal singular)
        [Nehmen Sie] die erste Straße links. | Take the first street on the left. (formal)
        [Wartet] bitte hier. | Please wait here. (informal plural)
        [Gehen Sie] geradeaus. | Go straight ahead. (formal)
        [Lies] den Zettel. | Read the note. (informal singular)
        [Schließt] die Tür. | Close the door. (informal plural)
        [Helfen Sie] mir bitte. | Please help me. (formal)
        [Ruf] mich morgen an. | Call me tomorrow. (informal singular)
        [Setzen Sie] sich bitte. | Please sit down. (formal)
        [Bringt] eure Tickets mit. | Bring your tickets. (informal plural)
        [Gib] mir bitte das Salz. | Please give me the salt. (informal singular)
      `),
      lesson('object-pronouns', 'Object pronouns: mich, mir, ihn, ihm', 'Sie kennt mich · Sie hilft mir', 'Accusative pronouns include mich, dich, ihn, sie, and es. Dative forms include mir, dir, ihm, ihr, and ihnen. Choose the case required by the verb or the function. With two unstressed object pronouns, the accusative commonly precedes the dative.', 'Kennen takes an accusative object, so use mich. | Helfen takes the dative, so use mir. | Ihn refers to the person being invited and is accusative.', `
        Sie kennt [mich]. | She knows me.
        Sie hilft [mir]. | She helps me.
        Ich lade [ihn] ein. | I invite him.
        Ich gebe [ihr] den Schlüssel. | I give her the key.
        Wir besuchen [sie]. | We visit her.
        Leo zeigt es [ihm]. | Leo shows it to him.
        Die Lehrerin hört [uns]. | The teacher hears us.
        Der Arzt hilft [dir]. | The doctor helps you.
        Er schickt [ihnen] eine Nachricht. | He sends them a message.
        Das Geschenk ist für [dich]. | The gift is for you.
        Wir geben [euch] die Karten. | We give you all the tickets.
      `),
    ],
  },
  {
    title: 'Tell stories and give reasons',
    description: 'Use spoken past tenses and connect what happened with when and why.',
    vocabulary: [['gestern', 'yesterday'], ['plötzlich', 'suddenly'], ['bleiben', 'to stay'], ['ankommen', 'to arrive'], ['der Grund', 'reason'], ['weil', 'because'], ['als', 'when, for a past occasion'], ['früher', 'formerly']],
    lessons: [
      lesson('perfect-haben', 'The spoken past with haben', 'Ich habe gekocht.', 'In conversation the Perfekt is common for past events. Many verbs use a present form of haben and a past participle at the end of the clause. Regular participles often use ge- plus the stem plus -t. Measure the person on haben, and keep the participle fixed.', 'Habe agrees with ich, and gekocht closes the sentence. | Hat agrees with Mia. Gekauft does not change with the subject. | Haben agrees with wir, and gelernt goes at the end.', `
        Ich [habe] gestern gekocht. | I cooked yesterday.
        Mia [hat] Brot gekauft. | Mia bought bread.
        Wir [haben] Deutsch gelernt. | We studied German.
        Du [hast] viel gearbeitet. | You worked a lot.
        Ihr [habt] Musik gehört. | You all listened to music.
        Die Kinder [haben] gespielt. | The children played.
        Leo [hat] eine Frage gestellt. | Leo asked a question.
        Ich [habe] das Fenster geöffnet. | I opened the window.
        Du [hast] eine Pizza bestellt. | You ordered a pizza.
        Wir [haben] das Fahrrad repariert. | We repaired the bicycle.
        Ihr [habt] die Wohnung geputzt. | You all cleaned the apartment.
      `),
      lesson('perfect-sein', 'The spoken past with sein', 'Ich bin gefahren.', 'Many verbs of directed movement or change of state use sein in the Perfekt. Bleiben, sein, and werden also use sein. The conjugated auxiliary fits the subject and the participle closes the main clause. Some movement verbs can use another auxiliary in different constructions.', 'Bin agrees with ich. The destination accompanies gefahren. | Ist agrees with Mia. Aufwachen expresses a change of state. | Sein is also used with bleiben, even though no movement occurs.', `
        Ich [bin] nach Hamburg gefahren. | I traveled to Hamburg.
        Mia [ist] früh aufgewacht. | Mia woke up early.
        Wir [sind] zu Hause geblieben. | We stayed at home.
        Du [bist] zu Fuß gekommen. | You came on foot.
        Ihr [seid] zu spät angekommen. | You all arrived too late.
        Die Gäste [sind] gegangen. | The guests left.
        Der Vogel [ist] weggeflogen. | The bird flew away.
        Ich [bin] gestern eingeschlafen. | I fell asleep yesterday.
        Du [bist] nach draußen gelaufen. | You ran outside.
        Wir [sind] am Meer gewesen. | We were at the seaside.
        Die Blätter [sind] auf den Boden gefallen. | The leaves fell to the ground.
      `),
      lesson('participles', 'Past participles and prefixes', 'gemacht · eingekauft · besucht', 'Regular verbs often form the participle with ge- and -t. Separable verbs usually insert ge between the prefix and the stem. Inseparable prefixes such as be- and ver-, and verbs ending in -ieren, usually omit ge. Strong verbs often change the stem and end in -en.', 'Machen is regular and gives gemacht. | The separable prefix ein stays in front of ge in eingekauft. | The inseparable be- in besuchen keeps ge out of besucht.', `
        Ich habe das [gemacht]. | I did that.
        Wir haben heute [eingekauft]. | We did the shopping today.
        Sie hat ihre Tante [besucht]. | She visited her aunt.
        Er hat in Bonn [studiert]. | He studied in Bonn.
        Ich habe den Schlüssel [verloren]. | I lost the key.
        Das Kind hat den Ball [gefunden]. | The child found the ball.
        Mia hat das Radio [ausgeschaltet]. | Mia turned off the radio.
        Wir haben das Problem [erklärt]. | We explained the problem.
        Leo hat den Kuchen [gegessen]. | Leo ate the cake.
        Ich habe den Artikel [geschrieben]. | I wrote the article.
        Du hast den Termin [vergessen]. | You forgot the appointment.
      `),
      lesson('simple-past', 'War, hatte, and the common simple past', 'war · hatte · konnte · musste', 'The simple past is common in written narratives. Forms of sein, haben, and modal verbs are also common in everyday speech. Learn war, hatte, konnte, and musste alongside the present forms. The modal can still have an infinitive at the end.', 'War is the simple past of sein for ich. | Hatte is the third-person singular past of haben. | Mussten expresses a past necessity. Warten stays in the infinitive.', `
        Ich [war] gestern krank. | I was sick yesterday.
        Mia [hatte] Hunger. | Mia was hungry.
        Wir [mussten] lange warten. | We had to wait a long time.
        Leo [konnte] nicht kommen. | Leo couldn’t come.
        Du [warst] sehr müde. | You were very tired.
        Die Gäste [hatten] keine Zeit. | The guests had no time.
        Ihr [wart] schon zu Hause. | You all were already home.
        Ich [wollte] früher gehen. | I wanted to leave earlier.
        Wir [waren] in Zürich. | We were in Zurich.
        Das Kind [durfte] draußen spielen. | The child was allowed to play outside.
        Du [hattest] recht. | You were right.
      `),
      lesson('subordinate', 'Verb-final clauses with weil and dass', 'weil es regnet · dass du kommst', 'Weil introduces a reason, and dass introduces a reported thought or statement. In standard written German, put a comma before the subordinate clause and put its conjugated verb at the end. With a modal or auxiliary, the finite form follows the other verb in the patterns here.', 'Bleibe is the main-clause verb. Regnet goes last inside the weil clause. | Dass introduces what the speaker thinks. Ist goes last. | In the subordinate clause, kommen comes before the conjugated kann.', `
        Ich bleibe hier, weil es [regnet]. | I’m staying here because it’s raining.
        Ich denke, dass Mia krank [ist]. | I think Mia is sick.
        Leo sagt, dass er kommen [kann]. | Leo says he can come.
        Sie geht früh, weil sie morgen arbeiten [muss]. | She leaves early because she has to work tomorrow.
        Wir wissen, dass der Zug später [fährt]. | We know that the train leaves later.
        Ich freue mich, dass du [kommst]. | I’m glad you’re coming.
        Ana lacht, weil das Kind etwas Lustiges [sagt]. | Ana laughs because the child says something funny.
        Ich bleibe zu Hause, weil ich schlecht geschlafen [habe]. | I’m staying home because I slept badly.
        Er meint, dass die Bücher teuer [sind]. | He thinks the books are expensive.
        Wir warten, weil der Bus noch nicht da [ist]. | We’re waiting because the bus isn’t here yet.
        Du weißt, dass ich morgen nach Köln [fahre]. | You know I’m going to Cologne tomorrow.
      `),
      lesson('als-wenn', 'Set the scene with als and wenn', 'als ich ankam · immer wenn …', 'Use als for a single past occasion or a particular past period. Use wenn for a repeated time, a present or future time, or a condition. Both introduce verb-final clauses. When that clause comes first, the main-clause verb follows the comma.', 'Als introduces a single arrival in the past. | Immer wenn signals a repeated past situation. | Wenn introduces a condition. The main-clause verb setze follows the comma.', `
        [Als] ich ankam, war es dunkel. | When I arrived, it was dark.
        Immer [wenn] es regnete, blieb ich zu Hause. | Whenever it rained, I stayed home.
        [Wenn] du willst, setze ich mich zu dir. | If you want, I’ll sit with you.
        [Als] ich klein war, wohnte ich am Meer. | When I was little, I lived by the sea.
        [Wenn] ich Zeit habe, lese ich. | When I have time, I read.
        [Als] die Tür aufging, bellte der Hund. | When the door opened, the dog barked.
        [Wenn] der Zug morgen pünktlich ist, bin ich um acht da. | If the train is on time tomorrow, I’ll be there at eight.
        [Als] das Telefon klingelte, war ich im Bad. | When the phone rang, I was in the bathroom.
        Jedes Mal, [wenn] wir uns trafen, tranken wir Tee. | Every time we met, we drank tea.
        [Als] Mia nach Wien zog, kannte sie dort niemanden. | When Mia moved to Vienna, she didn’t know anyone there.
        [Wenn] du in Berlin bist, ruf mich an. | When you’re in Berlin, call me.
      `),
    ],
  },
  {
    title: 'Compare, qualify, and make suggestions',
    description: 'Express comparison and possibility, add detail with relative clauses, and describe what gets done.',
    vocabulary: [['schneller', 'faster'], ['am besten', 'best'], ['könnte', 'could'], ['hätte', 'would have'], ['wenn', 'if'], ['der Schlüssel', 'key'], ['das Paket', 'parcel'], ['liefern', 'to deliver']],
    lessons: [
      lesson('comparisons', 'Compare with als, wie, and am', 'schneller als · so schnell wie · am schnellsten', 'Form many comparatives with -er and use als when one thing exceeds another. Use so … wie for equality. For a superlative after the verb, a common form is am plus -sten. Some forms change the vowel or stem, such as gut, besser, and am besten.', 'Schneller takes -er and is followed by als. | So groß wie shows equality. | Gut has the irregular superlative am besten.', `
        Der Zug ist [schneller als] der Bus. | The train is faster than the bus.
        Mia ist [so groß wie] Leo. | Mia is as tall as Leo.
        Dieses Brot schmeckt [am besten]. | This bread tastes best.
        Das Hotel ist [teurer als] die Pension. | The hotel is more expensive than the guesthouse.
        Mein Zimmer ist [kleiner als] dein Zimmer. | My room is smaller than your room.
        Der Hund läuft [am schnellsten]. | The dog runs fastest.
        Der neue Stuhl ist [bequemer als] der alte. | The new chair is more comfortable than the old one.
        Die Suppe ist [so heiß wie] der Tee. | The soup is as hot as the tea.
        Diese Jacke gefällt mir [am wenigsten]. | I like this jacket the least.
        Der rote Apfel schmeckt [besser als] der grüne. | The red apple tastes better than the green one.
        Die Busfahrt ist [so lang wie] die Zugfahrt. | The bus journey is as long as the train journey.
      `),
      lesson('adjective-cases', 'Adjective endings with articles and cases', 'ein roter Ball · einen roten Ball · mit einem roten Ball', 'Adjective endings depend on case, gender, number, and the determiner. After ein, an adjective supplies the visible gender ending where ein has none. After einen or einem, the adjective in these examples ends in -en. Pay particular attention to masculine subjects and objects.', 'Ein has no visible masculine ending here, so roter shows it. | Einen already identifies the masculine accusative, and rot takes -en. | Mit requires the dative. Use einem, then -en on roten.', `
        Ein [roter] Ball liegt im Gras. | A red ball is lying in the grass.
        Ich sehe einen [roten] Ball. | I see a red ball.
        Das Kind spielt mit einem [roten] Ball. | The child plays with a red ball.
        Ein [kleines] Boot fährt vorbei. | A small boat is passing.
        Mia trägt eine [gelbe] Jacke. | Mia is wearing a yellow jacket.
        Wir wohnen in einer [ruhigen] Straße. | We live on a quiet street.
        Ein [kalter] Wind weht. | A cold wind is blowing.
        Ich bestelle einen [warmen] Tee. | I order a hot tea.
        Sie kauft ein [grünes] Kleid. | She buys a green dress.
        Er sitzt auf einem [bequemen] Stuhl. | He is sitting on a comfortable chair.
        Eine [junge] Frau öffnet die Tür. | A young woman opens the door.
      `),
      lesson('relative', 'Relative clauses', 'der Mann, der … · die Frau, die …', 'A relative clause describes a noun and is separated by commas. The relative pronoun takes gender and number from that noun, and case from its role inside the relative clause. Put the conjugated verb at the end of the relative clause.', 'Der Mann is masculine, and the relative pronoun is subject of lacht, so it is der. | Buch is neuter. Das is the direct object of liest inside the clause. | Frau is feminine, but helfen takes dative. Use der inside the clause.', `
        Das ist der Mann, [der] lacht. | That is the man who is laughing.
        Das Buch, [das] du liest, gefällt mir. | I like the book you are reading.
        Das ist die Frau, [der] ich helfe. | That is the woman I am helping.
        Ich kenne den Hund, [den] du siehst. | I know the dog you see.
        Die Kinder, [die] hier spielen, sind laut. | The children playing here are loud.
        Der Freund, [dem] ich schreibe, wohnt in Bern. | The friend I write to lives in Bern.
        Die Lampe, [die] du gekauft hast, ist kaputt. | The lamp you bought is broken.
        Das Mädchen, [das] singt, heißt Lina. | The girl who is singing is called Lina.
        Ich sehe den Lehrer, [der] dort wartet. | I see the teacher who is waiting there.
        Der Bus, [den] wir nehmen, fährt gleich ab. | The bus we’re taking leaves shortly.
        Die Person, [der] ich danke, steht hier. | The person I’m thanking is standing here.
      `),
      lesson('conditional', 'Polite and hypothetical ideas with Konjunktiv II', 'könnte · hätte · würde gehen', 'Use könnte or würde to soften a request, and hätte or wäre for hypothetical states. Würde combines with an infinitive at the end. When a wenn clause comes first, keep the verb at the end of that clause and put the main-clause verb immediately after the comma.', 'Könnten makes the formal request less direct. | Hätte gern is a polite way to order or request something. | If I had time is hypothetical, so use hätte. Würde puts gehen at the end.', `
        [Könnten] Sie das wiederholen? | Could you repeat that? (formal)
        Ich [hätte] gern einen Tee. | I would like a tea.
        Wenn ich Zeit hätte, [würde] ich gehen. | If I had time, I would go.
        Das [wäre] schön. | That would be nice.
        [Würdest] du mir helfen? | Would you help me?
        Wenn es wärmer wäre, [könnten] wir draußen essen. | If it were warmer, we could eat outside.
        [Könnte] ich hier sitzen? | Could I sit here?
        Mit mehr Geld [würden] wir ein Fahrrad kaufen. | With more money we would buy a bicycle.
        Ich [wäre] gern am Meer. | I would like to be at the seaside.
        [Würden] Sie bitte das Fenster schließen? | Would you please close the window? (formal)
        Wenn ich den Schlüssel hätte, [könnte] ich die Tür öffnen. | If I had the key, I could open the door.
      `),
      lesson('passive', 'Describe actions with the passive', 'Die Tür wird geöffnet.', 'The action passive uses werden plus a past participle. The subject is what the action affects. Use wird for a singular subject and werden for a plural subject in the present. Add von plus the dative if you want to name the person doing the action.', 'Die Tür is affected by the action. Wird plus geöffnet expresses the process. | With plural Briefe use werden. | Von dem Koch names who prepares the food. Dem follows von.', `
        Die Tür [wird geöffnet]. | The door is being opened.
        Die Briefe [werden verschickt]. | The letters are being sent.
        Das Essen [wird vom Koch vorbereitet]. | The food is being prepared by the cook.
        Die Fahrräder [werden repariert]. | The bicycles are being repaired.
        Der Termin [wird verschoben]. | The appointment is being postponed.
        Das Zimmer [wird gereinigt]. | The room is being cleaned.
        Das Paket [wird morgen geliefert]. | The parcel will be delivered tomorrow.
        Die Fenster [werden geputzt]. | The windows are being cleaned.
        Die Brücke [wird kontrolliert]. | The bridge is being inspected.
        Die Tickets [werden online verkauft]. | The tickets are sold online.
        Das Licht [wird ausgeschaltet]. | The light is being switched off.
      `),
    ],
  },
];
