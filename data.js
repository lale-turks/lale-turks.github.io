// data.js: cursusinhoud. 26 weken × ±4 uur, van nul naar ERK A2.
// Woorden: "turks|nederlands" gescheiden door ';'. Alternatieven in het Turks met ' / '.

const FASES = [
  { n: 1, name: 'Fase 1 · Basis', lvl: 'A1.1', weeks: [1, 6] },
  { n: 2, name: 'Fase 2 · Dagelijks leven', lvl: 'A1.2', weeks: [7, 12] },
  { n: 3, name: 'Fase 3 · Verleden en toekomst', lvl: 'A2.1', weeks: [13, 18] },
  { n: 4, name: 'Fase 4 · Vlot meepraten', lvl: 'A2.2', weeks: [19, 26] }
];

// Weekplan van ±240 minuten
const PLAN = [
  { k: 'les', name: 'Uitleg lezen en voorbeelden beluisteren', min: 40 },
  { k: 'woorden', name: 'Nieuwe woorden leren (80% beheerst)', min: 50 },
  { k: 'drill', name: 'Grammatica-oefeningen (30 goed)', min: 40 },
  { k: 'dialoog', name: 'Dialoog luisteren en rollen naspreken', min: 30 },
  { k: 'spreken', name: 'Spreekoefening (10 zinnen)', min: 30 },
  { k: 'gesprek', name: 'Gesprek of schrijfopdracht met de tutor', min: 30 },
  { k: 'herhaal', name: 'Herhalen en cijfers (dagelijks 5 min.)', min: 20 }
];

const DRILL_INFO = {
  listen: 'Luisteren en typen',
  cop: 'Zijn: -(y)ım, -sın …',
  mi: 'Vraagpartikel mi',
  num100: 'Getallen tot 100',
  num1000: 'Getallen tot 10.000',
  numbig: 'Grote getallen en jaartallen',
  pl: 'Meervoud -ler/-lar',
  p1s: 'Mijn …: -(ı)m',
  poss: 'Bezittelijke achtervoegsels',
  loc: 'Locatief -de/-da (in, op, bij)',
  dat: 'Datief -(y)e/-(y)a (naar)',
  abl: 'Ablatief -den/-dan (van, uit)',
  acc: 'Accusatief -(y)ı (lijdend voorwerp)',
  gen: 'Genitief -(n)ın (van)',
  izafet: 'Bezitsconstructie: Ahmet\'in arabası',
  prog: 'Tegenwoordige tijd -iyor',
  progneg: '-iyor ontkennend',
  progq: '-iyor vragend',
  clock: 'Hoe laat is het?',
  clockat: 'Hoe laat? (om … uur)',
  price: 'Prijzen in lira',
  past: 'Verleden tijd -di',
  pastneg: 'Verleden tijd ontkennend/vragend',
  date: 'Datums',
  fut: 'Toekomende tijd -(y)ecek',
  imp: 'Gebiedende wijs',
  aor: 'Onbepaalde tijd (geniş zaman)',
  aorneg: 'Geniş zaman ontkennend',
  abil: 'Kunnen: -ebil-',
  meli: 'Moeten: -meli',
  agri: 'Pijn: başım ağrıyor',
  li: 'Met/zonder: -li / -siz',
  ile: 'Met (samen): -(y)le',
  inf: 'Infinitief: yüzmeyi seviyorum',
  ord: 'Rangtelwoorden'
};

const LESSONS = [
// ───────────────────────── FASE 1 ─────────────────────────
{ n: 1, title: 'Merhaba!', sub: 'Groeten, alfabet en uitspraak',
  goal: 'Je groet, bedankt en stelt je kort voor, en je spreekt alle Turkse letters goed uit.',
  grammar: `
<p>Turks wordt geschreven met het Latijnse alfabet (sinds 1928). Elke letter heeft één vaste klank: wat je leest, zeg je. Er zijn 29 letters; <b>q, w</b> en <b>x</b> bestaan niet.</p>
<h4>Letters die anders zijn dan in het Nederlands</h4>
<table class="g"><tr><th>Letter</th><th>Klank</th><th>Voorbeeld</th></tr>
<tr><td>c</td><td>dzj, als in <i>jeans</i></td><td say>cami</td></tr>
<tr><td>ç</td><td>tsj, als in <i>tjilpen</i></td><td say>çay</td></tr>
<tr><td>ş</td><td>sj, als in <i>sjaal</i></td><td say>şehir</td></tr>
<tr><td>ğ</td><td>zachte g: verlengt de klinker ervoor, wordt nauwelijks uitgesproken</td><td say>dağ</td></tr>
<tr><td>ı</td><td>i zonder punt: doffe klank als de e in <i>de</i></td><td say>ılık</td></tr>
<tr><td>i / İ</td><td>i als in <i>dier</i> (hoofdletter mét punt)</td><td say>iyi</td></tr>
<tr><td>ö</td><td>als eu in <i>neus</i></td><td say>göz</td></tr>
<tr><td>ü</td><td>als uu in <i>muur</i></td><td say>üç</td></tr>
<tr><td>u</td><td>als oe in <i>boek</i></td><td say>su</td></tr>
<tr><td>e</td><td>als è in <i>bed</i></td><td say>ev</td></tr>
<tr><td>j</td><td>als j in <i>journaal</i> (zj)</td><td say>jeton</td></tr>
<tr><td>y</td><td>als j in <i>ja</i></td><td say>yok</td></tr>
<tr><td>v</td><td>tussen v en w in</td><td say>var</td></tr>
<tr><td>h</td><td>altijd hoorbaar</td><td say>hayır</td></tr>
<tr><td>r</td><td>tongpunt-r; aan het eind van een woord licht sissend</td><td say>bir</td></tr></table>
<h4>Klemtoon</h4>
<p>Meestal ligt de klemtoon op de <b>laatste lettergreep</b>: <span say>merhaba</span>, <span say>teşekkürler</span>. Uitzonderingen zijn veel plaatsnamen (<span say>İstanbul</span>, <span say>Ankara</span>) en woorden als <span say>lütfen</span> en <span say>nasılsın</span>.</p>
<h4>Jij of u?</h4>
<p><b>sen</b> (jij) gebruik je bij vrienden, kinderen en familie van je eigen leeftijd. <b>siz</b> (u) bij onbekenden, collega's en oudere familieleden. Bij je schoonouders is <b>siz</b> de veilige keuze, tot zij iets anders laten merken.</p>
<h4>Klinkers: voor en achter</h4>
<p>Turks deelt klinkers in twee groepen in. Dat is de basis van bijna alle grammatica vanaf les 2:</p>
<table class="g"><tr><th></th><th>Niet-rond</th><th>Rond</th></tr>
<tr><td>Achter (dik)</td><td>a, ı</td><td>o, u</td></tr>
<tr><td>Voor (dun)</td><td>e, i</td><td>ö, ü</td></tr></table>`,
  ex: [['Merhaba, nasılsınız?', 'Hallo, hoe gaat het met u?'], ['İyiyim, teşekkür ederim.', 'Goed, dank u.'], ['Memnun oldum.', 'Aangenaam.'], ['Anlamadım, tekrar lütfen.', 'Ik begrijp het niet, nog een keer alstublieft.']],
  words: 'merhaba|hallo;selam|hoi;günaydın|goedemorgen;iyi günler|goedendag;iyi akşamlar|goedenavond;iyi geceler|welterusten;hoşça kal|dag (zegt wie vertrekt, tegen jij);hoşça kalın|dag (zegt wie vertrekt, tegen u);güle güle|dag (zegt wie blijft);görüşürüz|tot ziens;evet|ja;hayır|nee;tamam|oké;teşekkürler|bedankt;teşekkür ederim|dank u wel;sağ ol|dank je;rica ederim|graag gedaan;lütfen|alstublieft (bij een verzoek);buyurun|alstublieft (bij aanbieden) / zegt u het maar;özür dilerim|het spijt me;affedersiniz|neemt u mij niet kwalijk;nasılsın|hoe gaat het met je;nasılsınız|hoe gaat het met u;iyiyim|het gaat goed met me;ben de|ik ook;çok|heel / veel;memnun oldum|aangenaam;adın ne|hoe heet je;adım|mijn naam is;hoş geldiniz|welkom;hoş bulduk|fijn hier te zijn (antwoord op welkom);anlamadım|ik begrijp het niet;tekrar|nog eens;yavaş|langzaam',
  phrases: [['Adım Daan.', 'Mijn naam is Daan.'], ['Biraz yavaş konuşur musunuz?', 'Kunt u wat langzamer praten?'], ['Hoş geldiniz!', 'Welkom!'], ['Hoş bulduk!', 'Fijn hier te zijn!'], ['Teşekkür ederim, çok iyiyim.', 'Dank u, het gaat heel goed.'], ['Özür dilerim, anlamadım.', 'Sorry, ik begrijp het niet.'], ['Güle güle!', 'Dag! (tegen wie vertrekt)'], ['İyi akşamlar!', 'Goedenavond!']],
  dialog: [['Daan', 'Merhaba!', 'Hallo!'], ['Elif', 'Merhaba! Nasılsınız?', 'Hallo! Hoe gaat het met u?'], ['Daan', 'İyiyim, teşekkür ederim. Siz nasılsınız?', 'Goed, dank u. Hoe gaat het met u?'], ['Elif', 'Ben de iyiyim, sağ olun. Adınız ne?', 'Met mij ook goed, dank u. Hoe heet u?'], ['Daan', 'Adım Daan. Sizin adınız ne?', 'Mijn naam is Daan. Hoe heet u?'], ['Elif', 'Benim adım Elif. Memnun oldum.', 'Ik heet Elif. Aangenaam.'], ['Daan', 'Ben de memnun oldum.', 'Insgelijks.'], ['Elif', 'Görüşürüz, iyi günler!', 'Tot ziens, fijne dag!']],
  drills: ['listen'],
  chat: { t: 'Eerste kennismaking', role: 'Elif, een vriendelijke collega op een receptie in Istanbul', s: 'Je ontmoet de cursist voor het eerst. Groet, vraag hoe het gaat en hoe hij heet. Gebruik alleen groeten en heel korte zinnen.' },
  write: 'Schrijf een begroeting aan een nieuwe Turkse collega: groet, zeg je naam en zeg dat je het aangenaam vindt (3 zinnen).' },

{ n: 2, title: 'Ben Hollandalıyım', sub: 'Wie ben je? Zijn, klinkerharmonie',
  goal: 'Je zegt wie je bent, waar je vandaan komt, wat je doet en hoe je je voelt.',
  grammar: `
<h4>Persoonlijke voornaamwoorden</h4>
<table class="g"><tr><td say>ben</td><td>ik</td><td say>biz</td><td>wij</td></tr><tr><td say>sen</td><td>jij</td><td say>siz</td><td>jullie / u</td></tr><tr><td say>o</td><td>hij / zij / het</td><td say>onlar</td><td>zij</td></tr></table>
<p>Het voornaamwoord laat je meestal weg: de uitgang zegt al wie het is.</p>
<h4>Kleine klinkerharmonie (2 vormen)</h4>
<p>Is de laatste klinker van het woord <b>a, ı, o, u</b>, dan krijgt het achtervoegsel een <b>a</b>. Is hij <b>e, i, ö, ü</b>, dan een <b>e</b>. Voorbeeld meervoud: <span say>evler</span> (huizen), <span say>kitaplar</span> (boeken).</p>
<h4>Grote klinkerharmonie (4 vormen)</h4>
<table class="g"><tr><th>Laatste klinker</th><th>Achtervoegsel krijgt</th></tr><tr><td>a, ı</td><td>ı</td></tr><tr><td>e, i</td><td>i</td></tr><tr><td>o, u</td><td>u</td></tr><tr><td>ö, ü</td><td>ü</td></tr></table>
<h4>'Zijn' is een achtervoegsel</h4>
<p>Turks heeft geen los werkwoord voor 'zijn'. Je plakt een uitgang (met grote harmonie) achter het naamwoord. Eindigt het woord op een klinker, dan komt er bij ik en wij een <b>y</b> tussen.</p>
<table class="g"><tr><th></th><th>öğretmen (leraar)</th><th>yorgun (moe)</th><th>Hollandalı</th></tr>
<tr><td>ben</td><td say>öğretmenim</td><td say>yorgunum</td><td say>Hollandalıyım</td></tr>
<tr><td>sen</td><td say>öğretmensin</td><td say>yorgunsun</td><td say>Hollandalısın</td></tr>
<tr><td>o</td><td say>öğretmen</td><td say>yorgun</td><td say>Hollandalı</td></tr>
<tr><td>biz</td><td say>öğretmeniz</td><td say>yorgunuz</td><td say>Hollandalıyız</td></tr>
<tr><td>siz</td><td say>öğretmensiniz</td><td say>yorgunsunuz</td><td say>Hollandalısınız</td></tr>
<tr><td>onlar</td><td say>öğretmenler</td><td say>yorgunlar</td><td say>Hollandalılar</td></tr></table>
<h4>Niet zijn: değil</h4>
<p><b>değil</b> krijgt zelf de uitgang: <span say>Türk değilim</span> (ik ben geen Turk), <span say>yorgun değiliz</span> (we zijn niet moe).</p>
<h4>Afkomst: -lı / -li / -lu / -lü</h4>
<p>Achter een plaats of land betekent dit 'iemand uit': <span say>İzmirli</span>, <span say>İstanbullu</span>, <span say>Hollandalı</span>. Vraag: <span say>Nerelisiniz?</span> (Waar komt u vandaan?)</p>
<p class="note">Hoofdletter-İ en kleine ı zijn verschillende letters: İstanbul, maar ılık.</p>`,
  ex: [['Ben mühendisim.', 'Ik ben ingenieur.'], ['Biz Hollandalıyız.', 'Wij zijn Nederlanders.'], ['O avukat değil, doktor.', 'Zij is geen advocaat, (ze is) dokter.'], ['Bugün çok yorgunum.', 'Ik ben vandaag erg moe.']],
  words: 'ben|ik;sen|jij;o|hij / zij / het;biz|wij;siz|jullie / u;onlar|zij (meervoud);Hollanda|Nederland;Hollandalı|Nederlander;Türkiye|Turkije;Türk|Turk / Turks;Belçika|België;Almanya|Duitsland;nereli|waar vandaan (afkomst);öğretmen|leraar;öğrenci|leerling / student;mühendis|ingenieur;doktor|dokter;avukat|advocaat;müdür|manager / directeur;meslek|beroep;evli|getrouwd;bekar|ongetrouwd;mutlu|blij / gelukkig;yorgun|moe;hasta|ziek;meşgul|druk bezig;değil|niet (bij naamwoord);kim|wie;burada|hier;orada|daar;Türkçe|Turks (de taal);Felemenkçe / Hollandaca|Nederlands (de taal);İngilizce|Engels (de taal);biraz|een beetje;ya siz|en u?',
  phrases: [['Nerelisiniz?', 'Waar komt u vandaan?'], ['Hollandalıyım, Amsterdamlıyım.', 'Ik ben Nederlander, uit Amsterdam.'], ['Mesleğiniz ne?', 'Wat is uw beroep?'], ['Mühendisim.', 'Ik ben ingenieur.'], ['Evli misiniz?', 'Bent u getrouwd?'], ['Evet, evliyim. Eşim Türk.', 'Ja, ik ben getrouwd. Mijn partner is Turks.'], ['Türk değilim ama biraz Türkçe biliyorum.', 'Ik ben geen Turk, maar ik ken een beetje Turks.'], ['Bugün çok meşgulüm.', 'Ik heb het vandaag erg druk.']],
  dialog: [['Daan', 'Merhaba, ben Daan.', 'Hallo, ik ben Daan.'], ['Ayşe', 'Merhaba Daan Bey, ben Ayşe. Memnun oldum.', 'Hallo meneer Daan, ik ben Ayşe. Aangenaam.'], ['Daan', 'Ben de memnun oldum.', 'Insgelijks.'], ['Ayşe', 'Nerelisiniz?', 'Waar komt u vandaan?'], ['Daan', 'Hollandalıyım. Ya siz?', 'Ik ben Nederlander. En u?'], ['Ayşe', 'Ben Türküm, İzmirliyim. Mesleğiniz ne?', 'Ik ben Turks, uit İzmir. Wat is uw beroep?'], ['Daan', 'Mühendisim. Siz?', 'Ik ben ingenieur. En u?'], ['Ayşe', 'Ben avukatım. Türkçeniz çok güzel!', 'Ik ben advocaat. Uw Turks is heel goed!'], ['Daan', 'Teşekkür ederim, ama ben hâlâ öğrenciyim.', 'Dank u, maar ik ben nog steeds leerling.']],
  drills: ['cop', 'listen'],
  chat: { t: 'Zakelijke kennismaking', role: 'Ayşe, een advocaat uit İzmir, op een netwerkborrel', s: 'Vraag waar de cursist vandaan komt, wat zijn beroep is en of hij getrouwd is. Vertel kort over jezelf.' },
  write: 'Stel jezelf voor in 4–5 zinnen: naam, land, stad, beroep, getrouwd of niet, en hoe je je vandaag voelt.' },

{ n: 3, title: 'Kaç?', sub: 'Getallen tot 100 en vragen stellen',
  goal: 'Je telt tot honderd, zegt je leeftijd en telefoonnummer, en stelt ja/nee-vragen.',
  grammar: `
<h4>Getallen 0–100</h4>
<table class="g"><tr><td>0 <span say>sıfır</span></td><td>1 <span say>bir</span></td><td>2 <span say>iki</span></td><td>3 <span say>üç</span></td></tr><tr><td>4 <span say>dört</span></td><td>5 <span say>beş</span></td><td>6 <span say>altı</span></td><td>7 <span say>yedi</span></td></tr><tr><td>8 <span say>sekiz</span></td><td>9 <span say>dokuz</span></td><td>10 <span say>on</span></td><td>20 <span say>yirmi</span></td></tr><tr><td>30 <span say>otuz</span></td><td>40 <span say>kırk</span></td><td>50 <span say>elli</span></td><td>60 <span say>altmış</span></td></tr><tr><td>70 <span say>yetmiş</span></td><td>80 <span say>seksen</span></td><td>90 <span say>doksan</span></td><td>100 <span say>yüz</span></td></tr></table>
<p>Je bouwt getallen op van groot naar klein, zonder 'en': 35 = <span say>otuz beş</span>, 78 = <span say>yetmiş sekiz</span>. Dat is makkelijker dan in het Nederlands!</p>
<p>Na een getal blijft het zelfstandig naamwoord <b>enkelvoud</b>: <span say>iki çay</span> (twee thee), <span say>beş kardeş</span> (vijf broers en zussen).</p>
<h4>Ja/nee-vragen: mi</h4>
<p>Het vraagpartikel <b>mi</b> schrijf je los, maar het volgt de grote harmonie: <b>mı, mi, mu, mü</b>. Het staat achter het woord waar de vraag om draait.</p>
<table class="g"><tr><td say>Türk mü?</td><td>Is hij Turks?</td></tr><tr><td say>Evli mi?</td><td>Is ze getrouwd?</td></tr><tr><td say>Yorgun musun?</td><td>Ben je moe?</td></tr><tr><td say>Hollandalı mısınız?</td><td>Bent u Nederlander?</td></tr></table>
<p>Met 'zijn' komt de persoonsuitgang achter mi: <b>mi-yim, mi-sin, mi, mi-yiz, mi-siniz</b>.</p>
<h4>Var en yok</h4>
<p><span say>var</span> = er is / er zijn, <span say>yok</span> = er is niet / geen. <span say>Çay var mı?</span> Is er thee? <span say>Hayır, çay yok.</span></p>
<h4>Vraagwoorden</h4>
<p><b>kaç</b> (hoeveel), <b>ne</b> (wat), <b>kim</b> (wie), <b>nerede</b> (waar), <b>ne zaman</b> (wanneer), <b>neden</b> (waarom), <b>nasıl</b> (hoe), <b>hangi</b> (welk). Een vraagwoord en mi gebruik je nooit samen.</p>
<p>Leeftijd: <span say>Kaç yaşındasınız?</span> → <span say>Otuz beş yaşındayım.</span></p>`,
  ex: [['Kaç yaşındasın?', 'Hoe oud ben je?'], ['Kırk iki yaşındayım.', 'Ik ben 42.'], ['Telefon numaranız kaç?', 'Wat is uw telefoonnummer?'], ['Burada otel var mı?', 'Is hier een hotel?']],
  words: 'sıfır|nul;bir|een;iki|twee;üç|drie;dört|vier;beş|vijf;altı|zes;yedi|zeven;sekiz|acht;dokuz|negen;on|tien;yirmi|twintig;otuz|dertig;kırk|veertig;elli|vijftig;altmış|zestig;yetmiş|zeventig;seksen|tachtig;doksan|negentig;yüz|honderd;kaç|hoeveel;yaş|leeftijd;numara|nummer;telefon|telefoon;ne|wat;nerede|waar;ne zaman|wanneer;neden|waarom;nasıl|hoe;hangi|welk;var|er is / er zijn;yok|er is geen;tane|stuks;şeker|suiker / snoep;kişi|persoon',
  phrases: [['Kaç yaşındasınız?', 'Hoe oud bent u?'], ['Otuz sekiz yaşındayım.', 'Ik ben 38.'], ['Telefon numaranız kaç?', 'Wat is uw telefoonnummer?'], ['Sıfır beş yüz otuz iki…', 'Nul vijf drie twee …'], ['Çay var mı?', 'Is er thee?'], ['İki tane, lütfen.', 'Twee stuks, alstublieft.'], ['Kaç kişisiniz?', 'Met hoeveel personen bent u?'], ['Dört kişiyiz.', 'We zijn met z\'n vieren.']],
  dialog: [['Daan', 'Telefon numaranız kaç?', 'Wat is uw telefoonnummer?'], ['Kerem', 'Sıfır beş yüz otuz iki, dört yüz elli altı, yetmiş sekiz, doksan.', '0532 456 78 90.'], ['Daan', 'Pardon, tekrar lütfen. Yavaş yavaş.', 'Pardon, nog een keer alstublieft. Langzaam.'], ['Kerem', 'Tabii. Sıfır beş yüz otuz iki…', 'Natuurlijk. 0532 …'], ['Daan', 'Tamam, teşekkürler. Burada çay var mı?', 'Oké, bedankt. Is hier thee?'], ['Kerem', 'Evet, var. Kaç tane şeker?', 'Ja. Hoeveel suikerklontjes?'], ['Daan', 'İki tane, lütfen.', 'Twee, alstublieft.']],
  drills: ['num100', 'mi', 'cop'],
  chat: { t: 'Nummers uitwisselen', role: 'Kerem, een Turkse zakenpartner na een vergadering', s: 'Vraag het telefoonnummer en de leeftijd van de cursist, bied thee aan en vraag hoeveel suiker. Noem zelf ook getallen.' },
  write: 'Schrijf je telefoonnummer, je leeftijd en die van drie familieleden voluit in het Turks.' },

{ n: 4, title: 'Benim ailem', sub: 'Familie, meervoud en bezit',
  goal: 'Je vertelt over je (schoon)familie, zegt wie wie is en wat je hebt.',
  grammar: `
<h4>Meervoud: -ler / -lar</h4>
<p>Kleine harmonie: <span say>kardeşler</span>, <span say>çocuklar</span>, <span say>arabalar</span>. Na getallen en <b>çok</b> blijft het enkelvoud: <span say>üç çocuk</span>.</p>
<h4>Mijn, jouw, zijn: bezitsuitgangen</h4>
<table class="g"><tr><th></th><th>na medeklinker</th><th>ev (huis)</th><th>na klinker</th><th>anne</th></tr>
<tr><td>mijn</td><td>-(ı)m</td><td say>evim</td><td>-m</td><td say>annem</td></tr>
<tr><td>jouw</td><td>-(ı)n</td><td say>evin</td><td>-n</td><td say>annen</td></tr>
<tr><td>zijn/haar</td><td>-ı</td><td say>evi</td><td>-sı</td><td say>annesi</td></tr>
<tr><td>ons</td><td>-(ı)mız</td><td say>evimiz</td><td>-mız</td><td say>annemiz</td></tr>
<tr><td>jullie/uw</td><td>-(ı)nız</td><td say>eviniz</td><td>-nız</td><td say>anneniz</td></tr>
<tr><td>hun</td><td>-ları</td><td say>evleri</td><td>-ları</td><td say>anneleri</td></tr></table>
<p><b>Medeklinkerverzachting:</b> eindigt een meerlettergrepig woord op <b>p, ç, t, k</b>, dan wordt die voor een klinker <b>b, c, d, ğ</b>: <span say>kitap → kitabım</span>, <span say>çocuk → çocuğum</span>.</p>
<h4>Hebben: var / yok</h4>
<p>'Ik heb een broer' zeg je als 'mijn broer is er': <span say>Bir erkek kardeşim var.</span> Niet hebben: <span say>Çocuğum yok.</span> Vraag: <span say>Kardeşiniz var mı?</span></p>
<h4>Familie in Turkije</h4>
<p>Turks heeft aparte woorden voor oom en tante van vaders- of moederskant: <b>amca</b> (broer van vader), <b>dayı</b> (broer van moeder), <b>hala</b> (zus van vader), <b>teyze</b> (zus van moeder). Een oudere broer of zus noem je vaak <b>abi</b> en <b>abla</b>. Ook voor niet-familie gebruik je die als warme aanspreekvorm.</p>
<p>Veel schoonzoons noemen hun schoonouders gewoon <b>anne</b> en <b>baba</b>. Vraag gerust wat in jouw schoonfamilie gebruikelijk is.</p>`,
  ex: [['Bu benim eşim.', 'Dit is mijn partner.'], ['İki kız kardeşim var.', 'Ik heb twee zussen.'], ['Kayınvalidem çok iyi yemek yapıyor.', 'Mijn schoonmoeder kookt heel goed.'], ['Çocuğunuz var mı?', 'Heeft u kinderen?']],
  words: 'aile|familie / gezin;anne|moeder;baba|vader;kardeş|broer / zus;abi / ağabey|oudere broer;abla|oudere zus;erkek kardeş|(jongere) broer;kız kardeş|(jongere) zus;eş|echtgenoot / echtgenote;koca|man (echtgenoot);kız|meisje / dochter;oğul|zoon;çocuk|kind;bebek|baby;torun|kleinkind;dede|opa;babaanne|oma (van vaderskant);anneanne|oma (van moederskant);amca|oom (broer van vader);dayı|oom (broer van moeder);hala|tante (zus van vader);teyze|tante (zus van moeder);kayınvalide / kaynana|schoonmoeder;kayınpeder|schoonvader;kayınbirader|zwager (broer van partner);görümce|schoonzus (zus van echtgenoot);baldız|schoonzus (zus van echtgenote);enişte|man van zus of tante;yenge|vrouw van broer of oom;gelin|schoondochter / bruid;damat|schoonzoon / bruidegom;akraba|familielid;büyük|groot / ouder;küçük|klein / jonger;fotoğraf|foto;maşallah|wat mooi! (bewondering)',
  phrases: [['Bu kim?', 'Wie is dit?'], ['Bu benim kayınpederim.', 'Dit is mijn schoonvader.'], ['Kaç kardeşiniz var?', 'Hoeveel broers en zussen heeft u?'], ['Bir ablam ve bir erkek kardeşim var.', 'Ik heb een oudere zus en een jongere broer.'], ['Eşimin ailesi çok büyük.', 'De familie van mijn partner is heel groot.'], ['Çocuğum yok.', 'Ik heb geen kinderen.'], ['Maşallah, çok güzel bir aile!', 'Wat een mooie familie!'], ['Annem ve babam Hollanda\'da.', 'Mijn moeder en vader zijn in Nederland.']],
  dialog: [['Daan', 'Bu fotoğrafta kim var?', 'Wie staat er op deze foto?'], ['Emine', 'Bu benim annem, bu da babam.', 'Dit is mijn moeder en dit is mijn vader.'], ['Daan', 'Çok güzel bir fotoğraf! Bu çocuklar kim?', 'Wat een mooie foto! Wie zijn deze kinderen?'], ['Emine', 'Onlar benim kardeşlerim. Bir ağabeyim ve iki kız kardeşim var.', 'Dat zijn mijn broers en zussen. Ik heb een oudere broer en twee jongere zussen.'], ['Daan', 'Kaç torununuz var?', 'Hoeveel kleinkinderen heeft u?'], ['Emine', 'Beş torunum var! Senin kardeşin var mı?', 'Ik heb vijf kleinkinderen! Heb jij broers of zussen?'], ['Daan', 'Evet, bir ablam ve bir erkek kardeşim var.', 'Ja, ik heb een oudere zus en een jongere broer.'], ['Emine', 'Maşallah! Büyük bir aile.', 'Prachtig! Een grote familie.']],
  drills: ['pl', 'p1s', 'poss'],
  chat: { t: 'Fotoalbum met je schoonmoeder', role: 'Emine, de Turkse schoonmoeder van de cursist, warm en nieuwsgierig; zij zegt "sen" tegen hem', s: 'Jullie bekijken familiefoto\'s. Vraag naar zijn familie in Nederland: broers, zussen, ouders. Vertel over je eigen familie.' },
  write: 'Beschrijf je familie en je schoonfamilie in 5–6 zinnen: wie zijn er, hoe heten ze, wat hebben ze?' },

{ n: 5, title: 'Nerede?', sub: 'Waar is het? Locatief, dit en dat',
  goal: 'Je vraagt en zegt waar iets is, in huis en in de stad.',
  grammar: `
<h4>Locatief: -de / -da / -te / -ta</h4>
<p>Betekent <b>in, op, bij</b>. Kleine harmonie, en na een harde medeklinker (<b>f, s, t, k, ç, ş, h, p</b>, ezelsbruggetje: <i>fıstıkçı şahap</i>) wordt de d een t.</p>
<table class="g"><tr><td say>evde</td><td>thuis / in het huis</td></tr><tr><td say>okulda</td><td>op school</td></tr><tr><td say>parkta</td><td>in het park</td></tr><tr><td say>mutfakta</td><td>in de keuken</td></tr><tr><td say>İstanbul'da</td><td>in Istanbul (eigennaam: apostrof)</td></tr></table>
<p>Je kunt er 'zijn' achter plakken: <span say>Evdeyim.</span> Ik ben thuis. <span say>Ofisteyiz.</span> We zijn op kantoor.</p>
<h4>Dit, dat, die</h4>
<p><b>bu</b> (dit, dichtbij mij), <b>şu</b> (dat, waar ik naar wijs), <b>o</b> (dat, verder weg). Plaatsen: <span say>burada</span> (hier), <span say>şurada</span> (daar), <span say>orada</span> (ginds). Vraag: <span say>nerede?</span> (waar?).</p>
<h4>Plaatsaanduidingen</h4>
<p>Deze werken met een bezitsvorm + locatief. Leer ze voorlopig als vaste patronen (de -in-vorm leer je in les 13):</p>
<table class="g"><tr><td say>masanın üstünde</td><td>op de tafel</td></tr><tr><td say>otelin yanında</td><td>naast het hotel</td></tr><tr><td say>bankanın önünde</td><td>voor de bank</td></tr><tr><td say>evin arkasında</td><td>achter het huis</td></tr><tr><td say>çantanın içinde</td><td>in de tas</td></tr><tr><td say>sandalyenin altında</td><td>onder de stoel</td></tr></table>
<p>Links en rechts: <span say>solda</span> (links), <span say>sağda</span> (rechts).</p>`,
  ex: [['Eczane nerede?', 'Waar is de apotheek?'], ['Anahtar masanın üstünde.', 'De sleutel ligt op de tafel.'], ['Kayınvalidem mutfakta.', 'Mijn schoonmoeder is in de keuken.'], ['Yakında bir market var mı?', 'Is er een supermarkt in de buurt?']],
  words: 'ev|huis;oda|kamer;mutfak|keuken;banyo|badkamer;tuvalet|toilet;salon|woonkamer;yatak odası|slaapkamer;masa|tafel;sandalye|stoel;kapı|deur;pencere|raam;kat|verdieping;şehir|stad;mahalle|wijk;sokak|straat;cadde|laan / grote straat;otel|hotel;ofis|kantoor;okul|school;hastane|ziekenhuis;eczane|apotheek;market|supermarkt;banka|bank;cami|moskee;park|park;çarşı|markt / winkelstraat;bu|dit / deze;şu|dat (aanwijzend);burası|deze plek;şurada|daar;yanında|naast;önünde|voor;arkasında|achter;üstünde|op;altında|onder;içinde|in;sağ|rechts;sol|links;yakın|dichtbij',
  phrases: [['Affedersiniz, tuvalet nerede?', 'Pardon, waar is het toilet?'], ['Koridorda, solda.', 'In de gang, links.'], ['Evdeyim.', 'Ik ben thuis.'], ['Anahtarım nerede?', 'Waar is mijn sleutel?'], ['Çantanın içinde.', 'In de tas.'], ['Otelde restoran var mı?', 'Is er een restaurant in het hotel?'], ['Ofis üçüncü katta.', 'Het kantoor is op de derde verdieping.'], ['Burası çok güzel!', 'Het is hier heel mooi!']],
  dialog: [['Daan', 'Affedersiniz, eczane nerede?', 'Pardon, waar is de apotheek?'], ['Kadın', 'Eczane şurada, sağda.', 'De apotheek is daar, rechts.'], ['Daan', 'Yakında market var mı?', 'Is er een supermarkt in de buurt?'], ['Kadın', 'Evet, otelin arkasında bir market var.', 'Ja, achter het hotel is een supermarkt.'], ['Daan', 'Teşekkürler. Bir de banka arıyorum.', 'Bedankt. Ik zoek ook een bank.'], ['Kadın', 'Banka caddede, caminin yanında.', 'De bank is aan de laan, naast de moskee.'], ['Daan', 'Çok teşekkür ederim!', 'Hartelijk dank!'], ['Kadın', 'Rica ederim, iyi günler.', 'Graag gedaan, fijne dag.']],
  drills: ['loc', 'cop'],
  chat: { t: 'De weg vragen', role: 'een behulpzame voorbijganger in Kadıköy, Istanbul', s: 'De cursist zoekt een apotheek, een bank en zijn hotel. Leg uit waar dingen zijn met burada/şurada, sağda/solda en "X\'in yanında".' },
  write: 'Beschrijf je huis of je hotelkamer: welke kamers zijn er en waar staan de dingen? (5 zinnen met -de/-da)' },

{ n: 6, review: [1, 2, 3, 4, 5], title: 'Herhaling 1', sub: 'Alles uit les 1–5',
  goal: 'Je combineert groeten, zijn, getallen, familie en plaatsen in een eerste echt gesprek.',
  grammar: `
<p>Deze week maak je geen nieuwe stof. Herhaal de woorden die nog niet vast zitten en oefen de vormen door elkaar.</p>
<table class="g"><tr><th>Onderwerp</th><th>Kern</th><th>Voorbeeld</th></tr>
<tr><td>Zijn</td><td>-(y)ım, -sın, –, -(y)ız, -sınız, -lar</td><td say>Yorgunum.</td></tr>
<tr><td>Niet zijn</td><td>değil + uitgang</td><td say>Türk değilim.</td></tr>
<tr><td>Vraag</td><td>mı / mi / mu / mü</td><td say>Evli misiniz?</td></tr>
<tr><td>Meervoud</td><td>-ler / -lar</td><td say>çocuklar</td></tr>
<tr><td>Bezit</td><td>-(ı)m, -(ı)n, -(s)ı …</td><td say>kardeşim</td></tr>
<tr><td>Hebben</td><td>bezit + var/yok</td><td say>Arabam yok.</td></tr>
<tr><td>Waar</td><td>-de / -da / -te / -ta</td><td say>Ofisteyim.</td></tr></table>
<p><b>Zelftest:</b> kun je zonder te kijken jezelf voorstellen, je familie beschrijven, tot 100 tellen en vragen waar het toilet is? Dan ben je klaar voor fase 2.</p>`,
  ex: [['Hoş geldin oğlum!', 'Welkom, jongen!'], ['Çay mı, kahve mi?', 'Thee of koffie?']],
  dialog: [['Kayınvalide', 'Hoş geldin oğlum!', 'Welkom, jongen!'], ['Daan', 'Hoş bulduk anne. Nasılsınız?', 'Fijn hier te zijn. Hoe gaat het met u?'], ['Kayınvalide', 'İyiyim, sağ ol. Yorgun musun?', 'Goed, dank je. Ben je moe?'], ['Daan', 'Biraz yorgunum, ama çok mutluyum.', 'Een beetje moe, maar heel blij.'], ['Kayınvalide', 'Otur, otur. Çay mı, kahve mi?', 'Ga zitten. Thee of koffie?'], ['Daan', 'Çay, lütfen. Ahmet nerede?', 'Thee, alstublieft. Waar is Ahmet?'], ['Kayınvalide', 'Ahmet evde değil, ofiste.', 'Ahmet is niet thuis, hij is op kantoor.']],
  drills: ['cop', 'mi', 'pl', 'poss', 'loc', 'num100'],
  chat: { t: 'Aankomst bij de schoonfamilie', role: 'de Turkse schoonmoeder die de cursist thuis verwelkomt', s: 'Verwelkom hem, vraag hoe het gaat, bied thee aan, vraag naar zijn familie in Nederland en zeg wie er thuis is en wie niet.' },
  write: 'Schrijf een berichtje aan je schoonfamilie: wie je bent, hoe het met je gaat, waar je nu bent en wie er bij je is.' },

// ───────────────────────── FASE 2 ─────────────────────────
{ n: 7, title: 'Ne yapıyorsun?', sub: 'Tegenwoordige tijd -iyor',
  goal: 'Je vertelt wat je nu doet en wat je meestal doet.',
  grammar: `
<h4>De -iyor-tijd</h4>
<p>Dit is de meest gebruikte tijd. Hij betekent 'nu bezig zijn met', maar ook 'gewoonlijk doen' en zelfs de nabije toekomst. Opbouw: <b>stam + (ı)yor + persoonsuitgang</b>.</p>
<p>De stam is de infinitief zonder <b>-mek/-mak</b>: gel<s>mek</s> → <b>gel</b>, yap<s>mak</s> → <b>yap</b>.</p>
<table class="g"><tr><th>Stam eindigt op</th><th>Regel</th><th>Voorbeeld</th></tr>
<tr><td>medeklinker</td><td>+ ı/i/u/ü + yor (grote harmonie)</td><td say>geliyor, yapıyor, görüyor, oturuyor</td></tr>
<tr><td>klinker</td><td>klinker valt weg, dan + ı/i/u/ü + yor</td><td say>bekliyor, anlıyor, okuyor, söylüyor</td></tr></table>
<p>De uitgangen na -yor zijn altijd gelijk (geen harmonie meer, -yor heeft een o):</p>
<table class="g"><tr><td>ben</td><td say>geliyorum</td><td>biz</td><td say>geliyoruz</td></tr><tr><td>sen</td><td say>geliyorsun</td><td>siz</td><td say>geliyorsunuz</td></tr><tr><td>o</td><td say>geliyor</td><td>onlar</td><td say>geliyorlar</td></tr></table>
<h4>Uitzonderingen</h4>
<p><span say>gitmek → gidiyor</span> en <span say>etmek → ediyor</span> (t wordt d). <span say>yemek → yiyor</span>, <span say>demek → diyor</span>.</p>
<h4>Woordvolgorde</h4>
<p>Het werkwoord staat <b>achteraan</b>: onderwerp – tijd – plaats – voorwerp – werkwoord. <span say>Ben şimdi otelde kahvaltı yapıyorum.</span> (Ik ontbijt nu in het hotel.)</p>`,
  ex: [['Ne yapıyorsun?', 'Wat ben je aan het doen?'], ['Kitap okuyorum.', 'Ik lees een boek.'], ['Türkçe öğreniyorum.', 'Ik leer Turks.'], ['Eşim İstanbul\'da çalışıyor.', 'Mijn partner werkt in Istanbul.']],
  words: 'gelmek|komen;gitmek|gaan;yapmak|doen / maken;yemek|eten;içmek|drinken;okumak|lezen;yazmak|schrijven;konuşmak|spreken / praten;öğrenmek|leren;çalışmak|werken / studeren;oturmak|zitten / wonen;beklemek|wachten;bakmak|kijken;izlemek|kijken naar (tv, film);dinlemek|luisteren;anlamak|begrijpen;bilmek|weten / kennen;sevmek|houden van;istemek|willen;uyumak|slapen;kalkmak|opstaan / vertrekken (voertuig);başlamak|beginnen;aramak|zoeken / bellen;söylemek|zeggen;almak|nemen / kopen;vermek|geven;şimdi|nu;bugün|vandaag;şu anda|op dit moment;kahvaltı|ontbijt;televizyon|televisie;kitap|boek;müzik|muziek;gazete|krant;toplantı|vergadering;müşteri|klant',
  phrases: [['Ne yapıyorsun?', 'Wat ben je aan het doen?'], ['Şu anda çalışıyorum.', 'Ik ben op dit moment aan het werk.'], ['Türkçe öğreniyorum.', 'Ik leer Turks.'], ['Anlıyorum.', 'Ik begrijp het.'], ['Nerede oturuyorsunuz?', 'Waar woont u?'], ['Amsterdam\'da oturuyorum.', 'Ik woon in Amsterdam.'], ['Seni seviyorum.', 'Ik hou van je.'], ['Bir dakika, geliyorum!', 'Een momentje, ik kom eraan!']],
  dialog: [['Selin', 'Alo, Daan? Ne yapıyorsun?', 'Hallo, Daan? Wat ben je aan het doen?'], ['Daan', 'Merhaba Selin! Şimdi otelde kahvaltı yapıyorum. Sen ne yapıyorsun?', 'Hoi Selin! Ik ontbijt nu in het hotel. Wat doe jij?'], ['Selin', 'Ben ofisteyim, çalışıyorum.', 'Ik ben op kantoor, ik ben aan het werk.'], ['Daan', 'Bugün toplantı var mı?', 'Is er vandaag een vergadering?'], ['Selin', 'Evet, öğleden sonra. Müşteriler geliyor.', 'Ja, vanmiddag. De klanten komen.'], ['Daan', 'Tamam, ben de geliyorum. Görüşürüz!', 'Oké, ik kom ook. Tot straks!']],
  drills: ['prog'],
  chat: { t: 'Telefoontje van een collega', role: 'Selin, een collega op het kantoor in Istanbul', s: 'Je belt de cursist en vraagt wat hij nu doet, waar hij is en of hij naar de vergadering komt. Gebruik de -iyor-tijd.' },
  write: 'Het is zaterdagochtend. Beschrijf in 5 zinnen wat jij en je familieleden nu aan het doen zijn.' },

{ n: 8, title: 'Her gün', sub: 'Dagritme, ontkenning, vragen en de klok',
  goal: 'Je beschrijft je dag, zegt wat je níet doet en vraagt en zegt hoe laat het is.',
  grammar: `
<h4>Ontkenning: -mi-yor</h4>
<p>Zet <b>-m-</b> plus een harmonie-klinker voor -yor: <span say>gelmiyorum</span>, <span say>yapmıyorum</span>, <span say>okumuyorum</span>, <span say>görmüyorum</span>. Hier geldt geen d-regel: <span say>gitmiyorum</span>.</p>
<h4>Vragen: -iyor mu-?</h4>
<table class="g"><tr><td say>geliyor muyum?</td><td say>geliyor muyuz?</td></tr><tr><td say>geliyor musun?</td><td say>geliyor musunuz?</td></tr><tr><td say>geliyor mu?</td><td say>geliyorlar mı?</td></tr></table>
<h4>Hoe laat is het? Saat kaç?</h4>
<table class="g"><tr><td>3:00</td><td say>Saat üç.</td></tr><tr><td>3:30</td><td say>Saat üç buçuk.</td></tr><tr><td>3:15</td><td say>Saat üçü çeyrek geçiyor.</td></tr><tr><td>3:45</td><td say>Saat dörde çeyrek var.</td></tr><tr><td>3:10</td><td say>Saat üçü on geçiyor.</td></tr><tr><td>3:50</td><td say>Saat dörde on var.</td></tr></table>
<p>'Over' = uur in de <b>accusatief</b> (-ı) + <b>geçiyor</b>. 'Voor' = volgend uur in de <b>datief</b> (-e/-a) + <b>var</b>.</p>
<h4>Om hoe laat? Saat kaçta?</h4>
<p>Wil je zeggen <i>om</i> drie uur, dan gebruik je de locatief en <b>geçe / kala</b>:</p>
<table class="g"><tr><td say>Saat üçte.</td><td>Om drie uur.</td></tr><tr><td say>Üç buçukta.</td><td>Om half vier.</td></tr><tr><td say>Üçü çeyrek geçe.</td><td>Om kwart over drie.</td></tr><tr><td say>Dörde çeyrek kala.</td><td>Om kwart voor vier.</td></tr></table>
<p>In dienstregelingen en zakelijke afspraken hoor je vaak de 24-uursklok: <span say>on dört otuz</span> (14:30).</p>
<h4>Hoe vaak?</h4>
<p><b>her gün</b> (elke dag), <b>genellikle</b> (meestal), <b>bazen</b> (soms), <b>hiç</b> (nooit, met ontkenning: <span say>Hiç televizyon izlemiyorum.</span>).</p>`,
  ex: [['Saat kaç?', 'Hoe laat is het?'], ['Saat kaçta kalkıyorsun?', 'Hoe laat sta je op?'], ['Yedide kalkıyorum.', 'Ik sta om zeven uur op.'], ['Kahve içmiyorum.', 'Ik drink geen koffie.']],
  words: 'sabah|ochtend;öğle|middag (12 uur);öğleden sonra|\'s middags;akşam|avond;gece|nacht;öğle yemeği|lunch;akşam yemeği|avondeten;saat|uur / klok;dakika|minuut;buçuk|half (na het uur);çeyrek|kwart;geçiyor|over (bij kloktijd);erken|vroeg;geç|laat;her gün|elke dag;genellikle|meestal;bazen|soms;hiç|nooit / helemaal niet;her zaman|altijd;duş almak|douchen;giyinmek|zich aankleden;kahvaltı yapmak|ontbijten;işe gitmek|naar het werk gaan;eve dönmek|naar huis gaan;yemek yapmak|koken;yatmak|naar bed gaan / liggen;uyanmak|wakker worden;hafta|week;hafta sonu|weekend;önce|eerst / ervoor;sonra|daarna;ve|en;ama|maar',
  phrases: [['Saat kaç?', 'Hoe laat is het?'], ['Saat dokuz buçuk.', 'Het is half tien.'], ['Toplantı saat kaçta?', 'Hoe laat is de vergadering?'], ['Saat onu çeyrek geçe.', 'Om kwart over tien.'], ['Her sabah yedide kalkıyorum.', 'Ik sta elke ochtend om zeven uur op.'], ['Hafta sonu çalışmıyorum.', 'In het weekend werk ik niet.'], ['Geç kalıyorum!', 'Ik kom te laat!'], ['Sen de geliyor musun?', 'Kom jij ook?']],
  dialog: [['Selin', 'Her gün saat kaçta kalkıyorsun?', 'Hoe laat sta je elke dag op?'], ['Daan', 'Genellikle yedide kalkıyorum. Sonra duş alıyorum ve kahvaltı yapıyorum.', 'Meestal om zeven uur. Dan douche ik en ontbijt ik.'], ['Selin', 'İşe saat kaçta gidiyorsun?', 'Hoe laat ga je naar je werk?'], ['Daan', 'Sekiz buçukta. Ama hafta sonu işe gitmiyorum!', 'Om half negen. Maar in het weekend ga ik niet naar mijn werk!'], ['Selin', 'Akşam ne yapıyorsun?', 'Wat doe je \'s avonds?'], ['Daan', 'Yemek yapıyorum, sonra Türkçe çalışıyorum. Televizyon izlemiyorum.', 'Ik kook, en daarna studeer ik Turks. Ik kijk geen tv.'], ['Selin', 'Bravo!', 'Goed zo!']],
  drills: ['progneg', 'progq', 'clock', 'clockat'],
  chat: { t: 'Je dagritme', role: 'Selin, een collega die nieuwsgierig is naar het leven in Nederland', s: 'Vraag hoe laat hij opstaat, werkt, eet en slaapt, en wat hij níet doet. Vertel ook over jouw dag. Gebruik kloktijden.' },
  write: 'Beschrijf een normale werkdag van opstaan tot slapen, met minstens 5 kloktijden en 2 ontkenningen.' },

{ n: 9, title: 'Nereye?', sub: 'Reizen: naar (-e) en van (-den)',
  goal: 'Je reist met taxi, bus en vliegtuig, koopt een kaartje en vraagt de weg.',
  grammar: `
<h4>Datief: -(y)e / -(y)a = naar</h4>
<p>Kleine harmonie. Na een klinker komt er een <b>y</b> tussen. Medeklinkers p/ç/t/k worden zacht.</p>
<table class="g"><tr><td say>eve</td><td>naar huis</td></tr><tr><td say>okula</td><td>naar school</td></tr><tr><td say>Ankara'ya</td><td>naar Ankara</td></tr><tr><td say>sokağa</td><td>naar de straat</td></tr><tr><td say>havalimanına</td><td>naar de luchthaven (samenstelling: -na)</td></tr></table>
<p>Ook bij werkwoorden met 'aan' of 'in': <span say>otobüse binmek</span> (in de bus stappen), <span say>size vermek</span> (aan u geven), <span say>sağa dönmek</span> (rechtsaf slaan).</p>
<h4>Ablatief: -den / -dan / -ten / -tan = van, uit, vandaan</h4>
<p>Zoals de locatief, met een n erachter: <span say>evden</span>, <span say>Hollanda'dan</span>, <span say>otobüsten inmek</span> (uit de bus stappen), <span say>İstanbul'dan Ankara'ya</span> (van Istanbul naar Ankara).</p>
<h4>Drie vragen</h4>
<table class="g"><tr><td say>Nerede?</td><td>Waar?</td><td say>Ofiste.</td></tr><tr><td say>Nereye?</td><td>Waarheen?</td><td say>Ofise.</td></tr><tr><td say>Nereden?</td><td>Waarvandaan?</td><td say>Ofisten.</td></tr></table>
<h4>Voornaamwoorden</h4>
<p>Let op: <b>bana</b> (aan mij), <b>sana</b> (aan jou), <b>ona</b>, <b>bize</b>, <b>size</b>, <b>onlara</b>. <span say>Bana bir bilet verin.</span> Geeft u mij een kaartje.</p>`,
  ex: [['Havalimanına lütfen.', 'Naar de luchthaven, alstublieft.'], ['İzmir\'den geliyorum.', 'Ik kom uit İzmir.'], ['Bu otobüs Taksim\'e gidiyor mu?', 'Gaat deze bus naar Taksim?'], ['İkinci durakta inin.', 'Stap bij de tweede halte uit.']],
  words: 'havalimanı|luchthaven;uçak|vliegtuig;otobüs|bus;otogar|busstation;tren|trein;istasyon|station;metro|metro;taksi|taxi;araba|auto;vapur|veerboot;bilet|kaartje;gidiş-dönüş|retour;tek yön|enkele reis;bavul|koffer;pasaport|paspoort;yol|weg;durak|halte;trafik|verkeer / file;uzak|ver;düz|rechtdoor;sağa|naar rechts;sola|naar links;dönmek|afslaan / terugkeren;binmek|instappen;inmek|uitstappen;varmak|aankomen;rezervasyon|reservering;nereye|waarheen;nereden|waar vandaan;ne kadar sürer|hoe lang duurt het;bana|aan mij / mij;size|aan u;üstü kalsın|houd het wisselgeld maar;merak etmeyin|maakt u zich geen zorgen',
  phrases: [['Taksim\'e nasıl gidebilirim?', 'Hoe kom ik in Taksim?'], ['Düz gidin, sonra sola dönün.', 'Ga rechtdoor, sla dan linksaf.'], ['Bir bilet lütfen, Ankara\'ya.', 'Eén kaartje naar Ankara, alstublieft.'], ['Tren saat kaçta kalkıyor?', 'Hoe laat vertrekt de trein?'], ['Ne kadar sürer?', 'Hoe lang duurt het?'], ['Burada inmek istiyorum.', 'Ik wil hier uitstappen.'], ['Hollanda\'dan geliyorum.', 'Ik kom uit Nederland.'], ['Üstü kalsın.', 'Houd het wisselgeld maar.']],
  dialog: [['Taksici', 'Buyurun, nereye?', 'Zegt u het maar, waarheen?'], ['Daan', 'Havalimanına lütfen. Ne kadar sürer?', 'Naar de luchthaven, alstublieft. Hoe lang duurt het?'], ['Taksici', 'Trafik var, kırk dakika.', 'Er is file, veertig minuten.'], ['Daan', 'Tamam. Uçağım saat beşte kalkıyor.', 'Oké. Mijn vliegtuig vertrekt om vijf uur.'], ['Taksici', 'Merak etmeyin, yetişiriz.', 'Maakt u zich geen zorgen, we halen het.'], ['Daan', 'Teşekkürler. Ne kadar?', 'Bedankt. Hoeveel is het?'], ['Taksici', 'Dört yüz elli lira.', 'Vierhonderdvijftig lira.'], ['Daan', 'Buyurun. Üstü kalsın.', 'Alstublieft. Houd het wisselgeld maar.']],
  drills: ['dat', 'abl', 'loc'],
  chat: { t: 'In de taxi', role: 'een spraakzame taxichauffeur in Istanbul', s: 'De cursist moet naar zijn hotel of de luchthaven. Vraag waarheen, waar hij vandaan komt en hoe lang hij in Turkije blijft. Noem de prijs.' },
  write: 'Beschrijf je route van huis naar je werk of naar je schoonfamilie: welk vervoer, van waar naar waar, hoe lang? (5 zinnen)' },

{ n: 10, title: 'Afiyet olsun!', sub: 'Eten en drinken, accusatief, prijzen',
  goal: 'Je bestelt in een restaurant, vraagt de rekening en begrijpt prijzen tot 10.000.',
  grammar: `
<h4>Accusatief: -(y)ı / -(y)i / -(y)u / -(y)ü</h4>
<p>Het lijdend voorwerp krijgt deze uitgang <b>alleen als het bepaald is</b> ('de/het', 'dit', een naam). Onbepaald blijft het kaal.</p>
<table class="g"><tr><td say>Çay içiyorum.</td><td>Ik drink thee (algemeen).</td></tr><tr><td say>Çayı içiyorum.</td><td>Ik drink de thee (die daar).</td></tr><tr><td say>Bir kitap okuyorum.</td><td>Ik lees een boek.</td></tr><tr><td say>Bu kitabı okuyorum.</td><td>Ik lees dit boek.</td></tr><tr><td say>Menüyü verir misiniz?</td><td>Kunt u mij de kaart geven?</td></tr></table>
<p>Grote harmonie; na klinker <b>y</b>; p/ç/t/k worden zacht: <span say>kitabı</span>, <span say>ekmeği</span>, <span say>arabayı</span>.</p>
<h4>Willen: istemek</h4>
<p><span say>Bir çay istiyorum.</span> Beleefder in een restaurant: <span say>Bir çay alabilir miyim?</span> (Mag ik een thee?) of gewoon <span say>Bir çay, lütfen.</span></p>
<h4>Getallen tot 10.000 en prijzen</h4>
<p>100 = <span say>yüz</span>, 200 = <span say>iki yüz</span>, 1000 = <span say>bin</span> (zonder 'bir'!), 2000 = <span say>iki bin</span>, 1250 = <span say>bin iki yüz elli</span>.</p>
<p>1 lira = 100 kuruş. 24,50 TL = <span say>yirmi dört lira elli kuruş</span>. Vragen: <span say>Ne kadar?</span> / <span say>Kaç lira?</span> (Hoeveel kost het?)</p>
<p class="note">Prijzen in Turkije veranderen snel door de hoge inflatie. De bedragen in deze les zijn alleen oefenvoorbeelden.</p>`,
  ex: [['Hesabı alabilir miyim?', 'Mag ik de rekening?'], ['Bu yemeği çok seviyorum.', 'Ik ben dol op dit gerecht.'], ['Bir mercimek çorbası istiyorum.', 'Ik wil een linzensoep.'], ['Toplam üç yüz yirmi lira.', 'In totaal driehonderdtwintig lira.']],
  words: 'çay|thee;kahve|koffie;su|water;ekmek|brood;peynir|kaas;zeytin|olijf;yumurta|ei;domates|tomaat;salata|salade;çorba|soep;mercimek|linzen;et|vlees;tavuk|kip;balık|vis;pilav|rijst (gerecht);meyve|fruit;sebze|groente;tatlı|toetje / zoet;tuz|zout;ayran|ayran (yoghurtdrank);bira|bier;şarap|wijn;menü|menukaart;hesap|rekening;garson|ober;bardak|glas;tabak|bord;çatal|vork;bıçak|mes;kaşık|lepel;lezzetli|lekker;aç|hongerig;tok|verzadigd;lira|lira;kuruş|kuruş (1/100 lira);pahalı|duur;ucuz|goedkoop;bin|duizend;ne kadar|hoeveel (prijs)',
  phrases: [['İki kişilik masa var mı?', 'Heeft u een tafel voor twee?'], ['Menüyü alabilir miyim?', 'Mag ik de menukaart?'], ['Bir çay, lütfen.', 'Een thee, alstublieft.'], ['Çok lezzetli!', 'Heel lekker!'], ['Hesap, lütfen.', 'De rekening, alstublieft.'], ['Kart geçiyor mu?', 'Kan ik met de kaart betalen?'], ['Afiyet olsun!', 'Eet smakelijk!'], ['Ben et yemiyorum.', 'Ik eet geen vlees.']],
  dialog: [['Garson', 'Hoş geldiniz! Buyurun, menü.', 'Welkom! Alstublieft, de kaart.'], ['Daan', 'Teşekkürler. Bugün hangi çorba var?', 'Dank u. Welke soep is er vandaag?'], ['Garson', 'Mercimek çorbası var, çok lezzetli.', 'Linzensoep, die is heel lekker.'], ['Daan', 'Bir mercimek çorbası ve bir tavuk şiş istiyorum.', 'Ik wil een linzensoep en een kipspies.'], ['Garson', 'İçecek ne alırsınız?', 'Wat wilt u drinken?'], ['Daan', 'Bir ayran, lütfen.', 'Een ayran, alstublieft.'], ['Daan', 'Hesap, lütfen. Kart geçiyor mu?', 'De rekening, alstublieft. Kan ik pinnen?'], ['Garson', 'Tabii. İki yüz seksen lira. Afiyet olsun!', 'Natuurlijk. Tweehonderdtachtig lira. Eet smakelijk!']],
  drills: ['acc', 'price', 'num1000'],
  chat: { t: 'In de lokanta', role: 'een ober in een lokanta (eenvoudig restaurant) in Ankara', s: 'Neem de bestelling op, beveel de soep van de dag aan, vraag wat hij wil drinken, en noem aan het eind de prijs in lira.' },
  write: 'Je organiseert een etentje. Schrijf een boodschappenlijstje met hoeveelheden en een bericht aan je schoonmoeder over wat je gaat koken.' },

{ n: 11, title: 'Alışveriş', sub: 'Winkelen, kleuren, vergelijken',
  goal: 'Je koopt kleding, beschrijft dingen en vergelijkt: groter, duurder, het mooist.',
  grammar: `
<h4>Bijvoeglijk naamwoord</h4>
<p>Staat vóór het zelfstandig naamwoord en verandert nooit: <span say>mavi gömlek</span>, <span say>mavi gömlekler</span>. 'Een' staat tussen bijvoeglijk en zelfstandig naamwoord: <span say>güzel bir elbise</span> (een mooie jurk).</p>
<h4>Vergelijken: daha en en</h4>
<table class="g"><tr><td say>büyük</td><td>groot</td></tr><tr><td say>daha büyük</td><td>groter</td></tr><tr><td say>en büyük</td><td>grootst</td></tr></table>
<p>'Dan' is de <b>ablatief</b>: <span say>Bu ceket o ceketten daha pahalı.</span> (Deze jas is duurder dan die jas.) Daha mag je dan ook weglaten: <span say>Ahmet benden büyük.</span> (Ahmet is ouder dan ik.)</p>
<p>'Even ... als': <b>kadar</b>: <span say>Senin kadar uzun.</span> (Zo lang als jij.)</p>
<h4>Aanwijzen en kopen</h4>
<p><span say>Bunu alıyorum.</span> Ik neem dit. <span say>Şunu deneyebilir miyim?</span> Mag ik dat passen? (bu/şu/o + accusatief: bunu, şunu, onu)</p>
<h4>Kleuren</h4>
<p><b>kırmızı</b> rood, <b>mavi</b> blauw, <b>yeşil</b> groen, <b>sarı</b> geel, <b>siyah</b> zwart, <b>beyaz</b> wit. In de Turkse vlag: <span say>ay yıldız</span> (maan en ster), rood en wit.</p>`,
  ex: [['Daha büyük var mı?', 'Heeft u een grotere?'], ['Bu en güzel elbise.', 'Dit is de mooiste jurk.'], ['Kırmızı mı, mavi mi?', 'Rood of blauw?'], ['Bu çok pahalı, daha ucuz var mı?', 'Dit is te duur, heeft u iets goedkopers?']],
  words: 'kırmızı|rood;mavi|blauw;yeşil|groen;sarı|geel;siyah|zwart;beyaz|wit;gri|grijs;kahverengi|bruin;turuncu|oranje;mor|paars;pembe|roze;renk|kleur;gömlek|overhemd;pantolon|broek;elbise|jurk;etek|rok;ceket|colbert / jasje;mont|winterjas;kazak|trui;ayakkabı|schoenen;beden|maat (kleding);uzun|lang;kısa|kort;yeni|nieuw;eski|oud (ding);güzel|mooi;çirkin|lelijk;daha|meer / -er;en|meest / -st;kadar|even … als;gibi|zoals;denemek|passen / proberen;indirim|korting;nakit|contant;kredi kartı|creditcard;mağaza|winkel;fiyat|prijs;bunu|dit (lijdend voorwerp);çiçek|bloem',
  phrases: [['Bir gömlek arıyorum.', 'Ik zoek een overhemd.'], ['Bedeniniz kaç?', 'Wat is uw maat?'], ['Bunu deneyebilir miyim?', 'Mag ik dit passen?'], ['Biraz küçük. Daha büyük var mı?', 'Een beetje klein. Heeft u een grotere?'], ['Bu ne kadar?', 'Hoeveel kost dit?'], ['Çok pahalı! İndirim var mı?', 'Erg duur! Is er korting?'], ['Bunu alıyorum.', 'Ik neem dit.'], ['Nakit mi, kart mı?', 'Contant of met de kaart?']],
  dialog: [['Satıcı', 'Buyurun, ne arıyorsunuz?', 'Zegt u het maar, wat zoekt u?'], ['Daan', 'Bir gömlek arıyorum. Mavi veya beyaz.', 'Ik zoek een overhemd. Blauw of wit.'], ['Satıcı', 'Bedeniniz kaç?', 'Wat is uw maat?'], ['Daan', 'L. Bu mavi gömleği denemek istiyorum.', 'L. Ik wil dit blauwe overhemd passen.'], ['Satıcı', 'Tabii, kabin orada.', 'Natuurlijk, het pashokje is daar.'], ['Daan', 'Biraz küçük. Daha büyük var mı?', 'Een beetje klein. Heeft u een grotere?'], ['Satıcı', 'Evet, bu XL. Bu renk size çok yakışıyor!', 'Ja, deze is XL. Deze kleur staat u heel goed!'], ['Daan', 'Ne kadar?', 'Hoeveel kost hij?'], ['Satıcı', 'Dokuz yüz lira, ama bugün indirim var: yedi yüz elli.', 'Negenhonderd lira, maar vandaag is er korting: zevenhonderdvijftig.'], ['Daan', 'Tamam, bunu alıyorum.', 'Oké, ik neem hem.']],
  drills: ['abl', 'acc', 'price'],
  chat: { t: 'Op de bazaar', role: 'een koopman op de Grote Bazaar die graag afdingt', s: 'De cursist wil een cadeau kopen (sjaal, lamp of tapijt). Noem kleuren en prijzen, vergelijk producten en laat hem afdingen.' },
  write: 'Vergelijk twee steden die je kent (bijvoorbeeld Amsterdam en Istanbul) in 5 zinnen met daha, en en -den.' },

{ n: 12, review: [7, 8, 9, 10, 11], title: 'Herhaling 2', sub: 'Alles uit les 7–11',
  goal: 'Je redt je zelfstandig op reis: vervoer, eten, winkelen en afspraken op tijd.',
  grammar: `
<table class="g"><tr><th>Onderwerp</th><th>Kern</th><th>Voorbeeld</th></tr>
<tr><td>-iyor</td><td>stam + (ı)yor + -um, -sun …</td><td say>Çalışıyorum.</td></tr>
<tr><td>Ontkenning</td><td>stam + m(ı)yor</td><td say>Gelmiyorum.</td></tr>
<tr><td>Vraag</td><td>-iyor mu-?</td><td say>Geliyor musun?</td></tr>
<tr><td>Naar</td><td>-(y)e / -(y)a</td><td say>Ankara'ya</td></tr>
<tr><td>Van</td><td>-den / -dan / -ten / -tan</td><td say>Hollanda'dan</td></tr>
<tr><td>Bepaald lijdend voorwerp</td><td>-(y)ı / -(y)i / -(y)u / -(y)ü</td><td say>Hesabı</td></tr>
<tr><td>Vergelijken</td><td>-den daha …, en …</td><td say>Benden büyük.</td></tr>
<tr><td>Klok</td><td>geçiyor/var · geçe/kala</td><td say>Dörde çeyrek var.</td></tr></table>
<p><b>Zelftest:</b> kun je een kaartje kopen naar een andere stad, vragen hoe laat de bus vertrekt, eten bestellen en afrekenen? Dan zit je op het niveau van een sterke A1.</p>`,
  ex: [['İzmir\'e otobüs saat kaçta?', 'Hoe laat gaat de bus naar İzmir?'], ['Peron on ikiden kalkıyor.', 'Hij vertrekt van perron twaalf.']],
  dialog: [['Daan', 'Affedersiniz, İzmir\'e otobüs saat kaçta?', 'Pardon, hoe laat gaat de bus naar İzmir?'], ['Gişe', 'Saat on bir buçukta ve on dörtte.', 'Om half twaalf en om veertien uur.'], ['Daan', 'On bir buçuk için bir bilet, lütfen. Ne kadar?', 'Een kaartje voor half twaalf, alstublieft. Hoeveel kost het?'], ['Gişe', 'Altı yüz lira. Tek yön mü, gidiş-dönüş mü?', 'Zeshonderd lira. Enkele reis of retour?'], ['Daan', 'Tek yön. Otobüs nereden kalkıyor?', 'Enkele reis. Waar vertrekt de bus?'], ['Gişe', 'Peron on ikiden.', 'Vanaf perron twaalf.'], ['Daan', 'Teşekkürler, iyi günler!', 'Bedankt, fijne dag!']],
  drills: ['prog', 'progneg', 'progq', 'dat', 'abl', 'acc', 'clock', 'price'],
  chat: { t: 'Een dagje uit regelen', role: 'een medewerker van het busstation (otogar) in Istanbul', s: 'De cursist wil naar Bursa. Bespreek vertrektijden, prijs, enkele reis of retour, en het perron. Vraag ook of hij een koffer heeft.' },
  write: 'Schrijf een berichtje aan een vriend: waar je nu bent, wat je aan het doen bent, waar je straks heen gaat en hoe laat.' },

// ───────────────────────── FASE 3 ─────────────────────────
{ n: 13, title: 'Kimin?', sub: 'Genitief en bezitsconstructies',
  goal: 'Je zegt van wie iets is en maakt samenstellingen als "Ahmet\'s auto" en "de deur van het huis".',
  grammar: `
<h4>Genitief: -(n)ın / -(n)in / -(n)un / -(n)ün</h4>
<p>Betekent 'van'. Na een klinker komt er een <b>n</b> tussen: <span say>Ahmet'in</span>, <span say>Ayşe'nin</span>, <span say>evin</span>, <span say>arabanın</span>.</p>
<h4>De bezitsconstructie (izafet)</h4>
<p>Turks markeert <b>beide kanten</b>: de bezitter krijgt de genitief, het bezit krijgt een bezitsuitgang.</p>
<table class="g"><tr><td say>Ahmet'in arabası</td><td>de auto van Ahmet</td></tr><tr><td say>evin kapısı</td><td>de deur van het huis</td></tr><tr><td say>annemin evi</td><td>het huis van mijn moeder</td></tr><tr><td say>şirketin müdürü</td><td>de directeur van het bedrijf</td></tr></table>
<h4>Met voornaamwoorden</h4>
<table class="g"><tr><td say>benim evim</td><td>mijn huis</td><td say>bizim evimiz</td><td>ons huis</td></tr><tr><td say>senin evin</td><td>jouw huis</td><td say>sizin eviniz</td><td>uw huis</td></tr><tr><td say>onun evi</td><td>zijn/haar huis</td><td say>onların evi</td><td>hun huis</td></tr></table>
<p>Het voornaamwoord (benim, senin …) laat je vaak weg; je gebruikt het voor nadruk.</p>
<h4>Samenstellingen zonder genitief</h4>
<p>Gaat het om een soort, niet om een specifieke bezitter, dan valt de genitief weg maar blijft de bezitsuitgang: <span say>Türk kahvesi</span> (Turkse koffie), <span say>doğum günü</span> (verjaardag), <span say>otobüs durağı</span> (bushalte), <span say>yatak odası</span> (slaapkamer). Dit verklaart ook <b>havalimanı → havalimanına</b>: er komt een n vóór de naamval.</p>
<h4>Van wie?</h4>
<p><span say>Bu kimin?</span> (Van wie is dit?) → <span say>Benim.</span> (Van mij.)</p>`,
  ex: [['Bu kimin çantası?', 'Van wie is deze tas?'], ['Eşimin ailesi Kayseri\'de oturuyor.', 'De familie van mijn partner woont in Kayseri.'], ['Selin\'in doğum günü yarın.', 'Selin is morgen jarig.'], ['Otelin adresi ne?', 'Wat is het adres van het hotel?']],
  words: 'arkadaş|vriend(in);komşu|buurman / buurvrouw;misafir|gast;insan|mens;adam|man;kadın|vrouw;erkek|man / mannelijk;ad|naam;adres|adres;ülke|land;dil|taal / tong;para|geld;anahtar|sleutel;çanta|tas;cüzdan|portemonnee;bilgisayar|computer;benim|mijn / van mij;senin|jouw;onun|zijn / haar;bizim|ons / onze;sizin|jullie / uw;onların|hun;kimin|van wie;doğum günü|verjaardag;hediye|cadeau;düğün|bruiloft;nişan|verloving;davet|uitnodiging;parti|feest;şirket|bedrijf;Türk kahvesi|Turkse koffie;otobüs durağı|bushalte;sevgili|lief / geliefde;yarın|morgen',
  phrases: [['Bu kimin?', 'Van wie is dit?'], ['Benim.', 'Van mij.'], ['Eşimin adı Zeynep.', 'Mijn partner heet Zeynep.'], ['Otelin adresi ne?', 'Wat is het adres van het hotel?'], ['Kayınvalidemin evi çok güzel.', 'Het huis van mijn schoonmoeder is heel mooi.'], ['Doğum günün kutlu olsun!', 'Gefeliciteerd met je verjaardag!'], ['Sizi evimize bekliyoruz.', 'We verwachten u bij ons thuis.'], ['Şirketin müdürü kim?', 'Wie is de directeur van het bedrijf?']],
  dialog: [['Mert', 'Bu kimin doğum günü?', 'Wie is er jarig?'], ['Daan', 'Selin\'in doğum günü. Bu akşam Selin\'in evinde parti var.', 'Selin is jarig. Vanavond is er een feest bij Selin thuis.'], ['Mert', 'Selin\'in evi nerede?', 'Waar is Selins huis?'], ['Daan', 'Moda\'da, benim evimin yakınında.', 'In Moda, vlak bij mijn huis.'], ['Mert', 'Hediye var mı?', 'Is er een cadeau?'], ['Daan', 'Evet, benim çantamda bir kitap var. Senin de hediyen var mı?', 'Ja, er zit een boek in mijn tas. Heb jij ook een cadeau?'], ['Mert', 'Hayır, ama çiçek alıyorum.', 'Nee, maar ik koop bloemen.']],
  drills: ['gen', 'izafet', 'poss'],
  chat: { t: 'Wie is wie op het feest', role: 'Mert, een vriend van de familie op een verjaardagsfeest', s: 'Vraag wie de verschillende gasten zijn, van wie het huis is en van wie de cadeaus zijn. Gebruik veel genitief- en bezitsvormen.' },
  write: 'Beschrijf 5 mensen uit je omgeving met een bezitsconstructie, bijvoorbeeld "Eşimin ağabeyi doktor."' },

{ n: 14, title: 'Dün ne yaptın?', sub: 'Verleden tijd -di',
  goal: 'Je vertelt wat je gisteren, in het weekend of op vakantie hebt gedaan.',
  grammar: `
<h4>De -di-verleden tijd</h4>
<p>Voor dingen die je zelf hebt meegemaakt of zeker weet. Opbouw: <b>stam + dı/di/du/dü + uitgang</b>. Na een harde medeklinker (f s t k ç ş h p) wordt de d een <b>t</b>.</p>
<table class="g"><tr><th></th><th>gelmek</th><th>yapmak</th><th>gitmek</th><th>okumak</th></tr>
<tr><td>ben</td><td say>geldim</td><td say>yaptım</td><td say>gittim</td><td say>okudum</td></tr>
<tr><td>sen</td><td say>geldin</td><td say>yaptın</td><td say>gittin</td><td say>okudun</td></tr>
<tr><td>o</td><td say>geldi</td><td say>yaptı</td><td say>gitti</td><td say>okudu</td></tr>
<tr><td>biz</td><td say>geldik</td><td say>yaptık</td><td say>gittik</td><td say>okuduk</td></tr>
<tr><td>siz</td><td say>geldiniz</td><td say>yaptınız</td><td say>gittiniz</td><td say>okudunuz</td></tr>
<tr><td>onlar</td><td say>geldiler</td><td say>yaptılar</td><td say>gittiler</td><td say>okudular</td></tr></table>
<p>Let op de korte uitgangen: <b>-m, -n, –, -k, -nız, -lar</b>. Geen d→t-verzachting bij gitmek: <b>gittim</b>.</p>
<h4>Was: -dı bij naamwoorden</h4>
<p>Hetzelfde achtervoegsel werkt bij naamwoorden ('was'): <span say>güzeldi</span> (het was mooi), <span say>yorgundum</span> (ik was moe), <span say>evdeydik</span> (we waren thuis). Na een klinker: <b>-ydı</b>: <span say>harikaydı</span>.</p>
<h4>Tijdsaanduidingen</h4>
<p><b>dün</b> (gisteren), <b>geçen hafta</b> (vorige week), <b>iki gün önce</b> (twee dagen geleden), <b>geçen yıl</b> (vorig jaar).</p>`,
  ex: [['Hafta sonu ne yaptın?', 'Wat heb je in het weekend gedaan?'], ['Dün kayınvalidemi ziyaret ettim.', 'Gisteren heb ik mijn schoonmoeder bezocht.'], ['Çok güzeldi!', 'Het was heel mooi!'], ['Geçen yıl Kapadokya\'ya gittik.', 'Vorig jaar gingen we naar Cappadocië.']],
  words: 'dün|gisteren;geçen hafta|vorige week;geçen yıl|vorig jaar;önce|geleden / eerder;tatil|vakantie;deniz|zee;plaj|strand;havuz|zwembad;müze|museum;gezmek|rondkijken / uitgaan;yüzmek|zwemmen;görmek|zien;buluşmak|afspreken / ontmoeten;ziyaret etmek|bezoeken;kalmak|blijven / verblijven;olmak|worden / gebeuren;bulmak|vinden;kaybetmek|verliezen;unutmak|vergeten;hatırlamak|zich herinneren;eğlenmek|plezier hebben;sıcak|warm / heet;soğuk|koud;fotoğraf çekmek|een foto maken;alışveriş yapmak|winkelen;yorulmak|moe worden;yürümek|lopen / wandelen;koşmak|rennen;seyahat|reis;dinlenmek|uitrusten;harika|geweldig;beraber|samen;mantı|mantı (Turkse ravioli);vay|wauw',
  phrases: [['Hafta sonu ne yaptın?', 'Wat heb je in het weekend gedaan?'], ['Evde kaldım ve dinlendim.', 'Ik ben thuisgebleven en heb uitgerust.'], ['Dün akşam ne yediniz?', 'Wat hebben jullie gisteravond gegeten?'], ['Tatil nasıldı?', 'Hoe was de vakantie?'], ['Harikaydı!', 'Het was geweldig!'], ['Anahtarımı kaybettim.', 'Ik ben mijn sleutel kwijt.'], ['İki yıl önce Türkiye\'ye geldim.', 'Twee jaar geleden kwam ik naar Turkije.'], ['Çok eğlendik.', 'We hebben veel plezier gehad.']],
  dialog: [['Selin', 'Hafta sonu ne yaptın?', 'Wat heb je in het weekend gedaan?'], ['Daan', 'Cumartesi Kapadokya\'ya gittim. Balona bindim!', 'Zaterdag ben ik naar Cappadocië gegaan. Ik heb een ballonvaart gemaakt!'], ['Selin', 'Vay! Nasıldı?', 'Wauw! Hoe was het?'], ['Daan', 'Harikaydı. Çok fotoğraf çektim. Sen ne yaptın?', 'Geweldig. Ik heb veel foto\'s gemaakt. Wat heb jij gedaan?'], ['Selin', 'Ben evde kaldım. Annemi ziyaret ettim ve beraber yemek yaptık.', 'Ik ben thuisgebleven. Ik heb mijn moeder bezocht en we hebben samen gekookt.'], ['Daan', 'Ne yaptınız?', 'Wat hebben jullie gemaakt?'], ['Selin', 'Mantı! Çok lezzetliydi.', 'Mantı! Het was erg lekker.']],
  drills: ['past', 'listen'],
  chat: { t: 'Maandagochtend op kantoor', role: 'Selin, een collega bij de koffieautomaat', s: 'Vraag wat de cursist in het weekend heeft gedaan, waar hij was, met wie, en hoe het was. Vertel ook over je eigen weekend. Gebruik de -di-tijd.' },
  write: 'Schrijf over je laatste vakantie of familiebezoek: waar, met wie, wat deden jullie, hoe was het? (6 zinnen)' },

{ n: 15, title: 'Ne zaman?', sub: 'Ontkenning en vragen in het verleden, datums',
  goal: 'Je vraagt naar het verleden, zegt wat je niet deed en noemt dagen, maanden en datums.',
  grammar: `
<h4>Ontkenning: -me-di</h4>
<p><span say>gelmedim</span>, <span say>yapmadım</span>, <span say>görmedim</span>, <span say>okumadık</span>. Na -me/-ma volgt altijd een d (geen t).</p>
<h4>Vragen: mi achter de persoonsvorm</h4>
<p>Anders dan bij -iyor komt mi hier <b>na</b> de persoonsuitgang:</p>
<table class="g"><tr><td say>Geldin mi?</td><td>Ben je gekomen?</td></tr><tr><td say>Gördünüz mü?</td><td>Heeft u het gezien?</td></tr><tr><td say>Yemek yediler mi?</td><td>Hebben ze gegeten?</td></tr><tr><td say>Gitmedin mi?</td><td>Ben je niet gegaan?</td></tr></table>
<h4>Dagen van de week</h4>
<p><span say>Pazartesi</span> (ma), <span say>Salı</span> (di), <span say>Çarşamba</span> (wo), <span say>Perşembe</span> (do), <span say>Cuma</span> (vr), <span say>Cumartesi</span> (za), <span say>Pazar</span> (zo). 'Op maandag': <span say>Pazartesi günü</span> of gewoon <span say>pazartesi</span>.</p>
<h4>Maanden en datums</h4>
<p>Ocak, Şubat, Mart, Nisan, Mayıs, Haziran, Temmuz, Ağustos, Eylül, Ekim, Kasım, Aralık. Datum: dag – maand – jaar, met hoofdtelwoorden: <span say>on dokuz Aralık iki bin yirmi altı</span>. 'Op' een datum of 'in' een jaar = locatief: <span say>2022'de</span> (iki bin yirmi ikide), <span say>Mayısta</span> / <span say>Mayıs ayında</span> (in mei).</p>
<h4>Seizoenen</h4>
<p><span say>ilkbahar</span> (lente), <span say>yaz</span> (zomer), <span say>sonbahar</span> (herfst), <span say>kış</span> (winter). In de zomer: <span say>yazın</span>, in de winter: <span say>kışın</span>.</p>`,
  ex: [['Bugün ayın kaçı?', 'De hoeveelste is het vandaag?'], ['Ne zaman doğdun?', 'Wanneer ben je geboren?'], ['İstanbul\'u gördün mü?', 'Heb je Istanbul gezien?'], ['Hayır, henüz görmedim.', 'Nee, nog niet gezien.']],
  words: 'Pazartesi|maandag;Salı|dinsdag;Çarşamba|woensdag;Perşembe|donderdag;Cuma|vrijdag;Cumartesi|zaterdag;Pazar|zondag;Ocak|januari;Şubat|februari;Mart|maart;Nisan|april;Mayıs|mei;Haziran|juni;Temmuz|juli;Ağustos|augustus;Eylül|september;Ekim|oktober;Kasım|november;Aralık|december;gün|dag;ay|maand / maan;yıl|jaar;tarih|datum / geschiedenis;takvim|kalender;mevsim|seizoen;ilkbahar|lente;yaz|zomer;sonbahar|herfst;kış|winter;doğmak|geboren worden;henüz|nog (niet);ilk|eerste;son|laatste;kına gecesi|hennanacht',
  phrases: [['Bugün ayın kaçı?', 'De hoeveelste is het vandaag?'], ['Bugün yirmi Mart.', 'Vandaag is het twintig maart.'], ['Ne zaman doğdunuz?', 'Wanneer bent u geboren?'], ['Bin dokuz yüz seksen yedide doğdum.', 'Ik ben in 1987 geboren.'], ['E-postamı gördünüz mü?', 'Heeft u mijn e-mail gezien?'], ['Hayır, henüz görmedim.', 'Nee, nog niet.'], ['Toplantı salı günü.', 'De vergadering is op dinsdag.'], ['Kışın İstanbul\'da kar yağıyor mu?', 'Sneeuwt het in de winter in Istanbul?']],
  dialog: [['Zeynep', 'Türkiye\'ye ilk ne zaman geldin?', 'Wanneer kwam je voor het eerst naar Turkije?'], ['Daan', 'İki bin on dokuzda, Mayıs ayında geldim.', 'In 2019, in mei.'], ['Zeynep', 'İstanbul\'u gördün mü?', 'Heb je Istanbul gezien?'], ['Daan', 'Evet, ama Ankara\'yı görmedim.', 'Ja, maar Ankara niet.'], ['Zeynep', 'Düğününüz ne zaman oldu?', 'Wanneer was jullie bruiloft?'], ['Daan', 'On iki Eylül iki bin yirmi ikide.', 'Op 12 september 2022.'], ['Zeynep', 'Kına gecesi oldu mu?', 'Was er een hennanacht?'], ['Daan', 'Tabii! Çok eğlendik.', 'Natuurlijk! We hebben veel plezier gehad.']],
  drills: ['pastneg', 'date', 'numbig'],
  chat: { t: 'Herinneringen ophalen', role: 'Zeynep, een nicht van de partner van de cursist, op een familiefeest', s: 'Vraag wanneer hij voor het eerst naar Turkije kwam, wanneer hij zijn partner leerde kennen, welke steden hij wel en niet heeft gezien. Gebruik datums.' },
  write: 'Schrijf een korte tijdlijn van je leven met 6 datums (geboren, school, werk, partner ontmoet …) in de verleden tijd.' },

{ n: 16, title: 'Yarın ne yapacaksın?', sub: 'Toekomende tijd -(y)ecek',
  goal: 'Je maakt plannen en afspraken voor volgende week en de vakantie.',
  grammar: `
<h4>De -ecek/-acak-tijd</h4>
<p>Voor plannen en voorspellingen. Opbouw: <b>stam + (y)ecek/(y)acak + uitgang</b>. Na een klinker komt er een y tussen. Voor een uitgang die met een klinker begint, wordt de k een <b>ğ</b>.</p>
<table class="g"><tr><th></th><th>gelmek</th><th>yapmak</th><th>beklemek</th></tr>
<tr><td>ben</td><td say>geleceğim</td><td say>yapacağım</td><td say>bekleyeceğim</td></tr>
<tr><td>sen</td><td say>geleceksin</td><td say>yapacaksın</td><td say>bekleyeceksin</td></tr>
<tr><td>o</td><td say>gelecek</td><td say>yapacak</td><td say>bekleyecek</td></tr>
<tr><td>biz</td><td say>geleceğiz</td><td say>yapacağız</td><td say>bekleyeceğiz</td></tr>
<tr><td>siz</td><td say>geleceksiniz</td><td say>yapacaksınız</td><td say>bekleyeceksiniz</td></tr>
<tr><td>onlar</td><td say>gelecekler</td><td say>yapacaklar</td><td say>bekleyecekler</td></tr></table>
<p>Uitzonderingen: <span say>gideceğim</span>, <span say>edeceğim</span>, <span say>yiyeceğim</span>, <span say>diyeceğim</span>.</p>
<h4>Ontkenning en vraag</h4>
<p><span say>gelmeyeceğim</span> (ik kom niet), <span say>yapmayacağız</span>. Vraag: <span say>Gelecek misin?</span> <span say>Ne zaman döneceksiniz?</span></p>
<h4>Plannen: -iyor of -ecek?</h4>
<p>Voor vaste afspraken gebruik je vaak gewoon -iyor: <span say>Yarın Ankara'ya gidiyorum.</span> Met -ecek klinkt het meer als een besluit of voorspelling.</p>
<h4>Inşallah</h4>
<p>Bij plannen hoor je vaak <b>inşallah</b> ('als God het wil', hopelijk). Ook niet-religieuze Turken gebruiken het als 'hopelijk'.</p>`,
  ex: [['Gelecek hafta ne yapacaksın?', 'Wat ga je volgende week doen?'], ['Pazartesi Ankara\'ya gideceğim.', 'Maandag ga ik naar Ankara.'], ['Hafta sonu bize gelecek misiniz?', 'Komen jullie in het weekend bij ons?'], ['Yarın yağmur yağacak.', 'Morgen gaat het regenen.']],
  words: 'gelecek hafta|volgende week;gelecek yıl|volgend jaar;plan|plan;randevu|afspraak;program|programma / schema;belki|misschien;kesinlikle|zeker;umarım|hopelijk (ik hoop);inşallah|hopelijk / als God het wil;davet etmek|uitnodigen;hazırlamak|voorbereiden;taşınmak|verhuizen;kutlamak|vieren;uçmak|vliegen;ayrılmak|vertrekken / weggaan;kiralamak|huren;satmak|verkopen;ödemek|betalen;açmak|openen / aanzetten;kapatmak|sluiten / uitzetten;getirmek|meebrengen;götürmek|wegbrengen;birazdan|zo meteen;hemen|meteen;yakında|binnenkort;ileride|later / in de toekomst;önemli|belangrijk;bize|naar ons / bij ons;size|naar jullie / bij u;sonraki|volgende;bir sonraki|de eerstvolgende',
  phrases: [['Gelecek hafta ne yapacaksın?', 'Wat ga je volgende week doen?'], ['Perşembe akşamı döneceğim.', 'Ik kom donderdagavond terug.'], ['Bize gelecek misiniz?', 'Komen jullie bij ons?'], ['Tabii, geleceğiz!', 'Natuurlijk komen we!'], ['Size e-posta göndereceğim.', 'Ik stuur u een e-mail.'], ['Yarın görüşeceğiz, inşallah.', 'We zien elkaar morgen, hopelijk.'], ['Belki gelecek yıl taşınacağız.', 'Misschien verhuizen we volgend jaar.'], ['Birazdan arayacağım.', 'Ik bel zo meteen.']],
  dialog: [['Ahmet', 'Gelecek hafta ne yapacaksın?', 'Wat ga je volgende week doen?'], ['Daan', 'Pazartesi Ankara\'ya gideceğim. Salı günü önemli bir toplantım var.', 'Maandag ga ik naar Ankara. Dinsdag heb ik een belangrijke vergadering.'], ['Ahmet', 'Ne zaman döneceksin?', 'Wanneer kom je terug?'], ['Daan', 'Perşembe akşamı döneceğim. Cuma evde çalışacağım.', 'Donderdagavond. Vrijdag werk ik thuis.'], ['Ahmet', 'Hafta sonu bize gelecek misiniz? Annem mantı yapacak.', 'Komen jullie in het weekend bij ons? Mama maakt mantı.'], ['Daan', 'Tabii, geleceğiz! Ben de tatlı getireceğim.', 'Natuurlijk komen we! Ik neem een toetje mee.']],
  drills: ['fut', 'past'],
  chat: { t: 'Plannen voor het weekend', role: 'Ahmet, de zwager van de cursist', s: 'Vraag wat hij volgende week gaat doen, wanneer hij terugkomt en of hij in het weekend langskomt. Maak samen een plan. Gebruik de -ecek-tijd.' },
  write: 'Schrijf je planning voor volgende week: minstens één ding per dag, met de toekomende tijd.' },

{ n: 17, title: 'İş hayatı', sub: 'Werk, gebiedende wijs en beleefdheid',
  goal: 'Je voert eenvoudige zakelijke gesprekken, geeft en begrijpt instructies, en bent beleefd.',
  grammar: `
<h4>Gebiedende wijs</h4>
<table class="g"><tr><th></th><th>Jij (sen)</th><th>U / jullie (siz)</th><th>Formeel (bordjes, brieven)</th></tr>
<tr><td>gelmek</td><td say>gel</td><td say>gelin</td><td say>geliniz</td></tr>
<tr><td>oturmak</td><td say>otur</td><td say>oturun</td><td say>oturunuz</td></tr>
<tr><td>beklemek</td><td say>bekle</td><td say>bekleyin</td><td say>bekleyiniz</td></tr>
<tr><td>gitmek</td><td say>git</td><td say>gidin</td><td say>gidiniz</td></tr></table>
<p>Ontkenning: <span say>gelme</span> / <span say>gelmeyin</span>, <span say>unutma</span> / <span say>unutmayın</span> (vergeet niet).</p>
<h4>Beleefd vragen</h4>
<p>Een kale gebiedende wijs klinkt al snel bot. Zakelijk zeg je liever:</p>
<table class="g"><tr><td say>Lütfen oturun.</td><td>Gaat u zitten, alstublieft.</td></tr><tr><td say>Bir dakika bekler misiniz?</td><td>Wilt u even wachten?</td></tr><tr><td say>Bana gönderebilir misiniz?</td><td>Kunt u het mij sturen?</td></tr><tr><td say>Rica etsem…</td><td>Als ik u mag vragen …</td></tr></table>
<h4>Bey en Hanım</h4>
<p>Collega's en zakenpartners spreek je aan met de <b>voornaam + Bey</b> (meneer) of <b>+ Hanım</b> (mevrouw): <span say>Murat Bey</span>, <span say>Ayşe Hanım</span>. In een e-mail: <span say>Sayın Murat Bey</span> (Geachte heer …).</p>
<h4>Vaste wensen op het werk</h4>
<p><span say>Kolay gelsin!</span> zeg je tegen iedereen die aan het werk is ('moge het makkelijk gaan'). <span say>İyi çalışmalar!</span> = fijne werkdag. <span say>Hayırlı olsun!</span> = gefeliciteerd (met een nieuwe baan, deal of aankoop).</p>`,
  ex: [['Lütfen buyurun, içeri gelin.', 'Komt u alstublieft binnen.'], ['Teklifimizi e-postayla göndereceğiz.', 'We sturen ons voorstel per e-mail.'], ['Bir dakika bekler misiniz?', 'Wilt u een momentje wachten?'], ['Kolay gelsin!', 'Succes met het werk!']],
  words: 'müşteri|klant;iş arkadaşı|collega;patron|baas;sunum|presentatie;rapor|rapport;teklif|offerte / voorstel;sözleşme|contract;sipariş|bestelling;fatura|factuur;ürün|product;e-posta|e-mail;proje|project;görüşme|gesprek / bespreking;kartvizit|visitekaartje;imzalamak|ondertekenen;göndermek|sturen;göstermek|laten zien;hazır|klaar;acil|dringend;mümkün|mogelijk;tabii|natuurlijk;maalesef|helaas;kolay gelsin|succes met je werk;iyi çalışmalar|fijne werkdag;hayırlı olsun|gefeliciteerd (met iets nieuws);bir dakika|een moment;anlaştık|afgesproken;katılmak|deelnemen / het eens zijn;yardım etmek|helpen;tanıştırmak|voorstellen (aan iemand);maaş|salaris;Bey|meneer (na voornaam);Hanım|mevrouw (na voornaam);sayın|geachte;unutmak|vergeten',
  phrases: [['Murat Bey\'le randevum var.', 'Ik heb een afspraak met de heer Murat.'], ['Lütfen oturun.', 'Gaat u zitten, alstublieft.'], ['Sizi iş arkadaşımla tanıştırayım.', 'Mag ik u aan mijn collega voorstellen.'], ['Teklifi ne zaman gönderebilirsiniz?', 'Wanneer kunt u de offerte sturen?'], ['Sözleşmeyi imzalayalım.', 'Laten we het contract tekenen.'], ['Bu konu acil.', 'Deze kwestie is dringend.'], ['Anlaştık!', 'Afgesproken!'], ['Kolay gelsin!', 'Succes met het werk!']],
  dialog: [['Sekreter', 'Günaydın, buyurun.', 'Goedemorgen, zegt u het maar.'], ['Daan', 'Günaydın. Saat onda Murat Bey\'le randevum var.', 'Goedemorgen. Ik heb om tien uur een afspraak met de heer Murat.'], ['Sekreter', 'Hoş geldiniz. Lütfen oturun. Çay mı, kahve mi alırsınız?', 'Welkom. Gaat u zitten. Wilt u thee of koffie?'], ['Daan', 'Bir çay, lütfen.', 'Een thee, alstublieft.'], ['Murat', 'Daan Bey, hoş geldiniz! Buyurun, içeri gelin.', 'Meneer Daan, welkom! Komt u binnen.'], ['Daan', 'Teşekkür ederim. Teklifimizi getirdim.', 'Dank u. Ik heb ons voorstel meegebracht.'], ['Murat', 'Harika. Fiyatları gösterin, lütfen.', 'Geweldig. Laat u de prijzen eens zien.'], ['Daan', 'Tabii. Sorularınızı e-postayla gönderin.', 'Natuurlijk. Stuurt u uw vragen per e-mail.'], ['Murat', 'Anlaştık. Kolay gelsin!', 'Afgesproken. Succes!']],
  drills: ['imp', 'fut'],
  chat: { t: 'Klantbezoek', role: 'Murat Bey, inkoopmanager bij een Turks bedrijf', s: 'De cursist komt een offerte bespreken. Verwelkom hem, bied thee aan, vraag naar prijs, levertijd en het contract, en sluit beleefd af. Gebruik Bey/Hanım en beleefde verzoeken.' },
  write: 'Schrijf een korte zakelijke e-mail aan "Sayın Murat Bey": bedank voor de afspraak, zeg wanneer je de offerte stuurt en sluit beleefd af.' },

{ n: 18, review: [13, 14, 15, 16, 17], title: 'Herhaling 3', sub: 'Alles uit les 13–17',
  goal: 'Je vertelt in drie tijden: wat er gebeurde, wat er nu speelt en wat je van plan bent.',
  grammar: `
<table class="g"><tr><th>Tijd</th><th>Gebruik</th><th>Voorbeeld</th></tr>
<tr><td>-di</td><td>afgerond verleden</td><td say>Dün geldim.</td></tr>
<tr><td>-iyor</td><td>nu / gewoonte / vaste afspraak</td><td say>Şimdi çalışıyorum.</td></tr>
<tr><td>-ecek</td><td>plan / voorspelling</td><td say>Yarın gideceğim.</td></tr>
<tr><td>gebiedende wijs</td><td>instructie</td><td say>Lütfen bekleyin.</td></tr></table>
<table class="g"><tr><th>Constructie</th><th>Voorbeeld</th></tr>
<tr><td>bezitter-(n)ın + bezit-(s)ı</td><td say>Ahmet'in arabası</td></tr>
<tr><td>soortsamenstelling</td><td say>Türk kahvesi</td></tr>
<tr><td>datum + locatief</td><td say>12 Eylül'de</td></tr></table>
<p><b>Zelftest:</b> kun je in twee minuten vertellen wat je vorige week deed, wat je nu doet en wat je volgende week gaat doen? Dan zit je op A2.1.</p>`,
  ex: [['Geçen hafta İzmir\'deydim, şimdi Ankara\'dayım, yarın İstanbul\'a gideceğim.', 'Vorige week was ik in İzmir, nu ben ik in Ankara, morgen ga ik naar Istanbul.']],
  dialog: [['Murat', 'Daan Bey, geçen hafta teklifimizi aldınız mı?', 'Meneer Daan, heeft u vorige week ons voorstel ontvangen?'], ['Daan', 'Evet, aldım. Şu anda inceliyoruz.', 'Ja. We bekijken het op dit moment.'], ['Murat', 'Ne zaman cevap vereceksiniz?', 'Wanneer geeft u antwoord?'], ['Daan', 'Cuma gününe kadar e-posta göndereceğim.', 'Ik stuur voor vrijdag een e-mail.'], ['Murat', 'Harika. Müdürümüzün sorusu var: teslimat ne zaman olacak?', 'Geweldig. Onze directeur heeft een vraag: wanneer is de levering?'], ['Daan', 'Siparişten üç hafta sonra.', 'Drie weken na de bestelling.']],
  drills: ['gen', 'izafet', 'past', 'pastneg', 'fut', 'imp', 'date'],
  chat: { t: 'Bijpraten na een reis', role: 'een Turkse vriend(in) die de cursist een maand niet heeft gezien', s: 'Vraag wat hij de afgelopen maand heeft gedaan, hoe het nu gaat en wat zijn plannen zijn. Wissel verleden, heden en toekomst af.' },
  write: 'Schrijf een e-mail aan je schoonfamilie: wat je vorige maand deed, hoe het nu gaat en wanneer je naar Turkije komt.' },

// ───────────────────────── FASE 4 ─────────────────────────
{ n: 19, title: 'Genellikle…', sub: 'Gewoontes: de geniş zaman (aorist)',
  goal: 'Je praat over hobby\'s en gewoontes, en doet en beantwoordt beleefde aanbiedingen.',
  grammar: `
<h4>Waarvoor?</h4>
<p>De geniş zaman ('brede tijd') gebruik je voor gewoontes, algemene waarheden, aanbiedingen en beleefde verzoeken: <span say>Çay içer misiniz?</span> (Wilt u thee?), <span say>Ben yaparım.</span> (Dat doe ik wel.)</p>
<h4>Vorming</h4>
<table class="g"><tr><th>Stam</th><th>Uitgang</th><th>Voorbeeld</th></tr>
<tr><td>eindigt op klinker</td><td>-r</td><td say>okur, bekler, söyler</td></tr>
<tr><td>één lettergreep, medeklinker</td><td>-ar / -er</td><td say>yapar, içer, sever, yazar</td></tr>
<tr><td>meer lettergrepen, medeklinker</td><td>-ır / -ir / -ur / -ür</td><td say>çalışır, öğrenir, oturur</td></tr></table>
<p><b>13 uitzonderingen</b> (één lettergreep, toch -ir/-ır/-ur/-ür): almak → <span say>alır</span>, bilmek → <span say>bilir</span>, bulmak → <span say>bulur</span>, durmak → <span say>durur</span>, gelmek → <span say>gelir</span>, görmek → <span say>görür</span>, kalmak → <span say>kalır</span>, olmak → <span say>olur</span>, ölmek → <span say>ölür</span>, sanmak → <span say>sanır</span>, vermek → <span say>verir</span>, varmak → <span say>varır</span>, vurmak → <span say>vurur</span>.</p>
<p>Uitgangen: <span say>gelirim, gelirsin, gelir, geliriz, gelirsiniz, gelirler</span>.</p>
<h4>Ontkenning (onregelmatig!)</h4>
<table class="g"><tr><td say>gelmem</td><td say>gelmeyiz</td></tr><tr><td say>gelmezsin</td><td say>gelmezsiniz</td></tr><tr><td say>gelmez</td><td say>gelmezler</td></tr></table>
<p>Bij ik en wij geen z: <b>-mem, -meyiz</b>; verder <b>-mez</b>.</p>
<h4>Hoe vaak?</h4>
<p><b>sık sık</b> (vaak), <b>haftada iki kez</b> (twee keer per week), <b>ayda bir</b> (eens per maand), <b>nadiren</b> (zelden).</p>`,
  ex: [['Tavla oynar mısın?', 'Speel je backgammon?'], ['Hafta sonları futbol izlerim.', 'In het weekend kijk ik voetbal.'], ['Ben kahve içmem, çay içerim.', 'Ik drink geen koffie, ik drink thee.'], ['Yardım eder misiniz?', 'Wilt u helpen?']],
  words: 'spor|sport;futbol|voetbal;maç|wedstrijd;takım|team / ploeg;tutmak|supporteren voor / vasthouden;hobi|hobby;şarkı|lied;şarkı söylemek|zingen;dans etmek|dansen;resim yapmak|tekenen / schilderen;bisiklet|fiets;yürüyüş|wandeling;film|film;sinema|bioscoop;oyun|spel;oynamak|spelen;tavla|backgammon;boş zaman|vrije tijd;sık sık|vaak;nadiren|zelden;haftada iki kez|twee keer per week;ayda bir|eens per maand;hep|altijd;tercih etmek|verkiezen;ilgilenmek|geïnteresseerd zijn in (+ile);hoşlanmak|leuk vinden (+ablatief);nefret etmek|een hekel hebben aan;sıkılmak|zich vervelen;memnuniyetle|met genoegen;seyretmek|kijken naar;gitar|gitaar;çalmak|bespelen (instrument);öğretmek|onderwijzen / leren aan;yemek tarifi|recept',
  phrases: [['Boş zamanlarında ne yaparsın?', 'Wat doe je in je vrije tijd?'], ['Haftada iki kez spor yaparım.', 'Ik sport twee keer per week.'], ['Çay içer misiniz?', 'Wilt u thee?'], ['Memnuniyetle!', 'Graag!'], ['Ben et yemem.', 'Ik eet geen vlees (nooit).'], ['Hangi takımı tutuyorsun?', 'Voor welk team ben je?'], ['Ben yaparım, siz oturun.', 'Ik doe het wel, gaat u zitten.'], ['Pencereyi açar mısın?', 'Wil je het raam opendoen?']],
  dialog: [['Kayınpeder', 'Tavla oynar mısın?', 'Speel je backgammon?'], ['Daan', 'Biraz oynarım, ama iyi oynamam.', 'Ik speel een beetje, maar niet goed.'], ['Kayınpeder', 'Gel, öğretirim! Futbolu sever misin?', 'Kom, ik leer het je! Hou je van voetbal?'], ['Daan', 'Severim. Ajax\'ı tutarım. Siz hangi takımı tutarsınız?', 'Ja. Ik ben voor Ajax. Voor welk team bent u?'], ['Kayınpeder', 'Ben Galatasaraylıyım tabii! Hafta sonları hep maç izlerim.', 'Ik ben natuurlijk voor Galatasaray! In het weekend kijk ik altijd voetbal.'], ['Daan', 'Çay içer misiniz? Ben yaparım.', 'Wilt u thee? Ik zet het wel.'], ['Kayınpeder', 'Memnuniyetle!', 'Graag!']],
  drills: ['aor', 'aorneg'],
  chat: { t: 'Hobby\'s met je schoonvader', role: 'de Turkse schoonvader van de cursist, gek op tavla en voetbal; hij zegt "sen"', s: 'Praat over hobby\'s en gewoontes: wat doet hij in zijn vrije tijd, welk team steunt hij, hoe vaak sport hij. Bied thee aan. Gebruik de geniş zaman.' },
  write: 'Beschrijf je vrije tijd: wat doe je vaak, soms, nooit? (6 zinnen met de geniş zaman, ook ontkennend)' },

{ n: 20, title: 'Yapabilir miyim?', sub: 'Kunnen, mogen en moeten',
  goal: 'Je vraagt toestemming, zegt wat je wel en niet kunt, en wat moet of verboden is.',
  grammar: `
<h4>Kunnen / mogen: -(y)ebil- / -(y)abil-</h4>
<p>Stam + <b>(y)ebil</b> of <b>(y)abil</b> (kleine harmonie), daarna de geniş zaman van bil: <span say>gelebilirim</span>, <span say>yapabilirim</span>, <span say>okuyabilirim</span>.</p>
<p>Vraag om toestemming: <span say>Fotoğraf çekebilir miyim?</span> (Mag ik een foto maken?) Beleefd verzoek: <span say>Yardım edebilir misiniz?</span></p>
<h4>Niet kunnen: -(y)eme- / -(y)ama-</h4>
<p>Let op: de negatie gebruikt <b>geen</b> bil: <span say>gelemem</span>, <span say>gelemezsin</span>, <span say>gelemez</span>, <span say>gelemeyiz</span>. Ook in andere tijden: <span say>gelemiyorum</span>, <span say>gelemedim</span>.</p>
<h4>Moeten: -meli / -malı</h4>
<p><span say>gitmeliyim</span> (ik moet gaan), <span say>dinlenmelisin</span> (je moet uitrusten), <span say>gitmemeliyiz</span> (we moeten niet gaan).</p>
<h4>Nodig: lazım / gerek</h4>
<p>Met de infinitief: <span say>Bilet almak lazım.</span> (Je moet een kaartje kopen.) Met een zelfstandig naamwoord: <span say>Bana bir taksi lazım.</span> (Ik heb een taxi nodig.)</p>
<h4>Verboden</h4>
<p><span say>Sigara içmek yasak.</span> (Roken verboden.) Op bordjes: <span say>Sigara içilmez.</span>, <span say>Park yapılmaz.</span></p>`,
  ex: [['Burada fotoğraf çekebilir miyim?', 'Mag ik hier foto\'s maken?'], ['Maalesef yarın gelemem.', 'Helaas kan ik morgen niet komen.'], ['Erken kalkmalıyım.', 'Ik moet vroeg opstaan.'], ['Pasaport lazım mı?', 'Is een paspoort nodig?']],
  words: 'lazım|nodig;gerek|nodig;zorunda|verplicht;izin|toestemming / verlof;yasak|verboden;serbest|vrij;imkansız|onmogelijk;zor|moeilijk;kolay|makkelijk;yardım|hulp;bir şey|iets;hiçbir şey|niets;herkes|iedereen;kimse|niemand;her şey|alles;dikkat|let op / aandacht;dikkatli|voorzichtig;sigara|sigaret;park etmek|parkeren;girmek|binnengaan;çıkmak|naar buiten gaan / vertrekken;giriş|ingang;çıkış|uitgang;açık|open;kapalı|gesloten;sıra|rij / beurt;acele etmek|zich haasten;gerekli|noodzakelijk;bırakmak|achterlaten / loslaten;gişe|loket;vestiyer|garderobe;sormak|vragen;cevap|antwoord;tekrar etmek|herhalen',
  phrases: [['Fotoğraf çekebilir miyim?', 'Mag ik een foto maken?'], ['Yardım edebilir misiniz?', 'Kunt u mij helpen?'], ['Daha yavaş konuşabilir misiniz?', 'Kunt u langzamer praten?'], ['Maalesef gelemiyorum.', 'Helaas kan ik niet komen.'], ['Gitmem lazım.', 'Ik moet gaan.'], ['Burada sigara içmek yasak.', 'Hier is roken verboden.'], ['Ne yapmalıyım?', 'Wat moet ik doen?'], ['Sıra kimde?', 'Wie is er aan de beurt?']],
  dialog: [['Daan', 'Affedersiniz, burada fotoğraf çekebilir miyim?', 'Pardon, mag ik hier foto\'s maken?'], ['Görevli', 'Hayır, maalesef burada fotoğraf çekmek yasak.', 'Nee, helaas is fotograferen hier verboden.'], ['Daan', 'Peki, çantamı nereye bırakabilirim?', 'Goed, waar kan ik mijn tas laten?'], ['Görevli', 'Girişte vestiyer var. Orada bırakmalısınız.', 'Bij de ingang is een garderobe. Daar moet u hem achterlaten.'], ['Daan', 'Bilet almak lazım mı?', 'Moet ik een kaartje kopen?'], ['Görevli', 'Evet, gişeden alabilirsiniz.', 'Ja, die kunt u bij het loket kopen.'], ['Daan', 'Türkçeyi iyi konuşamıyorum. Yavaş konuşabilir misiniz?', 'Ik spreek niet goed Turks. Kunt u langzaam praten?'], ['Görevli', 'Tabii! Ama çok iyi konuşuyorsunuz.', 'Natuurlijk! Maar u spreekt het heel goed.']],
  drills: ['abil', 'meli'],
  chat: { t: 'In het museum', role: 'een medewerker van het Topkapı-paleis', s: 'De cursist stelt vragen over wat mag en niet mag: foto\'s, tassen, kaartjes, openingstijden. Antwoord met -ebil-, -meli, lazım en yasak.' },
  write: 'Geef een Turkse bezoeker in Nederland 6 tips: wat moet hij doen, wat kan hij doen en wat mag niet?' },

{ n: 21, title: 'Geçmiş olsun', sub: 'Lichaam en gezondheid',
  goal: 'Je zegt wat je mankeert, begrijpt de dokter en de apotheek, en wenst beterschap.',
  grammar: `
<h4>Pijn: ağrımak</h4>
<p>Het lichaamsdeel krijgt een bezitsuitgang en is het onderwerp: <span say>Başım ağrıyor.</span> (Mijn hoofd doet pijn.) <span say>Midem ağrıyor.</span> (Ik heb buikpijn.) <span say>Neren ağrıyor?</span> (Waar doet het pijn?)</p>
<h4>Hebben met var</h4>
<p><span say>Ateşim var.</span> (Ik heb koorts.) <span say>Öksürüğüm var.</span> (Ik heb een hoest.) <span say>Alerjim var.</span> (Ik heb een allergie.)</p>
<h4>Hoe lang al? -dir</h4>
<p><span say>Üç gündür hastayım.</span> (Ik ben al drie dagen ziek.) <span say>İki haftadır öksürüyorum.</span> Vraag: <span say>Ne zamandan beri?</span> (Sinds wanneer?)</p>
<h4>Instructies van de dokter</h4>
<p>Gebiedende wijs met hoe vaak: <span say>Günde üç kez alın.</span> (Neem het drie keer per dag in.) <span say>Yemekten sonra.</span> (Na het eten.) <span say>Bol su için.</span> (Drink veel water.)</p>
<h4>Wensen</h4>
<p><span say>Geçmiş olsun!</span> zeg je tegen iedereen die ziek is of pech heeft gehad ('moge het voorbij zijn'). Antwoord: <span say>Sağ ol.</span></p>
<p class="note">Algemeen alarmnummer in Turkije: <b>112</b>. Apotheken zijn herkenbaar aan een rode <b>E</b> (eczane); 's nachts is er altijd een dienstapotheek (<i>nöbetçi eczane</i>).</p>`,
  ex: [['Kendimi iyi hissetmiyorum.', 'Ik voel me niet goed.'], ['Başım ve boğazım ağrıyor.', 'Mijn hoofd en keel doen pijn.'], ['İki gündür ateşim var.', 'Ik heb al twee dagen koorts.'], ['Geçmiş olsun!', 'Beterschap!']],
  words: 'baş|hoofd;göz|oog;kulak|oor;burun|neus;ağız|mond;diş|tand;boğaz|keel;kol|arm;el|hand;parmak|vinger;bacak|been;ayak|voet;sırt|rug;mide|maag / buik;kalp|hart;ateş|koorts / vuur;grip|griep;öksürük|hoest;öksürmek|hoesten;ilaç|medicijn;reçete|recept (van de dokter);ağrı|pijn;ağrımak|pijn doen;hastalanmak|ziek worden;muayene|onderzoek;acil servis|spoedeisende hulp;ambulans|ambulance;sağlık|gezondheid;geçmiş olsun|beterschap;iyileşmek|beter worden;alerji|allergie;günde|per dag;bol|veel / ruim;nöbetçi eczane|dienstapotheek;neren|waar (bij jou)',
  phrases: [['Kendimi iyi hissetmiyorum.', 'Ik voel me niet goed.'], ['Başım ağrıyor.', 'Ik heb hoofdpijn.'], ['Ateşim var.', 'Ik heb koorts.'], ['Üç gündür öksürüyorum.', 'Ik hoest al drie dagen.'], ['Doktora gitmem lazım.', 'Ik moet naar de dokter.'], ['Bu ilacı günde kaç kez almalıyım?', 'Hoe vaak per dag moet ik dit medicijn innemen?'], ['Penisilin alerjim var.', 'Ik ben allergisch voor penicilline.'], ['Geçmiş olsun!', 'Beterschap!']],
  dialog: [['Doktor', 'Geçmiş olsun. Şikayetiniz ne?', 'Beterschap. Wat zijn uw klachten?'], ['Daan', 'Başım ağrıyor ve ateşim var. Boğazım da ağrıyor.', 'Ik heb hoofdpijn en koorts. Mijn keel doet ook pijn.'], ['Doktor', 'Ne zamandan beri?', 'Sinds wanneer?'], ['Daan', 'Üç gündür.', 'Al drie dagen.'], ['Doktor', 'Öksürüğünüz var mı?', 'Heeft u een hoest?'], ['Daan', 'Evet, biraz öksürüyorum.', 'Ja, ik hoest een beetje.'], ['Doktor', 'Grip, endişelenmeyin. Bu ilacı günde üç kez alın. Bol su için ve dinlenin.', 'Het is griep, maakt u zich geen zorgen. Neem dit medicijn drie keer per dag. Drink veel water en rust uit.'], ['Daan', 'Teşekkür ederim, doktor bey.', 'Dank u wel, dokter.']],
  drills: ['agri', 'p1s', 'imp'],
  chat: { t: 'Bij de huisarts', role: 'een rustige huisarts in Istanbul', s: 'De cursist voelt zich ziek. Vraag naar zijn klachten, sinds wanneer, koorts, allergieën. Geef advies en uitleg over het medicijn. Wens beterschap.' },
  write: 'Je bent ziek. Schrijf een bericht aan je Turkse collega: wat je hebt, sinds wanneer, en dat je vandaag niet kunt komen.' },

{ n: 22, title: 'Hava nasıl?', sub: 'Weer, met en zonder: -li, -siz, -le',
  goal: 'Je praat over het weer en de seizoenen en beschrijft dingen met en zonder.',
  grammar: `
<h4>-li / -lı / -lu / -lü: met, voorzien van</h4>
<p><span say>sütlü kahve</span> (koffie met melk), <span say>şekerli çay</span> (thee met suiker), <span say>güneşli</span> (zonnig), <span say>bulutlu</span> (bewolkt). Ook afkomst: <span say>İstanbullu</span>.</p>
<h4>-siz / -sız / -suz / -süz: zonder</h4>
<p><span say>şekersiz</span> (zonder suiker), <span say>sütsüz</span> (zonder melk), <span say>işsiz</span> (werkloos), <span say>tuzsuz</span> (zonder zout).</p>
<h4>-(y)le / -(y)la of ile: met, samen met, per</h4>
<p><span say>eşimle</span> (met mijn partner), <span say>otobüsle</span> (met de bus), <span say>arabayla</span> (met de auto), <span say>kartla</span> (met de kaart). Los geschreven: <span say>Ahmet ile</span>.</p>
<p>Verschil: <b>sütlü kahve</b> = koffie die melk bevat; <b>sütle</b> = met behulp van / samen met melk.</p>
<h4>Het weer</h4>
<p><span say>Hava nasıl?</span> (Hoe is het weer?) <span say>Hava sıcak / soğuk / güzel.</span> <span say>Yağmur yağıyor.</span> (Het regent.) <span say>Kar yağıyor.</span> (Het sneeuwt.) <span say>Yirmi beş derece.</span> (Vijfentwintig graden.)</p>
<p>Koffie bestellen: <span say>sade</span> (zonder suiker), <span say>az şekerli</span>, <span say>orta şekerli</span>, <span say>şekerli</span>.</p>`,
  ex: [['Bugün hava güneşli.', 'Vandaag is het zonnig.'], ['Sütlü, şekersiz bir kahve, lütfen.', 'Een koffie met melk, zonder suiker, alstublieft.'], ['İşe bisikletle gidiyorum.', 'Ik ga met de fiets naar het werk.'], ['Eşimle Antalya\'ya gittim.', 'Ik ben met mijn partner naar Antalya geweest.']],
  words: 'hava|weer / lucht;güneş|zon;güneşli|zonnig;yağmur|regen;yağmurlu|regenachtig;kar|sneeuw;karlı|besneeuwd;rüzgar|wind;rüzgarlı|winderig;bulut|wolk;bulutlu|bewolkt;ılık|lauw / zacht;derece|graad;şemsiye|paraplu;hava durumu|weerbericht;yağmak|vallen (regen, sneeuw);süt|melk;sütlü|met melk;şekerli|met suiker;şekersiz|zonder suiker;sade|naturel / zonder suiker;orta şekerli|half zoet;buz|ijs;kuru|droog;ıslak|nat;nem|vochtigheid;fırtına|storm;gökyüzü|hemel;ile|met;işsiz|werkloos;tuzsuz|zonder zout;sakin|rustig;kalabalık|druk / mensenmassa;sadece|alleen / maar',
  phrases: [['Bugün hava nasıl?', 'Hoe is het weer vandaag?'], ['Hava çok sıcak, otuz beş derece!', 'Het is erg heet, vijfendertig graden!'], ['Amsterdam\'da yine yağmur yağıyor.', 'In Amsterdam regent het weer.'], ['Şemsiyeni unutma!', 'Vergeet je paraplu niet!'], ['Orta şekerli bir Türk kahvesi, lütfen.', 'Een half zoete Turkse koffie, alstublieft.'], ['Sütsüz çay içerim.', 'Ik drink thee zonder melk.'], ['Metroyla gidelim.', 'Laten we met de metro gaan.'], ['Kışın Hollanda\'da hava soğuk ve rüzgarlı.', 'In de winter is het in Nederland koud en winderig.']],
  dialog: [['Selin', 'Bugün orada hava nasıl?', 'Hoe is het weer daar vandaag?'], ['Daan', 'Burada yağmurlu ve rüzgarlı, sadece on iki derece. İstanbul\'da nasıl?', 'Hier is het regenachtig en winderig, maar twaalf graden. Hoe is het in Istanbul?'], ['Selin', 'İstanbul\'da hava güneşli, yirmi beş derece.', 'In Istanbul is het zonnig, vijfentwintig graden.'], ['Daan', 'Şanslısın! Ben şemsiyeyle çıkıyorum.', 'Bofkont! Ik ga met een paraplu naar buiten.'], ['Selin', 'Gelecek hafta İstanbul\'a geldiğinde benimle kahve içer misin?', 'Drink je volgende week koffie met me als je in Istanbul bent?'], ['Daan', 'Tabii. Ben sütlü, şekersiz kahve içerim. Sen?', 'Natuurlijk. Ik drink koffie met melk, zonder suiker. En jij?'], ['Selin', 'Ben Türk kahvesi, orta şekerli.', 'Ik een Turkse koffie, half zoet.']],
  drills: ['li', 'ile'],
  chat: { t: 'Weerpraatje aan de telefoon', role: 'Selin, een collega in Istanbul', s: 'Vergelijk het weer in Istanbul en Nederland, praat over seizoenen en spreek af om koffie te drinken. Vraag hoe hij zijn koffie wil.' },
  write: 'Beschrijf de vier seizoenen in Nederland en in Turkije: welk weer, wat draag je, wat drink je? (6 zinnen met -li/-siz)' },

{ n: 23, title: 'Bence…', sub: 'Mening geven en zinnen verbinden',
  goal: 'Je geeft je mening, legt uit waarom en maakt langere zinnen.',
  grammar: `
<h4>Voegwoorden</h4>
<table class="g"><tr><td say>ve</td><td>en</td><td say>ama / fakat</td><td>maar</td></tr><tr><td say>veya / ya da</td><td>of</td><td say>çünkü</td><td>omdat (zin erna)</td></tr><tr><td say>bu yüzden</td><td>daarom</td><td say>yani</td><td>dus, dat wil zeggen</td></tr><tr><td say>hem … hem …</td><td>zowel … als</td><td say>ne … ne …</td><td>noch … noch</td></tr></table>
<p><span say>Türkçe öğreniyorum çünkü eşimin ailesi Türk.</span></p>
<h4>Infinitief als zelfstandig naamwoord</h4>
<p>Iets leuk vinden of willen: <b>-mek istemek</b> en <b>-meyi sevmek</b>.</p>
<table class="g"><tr><td say>Türkiye'ye gitmek istiyorum.</td><td>Ik wil naar Turkije.</td></tr><tr><td say>Yüzmeyi seviyorum.</td><td>Ik zwem graag.</td></tr><tr><td say>Yemek yapmayı sever misin?</td><td>Kook je graag?</td></tr><tr><td say>Türkçe öğrenmek zor değil.</td><td>Turks leren is niet moeilijk.</td></tr></table>
<p>Met <b>sevmek</b> krijgt de infinitief de accusatief: <b>-meyi / -mayı</b>.</p>
<h4>Om te: -mek için</h4>
<p><span say>Türkçe öğrenmek için her gün çalışıyorum.</span> (Om Turks te leren studeer ik elke dag.)</p>
<h4>Mening</h4>
<p><span say>Bence</span> (volgens mij), <span say>sence</span> (volgens jou), <span say>bana göre</span> (naar mijn idee). <span say>Haklısın.</span> (Je hebt gelijk.) <span say>Katılıyorum / katılmıyorum.</span> (Ik ben het (niet) eens.)</p>`,
  ex: [['Bence İstanbul çok güzel ama çok kalabalık.', 'Volgens mij is Istanbul heel mooi maar erg druk.'], ['Türkçe öğrenmeyi seviyorum.', 'Ik leer graag Turks.'], ['Haklısın.', 'Je hebt gelijk.'], ['Hem çay hem kahve içerim.', 'Ik drink zowel thee als koffie.']],
  words: 'çünkü|omdat;ama|maar;fakat|maar (formeel);veya|of;ya da|of;yani|dus / dat wil zeggen;bu yüzden|daarom;eğer|als (voorwaarde);o zaman|dan / in dat geval;bence|volgens mij;sence|volgens jou;bana göre|naar mijn idee;düşünmek|denken;sanmak|denken / menen;katılıyorum|ik ben het eens;haklısın|je hebt gelijk;fikir|idee / mening;galiba|waarschijnlijk;aslında|eigenlijk;özellikle|vooral;mesela|bijvoorbeeld;gerçekten|echt;ayrıca|bovendien;hem … hem|zowel … als;ne … ne|noch … noch;için|voor / om te;beri|sinds;rağmen|ondanks;farklı|anders / verschillend;aynı|hetzelfde;mantıklı|logisch;kelime|woord;gramer|grammatica;kanal|gracht / kanaal;ikisi de|allebei',
  phrases: [['Sence hangisi daha güzel?', 'Welke vind jij mooier?'], ['Bence ikisi de güzel.', 'Volgens mij zijn ze allebei mooi.'], ['Türkçe öğreniyorum çünkü eşimin ailesi Türk.', 'Ik leer Turks omdat de familie van mijn partner Turks is.'], ['Haklısın, ama…', 'Je hebt gelijk, maar …'], ['Aslında çok zor değil.', 'Eigenlijk is het niet zo moeilijk.'], ['Yemek yapmayı çok seviyorum.', 'Ik kook heel graag.'], ['Bu yüzden her gün çalışıyorum.', 'Daarom studeer ik elke dag.'], ['Bu konuda katılmıyorum.', 'Daarover ben ik het niet eens.']],
  dialog: [['Zeynep', 'Sence İstanbul mu güzel, Amsterdam mı?', 'Wat vind jij mooier, Istanbul of Amsterdam?'], ['Daan', 'Bence ikisi de güzel ama çok farklı. İstanbul çok büyük ve kalabalık, Amsterdam daha sakin.', 'Volgens mij zijn ze allebei mooi, maar heel verschillend. Istanbul is heel groot en druk, Amsterdam is rustiger.'], ['Zeynep', 'Haklısın. Ben İstanbul\'u seviyorum çünkü deniz var.', 'Je hebt gelijk. Ik hou van Istanbul omdat er een zee is.'], ['Daan', 'Amsterdam\'da da su var ama deniz yok, kanallar var!', 'In Amsterdam is ook water, maar geen zee: er zijn grachten!'], ['Zeynep', 'Türkçe öğrenmek zor mu?', 'Is Turks leren moeilijk?'], ['Daan', 'Aslında gramer mantıklı, ama kelimeler zor. Bu yüzden her gün çalışıyorum.', 'Eigenlijk is de grammatica logisch, maar de woorden zijn moeilijk. Daarom studeer ik elke dag.']],
  drills: ['inf', 'aor'],
  chat: { t: 'Discussie aan tafel', role: 'Zeynep, een nicht die graag discussieert, aan de eettafel', s: 'Vraag de mening van de cursist over Nederland versus Turkije (eten, weer, werk, steden) en vraag steeds "neden?". Geef zelf ook je mening.' },
  write: 'Geef je mening in 6–8 zinnen: wat vind je van Turkije en Nederland? Gebruik bence, çünkü, ama en bu yüzden.' },

{ n: 24, title: 'Bayramınız kutlu olsun', sub: 'Familiebezoek, feestdagen en vaste wensen',
  goal: 'Je kent de belangrijkste gewoontes en vaste uitdrukkingen en voelt je thuis bij een familiebezoek.',
  grammar: `
<p>Turks zit vol vaste wensen voor bijna elke situatie. Ze correct gebruiken maakt meer indruk dan perfecte grammatica.</p>
<table class="g"><tr><th>Situatie</th><th>Jij zegt</th><th>Antwoord</th></tr>
<tr><td>Iemand kookte voor je</td><td say>Eline sağlık!</td><td say>Afiyet olsun.</td></tr>
<tr><td>Begin van de maaltijd</td><td say>Afiyet olsun!</td><td say>Teşekkürler, size de.</td></tr>
<tr><td>Iemand is aan het werk</td><td say>Kolay gelsin!</td><td say>Sağ ol.</td></tr>
<tr><td>Iemand niest</td><td say>Çok yaşa!</td><td say>Sen de gör!</td></tr>
<tr><td>Ziekte of pech</td><td say>Geçmiş olsun!</td><td say>Sağ ol.</td></tr>
<tr><td>Iets nieuws gekocht</td><td say>Güle güle kullan!</td><td say>Sağ ol.</td></tr>
<tr><td>Nieuwe baan, huis, deal</td><td say>Hayırlı olsun!</td><td say>Teşekkür ederim.</td></tr>
<tr><td>Iemand komt van de kapper of uit bad</td><td say>Sıhhatler olsun!</td><td say>Teşekkürler.</td></tr>
<tr><td>Overlijden</td><td say>Başınız sağ olsun.</td><td say>Dostlar sağ olsun.</td></tr>
<tr><td>Feestdag</td><td say>Bayramınız kutlu olsun!</td><td say>Sizin de bayramınız kutlu olsun.</td></tr>
<tr><td>Verjaardag</td><td say>İyi ki doğdun!</td><td say>Teşekkürler!</td></tr></table>
<h4>Gewoontes bij een bezoek</h4>
<ul><li>Schoenen uit bij de deur; vaak krijg je <b>terlik</b> (slippers).</li>
<li>Ouderen begroet je met respect. Bij <b>bayram</b> kussen jongeren traditioneel de hand van ouderen (<b>el öpmek</b>) en raken die met het voorhoofd aan.</li>
<li>Je krijgt altijd iets aangeboden (<b>ikram</b>). Eén keer beleefd weigeren is normaal; de gastheer biedt het dan nog eens aan.</li>
<li>Na Turkse koffie wordt soms koffiedik gelezen (<b>fal</b>), voor de gezelligheid.</li>
<li><b>Maşallah</b> zeg je bij bewondering (voor een baby, een huis), om het 'boze oog' (<b>nazar</b>) af te weren.</li></ul>
<h4>Feestdagen</h4>
<p><b>Ramazan Bayramı</b> (Suikerfeest, ook <i>Şeker Bayramı</i>) en <b>Kurban Bayramı</b> (Offerfeest) vallen elk jaar ongeveer elf dagen eerder, omdat ze de maankalender volgen. Nationale feestdagen zijn onder andere 23 april, 19 mei, 30 augustus en 29 oktober (Dag van de Republiek).</p>
<h4>Toegift: -miş (horen zeggen)</h4>
<p>Je hoort vaak <b>-miş</b>: iets wat je niet zelf hebt gezien, of een verrassing. <span say>Çok güzel olmuş!</span> (Het is heel mooi geworden!) <span say>Ahmet gelmiş.</span> (Ahmet is gekomen, zo hoor ik.) Herkennen is op A2 genoeg.</p>`,
  ex: [['Eline sağlık, çok güzel olmuş!', 'Complimenten aan de kok, het is heerlijk geworden!'], ['Bayramınız kutlu olsun!', 'Fijne feestdagen!'], ['Çok yaşa!', 'Gezondheid!'], ['Güle güle kullan!', 'Veel plezier ermee!']],
  words: 'bayram|feestdag;Ramazan Bayramı|Suikerfeest;Kurban Bayramı|Offerfeest;bayramınız kutlu olsun|fijne feestdagen;el öpmek|de hand kussen (respect);misafirlik|op visite gaan;ikram etmek|aanbieden (eten, drinken);eline sağlık|complimenten (voor het eten);afiyet olsun|eet smakelijk;çok yaşa|gezondheid (na niezen);sen de gör|jij ook (antwoord op çok yaşa);başınız sağ olsun|gecondoleerd;güle güle kullan|veel plezier ermee;sıhhatler olsun|wel bekome het (na bad of kapper);tebrikler|gefeliciteerd;iyi ki doğdun|fijne verjaardag;nazar|het boze oog;nazar boncuğu|boze-oogkraal;lokum|lokum (Turks fruit);baklava|baklava;sofra|(gedekte) eettafel;terlik|slippers / pantoffels;büyükler|ouderen;saygı|respect;gelenek|traditie;fal|koffiedik lezen / waarzeggerij;kısmet|lot;buyur|kom binnen / ga je gang;rahat|comfortabel / op je gemak;ev sahibi|gastheer / gastvrouw;dostlar sağ olsun|dank u (antwoord op condoleance);bir tane daha|nog eentje',
  phrases: [['Bayramınız kutlu olsun!', 'Fijne feestdagen!'], ['Eline sağlık, çok lezzetli!', 'Complimenten, heel lekker!'], ['Teşekkürler, çok tokum.', 'Dank u, ik zit vol.'], ['Ayakkabılarımı çıkarayım mı?', 'Zal ik mijn schoenen uitdoen?'], ['Zahmet etmeyin, ben hallederim.', 'Doet u geen moeite, ik regel het wel.'], ['Maşallah, ne güzel bir bebek!', 'Wat een prachtige baby!'], ['Başınız sağ olsun.', 'Gecondoleerd.'], ['Kolay gelsin, yardım edeyim mi?', 'Succes, zal ik helpen?']],
  dialog: [['Daan', 'Bayramınız kutlu olsun!', 'Fijne feestdagen!'], ['Babaanne', 'Sağ ol oğlum, senin de bayramın kutlu olsun. Gel, otur.', 'Dank je, jongen, jij ook fijne feestdagen. Kom, ga zitten.'], ['Babaanne', 'Baklava ye! Ben yaptım.', 'Eet wat baklava! Ik heb het zelf gemaakt.'], ['Daan', 'Eline sağlık, çok güzel olmuş!', 'Complimenten, het is heerlijk geworden!'], ['Babaanne', 'Afiyet olsun. Bir tane daha al!', 'Eet smakelijk. Neem er nog een!'], ['Daan', 'Teşekkürler, çok tokum. Ama bir Türk kahvesi içerim.', 'Dank u, ik zit vol. Maar een Turkse koffie wil ik wel.'], ['Babaanne', 'Tabii, hemen yaparım. Sonra falına bakarım!', 'Natuurlijk, ik zet hem meteen. Daarna lees ik je koffiedik!']],
  drills: ['abil', 'aor', 'fut', 'past'],
  chat: { t: 'Bayram-bezoek', role: 'de oma (babaanne) van de partner van de cursist, gastvrij en een tikje plagerig', s: 'Het is bayram. Verwelkom hem, bied herhaaldelijk eten en koffie aan, vraag naar zijn werk en of hij al kinderen wil. Gebruik veel vaste wensen en kijk of hij de juiste antwoorden geeft.' },
  write: 'Schrijf een bayram-berichtje aan je schoonfamilie met minstens drie vaste wensen.' },

{ n: 25, review: [19, 20, 21, 22, 23, 24], title: 'Herhaling 4', sub: 'Alles uit les 19–24',
  goal: 'Je hebt alle A2-structuren paraat en past ze vlot toe in gesprekken.',
  grammar: `
<table class="g"><tr><th>Structuur</th><th>Voorbeeld</th></tr>
<tr><td>Geniş zaman</td><td say>Her sabah çay içerim.</td></tr>
<tr><td>… ontkennend</td><td say>Kahve içmem.</td></tr>
<tr><td>Kunnen / mogen</td><td say>Gelebilir miyim?</td></tr>
<tr><td>Niet kunnen</td><td say>Yarın gelemem.</td></tr>
<tr><td>Moeten</td><td say>Dinlenmelisin.</td></tr>
<tr><td>Nodig</td><td say>Pasaport lazım.</td></tr>
<tr><td>Pijn</td><td say>Başım ağrıyor.</td></tr>
<tr><td>Met / zonder</td><td say>sütlü, şekersiz</td></tr>
<tr><td>Samen met</td><td say>eşimle</td></tr>
<tr><td>Graag doen</td><td say>Yüzmeyi seviyorum.</td></tr>
<tr><td>Mening</td><td say>Bence … çünkü …</td></tr></table>
<p>Gebruik deze week vooral voor <b>spreken</b>: doe elk gesprek in de module Gesprek minstens één keer, en herhaal alle woorden die nog niet op niveau 4 staan.</p>`,
  ex: [['Bence Türkçe zor değil, çünkü gramer çok düzenli.', 'Volgens mij is Turks niet moeilijk, omdat de grammatica heel regelmatig is.']],
  dialog: [['Komşu', 'Kolay gelsin! Taşınıyor musunuz?', 'Succes! Gaan jullie verhuizen?'], ['Daan', 'Sağ olun. Evet, gelecek ay İzmir\'e taşınıyoruz.', 'Dank u. Ja, volgende maand verhuizen we naar İzmir.'], ['Komşu', 'Hayırlı olsun! Neden İzmir?', 'Gefeliciteerd! Waarom İzmir?'], ['Daan', 'Çünkü eşimin ailesi orada ve ben de orada çalışabilirim.', 'Omdat de familie van mijn partner daar woont en ik daar ook kan werken.'], ['Komşu', 'Yardım lazım mı?', 'Heeft u hulp nodig?'], ['Daan', 'Çok naziksiniz. Belki cumartesi yardım edebilirsiniz.', 'Erg vriendelijk. Misschien kunt u zaterdag helpen.']],
  drills: ['aor', 'aorneg', 'abil', 'meli', 'agri', 'li', 'ile', 'inf'],
  chat: { t: 'Vrij gesprek', role: 'een Turkse buurvrouw die nieuwsgierig is naar alles', s: 'Voer een vrij gesprek over werk, familie, gezondheid, hobby\'s en plannen. Wissel alle tijden af en stel open vragen.' },
  write: 'Schrijf een brief van 8–10 zinnen aan een Turkse vriend: wie je bent, wat je vorig jaar deed, je gewoontes, je plannen, en waarom je Turks leert.' },

{ n: 26, exam: true, title: 'Eindtoets A2', sub: 'Lezen, luisteren, grammatica, schrijven en spreken',
  goal: 'Je toetst of je de stof op A2-niveau beheerst en ziet waar je nog aan moet werken.',
  grammar: `
<p>De eindtoets bestaat uit vijf delen, net als een echt A2-examen. Neem er ongeveer twee uur voor.</p>
<table class="g"><tr><th>Deel</th><th>Inhoud</th><th>Tijd</th></tr>
<tr><td>1. Woordenschat</td><td>15 vragen uit alle lessen</td><td>15 min</td></tr>
<tr><td>2. Grammatica</td><td>15 vormen invullen</td><td>20 min</td></tr>
<tr><td>3. Luisteren</td><td>10 zinnen: wat betekent het?</td><td>15 min</td></tr>
<tr><td>4. Schrijven</td><td>Een tekst van 80–100 woorden, nagekeken door de tutor</td><td>30 min</td></tr>
<tr><td>5. Spreken</td><td>Een rollenspel van minstens 10 beurten in de module Gesprek</td><td>20 min</td></tr></table>
<p>Je slaagt voor een deel bij <b>60%</b>. Deze toets is een oefentoets en geen officieel certificaat. Wil je een officieel bewijs, kijk dan naar een erkend Turks taalexamen; de aanbieders en data verschillen per land en jaar.</p>`,
  ex: [], dialog: [], drills: ['mix'],
  chat: { t: 'Examen spreken', role: 'een vriendelijke examinator voor een A2-spreekexamen Turks', s: 'Neem een spreekexamen af: stel vragen over persoonlijke gegevens, familie, werk, dagelijkse routine, het verleden en plannen. Geef aan het eind (na 10 beurten) een inschatting van het niveau in het Nederlands.' },
  write: 'Schrijf 80–100 woorden over jezelf: je familie, je werk, wat je vorig weekend deed en je plannen voor de zomer.' }
];

// Woorden voor naamvalsoefeningen (met vlaggen voor uitzonderingen)
const NOUNS = [
  { w: 'ev', nl: 'huis' }, { w: 'okul', nl: 'school' }, { w: 'oda', nl: 'kamer' }, { w: 'araba', nl: 'auto' }, { w: 'otel', nl: 'hotel' },
  { w: 'ofis', nl: 'kantoor' }, { w: 'banka', nl: 'bank' }, { w: 'park', nl: 'park' }, { w: 'şehir', nl: 'stad', irr: { acc: 'şehri', dat: 'şehre', gen: 'şehrin', p1s: 'şehrim', p2s: 'şehrin', p3s: 'şehri', p1p: 'şehrimiz', p2p: 'şehriniz' } },
  { w: 'sokak', nl: 'straat' }, { w: 'mutfak', nl: 'keuken' }, { w: 'kitap', nl: 'boek' }, { w: 'ağaç', nl: 'boom' }, { w: 'çocuk', nl: 'kind' },
  { w: 'market', nl: 'supermarkt', soft: false }, { w: 'hastane', nl: 'ziekenhuis' }, { w: 'masa', nl: 'tafel' }, { w: 'kapı', nl: 'deur' }, { w: 'pencere', nl: 'raam' },
  { w: 'Türkiye', nl: 'Turkije', prop: 1 }, { w: 'İstanbul', nl: 'Istanbul', prop: 1 }, { w: 'Ankara', nl: 'Ankara', prop: 1 }, { w: 'İzmir', nl: 'İzmir', prop: 1 },
  { w: 'Hollanda', nl: 'Nederland', prop: 1 }, { w: 'Amsterdam', nl: 'Amsterdam', prop: 1 }, { w: 'istasyon', nl: 'station' }, { w: 'otogar', nl: 'busstation' },
  { w: 'tren', nl: 'trein' }, { w: 'uçak', nl: 'vliegtuig' }, { w: 'müze', nl: 'museum' }, { w: 'deniz', nl: 'zee' }, { w: 'plaj', nl: 'strand' },
  { w: 'ülke', nl: 'land' }, { w: 'iş', nl: 'werk' }, { w: 'saat', nl: 'uur / klok', v: 'e', soft: false }, { w: 'arkadaş', nl: 'vriend' }, { w: 'anne', nl: 'moeder' },
  { w: 'baba', nl: 'vader' }, { w: 'kardeş', nl: 'broer / zus' }, { w: 'öğretmen', nl: 'leraar' }, { w: 'telefon', nl: 'telefoon' }, { w: 'çanta', nl: 'tas' },
  { w: 'anahtar', nl: 'sleutel' }, { w: 'bilet', nl: 'kaartje', soft: false }, { w: 'göz', nl: 'oog' }, { w: 'el', nl: 'hand' }, { w: 'ekmek', nl: 'brood' },
  { w: 'çay', nl: 'thee' }, { w: 'kahve', nl: 'koffie' }, { w: 'yemek', nl: 'eten' }, { w: 'şirket', nl: 'bedrijf', soft: false }, { w: 'müşteri', nl: 'klant' },
  { w: 'restoran', nl: 'restaurant' }, { w: 'köy', nl: 'dorp' }, { w: 'gömlek', nl: 'overhemd' }, { w: 'renk', nl: 'kleur', soft: true }, { w: 'hediye', nl: 'cadeau' }
];
const OWNERS = [{ w: 'Ahmet', prop: 1 }, { w: 'Ayşe', prop: 1 }, { w: 'Selin', prop: 1 }, { w: 'Murat', prop: 1 }, { w: 'anne', nl: 'moeder' }, { w: 'öğretmen', nl: 'leraar' }, { w: 'şirket', nl: 'bedrijf', soft: false }, { w: 'otel', nl: 'hotel' }, { w: 'komşu', nl: 'buurman' }, { w: 'arkadaş', nl: 'vriend' }];
const BODY = [{ w: 'baş', nl: 'hoofd' }, { w: 'göz', nl: 'oog' }, { w: 'kulak', nl: 'oor' }, { w: 'diş', nl: 'tand' }, { w: 'boğaz', nl: 'keel' }, { w: 'kol', nl: 'arm' }, { w: 'bacak', nl: 'been' }, { w: 'ayak', nl: 'voet' }, { w: 'sırt', nl: 'rug' }, { w: 'mide', nl: 'maag' }, { w: 'el', nl: 'hand' }, { w: 'parmak', nl: 'vinger' }];
const LISIZ = [{ w: 'süt', nl: 'melk' }, { w: 'şeker', nl: 'suiker' }, { w: 'tuz', nl: 'zout' }, { w: 'güneş', nl: 'zon' }, { w: 'bulut', nl: 'wolk' }, { w: 'rüzgar', nl: 'wind' }, { w: 'yağmur', nl: 'regen' }, { w: 'iş', nl: 'werk' }, { w: 'para', nl: 'geld' }, { w: 'buz', nl: 'ijs' }, { w: 'et', nl: 'vlees' }, { w: 'limon', nl: 'citroen' }];
const ILE = [{ w: 'otobüs', nl: 'de bus' }, { w: 'araba', nl: 'de auto' }, { w: 'tren', nl: 'de trein' }, { w: 'uçak', nl: 'het vliegtuig' }, { w: 'metro', nl: 'de metro' }, { w: 'taksi', nl: 'de taxi' }, { w: 'eşim', nl: 'mijn partner' }, { w: 'annem', nl: 'mijn moeder' }, { w: 'kart', nl: 'de kaart' }, { w: 'bisiklet', nl: 'de fiets' }, { w: 'arkadaşım', nl: 'mijn vriend' }, { w: 'Ahmet', nl: 'Ahmet', prop: 1 }];
const COPW = [{ w: 'öğretmen', nl: 'leraar' }, { w: 'yorgun', nl: 'moe' }, { w: 'Hollandalı', nl: 'Nederlander' }, { w: 'mutlu', nl: 'blij' }, { w: 'evli', nl: 'getrouwd' }, { w: 'doktor', nl: 'dokter' }, { w: 'Türk', nl: 'Turks' }, { w: 'öğrenci', nl: 'student' }, { w: 'hasta', nl: 'ziek' }, { w: 'meşgul', nl: 'druk bezig' }, { w: 'mühendis', nl: 'ingenieur' }, { w: 'avukat', nl: 'advocaat' }, { w: 'aç', nl: 'hongerig' }, { w: 'bekar', nl: 'ongetrouwd' }, { w: 'İzmirli', nl: 'uit İzmir' }, { w: 'evde', nl: 'thuis' }, { w: 'ofiste', nl: 'op kantoor' }];

const VERBS = [
  { i: 'gelmek', nl: 'komen', ir: 1 }, { i: 'gitmek', nl: 'gaan', dt: 1 }, { i: 'yapmak', nl: 'doen / maken' }, { i: 'yemek', nl: 'eten' }, { i: 'içmek', nl: 'drinken' },
  { i: 'okumak', nl: 'lezen' }, { i: 'yazmak', nl: 'schrijven' }, { i: 'konuşmak', nl: 'praten' }, { i: 'öğrenmek', nl: 'leren' }, { i: 'çalışmak', nl: 'werken' },
  { i: 'oturmak', nl: 'zitten / wonen' }, { i: 'beklemek', nl: 'wachten' }, { i: 'bakmak', nl: 'kijken' }, { i: 'izlemek', nl: 'kijken naar' }, { i: 'dinlemek', nl: 'luisteren' },
  { i: 'anlamak', nl: 'begrijpen' }, { i: 'bilmek', nl: 'weten', ir: 1 }, { i: 'sevmek', nl: 'houden van' }, { i: 'istemek', nl: 'willen' }, { i: 'uyumak', nl: 'slapen' },
  { i: 'almak', nl: 'nemen / kopen', ir: 1 }, { i: 'vermek', nl: 'geven', ir: 1 }, { i: 'görmek', nl: 'zien', ir: 1 }, { i: 'başlamak', nl: 'beginnen' }, { i: 'aramak', nl: 'zoeken / bellen' },
  { i: 'söylemek', nl: 'zeggen' }, { i: 'kalmak', nl: 'blijven', ir: 1 }, { i: 'bulmak', nl: 'vinden', ir: 1 }, { i: 'olmak', nl: 'worden', ir: 1 }, { i: 'yürümek', nl: 'lopen' },
  { i: 'koşmak', nl: 'rennen' }, { i: 'yüzmek', nl: 'zwemmen' }, { i: 'dönmek', nl: 'terugkeren' }, { i: 'binmek', nl: 'instappen' }, { i: 'inmek', nl: 'uitstappen' },
  { i: 'satmak', nl: 'verkopen' }, { i: 'ödemek', nl: 'betalen' }, { i: 'açmak', nl: 'openen' }, { i: 'kapatmak', nl: 'sluiten' }, { i: 'gezmek', nl: 'rondkijken' },
  { i: 'demek', nl: 'zeggen (dat)' }, { i: 'unutmak', nl: 'vergeten' }, { i: 'düşünmek', nl: 'denken' }, { i: 'sormak', nl: 'vragen' }, { i: 'göndermek', nl: 'sturen' },
  { i: 'kalkmak', nl: 'opstaan' }, { i: 'yatmak', nl: 'naar bed gaan' }, { i: 'getirmek', nl: 'meebrengen' }, { i: 'durmak', nl: 'stoppen / staan', ir: 1 },
  { i: 'ziyaret etmek', nl: 'bezoeken', dt: 1 }, { i: 'yardım etmek', nl: 'helpen', dt: 1 }, { i: 'telefon etmek', nl: 'bellen', dt: 1 }, { i: 'alışveriş yapmak', nl: 'winkelen' },
  { i: 'kahvaltı yapmak', nl: 'ontbijten' }, { i: 'yemek yapmak', nl: 'koken' }, { i: 'dans etmek', nl: 'dansen', dt: 1 }, { i: 'çay içmek', nl: 'thee drinken' }
];

// ERK A2 kan-beschrijvingen (eigen samenvatting, geen officiële tekst)
const CANDO = [
  'Ik kan mezelf en anderen voorstellen en vragen beantwoorden over woonplaats, werk en familie.',
  'Ik kan getallen, prijzen, tijden en datums begrijpen en noemen.',
  'Ik kan eten en drinken bestellen, winkelen en afrekenen.',
  'Ik kan de weg vragen, vervoer regelen en een kaartje kopen.',
  'Ik kan vertellen over mijn dagelijkse routine en mijn vrije tijd.',
  'Ik kan in eenvoudige zinnen vertellen wat ik heb gedaan (verleden).',
  'Ik kan plannen maken en afspraken maken (toekomst).',
  'Ik kan zeggen wat ik mankeer en de dokter of apotheek begrijpen.',
  'Ik kan een kort persoonlijk bericht of e-mail schrijven.',
  'Ik kan een eenvoudig gesprek voeren als de ander langzaam en duidelijk praat.',
  'Ik kan de belangrijkste beleefdheidsformules en wensen juist gebruiken.',
  'Ik kan kort mijn mening geven en zeggen waarom.'
];

// Gebruiksnotities: wanneer gebruik je welk woord? (sleutel = Turks woord, kleine letters)
const WNOTES = {
  'merhaba': 'Altijd goed: tegen iedereen, op elk moment van de dag.',
  'selam': 'Informeel, zoals "hoi". Tegen vrienden, familie en leeftijdgenoten. Tegen onbekenden of ouderen liever merhaba.',
  'günaydın': 'Alleen \'s ochtends, ongeveer tot 11 uur. Daarna zeg je merhaba of iyi günler.',
  'iyi günler': 'Overdag, zowel bij binnenkomen als bij weggaan (vooral in winkels en op kantoor).',
  'iyi akşamlar': '\'s Avonds, bij binnenkomen én bij weggaan.',
  'iyi geceler': 'Alleen bij afscheid laat op de avond of als iemand gaat slapen, niet als begroeting.',
  'hoşça kal': 'Zegt degene die vertrekt. Tegen meerdere mensen of beleefd: hoşça kalın. Degene die blijft antwoordt güle güle.',
  'güle güle': 'Zegt degene die blijft tegen wie vertrekt ("ga met een glimlach"). Wie vertrekt zegt hoşça kal.',
  'görüşürüz': 'Informeel "tot ziens / we zien elkaar". Kan door beide partijen gezegd worden.',
  'teşekkür ederim': 'Het standaard "dank u / dank je". Korter en informeler: teşekkürler of sağ ol.',
  'teşekkürler': 'Iets korter dan teşekkür ederim; prima in winkels en onder collega\'s.',
  'sağ ol': 'Informeel "bedankt", tegen vrienden en familie. Beleefd tegen meer mensen: sağ olun.',
  'lütfen': 'Alstublieft als je iets vraagt: "Bir çay, lütfen." Niet als je iets aangeeft; dan zeg je buyurun.',
  'buyurun': 'Alstublieft als je iets aangeeft, en "zegt u het maar" / "kom binnen" / "ga uw gang". Informeel: buyur.',
  'rica ederim': 'Het antwoord op bedankt: "graag gedaan".',
  'evet': 'Ja.',
  'hayır': 'Nee (wat formeler). In gesprekken hoor je vaak yok of hayır, değil voor "nee, dat is het niet".',
  'yok': 'Twee betekenissen: "er is geen / ik heb geen" (Param yok = ik heb geen geld) en in de spreektaal "nee".',
  'var': '"Er is / er zijn", en met een bezittelijke uitgang "ik heb": Arabam var = ik heb een auto (letterlijk: mijn auto is er).',
  'tamam': '"Oké, goed, afgesproken". Ook als vraag: Tamam mı? = Is dat goed?',
  'pardon': 'Pardon, ook om langs te mogen of om aandacht te vragen. Beleefder: affedersiniz.',
  'affedersiniz': 'Beleefd "neemt u me niet kwalijk", om iemand aan te spreken of je te excuseren.',
  'özür dilerim': '"Het spijt me / sorry", als je echt iets fout hebt gedaan.',
  'kusura bakmayın': '"Neemt u het me niet kwalijk", bijvoorbeeld als je te laat bent. Informeel: kusura bakma.',
  'efendim': 'Heel veelzijdig: "pardon?" (als je iets niet verstond), "ja?" bij de telefoon, en beleefd "meneer/mevrouw".',
  'sen': 'Jij: tegen familie, vrienden, kinderen en leeftijdgenoten die je goed kent.',
  'siz': 'U (beleefd, tegen één persoon) én jullie (meerdere personen). Gebruik siz tegen onbekenden, klanten en ouderen tot ze sen voorstellen.',
  'o': 'Hij, zij én het: het Turks maakt geen onderscheid tussen mannelijk en vrouwelijk. Ook: "die/dat" (ver weg).',
  'onlar': 'Zij (meervoud). Over mensen laat je -ler bij het werkwoord vaak weg als het onderwerp al duidelijk is.',
  'bu': 'Dit/deze: iets dichtbij jou.',
  'şu': 'Dat/die daar: iets een beetje verder weg, vaak terwijl je ernaar wijst.',
  'kaç': 'Hoeveel, bij dingen die je kunt tellen. Na kaç (en na een getal) blijft het woord enkelvoud: kaç çocuk? = hoeveel kinderen?',
  'ne kadar': 'Hoeveel / hoe lang, bij prijzen en hoeveelheden: Ne kadar? = Hoeveel kost het?',
  'tane': 'Stuks. Bij bestellen en tellen: iki tane çay = twee thee.',
  'nasıl': 'Hoe. Nasılsınız? (beleefd) / Nasılsın? (informeel) = Hoe gaat het?',
  'nerede': 'Waar (plaats waar iets is). Waarheen = nereye, waarvandaan = nereden.',
  'nereye': 'Waarheen. Het werkwoord gitmek (gaan) wil een richting: Nereye gidiyorsun?',
  'nereden': 'Waarvandaan.',
  'çok': 'Zeer én veel: çok güzel = heel mooi, çok para = veel geld.',
  'bir': 'Eén, maar ook het lidwoord "een". Er is geen woord voor "de/het".',
  'değil': 'Niet, bij naamwoorden en bijvoeglijke naamwoorden: Yorgun değilim = ik ben niet moe. Werkwoorden krijgen -me/-ma.',
  'de / da': 'Ook. Los geschreven: Ben de = ik ook. Volgt de klinkerharmonie (de of da). Niet verwarren met de uitgang -de/-da (in/op), die vast zit.',
  'mi': 'Vraagwoordje: los geschreven, maar volgt de klinkerharmonie (mı, mi, mu, mü). Komt achter het woord waar de vraag over gaat.',
  'bey': 'Meneer: na de voornaam: Ahmet Bey. Zo spreek je collega\'s en klanten beleefd aan.',
  'hanım': 'Mevrouw: na de voornaam: Ayşe Hanım.',
  'abi / ağabey': 'Oudere broer, maar ook een vriendelijke aanspreekvorm voor een iets oudere man (bijvoorbeeld een ober of taxichauffeur).',
  'abla': 'Oudere zus, ook een vriendelijke aanspreekvorm voor een iets oudere vrouw.',
  'amca': 'Oom (broer van vader). Ook beleefd voor een oudere man die je niet kent.',
  'teyze': 'Tante (zus van moeder). Ook beleefd voor een oudere vrouw die je niet kent.',
  'kardeş': 'Broer of zus. Wil je het precies zeggen: erkek kardeş (broer), kız kardeş (zus). Voor oudere: abi/abla.',
  'eş': 'Echtgenoot of echtgenote: neutraal en netjes. Koca (man) en karı (vrouw) zijn informeler.',
  'maşallah': 'Bewondering, vooral over kinderen, een huis of iets moois ("wat mooi, God beschermt het"). Het wordt gezien als bescherming tegen het boze oog.',
  'inşallah': '"Als God het wil / hopelijk": bij plannen voor de toekomst. Hoor je in het dagelijks leven heel vaak.',
  'afiyet olsun': 'Eet smakelijk: vóór én na het eten.',
  'elinize sağlık': 'Compliment aan wie gekookt heeft ("gezegend zijn uw handen"). Antwoord: afiyet olsun.',
  'geçmiş olsun': 'Beterschap, maar ook bij pech of een vervelende gebeurtenis ("moge het voorbij zijn").',
  'kolay gelsin': 'Tegen iemand die aan het werk is: "succes, moge het makkelijk gaan". Bijvoorbeeld tegen een winkelier of collega.',
  'hoş geldiniz': 'Welkom (beleefd of tegen meerdere mensen). De gast antwoordt: hoş bulduk.',
  'hoş bulduk': 'Het vaste antwoord van de gast op hoş geldin(iz).',
  'memnun oldum': '"Aangenaam" bij kennismaken. Antwoord: ben de memnun oldum (insgelijks).',
  'bakmak': 'Kijken naar: het ding waarnaar je kijkt krijgt de datief: televizyona bakmak. Ook "zorgen voor".',
  'izlemek': 'Kijken naar iets dat beweegt of duurt: een film, tv, een wedstrijd. Het object krijgt de accusatief: filmi izliyorum.',
  'görmek': 'Zien (waarnemen), niet bewust kijken.',
  'binmek': 'Instappen: krijgt de datief: otobüse binmek = in de bus stappen.',
  'inmek': 'Uitstappen: krijgt de ablatief: otobüsten inmek = uit de bus stappen.',
  'sevmek': 'Houden van / graag hebben: met de accusatief: seni seviyorum, çayı seviyorum.',
  'hoşlanmak': 'Leuk vinden: met de ablatief (-den/-dan): müzikten hoşlanıyorum.',
  'bilmek': 'Weten, en een taal of vaardigheid kennen: Türkçe biliyorum. Een persoon leren kennen = tanımak.',
  'istemek': 'Willen. Met een werkwoord: hele werkwoord + istemek: gitmek istiyorum = ik wil gaan.',
  'çalışmak': 'Werken én studeren/leren (voor een examen).',
  'oturmak': 'Zitten én wonen: İstanbul\'da oturuyorum = ik woon in Istanbul.',
  'almak': 'Nemen, krijgen en kopen.',
  'demek': 'Zeggen bij een letterlijk citaat: "Tamam" dedi. Ook: "betekenen" (ne demek? = wat betekent het?).',
  'söylemek': 'Zeggen / vertellen, ook iets melden. Şarkı söylemek = zingen.',
  'gitmek': 'Gaan: met de datief voor de bestemming: eve gitmek. De t wordt d voor een klinker: gidiyorum.',
  'gelmek': 'Komen. Waar je vandaan komt krijgt de ablatief: Hollanda\'dan geliyorum.',
  'dönmek': 'Afslaan (sağa dönün = sla rechtsaf) én terugkeren.',
  'kalkmak': 'Opstaan, en vertrekken van een bus, trein of vliegtuig.',
  'yemek': 'Eten (werkwoord) én eten/maaltijd (zelfstandig naamwoord). Let op: yiyorum, yiyeceğim.',
  'tutmak': 'Vasthouden, en supporteren voor een club: Fenerbahçe\'yi tutuyorum.',
  'düşünmek': 'Denken, nadenken.',
  'sanmak': 'Denken in de zin van vermoeden: Sanırım = ik denk het / volgens mij.',
  'hesap': 'De rekening: Hesap, lütfen! Ook: rekensom/berekening.'
};
