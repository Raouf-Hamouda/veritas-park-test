/* VERITAS, English and German on the same page. The switch is instant: no page is loaded again and the page does not move.
   The German is the German of the live site (de.js: each English text of veritas-park.eu paired with its text on veritas-park.eu/de).
   The few words that exist only on this site (names on the opening pictures, buttons) are translated here, in MINE: these are my own German
   and should be read by the client. The names on the 3D model stay in English, as they are on the map of the live site. */
(() => {
  const DE = window.VERITAS_DE || {}, key = t => t.toLowerCase().replace(/[^a-z0-9äöüß]+/g, '');
  const MINE = {
    'See the spaces': 'Räume ansehen', 'Thank you.': 'Danke.', 'The next newsletter goes to': 'Der nächste Newsletter geht an', 'Your e-mail programme opens with the sign-up. Send it, and the next newsletter goes to': 'Ihr E-Mail-Programm öffnet sich mit der Anmeldung. Senden Sie sie ab, und der nächste Newsletter geht an', 'Your e-mail programme opens with your answers. If it does not, write to': 'Ihr E-Mail-Programm öffnet sich mit Ihren Antworten. Falls nicht, schreiben Sie an', 'Newsletter': 'Newsletter', 'Contact us': 'Kontakt', 'Write to us': 'Schreiben Sie uns', 'Veritas is coming back!': 'Veritas kommt zurück!', 'From 2025 Veritas produces again: but this time, the future.': 'Ab 2025 produziert Veritas wieder: Aber diesmal die Zukunft.',
    'Where work meets balance.': 'Wo Konzentration auf Entspannung trifft.', 'Where raw meets refined.': 'Wo Big City Life auf Kleinstadt-Idyll trifft.', 'Where artist meets inspiration.': 'Wo Entertainment auf produktiv sein trifft.', 'Where nature meets glam.': 'Wo das-Gras-fühlen auf den-Bass-spüren trifft.',
    'Science': 'Wissenschaft', 'Technology': 'Technologie', 'Implementation': 'Umsetzung', 'Economy': 'Wirtschaft', 'Art': 'Kunst', 'Team': 'Team', 'Chief architect': 'Chefarchitektin', 'Head of research': 'Leiterin Forschung', 'Spokesperson': 'Sprecher', 'Property management': 'Immobilienverwaltung',
    // the five texts rewritten on 26 Nov 2026 (client remarks 3, 6, 7, 19, 22): my German, to be read by the client
    'Let’s co-create a place that changes how we live and work, for the better.': 'Gestalten wir gemeinsam einen Ort, der unser Leben und Arbeiten zum Besseren verändert.',
    'At VERITAS we host artists, scientists, engineers and entrepreneurs in the former Singer sewing machine factory of Wittenberge. They work side by side here, and what they try out becomes part of the place.': 'Bei VERITAS empfangen wir Menschen aus Kunst, Wissenschaft, Technik und Wirtschaft im ehemaligen Singer-Nähmaschinenwerk in Wittenberge. Sie arbeiten hier Seite an Seite, und was sie ausprobieren, wird Teil des Ortes.',
    'One hour from Berlin, one hour from Hamburg.': 'Eine Stunde von Berlin, eine Stunde von Hamburg.',
    'VERITAS stands in Wittenberge, on the Elbe, halfway between the two cities. Around the factory lie 16 hectares of green, right by the river. You arrive by train, and life is quieter here.': 'VERITAS liegt in Wittenberge an der Elbe, auf halbem Weg zwischen beiden Städten. Rund um das Werk liegen 16 Hektar Grün, direkt am Fluss. Sie kommen mit dem Zug, und hier geht es ruhiger zu.',
    'VERITAS is part of the State Garden Show in Wittenberge, which opens on 21 April 2027. The whole site is due by 2030.': 'VERITAS ist Teil der Landesgartenschau Wittenberge, die am 21. April 2027 eröffnet. Das gesamte Areal soll bis 2030 fertig sein.',
    'We are looking for a way of living and working that lasts, and that everyone gains from.': 'Wir suchen eine Art zu leben und zu arbeiten, die Bestand hat und von der alle etwas haben.',
    'At VERITAS new ideas are tested on site, in real buildings, with the people who live and work in them. We keep what works and change the rest. Other cities can then take it up.': 'Bei VERITAS werden neue Ideen vor Ort erprobt, in echten Gebäuden, mit den Menschen, die darin leben und arbeiten. Was funktioniert, bleibt, den Rest ändern wir. Andere Städte können es dann übernehmen.',
    'Our mission: to give new ideas the room and the support they need to grow.': 'Unsere Mission: neuen Ideen den Raum und die Unterstützung geben, die sie zum Wachsen brauchen.',
    'VERITAS is a full-scale test ground. Here you can try out new answers for mobility, food, energy and the way a place is run, and see how they hold up in daily life. We provide the spaces, the means and the support.': 'VERITAS ist ein Testfeld in Originalgröße. Hier lassen sich neue Antworten für Mobilität, Ernährung, Energie und die Organisation eines Ortes ausprobieren und im Alltag prüfen. Wir stellen die Räume, die Mittel und die Unterstützung.',
    'All news': 'Alle Nachrichten', 'Get in touch': 'Kontakt aufnehmen', 'Meet VERITAS': 'VERITAS kennenlernen', 'About us': 'Über uns', 'Menu': 'Menü', 'Close': 'Schließen', 'Directions': 'Route', 'This page does not exist': 'Diese Seite gibt es nicht', 'Back to home': 'Zurück zur Startseite', 'Page not found': 'Seite nicht gefunden', 'Imprint': 'Impressum', 'Privacy Policy': 'Datenschutzerklärung',
    'Be the first to know': 'Als Erstes informiert sein', 'Subscribe to receive our newsletter on the place, its spaces, events and more': 'Abonnieren Sie unseren Newsletter über den Ort, seine Räume, Veranstaltungen und mehr', 'I am interested in': 'Ich interessiere mich für', 'News from VERITAS': 'Neuigkeiten von VERITAS', 'Spaces to rent': 'Räume zur Miete', 'Invest': 'Investieren', 'Sign up': 'Anmelden', 'Privacy Policy': 'Datenschutzerklärung',
    'You can withdraw your consent at any time with the unsubscribe link in each newsletter': 'Sie können Ihre Einwilligung jederzeit über den Abmeldelink in jedem Newsletter widerrufen',
    'At VERITAS, we host, house, and hone creative thinkers': 'Bei VERITAS empfangen, beherbergen und fördern wir kreative Köpfe',
    'Space for big ideas': 'Raum für große Ideen', 'Hotel': 'Hotel', 'Lobby Bar': 'Lobby-Bar', 'Offices and Co-working': 'Büros und Coworking', 'Office Hotel': 'Bürohotel', 'Work Spaces': 'Arbeitsräume',
    'Conference Hall': 'Konferenzsaal', 'Events and Club': 'Events und Club', 'Sport': 'Sport', 'Light Industry': 'Leichtindustrie', 'By the River': 'Am Fluss', 'The Clock Tower': 'Der Uhrenturm', 'The Factory': 'Die Fabrik',
    'Building 13': 'Gebäude 13', 'Building 7': 'Gebäude 7', 'Building 2': 'Gebäude 2', 'Building 110': 'Gebäude 110', 'Building 13, ground floor': 'Gebäude 13, Erdgeschoss', 'Building 13, first floor': 'Gebäude 13, erstes Obergeschoss',
    'Building 13, second floor': 'Gebäude 13, zweites Obergeschoss', 'Building 14, for conferences and performances': 'Gebäude 14, für Konferenzen und Aufführungen', 'Building 4, with a restaurant on the water': 'Gebäude 4, mit einem Restaurant am Wasser',
    '16 hectares of green': '16 Hektar Grün', 'Returns': 'Rendite', 'Commercial': 'Gewerbe', 'Office': 'Büro', 'Shaping the future together.': 'Gemeinsam die Zukunft gestalten.', 'Forever': 'Immer', 'evolving': 'im Wandel' };
  // round 22 (22 Dec 2026). Taken from the client's own German: the sentences on the community and on the goal. The rest is my German, to be read by the client
  Object.assign(MINE, {
    // the model of the site (model.js): the names of the quarters stay English, as on the map of the live site
    'Offices, Restaurants, Co-working spaces, Conference Center, Hotel': 'Büros, Restaurants, Coworking, Konferenzzentrum, Hotel', 'Museum, Artist Studios, Sports, Events, Music, Restaurant, Cafés': 'Museum, Künstlerateliers, Sport, Veranstaltungen, Musik, Restaurant, Cafés', 'Serviced Apartments, Laboratories, Workshops': 'Serviced Apartments, Labore, Werkstätten',
    'Serviced Apartments, Green space': 'Serviced Apartments, Grünflächen', 'Hotel, Conferences, Leisure': 'Hotel, Konferenzen, Freizeit', 'Building 13, the hotel': 'Gebäude 13, das Hotel', 'Hotel with 140 rooms, offices and co-working, lobby bar, spa, rooftop bar.': 'Hotel mit 140 Zimmern, Büros und Coworking, Lobby-Bar, Spa, Rooftop-Bar.',
    'Building 7, work spaces': 'Gebäude 7, Arbeitsräume', 'Work spaces. The first big hall of the factory, 1907.': 'Arbeitsräume. Die erste große Halle der Fabrik, 1907.', 'Building 14, conference hall': 'Gebäude 14, Konferenzsaal', 'Conference and performance hall, in the old canteen.': 'Saal für Konferenzen und Aufführungen, in der alten Kantine.',
    'Building 2, events and club': 'Gebäude 2, Events und Club', 'Event room, club, photo studio, in the old power house.': 'Veranstaltungsraum, Club, Fotostudio, im alten Kraftwerk.', 'Building 4, sport': 'Gebäude 4, Sport', 'Sport, co-working, a restaurant on the water.': 'Sport, Coworking, ein Restaurant am Wasser.',
    'Building 8, museum': 'Gebäude 8, Museum', 'Photography museum or another place for art.': 'Fotografiemuseum oder ein anderer Ort für Kunst.', 'Buildings 101 to 113': 'Gebäude 101 bis 113', 'Light industry and logistics.': 'Leichtindustrie und Logistik.', 'Completed in 1929, 49.40 m high. Its clock keeps the time of Wittenberge.': '1929 fertiggestellt, 49,40 m hoch. Seine Uhr zeigt die Zeit von Wittenberge.',
    'Ground Floor: Lobby Bar and Conference Centre': 'Erdgeschoss: Lobby-Bar und Konferenzzentrum', 'Leave the model': 'Modell verlassen', 'Closer': 'Näher', 'Further': 'Weiter weg', 'Turn to the left': 'Nach links drehen', 'Turn to the right': 'Nach rechts drehen', 'Move the model instead of turning it': 'Modell verschieben statt drehen', 'The whole site': 'Das ganze Areal',
    'But that’s not all.': 'Doch das ist noch nicht alles.', 'The Urbanotop is also a community.': 'Das Urbanotop ist auch eine Gemeinschaft.',
    'Like the former Veritas Park, this modern city will build upon global connections: people from all walks of life who are eager to exchange ideas and make a difference. Grounded in local knowledge but with a global outlook, VERITAS will set the blueprint for sustainable cities across the world.': 'Wie der ehemalige Veritas Park wird auch diese moderne Stadt auf globalen Verbindungen aufbauen – auf Menschen aus allen Lebensbereichen, die den Austausch von Ideen suchen und etwas bewegen wollen. Verankert im lokalen Wissen, aber mit globaler Perspektive, wird VERITAS den Maßstab für nachhaltige Städte auf der ganzen Welt setzen.',
    'Forever evolving': 'Immer im Wandel', '90,000 m²': '90.000 m²', 'Hanover': 'Hannover', 'After 1945': 'Nach 1945', 'Early 1990s': 'Anfang der 1990er',
    'The Singer Manufacturing Company began producing sewing machines in Wittenberge. The town offered good rail connections and direct access to the Elbe, where Singer had its own harbour.': 'Die Singer Manufacturing Company beginnt in Wittenberge mit der Produktion von Nähmaschinen. Die Stadt bietet gute Bahnverbindungen und direkten Zugang zur Elbe, wo Singer einen eigenen Hafen hat.',
    'The clock tower was completed. It remains one of the most recognisable features of the town’s skyline.': 'Der Uhrenturm wird fertiggestellt. Er prägt bis heute die Silhouette der Stadt.',
    'The Singer works were dismantled. Production resumed in the GDR under the state-owned enterprise, and the machines became known under the Veritas name.': 'Das Singer-Werk wird demontiert. In der DDR läuft die Produktion im volkseigenen Betrieb wieder an, die Maschinen werden unter dem Namen Veritas bekannt.',
    'Production ended. The buildings continued to serve as a business park.': 'Die Produktion endet. Die Gebäude werden weiter als Gewerbepark genutzt.',
    'The former sewing machine works were recognised as a Historic Landmark of Engineering in Germany.': 'Das ehemalige Nähmaschinenwerk wird als Historisches Wahrzeichen der Ingenieurbaukunst in Deutschland ausgezeichnet.',
    'Archive pictures:': 'Archivbilder:', 'lithograph by Eckert & Pflug, Leipzig, 1900s;': 'Lithografie von Eckert & Pflug, Leipzig, 1900er Jahre;',
    'Our goal: a transition towards a sustainable urban future. These topics are at our core.': 'Unser Ziel: der Übergang zu einer nachhaltigen urbanen Zukunft. Diese Themen stehen bei uns im Mittelpunkt.',
    'Sven Bardua wrote a historical review of the innovative civil engineering methods used in the construction of the Singer Sewing Machine Factory. His research offers new insights into the history of the Singer Company, Wittenberge, and early architecture of the 20th century.': 'Sven Bardua hat einen historischen Überblick über die innovativen Bauweisen verfasst, mit denen die Singer-Nähmaschinenfabrik errichtet wurde. Seine Recherchen geben neue Einblicke in die Geschichte des Singer-Konzerns, Wittenberges und der Architektur des frühen 20. Jahrhunderts.', 'Details of the originals.': 'Ausschnitte der Originale.', 'On the way to work, August 1986.': 'Auf dem Weg zur Arbeit, August 1986.' });
  // round 28 (24 Dec 2026), the client's list of edits: my German, to be read by the client
  const NEW = {
    'The first VERITAS Kultursommer opens in the halls of the factory, with exhibitions, music, dance and theatre.': 'Der erste VERITAS Kultursommer öffnet in den Hallen der Fabrik, mit Ausstellungen, Musik, Tanz und Theater.',
    'Exhibitions, music, dance and theatre come together in the VERITAS Kultursommer 2027.': 'Ausstellungen, Musik, Tanz und Theater kommen im VERITAS Kultursommer 2027 zusammen.',
    'In May 2027 the halls open for art and culture.': 'Im Mai 2027 öffnen die Hallen für Kunst und Kultur.',
    'Today': 'Heute',
    'Rendering': 'Visualisierung',
    'Lobby, Building 13': 'Lobby, Gebäude 13',
    'Office, Building 13': 'Büro, Gebäude 13',
    'Come curious, leave inspired': 'Neugierig kommen, inspiriert gehen',
    'Ground floor, Building 13': 'Erdgeschoss, Gebäude 13',
    'Second floor, Building 13': 'Zweites Obergeschoss, Gebäude 13',
    'Hall, Building 7': 'Halle, Gebäude 7',
    'Shed, Building 110': 'Halle, Gebäude 110',
    'Power house, Building 2': 'Kraftwerk, Gebäude 2',
    'Canteen, Building 14': 'Kantine, Gebäude 14',
    'Planned around your space': 'Rund um Ihre Räume geplant',
    'Send a Rental Enquiry': 'Mietanfrage senden',
    'The gallery with its long table': 'Die Galerie mit der langen Tafel',
    'Dancing at an evening event': 'Tanz bei einer Abendveranstaltung',
    'Dinner at the long table': 'Abendessen an der langen Tafel',
    'An exhibition of photography': 'Eine Fotoausstellung',
    'The gateway to the courtyard': 'Die Einfahrt zum Hof',
    'An opening, seen from above': 'Eine Eröffnung, von oben gesehen',
    'A band on stage': 'Eine Band auf der Bühne',
    'The courtyard': 'Der Hof',
    'A photo shoot': 'Ein Fotoshooting',
    'Photographs in the courtyard': 'Fotografien im Hof',
    'The idea for Veritas Park was first tried out in a house in Berlin.': 'Die Idee für den Veritas Park wurde zuerst in einem Haus in Berlin erprobt.',
    'Chaussee36 is a former Prussian officers’ residence. Each of its 100 rooms was restored on its own, and as many original features as possible were kept or used again. Today the house is a place for exhibitions, photography, events and residences.': 'Chaussee36 ist ein ehemaliges preußisches Offizierswohnhaus. Jeder der 100 Räume wurde einzeln saniert, und möglichst viele originale Bauteile wurden erhalten oder wiederverwendet. Heute ist das Haus ein Ort für Ausstellungen, Fotografie, Veranstaltungen und Residenzen.',
    'From one house to a whole factory': 'Von einem Haus zu einer ganzen Fabrik',
    'In Wittenberge the same idea now covers 16 hectares and 34 listed buildings.': 'In Wittenberge gilt dieselbe Idee jetzt für 16 Hektar und 34 denkmalgeschützte Gebäude.',
    'The buildings keep their character and get new uses: offices and workshops, a hotel, conferences and concerts, art, culture and sport. The site develops in phases, and its parts open at different times.': 'Die Gebäude behalten ihren Charakter und bekommen neue Nutzungen: Büros und Werkstätten, ein Hotel, Konferenzen und Konzerte, Kunst, Kultur und Sport. Das Areal entwickelt sich in Phasen, und seine Teile öffnen zu verschiedenen Zeiten.',
    'A site with a long history changes over years, not in one step. So we take the time to look, to test and to learn. Each phase shows how people use the place, and the next phase starts from there.': 'Ein Areal mit langer Geschichte verändert sich über Jahre, nicht in einem Schritt. Deshalb nehmen wir uns Zeit zum Beobachten, Erproben und Lernen. Jede Phase zeigt, wie die Menschen den Ort nutzen, und die nächste Phase beginnt dort.',
    'Our spirit comes from Wittenberge, a town that made things to last.': 'Unser Geist kommt aus Wittenberge, einer Stadt, die Dinge für die Dauer gebaut hat.',
    'Art, science, technology and economy pass ideas on to one another.': 'Kunst, Wissenschaft, Technologie und Wirtschaft geben Ideen aneinander weiter.',
    'An idea starts as inspiration, is worked out, put to use in a real building and then improved. What people learn from using it leads to the next idea. That makes the site a living lab, in German a Reallabor.': 'Eine Idee beginnt als Inspiration, wird ausgearbeitet, in einem echten Gebäude angewendet und dann verbessert. Was die Menschen dabei lernen, führt zur nächsten Idee. So wird das Areal zum Reallabor.',
    'A way of living and working that uses resources more carefully and improves everyday life.': 'Eine Art zu leben und zu arbeiten, die sorgsamer mit Ressourcen umgeht und den Alltag verbessert.',
    'At Veritas Park, that means starting with the buildings and the landscape already there, bringing different uses closer together and making space for people to contribute to how the district develops. What we learn in Wittenberge can help other places to adapt historic buildings and make room for new uses over time.': 'Im Veritas Park heißt das: mit den Gebäuden und der Landschaft beginnen, die schon da sind, verschiedene Nutzungen näher zusammenbringen und Raum geben, damit Menschen die Entwicklung des Quartiers mitgestalten. Was wir in Wittenberge lernen, kann anderen Orten helfen, historische Gebäude umzunutzen und mit der Zeit Platz für Neues zu schaffen.',
    'Mission': 'Mission',
    'We create the spaces and conditions for people to improve how we live and work together.': 'Wir schaffen die Räume und die Bedingungen, damit Menschen unser Zusammenleben und Arbeiten verbessern können.',
    'Veritas Park brings people from the arts, sciences, technology and business into contact with one another. They develop ideas here, try them in real buildings and learn from the people who use them. A factory hall can become a workshop, a makerspace, a dance studio, a test lab, a sports hall or a place for events, and several of these can share it over time.': 'Der Veritas Park bringt Menschen aus Kunst, Wissenschaft, Technologie und Wirtschaft miteinander in Kontakt. Sie entwickeln hier Ideen, erproben sie in echten Gebäuden und lernen von den Menschen, die sie nutzen. Eine Fabrikhalle kann Werkstatt, Makerspace, Tanzstudio, Testlabor, Sporthalle oder Veranstaltungsort werden, und mehrere davon können sich die Halle mit der Zeit teilen.',
    'Our aim is to be the European pilot project for the Urbanotop: a living lab for a sustainable way of life.': 'Unser Ziel ist es, das europäische Pilotprojekt für das Urbanotop zu sein: ein Reallabor für eine nachhaltige Lebensweise.',
    '15 minutes': '15 Minuten',
    'Work, culture, leisure and everyday life within reach on foot or by bicycle.': 'Arbeit, Kultur, Freizeit und Alltag, zu Fuß oder mit dem Fahrrad erreichbar.',
    'This is how the district is planned: the more of the site comes into use, the shorter the ways between its uses become.': 'So ist das Quartier geplant: Je mehr vom Areal genutzt wird, desto kürzer werden die Wege zwischen den Nutzungen.',
    'Work': 'Arbeit',
    'Culture': 'Kultur',
    'Leisure': 'Freizeit',
    'Everyday life': 'Alltag',
    'Affordable and Clean Energy': 'Bezahlbare und saubere Energie',
    'Renewable energy for the buildings of the site.': 'Erneuerbare Energie für die Gebäude des Areals.',
    'Industry, Innovation and Infrastructure': 'Industrie, Innovation und Infrastruktur',
    'An old industrial site gets new workshops, offices and a living lab.': 'Ein altes Industrieareal bekommt neue Werkstätten, Büros und ein Reallabor.',
    'Sustainable Cities and Communities': 'Nachhaltige Städte und Gemeinden',
    'Listed buildings stay in use, with short ways between work, culture and leisure.': 'Denkmalgeschützte Gebäude bleiben in Gebrauch, mit kurzen Wegen zwischen Arbeit, Kultur und Freizeit.',
    'Responsible Consumption and Production': 'Nachhaltiger Konsum und Produktion',
    'Materials and rooms are repaired, shared and used again.': 'Materialien und Räume werden repariert, geteilt und wiederverwendet.',
    'Climate Action': 'Maßnahmen zum Klimaschutz',
    'Renovation with low carbon emissions in the place of demolition and new building.': 'Sanierung mit geringen CO2-Emissionen statt Abriss und Neubau.',
    'Impact Investment Opportunity': 'Investieren mit Wirkung',
    'Cities use 75% of the energy in the world and cause 80% of its CO2 emissions. German cities aim to be carbon-neutral by 2045. VERITAS shows one way to get there: an existing factory is renovated and used again.': 'Städte verbrauchen 75 % der Energie weltweit und verursachen 80 % der CO2-Emissionen. Deutsche Städte wollen bis 2045 klimaneutral sein. VERITAS zeigt einen Weg dorthin: Eine bestehende Fabrik wird saniert und neu genutzt.',
    'This is the circular economy at the size of a district. The buildings stay, their materials stay in use, and new companies move into rooms that are already there.': 'Das ist Kreislaufwirtschaft in der Größe eines Quartiers. Die Gebäude bleiben, ihre Materialien bleiben in Gebrauch, und neue Unternehmen ziehen in Räume, die es schon gibt.',
    'Global goals': 'Globale Ziele',
    'Five of the 17 Sustainable Development Goals of the United Nations are part of the work on this site.': 'Fünf der 17 Nachhaltigkeitsziele der Vereinten Nationen gehören zur Arbeit auf diesem Areal.',
    'Investor deck': 'Investorenpräsentation',
    'Leave us your details, and we send you the investor deck by e-mail.': 'Hinterlassen Sie uns Ihre Daten, und wir senden Ihnen die Investorenpräsentation per E-Mail.',
    'Send a Detailed Enquiry': 'Ausführliche Anfrage senden',
    'Full name': 'Vollständiger Name',
    'Telephone': 'Telefon',
    'Your message': 'Ihre Nachricht',
    'Veritas Energie is the energy company of the project. Its own website will follow.': 'Veritas Energie ist die Energiegesellschaft des Projekts. Eine eigene Website folgt.',
    'Ask about Veritas Energie': 'Fragen zu Veritas Energie',
    '21 April 2027': '21. April 2027',
    'Opening of the State Garden Show': 'Eröffnung der Landesgartenschau',
    '10:00, main entrance at Clara Zetkin Park': '10:00 Uhr, Haupteingang am Clara-Zetkin-Park',
    'May 2027': 'Mai 2027',
    'Arts and culture in the halls of the factory': 'Kunst und Kultur in den Hallen der Fabrik',
    '24 October 2027': '24. Oktober 2027',
    'Last day of the State Garden Show': 'Letzter Tag der Landesgartenschau',
    '15:00, closing celebration': '15:00 Uhr, Abschlussfeier',
    'Events': 'Events',
    'Garden show, concerts, sport and days by the river': 'Gartenschau, Konzerte, Sport und Tage am Fluss',
    'See Dates': 'Termine ansehen',
    'Dates': 'Termine',
    'State Garden Show 2027': 'Landesgartenschau 2027',
    'From 21 April to 24 October 2027 Wittenberge hosts the garden show of Brandenburg, and VERITAS is part of it.': 'Vom 21. April bis 24. Oktober 2027 ist Wittenberge Gastgeberin der Brandenburger Landesgartenschau, und VERITAS ist ein Teil davon.',
    'Our pavilion, designed by Marco Lavit, has a solar roof and an exhibition on sustainable building. “Heavenwards”, a photo installation by Tom Jacobi, is part of it too. Concerts, dance and open-air cinema are planned for the weekends.': 'Unser Pavillon, entworfen von Marco Lavit, hat ein Solardach und zeigt eine Ausstellung über nachhaltiges Bauen. Auch „Heavenwards“, eine Fotoinstallation von Tom Jacobi, gehört dazu. Für die Wochenenden sind Konzerte, Tanz und Open-Air-Kino geplant.',
    'Visit the Garden Show Website': 'Zur Website der Gartenschau',
    'Art and culture in Building 4': 'Kunst und Kultur in Gebäude 4',
    'Exhibitions, music, dance and theatre have their own website, with the programme of the Kultursommer 2027.': 'Ausstellungen, Musik, Tanz und Theater haben eine eigene Website, mit dem Programm des Kultursommers 2027.',
    'Sport and green spaces': 'Sport und Grünflächen',
    'Building 4 is planned for sport too, with a restaurant on the water.': 'In Gebäude 4 ist auch Sport geplant, mit einem Restaurant am Wasser.',
    'Around the halls there are old trees, open ground and the bank of the Stepenitz. The Elbe Cycle Route passes through the town, so you can come by bicycle and stay for the afternoon.': 'Rund um die Hallen gibt es alte Bäume, freie Flächen und das Ufer der Stepenitz. Der Elberadweg führt durch die Stadt. Sie können also mit dem Fahrrad kommen und den Nachmittag bleiben.',
    'Host your event': 'Ihre Veranstaltung bei uns',
    'Tell us what you plan, and we look for the right place with you.': 'Sagen Sie uns, was Sie planen, und wir suchen mit Ihnen den passenden Ort.',
    'Send an Event Enquiry': 'Veranstaltung anfragen',
    'Open the Form': 'Formular öffnen',
    'Old canteen': 'Alte Kantine',
    'Building 14, conferences and concerts': 'Gebäude 14, Konferenzen und Konzerte',
    'Power house': 'Kraftwerk',
    'Building 2, events and club': 'Gebäude 2, Events und Club',
    'Outdoors': 'Im Freien',
    'Open-air festivals': 'Open-Air-Festivals',
    'A sewing machine factory from 1904': 'Eine Nähmaschinenfabrik von 1904',
    'Hotel and Restaurant': 'Hotel und Restaurant',
    'Planned in Building 13': 'Geplant in Gebäude 13',
    'By the River': 'Am Fluss',
    'The Stepenitz, just before it meets the Elbe': 'Die Stepenitz, kurz vor der Mündung in die Elbe',
    'Creative Studios': 'Kreativstudios',
    'For artists, technicians and makers': 'Für Kunst, Technik und Handwerk',
    'The Whole Site': 'Das ganze Areal',
    '16 hectares with 34 listed buildings': '16 Hektar mit 34 denkmalgeschützten Gebäuden',
    'Workshops and Light Industry': 'Werkstätten und Leichtindustrie',
    'Building 110': 'Gebäude 110',
    'Green Spaces': 'Grünflächen',
    'Ivy, old trees and open ground between the halls': 'Efeu, alte Bäume und freie Flächen zwischen den Hallen',
    'Concerts and Conferences': 'Konzerte und Konferenzen',
    'Building 14, the old canteen': 'Gebäude 14, die alte Kantine',
    'Offices and Co-working': 'Büros und Coworking',
    'Building 13, first and second floor': 'Gebäude 13, erstes und zweites Obergeschoss',
    'Events and Club': 'Events und Club',
    'Building 2, the old power house': 'Gebäude 2, das alte Kraftwerk',
    'Art, Culture and Sport': 'Kunst, Kultur und Sport',
    'Building 4, seen here from its roof': 'Gebäude 4, hier der Blick von seinem Dach',
    'The Clock Tower': 'Der Uhrenturm',
    'Finished in 1929': 'Fertiggestellt 1929',
    'See Spaces': 'Räume ansehen',
    'Meet Veritas Park': 'Veritas Park kennenlernen',
    'An old factory opens again, for work, art, sport and days by the river.': 'Eine alte Fabrik öffnet wieder: für Arbeit, Kunst, Sport und Tage am Fluss.',
    'Companies and makers': 'Unternehmen und Werkstätten',
    'Halls from 500 m² and offices from 100 m². Some are available now, the renovated ones follow from 2027.': 'Hallen ab 500 m² und Büros ab 100 m². Einige sind sofort verfügbar, die sanierten folgen ab 2027.',
    'Event organisers': 'Veranstalter',
    'Places indoors and outdoors for conferences, concerts and performances.': 'Orte drinnen und draußen für Konferenzen, Konzerte und Aufführungen.',
    'Plan Your Event': 'Veranstaltung planen',
    'Artists': 'Kunstschaffende',
    'A hall, a wall or the courtyard for your work at the VERITAS Kultursommer 2027.': 'Eine Halle, eine Wand oder der Hof für Ihre Arbeit beim VERITAS Kultursommer 2027.',
    'Take Part': 'Mitmachen',
    'Investors': 'Investoren',
    'Listed buildings on 16 hectares, between Berlin and Hamburg.': 'Denkmalgeschützte Gebäude auf 16 Hektar, zwischen Berlin und Hamburg.',
    'Sponsors and partners': 'Sponsoren und Partner',
    'Support the Kultursommer or a project on the site. Tell us what you have in mind.': 'Unterstützen Sie den Kultursommer oder ein Projekt auf dem Areal. Sagen Sie uns, was Sie vorhaben.',
    'Become a Partner': 'Partner werden',
    'Press and media partners': 'Presse und Medienpartner',
    'Read what has been reported so far, or write to our spokesperson, Florian Uthoff.': 'Lesen Sie, was bisher berichtet wurde, oder schreiben Sie unserem Sprecher Florian Uthoff.',
    'Read the News': 'Nachrichten lesen',
    'Visitors': 'Besucher',
    'About an hour by train from Berlin and from Hamburg, then a walk along the river.': 'Etwa eine Stunde mit dem Zug von Berlin und von Hamburg, dann ein Spaziergang am Fluss.',
    'Plan Your Visit': 'Besuch planen',
    'What can we offer you?': 'Was können wir Ihnen bieten?',
    'Latest': 'Aktuelles',
    'The first VERITAS Kultursommer opens in the halls of the factory. Its website is being built now, and you can already look around.': 'Der erste VERITAS Kultursommer öffnet in den Hallen der Fabrik. Seine Website entsteht gerade, und Sie können sich dort schon umsehen.',
    'Visit the Kultursommer Website': 'Zur Website des Kultursommers',
    'The State Garden Show opens in Wittenberge, and VERITAS is part of it.': 'Die Landesgartenschau eröffnet in Wittenberge, und VERITAS ist ein Teil davon.',
    'See Events': 'Veranstaltungen ansehen',
    '1 Sept 2026': '1. Sept. 2026',
    'Nordkurier reports how Veritas Park and the other large projects in town continue.': 'Der Nordkurier berichtet, wie es mit dem Veritas Park und den anderen Großprojekten der Stadt weitergeht.',
    'Read the Article': 'Artikel lesen',
    '28 July 2026': '28. Juli 2026',
    'The Brandenburgische Sommerkonzerte choose the old canteen for a concert.': 'Die Brandenburgischen Sommerkonzerte wählen die alte Kantine für ein Konzert.',
    'The factory has 34 listed buildings. Restoring them keeps the material, and the work that went into it, in use.': 'Die Fabrik hat 34 denkmalgeschützte Gebäude. Ihre Sanierung hält das Material und die Arbeit, die darin steckt, in Gebrauch.',
    'Offices, shared desks, studios and workshops stand on one site, so people from different trades meet during the day.': 'Büros, Coworking, Studios und Werkstätten liegen auf einem Areal. So begegnen sich im Laufe des Tages Menschen aus verschiedenen Berufen.',
    'Rooms, machines and material that one company does not need can serve the next one.': 'Räume, Maschinen und Material, die ein Betrieb nicht braucht, können dem nächsten dienen.',
    'Trains from Berlin and Hamburg take about an hour. On the site itself, everything should be within reach on foot or by bicycle.': 'Züge aus Berlin und Hamburg brauchen etwa eine Stunde. Auf dem Areal selbst soll alles zu Fuß oder mit dem Fahrrad erreichbar sein.',
    'At the State Garden Show 2027 our pavilion shows sustainable building under a solar roof.': 'Auf der Landesgartenschau 2027 zeigt unser Pavillon nachhaltiges Bauen unter einem Solardach.',
    'The Stepenitz runs along the site and meets the Elbe a short way downstream.': 'Die Stepenitz fließt am Areal entlang und mündet kurz dahinter in die Elbe.',
    'The space for big ideas': 'Raum für große Ideen',
    'Join us!': 'Mitmachen!',
    'Gallery': 'Galerie',
    'Wittenberge, on the Elbe': 'Wittenberge an der Elbe',
    'One hour by train from Berlin, one hour from Hamburg.': 'Eine Stunde mit dem Zug von Berlin, eine Stunde von Hamburg.',
    'ICE trains stop in Wittenberge, and the Elbe Cycle Route passes through the town. The factory stands beside the Stepenitz, shortly before it flows into the Elbe, with 16 hectares of land around it. In 2027 the town hosts the State Garden Show.': 'In Wittenberge halten ICE-Züge, und der Elberadweg führt durch die Stadt. Die Fabrik steht an der Stepenitz, kurz bevor sie in die Elbe mündet, mit 16 Hektar Land ringsum. 2027 ist die Stadt Gastgeberin der Landesgartenschau.',
    'Google Maps': 'Google Maps',
    'Photos of the Town': 'Fotos der Stadt',
    'The harbour': 'Der Hafen',
    'The Steintor, the old town gate': 'Das Steintor, das alte Stadttor',
    'The town hall': 'Das Rathaus',
    'The Elbe': 'Die Elbe',
    'The old oil mill': 'Die alte Ölmühle',
    'The station': 'Der Bahnhof',
    'The town museum': 'Das Stadtmuseum',
    'Veritas Park, garden show and Nedwig harbour: how the large projects continue': 'Veritas-Park, Laga und Nedwighafen: So geht es mit den Großprojekten weiter',
    'Nordkurier, 1 September 2026': 'Nordkurier, 1. September 2026',
    'Wittenberge is building in many places. The Minister of Economic Affairs of Brandenburg came to see how far the projects are.': 'In Wittenberge wird an vielen Stellen gebaut. Die Brandenburger Wirtschaftsministerin hat sich vor Ort ein Bild vom Stand der Projekte gemacht.',
    'Brandenburgische Sommerkonzerte at Veritas Park': 'Brandenburgische Sommerkonzerte zu Gast im Veritas-Park',
    'Nordkurier, 28 July 2026': 'Nordkurier, 28. Juli 2026',
    'Classical music in an unusual place: a concert in the former canteen of the sewing machine factory.': 'Klassische Musik an einem besonderen Ort: ein Konzert in der ehemaligen Kantine des Nähmaschinenwerks.',
    'Singer Hotel takes shape at Veritas Park': 'Singer-Hotel entsteht im Veritas Park',
    'The site is cleared, the art projects for the garden show 2027 are chosen, and the halls have already been used for events.': 'Das Gelände ist aufgeräumt, die Kunstprojekte für die LAGA 2027 stehen fest, und die Hallen wurden bereits für Veranstaltungen genutzt.',
    'VERITAS Park: an industrial site becomes a sustainable district': 'VERITAS Park: Revitalisierung eines Industrieareals für nachhaltige Quartiersentwicklung',
    'nbau, 7 December 2025': 'nbau, 7. Dezember 2025',
    'The magazine for sustainable building presents the plan for the former factory.': 'Das Magazin für nachhaltiges Bauen stellt den Plan für die ehemalige Fabrik vor.',
    'The planned development of Veritas Park is presented': 'Geplante Entwicklung des Veritas Parks vorgestellt',
    'Stadt Wittenberge, 1 December 2025': 'Stadt Wittenberge, 1. Dezember 2025',
    'The town of Wittenberge reports on the presentation of the project.': 'Die Stadt Wittenberge berichtet über die Vorstellung des Projekts.',
    'In May 2027 the halls open for art and culture. Programme and news are on the website of the Kultursommer.': 'Im Mai 2027 öffnen die Hallen für Kunst und Kultur. Programm und Neuigkeiten stehen auf der Website des Kultursommers.',
    'New plans for the historic sewing machine factory in Wittenberge': 'Neue Pläne für historisches Nähmaschinenwerk Wittenberge',
    'entwicklungsstadt, 30 December 2024': 'entwicklungsstadt, 30. Dezember 2024',
    'The former factory is to become a new part of the town.': 'Das einstige Nähmaschinenwerk soll zu einem neuen Stadtquartier werden.',
    'Veritas Park Wittenberge: thinking again about city life': 'Veritas Park Wittenberge: Wie man Urbanität neu denkt',
    'architekturblatt, 3 February 2026': 'architekturblatt, 3. Februar 2026',
    'A case for the circular economy and for building culture.': 'Ein Plädoyer für Kreislaufwirtschaft und Baukultur.',
    'Chaussee36': 'Chaussee36' };
  for (const k in MINE) if (!DE[key(k)]) DE[key(k)] = MINE[k];
  for (const k in NEW) DE[key(k)] = NEW[k];
  // the words of the menu and a few short names are set here, so that one word always gives the same German
  const FIXED = {   // the live site says "du" in three places and "Sie" everywhere else: "Sie" throughout (22 Dec 2026)
    'Feeling Inspired?': 'Fühlen Sie sich inspiriert?', 'What would you like to offer or contribute to the community?': 'Was möchten Sie der Gemeinschaft anbieten oder beitragen?',
    'Whether you’re a creator, thinker, or dreamer, or doer, VERITAS is for you, always open for new bold ideas. So step into the Urbanotop and make your mark, because the future doesn’t just happen. We make it happen. Together.': 'Egal, ob Sie Kreativer, Denker, Träumer oder Macher sind – VERITAS ist genau das Richtige für Sie und immer offen für neue, mutige Ideen. Treten Sie also ein ins Urbanotop und hinterlassen Sie Ihre Spuren – denn die Zukunft geschieht nicht einfach so. Wir gestalten sie. Gemeinsam.',
    'Privacy Policy': 'Datenschutz\u00aderklärung', 'Home': 'Startseite', 'Rent': 'Mieten', 'Invest': 'Investieren', 'About': 'Über uns', 'Contact': 'Kontakt', 'Tax Depreciation': 'Steuerliche Abschreibung', 'Return on Capital': 'Kapitalrendite', 'Total Yield': 'Gesamtrendite', 'Impact': 'Wirkung', 'Story': 'Geschichte', 'Region': 'Region', 'Intro': 'Überblick', 'Spaces': 'Räume', 'Floor plans': 'Grundrisse',
    'Industrial Architecture: Start of Construction for New Urban District in Wittenberge Draws Closer': 'Industriearchitektur: Baubeginn für neues Stadtquartier in Wittenberge rückt näher',
    'In Wittenberge, an old industrial site is set to be brought back to life over the coming years. Another hurdle has now been cleared.': 'In Wittenberge soll ein altes Industrieareal in den kommenden Jahren wieder zum Leben erweckt werden. Nun ist eine weitere Hürde genommen.',
    'Watch the video': 'Video ansehen',
    // the investor form: my German, to be read by the client
    'Please tell us a bit about yourself': 'Bitte erzählen Sie uns ein wenig über sich', 'How would you describe your investment goals?': 'Wie würden Sie Ihre Anlageziele beschreiben?',
    'I am an international investor looking to establish a foothold in Europe': 'Ich bin ein internationaler Investor und möchte in Europa Fuß fassen', 'I am a German investor interested in investment opportunities': 'Ich bin ein deutscher Investor und interessiere mich für Anlagemöglichkeiten',
    'How important is the impact of your investment on the community and environment?': 'Wie wichtig ist Ihnen die Wirkung Ihrer Investition auf Gemeinschaft und Umwelt?', 'Extremely important': 'Äußerst wichtig', 'Somewhat important': 'Eher wichtig', 'Not a priority': 'Keine Priorität',
    'Are you interested in the unique benefits offered by investing in a historic site?': 'Interessieren Sie sich für die besonderen Vorteile einer Investition in ein historisches Areal?',
    'Investing in this project allows you to benefit from German government incentives for the renovation of historic buildings, which includes up to 100% tax deductions over a 10-year period. This support significantly lowers financial risk while preserving a valuable site.': 'Mit einer Investition in dieses Projekt profitieren Sie von staatlichen Anreizen für die Sanierung historischer Gebäude, darunter Steuerabzüge von bis zu 100% über einen Zeitraum von 10 Jahren. Diese Förderung senkt das finanzielle Risiko deutlich und erhält zugleich ein wertvolles Areal.',
    'Yes, I am interested in learning more about these incentives': 'Ja, ich möchte mehr über diese Anreize erfahren', 'Possibly, I would like more information': 'Vielleicht, ich hätte gern mehr Informationen', 'Not interested': 'Kein Interesse',
    'Are you interested in not only investing in VERITAS but also becoming our tenant?': 'Möchten Sie nicht nur in VERITAS investieren, sondern auch unser Mieter werden?', 'Yes, I am': 'Ja', 'Not sure yet': 'Noch nicht sicher',
    'How important is the concept of urban innovation and sustainable culture for you personally?': 'Wie wichtig sind Ihnen persönlich urbane Innovation und nachhaltige Kultur?', 'Very important': 'Sehr wichtig', 'I like the idea but its not my main focus': 'Die Idee gefällt mir, sie steht aber nicht im Mittelpunkt', 'Not a primary focus': 'Kein Schwerpunkt',
    'Do you know of enterprises that might be a good fit? We follow the principle of working with recommendations as we really want to create a committed and skilled community of renters and users': 'Kennen Sie Unternehmen, die gut zu uns passen würden? Wir arbeiten mit Empfehlungen, weil wir eine engagierte und kompetente Gemeinschaft von Mietern und Nutzern aufbauen möchten',
    'Please share the details (Full name and contact information)': 'Bitte nennen Sie uns die Angaben (vollständiger Name und Kontaktdaten)', 'What range of equity are you considering for this investment?': 'Welchen Eigenkapitalrahmen ziehen Sie für diese Investition in Betracht?',
    'Up to 500,000 €': 'Bis 500.000 €', '500,000 - 5 million €': '500.000 - 5 Millionen €', '5 million - 20 million €': '5 Millionen - 20 Millionen €', '20 million + €': 'Über 20 Millionen €',
    'Do you want to get our investor deck to dive deeper in a one-of-a kind investment opportunity?': 'Möchten Sie unsere Investorenpräsentation erhalten, um diese einzigartige Anlagemöglichkeit genauer kennenzulernen?',
    'Would you be interested in visiting the location in person?': 'Möchten Sie das Areal persönlich besuchen?', 'Yes, I would like to schedule a visit': 'Ja, ich möchte einen Besuch vereinbaren', 'Not at this stage': 'Derzeit nicht',
    'Is there anything else you would like to share about your investment vision or specific interests?': 'Möchten Sie uns noch etwas zu Ihrer Anlagevision oder zu besonderen Interessen mitteilen?', 'Serviced Apartments / Hotels': 'Serviced Apartments / Hotels', 'Last name': 'Nachname', 'Company': 'Unternehmen', 'Email': 'E-Mail', 'Main office': 'Hauptsitz', 'Branch location': 'Zweigstelle', 'Office': 'Büro', 'Studio': 'Studio', 'Event': 'Veranstaltung', 'Others (please specify)': 'Sonstiges (bitte angeben)', 'Please specify': 'Bitte angeben',
    'Small (under 100 sqm)': 'Klein (unter 100 m²)', 'Medium (100 - 400 sqm)': 'Mittel (100 - 400 m²)', 'Large (400+ sqm)': 'Groß (über 400 m²)', 'Private office': 'Eigenes Büro', 'Shared/ co- working space': 'Gemeinschaftsbüro / Coworking', 'Flexible': 'Flexibel',
    'Yes': 'Ja', 'No': 'Nein', 'Possibly, depending on availability': 'Eventuell, je nach Verfügbarkeit', "Comfortable with an hour's commute": 'Eine Stunde Anfahrt ist in Ordnung', 'Prefer closer proximity': 'Lieber näher', 'Occasional commuting only': 'Nur gelegentliches Pendeln',
    'Essential to our daily experience': 'Unverzichtbar für unseren Alltag', 'Valuable, but not essential': 'Wertvoll, aber nicht unverzichtbar', 'Not important': 'Nicht wichtig', 'Very helpful': 'Sehr hilfreich', 'Somewhat helpful': 'Etwas hilfreich', 'Not necessary': 'Nicht nötig',
    'Essential for growth': 'Entscheidend für unser Wachstum', 'Nice to have': 'Schön, aber kein Muss', 'I accept': 'Ich stimme zu', "I don't accept": 'Ich stimme nicht zu', 'Tenant contact form': 'Anfrage für Mieter', 'Invest contact form': 'Anfrage für Investoren', 'Invest in Impact': 'In Wirkung investieren', 'Find your space': 'Ihren Raum finden', 'Company Location': 'Firmensitz', 'Submit': 'Absenden', 'E-Mail *': 'E-Mail *', 'Find yours': 'Finden Sie Ihren', 'at VERITAS.': 'bei VERITAS.', 'Big Ideas need Space!': 'Große Ideen brauchen Raum!', 'Commercial Spaces: Ready for Your Business': 'Gewerbeflächen: bereit für Ihr Unternehmen', 'Office Spaces: Tailored to Your Needs': 'Büroflächen: auf Ihre Bedürfnisse zugeschnitten',
    'Rooftop Bar': 'Rooftop-Bar', 'Fifth Floor: Hotel Restaurant with Panoramic View': '5. Obergeschoss: Hotelrestaurant mit Panoramablick', 'Fourth Floor: Hotel': '4. Obergeschoss: Hotel', 'Third Floor: Hotel': '3. Obergeschoss: Hotel',
    'Second Floor: Office Hotel': '2. Obergeschoss: Bürohotel', 'First Floor: Office and Co-working Space': '1. Obergeschoss: Büros und Coworking', 'Ground Floor: Conference Centre': 'Erdgeschoss: Konferenzzentrum', 'Ground Floor: Lobby Bar': 'Erdgeschoss: Lobby-Bar', 'Basement': 'Untergeschoss' };
  for (const k in FIXED) DE[key(k)] = FIXED[k];
  const de = t => DE[key(t)];
  // sentences that carry a highlighted word: the German sentence, with its own highlighted word
  const PILL = {   // no full stop after a highlighted word, in either language
    aplacewhereideastakeaction: () => 'Ein Ort, an dem Ideen<br><span class="pill">zu Taten werden</span>',
    whenyoucometoveritasyouchallengeyourwayoflife: () => 'Wenn Sie zu VERITAS kommen, stellen Sie Ihre Lebensweise <span class="pill">auf den Prüfstand</span>',
    bigideasneedspacefindyoursatveritas: () => 'Große Ideen brauchen Raum!<br><a class="pill" href="#spaces">Finden Sie Ihren</a> bei VERITAS.',
    '90000sqmon16hectaresoflandbytheriverbetweenhamburgandberlin': () => '90.000 Quadratmeter auf einem 16 Hektar großen Grundstück am Flussufer, zwischen <span class="pill">Hamburg und Berlin</span>',
    bigideasneedspacefindyoursinveritas: () => 'Große Ideen brauchen Raum!<br><span class="pill">Finden Sie Ihren</span> bei VERITAS',
    investinimpactatveritas: () => 'Investieren Sie in <span class="pill">Wirkung</span><br>Bei VERITAS',
    veritasisanurbanotop: () => 'VERITAS ist ein <span class="pill">Urbanotop</span>',
    everystepforwardstartswithavisionwhatsyours: () => `${de('Every step forward starts with a vision.') || 'Jeder Schritt nach vorn beginnt mit einer Vision.'} <span class="pill">${de('What’s yours?') || de("What's yours?") || 'Was ist Ihre?'}</span>` };
  // a text the live site holds in several pieces (a link in the middle of a sentence, a first letter set apart) is put together from its pieces
  const compose = t => { const w = t.split(' '), out = []; let i = 0; while (i < w.length) { let j = w.length, hit; for (; j > i; j--) { hit = DE[key(w.slice(i, j).join(' '))]; if (hit && j - i > 2) break; hit = undefined } if (!hit) return; out.push(hit); i = j } return out.length > 1 ? out.join(' ').replace(/ ([.,])/g, '$1') : undefined };
  // the sentence under "VERITAS is an Urbanotop" is the second half of one sentence of the live site
  const urb = Object.keys(DE).find(k => k.startsWith('veritasisanurbanotop') && k.length > 40); if (urb) { const rest = DE[urb].split(/\s[–-]\s/)[1]; if (rest) DE[key('An urban center with self-sustaining, future-forward and economic potential paired with green environmental standards which balances the need for a harmony between work, life, leisure and innovation.')] = rest[0].toUpperCase() + rest.slice(1) }

  const skip = el => !el || el.closest('script,style,svg,.lang,.legal-txt,.urb-ui,.fl-ui,.fl-sheet,.place,.who,.lb');
  function set(lang) {
    dispatchEvent(new Event('veritas-before-lang'));   // a title still rising line by line is put back whole first (veritas.js)
    document.documentElement.lang = lang; const G = lang === 'de';
    for (const el of document.querySelectorAll('h1,h2,h3,p,blockquote')) { if (!el.querySelector(':scope > .pill')) continue; if (el._en === undefined) { el._en = el.innerHTML; el._k = key(el.textContent) } const make = PILL[el._k]; el._done = !!make; if (make) el.innerHTML = G ? make() : el._en }
    for (const b of document.querySelectorAll('.t-body')) { const ps = [...b.querySelectorAll(':scope > p')]; if (ps.length < 2) continue; if (b._k === undefined) { b._k = key(b.textContent); ps[0]._en = ps[0].textContent } const g = DE[b._k]; b._whole = !!g; if (g) { ps[0].textContent = G ? g : ps[0]._en; ps.slice(1).forEach(p => p.hidden = G) } }
    const walk = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT); let n;
    while ((n = walk.nextNode())) { const el = n.parentElement; if (skip(el) || !n.nodeValue.trim()) continue; const body = el.closest('.t-body'); if ((body && body._whole) || (el.closest('h1,h2,h3,p,blockquote') || {})._done) continue;
      if (n._en === undefined) n._en = n.nodeValue; if (!key(n._en)) continue;   // a comma or a full stop on its own stays as it is
      const star = / \*$/.test(n._en.trim()), t = n._en.trim().replace(/ \*$/, ''), halves = t.split(': ');   // the star of a required answer is kept apart
      // a text the live site cuts in two ("Commercial Spaces:" then "Ready for Your Business", or a first letter set apart) is put together again
      let g = DE[key(t)] || (halves.length === 2 && DE[key(halves[0])] && DE[key(halves[1])] ? DE[key(halves[0])].replace(/:$/, '') + ': ' + DE[key(halves[1])] : undefined);
      if (!g && t.length > 60) { g = compose(t); if (!g) { const c = compose(t.slice(1)); if (c) g = t[0] + c } } let out = G && g ? n._en.replace(n._en.trim(), g.replace(/^»\s*/, '').replace(/\s*\*$/, '') + (star ? ' *' : '')) : n._en;
      if (G && g && !/:\s*$/.test(n._en)) out = out.replace(/:(\s*)$/, '$1');   // a title takes no colon when the English has none
      if (G && g && el.closest('.quote')) out = out.replace('„', '“').replace(/“(\s*)$/, '”$1');   // the same quotation marks in both languages
      n.nodeValue = out }
    for (const el of document.querySelectorAll('[data-name]')) for (const a of ['name', 'line']) { if (el.dataset[a] === undefined) continue; if (el.dataset[a + 'En'] === undefined) el.dataset[a + 'En'] = el.dataset[a]; const g = DE[key(el.dataset[a + 'En'])]; el.dataset[a] = G && g ? g : el.dataset[a + 'En'] }
    document.querySelectorAll('[data-lang]').forEach(b => b.setAttribute('aria-pressed', b.dataset.lang === lang));
    try { localStorage.setItem('v-lang', lang) } catch (e) {}
    dispatchEvent(new Event('veritas-lang')); dispatchEvent(new Event('resize'));
  }
  // the change: the words step back, change, and come back. The block you are reading stays where it is on the screen.
  const swap = lang => { const root = document.documentElement; if (root.lang === lang || root.classList.contains('lang-swap')) return;
    const mark = [...document.querySelectorAll('main > section, footer')].find(x => x.getBoundingClientRect().bottom > 100), top = mark ? mark.getBoundingClientRect().top : 0;
    root.classList.add('lang-swap');
    setTimeout(() => { set(lang); requestAnimationFrame(() => { if (mark) scrollTo({ top: scrollY + mark.getBoundingClientRect().top - top, behavior: 'instant' });
      root.classList.remove('lang-swap'); root.classList.add('lang-in'); setTimeout(() => root.classList.remove('lang-in'), 700) }) }, 250) };
  document.addEventListener('click', e => { const b = e.target.closest('[data-lang]'); if (b) { e.preventDefault(); swap(b.dataset.lang) } });
  // the first visit opens in the language of the visitor's browser (German for a browser set to German); after that, the choice made with the switch is kept
  let saved = (/[?&]lang=(de|en)\b/.exec(location.search) || [])[1] || null; if (!saved) try { saved = localStorage.getItem('v-lang') } catch (e) {} // first visit: German in Germany only, English everywhere else (his rule of 26 Nov 2026). The page has no server, so "in Germany" is read
  // from the clock zone of the machine: Germany has its own (Europe/Berlin, and Europe/Busingen for one village). The choice made with the switch is kept after.
  if (!saved) { let tz = ''; try { tz = Intl.DateTimeFormat().resolvedOptions().timeZone || '' } catch (e) {} saved = /^Europe\/(Berlin|Busingen)$/.test(tz) ? 'de' : 'en' } if (saved === 'de') set('de');
  window.veritasLang = set;
})();
