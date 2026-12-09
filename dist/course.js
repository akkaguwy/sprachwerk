// Each lesson moves from a short exchange to an independent speaking task.
window.COURSE = [];
{
  function stage(level, title) {
    window.COURSE.push({level, title, lessons: []});
  }
  function lesson(title, goal, tip, dialogue, challenge, model) {
    const pairs = dialogue.trim().split('\n').map(line => line.trim().split(' | '));
    window.COURSE[window.COURSE.length - 1].lessons.push({title, goal, tip, pairs, challenge, model});
  }

  stage('A1', 'First conversations');
  lesson('Hallo, ich bin …', 'Introduce yourself and greet someone you have just met.', 'Use ich bin for “I am” and ich komme aus for where you come from. In a friendly conversation, du means “you”.',
  `Hallo! | Hello!
  Ich bin Anna. | I’m Anna.
  Wie heißt du? | What’s your name?
  Ich heiße Ben. | My name is Ben.
  Woher kommst du? | Where are you from?
  Ich komme aus Wales. | I come from Wales.`,
  'Greet someone, introduce yourself and ask where they come from.', 'Hallo! Ich bin Akka. Ich komme aus Wales. Woher kommst du?');
  lesson('Im Café', 'Order a drink and pay politely.', 'Ich hätte gern is a polite way to order. Learn nouns with their articles. Der Kaffee becomes einen Kaffee after ich hätte gern.',
  `Was darf es sein? | What can I get you?
  Einen Kaffee, bitte. | A coffee, please.
  Mit Milch? | With milk?
  Mit Hafermilch, bitte. | With oat milk, please.
  Das macht drei Euro. | That comes to three euros.
  Kann ich mit Karte zahlen? | Can I pay by card?`,
  'Order a coffee with oat milk, then ask to pay by card.', 'Ich hätte gern einen Kaffee mit Hafermilch, bitte. Kann ich mit Karte zahlen?');
  lesson('Wie spät ist es?', 'Understand a meeting time and arrange to meet.', 'Um introduces a clock time. Halb neun means half an hour before nine, so it is 8:30.',
  `Wie spät ist es? | What time is it?
  Es ist acht Uhr. | It is eight o’clock.
  Wann fährt der Bus? | When does the bus leave?
  Um halb neun. | At half past eight.
  Wir treffen uns um acht. | We’ll meet at eight.
  Bis morgen! | See you tomorrow!`,
  'Tell a friend that the bus leaves at half past eight and suggest meeting at eight.', 'Der Bus fährt um halb neun. Wir treffen uns um acht.');
  lesson('Wo ist der Bahnhof?', 'Ask for and follow simple directions.', 'Use Sie with a stranger. In a polite instruction, the verb comes first, followed by Sie.',
  `Entschuldigung, wo ist der Bahnhof? | Excuse me, where is the station?
  Gehen Sie geradeaus. | Go straight ahead.
  Dann links. | Then left.
  Ist es weit? | Is it far?
  Nein, nur fünf Minuten. | No, only five minutes.
  Vielen Dank! | Thank you very much!`,
  'Direct a visitor to the station in two steps and tell them how long it takes.', 'Gehen Sie geradeaus, dann links. Es sind nur fünf Minuten.');
  lesson('Was machst du gern?', 'Talk about your favourite activities.', 'Put gern after the finite verb to say you enjoy an activity. In a yes/no question, put the finite verb first.',
  `Was machst du gern? | What do you like doing?
  Ich fahre gern Rad. | I like cycling.
  Schwimmst du gern? | Do you like swimming?
  Ja, sehr gern. | Yes, very much.
  Am Wochenende gehe ich surfen. | I go surfing at the weekend.
  Kommst du mit? | Are you coming along?`,
  'Name two things you like doing and invite a friend along.', 'Ich schwimme gern. Am Wochenende fahre ich Rad. Kommst du mit?');
  lesson('Noch einmal, bitte', 'Keep a conversation going when you miss a word.', 'Können Sie …? is polite. The second verb goes at the end in its infinitive form.',
  `Ich lerne Deutsch. | I’m learning German.
  Ich verstehe das Wort nicht. | I don’t understand the word.
  Können Sie das wiederholen? | Can you repeat that?
  Etwas langsamer, bitte. | A little more slowly, please.
  Was bedeutet das? | What does that mean?
  Jetzt verstehe ich. | Now I understand.`,
  'Explain that you are learning German. Ask for repetition and a slower pace.', 'Ich lerne Deutsch. Können Sie das wiederholen? Etwas langsamer, bitte.');

  stage('A2', 'Everyday independence');
  lesson('Ein Zimmer in Tirol', 'Check in and ask about breakfast in Austria.', 'Auf den Namen introduces the name on a booking. Ab gives the starting time and bis the end time.',
  `Grüß Gott, ich habe ein Zimmer reserviert. | Hello, I’ve booked a room.
  Auf welchen Namen? | Under what name?
  Auf den Namen Morgan. | Under the name Morgan.
  Wie lange bleiben Sie? | How long are you staying?
  Wir bleiben bis Sonntag. | We’re staying until Sunday.
  Ab wann gibt es Frühstück? | What time does breakfast start?`,
  'Check in for two nights and find out when breakfast starts.', 'Grüß Gott, ich habe ein Zimmer auf den Namen Morgan reserviert. Wir bleiben zwei Nächte. Ab wann gibt es Frühstück?');
  lesson('Am Fahrkartenautomaten', 'Buy a return ticket and ask which platform to use.', 'Nach is used before most town names. Von welchem Gleis? asks which platform or track a train leaves from.',
  `Einmal nach Innsbruck, bitte. | One ticket to Innsbruck, please.
  Einfach oder hin und zurück? | Single or return?
  Hin und zurück, bitte. | Return, please.
  Muss ich umsteigen? | Do I have to change trains?
  Nein, der Zug fährt direkt. | No, the train goes directly.
  Von welchem Gleis fährt er ab? | Which platform does it leave from?`,
  'Buy a return ticket to Innsbruck and check whether you need to change.', 'Einmal nach Innsbruck und zurück, bitte. Muss ich umsteigen? Von welchem Gleis fährt der Zug ab?');
  lesson('Etwas ohne Käse', 'Explain a dietary preference and ask for an ingredient change.', 'Ohne takes the accusative. In a sentence with können, the action verb comes at the end.',
  `Gibt es etwas Veganes? | Is there anything vegan?
  Die Suppe ist vegan. | The soup is vegan.
  Ist im Salat Käse? | Is there cheese in the salad?
  Ja, aber wir können den Käse weglassen. | Yes, but we can leave out the cheese.
  Dann nehme ich den Salat. | Then I’ll have the salad.
  Und ein Glas Wasser, bitte. | And a glass of water, please.`,
  'Choose a dish and ask for it without cheese.', 'Ich nehme den Salat. Können Sie den Käse weglassen? Und ein Glas Wasser, bitte.');
  lesson('Gestern am Berg', 'Tell a friend what you did yesterday.', 'For many completed actions use haben plus a past participle. Motion towards a destination often takes sein, as in ich bin gefahren.',
  `Was hast du gestern gemacht? | What did you do yesterday?
  Ich bin nach Sölden gefahren. | I went to Sölden.
  Wir haben uns ein Board ausgeliehen. | We rented a board.
  Hat es geschneit? | Did it snow?
  Am Nachmittag hat es geschneit. | It snowed in the afternoon.
  Dann sind wir zurückgefahren. | Then we went back.`,
  'Tell someone where you went yesterday, what you did and when you returned.', 'Gestern bin ich nach Sölden gefahren. Ich habe ein Board ausgeliehen. Am Nachmittag bin ich zurückgefahren.');
  lesson('Ein anderer Termin', 'Rearrange an appointment and confirm the new time.', 'Am goes with days. Passt dir …? is a friendly way to ask whether a proposed time works.',
  `Hast du am Dienstag Zeit? | Are you free on Tuesday?
  Da muss ich arbeiten. | I have to work then.
  Passt dir Mittwoch besser? | Does Wednesday suit you better?
  Am Vormittag geht es gut. | The morning works well.
  Sagen wir zehn Uhr? | Shall we say ten o’clock?
  Abgemacht, bis Mittwoch! | Agreed, see you Wednesday!`,
  'Decline Tuesday, suggest Wednesday morning and settle on ten.', 'Am Dienstag muss ich arbeiten. Passt dir Mittwochvormittag? Sagen wir zehn Uhr?');
  lesson('Im Fundbüro', 'Describe a missing item and say where you last saw it.', 'Use mein, meine or mein according to the gender of the object. Ich suche takes the accusative, so mein Rucksack becomes meinen Rucksack.',
  `Ich suche meinen Rucksack. | I’m looking for my backpack.
  Wie sieht er aus? | What does it look like?
  Er ist schwarz und ziemlich groß. | It is black and quite large.
  Wo haben Sie ihn zuletzt gesehen? | Where did you last see it?
  Im Bus zum Bahnhof. | On the bus to the station.
  Können Sie mir Ihre Nummer geben? | Can you give me your number?`,
  'Describe a missing bag using two details and explain where you last saw it.', 'Ich suche meinen Rucksack. Er ist blau und ziemlich klein. Ich habe ihn im Bus zum Bahnhof gesehen.');

  stage('B1', 'Tell your story');
  lesson('Pläne ändern', 'Explain why a plan has fallen through and offer another option.', 'Weil sends the finite verb to the end of its clause. Deshalb starts a main clause and is followed immediately by the finite verb.',
  `Die Gondel fährt heute nicht. | The gondola isn’t running today.
  Sie bleibt zu, weil der Wind zu stark ist. | It is staying closed because the wind is too strong.
  Deshalb bleiben wir im Tal. | That’s why we’re staying in the valley.
  Wie wäre es mit einer Wanderung? | How about a hike?
  Das klingt gut, solange es trocken bleibt. | That sounds good as long as it stays dry.`,
  'Explain a change of plan due to the weather and offer an alternative.', 'Wir können heute nicht auf den Berg, weil der Wind zu stark ist. Deshalb bleiben wir im Tal. Wie wäre es mit einem Spaziergang?');
  lesson('Eine Reklamation', 'Describe a fault and negotiate a practical solution.', 'Seit describes a situation that still continues. German uses the present tense where English often uses “has been”.',
  `Seit gestern funktioniert die Heizung nicht. | The heating hasn’t worked since yesterday.
  Haben Sie schon an der Rezeption Bescheid gesagt? | Have you already told reception?
  Ja, aber bisher ist niemand gekommen. | Yes, but nobody has come so far.
  Wäre ein anderes Zimmer möglich? | Would another room be possible?
  Ich schaue nach, was noch frei ist. | I’ll check what is still available.`,
  'Explain how long a problem has lasted, what you have tried and what would help.', 'Seit gestern ist unser Zimmer kalt. Ich habe schon an der Rezeption angerufen. Könnten wir ein anderes Zimmer bekommen?');
  lesson('Wie es dazu kam', 'Tell an anecdote in an order your listener can follow.', 'Use als for a single past occasion and wenn for repeated occasions. A fronted als clause is followed by the main verb.',
  `Als ich ankam, war der letzte Bus schon weg. | When I arrived, the last bus had already gone.
  Zum Glück war das Café noch offen. | Luckily the café was still open.
  Dort habe ich eine Studentin kennengelernt. | I met a student there.
  Sie hat mir den Weg gezeigt. | She showed me the way.
  Am Ende war ich nur zehn Minuten zu spät. | In the end I was only ten minutes late.`,
  'Tell a short travel story with a problem, a helpful detail and an ending.', 'Als ich zum Bahnhof kam, war mein Zug schon weg. Zum Glück fuhr kurz danach ein Bus. Am Ende kam ich noch rechtzeitig an.');
  lesson('Was würdest du wählen?', 'Compare destinations and reach a decision.', 'Use lieber for a preference and als for a comparison. The adjective takes -er in billiger or ruhiger.',
  `Ich würde lieber im Ort wohnen. | I’d rather stay in the village.
  Die Wohnung am Lift ist teurer. | The apartment by the lift is more expensive.
  Dafür sparen wir morgens Zeit. | On the other hand, we save time in the morning.
  Mir ist die Nähe zum Bahnhof wichtiger. | Being close to the station matters more to me.
  Dann nehmen wir die Wohnung im Ort. | Then let’s take the apartment in the village.`,
  'Compare two places to stay, give one advantage of each and choose one.', 'Die Wohnung am Lift ist näher an der Piste. Im Ort ist es aber billiger. Ich würde lieber im Ort wohnen, weil wir dann Geld sparen.');
  lesson('Mein Arbeitstag', 'Explain a routine and the purpose of a task.', 'Use um … zu plus an infinitive when the same person performs the action and has the goal.',
  `Morgens nehme ich eine Probe. | I take a sample in the morning.
  Danach messe ich die Temperatur. | After that I measure the temperature.
  Wozu schreibst du alles auf? | Why do you write everything down?
  Ich mache Notizen, um die Ergebnisse zu vergleichen. | I take notes to compare the results.
  Bei Fragen spreche ich mit meinem Team. | If I have questions, I talk to my team.`,
  'Describe a three-step routine and explain the purpose of one step.', 'Zuerst messe ich die Temperatur. Dann nehme ich eine Probe. Ich schreibe die Uhrzeit auf, um die Ergebnisse später zu vergleichen.');
  lesson('Ein Missverständnis', 'Check an interpretation and repair a misunderstanding.', 'Meinst du, dass …? invites clarification. After dass, put the conjugated verb at the end.',
  `Ich dachte, wir treffen uns vor dem Kino. | I thought we were meeting outside the cinema.
  Meinst du das Kino am Markt? | Do you mean the cinema by the market square?
  Genau, so habe ich dich verstanden. | Exactly, that’s how I understood you.
  Ich meinte eigentlich das Café daneben. | I actually meant the café next door.
  Gut, dass wir noch einmal nachgefragt haben. | It’s good that we checked again.`,
  'Explain what you thought someone meant, clarify the place and confirm it.', 'Ich dachte, du meinst das Kino am Markt. Meinst du das Café direkt daneben? Gut, dann treffen wir uns dort.');

  stage('B2', 'Develop an argument');
  lesson('Eine faire Entscheidung', 'Weigh conflicting interests and negotiate a compromise.', 'Zwar … aber acknowledges one side before introducing a qualification. Use wäre or könnten to sound tentative in a negotiation.',
  `Der Vorschlag ist zwar günstig, aber ziemlich unflexibel. | The proposal is admittedly inexpensive, but quite inflexible.
  Ich verstehe deinen Einwand. | I understand your objection.
  Für die anderen spielt der Preis eine größere Rolle. | Price matters more to the others.
  Könnten wir die Kosten anders aufteilen? | Could we divide up the costs differently?
  Damit könnte ich leben. | I could live with that.`,
  'Negotiate a group booking. Acknowledge an objection, explain another priority and suggest a concrete compromise.', 'Ein Hotel wäre zwar bequemer, aber für zwei von uns ist der Preis zu hoch. Wie wäre es mit einer Wohnung, bei der wir die Zimmer nach Größe bezahlen?');
  lesson('Eine Grafik erklären', 'Describe a trend while separating a result from an explanation.', 'Während can contrast two simultaneous trends. Daran liegen, dass introduces a possible explanation when paired with könnte.',
  `Zunächst steigt der Wert deutlich an. | At first the value rises substantially.
  Ab dem fünften Tag bleibt er fast konstant. | From the fifth day onwards it remains almost constant.
  Während die erste Kurve steigt, fällt die zweite leicht. | While the first curve rises, the second falls slightly.
  Das könnte an der Temperatur liegen. | That could be due to the temperature.
  Dafür bräuchten wir weitere Messungen. | We would need further measurements to establish that.`,
  'Describe an initial rise and a plateau. Give a possible cause and a way to check it.', 'Am Anfang steigt der Wert stark an, ab Tag fünf ändert er sich kaum. Das könnte an der Temperatur liegen. Um das zu prüfen, könnten wir die Messung bei einer anderen Temperatur wiederholen.');
  lesson('Auf den Punkt kommen', 'Summarise a discussion for a colleague who missed it.', 'Sich auf etwas einigen describes reaching agreement. Noch offen ist, ob … identifies an unresolved yes/no question.',
  `Im Wesentlichen ging es um die Lieferzeiten. | Essentially, the discussion was about delivery times.
  Wir haben uns auf einen Testlauf geeinigt. | We agreed on a trial run.
  Noch offen ist, wer die Kosten übernimmt. | Who will cover the costs is still unresolved.
  Den nächsten Schritt übernimmt unser Team. | Our team will handle the next step.
  Habe ich etwas Wichtiges ausgelassen? | Have I left out anything important?`,
  'Give a colleague a short update covering the subject, decision, unresolved question and next action.', 'Wir haben über die neue Ausrüstung gesprochen und uns auf einen Testlauf geeinigt. Noch offen ist, wer ihn bezahlt. Unser Team holt bis Freitag ein Angebot ein.');
  lesson('Grenzen setzen', 'Decline extra work without damaging a good working relationship.', 'Forms such as ich könnte and es wäre möglich allow you to offer a bounded alternative. Bis refers to a deadline.',
  `Ich sehe, dass es dringend ist. | I can see that it’s urgent.
  Bis Freitag schaffe ich allerdings nur den ersten Teil. | By Friday, however, I can only manage the first part.
  Was hat für dich Vorrang? | What takes priority for you?
  Den Rest könnte ich am Montag übernehmen. | I could take care of the rest on Monday.
  Dann halten wir das so fest. | Then let’s record that as agreed.`,
  'Respond to an urgent request. Set a limit and offer a realistic alternative with a deadline.', 'Ich verstehe, dass du den Bericht bald brauchst. Bis morgen schaffe ich nur die Auswertung. Den Text könnte ich dir am Montag schicken. Wäre das für dich machbar?');
  lesson('Aus zwei Perspektiven', 'Represent two perspectives before giving your own view.', 'Aus Sicht der … introduces a perspective. Entscheidend ist für mich, ob … connects your judgment to a criterion.',
  `Aus Sicht der Anwohner ist der Lärm das größte Problem. | From the residents’ perspective, noise is the biggest problem.
  Für die Betriebe steht die Erreichbarkeit im Vordergrund. | For businesses, accessibility is the main concern.
  Beide Seiten haben nachvollziehbare Gründe. | Both sides have understandable reasons.
  Entscheidend ist für mich, ob der Bus zuverlässig fährt. | For me the decisive question is whether the bus runs reliably.
  Eine Probephase wäre sinnvoll. | A trial period would make sense.`,
  'Discuss a car-free town centre. Present two views and explain what would determine your vote.', 'Viele Anwohner wünschen sich weniger Verkehr, während Geschäfte auf Lieferungen angewiesen sind. Ich wäre für eine Probephase mit festen Lieferzeiten, sofern der Bus auch abends fährt.');
  lesson('Wenn etwas anders gelaufen wäre', 'Discuss an unreal past outcome and draw a lesson.', 'Use hätte or wäre plus a past participle for an unreal past event. In a wenn clause, the auxiliary goes at the end.',
  `Wenn wir früher losgefahren wären, hätten wir den Zug erreicht. | If we had left earlier, we would have caught the train.
  Die Baustelle war schwer vorherzusehen. | The roadworks were hard to foresee.
  Im Rückblick hätten wir mehr Zeit einplanen sollen. | Looking back, we should have allowed more time.
  Beim nächsten Mal prüfe ich die Verbindung vorher. | Next time I’ll check the connection beforehand.
  So vermeiden wir denselben Fehler. | That way we’ll avoid the same mistake.`,
  'Explain what happened, how things might have turned out differently and what you will change.', 'Wir haben die Anmeldung verpasst. Wenn wir früher nach der Frist gefragt hätten, hätten wir noch teilnehmen können. Beim nächsten Mal setze ich gleich eine Erinnerung.');

  stage('C1', 'Precision and persuasion');
  lesson('Einen Befund einordnen', 'Defend an interpretation while making the limits of the evidence explicit.', 'Zulassen takes a conclusion as its subject or object. Use spricht dafür, dass for support and lässt offen, ob for remaining uncertainty.',
  `Die Beobachtung spricht für einen Zusammenhang. | The observation points to an association.
  Einen eindeutigen Rückschluss auf die Ursache lässt sie kaum zu. | It hardly permits an unequivocal conclusion about the cause.
  Denkbar wäre auch ein Einfluss der Probenahme. | An effect of the sampling procedure is also conceivable.
  Das schmälert den Befund nur bedingt. | That detracts from the finding only to a limited extent.
  Eine Kontrollreihe könnte zwischen beiden Erklärungen unterscheiden. | A control series could distinguish between the two explanations.`,
  'A colleague says a rise after a temperature change proves causation. Respond for one minute, including a rival explanation and a discriminating test.', 'Der zeitliche Verlauf spricht für einen Temperatureffekt. Er lässt aber offen, ob sich zugleich das Ausgangsmaterial verändert hat. Eine parallele Kontrollreihe mit derselben Charge würde die beiden Erklärungen besser voneinander trennen.');
  lesson('Diplomatisch widersprechen', 'Challenge a premise without rejecting a colleague’s overall aim.', 'Ihnen zustimmen takes the dative. Insofern, als lets you specify exactly how far your agreement extends.',
  `Ich stimme Ihnen insofern zu, als wir schneller entscheiden müssen. | I agree with you insofar as we need to decide more quickly.
  Bei einer Annahme würde ich allerdings einhaken. | There is one assumption I would, however, like to challenge.
  Woraus leiten Sie diese Erwartung ab? | What are you basing that expectation on?
  Mir scheint die Datengrundlage dafür recht schmal. | The evidence base for that seems rather limited to me.
  Wäre ein befristeter Versuch für Sie tragbar? | Would a time-limited trial be acceptable to you?`,
  'Challenge an optimistic cost estimate in a formal meeting. Keep the shared aim, query the premise and propose a test.', 'Ich teile Ihr Ziel, den Ablauf zu vereinfachen. Bei der erwarteten Ersparnis würde ich allerdings einhaken. Auf welche Vergleichsdaten stützen Sie sich? Ein befristeter Versuch könnte uns eine belastbarere Grundlage liefern.');
  lesson('Zwischen den Zeilen', 'Interpret an indirect response and check its intended meaning.', 'Modal particles carry attitude. In Das ist ja ambitioniert, ja presents the judgment as apparent, while tone and context determine whether it sounds admiring or sceptical.',
  `Das ist ja ein ambitionierter Zeitplan. | That’s quite an ambitious timetable.
  Höre ich da gewisse Zweifel heraus? | Do I detect some reservations there?
  Sagen wir so: Viel Spielraum bleibt uns nicht. | Let’s put it this way: we don’t have much leeway.
  Sehen Sie eher den Umfang oder die Frist als Problem? | Do you see the scope or the deadline as the greater problem?
  Mit einem kleineren Umfang ließe sich die Frist halten. | With a narrower scope, the deadline could be met.`,
  'Respond to an ambiguous comment without assuming hostility. Test two readings, then ask a focused question.', 'Meinen Sie ambitioniert im positiven Sinn, oder macht Ihnen die Frist Sorgen? Falls es um die Frist geht, könnten wir zunächst nur den wichtigsten Teil umsetzen.');
  lesson('Zwei Quellen vermitteln', 'Synthesize two accounts that use different criteria.', 'Gemessen an identifies the criterion for evaluation. Soweit limits how far a statement applies.',
  `Beide Berichte bewerten dieselbe Maßnahme. | Both reports assess the same measure.
  Gemessen an den Betriebskosten schneidet sie gut ab. | Judged by operating costs, it performs well.
  Der zweite Bericht berücksichtigt zusätzlich den Umbau. | The second report also takes the conversion into account.
  Der Widerspruch ist insofern nur scheinbar. | In that respect the contradiction is only apparent.
  Ungeklärt bleibt die langfristige Auslastung. | Long-term utilisation remains unresolved.`,
  'One report praises low running costs. Another criticises the initial investment. Reconcile them for a decision-maker and identify a missing piece of information.', 'Die Berichte setzen unterschiedliche Zeithorizonte an. Im Betrieb ist die Anlage günstig, doch zunächst fällt ein erheblicher Umbau an. Ob sich dieser Aufwand rechnet, hängt wesentlich von der langfristigen Auslastung ab.');
  lesson('Register wechseln', 'Communicate the same disruption to a friend and to a formal audience.', 'In formal speech, specify the impact and timing. Informal speech often uses contractions and shorter clauses. Both can be precise.',
  `Bei uns klappt es heute leider nicht. | We unfortunately can’t make it today.
  Uns ist kurzfristig etwas dazwischengekommen. | Something has come up at short notice.
  Der vereinbarte Termin muss leider verschoben werden. | Unfortunately, the agreed appointment has to be postponed.
  Als Ersatztermin schlage ich Donnerstagvormittag vor. | I propose Thursday morning as an alternative.
  Geben Sie mir bitte kurz Bescheid, ob der Termin für Sie passt. | Please let me know briefly whether the appointment suits you.`,
  'Leave two messages about a cancellation, one for a close friend and one for a conference organiser. Keep the facts identical.', 'Für eine Freundin: Mir ist heute etwas dazwischengekommen. Geht Donnerstagvormittag bei dir? Für den Veranstalter: Leider muss ich den heutigen Termin verschieben. Wäre Donnerstagvormittag für Sie möglich?');
  lesson('Eine Diskussion moderieren', 'Bring a digressive debate back to a decision while including quieter voices.', 'Darf ich …? can introduce a polite interruption. Festhalten can mean recording a conclusion and an etwas festhalten means adhering to it.',
  `Darf ich die beiden Fragen kurz auseinanderhalten? | May I briefly separate the two questions?
  Über das Ziel scheint Einigkeit zu bestehen. | There seems to be agreement on the goal.
  Strittig ist bislang nur die Umsetzung. | So far, only the implementation is disputed.
  Wie stellt sich das aus Ihrer Sicht dar? | How does that look from your perspective?
  Können wir diesen Punkt vorläufig so festhalten? | Can we provisionally record this point as agreed?`,
  'Moderate an imaginary disagreement about remote work. Summarise consensus, invite an unheard perspective and close with a provisional action.', 'Beim Ziel, erreichbar zu bleiben, sind wir uns offenbar einig. Offen ist die Verteilung der Präsenztage. Frau Berger, wie sieht das für Ihr Team aus? Wenn alle einverstanden sind, testen wir den Vorschlag vier Wochen.');

  stage('C2', 'Nuance and flexibility');
  lesson('Unterton und Ironie', 'Distinguish plausible ironic and literal readings in context.', 'Stress, timing and shared knowledge can reverse the apparent force of a compliment. Explain your reading as an inference and leave room for correction.',
  `Das hat uns gerade noch gefehlt. | That’s just what we needed.
  Wörtlich genommen klingt das fast erfreut. | Taken literally, that sounds almost pleased.
  Angesichts der dritten Panne liegt die ironische Lesart nahe. | Given the third breakdown, an ironic reading is likely.
  Der Tonfall lässt allerdings auch Erleichterung zu. | The tone does, however, allow a reading of relief.
  Habe ich den Unterton richtig verstanden? | Have I understood the undertone correctly?`,
  'Say “Das hat uns gerade noch gefehlt” in two contrasting situations. Explain which contextual detail changes your interpretation.', 'Nach der dritten Panne höre ich darin Ärger. Sagt jemand denselben Satz dagegen beim Fund des letzten Puzzleteils, lässt er sich ganz wörtlich verstehen. Entscheidend ist, was den Beteiligten vorher gefehlt hat.');
  lesson('Die Prämisse hinterfragen', 'Identify the hidden premise of a persuasive question and reformulate it fairly.', 'Die Frage setzt voraus, dass exposes a presupposition. Ob überhaupt … suspends an assumption without asserting its opposite.',
  `Die Frage nimmt das Ergebnis bereits vorweg. | The question already anticipates the result.
  Sie setzt voraus, dass beide Ziele unvereinbar sind. | It presupposes that the two aims are incompatible.
  Ob dieser Gegensatz überhaupt besteht, wäre erst zu klären. | Whether this opposition even exists remains to be established.
  Wie ließe sich die Frage ergebnisoffener stellen? | How could the question be phrased more openly?
  Unter welchen Bedingungen wären beide Ziele erreichbar? | Under what conditions could both aims be achieved?`,
  'An interviewer asks how much quality you will sacrifice for speed. Answer without adopting the premise, then name conditions under which a trade-off might arise.', 'Ihre Frage setzt einen Qualitätsverlust bereits voraus. Mich interessiert zunächst, welche Arbeitsschritte sich ohne Einbußen beschleunigen lassen. Erst wenn etwa die Prüfdauer gekürzt wird, stellt sich der von Ihnen angesprochene Zielkonflikt.');
  lesson('Anschaulich und präzise', 'Explain a technical idea to a general audience and mark the limits of an analogy.', 'Der Vergleich hinkt dort, wo … identifies the point at which an analogy stops mapping onto the original process.',
  `Stellen Sie sich zunächst ein Sieb vor. | Start by picturing a sieve.
  Der Vergleich trägt allerdings nur ein Stück weit. | The comparison only holds up to a point.
  Bei einer Membran spielt auch das Material eine Rolle. | With a membrane, the material also plays a part.
  Worauf es ankommt, ist die gezielte Trennung. | What matters is selective separation.
  Die vereinfachte Darstellung unterschlägt einen Zwischenschritt. | The simplified account leaves out an intermediate step.`,
  'Explain filtration to a curious teenager, then revisit the explanation for a specialist. State exactly where your analogy breaks down.', 'Für den Einstieg hilft das Bild eines Küchensiebs: Ein Teil kommt hindurch, ein anderer bleibt zurück. Bei einer Membran entscheidet jedoch je nach Verfahren mehr als die Größe. Für ein Fachpublikum würde ich deshalb zuerst den konkreten Trennmechanismus benennen.');
  lesson('Zugespitzt formulieren', 'Preserve rhetorical force when paraphrasing a compressed argument.', 'An antithesis gains force through balanced clauses. In a neutral paraphrase, make the source of the judgment explicit.',
  `Was kurzfristig entlastet, kann langfristig belasten. | What offers relief in the short term can cause strain in the long term.
  Die Pointe lebt vom Wechsel der Zeitebene. | The force of the line comes from the shift in time frame.
  Nüchterner ließe sich der Gedanke so fassen. | The thought could be expressed more soberly as follows.
  Nicht jede Zuspitzung hält einer Einzelprüfung stand. | Not every emphatic formulation stands up to individual scrutiny.
  Der Einwand trifft den Ton stärker als den Kern. | The objection concerns the tone more than the substance.`,
  'Turn a neutral observation about deferred maintenance into a memorable statement. Then unpack the claim and give one exception.', 'Wer die Wartung verschiebt, verschiebt oft nur die Rechnung. Gemeint ist, dass kleine Schäden teurer werden können. Die Zuspitzung greift allerdings zu kurz, wenn ohnehin in wenigen Tagen ein vollständiger Austausch ansteht.');
  lesson('Zwischen zwei Positionen', 'Mediate a dispute while preserving a real difference in values.', 'Beiden ist daran gelegen, dass … identifies common ground. Selbst wenn … introduces a concession that can leave the central disagreement intact.',
  `Beiden Seiten ist an Planungssicherheit gelegen. | Both sides are concerned with planning certainty.
  Sie verbinden damit allerdings unterschiedliche Erwartungen. | They associate it with different expectations, however.
  Für die einen zählt Verlässlichkeit, für die anderen Beweglichkeit. | For one side reliability matters, for the other flexibility.
  Selbst bei gleicher Datenlage bliebe die Gewichtung strittig. | Even with the same evidence, the weighting would remain contentious.
  Ein Korridor mit festen Grenzen könnte beiden Anliegen Rechnung tragen. | A range with firm limits could accommodate both concerns.`,
  'Mediate between a group wanting fixed shifts and another wanting flexible hours. Name the shared value, genuine disagreement and one workable test.', 'Beide Gruppen möchten ihren Alltag planen können. Die einen brauchen dafür feste Zeiten, die anderen die Möglichkeit zu tauschen. Ein vierwöchiger Versuch mit festen Kernzeiten und freiwilligen Tauschfenstern würde zeigen, wie weit sich die Anliegen verbinden lassen.');
  lesson('Im Kreuzverhör', 'Defend a qualified claim under pressure and revise it when challenged.', 'Sich etwas zu eigen machen means adopting it as your own. Eine Aussage einschränken means narrowing its scope, which differs from withdrawing it entirely.',
  `In dieser Allgemeinheit würde ich mir die Aussage nicht zu eigen machen. | I would not endorse the statement in such general terms.
  Mein Argument bezieht sich auf einen engeren Fall. | My argument relates to a narrower case.
  Das Gegenbeispiel zwingt mich zu einer Präzisierung. | The counterexample requires me to be more precise.
  Unter dieser Voraussetzung halte ich die These aufrecht. | Subject to that condition, I stand by the claim.
  An diesem Punkt würde ich mein Urteil ausdrücklich revidieren. | On that point I would explicitly revise my judgment.`,
  'Give a two-minute defence of a proposal, invent a difficult counterexample and answer it. Specify what evidence would make you change your mind.', 'Ich befürworte den Versuch dort, wo bereits verlässliche Vergleichsdaten vorliegen. Der Einwand fehlender Messwerte trifft meine ursprüngliche Formulierung. Ich würde die Empfehlung deshalb auf gut dokumentierte Standorte beschränken und sie zurücknehmen, falls auch dort der erwartete Vorteil ausbleibt.');
}
