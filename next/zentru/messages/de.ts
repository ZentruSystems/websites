export default {
	"reallyGood": "Richtig gut",
	"Products": {
		"rec": {
			"sectionSummary": `Vergiss keine weitere Melodie.
				<br></br>
				Wie dein vertrauter voice-recorder, nur supercharged.<br></br>
				Nimm deine Melodie auf, füge Bass, Drums und vielleicht ein Pad hinzu.<br></br>
				Da – so schnell baust du dir einen Songstarter, jetzt die DAW öffnen, Spuren hineinziehen und du bist bereit loszulegen.`,
			"headsection": {
				"whatItIs": "Musik für dich.",
				"reason": "Verliere <accent>keine Melodie</accent> mehr während du unterwegs bist oder einen Spaziergang im Park machst.",
			},
			"earlyAccess": {
				"getEarlyAccess": "Hol dir deinen Vorabzugang",
				"signupEarlyAccess-action": "Für Vorabzugang anmelden",
			},
			"section2": {
				"title": "Warum .rec?",
				"content": `<maxWidth>Damit du nie wieder eine Melodie oder einen Song im Kopf hast, es aufnimmst,
					nur um später festzustellen, dass du keine Ahnung mehr hast, wie du dir die Harmonien, den Bass, die Drums...vorgestellt hast.</maxWidth>
					<maxWidth>Glaub uns, soetwas passiert allen – die ganze Zeit, wir kennen diesen Schmerz, das ist der Grund, warum wir .rec machen.</maxWidth>
					<maxWidth>Für wen .rec ist? – Na für jeden! Jeder der supercharged voice-memos praktisch findet!</maxWidth>`
			},
			"section3": {
				"title": "Features",
				"content": `<maxWidth>
					.rec ist genauso schnell und einfach zu bedienen wie deine geliebten Voice-Memos. Drücke "Record" und los geht's.<br></br>
					.rec ist für Anfänger, Amateure und Profis gebaut – mit Features für jeden.
					</maxWidth>
					<ul>
					<li><maxWidth>Du wirst Features nur dann bemerken, wenn du bereit für sie bist.</maxWidth></li>
					<li><maxWidth>Exportiere MIDI und Audio-Spuren einzeln um sie in deiner DAW weiter zu verarbeiten.</maxWidth></li>
					<li><maxWidth>Nutze EQ und Reverb schnell und unkompliziert – ohne 100 Einstellungen, die du sowieso nicht verwendest, damit du in deinem kreativen Flow bleibst.</maxWidth></li>
					</ul>`
			},
		},
		"speedswitch": {
			"meta": {
				// Der Zusatz muss den Klick verdienen: der Name allein sagt nicht, was das Ding tut
				"title": "SpeedSwitch — Zielgenauigkeit ohne Zoomen",
			},
			// Die Kachel in der Produktübersicht
			"overview": {
				"icon": "Das App-Icon von SpeedSwitch.",
				// Für SpeedSwitch.PointerPath.svg – gezeichnet und einsatzbereit, aktuell steht dort aber das Icon
				"image": `Zweimal dieselbe Handbewegung: ohne Taste schießt der Zeiger über das Ziel hinaus und sucht
					es, mit gehaltener Taste legt er ein Viertel der Strecke zurück und landet darauf.`,
			},
			"hero": {
				"headline": "Hör auf, nur für's Verschieben reinzuzoomen.",
				"sub": `Halte eine Taste und dein Zeiger schaltet einen Gang herunter: dieselbe Handbewegung legt nur noch
					ein Viertel der Strecke zurück. Triff genau den Punkt, genau den Griff,
					genau das Keyframe – ohne die Zoomstufe zu verlassen, in der du gerade arbeitest, und ohne nach einer
					Maus zu greifen, die du gar nicht dabeihast.`,
				"micro": "{days} Nutzungstage, volle Version. Kein Konto, keine Karte.",
				"demo": "Links: reinzoomen, schieben, rauszoomen, prüfen. Rechts: Taste halten, schieben, fertig.",
			},
			"cta": {
				"download": "Testversion herunterladen",
				"downloadFor": "Testversion herunterladen – für {platform}",
				"buy": "Kaufen – {price, number, ::currency/EUR}, einmalig",
				"alsoFor": "Auch für {platform}",
			},
			// Platzhalter-Beschriftungen für Slots, die noch kein Material haben
			"media": {
				"clip": "Demo-Clip – folgt",
				"still": "Bild – folgt",
				"screenshot": "Screenshot – folgt",
			},
			"useCases": {
				"title": "Woran arbeitest du?",
				"intro": "Das Problem ist überall dasselbe: zu viele Ziele, zu wenige Pixel. Nur was unter dem Zeiger liegt, ändert sich.",
				"tabsLabel": "Anwendungsfälle",
				"video-music": {
					"label": "Video & Musik",
					"headline": "Der richtige Griff, beim ersten Versuch.",
					"body": `<p>Trim, Roll, Slip und der Fade-Griff liegen alle innerhalb weniger Pixel derselben Kante.
						Verlangsame den Zeiger und nimm den, den du gemeint hast, ohne in den Schnitt hinein- und wieder
						herauszuzoomen.</p>
						<p>Audio stapelt sich genauso: Regionenkanten, Fade-Kurven, Automationspunkte und Warp-Marker landen alle
						auf demselben Punkt der Timeline. Erwisch den, den du suchst, mit dem ganzen Arrangement im Blick.</p>`,
					"solves": `<ul>
						<li>Trim-, Roll- und Slip-Zonen an ein und derselben Clipkante</li>
						<li>Automationspunkte und Keyframes über dem Clip darunter</li>
						<li>Regionenkanten direkt neben der Kante der Nachbarregion</li>
						</ul>`,
					"demo": "Ein enger Schnitt im NLE: der Trim-Griff statt der Verschiebe-Zone.",
					"still": "Eine Timeline-Kante mit aktiviertem Trim-Griff.",
				},
				"graphics": {
					"label": "Grafik",
					"headline": "Präzision mit dem großen Ganzen im Blick.",
					"body": `<p>Gestaltung beurteilst du als Ganzes. Ob etwas richtig sitzt, hängt vom Abstand auf der
						anderen Seite ab und von der Ausrichtung drei Elemente weiter – dieses Urteil braucht die ganze
						Fläche auf dem Bildschirm. Es genau zu platzieren braucht das Gegenteil.</p>
						<p>Also zoomst du rein, schiebst, zoomst raus zum Prüfen, zoomst wieder rein zum Korrigieren. Die
						meisten machen das so lange, dass es ihnen gar nicht mehr als Aufwand auffällt. Halte stattdessen
						deine Taste, und dieselbe Handbewegung legt nur ein Viertel der Strecke zurück: Du triffst den
						Pixel in der Zoomstufe, in der du ohnehin warst, und musst hinterher nichts mehr kontrollieren.</p>`,
					"solves": `<ul>
						<li>Ein Element verschieben, ohne den Rest aus den Augen zu verlieren</li>
						<li>Nach Augenmaß an etwas ausrichten, das am anderen Ende der Fläche liegt</li>
						<li>Ein Objekt aus einem Stapel überlappender Objekte auswählen</li>
						</ul>`,
					"demo": "Ein Element genau platzieren, während die ganze Fläche sichtbar bleibt.",
					"still": "Eine Fläche in Arbeits-Zoomstufe, während ein Element platziert wird.",
				},
				"3d": {
					"label": "3D",
					"headline": "Der Fangpunkt, den du gemeint hast.",
					"body": `<p>Endpunkt, Mittelpunkt, Zentrum und Schnittpunkt drängen sich auf wenigen Pixeln. Verlangsame den
						Zeiger und der richtige rastet ein – ohne Orbit und Zoom nur zur Unterscheidung.</p>
						<p>Nicht das Einrasten ist das Problem. Das Einrasten ist das, was das Ergebnis exakt macht. Das Problem
						ist, ihm zu sagen, welchen der vier Kandidaten du gemeint hast.</p>`,
					"solves": `<ul>
						<li>Fangpunkte, die um dieselbe Zeigerposition konkurrieren</li>
						<li>Gizmo-Achsen, die sich im Ursprung treffen</li>
						<li>Eine Kante auswählen statt der Fläche dahinter</li>
						</ul>`,
					"demo": "Eine 3D-Szene: den gemeinten Fangpunkt aus dicht gedrängten Kandidaten aktivieren.",
					"still": "Vier Fangpunkt-Kandidaten auf wenigen Pixeln.",
				},
			},
			// Der Laptop- und Trackpad-Fall – eigener Abschnitt, weil wir damit führen
			"trackpad": {
				"title": "Keine Maus. Kein Schreibtisch. Trotzdem exakt.",
				"body": `<p>Ein Trackpad hat etwa zehn Zentimeter Weg, um einen ganzen Bildschirm abzudecken – der Zeiger
					muss also schnell laufen. Die Feinsteuerung ist nicht schlecht, weil du etwas falsch eingestellt hast,
					sondern weil die Geometrie es so vorgibt.</p>
					<p>Am Schreibtisch würdest du zur Maus greifen oder die Empfindlichkeit senken und weiter ausholen. Auf
					dem Klapptisch im Flugzeug, im Zug oder im Hotelbett geht beides nicht. Eine Taste halten schon: derselbe
					Wisch legt nur ein Viertel der Strecke zurück, und die Kante rutscht dir nicht mehr davon.</p>
					<p>Für Trackballs, Mauspads und jeden zu kleinen Schreibtisch gilt dasselbe.</p>`,
				"demo": "Ein Objekt exakt platzieren, auf dem Trackpad, bei voller Geschwindigkeit und verlangsamt.",
			},
			"problem": {
				"title": "Präzision und Überblick sollten kein Entweder-oder sein.",
				"body": `<p>Eine Timeline-Kante ist voller Ziele, die wenige Pixel auseinanderliegen – hier verschieben, zwei
					Pixel weiter links trimmen, an der Grenze rollen, in der Ecke faden, knapp darüber ein Keyframe. Jedes davon
					aktiviert ein anderes Werkzeug.</p>
					<p>Nicht das Einrasten ist das Problem. Einrasten ist genau das, was du willst – es lässt das Ergebnis exakt
					auf dem Frame landen. Das Problem ist, die richtigen paar Pixel zu treffen, damit das richtige Werkzeug
					aktiv wird und der richtige Fangpunkt gewinnt.</p>
					<p>Also zoomst du rein. Jetzt kannst du präzise sein – aber der Rest des Bildes ist weg, du kannst also nicht
					beurteilen, ob die Änderung im Zusammenhang stimmt. Du zoomst raus, um zu prüfen. Es passt nicht. Wieder
					rein.</p>
					<p>Die Zeit, die das kostet, ist real – und noch nicht das Schlimmste. Das Schlimmste ist, dass Präzision und
					Überblick sich gegenseitig ausschließen und du den Tag damit verbringst, zwischen beiden hin und her zu
					springen.</p>`,
				"demo": "Derselbe Schnitt zweimal: rein- und rausgezoomt gegen einmal durchgezogen.",
			},
			"howItWorks": {
				"title": "Ein Getriebe für deinen Zeiger.",
				"body": `<p>Halte deine Taste und der Zeiger schaltet einen Gang herunter: dieselbe Handbewegung legt nur noch
					ein Viertel der Strecke zurück. Wie am Berg mit dem Rad tauschst du Strecke gegen Kontrolle –
					einstellbar von kaum gedämpft bis Kriechtempo. Die Pixel bewegen sich nicht. Deine Hand deckt nur weniger
					davon ab, jede Hover-Zone liegt also effektiv viermal weiter auseinander, und deine Zoomstufe ändert sich
					nie.</p>
					<p>Lass los und du bist zurück auf voller Geschwindigkeit.</p>
					<p>Es sitzt in der Menüleiste oder im Tray und wirkt überall gleichzeitig – es ist kein Plug-in für eine
					einzelne Anwendung. Und es skaliert die Zeigerbewegung selbst, es ist ihm also egal, ob eine Maus, ein
					Trackpad, ein Trackball oder ein Stift sie erzeugt hat.</p>`,
				"keyLine": "Jede Taste oder Kombination, die du magst – du legst sie beim Einrichten fest.",
				"modes": {
					// Bleiben englisch: so heißen sie auch in den Einstellungen der App
					"hold": { "name": "Hold", "text": "Langsam, solange die Taste gedrückt ist. Das nehmen die meisten." },
					"toggle": { "name": "Toggle", "text": "Einmal drücken für langsam, nochmal drücken für zurück." },
					"inverted": { "name": "Inverted", "text": "Immer langsam, halten für schnell. Die Wahl bei Tremor oder Ermüdung." },
				},
			},
			// Die Behelfslösungen, die man heute benutzt – und warum jede zu kurz greift
			"workarounds": {
				"title": "Was du stattdessen gerade tust",
				"items": {
					"zoomCycle": {
						"title": "Rein-, umschalten, rauszoomen",
						"text": `Es funktioniert, aber es macht Präzision und Überblick zu einem Entweder-oder – dutzende Male
							pro Stunde. Schalte stattdessen einen Gang herunter – ein Viertel der Strecke bei derselben
							Bewegung – und die Ansicht bleibt, wo sie ist.`,
					},
					"arrowNudge": {
						"title": "Mit den Pfeiltasten schieben",
						"text": `Feste Schritte, in jeder Anwendung ein anderes Kürzel, und deine Hand muss den Zeiger verlassen,
							um sie zu erreichen. SpeedSwitch ist stufenlos, überall gleich, und deine Hand bleibt, wo sie war.`,
					},
					"lowerSensitivity": {
						"title": "Die Empfindlichkeit herunterdrehen",
						"text": `Dann ist den ganzen Tag alles langsam – auch die neunzig Prozent der Zeit, in denen du nur quer
							über den Bildschirm willst. SpeedSwitch ist langsam, solange du hältst, und sonst normal.`,
					},
					"buyHardware": {
						"title": "„Kauf dir halt eine Maus“",
						"text": `Auf einem Klapptisch ein nutzloser Rat – und für Trackpad, Trackball oder Stift überhaupt keine
							Hilfe. SpeedSwitch funktioniert mit dem, was ohnehin unter deiner Hand liegt.`,
					},
				},
			},
			// Einmal klar gesagt, damit es niemand erst herausfinden muss
			"limits": {
				"title": "Was es nicht tut",
				"items": {
					"games": {
						"title": "Es hilft deinem Aim nicht",
						"text": `SpeedSwitch verändert den System-Zeiger und hat deshalb keinen Effekt in Spielen, die die Maus
							über Raw Input auslesen – also in den meisten kompetitiven. Es ist für Werkzeuge gebaut, nicht für
							Spiele.`,
					},
					"tremor": {
						"title": "Es ist keine Tremor-Software",
						"text": `Bewegung herunterzuskalieren skaliert einen Tremor mit herunter, und der Inverted-Modus passt
							dafür gut. Aber es skaliert alles gleichmäßig – es trennt nicht Absicht von Zittern, wie es
							spezialisierte Tremor-Software tut.`,
					},
					"permission": {
						"title": "macOS fragt nach den Bedienungshilfen",
						"text": `Zeigerbewegung systemweit zu beobachten erfordert das – dieselbe Berechtigung, nach der jeder
							Fenstermanager und jedes Shortcut-Tool fragt. Du erteilst sie einmal. Deshalb kann das hier auch
							keine App aus dem Mac App Store sein.`,
					},
				},
			},
			"pen": {
				"title": "Besonders gut mit einem Stift.",
				"body": `<p>Ein Stift ist direkt, nicht präzise. Er setzt den Zeiger genau dorthin, wo du hinzeigst – aber „wo du
					hinzeigst“ ist begrenzt durch deine Hand und dadurch, wie viel Bildschirm jeder Millimeter Tablett abdeckt.
					Bei 100 % Zoom reicht das nicht, um das richtige Pixel zu treffen.</p>
					<p>SpeedSwitch tauscht das eine, das du in diesem Moment nicht brauchst – Direktheit – gegen das, was du
					brauchst. Und anders als mit der Maus kannst du dich hier nicht mit einem Empfindlichkeitsknopf freikaufen.</p>`,
				"demo": "Stift auf dem Tablett: dasselbe kleine Ziel, bei voller Geschwindigkeit und verlangsamt.",
			},
			// Wird auf /welcome gezeigt, kurz bevor macOS die Berechtigung abfragt
			"permission": {
				"title": "Warum es die Bedienungshilfen braucht",
				"body": `<p>SpeedSwitch beobachtet Zeigerbewegungen auf Systemebene und skaliert sie, solange deine Taste
					gehalten wird. Unter macOS erfordert das die Berechtigung „Bedienungshilfen“ – dieselbe, die jeder
					Fenstermanager und jedes Shortcut-Tool braucht. Du erteilst sie einmal in den Systemeinstellungen.</p>
					<p>SpeedSwitch liest nicht mit, was du tippst, nimmt deinen Bildschirm nicht auf und sendet deine Eingaben
					nirgendwohin.</p>`,
				"screenshot": "Systemeinstellungen → Datenschutz & Sicherheit → Bedienungshilfen, mit aktiviertem SpeedSwitch.",
			},
			"privacy": {
				"title": "Uns ist Privatsphäre wichtig – deshalb schützen wir deine",
				"intro": `So bauen wir jedes Produkt bei Zentru Systems, und SpeedSwitch ist keine Ausnahme. Es beobachtet
					Zeigerbewegungen, um seine Arbeit zu tun, und damit endet es: Es liest nicht mit, was du tippst, nimmt
					deinen Bildschirm nicht auf und sendet deine Eingaben nirgendwohin.`,
				"analytics": `Was wir erheben, sind anonyme Produktdaten – App-Starts, ob die Taste tatsächlich benutzt
					wurde, welche Einstellungen geändert werden. Kein Konto, keine personenbezogenen Daten, kein
					Geräte-Fingerabdruck, kein seitenübergreifendes Tracking. Es sagt uns, ob die App für Leute
					funktioniert, und sonst nichts.`,
				"controlBeforeLink": "Du kannst es in den Einstellungen komplett abschalten. Alle Details stehen in unserer ",
				"controlLinkLabel": "Datenschutzerklärung",
				"controlAfterLink": ".",
			},
			"pricing": {
				"title": "{price, number, ::currency/EUR}. Einmal.",
				"items": {
					"trial": "{days} Nutzungstage – es zählen nur die Tage, an denen du es benutzt, volle Version, keine Karte, kein Konto",
					"platforms": "{macOs}+ und {windows}+ in einer Lizenz",
					"machines": "Bis zu {machines} Geräte",
					"updates": "Kostenlose Updates",
					"refund": "{days} Tage Rückgabe, eine E-Mail genügt",
				},
				"anchor": "Einführungspreis. Regulär kostet es {regular, number, ::currency/EUR precision-integer}.",
				"note": `Wenn du das wegen eines Tremors oder aus motorischen Gründen brauchst und {price, number, ::currency/EUR} eine Hürde sind,
					schreib uns – wir schicken dir eine Lizenz.`,
			},
			"faq": {
				"title": "Fragen",
				"items": {
					"trackpad": {
						"question": "Funktioniert es auf einem Laptop-Trackpad?",
						"answer": `Ja, und genau dafür ist es gebaut. Ein Trackpad muss mit wenigen Zentimetern Weg einen ganzen
							Bildschirm abdecken, die Feinsteuerung ist also prinzipbedingt schlecht – und anders als bei einer
							Maus gibt es keinen Empfindlichkeitsknopf und keinen größeren Schreibtisch als Ausweg. Scrollen,
							Pinch-Zoom und Wischgesten bleiben unangetastet.`,
					},
					"fineAdjust": {
						"question": "Hat mein Editor nicht längst eine Feinjustierung?",
						"answer": `Modifier-Tasten verfeinern einen Wert, nachdem du etwas gegriffen hast. Sie helfen dir nicht
							dabei, überhaupt das Richtige zu greifen. SpeedSwitch wirkt vor dem Klick, in jeder App – auch in
							Plugin-Oberflächen, die nie einen Feinmodus bekommen haben.`,
					},
					"dpiButton": {
						"question": "Macht das nicht der DPI-Knopf an einer Gaming-Maus?",
						"answer": `Dieselbe Idee, aber er hängt an einem Gerät, er ist ein Modus, aus dem du wieder
							zurückschalten musst, und für Trackpad oder Stift-Tablett tut er nichts – also genau dort, wo das
							Problem am größten ist. Gegen Zeigerbeschleunigung tut er ebenfalls nichts: Dein System streckt eine
							schnelle Bewegung weiterhin und staucht eine langsame, dieselbe Handbewegung legt also nicht
							zuverlässig dieselbe Strecke zurück – egal, welche DPI-Stufe du gewählt hast. Das hier wirkt nur im
							Moment, arbeitet softwareseitig und funktioniert mit dem, was du ohnehin benutzt.`,
					},
					"tablet": {
						"question": "Funktioniert es mit einem Grafiktablett?",
						"answer": "Ja. Ein Stift ist direkt, aber nicht präzise – SpeedSwitch ist die fehlende Hälfte.",
					},
					"usageDays": {
						"question": "Wie läuft der Testzeitraum ab?",
						"answer": `In Nutzungstagen, nicht in Kalendertagen. Ein Tag zählt erst, wenn du es tatsächlich benutzt –
							lass es eine Woche liegen und der Test bewegt sich nicht. Du bekommst Tage echter Arbeit, keinen
							Countdown, der abläuft, während du mit etwas anderem beschäftigt bist.`,
					},
					"apps": {
						"question": "In welchen Apps funktioniert es?",
						"answer": `In allen. Es arbeitet unterhalb der Anwendungsebene und muss deshalb nichts über die Software
							wissen, die du benutzt.`,
					},
					"appStore": {
						"question": "Gibt es das im Mac App Store?",
						"answer": `Nein. Die Bedienungshilfen-Berechtigung, die SpeedSwitch braucht, steht Apps aus dem App
							Store nicht zur Verfügung. Deshalb verkaufen wir direkt.`,
					},
					"linux": {
						"question": "Linux?",
						"answer": `Noch nicht – ob es dazu kommt, hängt davon ab, wie viele Leute es wollen. Trag dich ein und
							wir sagen dir Bescheid, falls es so weit ist.`,
					},
				},
			},
			// Anmeldung für eine Linux-Version, in der FAQ-Antwort, die sagt, dass es keine gibt
			"linuxInterest": {
				"pitch": "Ich hätte Interesse an einer Linux-Version für {price, number, ::currency/EUR}",
				"action": "Trag mich ein",
				"success": "Notiert. Wir melden uns, falls es eine Linux-Version gibt.",
				"alreadySignedUp": "Du warst schon auf der Liste – trotzdem nochmal notiert.",
				"error": "Das hat nicht geklappt. Versuch es gleich nochmal.",
			},
			"finalCta": {
				"title": "Behalte deine Zoomstufe. Triff trotzdem.",
				"micro": "{days} Nutzungstage, volle Version. {macOs}+ und {windows}+.",
			},
			// Wird von der App beim ersten Start geöffnet, bevor macOS nach der Berechtigung fragt
			"welcome": {
				"metaTitle": "Willkommen bei SpeedSwitch",
				"metaDescription": "Der Einstieg in SpeedSwitch – und warum es die Bedienungshilfen braucht.",
				"title": "SpeedSwitch ist installiert.",
				"intro": {
					"macos": "Eine Berechtigung, dann bist du startklar. Hier ist, was macOS dich gleich fragt – und warum.",
					"windows": "Du bist startklar. So bekommst du in der nächsten Minute ein Gefühl dafür.",
				},
				"steps": {
					"permission": {
						"title": "macOS fragt nach den Bedienungshilfen",
						"text": `SpeedSwitch skaliert Zeigerbewegungen, solange deine Taste gehalten wird – dafür muss es diese
							Bewegung auf Systemebene beobachten. macOS schützt das über die Bedienungshilfen, dieselbe
							Berechtigung, nach der jeder Fenstermanager und jedes Shortcut-Tool fragt.`,
					},
					"grant": {
						"title": "Einmal erteilen, in den Systemeinstellungen",
						"text": `Systemeinstellungen → Datenschutz & Sicherheit → Bedienungshilfen, dann SpeedSwitch
							einschalten. Mehr ist nicht einzurichten.`,
					},
					"tryIt": {
						"title": "Probier es an etwas Kleinem",
						"text": `Öffne, womit du arbeitest, such dir einen Griff oder eine Kante, für die du sonst reinzoomst,
							und halte deine Taste, während du dich näherst. Das ist das ganze Produkt.`,
					},
					"customise": {
						"title": "Mach es zu deinem",
						"text": `Taste, Stärke der Verlangsamung und Modus änderst du in den Einstellungen. Die Voreinstellungen
							sind ein Startpunkt, keine Empfehlung.`,
					},
				},
				"reassurance": `SpeedSwitch liest nicht mit, was du tippst, nimmt deinen Bildschirm nicht auf und sendet deine
					Eingaben nirgendwohin.`,
				"trialNote": "Dein Test läuft – {days} Nutzungstage, volle Version, kein Konto, keine Karte.",
				"manualClaim": "Die App ist nicht in den Vordergrund gekommen? SpeedSwitch öffnen",
			},
		},
		// Nicht gelistet: /products/tape-player, nur über den Link erreichbar
		"tapePlayer": {
			"meta": {
				"title": "Tape Player – ein 80er-Kassettendeck für deinen Mac",
				"description": `Was auf deinem Mac läuft, als Kassettendeck: drehende Spulen, VU-Meter, die das echte Audio messen,
					und auf Wunsch Bandemulation. Mit Tape Player FX für die Musikproduktion.`,
			},
			"hero": {
				"headline": "Ein 80er-Kassettendeck für deinen Mac-Schreibtisch.",
				"sub": `Es liest, was gerade läuft – Apple Music, Spotify, ein Browser-Tab, alles, was sich bei macOS meldet –
					und spielt es als Kassette, mit drehenden Spulen, VU-Metern und leuchtendem Display.`,
				"image": "Tape Player: ein Kassettendeck-Fenster, das Autumn Leaves spielt, mit Spulen, VU-Metern und Spektrumanalyse",
			},
			"download": "Für {platform} herunterladen",
			"requirements": "Ab macOS 10.15. Gemessene Anzeigen und Bandemulation brauchen macOS 14.2.",
			"features": {
				"anyPlayer": {
					"title": "Jeder Player",
					"text": "Alles, was laut macOS gerade läuft. Play, Pause, Vor und Zurück gehen direkt an den Player.",
				},
				"measured": {
					"title": "Anzeigen, die messen",
					"text": `Schalte die Live-Analyse ein, und VU-Meter und Spektrum messen das echte Audio – mit Nadeln, die
						anziehen und nachschwingen wie echte.`,
				},
				"emulation": {
					"title": "Bandemulation",
					"text": `Schickt den Ton des Players auf Wunsch durch das Deck – Gleichlaufschwankungen, Sättigung, Rauschen –,
						damit das Band färbt, was du hörst. Sie verzögert um etwa 25 ms, bei Videos ist der Ton also leicht versetzt.`,
				},
				"spool": {
					"title": "Spulen zum Springen",
					"text": "Zieh über das Kassettenfenster, und die Spulen spulen mit.",
				},
			},
			"layout": "Sechs Module zum Umsortieren oder Ausblenden, drei Farbvarianten und ein Fenster, das obenauf schwebt oder auf dem Schreibtisch liegt.",
			"fx": {
				"title": "Tape Player FX",
				"text": `<p>Eine Bandemulation, die der Seele treu bleibt, nicht nur im Klang, sondern auch in Bedienung und
					Rauschen. Gebaut für den Gebrauch und die Musikproduktion.</p>
					<p>Fünf Bandsorten von abgenutzt bis Metall, fünf Geräte-Epochen, Wobble, Flutter, Rauschen und Sättigung –
					mit Vergleich und Pegelangleich, um genau zu hören, was es tut.</p>`,
				"images": {
					"dark": "Tape Player FX im dunklen Design: eine Kassette, Bandtypen und die Regler für Charakter und Master",
					"platinum": "Tape Player FX im hellen Platinum-Design",
				},
			},
		},
		// Nicht gelistet: /products/photos-relinker, nur über den Link erreichbar
		"photosRelinker": {
			"meta": {
				"title": "Photos Relinker – deine Fotos-Mediathek reparieren, nachdem du die Originale verschoben hast",
				"description": `Fotos auf ein NAS oder eine externe Festplatte verschoben, und jetzt ist deine Mediathek voller
					Fehler? Photos Relinker zeigt ihr in Minuten den neuen Ort, die Metadaten bleiben erhalten.`,
			},
			"hero": {
				"headline": "Fotos verschoben? Verknüpf sie alle auf einmal neu.",
				"sub": `Fotos kann deine Originale außerhalb der Mediathek aufbewahren. Verschiebst du sie auf ein NAS oder eine
					externe Festplatte, ist die ganze Mediathek voller Fehler. Photos Relinker zeigt ihr den neuen Ort: tausend
					Fotos und Videos in ein paar Minuten, die Metadaten bleiben erhalten. Keine neue Mediathek, kein
					Neuverknüpfen von Hand, eins nach dem anderen.`,
			},
			"download": "Für {platform} herunterladen",
			"requirements": "Ab macOS 14.",
			"steps": {
				"choose": {
					"title": "Mediathek und Ordner wählen",
					"text": "Zieh deine Mediathek und den Ordner, in dem die Originale jetzt liegen, ins Fenster.",
				},
				"scan": {
					"title": "Scannen",
					"text": "Es sucht jedes fehlende Original in diesem Ordner. Der Scan liest nur, Fotos darf also offen bleiben.",
				},
				"relink": {
					"title": "Neu verknüpfen",
					"text": "Dafür müssen Fotos und seine Hintergrunddienste geschlossen sein. Die App kann sie für dich beenden.",
				},
			},
			"screenshot": "Photos Relinker: eine gewählte Mediathek und ein Ordner, und die fehlenden Originale, die es gefunden hat",
		},
		"DialApp": {
			"sectionSummary": `Behalte deine Fenster auf macOS im Griff.
			<br></br>
			Wechsle die Fenster wie Tony.<br></br>
			Drücke den Shortcut, bewege die Maus, loslassen, Fenster gewechselt!.`,
			// TODO: Get the gaming aspect in there, "Windowswitching like gaming", "switch windows with like Tony Stark"
			"headsection": {
				"whatItIs": "Fenster wechseln, produktiv mit Emotionen",
				"reason": "Keine leeren Fahrten mit deinem Cursor, das Menü ist immer <accent>dort, wo du bist</accent>.",
			},
			"earlyAccess": {
				"getEarlyAccess": "Hol dir deinen Vorabzugang",
				"signupEarlyAccess-action": "Für Vorabzugang anmelden",
			},
			"section2": {
				"title": "Warum DialApp?",
				"content": `<maxWidth>Dein Cursor bleibt in der Mitte des Bildschirms, bereit für das nächste Fenster, ohne ihn an den Rand oder sogar auf einen anderen Bildschirm bewegen zu müssen,
						nur damit das Dock versteckt bleibt, bis es für eine Sekunde auftaucht, bevor es dich erneut im Stich lässt. Spare deine Energie für das, was du wirklich tun möchtest.<br></br></maxWidth>
						<maxWidth>DialApp löst dieses Problem, indem es ein radialesMenü anzeigt, wie in Science-Fiction und Spielen zu sehen, das alle deine offenen Fenster anzeigt.<br></br></maxWidth>
						<maxWidth>„Ha, das kann ich schon mit Cmd+Tab!" magst du sagen, aber versuche zwischen mehreren Finder-Fenstern zu wechseln...DialApp kann das<br></br></maxWidth>
						<maxWidth>Für wen ist DialApp? – Für jeden, der mit einem Mac arbeitet und sich einen besseren Weg wünscht, Fenster zu wechseln, als sie zu stapeln.</maxWidth>`
				// TODO: Add gif/video of DialApp showing multiple Finder windows.
			},
			"section3": {
				"title": "Features",
				"content": `<maxWidth>
					DialApp ist schnell, einfach und ist in zwei Minuten eingerichtet.<br></br>
					</maxWidth>
					<ul>
					<li><maxWidth>Anpassbarer globaler Shortcut.</maxWidth></li>
					<li><maxWidth>Ressourceneffizient, dein Mac wird durch DialApp nicht langsamer, egal wie alt er ist.</maxWidth></li>
					<li><maxWidth>Spaßig zu bedienen, anpassbar nach deinen Wünschen.</maxWidth></li>
					</ul>`
			},
			"terms": {
				"headline": "Terms and Conditions",
				"lastUpdate": "Last updated: July 18, 2026",
				"terms": `helloG`,
			},
			"privacyPolicy": {
				"headline": "Privacy Policy",
				"lastUpdate": "July 18, 2026",
				"policy": `helloG`
			}
		},
	},
	"Main": {
		"because1": "Weil wir möchten, dass Kunden gut behandelt werden.",
		"because2": "Weil uns gutes Design wichtig ist.",
		"because3": "Weil wir „richtig gut“ <span>lieben</span>.",

		"weBelieve": `Wir glauben, dass alles, was wir tun, wirklich gut sein sollte.<br></br>
			Wir glauben das, weil wir nach der Achtsamkeit und nachhaltigem Design der Vergangenheit streben.<br></br>
			<br></br>
			Denk nur an all die zeitlosen Designs, die wir haben – das ist es, was wir lieben.<br></br>
			<span>{quoteer, select, us {Wie wir es sagen} other {Wie {quoteer} es sagte}}</span>`,
		"timelessStark": "Zeitloses Design ist das einzige Design das nachhaltig sein kann und das einzige Design auf das wir uns fokusieren sollten.",
		"timelessWe": "Keine unnötigen Funktionen, keine Kompromisse—einfach gut gemachte Systeme, die genau das tun, was sie sollen, nicht mehr, nicht weniger.",

		"weFocusOn": `Wir fokussieren uns auf was du fühlst, nicht wie wir dieses Gefühl liefern, nur um sicherzustellen, dass du mehr davon bekommst.<br></br>
							<br></br>
							Das unbeschreibbare Gefühl ein Produkt zu benützen, dass <i>richtig gut</i> ist.`,

		// Der Über-mich-Abschnitt am Ende von /about. Anker #about, verlinkt aus dem Footer.
		"about": {
			"title": "Über mich",
			"body": `<p>Ich bin Felix – Entwickler, Musiker, Design-Liebhaber und jemand, der Dinge gerne möglich
				macht.</p>
				<p>Coole Sachen mit coolen Leuten zu machen ist für mich das Beste, was ich tun kann.</p>
				<p>Und dabei mache ich Dinge gerne "richtig gut". Für mich heißt das: Ich denke immer daran, was eine
				gute Balance wäre, um die gesetzten Ziele zu erreichen, daran, wie Menschen meine Produkte benutzen werden, und daran, was die beste Entscheidung wäre – nicht
				für mich und meine Firma, sondern für alle.</p>`,
			"findMe": "Du findest mich und Zentru Systems auf LinkedIn und GitHub:",
			// Benennt die Zeile, zu der die Icons gehören – die Icons allein sagen nicht, wessen sie sind
			"mineLabel": "Ich",
			"zentruLabel": "Zentru Systems",
			"closing": `<p>Wenn du Unterstützung brauchst, erreichst du mich dort oder über
				<mailLink>service@zentru.systems</mailLink></p>`,
		},
	},
	"Fields": {
		"digitalExperiences": {
			"name": "Digitale Erfahrungen",
			"subline": "Nützlich, schön, emotional – eine Erfahrung",
			"headline-p1": "Wir können Ihnen helfen Ihr ",
			"headline-p2/1": "Produkt",
			"headline-p2/2": "Projekt",
			"headline-p3": "zu einer <span>Erfahrung</span> zu machen.",
			"text1":
				`<p>Damit Ihre Kunden fühlen, was Sie meinen.</p>
						<br></br>
						<br></br>
						<p>Unsere Expertise beinhaltet: User interface design, Klangdesign, Scoring und Musikproduktion</p>
						<br></br>
						<br></br>
						<p>Physikalischer Charakter für die digitale Welt</p>
						<p>Viele Dinge, die wir lieben, sind in der realen Welt, wir möchten diesen Charakter und dieses Gefühl auch für digitale Dinge erreichen.</p>`,
			"ui": {
				"headline": "User Interfaces",
				"text": `<p>Apps, Websiten und Spiel Interfaces, designt Probleme zu lösen, designt ein Erlebnis zu sein.</p>`,
			},
			"sonicDesign": {
				"headline": "Sonic Design",
				"text":
					`<p>Wir machen Soundeffekte, Klanglandschaften und Musik in Harmonie, um die richtigen Gefühle zu übertragen.
						<br></br>
						<br></br>
						Musik für Film, Animation und Werbung
					</p>`,
			},
			"reference": {
				"headline": "Referenz: Tape Player",
				"text": `<p>Eine Bandemulation, die der Seele treu bleibt, nicht nur im Klang, sondern auch in Bedienung und
					Rauschen. Gebaut für den Gebrauch und die Musikproduktion.</p>`,
				"images": {
					"player": "Tape Player: ein Kassettendeck-Fenster, das Autumn Leaves spielt, mit Spulen, VU-Metern und Spektrumanalyse",
					"fx": "Tape Player FX im dunklen Design: eine Kassette, Bandtypen und die Regler für Charakter und Master",
					"fxPlatinum": "Tape Player FX im hellen Platinum-Design",
				},
			},
		},
		// /project-management – formell ("Sie") wie die anderen Felder, nicht "du" wie die Produktseiten
		"projectBootstrap": {
			"name": "Project Management",
			"subline": "Im Budget, im Zeitplan, weniger Meetings",
			"meta": {
				"title": "Projektmanagement für KI- und Software-Startups | Zentru Systems",
				"description": "Wir bringen KI- und Software-Startups von der Idee oder dem Prototyp in Produktion: Anforderungen, Architektur, Zeitplan und Umsetzung, ein Update pro Woche.",
			},
			// Nicht auf der Seite zu sehen: llms.txt und die strukturierten Daten
			"seo": {
				"summary": `Wir helfen KI- und Software-Startups, ihre Ideen und Prototypen zeit- und kosteneffizient in
					Produktion zu bringen: Wir arbeiten Anforderungen, Architektur und Zeitplan heraus und managen danach
					Umsetzung und Teamentscheidungen von Anfang bis Ende – mit einem wöchentlichen Update zu Entscheidungen und
					Fortschritt, um alles andere kümmern wir uns. So können sie sich auf das Wesentliche konzentrieren.`,
				"audience": "KI- und Software-Startups",
				"area": `Vor Ort in Wien und in ganz Österreich, überall sonst remote. Den DACH-Raum und die EU kennen wir am
					besten – wir arbeiten aber mit Kunden überall.`,
				"links": "Links",
				"page": "Die ganze Seite",
				"otherLanguage": "English version",
				"email": "E-Mail",
			},
			"hero": {
				"eyebrow": "Project Management<audience> · für KI- und Software-Startups</audience>",
				"headline": "Wir managen Softwareprojekte für KI- und Software-Startups – im Budget und im Zeitplan.",
				"sub": `Wir bringen Ihre Idee oder Ihren Prototyp zeit- und kosteneffizient in Produktion: Wir arbeiten
					Anforderungen, Architektur und Zeitplan heraus und managen danach Umsetzung und Teamentscheidungen von Anfang
					bis Ende. Sie bekommen ein wöchentliches Update zu Entscheidungen und Fortschritt, um alles andere kümmern
					wir uns – damit Sie sich auf das Wesentliche konzentrieren können. Alles wird verständlich erklärt.`,
				"note": "Kostenlos und unverbindlich. Sie erhalten eine kurze Einschätzung Ihres Projekts.",
			},
			"cta": {
				"label": "Kostenloses Strategiegespräch buchen",
			},
			"proof": {
				"label": "Aktuelle Projekte",
				"items": {
					"forecasting": {
						"title": "Prognoseplattform",
						"text": "Bayessche Regression mit Monte-Carlo-Roll-up",
					},
					"marketData": {
						"title": "KI-Nachrichtenfilter",
						"text": "Marktnachrichten, von KI gewichtet und gefiltert, live aus der FastMarkets API",
					},
					"documents": {
						"title": "KI-Dokumentenextraktion",
						"text": "Berichtsdaten aus PDF, Word, Excel und CSV",
					},
					"jobs": {
						"title": "Auftragseingang",
						"text": "Von der E-Mail in Google Sheets und ein eigenes Auftragssystem",
					},
				},
			},
			"problem": {
				"title": "Eine gute Idee ist noch kein Projekt.",
				"intro": `Sie haben eine Idee, vielleicht einen Prototyp, den ein KI-Tool gebaut hat. Was fehlt, ist alles
					zwischen diesem Punkt und einem Team, das liefert: die Tools, die Struktur, die Reihenfolge der
					Arbeit und die Leute.`,
				"items": {
					"tools": {
						"title": "Für die falschen Tools bezahlen",
						"text": "Zu viele Abos, oder die teuren, und Tools, die nicht miteinander sprechen.",
					},
					"outsourcing": {
						"title": "Gebaut, wie es dem Dienstleister passt",
						"text": `Ein externes Team baut so, wie es für das Team am einfachsten ist. Ohne eigenen Plan erkennen
							Sie nicht, ob das für Sie das Beste ist.`,
					},
					"plan": {
						"title": "Kein Plan zum Steuern",
						"text": `Ohne Meilensteine und Arbeitspakete kann niemand sagen, ob das Projekt auf Kurs ist, bis das
							Budget überschritten ist.`,
					},
				},
			},
			"outcomes": {
				"title": "Weniger Kosten, weniger Sorgen, mehr Zeit.",
				"items": {
					"tools": {
						"title": "Sie zahlen nur für Tools, die Sie nutzen",
						"text": "Die richtigen Tools, passend zu Ihrer Größe. Kein Stapel Abos, den niemand öffnet.",
					},
					"structure": {
						"title": "Nichts wird zweimal gebaut",
						"text": `Eine Architektur von Anfang an, damit die Teile zusammenpassen, statt später neu
							gebaut zu werden.`,
					},
					"budget": {
						"title": "Keine Überraschungen bei Budget und Zeitplan",
						"text": `Ein Zeitplan und ein Budget zum Steuern, Probleme gelöst, sobald sie auftauchen, und Technik- und
							Personalentscheidungen erklärt, bevor Sie Geld dafür binden.`,
					},
					"meetings": {
						"title": "Ihre Woche zurück",
						"text": `Wir übernehmen das Tagesgeschäft. Ein wöchentlicher Termin und ein Statusbericht, damit Ihre
							Stunden in Ihr Produkt und Ihre Kunden gehen.`,
					},
				},
				"evidence": `Das hat zwei der Kunden weiter unten Luft für mehr Arbeit verschafft: einer führt parallele
					Projekte und hat neue Kunden gewonnen, der andere nimmt mehr Aufträge an, bei einer Fehlerquote
					nahe null.`,
			},
			"solution": {
				"title": "Eine Person zwischen Ihrem Geschäft und Ihrer Technik.",
				"intro": `<p>Wir managen Ihr Projekt von der ersten Idee bis zum fertigen Produkt, einschließlich Struktur, Tools,
					Beratung, Unterstützung bei der Personalauswahl und Tagesgeschäft. Und wir übersetzen zwischen Geschäft
					und Technik, damit aus einem Missverständnis keine Wochen Nacharbeit werden.</p>
					<p>Unsere Expertise verbindet praktische Erfahrung in der Softwareentwicklung mit einer akademischen
					Ausbildung – unsere Arbeit stützt sich auf Praxis wie Theorie.</p>`,
				"estimate": "Etwa 95 % der auftretenden Probleme lösen wir, ohne dass Sie etwas tun müssen.",
				"ctaLine": "Ins Gespräch kommen, Einschätzung bekommen, Zeit und Kosten senken.",
				"portraitAlt": "Felix, der Zentru Systems führt",
				"stagesTitle": "Wie ein Projekt zusammenkommt",
				"ongoing": "Laufend",
				"stages": {
					"assess": {
						"title": "Einschätzen",
						"text": "Wo Ihre Idee oder Ihr Prototyp steht, und was fehlt.",
					},
					"architecture": {
						"title": "Strukturieren",
						"text": "Eine Systemarchitektur, damit jeder Teil zusammenpasst.",
					},
					"tools": {
						"title": "Tools",
						"text": "Die Tools auswählen, einrichten und verbinden, die das Projekt braucht.",
					},
					"onboarding": {
						"title": "Onboarding",
						"text": "Sie und Ihr Team lernen jedes Tool kennen, das für Sie neu ist.",
					},
					"manage": {
						"title": "Managen",
						"text": "Probleme, Aufgaben, Anforderungen, Einstellungen und Meetings, laufend betreut.",
					},
				},
			},
			"cases": {
				"title": "Ergebnisse aus echten Projekten",
				"intro": "Zwei Projekte haben wir aufgesetzt und gemanagt, eines umgesetzt.",
				"implementationTag": "Umsetzung",
				"labels": {
					"challenge": "Die Ausgangslage",
					"work": "Was wir getan haben",
					"result": "Das Ergebnis",
				},
				"items": {
					"forecasting": {
						"title": "Ein System für Finanzprognosen",
						"challenge": `Ein KI-Prototyp, ein erster Pilotkunde und ein bereits aufgebautes Entwicklungsteam
							in Indien – aber kein Plan, der aus der Idee für eine Forecasting-Plattform ein System machte, das sich bauen lässt.`,
						"work": `Die Projektmanagement-Tools aufgesetzt, die Idee zu einem System geplant und die Arbeit
							mit dem Team erstellt, verteilt und gemanagt. Als die Prognose-Engine Budget und Zeitplan
							gefährdet hat, sind wir eingesprungen und haben sie selbst gebaut.`,
						"result": "Der Kunde hatte wieder Luft für parallele Projekte und neue Kunden.",
					},
					"jobs": {
						"title": "Auftragsextraktion aus E-Mails",
						"challenge": "Aufträge kamen per E-Mail und wurden von Hand ins Auftragssystem übertragen: langsam und fehleranfällig.",
						"work": `Ein System, das Aufträge aus eingehenden E-Mails in Google Sheets und ein eigenes
							Auftragssystem überträgt.`,
						"result": `Mehr Aufträge, Fehler praktisch auf null, und Zeit, Sonderaufträge persönlich zu betreuen,
							was die Kundenbindung verbessert hat.`,
					},
					"crm": {
						"title": "Integrationen für eine CRM-Plattform",
						"challenge": `Eine Plattform, die Kunden vom ersten Kontakt bis zum Abschluss und weiter durch den
							Funnel begleitet, brauchte Outreach und PersistIQ als Integrationen und eine Visualisierung des Funnels.`,
						"work": "Die Integrationen für Outreach und PersistIQ und die Funnel-Visualisierung gebaut und getestet.",
						"result": "Die zentrale Funnel Visualisierung bringt jedem Kunden Mehrwert, was die Kundenbindung verbesserte.",
					},
				},
			},
			"process": {
				"title": "So funktioniert es",
				"steps": {
					"call": {
						"title": "Strategiegespräch buchen",
						"text": "Wir sprechen über Ihr Projekt, was es erreichen soll und wo es hakt.",
					},
					"plan": {
						"title": "Einschätzung und Plan erhalten",
						"text": "Wir ermitteln den aktuellen Stand und die Lösungen und erstellen Zeitplan und Architektur.",
					},
					"implement": {
						"title": "Tools werden umgesetzt",
						"text": "Wir richten die vereinbarten Tools ein, verbinden sie, schulen Ihr Team und legen die Aufgaben an.",
					},
					"manage": {
						"title": "Das Projekt wird gemanagt",
						"text": "Wir übernehmen das Tagesgeschäft – Aufgaben, Probleme, Einstellungen und Kosten – mit einem wöchentlichen Termin und einem Statusbericht.",
					},
				},
			},
			"packages": {
				"title": "Was enthalten ist",
				"intro": `Wir managen Ihr Projekt, mit einem wöchentlichen Termin, der Sie auf dem Laufenden hält –
					das Aufsetzen und die Wahl der richtigen Tools gehören dazu.`,
				"caption": "Was das Paket enthält",
				"featureLabel": "Enthalten",
				"included": "Enthalten",
				"notIncluded": "Nicht enthalten",
				"priceLabel": "Preis",
				"management": {
					"name": "Project Management",
					"summary": "Ihr Projekt, gemanagt – Setup und Tools inklusive.",
					"fit": "Mit einem wöchentlichen Termin, der Sie auf dem Laufenden hält.",
					"price": "Setup zum Festpreis, danach monatlich oder stundenweise",
				},
				"rows": {
					"assessment": "Projekteinschätzung",
					"architecture": "Systemarchitektur und Arbeitspakete",
					"timeline": "Zeitplan und Budget zum Steuern",
					"tools": "Die richtigen Tools, eingerichtet und verbunden",
					"onboarding": "Onboarding für Sie und Ihr Team",
					"consulting": "Technik- und Personalberatung",
					"translation": "Eine Ansprechperson, die zwischen Technik und Geschäft übersetzt",
					"dayToDay": "Projektmanagement im Tagesgeschäft",
					"meetings": "Ein wöchentlicher Termin statt vieler Meetings",
					"reports": "Statusberichte",
					"issues": "Problembehandlung und Kostenkontrolle",
				},
			},
			"faq": {
				"title": "Fragen",
				"items": {
					"software": {
						"question": "Funktioniert das mit unserer bestehenden Software?",
						"answer": "Ja. Wir beginnen mit den Tools, die Sie bereits nutzen, und bauen darauf auf.",
					},
					"knowledge": {
						"question": "Brauchen wir technisches Wissen?",
						"answer": "Nein. Alles wird so erklärt, dass die richtige Information auch richtig verstanden wird.",
					},
					"duration": {
						"question": "Wie lange dauert die Umsetzung?",
						"answer": `Das Management läuft fortlaufend. Das Aufsetzen des Projekts gehört dazu und dauert meist ein bis
							zwei Wochen, schneller, wenn wir die nötigen Informationen bekommen, sobald wir sie brauchen. Die Idee
							gemeinsam zu schärfen dauert länger.`,
					},
					"consulting": {
						"question": "Ist die Beratung inklusive?",
						"answer": "Ja. Technik- und Personalberatung ist Teil des Managements.",
					},
					"handover": {
						"question": "Können andere mit dem System arbeiten?",
						"answer": `Ja. Wir bauen das Setup so und schulen Ihr Team so darauf ein, dass Ihre Führungskräfte
							einspringen und neue Mitarbeitende selbst einarbeiten können.`,
					},
					"breaks": {
						"question": "Was passiert, wenn etwas nicht mehr funktioniert?",
						"answer": `Sie können sich jederzeit an uns wenden. Mit unserem Standard-Setup informieren wir Sie
							außerdem über Probleme, auf die andere Kunden stoßen, und helfen Ihnen, die Lösung umzusetzen.`,
					},
					"smallBusiness": {
						"question": "Passt das auch für ein junges Startup?",
						"answer": `Ja, genau dafür ist es gedacht. Auch ein junges Startup ohne großes eigenes Team sollte Software
							auf Weltklasseniveau bauen können.`,
					},
					"involvement": {
						"question": "Wie viel Einsatz braucht es von unserem Team?",
						"answer": "So viel Sie möchten. Es genügt aber, einmal pro Woche mit uns zu sprechen – den Rest erledigen wir.",
					},
					"pricing": {
						"question": "Wie wird der Service abgerechnet?",
						"answer": `Das Setup, bis zu {weeks} Wochen, ist ein Festpreis. Das Management danach wird monatlich
							oder nach Stunden abgerechnet, je nachdem, was besser zu Ihrem Projekt passt.`,
					},
					"call": {
						"question": "Was passiert im Gespräch?",
						"answer": `Wir lernen das Projekt kennen, das Sie im Kopf haben, und ob und wie wir am besten helfen
							können. Wenn wir zusammenarbeiten, legen wir sofort los.`,
					},
				},
			},
			"finalCta": {
				"title": "Finden Sie heraus, wie Ihr Projekt stark ins Ziel kommt.",
				"intro": "Im kostenlosen Strategiegespräch bekommen Sie:",
				"items": {
					"assessment": "Eine kurze Einschätzung, wo Ihr Projekt steht",
					"recommendations": "Praktische Empfehlungen zu Technologie und Projektstruktur",
					"nextSteps": "Klare nächste Schritte, ob Sie mit uns arbeiten oder nicht",
				},
				"note": "Für KI- und Software-Startups mit einem Softwareprojekt im Blick. Kostenlos und unverbindlich.",
			},
			"booked": {
				"title": "Ihr Gespräch ist gebucht.",
				"intro": "Vielen Dank. Die Bestätigung und die Kalendereinladung sind auf dem Weg in Ihr Postfach.",
				"prepareTitle": "Damit Sie das Meiste aus dem Gespräch holen",
				"prepare": `<ul>
					<li>Ein paar Sätze zu Ihrer Idee oder einen Link zu Ihrem Prototyp</li>
					<li>Was das Projekt erreichen soll, und bis wann</li>
					<li>Die Tools und Leute, die Sie bereits haben</li>
				</ul>`,
				"change": "Sie müssen den Termin verschieben? Nutzen Sie den Link in Ihrer Bestätigungs-E-Mail.",
				"back": "Zurück zu Project Management",
			},
		},
		// /development-integrated-design – formell ("Sie") wie /project-management. Was beide Seiten wortgleich sagen, steht nur dort.
		"designAgencies": {
			"name": "Development integrated Design",
			"subline": "Entwicklung für Designagenturen",
			"meta": {
				"title": "Entwicklung für Designagenturen | Zentru Systems",
				"description": "Wir helfen Designagenturen, Entwicklungsleistungen für mehr Umsatz aufzusetzen und zu managen – mit einem Prozess, der dem Design folgt.",
			},
			// Nicht auf der Seite zu sehen: llms.txt und die strukturierten Daten
			"seo": {
				"summary": `Wir helfen Designagenturen, ihre Entwicklungsleistungen für mehr Umsatz aufzusetzen und zu managen –
					mit designfreundlichen Systemen und Tools und nur einem wöchentlichen Update zu Entscheidungen und
					Fortschritt, um alles andere kümmern wir uns. So können sie sich aufs Designen konzentrieren.`,
				"audience": "Designagenturen",
				"llmsTxt": "Dieser Service als llms.txt",
			},
			"hero": {
				"eyebrow": "Development integrated Design<audience> · für Designagenturen</audience>",
				"headline": "Wir helfen Designagenturen, ihre Entwicklungsleistungen aufzusetzen und zu managen.",
				"sub": `Für mehr Umsatz, mit den Kunden, für die Sie bereits gestalten. Unsere Systeme und Tools sind
					designfreundlich: Der Prozess folgt Ihrem Designprozess, statt gegen ihn zu arbeiten. Sie bekommen ein
					wöchentliches Update zu Entscheidungen und Fortschritt, um alles andere kümmern wir uns – damit Sie sich
					aufs Designen konzentrieren können.`,
				"note": "Kostenlos und unverbindlich. Sie erhalten eine kurze Einschätzung, wie Entwicklung zu Ihrer Agentur passt.",
			},
			"proof": {
				"label": "Aktuelle Projekte",
				"items": {
					"finance": {
						"title": "UI/UX für Finanzprognosen",
						"text": "Konzipiert, gestaltet und umgesetzt, mit Animationen, Farben und gestalterischen Akzenten",
					},
					"funnel": {
						"title": "Funnel-Visualisierung",
						"text": "Das Herzstück einer CRM-Plattform, mit Mehrwert für jeden ihrer Kunden",
					},
				},
			},
			"problem": {
				"title": "Ein übergebenes Design ist übergebener Umsatz.",
				"intro": `Ihre Kunden brauchen ihre Designs umgesetzt. Ist Entwicklung nicht Teil Ihres Angebots, geht dieser
					Teil des Projekts woanders hin – und sie selbst anzubieten braucht einen Prozess, Tools und Leute, die
					erst einmal da sein müssen.`,
				"items": {
					"handoff": {
						"title": "Umsatz, der bei der Übergabe endet",
						"text": "Das Design ist fertig, die Umsetzung geht an jemand anderen, und der Umsatz mit ihr.",
					},
					"process": {
						"title": "Ein Prozess, der gegen das Design arbeitet",
						"text": "Entwicklung folgt eigenen Regeln und Prozessen.",
					},
					"time": {
						"title": "Gestalten statt programmieren",
						"text": "Großartige Designs zu entwickeln ist schwer genug – sich zwischen Code und Design aufzureiben, hilft dabei nicht.",
					},
				},
			},
			"outcomes": {
				"title": "Mehr Umsatz, ein Prozess, der passt, und Zeit fürs Design.",
				"managementTag": "Mit Management",
				"items": {
					"revenue": {
						"title": "Entwicklungsumsatz mit Kunden, die Sie schon haben",
						"text": `Die Projekte Ihrer Kunden enden nicht beim Design: Sie bieten die Umsetzung mit an, und der
							Umsatz bleibt bei Ihnen.`,
					},
					"process": {
						"title": "Ein Prozess, der dem Design folgt",
						"text": `Design hat seinen eigenen Prozess. Unserer folgt ihm, statt gegen ihn zu arbeiten – so gelingt
							die Übersetzung vom Design ins Ergebnis viel besser.`,
					},
					"noTeam": {
						"title": "Starten ohne Entwicklungsteam",
						"text": `Wenn Sie möchten, setzen wir Ihre kleineren Projekte selbst um – so können Sie
							Entwicklung anbieten, bevor Sie Entwickler haben.`,
					},
					"time": {
						"title": "Ihre Woche zurück",
						"text": `Wir übernehmen das Tagesgeschäft der Entwicklung. Ein wöchentliches Update zu Entscheidungen
							und Fortschritt, um alles andere kümmern wir uns, damit Ihre Stunden ins Design gehen.`,
					},
				},
				"evidence": `Ein Beispiel von weiter unten: Die Funnel-Visualisierung, die wir für eine CRM-Plattform gebaut
					haben, bringt jedem ihrer Kunden Mehrwert, was die Kundenbindung der Plattform verbessert hat.`,
			},
			"solution": {
				"title": "Eine Person zwischen Ihrem Design und seiner Umsetzung.",
				"intro": `<p>Wir setzen die Entwicklungsleistungen Ihrer Agentur auf – Struktur, Prozess, Tools und Beratung –,
					rund um die Art, wie Sie gestalten. Wenn Sie möchten, managen wir die Entwicklung auch für Sie und setzen
					Ihre kleineren Projekte selbst um. Und wir übersetzen zwischen Design und Entwicklung, damit
					aus einem Missverständnis keine Wochen Nacharbeit werden.</p>
					<p>Unsere Expertise verbindet praktische Erfahrung in der Softwareentwicklung mit einer akademischen
					Ausbildung – unsere Arbeit stützt sich auf Praxis wie Theorie.</p>`,
				"ctaLine": "Ins Gespräch kommen, Einschätzung bekommen, Entwicklung anbieten.",
				"stagesTitle": "Wie Ihre Entwicklungsleistung zusammenkommt",
				"ongoing": "Optional, laufend",
				"stages": {
					"assess": {
						"title": "Einschätzen",
						"text": "Wo Ihre Agentur steht, wie Sie gestalten, und was die Entwicklung braucht, um hineinzupassen.",
					},
					"architecture": {
						"title": "Strukturieren",
						"text": "Eine Struktur für Ihre Entwicklungsleistung, gebaut rund um Ihren Designprozess.",
					},
					"tools": {
						"title": "Tools",
						"text": "Designfreundliche Tools auswählen, einrichten und verbinden, ausgehend von denen, die Sie nutzen.",
					},
					"onboarding": {
						"title": "Onboarding",
						"text": "Sie und Ihr Team lernen jedes Tool kennen, das für Sie neu ist.",
					},
					"manage": {
						"title": "Managen",
						"text": "Wenn Sie möchten: Entwicklung, Probleme, Aufgaben und Einstellungen, laufend betreut.",
					},
				},
			},
			"cases": {
				"title": "Ergebnisse aus echten Projekten",
				"designTag": "Design und Umsetzung",
				"crmMediaAlt": "Die Funnel-Visualisierung der Plattform, von 258 kontaktierten Interessenten bis zu 2 Verkaufschancen",
				"previous": "Zurück",
				"next": "Weiter",
				"items": {
					"finance": {
						"title": "Eine Oberfläche der nächsten Generation für Finanzprognosen",
						"challenge": `Eine Plattform für Finanzprognosen brauchte eine Oberfläche, die mithält: eine UI/UX, wie es
							sie in Finanztools noch nicht gab.`,
						"work": `Ein Erlebnis der nächsten Generation für Finanztools konzipiert, gestaltet und umgesetzt, mit
							durchdachten Animationen, Farben und gestalterischen Akzenten.`,
						"result": "Durch dieses Design und den speziellen Prozess konnte der Kunde seine Preise erhöhen und dabei die Zufriedenheit steigern.",
						"mediaAlt": "Die Oberfläche für Finanzprognosen",
					},
				},
			},
			"process": {
				"title": "So funktioniert es",
				"steps": {
					"call": {
						"title": "Strategiegespräch buchen",
						"text": "Wir sprechen über Ihre Agentur, Ihre Kunden und wie Sie gestalten.",
					},
					"plan": {
						"title": "Einschätzung und Plan erhalten",
						"text": "Wir ermitteln, wie und wo die Entwicklung in Ihren Designprozess passt.",
					},
					"setup": {
						"title": "Ihre Entwicklungsleistung wird aufgesetzt",
						"text": "Wir richten die Tools ein, verbinden sie, schulen Ihr Team und integrieren den Prozess in Ihren. Zum Festpreis, Beratung inklusive.",
					},
					"options": {
						"title": "Wenn Sie möchten: Management und Umsetzung",
						"text": `Wir managen die Entwicklung mit einem wöchentlichen Update zu Entscheidungen und Fortschritt und
							setzen Ihre kleineren Projekte um. Management können Sie jederzeit dazunehmen.`,
					},
				},
			},
			"packages": {
				"title": "Was enthalten ist",
				"intro": `Das Setup ist das Angebot: Ihre Entwicklungsleistung, zum Festpreis aufgesetzt, Beratung inklusive.
					Management können Sie jederzeit dazunehmen. Die Umsetzung Ihrer kleineren Projekte wird
					gesondert abgerechnet, weil sie vom Projekt Ihres Kunden abhängt.`,
				"caption": "Was die Pakete enthalten",
				"developmentRows": "Management der Entwicklung selbst",
				"setup": {
					"tag": "Standard",
					"name": "Setup",
					"summary": "Ihre Entwicklungsleistung, aufgesetzt rund um Ihren Designprozess.",
					"fit": "Für Agenturen, die die Entwicklung selbst führen, mit der richtigen Struktur und den richtigen Tools.",
					"price": "Festpreis, Beratung inklusive",
				},
				"management": {
					"tag": "Upgrade",
					"name": "Setup + Management",
					"summary": "Ihre Entwicklungsleistung, aufgesetzt und gemanagt.",
					"fit": "Mit einem wöchentlichen Update zu Entscheidungen und Fortschritt, um alles andere kümmern wir uns.",
					"price": "Setup zum Festpreis, danach monatlich oder stundenweise",
				},
				"rows": {
					"assessment": "Einschätzungsbericht",
					"architecture": "Struktur für Ihre Entwicklungsleistung",
					"process": "Ein Entwicklungsprozess, der Ihrem Designprozess folgt",
					"tools": "Designfreundliche Tools, eingerichtet und verbunden",
					"onboarding": "Onboarding für Sie und Ihr Team",
					"consulting": "Technik- und Personalberatung",
					"translation": "Eine Ansprechperson, die zwischen Design und Entwicklung übersetzt",
					"dayToDay": "Management der Entwicklung im Tagesgeschäft",
					"meetings": "Ein wöchentliches Update zu Entscheidungen und Fortschritt",
					"reports": "Statusberichte",
					"issues": "Problembehandlung und Kostenkontrolle",
				},
			},
			"faq": {
				"title": "Fragen",
				"items": {
					"designProcess": {
						"question": "Ändert das, wie wir gestalten?",
						"answer": `Nein. Design hat seinen eigenen Prozess, und unsere Systeme und Tools folgen ihm, statt gegen
							ihn zu arbeiten. Die Entwicklung passt sich an die Art an, wie Sie bereits arbeiten.`,
					},
					"implementation": {
						"question": "Setzen Sie die Projekte selbst um?",
						"answer": `Wenn Sie möchten, Ihre kleineren. Die Umsetzung wird gesondert abgerechnet, weil
							sie vom Projekt Ihres Kunden abhängt.`,
					},
					"management": {
						"question": "Müssen wir das Management abgeben?",
						"answer": `Nein. Das Setup ist das Angebot, und Sie können die Entwicklung selbst führen. Wenn wir sie
							managen sollen, können Sie das jederzeit dazunehmen.`,
					},
					"developers": {
						"question": "Brauchen wir eigene Entwickler?",
						"answer": "Nicht für den Anfang. Wir können Ihre kleineren Projekte umsetzen, während Ihre Entwicklungsleistung wächst.",
					},
					"revenue": {
						"question": "Wie bringt das mehr Umsatz?",
						"answer": `Die Projekte Ihrer Kunden enden nicht beim Design. Mit Entwicklung im Angebot setzen Sie um,
							was Sie gestalten, für die Kunden, die Sie schon haben, statt diesen Teil des Projekts abzugeben.`,
					},
					"software": {
						"question": "Funktioniert das mit unseren bestehenden Tools?",
						"answer": "Ja. Wir beginnen mit den Tools, die Sie bereits nutzen, und bauen darauf auf.",
					},
					"knowledge": {
						"question": "Brauchen wir technisches Wissen?",
						"answer": "Nein. Alles wird so erklärt, dass die richtige Information auch richtig verstanden wird.",
					},
					"involvement": {
						"question": "Wie viel Zeit kostet uns das?",
						"answer": `So viel Sie möchten. Mit Management genügt es, einmal pro Woche mit uns zu sprechen – ein
							Update zu Entscheidungen und Fortschritt –, den Rest erledigen wir.`,
					},
					"pricing": {
						"question": "Wie wird der Service abgerechnet?",
						"answer": `Das Setup ist ein Festpreis, ohne zeitliche Begrenzung, Beratung inklusive. Das Management,
							falls Sie es dazunehmen, wird monatlich oder nach Stunden abgerechnet, je nachdem, was besser passt.
							Die Umsetzung wird gesondert abgerechnet, weil sie vom Projekt Ihres Kunden abhängt.`,
					},
					"call": {
						"question": "Was passiert im Gespräch?",
						"answer": `Wir lernen Ihre Agentur, Ihre Kunden und Ihre Art zu gestalten kennen, und ob und wie wir am
							besten helfen können. Wenn wir zusammenarbeiten, legen wir sofort los.`,
					},
				},
			},
			"finalCta": {
				"title": "Finden Sie heraus, wie Entwicklung in Ihre Agentur passt.",
				"intro": "Im kostenlosen Strategiegespräch bekommen Sie:",
				"items": {
					"assessment": "Eine kurze Einschätzung, wo Ihre Agentur steht",
					"recommendations": "Praktische Empfehlungen zu Prozess, Tools und Struktur",
					"nextSteps": "Klare nächste Schritte, ob Sie mit uns arbeiten oder nicht",
				},
				"note": "Für Designagenturen, die Entwicklung anbieten wollen. Kostenlos und unverbindlich.",
			},
			"booked": {
				"prepare": `<ul>
					<li>Ein paar Sätze zu Ihrer Agentur und wie Sie gestalten</li>
					<li>Die Art von Projekten, die Ihre Kunden mitbringen</li>
					<li>Die Tools und Leute, die Sie bereits haben</li>
				</ul>`,
				"back": "Zurück zu Development integrated Design",
			},
		},
		"evar": {
			"subline": "Spiele, weltraum Spiele",
		},
	},
	// always there, nav, footer general translations
	"Always": {
		// Nav
		"products": "Produkte",
		"services": "Services",
		"aboutPage": "Über uns",
		// Footer
		"letsMeetAt": "Besuche uns auf",
		"weAre": "Das ist",
		"imprint": "Impressum",
		"about": "Über uns",
		"privacyPolicy": "Datenschutzerklärung",
		"email": "E-Mail",
		"valid": "valide",
		"invalid": "ungültig",
		"cookies": {
			"label": "Cookie-Einwilligung",
			"text": `Diese Seite nutzt Google Analytics, um zu verstehen, wie Besucher sie nutzen. Dabei werden Cookies
				gesetzt, und es läuft nur, wenn Sie zustimmen. Anonyme, cookiefreie Statistiken von Vercel laufen in
				jedem Fall.`,
			"policy": "Datenschutzerklärung",
			"accept": "Akzeptieren",
			"decline": "Ablehnen",
			"settings": "Cookie-Einstellungen",
		},
	},
	//
	"Signup": {
		"share": "Teile, was du gefunden hast?",
		"noticed": "Du wirst so bald wie möglich von uns hören.",
		"multipleNotice": "Wir werden dir nicht zwei E-Mails senden, aber wir haben uns deine Begeisterung vorgemerkt!",
	},
	//
	"createdBy": "Designed und gebaut von Zentru Systems mit 🫀 ❤️"
} as const