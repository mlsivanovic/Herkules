import { currentLocale, type Locale } from './locale'
import { t } from './translate'

export interface ExerciseCopy {
  name: string
  instructions?: string
}

/** Serbian display overlay for system exercises, keyed by catalog UUID. */
export const SR_EXERCISES: Record<string, ExerciseCopy> = {
  '11111111-1111-4111-8111-111111111101': {
    name: 'Čučanj sa šipkom (leđa)',
    instructions:
      'Šipku stavi na gornji deo leđa, stopala u širini ramena. Učvrsti core, savij kukove i kolena i spusti se dok butine ne budu paralelne. Gurni kroz celo stopalo da se vratiš uspravno, grudi gore.',
  },
  '11111111-1111-4111-8111-111111111102': {
    name: 'Bench press sa šipkom',
    instructions:
      'Lezi ravno, oči ispod šipke, hvat malo širi od ramena. Spusti šipku na sredinu grudi sa laktovima oko 45 stepeni od trupa, pa gurni gore i malo unazad do ispruženih ruku.',
  },
  '11111111-1111-4111-8111-111111111103': {
    name: 'Mrtvo dizanje',
    instructions:
      'Stani sa sredinom stopala ispod šipke, savij se i uhvati odmah pored nogu. Ukloni slobodan hod, učvrsti trup i gurni pod nogama dok vučeš šipku uz potkolenice. Završi uspravno, pa spusti sa ravnim leđima.',
  },
  '11111111-1111-4111-8111-111111111104': {
    name: 'Potisak iznad glave',
    instructions:
      'Drži šipku na visini ključne kosti, hvat u širini ramena. Učvrsti gluteuse i stomak, gurni šipku pravo gore pomerajući glavu malo unazad. Završi sa šipkom iznad kukova. Spusti kontrolisano.',
  },
  '11111111-1111-4111-8111-111111111105': {
    name: 'Zgib',
    instructions:
      'Obesi se o vratilo overhand hvatom malo širim od ramena. Povuci laktove nadole dok brada ne prođe vratilo, pa se spusti do ispruženih ruku. Bez ljuljanja.',
  },
  '11111111-1111-4111-8111-111111111106': {
    name: 'Veslanje šipkom',
    instructions:
      'Nagni se oko 45 stepeni, ravna leđa, šipka visí ispod ramena. Povuci šipku ka donjim rebrima, stisni lopatice, pa ispruži ruke kontrolisano.',
  },
  '11111111-1111-4111-8111-111111111107': {
    name: 'Rumunsko mrtvo dizanje',
    instructions:
      'Počni uspravno sa šipkom na kukovima. Guraj kukove nazad uz blago savijena kolena, šipka klizi niz butine dok ne osetiš istezanje zadnje lože. Gurni kukove napred da se uspraviš.',
  },
  '11111111-1111-4111-8111-111111111108': {
    name: 'Pregib bučicama',
    instructions:
      'Stani uspravno sa bučicom u svakoj ruci, dlanovi napred. Podigni tegove bez ljuljanja trupa i bez pomeranja laktova napred. Spusti sporo do pune ekstenzije.',
  },
  '11111111-1111-4111-8111-111111111109': {
    name: 'Trčanje na traci',
    instructions:
      'Trči ravnomernim, razgovornim tempom ili po planiranim intervalima. Beleži ukupnu distancu i trajanje samo trčanja, bez zagrevanja hodanjem.',
  },
  '11111111-1111-4111-8111-111111111110': {
    name: 'Sobni bicikl',
    instructions:
      'Podesi sedište tako da koleno ostane blago savijeno na dnu pedale. Vozi planiranim kadencama i otporom; beleži distancu i trajanje.',
  },
  '11111111-1111-4111-8111-111111111111': {
    name: 'Sprava za veslanje',
    instructions:
      'Prvo gurni nogama, pa se nagni i povuci ručku do donjih rebara. Povratak obrnutim redom: ruke, trup, noge. Beleži distancu i trajanje.',
  },
  '11111111-1111-4111-8111-111111111112': {
    name: 'Vijača',
    instructions:
      'Okreći vijaču iz zglobova, skači tek toliko da vijača prođe. Drži ritam za planirano vreme; broji samo neprekidno preskakanje.',
  },
  '11111111-1111-4111-8111-111111111113': {
    name: 'Mačka–krava',
    instructions:
      'Na četiri noge, naizmenično izvodi savijanje leđa i pogled gore (krava) i zaobljavanje kičme sa bradom ka grudima (mačka). Sporo, uz dah.',
  },
  '11111111-1111-4111-8111-111111111114': {
    name: 'Istezanje pregibača kuka',
    instructions:
      'Iz poluklečećeg stava uvuci karlicu i blago pomeri težinu napred dok ne osetiš istezanje prednje strane kuka. Drži, diši sporo, pa zameni stranu.',
  },
  '11111111-1111-4111-8111-111111111115': {
    name: 'Torakalna rotacija',
    instructions:
      'Sedi na petama, jedna ruka iza glave. Rotiraj lakat ka plafonu prateći ga očima, pa se vrati. U udobnom opsegu, naizmenično strane.',
  },
  '11111111-1111-4111-8111-111111111116': {
    name: 'Prednji čučanj',
    instructions:
      'Šipku drži na prednjim deltama, laktovi visoko. Sedi između kukova, trup uspravan, ustani gurajući pod.',
  },
  '11111111-1111-4111-8111-111111111117': {
    name: 'Čučanj sa pauzom',
    instructions:
      'Spusti se kao u čučnju i zadrži punu sekundu na dnu bez opuštanja. Ustani bez odskoka.',
  },
  '11111111-1111-4111-8111-111111111118': {
    name: 'Čučanj na kutiju',
    instructions:
      'Sedi unazad na kutiju, kratka pauza bez kolapsa, pa eksplozivno ustani uz prilično vertikalne potkolenice.',
  },
  '11111111-1111-4111-8111-111111111119': {
    name: 'Sumo mrtvo dizanje',
    instructions:
      'Širok stav, prsti napolje, hvat unutar kolena. Guraj pod u stranu i drži grudi gore dok se šipka diže.',
  },
  '11111111-1111-4111-8111-111111111120': {
    name: 'Trap bar mrtvo dizanje',
    instructions:
      'Stani unutar trap bara, uhvati ručke, učvrsti se i ustani gurajući pod. Spusti kontrolisanim pregibom.',
  },
  '11111111-1111-4111-8111-111111111121': {
    name: 'Mrtvo dizanje sa deficita',
    instructions:
      'Stani na mali disk ili platformu. Pregni se do šipke i vuci istim cue-ovima kao kod klasičnog mrtvog dizanja, koristeći veći opseg.',
  },
  '11111111-1111-4111-8111-111111111122': {
    name: 'Rack pull',
    instructions:
      'Šipku stavi u rack tik ispod ili iznad kolena. Učvrsti se i zaključaj kukove i leđa bez trzaja.',
  },
  '11111111-1111-4111-8111-111111111123': {
    name: 'Good morning',
    instructions:
      'Šipka na gornjim leđima, meka kolena. Pregni se dok trup ne bude skoro paralelan, pa gurni kukove napred.',
  },
  '11111111-1111-4111-8111-111111111124': {
    name: 'Hip thrust sa šipkom',
    instructions:
      'Gornja leđa na klupi, šipka preko kukova. Gurni kroz pete dok se kukovi ne zaključaju u liniji od kolena do ramena.',
  },
  '11111111-1111-4111-8111-111111111125': {
    name: 'Bench press uski hvat',
    instructions:
      'Hvat odmah unutar širine ramena. Spusti šipku na donje grudi, laktovi bliže trupu, pa gurni gore.',
  },
  '11111111-1111-4111-8111-111111111126': {
    name: 'Kosina bench press šipkom',
    instructions:
      'Klupu podesi na oko 30 stepeni. Spusti šipku na gornje grudi i gurni do ispruženih ruku.',
  },
  '11111111-1111-4111-8111-111111111127': {
    name: 'Decline bench press',
    instructions:
      'Osiguraj noge na decline klupi. Spusti šipku na donje grudi i gurni gore bez odskoka.',
  },
  '11111111-1111-4111-8111-111111111128': {
    name: 'Floor press',
    instructions:
      'Lezi na pod i spusti šipku dok tricepsi ne dodirnu tlo. Pauza pa gurni nazad gore.',
  },
  '11111111-1111-4111-8111-111111111129': {
    name: 'Push press',
    instructions:
      'Blago savij kolena i gurni šipku iznad glave nogama, pa zaključaj ruke. Spusti kontrolisano.',
  },
  '11111111-1111-4111-8111-111111111130': {
    name: 'Power clean',
    instructions:
      'Povuci šipku sa poda, eksplozivno ispruži kukove i uhvati je u četvrt-čučnju u prednjem racku. Ustani da završiš.',
  },
  '11111111-1111-4111-8111-111111111131': {
    name: 'Hang clean',
    instructions:
      'Počni sa šipkom na sredini butine. Blago se pregni, snažno ispruži i uhvati u prednji rack.',
  },
  '11111111-1111-4111-8111-111111111132': {
    name: 'Sleg ramena šipkom',
    instructions:
      'Drži šipku na butinama i slegni ramena pravo gore. Pauza na vrhu, pa spusti sporo.',
  },
  '11111111-1111-4111-8111-111111111133': {
    name: 'Pendlay veslanje',
    instructions:
      'Nagni se do paralelnog trupa, šipka na podu svako ponavljanje. Eksplozivno povuci do donjih grudi i spusti kontrolisano.',
  },
  '11111111-1111-4111-8111-111111111134': {
    name: 'Iskorak sa šipkom',
    instructions:
      'Šipka na leđima, korak napred i spusti zadnje koleno ka podu. Gurni kroz prednje stopalo da ustaneš.',
  },
  '11111111-1111-4111-8111-111111111135': {
    name: 'Hodajući iskorak',
    instructions:
      'Korak napred u iskorak, pa prednju nogu zameni sledećim korakom. Trup uspravan.',
  },
  '11111111-1111-4111-8111-111111111136': {
    name: 'Bugarski split čučanj',
    instructions:
      'Zadnja noga na klupi, prednja dovoljno daleko da koleno ide preko sredine stopala. Spusti se pravo dole i ustani.',
  },
  '11111111-1111-4111-8111-111111111137': {
    name: 'Landmine press',
    instructions:
      'Drži šipku na ramenu, učvrsti core i gurni je gore i malo napred do ispružene ruke.',
  },
  '11111111-1111-4111-8111-111111111138': {
    name: 'Podizanje na prste stojeći',
    instructions:
      'Podigni se na prednji deo stopala kroz pun opseg, pauza, pa spusti pete ispod stepenika.',
  },
  '11111111-1111-4111-8111-111111111139': {
    name: 'Bench press bučicama',
    instructions:
      'Gurni bučice od visine grudi do ispruženih ruku, zglobovi iznad laktova.',
  },
  '11111111-1111-4111-8111-111111111140': {
    name: 'Kosina bench press bučicama',
    instructions:
      'Na blagoj kosini spusti bučice do gornjih grudi, laktovi oko 45 stepeni, pa gurni gore.',
  },
  '11111111-1111-4111-8111-111111111141': {
    name: 'Potisak za ramena bučicama',
    instructions:
      'Gurni bučice od visine uha do ispruženih ruku iznad glave. Ne širi rebra.',
  },
  '11111111-1111-4111-8111-111111111142': {
    name: 'Arnold press',
    instructions:
      'Počni dlanovima ka sebi na ramenima, rotiraj dok guraš tako da na vrhu dlanovi gledaju napred.',
  },
  '11111111-1111-4111-8111-111111111143': {
    name: 'Veslanje jednom bučicom',
    instructions:
      'Osloni se na klupu, povuci bučicu ka kuku i spusti dok se lopatica ne istegne.',
  },
  '11111111-1111-4111-8111-111111111144': {
    name: 'Rumunsko mrtvo dizanje bučicama',
    instructions:
      'Pregni se uz meka kolena, bučice klize niz butine dok zadnja loža ne zategne, pa ustani.',
  },
  '11111111-1111-4111-8111-111111111145': {
    name: 'Goblet čučanj',
    instructions:
      'Drži bučicu ili kettlebell na grudima. Sedi između kukova, laktovi unutar kolena, ustani.',
  },
  '11111111-1111-4111-8111-111111111146': {
    name: 'Razvlačenje bučicama',
    instructions:
      'Uz blago savijene laktove otvori ruke u širokom luku do istezanja grudi, pa spoji bučice.',
  },
  '11111111-1111-4111-8111-111111111147': {
    name: 'Bočno podizanje',
    instructions:
      'Podigni bučice u stranu do tik ispod visine ramena, vodeći laktovima. Spusti sporo.',
  },
  '11111111-1111-4111-8111-111111111148': {
    name: 'Prednje podizanje',
    instructions:
      'Podigni bučice ispred sebe do visine ramena uz blago savijene laktove. Bez ljuljanja.',
  },
  '11111111-1111-4111-8111-111111111149': {
    name: 'Zadnje razvlačenje',
    instructions:
      'Nagni se 45 stepeni i podigni ruke u stranu, stisni zadnje delte na vrhu.',
  },
  '11111111-1111-4111-8111-111111111150': {
    name: 'Hammer pregib',
    instructions:
      'Pregib neutralnim hvatom (palčevi gore). Laktovi prilepljeni, spusti kontrolisano.',
  },
  '11111111-1111-4111-8111-111111111151': {
    name: 'Pregib na kosoj klupi',
    instructions:
      'Sedi na kosoj klupi i pregni iz potpuno istegnutog položaja bez ljuljanja ramena.',
  },
  '11111111-1111-4111-8111-111111111152': {
    name: 'Ekstenzija tricepsa iznad glave',
    instructions:
      'Drži bučicu iznad glave, savij laktove da je spustiš iza glave, pa ispruži do zaključanih ruku.',
  },
  '11111111-1111-4111-8111-111111111153': {
    name: 'Pullover bučicom',
    instructions:
      'Spusti bučicu iza glave uz meke laktove do istezanja latova, pa je povuci nazad preko grudi.',
  },
  '11111111-1111-4111-8111-111111111154': {
    name: 'Farmersko nošenje',
    instructions:
      'Podigni težak par tegova, učvrsti se i hodi kratkim ravnomernim koracima. Beleži vreme nošenja.',
  },
  '11111111-1111-4111-8111-111111111155': {
    name: 'Kettlebell swing',
    instructions:
      'Pregni se i zavitlaj zvono unazad, pa škljocni kukovima da odleti do visine grudi. Nije čučanj.',
  },
  '11111111-1111-4111-8111-111111111156': {
    name: 'Tursko ustajanje',
    instructions:
      'Iz ležanja gurni zvono gore i ustani kroz kontrolisanu sekvencu, oči na tegu. Obrnuto se vrati na pod.',
  },
  '11111111-1111-4111-8111-111111111157': {
    name: 'Leg press',
    instructions:
      'Stopala na sredini platforme, spusti dok butine ne priđu trupu bez zaobljavanja donjih leđa, pa gurni kroz celo stopalo.',
  },
  '11111111-1111-4111-8111-111111111158': {
    name: 'Hack squat',
    instructions:
      'Leđa uz jastuk, spusti se dok butine nisu bar paralelne, pa gurni gore bez oštrog zaključavanja.',
  },
  '11111111-1111-4111-8111-111111111159': {
    name: 'Ekstenzija nogu',
    instructions:
      'Ispruži kolena dok noge nisu prave, pauza, pa spusti bez udaranja tegova.',
  },
  '11111111-1111-4111-8111-111111111160': {
    name: 'Pregib nogu ležeći',
    instructions:
      'Povuci jastuk ka gluteusima, stisni, spusti sporo. Kukovi ostaju na klupi.',
  },
  '11111111-1111-4111-8111-111111111161': {
    name: 'Pregib nogu sedeći',
    instructions:
      'Osiguraj jastuk preko krila i povuci pete ispod sedišta. Kontrolisan povratak.',
  },
  '11111111-1111-4111-8111-111111111162': {
    name: 'Podizanje na prste sedeći',
    instructions:
      'Podigni se na prednji deo stopala, pauza, pa spusti pete kroz puno istezanje.',
  },
  '11111111-1111-4111-8111-111111111163': {
    name: 'Chest press mašina',
    instructions:
      'Ručke u visini sredine grudi, gurni do ispruženih ruku bez slegovanja, pa se vrati kontrolisano.',
  },
  '11111111-1111-4111-8111-111111111164': {
    name: 'Pec deck',
    instructions:
      'Spoji jastuke pokretom zagrljaja i vrati se do udobnog istezanja grudi.',
  },
  '11111111-1111-4111-8111-111111111165': {
    name: 'Lat pulldown',
    instructions:
      'Povuci šipku do gornjih grudi, laktovi nadole, pa pusti ramena da se istegnu na povratku.',
  },
  '11111111-1111-4111-8111-111111111166': {
    name: 'Veslanje sajlom sedeći',
    instructions:
      'Povuci ručku do stomaka, stisni lopatice i ispruži ruke skroz svako ponavljanje.',
  },
  '11111111-1111-4111-8111-111111111167': {
    name: 'Face pull',
    instructions:
      'Povuci uže ka licu uz spoljašnju rotaciju tako da knukle idu unazad. Pauza pa povratak.',
  },
  '11111111-1111-4111-8111-111111111168': {
    name: 'Razvlačenje sajlama',
    instructions:
      'Iz blagog naginjanja spoji ručke u širokom luku i kontrolisano otvori.',
  },
  '11111111-1111-4111-8111-111111111169': {
    name: 'Triceps pushdown',
    instructions:
      'Laktovi prilepljeni uz bok, ispruži ruke skroz i vrati se do oko 90 stepeni.',
  },
  '11111111-1111-4111-8111-111111111170': {
    name: 'Pregib sajlom',
    instructions:
      'Pregni šipku ili ručku bez pomeranja laktova napred. Spusti sporo.',
  },
  '11111111-1111-4111-8111-111111111171': {
    name: 'Crunch na sajli',
    instructions:
      'Kleči, drži uže kod glave i skupi rebra ka karlici. Ne vuci rukama.',
  },
  '11111111-1111-4111-8111-111111111172': {
    name: 'Abdukcija kukova',
    instructions:
      'Guraj jastuke u stranu protiv otpora i vrati se bez udaranja tegova.',
  },
  '11111111-1111-4111-8111-111111111173': {
    name: 'Adukcija kukova',
    instructions:
      'Stisni jastuke jedno ka drugom i kontrolisano otvori. Trup miran.',
  },
  '11111111-1111-4111-8111-111111111174': {
    name: 'Zgib podhvat',
    instructions:
      'Podhvat, povuci dok brada ne prođe vratilo, pa se spusti u mrtav vis.',
  },
  '11111111-1111-4111-8111-111111111175': {
    name: 'Zgib neutralni hvat',
    instructions:
      'Koristi paralelne ručke. Povuci laktove nadole dok grudi ne priđu vratilu, pa se spusti skroz.',
  },
  '11111111-1111-4111-8111-111111111176': {
    name: 'Dip',
    instructions:
      'Blago se nagni napred, spusti se dok ramena ne budu ispod laktova, pa gurni gore.',
  },
  '11111111-1111-4111-8111-111111111177': {
    name: 'Sklek',
    instructions:
      'Šake ispod ramena, telo u pravoj liniji. Spusti grudi ka podu i gurni nazad gore.',
  },
  '11111111-1111-4111-8111-111111111178': {
    name: 'Dijamant sklek',
    instructions:
      'Šake blizu ispod grudi. Laktovi uz telo, telo kruto.',
  },
  '11111111-1111-4111-8111-111111111179': {
    name: 'Pike sklek',
    instructions:
      'Kukovi visoko u pike stavu, spusti glavu ka podu između šaka, pa gurni gore.',
  },
  '11111111-1111-4111-8111-111111111180': {
    name: 'Obrnuto veslanje',
    instructions:
      'Obesi se ispod vratila ravnim telom. Povuci grudi ka vratilu i spusti kontrolisano.',
  },
  '11111111-1111-4111-8111-111111111181': {
    name: 'Pištolj čučanj',
    instructions:
      'Stani na jednu nogu, drugu ispruži napred i sedi koliko kontrolišeš. Ustani bez pada u stranu.',
  },
  '11111111-1111-4111-8111-111111111182': {
    name: 'Nordijski pregib',
    instructions:
      'Kleči sa fiksiranim člancima, spusti trup napred što sporije, pa se povuci ili gurni da se resetuješ.',
  },
  '11111111-1111-4111-8111-111111111183': {
    name: 'Podizanje nogu u visu',
    instructions:
      'Visi mirno i podigni noge bar do paralelnog položaja bez ljuljanja. Spusti sporo.',
  },
  '11111111-1111-4111-8111-111111111184': {
    name: 'Daska',
    instructions:
      'Laktovi ispod ramena, telo u pravoj liniji. Učvrsti se kao da očekuješ udarac i diši.',
  },
  '11111111-1111-4111-8111-111111111185': {
    name: 'Bočna daska',
    instructions:
      'Složi stopala, podigni kukove i drži pravu liniju od glave do peta. Zameni stranu na pola ako treba.',
  },
  '11111111-1111-4111-8111-111111111186': {
    name: 'Hollow hold',
    instructions:
      'Pritisni donja leđa u pod, podigni ramena i noge i drži oblik banane.',
  },
  '11111111-1111-4111-8111-111111111187': {
    name: 'Superman hold',
    instructions:
      'Lezi na stomak i podigni grudi, ruke i noge od poda. Vrat dug.',
  },
  '11111111-1111-4111-8111-111111111188': {
    name: 'Burpee',
    instructions:
      'Čučanj, šake na pod, skok nogama nazad, sklek ako je planiran, skok nogama unutra i ustani ili skoči.',
  },
  '11111111-1111-4111-8111-111111111189': {
    name: 'Mountain climber',
    instructions:
      'Iz visokog plank-a guraj kolena ka grudima u ravnomernom ritmu bez ljuljanja kukova.',
  },
  '11111111-1111-4111-8111-111111111190': {
    name: 'Trčanje napolju',
    instructions:
      'Trči napolju planiranim tempom. Beleži samo deo trčanja, ne hodanje za zagrevanje.',
  },
  '11111111-1111-4111-8111-111111111191': {
    name: 'Hodanje napolju',
    instructions: 'Brzo hodanje. Beleži ukupnu distancu i trajanje.',
  },
  '11111111-1111-4111-8111-111111111192': {
    name: 'Eliptični trenažer',
    instructions:
      'Stani uspravno, guraj kroz celo stopalo i drži gladak kadar za planirano vreme i distancu.',
  },
  '11111111-1111-4111-8111-111111111193': {
    name: 'Stepenice',
    instructions:
      'Stani uspravno, uzimaj pune korake i ne naslanjaj se teško na rukohvate.',
  },
  '11111111-1111-4111-8111-111111111194': {
    name: 'Assault bike',
    instructions:
      'Guraj i vuci ručke dok pedališeš. Beleži distancu i vreme sa sprave.',
  },
  '11111111-1111-4111-8111-111111111195': {
    name: 'SkiErg',
    instructions:
      'Pregni se i povuci ručke nadole pored kukova, pa se vrati uspravno. Beleži distancu i trajanje.',
  },
  '11111111-1111-4111-8111-111111111196': {
    name: 'Plivanje',
    instructions:
      'Beleži ukupnu plivačku distancu i vreme, bez odmora na zidu ako želiš samo rad.',
  },
  '11111111-1111-4111-8111-111111111197': {
    name: 'Bicikl napolju',
    instructions:
      'Vozi planiranim naporom. Beleži vreme u pokretu i distancu sa računara ili telefona.',
  },
  '11111111-1111-4111-8111-111111111198': {
    name: 'Planinarenje',
    instructions:
      'Beleži distancu staze i ukupno vreme u pokretu. Uspon možeš u beleške treninga.',
  },
  '11111111-1111-4111-8111-111111111199': {
    name: 'Battle ropes',
    instructions:
      'Naizmenično ili udaraj užad uz meka kolena. Beleži samo radno vreme.',
  },
  '11111111-1111-4111-8111-111111111200': {
    name: 'World’s Greatest Stretch',
    instructions:
      'Iz iskoraka spusti unutrašnju ruku i rotiraj drugu ka nebu, pa sedi kukovima unazad da istegneš zadnju ložu. Menjaj strane.',
  },
  '11111111-1111-4111-8111-111111111201': {
    name: 'Istezanje golub',
    instructions:
      'Prednja potkolenica popreko, zadnja noga duga. Kukovi ravni, nagni se napred koliko je udobno. Zameni stranu.',
  },
  '11111111-1111-4111-8111-111111111202': {
    name: 'Istezanje zadnje lože',
    instructions:
      'Pregni se preko prave ili blago savijene noge do blagog istezanja. Diši, ne odskakuj.',
  },
  '11111111-1111-4111-8111-111111111203': {
    name: 'Couch stretch',
    instructions:
      'Zadnje stopalo uz zid ili kauč, prednje zasađeno. Uvuci karlicu i ostani visok. Zameni stranu.',
  },
  '11111111-1111-4111-8111-111111111204': {
    name: '90/90 istezanje kukova',
    instructions:
      'Sedi sa oba kolena pod 90 stepeni. Drži grudni koš visoko i nagni se ka prednjem kuku. Zameni stranu.',
  },
  '11111111-1111-4111-8111-111111111205': {
    name: 'Shoulder dislocate',
    instructions:
      'Drži širok hvat i prebaci ruke preko glave i iza leđa bez forsiranja krajnjeg opsega.',
  },
  '11111111-1111-4111-8111-111111111206': {
    name: 'Razvlačenje lastika',
    instructions:
      'Drži lastiku u visini grudi i razvuci je dok ne dodirne grudi. Kontrolisan povratak.',
  },
  '11111111-1111-4111-8111-111111111207': {
    name: 'Pozicija deteta',
    instructions:
      'Sedi kukovima ka petama, ruke duge, diši u leđa.',
  },
  '11111111-1111-4111-8111-111111111208': {
    name: 'Pas nadole',
    instructions:
      'Kukovi visoko, pete ka podu, ruke duge. Pedaliraj stopalima i drži dugu kičmu.',
  },
  '11111111-1111-4111-8111-111111111209': {
    name: 'Provuci iglu',
    instructions:
      'Sa četiri noge provuci jednu ruku ispod druge i odmaraj na ramenu. Diši, pa zameni.',
  },
  '11111111-1111-4111-8111-111111111210': {
    name: 'Mrtav vis',
    instructions:
      'Visi pasivno ili uz blago setovanje lopatica. Opušti ramena koliko je udobno i diši.',
  },
  '11111111-1111-4111-8111-111111111211': {
    name: 'Istezanje grudi u vratima',
    instructions:
      'Podlakticu na štok vrata, zakorači kroz dok ne osetiš istezanje preko grudi. Zameni stranu.',
  },
  '11111111-1111-4111-8111-111111111212': {
    name: 'Njihanje članaka',
    instructions:
      'U poluklečećem stavu guraj prednje koleno preko prstiju bez podizanja pete. Zameni stranu.',
  },
  '11111111-1111-4111-8111-111111111213': {
    name: 'Rolovanje kvadricepsa',
    instructions:
      'Rolaj sporo od kuka do kolena, pauziraj na osetljivim mestima. Core učvršćen.',
  },
  '11111111-1111-4111-8111-111111111214': {
    name: 'Krugovi zglobova',
    instructions:
      'Isprepleti prste ili radi jedan zglob: spori, puni krugovi u oba smera.',
  },
  '11111111-1111-4111-8111-111111111215': {
    name: 'Čučanj sopstvenom težinom',
    instructions:
      'Stopala oko širine ramena. Sedi između kukova, grudi gore, ustani gurajući pod. Kolena prate stopala.',
  },
  '11111111-1111-4111-8111-111111111216': {
    name: 'Sklek lopaticama',
    instructions:
      'Visoki plank, ruke prave. Pusti grudi da potonu stiskom lopatica, pa gurni pod da ih rastaviš. Laktovi zaključani.',
  },
  '11111111-1111-4111-8111-111111111217': {
    name: 'Spoljašnja rotacija',
    instructions:
      'Lakat prilepljen uz bok (mali peškir pomaže). Rotiraj podlakticu napolje, pa se sporo vrati. Lakat ne luta.',
  },
  '11111111-1111-4111-8111-111111111218': {
    name: 'Veslanje bučicama sa osloncem',
    instructions:
      'Lezi grudima na kosu klupu. Povuci laktove ka kukovima, pauza, spusti kontrolisano. Ne trzaj rukama.',
  },
  '11111111-1111-4111-8111-111111111219': {
    name: 'Ekstenzija zgloba',
    instructions:
      'Podlaktica potpuno oslonjena, dlan dole. Ispruži samo zglob, pa spusti sporo. Podlaktica miruje.',
  },
  '11111111-1111-4111-8111-111111111220': {
    name: 'Izometrijski hammer pregib',
    instructions:
      'Drži neutralni (hammer) hvat sa laktom oko 90 stepeni. Jaka ali bezbolna kontrakcija — nije maksimalni grind. Beleži vreme zadržavanja.',
  },
  '11111111-1111-4111-8111-111111111221': {
    name: 'Glute bridge',
    instructions:
      'Lezi na leđa, stopala zasađena. Gurni kroz pete dok se kukovi ne zaključaju u liniji od kolena do ramena, pa spusti kontrolisano.',
  },
  '11111111-1111-4111-8111-111111111222': {
    name: 'Pregib u kukovima',
    instructions:
      'Meka kolena, guraj kukove nazad uz dugu kičmu. Oseti zadnju ložu, pa se uspravi gurajući kukove napred. Ovo nije čučanj.',
  },
  '11111111-1111-4111-8111-111111111223': {
    name: 'Mrtvo dizanje kettlebellom',
    instructions:
      'Zvono između stopala. Pregni se, uhvati, učvrsti i ustani gurajući pod. Spusti istim pregibom.',
  },
  '11111111-1111-4111-8111-111111111224': {
    name: 'Jednonožno rumunsko mrtvo dizanje',
    instructions:
      'Pregni se na jednoj nozi, kukovi ravni, stojeće koleno meko. Slobodna noga ide unazad. Težina je sekundarna u odnosu na balans.',
  },
  '11111111-1111-4111-8111-111111111225': {
    name: 'Poluklečeći potisak sajlom jednom rukom',
    instructions:
      'Poluklečeći, suprotna ruka gura. Stisni gluteus donjeg kolena, rebra dole, gurni bez rotacije trupa.',
  },
  '11111111-1111-4111-8111-111111111226': {
    name: 'Step-up',
    instructions:
      'Kutija dovoljno visoka da radna butina bude oko paralelna. Gurni kroz prednje stopalo — ne odguruj zadnjom nogom. Ustani visoko, pa spusti kontrolisano.',
  },
  '11111111-1111-4111-8111-111111111227': {
    name: 'Suitcase carry',
    instructions:
      'Jedan težak teg sa strane. Hodi visoko bez naginjanja ka tegu ili od njega. Kratki stabilni koraci. Beleži vreme nošenja.',
  },
  '11111111-1111-4111-8111-111111111228': {
    name: 'Pallof press',
    instructions:
      'Stani bočno ka sajli, gurni ručku pravo napred i drži. Ne dozvoli da te teg rotira. Vrati na grudi i ponovi.',
  },
  '11111111-1111-4111-8111-111111111229': {
    name: 'Mrtva buba',
    instructions:
      'Donja leđa ostaju na podu. Izdahni dok pružaš suprotnu ruku i nogu. Ako se leđa odlepe, skratiti opseg.',
  },
  '11111111-1111-4111-8111-111111111230': {
    name: 'Scaption raise',
    instructions:
      'Vrlo lake bučice. Podigni ruke 30–45 stepeni ispred bočne ravni, palčevi gore, do visine ramena. Bez ljuljanja.',
  },
  '11111111-1111-4111-8111-111111111231': {
    name: 'Pronacija/supinacija zgloba',
    instructions:
      'Podlaktica oslonjena, lakat miran. Okreći dlan gore-dole kroz kontrolisan opseg. Beleži ponavljanja ili vreme.',
  },
  '11111111-1111-4111-8111-111111111232': {
    name: 'Veslanje na spravi',
    instructions:
      'Sedi uspravno, sa osloncem za grudi ako ga sprava ima. Povuci laktove ka kukovima, kratko zadrži, pa se kontrolisano vrati.',
  },
  '11111111-1111-4111-8111-111111111233': {
    name: 'Bočno podizanje sajlom',
    instructions:
      'Podigni ruku u ravni lopatice uz blago savijen lakat. Stani oko visine ramena i spusti polako bez podizanja ramena.',
  },
  '11111111-1111-4111-8111-111111111234': {
    name: 'Strogi potisak',
    instructions:
      'Stani uspravno, učvrsti trup i potisni šipku iznad glave bez pomoći nogu. Rebra ostaju dole; spusti kontrolisano.',
  },
  '11111111-1111-4111-8111-111111111235': {
    name: 'Skok na kutiju',
    instructions:
      'Skoči na stabilnu kutiju iz uravnoteženog stava i sleti tiho, sa kolenima u pravcu stopala. Silazi korakom, ne skači dole.',
  },
  '11111111-1111-4111-8111-111111111236': {
    name: 'Obrnuti let na spravi',
    instructions:
      'Grudi ostaju oslonjene, ruke blago savijene. Otvaraj ruke iz zadnjih ramena i lopatica, bez zamaha.',
  },
  '11111111-1111-4111-8111-111111111237': {
    name: 'Jednoručna ekstenzija tricepsa sajlom',
    instructions:
      'Lakat ostaje miran uz telo. Ispruži ruku glatko, pa se polako vrati bez uvrtanja ramena napred.',
  },
  '11111111-1111-4111-8111-111111111238': {
    name: 'Burpee sa korakom preko kutije',
    instructions:
      'Uradi kontrolisan burpee, ustani i pređi korakom preko niske stabilne kutije. Ovo je kondicioni pokret, ne skok na kutiju.',
  },
  '11111111-1111-4111-8111-111111111239': {
    name: 'Iskorak unazad',
    instructions:
      'Drži bučice pored tela. Korak unazad, spusti zadnje koleno kontrolisano i gurni kroz prednje stopalo da se uspraviš. Trup ostaje visok. Završi jednu stranu ili menjaj, i beleži po nozi.',
  },
  '11111111-1111-4111-8111-111111111240': {
    name: 'TRX face pull',
    instructions:
      'Drži TRX ručke dlanovima unutra. Nagni se unazad i povuci šake ka slepoočnicama sa visokim laktovima, pa dodaj malu spoljašnju rotaciju tako da šake završe pored glave. Povratak kontrolisan. Stopala napred čine vežbu težom.',
  },
  '11111111-1111-4111-8111-111111111241': {
    name: 'TRX body saw',
    instructions:
      'Stopala u TRX trakama, daska na šakama ili laktovima. Gurni stopala unazad da produžiš telo, pa se povuci dok ramena ne dođu iznad šaka. Rebra dole, kukovi ne smeju da padnu. Stani ako donja leđa preuzmu posao.',
  },
  '11111111-1111-4111-8111-111111111242': {
    name: 'Suitcase hold',
    instructions:
      'Stani uspravno sa jednom bučicom sa strane. Ne naginji se ka tegu ni od njega. Učvrsti se kao da očekuješ gurkanje. Promeni ruku posle predviđenog vremena. Beleži vreme držanja, ne hod.',
  },
  // Machines and guided lifts
  '6c990db8-35f4-4a2d-a05f-000000000001': {
    name: 'Čučanj na Smith spravi',
    instructions:
      'Namesti šipku na gornji deo leđa. Savij kukove i kolena zajedno, pa ustani oslanjajući se na celo stopalo.',
  },
  '6c990db8-35f4-4a2d-a05f-000000000002': {
    name: 'Bench press na Smith spravi',
    instructions:
      'Postavi klupu tako da se šipka spušta ka sredini grudi. Spusti je kontrolisano, pa potisni držeći šake iznad laktova.',
  },
  '6c990db8-35f4-4a2d-a05f-000000000003': {
    name: 'Kosi potisak na Smith spravi',
    instructions:
      'Postavi kosu klupu tako da šipka dolazi do gornjeg dela grudi. Zadrži stopala na podu dok potiskuješ.',
  },
  '6c990db8-35f4-4a2d-a05f-000000000004': {
    name: 'Hip thrust na Smith spravi',
    instructions:
      'Osloni gornja leđa na klupu i stavi podlogu između šipke i kukova. Podigni kukove bez izvijanja donjih leđa.',
  },
  '6c990db8-35f4-4a2d-a05f-000000000005': {
    name: 'Podizanje na prste na Smith spravi',
    instructions:
      'Stani prednjim delom stopala na stabilan stepenik. Podigni pete, zastani i spusti ih kontrolisano.',
  },
  '6c990db8-35f4-4a2d-a05f-000000000006': {
    name: 'Potisak jednom nogom na leg pressu',
    instructions:
      'Drži karlicu uz naslon. Spusti platformu jednom nogom dok kukovi ostaju ravni, pa je odgurni.',
  },
  '6c990db8-35f4-4a2d-a05f-000000000007': {
    name: 'Čučanj sa pojasom na spravi',
    instructions:
      'Zakopčaj pojas oko kukova. Spusti se između stopala i ustani bez povlačenja rukama za rukohvate.',
  },
  '6c990db8-35f4-4a2d-a05f-000000000008': {
    name: 'Hip thrust na spravi',
    instructions:
      'Namesti podlogu preko kukova i osloni stopala. Podigni kukove dok se trup i butine ne poravnaju, pa se spusti.',
  },
  '6c990db8-35f4-4a2d-a05f-000000000009': {
    name: 'Potisak za ramena na spravi',
    instructions:
      'Podesi sedište tako da ručke krenu približno od visine ramena. Potisni iznad glave držeći leđa uz naslon.',
  },
  '6c990db8-35f4-4a2d-a05f-00000000000a': {
    name: 'Kosi potisak za grudi na spravi',
    instructions:
      'Podesi sedište tako da su ručke u visini gornjeg dela grudi. Potisni nagore i napred, pa se polako vrati.',
  },
  '6c990db8-35f4-4a2d-a05f-00000000000b': {
    name: 'T-bar veslanje sa osloncem za grudi',
    instructions:
      'Drži grudi uz oslonac. Povuci ručke ka rebrima, pa ispruži ruke bez podizanja trupa.',
  },
  '6c990db8-35f4-4a2d-a05f-00000000000c': {
    name: 'Asistirani zgib na spravi',
    instructions:
      'Podesi protivteg na željenu pomoć. Povuci laktove nadole, pa se spusti mirno. Zapiši podešavanje protivtega u napomeni.',
  },
  '6c990db8-35f4-4a2d-a05f-00000000000d': {
    name: 'Asistirano propadanje na spravi',
    instructions:
      'Podesi protivteg i spusti se između ručki savijanjem laktova. Potisni se gore i zapiši podešavanje protivtega u napomeni.',
  },
  '6c990db8-35f4-4a2d-a05f-00000000000e': {
    name: 'Skot pregib na spravi',
    instructions:
      'Osloni nadlaktice na podlogu i privuci ručke pregibom. Ispruži laktove polako, držeći nadlaktice na podlozi.',
  },
  '6c990db8-35f4-4a2d-a05f-00000000000f': {
    name: 'Sedeće propadanje na spravi',
    instructions:
      'Sedi uz naslon i potisni ručke nadole opružanjem laktova. Vrati ih bez podizanja ramena.',
  },
  '6c990db8-35f4-4a2d-a05f-000000000010': {
    name: 'Trbušnjaci na spravi',
    instructions:
      'Podesi podloge prema visini. Približi rebra karlici, pa se vrati polako bez povlačenja rukama.',
  },
  '6c990db8-35f4-4a2d-a05f-000000000011': {
    name: 'Stojeći pregib noge na spravi',
    instructions:
      'Osloni se na podlogu i savij jedno koleno tako da podigneš petu. Spusti nogu bez pomeranja karlice.',
  },
  '6c990db8-35f4-4a2d-a05f-000000000012': {
    name: 'Ekstenzija leđa na klupi od 45°',
    instructions:
      'Postavi podlogu ispod pregiba kuka. Pregni se u kukovima pa se podigni dok trup i noge ne budu u istoj liniji.',
  },
  '6c990db8-35f4-4a2d-a05f-000000000013': {
    name: 'Podizanje trupa za gluteus i zadnju ložu',
    instructions:
      'Učvrsti stopala na GHD spravi i spusti se sa opruženim kukovima. Vrati se savijanjem kolena bez izvijanja leđa.',
  },
  // Cables
  '6c990db8-35f4-4a2d-a05f-000000000014': {
    name: 'Lat povlačenje jednom rukom',
    instructions:
      'Postavi jednu ručku visoko i povuci lakat nadole ka kuku. Ispruži ruku do kraja uz miran trup.',
  },
  '6c990db8-35f4-4a2d-a05f-000000000015': {
    name: 'Lat povlačenje neutralnim hvatom',
    instructions:
      'Koristi ručku za paralelni hvat. Povuci ka gornjem delu grudi i vrati ruke nagore bez ljuljanja.',
  },
  '6c990db8-35f4-4a2d-a05f-000000000016': {
    name: 'Sedeće veslanje na sajli jednom rukom',
    instructions:
      'Povuci jednu ručku ka donjim rebrima. Drži kukove i grudi napred dok se ruka vraća.',
  },
  '6c990db8-35f4-4a2d-a05f-000000000017': {
    name: 'Povlačenje sajle ravnim rukama',
    instructions:
      'Okreni se ka visokoj sajli i blago pregni kukove. Povuci ručku ka butinama bez menjanja ugla u laktovima.',
  },
  '6c990db8-35f4-4a2d-a05f-000000000018': {
    name: 'Stojeći potisak za grudi na sajli',
    instructions:
      'Stani u raskoračni stav između sajli u visini grudi. Potisni obe ručke napred i vrati ih bez povlačenja tela unazad.',
  },
  '6c990db8-35f4-4a2d-a05f-000000000019': {
    name: 'Razvlačenje na sajli odozdo nagore',
    instructions:
      'Počni sa ručkama nisko sa strane. Spoji šake ispred gornjeg dela grudi uz blago savijene laktove.',
  },
  '6c990db8-35f4-4a2d-a05f-00000000001a': {
    name: 'Razvlačenje na sajli odozgo nadole',
    instructions:
      'Postavi sajle visoko. Spoji šake nadole ispred donjeg dela grudi uz blago savijene laktove.',
  },
  '6c990db8-35f4-4a2d-a05f-00000000001b': {
    name: 'Razvlačenje na sajli za zadnje rame',
    instructions:
      'Uhvati suprotne ručke i otvori ruke u stranu. Zadrži isti ugao u laktovima pri povratku.',
  },
  '6c990db8-35f4-4a2d-a05f-00000000001c': {
    name: 'Opružanje tricepsa iznad glave na sajli',
    instructions:
      'Okreni leđa sajli i drži nadlaktice uz glavu. Ispruži laktove napred, pa ih polako savij.',
  },
  '6c990db8-35f4-4a2d-a05f-00000000001d': {
    name: 'Bajesijanski pregib na sajli',
    instructions:
      'Okreni leđa niskoj sajli tako da radna ruka krene blago iza tela. Uradi pregib bez pomeranja nadlaktice napred.',
  },
  '6c990db8-35f4-4a2d-a05f-00000000001e': {
    name: 'Čekić pregib na sajli sa užetom',
    instructions:
      'Uhvati krajeve užeta dlanovima okrenutim jedan ka drugom. Uradi pregib sa laktovima uz rebra i polako se vrati.',
  },
  '6c990db8-35f4-4a2d-a05f-00000000001f': {
    name: 'Pregib u kukovima sa sajlom između nogu',
    instructions:
      'Okreni leđa niskoj sajli i provuci uže između nogu. Gurni kukove nazad, pa ih opruži do uspravnog položaja.',
  },
  '6c990db8-35f4-4a2d-a05f-000000000020': {
    name: 'Opružanje kuka unazad na sajli',
    instructions:
      'Zakači traku oko jednog članka. Pomeraj nogu unazad iz kuka i drži karlicu ravno.',
  },
  '6c990db8-35f4-4a2d-a05f-000000000021': {
    name: 'Odvođenje noge u stranu na sajli',
    instructions:
      'Stani tako da je radna noga dalje od sajle. Odvedi je u stranu bez naginjanja trupa.',
  },
  '6c990db8-35f4-4a2d-a05f-000000000022': {
    name: 'Dijagonalno povlačenje sajle odozgo nadole',
    instructions:
      'Stani bočno uz visoku sajlu. Povuci ručku dijagonalno ka suprotnom kuku i dozvoli stopalima da se okrenu.',
  },
  '6c990db8-35f4-4a2d-a05f-000000000023': {
    name: 'Dijagonalno podizanje sajle odozdo nagore',
    instructions:
      'Stani bočno uz nisku sajlu. Vodi ručku dijagonalno ka suprotnom ramenu i polako je vrati.',
  },
  // Free weights
  '6c990db8-35f4-4a2d-a05f-000000000024': {
    name: 'Potisak bučicama sa poda',
    instructions:
      'Lezi na pod i spuštaj bučice dok nadlaktice blago ne dodirnu pod. Potisni sa šakama iznad laktova.',
  },
  '6c990db8-35f4-4a2d-a05f-000000000025': {
    name: 'Iskorak unazad sa bučicama',
    instructions:
      'Drži bučice uz telo i zakorači unazad. Savij oba kolena, pa se vrati osloncem na prednje stopalo.',
  },
  '6c990db8-35f4-4a2d-a05f-000000000026': {
    name: 'Bočni iskorak sa bučicama',
    instructions:
      'Napravi širok korak u stranu i spusti se na taj kuk dok druga noga ostaje ispružena. Odgurni se savijenom nogom za povratak.',
  },
  '6c990db8-35f4-4a2d-a05f-000000000027': {
    name: 'Penjanje na kutiju sa bučicama',
    instructions:
      'Osloni celo prednje stopalo na kutiju. Popni se snagom prednje noge, pa se kontrolisano spusti.',
  },
  '6c990db8-35f4-4a2d-a05f-000000000028': {
    name: 'Čučanj u raskoračnom stavu sa bučicama',
    instructions:
      'Drži oba stopala u raskoračnom stavu tokom serije. Spusti zadnje koleno ka podu, pa se podigni osloncem na prednje stopalo.',
  },
  '6c990db8-35f4-4a2d-a05f-000000000029': {
    name: 'Podizanje ramena sa bučicama',
    instructions:
      'Drži bučice uz telo i podigni ramena pravo nagore. Spusti ih bez kruženja ramenima.',
  },
  '6c990db8-35f4-4a2d-a05f-00000000002a': {
    name: 'Koncentracioni pregib bučicom',
    instructions:
      'Sedi i osloni nadlakticu na unutrašnju stranu butine. Uradi pregib bez naginjanja unazad.',
  },
  '6c990db8-35f4-4a2d-a05f-00000000002b': {
    name: 'Razvlačenje bučicama na kosoj klupi',
    instructions:
      'Na blagom nagibu otvori ruke u luku sa blago savijenim laktovima. Vrati bučice iznad gornjeg dela grudi.',
  },
  '6c990db8-35f4-4a2d-a05f-00000000002c': {
    name: 'Biceps pregib EZ šipkom',
    instructions:
      'Uhvati kose delove šipke. Podigni je pregibom sa laktovima uz telo, pa je spusti bez ljuljanja.',
  },
  '6c990db8-35f4-4a2d-a05f-00000000002d': {
    name: 'Skot pregib EZ šipkom',
    instructions:
      'Osloni nadlaktice na podlogu i privuci šipku pregibom. Spusti je polako dok udobno ne ispružiš laktove.',
  },
  '6c990db8-35f4-4a2d-a05f-00000000002e': {
    name: 'Ležeća ekstenzija tricepsa EZ šipkom',
    instructions:
      'Lezi na klupu i savij laktove da spustiš šipku ka temenu. Podigni je opružanjem laktova.',
  },
  '6c990db8-35f4-4a2d-a05f-00000000002f': {
    name: 'Biceps pregib ravnom šipkom',
    instructions:
      'Uhvati šipku pothvatom i privuci je ka grudima pregibom. Drži trup mirno i polako spusti šipku.',
  },
  '6c990db8-35f4-4a2d-a05f-000000000030': {
    name: 'Zercher čučanj',
    instructions:
      'Osloni šipku u pregibe laktova. Učvrsti trup, spusti se između stopala i ustani držeći šipku uz telo.',
  },
  '6c990db8-35f4-4a2d-a05f-000000000031': {
    name: 'Čučanj sa safety bar šipkom',
    instructions:
      'Osloni obloženi deo šipke na gornja leđa i uhvati ručke. Spusti se u čučanj uz oslonac na celo stopalo.',
  },
  '6c990db8-35f4-4a2d-a05f-000000000032': {
    name: 'Landmine čučanj',
    instructions:
      'Drži slobodan kraj šipke blizu grudi. Spusti se u čučanj uz puna stopala na podu, pa ustani držeći šipku uz grudi.',
  },
  '6c990db8-35f4-4a2d-a05f-000000000033': {
    name: 'Meadows veslanje na landmine šipci',
    instructions:
      'Stani poprečno u odnosu na šipku i pregni kukove. Uhvati kraj šipke spoljašnjom rukom i povuci ga ka rebrima.',
  },
  '6c990db8-35f4-4a2d-a05f-000000000034': {
    name: 'Glute bridge sa šipkom',
    instructions:
      'Lezi sa savijenim kolenima i podstavljenom šipkom preko kukova. Podigni i spusti kukove bez izbacivanja rebara.',
  },
  // Bodyweight, core and suspension
  '6c990db8-35f4-4a2d-a05f-000000000035': {
    name: 'Sklek sa rukama na povišenju',
    instructions:
      'Osloni šake na stabilno povišenje. Drži trup prav dok spuštaš grudi i potiskuješ se nazad.',
  },
  '6c990db8-35f4-4a2d-a05f-000000000036': {
    name: 'Sklek sa nogama na povišenju',
    instructions:
      'Stavi stopala na stabilnu klupu. Spusti se držeći telo u jednoj liniji i odgurni pod.',
  },
  '6c990db8-35f4-4a2d-a05f-000000000037': {
    name: 'Zgib uz pomoć lastike',
    instructions:
      'Pričvrsti zatvorenu lastiku za vratilo i osloni stopalo ili koleno u nju. Izvedi zgib mirno i spusti se pre izlaska iz lastike.',
  },
  '6c990db8-35f4-4a2d-a05f-000000000038': {
    name: 'Zgib lopaticama',
    instructions:
      'Visi sa ispruženim rukama. Povuci ramena od ušiju da se blago podigneš, pa se vrati u vis.',
  },
  '6c990db8-35f4-4a2d-a05f-000000000039': {
    name: 'Propadanje na karikama',
    instructions:
      'Drži karike uz telo. Savij laktove i spusti se u opsegu koji kontrolišeš, pa se potisni gore.',
  },
  '6c990db8-35f4-4a2d-a05f-00000000003a': {
    name: 'Veslanje na TRX-u',
    instructions:
      'Nagni se unazad pod trakama držeći telo pravo. Povuci grudi ka ručkama i spusti se mirno.',
  },
  '6c990db8-35f4-4a2d-a05f-00000000003b': {
    name: 'Potisak za grudi na TRX-u',
    instructions:
      'Okreni leđa tački kačenja i nagni se napred osloncem na ručke. Spusti se između šaka, pa se potisni nazad.',
  },
  '6c990db8-35f4-4a2d-a05f-00000000003c': {
    name: 'Pregib zadnje lože na TRX-u',
    instructions:
      'Lezi sa petama u petljama. Blago podigni kukove i privuci pete ka sebi bez spuštanja kukova.',
  },
  '6c990db8-35f4-4a2d-a05f-00000000003d': {
    name: 'Podizanje ruku u Y na TRX-u',
    instructions:
      'Nagni se unazad držeći trake. Podigni ruke u slovo Y i uspravi telo, pa se vrati uz zategnute trake.',
  },
  '6c990db8-35f4-4a2d-a05f-00000000003e': {
    name: 'Izvlačenje točkićem za trbušnjake',
    instructions:
      'Klekni iza točkića, učvrsti trup i odguruj ga dok možeš da zadržiš položaj donjih leđa. Privuci točkić nazad.',
  },
  '6c990db8-35f4-4a2d-a05f-00000000003f': {
    name: 'Podizanje kolena u visu',
    instructions:
      'Umiri se u visu i podigni savijena kolena ka grudima. Spusti ih bez ljuljanja nogu.',
  },
  '6c990db8-35f4-4a2d-a05f-000000000040': {
    name: 'Obrnuti trbušnjak',
    instructions:
      'Lezi na leđa sa savijenim kolenima. Podvuci karlicu i odigni je od poda, pa je spusti bez zamaha nogama.',
  },
  '6c990db8-35f4-4a2d-a05f-000000000041': {
    name: 'Podizanje trupa iz ležanja',
    instructions:
      'Počni na leđima sa savijenim kolenima. Podigni trup do sedećeg položaja i kontrolisano se spusti.',
  },
  '6c990db8-35f4-4a2d-a05f-000000000042': {
    name: 'Opružanje suprotne ruke i noge na sve četiri',
    instructions:
      'Sa sve četiri opruži jednu ruku i suprotnu nogu. Drži karlicu ravno i promeni stranu.',
  },
  '6c990db8-35f4-4a2d-a05f-000000000043': {
    name: 'Kopenhaški bočni plank',
    instructions:
      'Osloni gornje koleno ili stopalo na klupu, a podlakticu na pod. Podigni kukove i zadrži položaj, pa promeni stranu.',
  },
  '6c990db8-35f4-4a2d-a05f-000000000044': {
    name: 'Izdržaj uza zid',
    instructions:
      'Klizi niz zid dok kolena ne budu udobno savijena. Zadrži položaj sa stopalima ravno na podu i leđima uz zid.',
  },
  '6c990db8-35f4-4a2d-a05f-000000000045': {
    name: 'Glute bridge na jednoj nozi',
    instructions:
      'Osloni jedno stopalo i podigni drugo. Podigni kukove bez rotiranja karlice, pa se spusti i promeni stranu.',
  },
  '6c990db8-35f4-4a2d-a05f-000000000046': {
    name: 'Pregib zadnje lože na klizačima',
    instructions:
      'Lezi sa petama na klizačima i podigni kukove. Privuci pete, pa ih odgurni uz mirnu karlicu.',
  },
  // Functional strength and power
  '6c990db8-35f4-4a2d-a05f-000000000047': {
    name: 'Guranje sanki',
    instructions:
      'Nagni se na ručke ispruženih ruku i guraj sanke kratkim koracima. Upiši opterećenje i distancu.',
  },
  '6c990db8-35f4-4a2d-a05f-000000000048': {
    name: 'Vučenje sanki hodom unazad',
    instructions:
      'Okreni se ka sankama i zategni trake. Hodaj unazad kontrolisano i upiši opterećenje i distancu.',
  },
  '6c990db8-35f4-4a2d-a05f-000000000049': {
    name: 'Povlačenje sanki užetom',
    instructions:
      'Zauzmi stabilan stav i privlači sanke naizmeničnim povlačenjem užeta. Upiši opterećenje i put koji su sanke prešle.',
  },
  '6c990db8-35f4-4a2d-a05f-00000000004a': {
    name: 'Nošenje vreće u zagrljaju',
    instructions:
      'Privij vreću visoko uz trup i hodaj ravnomernim koracima. Upiši težinu vreće i distancu.',
  },
  '6c990db8-35f4-4a2d-a05f-00000000004b': {
    name: 'Podizanje vreće sa poda na rame',
    instructions:
      'Podigni vreću sa poda na butine, pa opruži kukove i prebaci je na jedno rame. Spusti je kontrolisano.',
  },
  '6c990db8-35f4-4a2d-a05f-00000000004c': {
    name: 'Nošenje kettlebella ispred ramena',
    instructions:
      'Drži kettlebell ispred ramena u rack položaju. Hodaj uspravno i ravnomerno, uz miran trup.',
  },
  '6c990db8-35f4-4a2d-a05f-00000000004d': {
    name: 'Nošenje kettlebella iznad glave',
    instructions:
      'Drži kettlebell iznad ramena sa ispruženom rukom. Hodaj polako i zadrži rebra iznad karlice.',
  },
  '6c990db8-35f4-4a2d-a05f-00000000004e': {
    name: 'Zamah kettlebellom jednom rukom',
    instructions:
      'Zabaci kettlebell između nogu i opruži kukove da zamahneš napred. Drži ramena poravnata.',
  },
  '6c990db8-35f4-4a2d-a05f-00000000004f': {
    name: 'Nabačaj kettlebella',
    instructions:
      'Pokreni pokret kukovima i vodi kettlebell uz telo. Provedi šaku oko drške tako da se teg smiri ispred ramena.',
  },
  '6c990db8-35f4-4a2d-a05f-000000000050': {
    name: 'Strogi potisak kettlebellom',
    instructions:
      'Počni sa kettlebellom ispred ramena. Potisni ga iznad glave bez savijanja kolena, pa ga vrati ispred ramena.',
  },
  '6c990db8-35f4-4a2d-a05f-000000000051': {
    name: 'Trzaj kettlebellom',
    instructions:
      'Ispravi se iz pregiba u kukovima i vodi kettlebell nagore uz telo. Provuci šaku kroz dršku i završi sa tegom iznad glave.',
  },
  '6c990db8-35f4-4a2d-a05f-000000000052': {
    name: 'Vetrenjača sa kettlebellom',
    instructions:
      'Drži kettlebell iznad glave i pomeri kukove u stranu. Klizi slobodnom rukom niz unutrašnju stranu noge dok teg ostaje iznad ramena.',
  },
  '6c990db8-35f4-4a2d-a05f-000000000053': {
    name: 'Čučanj i potisak bučicama',
    instructions:
      'Čučni sa bučicama kod ramena. Dok ustaješ, iskoristi pokret nogu da obe bučice potisneš iznad glave.',
  },
  '6c990db8-35f4-4a2d-a05f-000000000054': {
    name: 'Trzaj bučicom',
    instructions:
      'Odgurni se nogama i opruži kukove da podigneš jednu bučicu sa poda. Vodi je uz telo i prihvati iznad glave.',
  },
  '6c990db8-35f4-4a2d-a05f-000000000055': {
    name: 'Veslanje bučicama iz planka',
    instructions:
      'Koristi stabilne bučice i raširi stopala u planku. Povuci jednu bučicu dok grudi i kukovi ostaju okrenuti ka podu.',
  },
  '6c990db8-35f4-4a2d-a05f-000000000056': {
    name: 'Čučanj i potisak šipkom',
    instructions:
      'Izvedi prednji čučanj sa šipkom na ramenima. Ustani i prenesi zamah iz nogu na potisak iznad glave.',
  },
  '6c990db8-35f4-4a2d-a05f-000000000057': {
    name: 'Nabačaj u duboki čučanj',
    instructions:
      'Podigni šipku sa poda i opruži kukove. Podvuci se pod šipku u prednji čučanj i ustani.',
  },
  '6c990db8-35f4-4a2d-a05f-000000000058': {
    name: 'Trzaj šipkom u polučučanj',
    instructions:
      'Uhvati šipku široko i potisni pod nogama. Prihvati je iznad glave u plitkom čučnju i uspravi se.',
  },
  '6c990db8-35f4-4a2d-a05f-000000000059': {
    name: 'Čučanj sa šipkom iznad glave',
    instructions:
      'Drži šipku iznad glave širokim hvatom i ispruženim rukama. Čučni tako da šipka ostane iznad sredine stopala i ustani bez savijanja ruku.',
  },
  '6c990db8-35f4-4a2d-a05f-00000000005a': {
    name: 'Izbačaj u raskorak',
    instructions:
      'Iz prednjeg položaja blago savij kolena, potisni šipku iznad glave i prihvati je u raskoraku. Vrati stopala kontrolisano.',
  },
  '6c990db8-35f4-4a2d-a05f-00000000005b': {
    name: 'Bacanje medicinke u zid iz čučnja',
    instructions:
      'Čučni držeći medicinku kod grudi. Ustani i baci je ka meti na zidu, pa je uhvati i pripremi se za sledeće ponavljanje.',
  },
  '6c990db8-35f4-4a2d-a05f-00000000005c': {
    name: 'Bacanje medicinke o pod',
    instructions:
      'Podigni medicinku koja ne odskače iznad glave i snažno je baci o pod. Savij kukove i kolena da je podigneš.',
  },
  '6c990db8-35f4-4a2d-a05f-00000000005d': {
    name: 'Rotaciono bacanje medicinke u zid',
    instructions:
      'Stani bočno uz zid pogodan za bacanje. Okreni stopala i kukove i baci medicinku preko tela u zid.',
  },
  '6c990db8-35f4-4a2d-a05f-00000000005e': {
    name: 'Skok udalj iz mesta',
    instructions:
      'Blago savij kukove, zamahni rukama i skoči napred sa obe noge. Meko doskoči i namesti se pre novog skoka.',
  },
  '6c990db8-35f4-4a2d-a05f-00000000005f': {
    name: 'Bočni klizački skok',
    instructions:
      'Skoči bočno sa jedne noge na drugu. Stabilizuj doskok pre nego što se odgurneš u suprotnom smeru.',
  },
  '6c990db8-35f4-4a2d-a05f-000000000060': {
    name: 'Kozački čučanj',
    instructions:
      'Stani široko i spusti se ka jednoj peti dok druga noga ostaje ispružena. Vrati se u sredinu i promeni stranu.',
  },
  '6c990db8-35f4-4a2d-a05f-000000000061': {
    name: 'Bočni hod sa mini lastikom',
    instructions:
      'Stavi zatvorenu lastiku iznad kolena. Pravi kontrolisane bočne korake i drži lastiku zategnutu.',
  },
  '6c990db8-35f4-4a2d-a05f-000000000062': {
    name: 'Podizanje na prste na jednoj nozi',
    instructions:
      'Osloni prednji deo jednog stopala na stepenik i pridržavaj se radi ravnoteže. Podigni i spusti petu u opsegu koji kontrolišeš.',
  },
  // Conditioning
  '6c990db8-35f4-4a2d-a05f-000000000063': {
    name: 'Trčanje sa okretima između oznaka',
    instructions:
      'Trči između dve označene linije i uspori pred svaki okret. Upiši ukupnu distancu i vreme.',
  },
  '6c990db8-35f4-4a2d-a05f-000000000064': {
    name: 'Medveđe puzanje',
    instructions:
      'Drži kolena tik iznad poda. Pomeraj suprotnu šaku i stopalo zajedno kratkim, kontrolisanim koracima.',
  },
  '6c990db8-35f4-4a2d-a05f-000000000065': {
    name: 'Hodanje na traci pod nagibom',
    instructions:
      'Podesi nagib i brzinu za ravnomeran hod. Upiši vreme i distancu sa trake.',
  },
  '6c990db8-35f4-4a2d-a05f-000000000066': {
    name: 'Dvostruki prolaz vijače',
    instructions:
      'Skoči dovoljno visoko da vijača dvaput prođe ispod stopala. Okreći je brzo iz ručnih zglobova i doskoči meko.',
  },
  '6c990db8-35f4-4a2d-a05f-000000000067': {
    name: 'Skok sa raširenim rukama i nogama',
    instructions:
      'Skoči u raskorak dok podižeš ruke, pa doskoči sa spojenim stopalima dok ih spuštaš.',
  },
  // Mobility
  '6c990db8-35f4-4a2d-a05f-000000000068': {
    name: 'Klizanje rukama uza zid',
    instructions:
      'Stani leđima blizu zida. Klizi podlakticama nagore u udobnom opsegu bez izbacivanja rebara.',
  },
  '6c990db8-35f4-4a2d-a05f-000000000069': {
    name: 'Istezanje aduktora pomeranjem kukova unazad',
    instructions:
      'Počni na sve četiri i ispruži jednu nogu u stranu. Pomeraj kukove polako napred i nazad, pa promeni stranu.',
  },
  '6c990db8-35f4-4a2d-a05f-00000000006a': {
    name: 'Promena položaja kukova 90/90',
    instructions:
      'Sedi sa savijenim kolenima i okreni oba kolena na jednu pa na drugu stranu držeći trup uspravno.',
  },
  '6c990db8-35f4-4a2d-a05f-00000000006b': {
    name: 'Istezanje lista uza zid',
    instructions:
      'Postavi jedno stopalo iza sebe i drži petu na podu dok se naginješ ka zidu. Zadrži položaj, pa promeni nogu.',
  },
  '6c990db8-35f4-4a2d-a05f-00000000006c': {
    name: 'Istezanje latova na klupi',
    instructions:
      'Klekni sa laktovima na klupi i pomeri kukove nazad. Diši dok osećaš blago istezanje duž bokova.',
  },
  '6c990db8-35f4-4a2d-a05f-00000000006d': {
    name: 'Roler za grudni deo kičme',
    instructions:
      'Postavi roler ispod gornjih leđa i podupri glavu. Rolaj gornja leđa blagim, kratkim pokretima.',
  },
}

const MUSCLE: Record<string, string> = {
  quads: 'kvadriceps',
  glutes: 'gluteusi',
  hamstrings: 'zadnja loža',
  core: 'core',
  chest: 'grudi',
  triceps: 'triceps',
  shoulders: 'ramena',
  back: 'leđa',
  lats: 'latovi',
  biceps: 'biceps',
  'upper back': 'gornja leđa',
  'lower back': 'donja leđa',
  'full body': 'celo telo',
  calves: 'listovi',
  spine: 'kičma',
  'hip flexors': 'pregibači kuka',
  'thoracic spine': 'torakalna kičma',
  traps: 'trapez',
  legs: 'noge',
  'rear delts': 'zadnje delte',
  forearms: 'podlaktice',
  abs: 'trbušnjaci',
  adductors: 'aduktori',
  obliques: 'kosi trbušni',
  hips: 'kukovi',
  wrists: 'zglobovi',
  grip: 'stisak',
  ankles: 'članci',
  'rotator cuff': 'rotatorna manžetna',
  arms: 'ruke',
}

const EQUIPMENT: Record<string, string> = {
  barbell: 'šipka',
  rack: 'rack',
  bench: 'klupa',
  'pull-up bar': 'vratilo',
  dumbbells: 'bučice',
  treadmill: 'traka',
  'stationary bike': 'sobni bicikl',
  rower: 'sprava za veslanje',
  'jump rope': 'vijača',
  mat: 'podloga',
  'trap bar': 'trap bar',
  plates: 'diskovi',
  box: 'kutija',
  'incline bench': 'kosa klupa',
  'decline bench': 'decline klupa',
  landmine: 'landmine',
  step: 'stepenik',
  kettlebell: 'kettlebell',
  kettlebells: 'kettlebelli',
  'leg press': 'leg press',
  'hack squat': 'hack squat',
  'leg extension': 'ekstenzija nogu',
  'leg curl': 'pregib nogu',
  'calf machine': 'sprava za listove',
  machine: 'mašina',
  'pec deck': 'pec deck',
  cable: 'sajla',
  rope: 'uže',
  'dip bars': 'razboj',
  bodyweight: 'sopstvena težina',
  bar: 'vratilo',
  rings: 'karike',
  trx: 'TRX',
  'partner or Nordic bench': 'partner ili nordijska klupa',
  none: 'bez opreme',
  elliptical: 'eliptik',
  'stair machine': 'sprava za stepenice',
  'air bike': 'air bike',
  SkiErg: 'SkiErg',
  pool: 'bazen',
  bicycle: 'bicikl',
  'battle ropes': 'battle ropes',
  'bench or wall': 'klupa ili zid',
  'band or stick': 'lastika ili štap',
  band: 'lastika',
  doorway: 'vrata',
  'foam roller': 'roler',
  'smith machine': 'Smith sprava',
  'back extension bench': 'klupa za ekstenziju leđa',
  GHD: 'GHD sprava',
  'ankle strap': 'traka za članak',
  'EZ bar': 'EZ šipka',
  'preacher bench': 'Skot klupa',
  'safety squat bar': 'safety bar šipka',
  'ab wheel': 'točkić za trbušnjake',
  wall: 'zid',
  sliders: 'klizači',
  sled: 'sanke',
  strap: 'traka',
  sandbag: 'vreća sa peskom',
  'medicine ball': 'medicinka',
  'slam ball': 'medicinka bez odskoka',
  cones: 'čunjevi',
}

const TENDON_SITES: Record<string, string> = {
  'Knee L': 'checkin.siteKneeL',
  'Knee R': 'checkin.siteKneeR',
  'Shoulder L': 'checkin.siteShoulderL',
  'Shoulder R': 'checkin.siteShoulderR',
  'Elbow L': 'checkin.siteElbowL',
  'Elbow R': 'checkin.siteElbowR',
  'Achilles L': 'checkin.siteAchillesL',
  'Achilles R': 'checkin.siteAchillesR',
  'Wrist L': 'checkin.siteWristL',
  'Wrist R': 'checkin.siteWristR',
  Hip: 'checkin.siteHip',
  'Lower back': 'checkin.siteLowerBack',
}

const NAME_TO_ID = new Map(
  Object.entries(SR_EXERCISES).map(([id, copy]) => [copy.name.toLowerCase(), id]),
)

export function displayExerciseName(
  exercise: { id?: string | null; owner_id?: string | null; name: string },
  locale: Locale = currentLocale(),
): string {
  if (locale !== 'sr') return exercise.name
  if (exercise.owner_id) return exercise.name
  const byId = exercise.id ? SR_EXERCISES[exercise.id] : undefined
  if (byId?.name) return byId.name
  return exercise.name
}

export function displayExerciseInstructions(
  exercise: { id?: string | null; owner_id?: string | null; instructions: string | null },
  locale: Locale = currentLocale(),
): string | null {
  if (locale !== 'sr' || exercise.owner_id) return exercise.instructions
  const byId = exercise.id ? SR_EXERCISES[exercise.id] : undefined
  return byId?.instructions ?? exercise.instructions
}

export function displaySnapshotName(
  name: string,
  exerciseId: string | null | undefined,
  locale: Locale = currentLocale(),
): string {
  if (locale !== 'sr') return name
  if (exerciseId && SR_EXERCISES[exerciseId]?.name) return SR_EXERCISES[exerciseId].name
  return name
}

export function exerciseMatchesQuery(
  exercise: { id: string; owner_id: string | null; name: string },
  needle: string,
): boolean {
  if (needle === '') return true
  const q = needle.toLowerCase()
  if (exercise.name.toLowerCase().includes(q)) return true
  const srName = SR_EXERCISES[exercise.id]?.name
  return Boolean(srName && srName.toLowerCase().includes(q))
}

export function displayTag(tag: string, locale: Locale = currentLocale()): string {
  if (locale !== 'sr') return tag
  return MUSCLE[tag] ?? EQUIPMENT[tag] ?? tag
}

export function displayTags(tags: string[], locale: Locale = currentLocale()): string {
  return tags.map((tag) => displayTag(tag, locale)).join(', ')
}

export function displayTendonSite(site: string, locale: Locale = currentLocale()): string {
  if (locale !== 'sr') return site
  const key = TENDON_SITES[site]
  return key ? t(key as 'checkin.siteKneeL', undefined, locale) : site
}

export function tendonSiteValue(label: string): string {
  const lower = label.toLowerCase()
  for (const [stored, key] of Object.entries(TENDON_SITES)) {
    if (stored.toLowerCase() === lower) return stored
    if (t(key as 'checkin.siteKneeL', undefined, 'sr').toLowerCase() === lower) return stored
  }
  return label
}

export function translatedNameIds(): string[] {
  return Object.keys(SR_EXERCISES)
}

export { NAME_TO_ID }
