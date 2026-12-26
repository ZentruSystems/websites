export default {
	"reallyGood": "Really Good",
	"Products": {
		"rec": {
			"sectionSummary": `Never forget another melody in your head.
			<br></br>
			Like your trusty voice-recorder, but supercharged.<br></br>
			Record your melody, add bass, drums and maybe some pads.<br></br>
			There – you got yourself a songstarter, now jump into the DAW, drag over the stems and you are ready to start the song.`,
			"headsection": {
				"whatItIs": "Music creation for you.",
				"reason": "Never miss <accent>a line in your head</accent>, while driving on the road or taking a walk in the park.",
			},
			"earlyAccess": {
				"getEarlyAccess": "Get early access to .rec",
				"signupEarlyAccess-action": "Sign up for the early access",
			},
			"section2": {
				"title": "Why .rec?",
				"content": `<maxWidth>So you never lose that melody or song you have in your head. You record it,
						only to realize later that you have no idea how you imagined the harmonies, the bass, the drums... to be.<br></br></maxWidth>
						<maxWidth>Believe us, this happens to everyone – all the time. We know this pain, and that's exactly why we built .rec.<br></br></maxWidth>
						<maxWidth>Who is .rec for? – Anyone! Everyone who thinks supercharged voice-memos sound pretty great!</maxWidth>`
			},
			"section3": {
				"title": "Features",
				"content": `<maxWidth>
					.rec is as fast and simple to use as your trusted voice-memos. Just hit record and start.<br></br>
					.rec is built for beginners, amateurs and professionals, housing features for everyone:
					</maxWidth>
					<ul>
					<li><maxWidth>You won't even recognize features that would otherwise just get into your way.</maxWidth></li>
					<li><maxWidth>MIDI and audio tracks can be exported individually to use them in your DAW.</maxWidth></li>
					<li><maxWidth>EQ and reverb, can be added with minimal options, to keep you in your creative flow.</maxWidth></li>
					</ul>`
			},
		},
		"speedswitch": {
			"meta": {
				// The qualifier is what the title has to earn a click on: the name alone says nothing about what it does
				"title": "SpeedSwitch — pointer precision without zooming",
			},
			// The card on the products overview
			"overview": {
				"icon": "The SpeedSwitch app icon.",
				// For SpeedSwitch.PointerPath.svg, which is drawn and ready but not the icon currently shown
				"image": `The same hand movement twice: without the key the pointer overshoots the target and hunts for
					it, with the key held it covers a quarter of the distance and lands on it.`,
			},
			"hero": {
				"headline": "Stop zooming in just to nudge something.",
				"sub": `Hold a key and your pointer switches to a lower gear: the same hand movement now covers a quarter of the
					distance. Place the exact node, the exact handle, the exact keyframe without leaving the zoom level you
					are working at — and without reaching for a mouse you didn't bring.`,
				"micro": "{days} usage days, full version. No account, no card.",
				"demo": "Left: zoom in, nudge, zoom back out, check. Right: hold the key, nudge, done.",
			},
			"cta": {
				"download": "Download free trial",
				"downloadFor": "Download free trial — for {platform}",
				"buy": "Buy — {price, number, ::currency/EUR}, one-time",
				"alsoFor": "Also for {platform}",
			},
			// Placeholder labels, kept for slots that have no footage yet
			"media": {
				"clip": "Demo clip — coming soon",
				"still": "Still — coming soon",
				"screenshot": "Screenshot — coming soon",
			},
			"useCases": {
				"title": "What are you working on?",
				"intro": "The problem is the same everywhere: too many targets, too few pixels. Only what sits under the pointer changes.",
				"tabsLabel": "Use cases",
				"video-music": {
					"label": "Video & Music",
					"headline": "The right handle, first try.",
					"body": `<p>Trim, roll, slip and the fade handle all live within a few pixels of the same edge. Slow the
						pointer and take the one you meant, without zooming into the cut and back out again.</p>
						<p>Audio stacks the same way: region edges, fade curves, automation nodes and warp markers all land on the
						same point of the timeline. Get the one you're after with the whole arrangement still in view.</p>`,
					"solves": `<ul>
						<li>Trim, roll and slip zones sharing one clip edge</li>
						<li>Automation nodes and keyframes sitting on top of the clip below them</li>
						<li>Region edges next to the neighbouring region's edge</li>
						</ul>`,
					"demo": "A tight cut in an NLE: the trim handle versus the move zone.",
					"still": "A timeline edge with the trim handle armed.",
				},
				"graphics": {
					"label": "Graphics",
					"headline": "Precision while you see the bigger picture.",
					"body": `<p>Design is judged whole. Whether something sits right depends on the margin on the other
						side and the alignment three elements over, and that judgement needs the whole canvas on screen.
						Placing it exactly needs the opposite.</p>
						<p>So you zoom in, nudge, zoom out to see whether it worked, zoom back in to correct it. Most
						people have done it for so long that it no longer registers as a cost. Hold your key instead and
						the same hand movement covers a quarter of the distance: you place it to the pixel at the zoom
						level you were already at, and there is nothing to go back and check.</p>`,
					"solves": `<ul>
						<li>Moving one element without losing sight of the rest</li>
						<li>Aligning by eye to something at the far end of the canvas</li>
						<li>Picking one object out of an overlapping stack</li>
						</ul>`,
					"demo": "Placing an element exactly, with the whole canvas still on screen.",
					"still": "A canvas at working zoom, with one element being placed.",
				},
				"3d": {
					"label": "3D",
					"headline": "The snap point you meant.",
					"body": `<p>Endpoint, midpoint, centre and intersection cluster inside a handful of pixels. Slow the pointer
						and the right one arms — no orbiting and zooming just to disambiguate.</p>
						<p>Snapping isn't what's failing you here. Snapping is what makes the result exact. What's failing you is
						telling it which of the four candidates you meant.</p>`,
					"solves": `<ul>
						<li>Snap candidates competing for one pointer position</li>
						<li>Gizmo axis handles that meet at the origin</li>
						<li>Selecting an edge instead of the face behind it</li>
						</ul>`,
					"demo": "A 3D scene: arming the intended snap among clustered candidates.",
					"still": "Four snap candidates inside a few pixels.",
				},
			},
			// The laptop and trackpad case – its own section, because it is the case we lead on
			"trackpad": {
				"title": "No mouse. No desk. Still has to be exact.",
				"body": `<p>A trackpad has about ten centimetres of travel to cover a whole display, so the pointer has to
					move fast. Fine control isn't poor because you set it up wrong — the geometry decides for you.</p>
					<p>At a desk you would reach for a mouse, or drop the sensitivity and sweep a bigger area. On a tray
					table, a train seat or a hotel bed, neither is available. Holding a key is: the same swipe covers a
					quarter of the distance, and the edge stops sliding out from under you.</p>
					<p>It works the same way for a trackball, a mousepad, or any desk too small to sweep across.</p>`,
				"demo": "Placing an object exactly, on a trackpad, at full speed and slowed down.",
			},
			"problem": {
				"title": "Precision and overview shouldn't be a trade-off.",
				"body": `<p>A timeline edge is stacked with targets a few pixels apart — move here, trim two pixels to the left,
					roll at the boundary, fade at the corner, a keyframe just above. Each one arms a different tool.</p>
					<p>Snapping isn't the problem. Snapping is what you want — it's what makes the result land exactly on the
					frame. The problem is hitting the right few pixels so the right tool arms and the right target wins.</p>
					<p>So you zoom in. Now you can be precise — but the rest of the picture is gone, so you can't tell whether
					the edit is right in context. You zoom out to check. It's off. Zoom back in.</p>
					<p>The time that costs is real, and it isn't the worst of it. The worst of it is that precision and overview
					have become mutually exclusive, and you spend the day ping-ponging between them.</p>`,
				"demo": "The same edit twice: zoomed in and back out, versus done in one pass.",
			},
			"howItWorks": {
				"title": "A gearbox for your pointer.",
				"body": `<p>Hold your key and the pointer switches to a lower gear: the same hand movement now covers a quarter of
					the distance. Like a bike on a hill, you trade ground covered for control — adjustable from barely
					damped to a crawl. The pixels don't move. Your hand just covers fewer of them, so every hover zone is
					effectively four times further apart, and your zoom level never changes.</p>
					<p>Let go, and you're back to full speed.</p>
					<p>It sits in the menu bar or the tray and applies everywhere at once — it isn't a plugin for one
					application. And it scales pointer movement itself, so it doesn't care whether a mouse, a trackpad, a
					trackball or a pen produced it.</p>`,
				"keyLine": "Any key or combination you like, picked when you set it up.",
				"modes": {
					// Kept in English: these are the labels the app's own settings use
					"hold": { "name": "Hold", "text": "Slow while the key is down. The one most people use." },
					"toggle": { "name": "Toggle", "text": "Press once to slow, press again to go back." },
					"inverted": { "name": "Inverted", "text": "Slow all the time, hold to go fast. The one to pick for tremor or fatigue." },
				},
			},
			// The alternatives people actually use today, and why each one falls short
			"workarounds": {
				"title": "What you're doing instead right now",
				"items": {
					"zoomCycle": {
						"title": "Zoom in, edit, zoom out",
						"text": `It works, but it makes precision and overview mutually exclusive, dozens of times an hour.
							Switch to a lower gear instead — a quarter of the distance for the same movement — and the view never
							moves.`,
					},
					"arrowNudge": {
						"title": "Nudging with the arrow keys",
						"text": `Discrete steps, a different shortcut in every application, and your hand has to leave the
							pointer to reach them. SpeedSwitch is continuous, the same everywhere, and your hand stays where it was.`,
					},
					"lowerSensitivity": {
						"title": "Turning the sensitivity down",
						"text": `Then everything is slow all day, including the ninety percent of the time you only want to
							cross the screen. SpeedSwitch is slow while you hold it and normal the rest of the time.`,
					},
					"buyHardware": {
						"title": "“Just buy a mouse”",
						"text": `Useless advice on a tray table, and no help to a trackpad, a trackball or a pen. SpeedSwitch works
							with whatever is already under your hand.`,
					},
				},
			},
			// Said plainly and once, so nobody has to find out the hard way
			"limits": {
				"title": "What it doesn't do",
				"items": {
					"games": {
						"title": "It won't help your aim",
						"text": `SpeedSwitch adjusts the system pointer, so it has no effect in games that read the mouse through
							raw input — which is most of the competitive ones. It is built for tools, not for games.`,
					},
					"tremor": {
						"title": "It isn't tremor-filtering software",
						"text": `Scaling movement down scales a tremor down with it, and Inverted mode suits that well. But it
							scales everything uniformly — it doesn't separate intent from shake the way dedicated tremor
							software does.`,
					},
					"permission": {
						"title": "macOS will ask for Accessibility permission",
						"text": `Watching pointer movement system-wide requires it — the same permission any window manager or
							shortcut utility asks for. You grant it once. It is also why this cannot be a Mac App Store app.`,
					},
				},
			},
			"pen": {
				"title": "Especially good with a pen.",
				"body": `<p>A pen is direct, not precise. It puts the pointer exactly where you point — but “where you point” is
					bounded by your hand, and by how much screen each millimetre of tablet covers. At 100% zoom, that isn't
					enough to land on the right pixel.</p>
					<p>SpeedSwitch trades the one thing you don't need in that moment — directness — for the one you do. And
					unlike a mouse user, you can't buy your way out of this with a sensitivity button.</p>`,
				"demo": "Pen on a tablet: the same small target, at full speed and slowed down.",
			},
			// Shown on /welcome, right before macOS puts the prompt in front of them
			"permission": {
				"title": "Why it asks for Accessibility permission",
				"body": `<p>SpeedSwitch works by watching pointer movement at the system level and scaling it while your key
					is held. On macOS, that requires Accessibility permission — the same one any window manager or shortcut
					utility needs. You grant it once, in System Settings.</p>
					<p>SpeedSwitch does not read what you type, does not record your screen, and does not send your input
					anywhere.</p>`,
				"screenshot": "System Settings → Privacy & Security → Accessibility, with SpeedSwitch enabled.",
			},
			"privacy": {
				"title": "We value privacy — so we protect yours",
				"intro": `That is how every Zentru Systems product is built, and SpeedSwitch is no exception. It watches
					pointer movement to do its job and that is where it ends: it does not read what you type, does not record
					your screen, and does not send your input anywhere.`,
				"analytics": `What we do collect is anonymous product analytics — app launches, whether the key
					actually got used, which settings people change. No account, no personal data, no device
					fingerprint, no tracking across sites. It tells us whether the app is working for people, and
					nothing else.`,
				"controlBeforeLink": "You can turn it off completely in Settings. The full detail is in our ",
				"controlLinkLabel": "privacy policy",
				"controlAfterLink": ".",
			},
			"pricing": {
				"title": "{price, number, ::currency/EUR}. Once.",
				"items": {
					"trial": "{days} usage days — only the days you use it count, full version, no card, no account",
					"platforms": "{macOs}+ and {windows}+ in a single licence",
					"machines": "Up to {machines} machines",
					"updates": "Free updates",
					"refund": "{days}-day refund, just email",
				},
				"anchor": "Introductory price. The regular price is {regular, number, ::currency/EUR precision-integer}.",
				"note": `If you need this for a tremor or motor-control reason and {price, number, ::currency/EUR} is a barrier, email us and we'll send
					you a licence.`,
			},
			"faq": {
				"title": "Questions",
				"items": {
					"trackpad": {
						"question": "Does it work on a laptop trackpad?",
						"answer": `Yes, and that is the case it was built for. A trackpad has to cover a whole display with a
							few centimetres of travel, so fine control is poor by construction — and unlike a mouse there is no
							sensitivity button or bigger desk to fall back on. Scrolling, pinch-zoom and swipes are left alone.`,
					},
					"fineAdjust": {
						"question": "Doesn't my editor already have a fine-adjust modifier?",
						"answer": `Modifier keys refine a value once you've already grabbed something. They don't help you grab
							the right thing in the first place. SpeedSwitch works before the click, in every app — including
							plugin interfaces that never implemented a fine mode at all.`,
					},
					"dpiButton": {
						"question": "Isn't this what the DPI button on a gaming mouse does?",
						"answer": `Same idea, but it is tied to one device, it's a mode you have to remember to switch back out
							of, and it does nothing for a trackpad or a pen tablet — which is exactly where the problem is
							worst. It also does nothing about pointer acceleration: your system still stretches a quick
							movement and compresses a slow one, so the same hand movement doesn't reliably cover the same
							distance no matter which DPI step you picked. This is momentary, in software, and works with
							whatever you already use.`,
					},
					"tablet": {
						"question": "Does it work with a drawing tablet?",
						"answer": "Yes. A pen is direct but not precise — SpeedSwitch is the missing half.",
					},
					"usageDays": {
						"question": "How does the trial count down?",
						"answer": `In usage days, not calendar days. A day only counts once you actually use it — leave it
							untouched for a week and the trial doesn't move. What you get is days of real work, not a countdown
							that runs out while you're busy with something else.`,
					},
					"apps": {
						"question": "Which apps does it work in?",
						"answer": `All of them. It operates below the application layer, so it doesn't need to know anything
							about the software you're using.`,
					},
					"appStore": {
						"question": "Is it on the Mac App Store?",
						"answer": `No. The Accessibility permission SpeedSwitch needs isn't available to sandboxed App Store
							apps, so it's sold directly.`,
					},
					"linux": {
						"question": "Linux?",
						"answer": `Not yet — whether it happens depends on how many people want it. Put your name down and
							we'll let you know if it does.`,
					},
				},
			},
			// Signing up for a Linux version, inside the FAQ answer that says there isn't one
			"linuxInterest": {
				"pitch": "I'd be interested in a Linux version for {price, number, ::currency/EUR}",
				"action": "Put me down",
				"success": "Noted. We'll email you if a Linux version happens.",
				"alreadySignedUp": "You were already on the list — noted again anyway.",
				"error": "That didn't go through. Try again in a moment.",
			},
			"finalCta": {
				"title": "Keep your zoom level. Hit the target anyway.",
				"micro": "{days} usage days, full version. {macOs}+ and {windows}+.",
			},
			// Opened by the app on first launch, before macOS shows the permission prompt
			"welcome": {
				"metaTitle": "Welcome to SpeedSwitch",
				"metaDescription": "Getting started with SpeedSwitch, and why it asks for Accessibility permission.",
				"title": "SpeedSwitch is installed.",
				"intro": {
					"macos": "One permission and you're set. Here's what macOS is about to ask you, and why.",
					"windows": "You're set. Here's how to get the feel of it in the next minute.",
				},
				"steps": {
					"permission": {
						"title": "macOS will ask for Accessibility",
						"text": `SpeedSwitch scales pointer movement while your key is held, which means watching that movement
							at the system level. macOS gates that behind Accessibility — the same permission every window
							manager and shortcut tool asks for.`,
					},
					"grant": {
						"title": "Grant it once, in System Settings",
						"text": `System Settings → Privacy & Security → Accessibility, then switch SpeedSwitch on. There is
							nothing else to set up.`,
					},
					"tryIt": {
						"title": "Try it on something small",
						"text": `Open whatever you work in, find a handle or an edge you normally zoom in for, and hold your
							key as you approach it. That is the whole product.`,
					},
					"customise": {
						"title": "Make it yours",
						"text": `Change the key, the amount of slowdown, or the mode in Settings. The defaults are a starting
							point, not a recommendation.`,
					},
				},
				"reassurance": `SpeedSwitch does not read what you type, does not record your screen, and does not send your
					input anywhere.`,
				"trialNote": "Your trial is running — {days} usage days, full version, no account, no card.",
				"manualClaim": "Didn't the app come back to the front? Open SpeedSwitch",
			},
		},
		// /products/tape-player, linked from /services and the products overview
		"tapePlayer": {
			"meta": {
				"title": "Tape Player — an 80s cassette deck for your Mac",
				"description": `Whatever is playing on your Mac, as a cassette deck: moving reels, VU meters measured from the actual
					audio, and tape emulation if you want it. With Tape Player FX for music production.`,
			},
			"hero": {
				"headline": "An 80s cassette deck for your Mac desktop.",
				"sub": `It reads whatever is playing — Apple Music, Spotify, a browser tab, anything that reports to macOS — and
					plays it as a tape, with moving reels, VU meters and a glowing display.`,
				"image": "Tape Player: a cassette deck window playing Autumn Leaves, with reels, VU meters and a spectrum analyser",
			},
			"download": "Download for {platform}",
			"requirements": "macOS 10.15 or later. The measured meters and tape emulation need macOS 14.2.",
			"features": {
				"anyPlayer": {
					"title": "Any player",
					"text": "Whatever macOS knows is playing. Play, pause, next and previous go straight back to the player.",
				},
				"measured": {
					"title": "Meters that measure",
					"text": `Switch on the live analyser and the VU meters and the spectrum are measured from the actual audio, with
						needles that rise and overshoot like real ones.`,
				},
				"emulation": {
					"title": "Tape emulation",
					"text": `Runs the player's audio through the deck if you like — wow and flutter, saturation, hiss — so the tape
						colours what you hear. It adds about 25 ms, so a video's lip sync drifts slightly.`,
				},
				"spool": {
					"title": "Spool to seek",
					"text": "Drag across the cassette window and the reels spool with you.",
				},
			},
			"layout": "Six modules to reorder or switch off, three colourways, and a window that floats on top or sits on the desktop.",
			"fx": {
				"title": "Tape Player FX",
				"text": `<p>True to the soul tape emulation, not only in sound, but also interaction and noise. Built for use and
					music production.</p>
					<p>Five tape types from worn to metal, five machine eras, wobble, flutter, hiss and saturation, with compare
					and level match to hear exactly what it does.</p>`,
				"images": {
					"dark": "Tape Player FX in its dark skin: a cassette, tape types, and the character and master controls",
					"platinum": "Tape Player FX in its light Platinum skin",
				},
			},
		},
		// /products/photos-relinker, linked from /services only
		"photosRelinker": {
			"meta": {
				"title": "Photos Relinker — fix your Photos library after moving the originals",
				"description": `Moved your photos to a NAS or an external drive, and now your Photos library is full of errors?
					Photos Relinker points it at the new location in minutes, with the metadata intact.`,
			},
			"hero": {
				"headline": "Moved your photos? Relink them all at once.",
				"sub": `Photos can keep your originals outside its library. Move them to a NAS or an external drive, and the
					whole library fills with errors. Photos Relinker points it at their new location: a thousand photos and
					videos in a couple of minutes, with their metadata intact. No new library, no relinking one by one.`,
			},
			"download": "Download for {platform}",
			"requirements": "macOS 14 or later.",
			"steps": {
				"choose": {
					"title": "Choose the library and the folder",
					"text": "Drop your library and the folder the originals are in now onto the window.",
				},
				"scan": {
					"title": "Scan",
					"text": "It looks for every missing original in that folder. Scanning only reads, so Photos can stay open.",
				},
				"relink": {
					"title": "Relink",
					"text": "For this, Photos and its background services have to be closed. The app can quit them for you.",
				},
			},
			"screenshot": "Photos Relinker: a library and a folder chosen, and the missing originals it found",
		},
		"DialApp": {
			"sectionSummary": `Get a hold of your windows on macOS.
			<br></br>
			Switch the windows like Tony.<br></br>
			Press the shortcut, move the mouse, let go, window switched!.`,
			// TODO: Get the gaming aspect in there, "Windowswitching like gaming", "switch windows with like Tony Stark"
			"headsection": {
				"whatItIs": "Window switching, productive with emotions",
				"reason": "No empty travels with your cursor, the menu is always <accent>where you are</accent>.",
			},
			"earlyAccess": {
				"getEarlyAccess": "Get early access to DialApp",
				"signupEarlyAccess-action": "Sign up for the early access",
			},
			"section2": {
				"title": "Why DialApp?",
				"content": `<maxWidth>Your cursor stays at the middle of the screen, ready for the next window, without having to move it to the edge or even another screen,
						only for the dock to stay hidden until it pops up for a second, before giving up on you again. Save your energy for what you really want to do.<br></br></maxWidth>
						<maxWidth>DialApp solves this issue by showing a radial menu, as seen in Sci-Fi and Games, showing all your open windows.<br></br></maxWidth>
						<maxWidth>"Ha I can do that with Cmd+Tab already!" you might say, but try switching between multiple Finder windows...DialApp can do that<br></br></maxWidth>
						<maxWidth>Who is DialApp for? – Anyone working with a Mac and wishing it had a better way to switch windows than to stack them.</maxWidth>`
				// TODO: Add gif/video of DialApp showing multiple Finder windows.
			},
			"section3": {
				"title": "Features",
				"content": `<maxWidth>
					DialApp is fast, it is simple and is set up in two minutes.<br></br>
					</maxWidth>
					<ul>
					<li><maxWidth>Customizable global keyboard shortcut.</maxWidth></li>
					<li><maxWidth>Resource efficient, it won't slow your Mac down, no matter how old.</maxWidth></li>
					<li><maxWidth>Satisfying to use, customizable to your liking.</maxWidth></li>
					</ul>`
			},
			"terms": {
				"headline": "Terms and Conditions",
				"lastUpdate": "Last updated: July 18, 2026",
				"terms": `<p>Welcome to DialApp. These Terms and Conditions ("Terms") govern your use of our macOS application (the "App") and our associated web checkout services (the "Service"), operated by <b>Zentru Systems e.U.</b> ("we", "us", or "our").</p>
					<p>By accessing or using our App and Service, you agree to be bound by these Terms. If you disagree with any part of the terms, you may not access the Service.</p>
					<hr></hr>
					<br></br>
					<h3>1. Eligibility and Account</h3>
					<p>To use our Service, you must be at least 16 years old (or the minimum age of digital consent in your jurisdiction). If you are under the legal age to form a binding contract, you represent that your parent or legal guardian has reviewed and agreed to these Terms on your behalf.</p>
					<p>You are responsible for maintaining the confidentiality of any account credentials used to access the Service and for restricting access to your macOS device.</p>
					<br></br>
					<h3>2. Subscriptions, Fees, and Payments</h3>
					<p>Our Service offers premium features via paid subscriptions or one-time purchases ("Paid Services").</p>
					<ul>
							<li><p><strong>Billing Engine:</strong> Payments are processed via our third-party billing provider, RevenueCat Billing (utilizing Stripe as the underlying gateway). By initiating a purchase, you agree to provide accurate payment information and authorize recurring charges if applicable.</p></li>
							<li><p><strong>Automatic Renewal:</strong> Subscription plans automatically renew at the end of each billing cycle unless cancelled before the renewal date through your customer portal.</p></li>
							<li><p><strong>Price Changes:</strong> We reserve the right to modify subscription fees. Any price changes will be communicated in advance, giving you the opportunity to cancel before the change takes effect.</p></li>
					</ul>
					<br></br>
					<h3>3. EU Right of Withdrawal (Compliance Statement)</h3>
					<p>If you are a consumer residing in the European Union or European Economic Area (EEA), you generally have the right to withdraw from a digital purchase within 14 days without giving a reason under EU consumer law.</p>
					<p><strong>Explicit Consent and Waiver:</strong> By purchasing a digital product or subscription through our Service and requesting immediate activation of the App’s premium features, you explicitly request the immediate performance of the contract. You acknowledge and agree that <strong>you lose your 14-day right of withdrawal</strong> once the digital content access is provisioned to your account via the RevenueCat system.</p>
					<br></br>
					<h3>4. License and Intellectual Property</h3>
					<p>We grant you a limited, non-exclusive, non-transferable, revocable license to download, install, and use the App on compatible macOS devices strictly in accordance with these Terms.</p>
					<p>All intellectual property rights in the App, including but not limited to source code, user interface designs, visual designs, assets, and logos, are the exclusive property of <b>Zentru Systems e.U.</b>. You may not reverse engineer, decompile, or modify the App.</p>
					<br></br>
					<h3>5. Acceptable Use</h3>
					<p>You agree not to use the App or Service for any unlawful purpose, to disrupt the security or performance of our systems, or to attempt unauthorized access to our billing data or other users' profiles.</p>
					<br></br>
					<h3>6. Privacy and Data Protection</h3>
					<p>Your privacy is important to us. Our collection and processing of your personal data—including transaction identifiers processed via RevenueCat Billing—are governed strictly by our <strong>Privacy Policy</strong>, which complies with the General Data Protection Regulation (GDPR). Please review our Privacy Policy to understand your rights regarding data access, erasure, and portability.</p>
					<br></br>
					<h3>7. Disclaimer of Warranties</h3>
					<p>The App and Service are provided on an "AS IS" and "AS AVAILABLE" basis without warranties of any kind, either express or implied, including but not limited to the implied warranties of merchantability, fitness for a particular purpose, or non-infringement. We do not warrant that the App will be completely error-free or uninterrupted.</p>
					<br></br>
					<h3>8. Limitation of Liability</h3>
					<p>To the maximum extent permitted by applicable law, <b>Zentru Systems e.U.</b> shall not be liable for any indirect, incidental, special, consequential, or punitive damages, including loss of profits, data, or goodwill, arising out of your use or inability to use the App.</p>
					<br></br>
					<h3>9. Termination</h3>
					<p>We reserve the right to terminate or suspend your access to the Paid Services or the App immediately, without prior notice or liability, if you breach these Terms.</p>
					<br></br>
					<h3>10. Governing Law and Jurisdiction</h3>
					<p>These Terms shall be governed and construed in accordance with the laws of Austria, without regard to its conflict of law provisions.</p>
					<p>Any disputes arising under or in connection with these Terms shall be subject to the exclusive jurisdiction of the courts located in Klagenfurt, Austria.</p>
					<br></br>
					<h3>11. Contact Us</h3>
					<p>If you have any questions about these Terms, please contact us at:</p>
					<p>Email: <mailLink>service@zentru.systems</mailLink></p>`
			},
			"privacyPolicy": {
				"headline": "Privacy Policy",
				"lastUpdate": "July 18, 2026",
				"policy": `<p>This Privacy Policy explains how <b>Zentru Systems e.U.</b> ("we", "us", or "our") collects, uses, and protects your personal data when you use our macOS application (the "App") and our associated web checkout services (the "Service").</p>
					<p>We are committed to processing your data in compliance with the General Data Protection Regulation (GDPR) and other applicable data protection laws.</p>
					<hr></hr>
					<br></br>
					<h3>1. Data Controller</h3>
					<p>For the purpose of the GDPR, the data controller is:</p>
					<p>
							<b>Zentru Systems e.U.</b><br></br>
							Laurenzgasse 13/11<br></br>
							Austria<br></br>
							Email: <mailLink>service@zentru.systems</mailLink>
					</p>
					<br></br>
					<h3>2. Data Stored Locally on Your Device</h3>
					<p>We strongly believe in data minimization. Any data you knowingly create inside the App—including your application settings, preferences, and local configurations—is stored <b>strictly locally on your macOS device</b>.</p>
					<ul>
							<li><p>This data never leaves your machine.</p></li>
							<li><p>We do not operate external application servers, databases, or cloud syncing mechanisms to store your configuration data.</p></li>
					</ul>
					<br></br>
					<h3>3. Data Collected Externally (RevenueCat Billing & Analytics)</h3>
					<p>The only data collected externally is transaction and performance data managed by our third-party infrastructure partner, <b>RevenueCat, Inc.</b> (which utilizes <b>Stripe, Inc.</b> as the underlying payment gateway). This occurs when you interact with our web checkout or activate premium features.</p>
					<br></br>
					<h4>A. RevenueCat Billing (Transaction Data)</h4>
					<p>When you subscribe or make a purchase, the following information is processed:</p>
					<ul>
							<li><p><b>Identifiers:</b> Email address (required to generate your receipt and access your billing customer portal) and an alphanumeric App User ID generated by the App.</p></li>
							<li><p><b>Payment Data:</b> Subscription status, purchase history, transaction dates, and country/zip code. <em>Note: Full credit card numbers are handled directly by Stripe and are never visible to or stored by us.</em></p></li>
							<li><p><b>Legal Basis under GDPR:</b> Art. 6(1)(b) GDPR – Performance of a contract (necessary to process your payment and deliver the premium features you purchased).</p></li>
					</ul>
					<br></br>
					<h4>B. RevenueCat Analytics</h4>
					<p>To ensure system stability, analyze conversion flows, and prevent fraudulent subscription usage, we utilize RevenueCat's analytics tools.</p>
					<ul>
							<li><p><b>Data Processed:</b> Device characteristics (macOS version, hardware model), coarse geographic location derived from IP address (country level), and purchase lifecycle events (e.g., trial starts, renewals, cancellations).</p></li>
							<li><p><b>Legal Basis under GDPR:</b> Art. 6(1)(f) GDPR – Legitimate interests (our operational interest in optimizing our commercial service, debugging product failures, and maintaining app security).</p></li>
					</ul>
					<br></br>
					<h3>4. Third-Party Data Processors</h3>
					<p>We share the minimum required data with the following processors to operate our billing architecture:</p>
					<ul>
							<li><p><b>RevenueCat, Inc.</b> (Data infrastructure provider located in the USA). Data transfers to the US are secured via standard contractual clauses (SCCs) or verified frameworks approved by the European Commission.</p></li>
							<li><p><b>Stripe, Inc.</b> (Payment gateway provider). Handles direct financial processing under strict PCI-DSS security standards.</p></li>
					</ul>
					<br></br>
					<h3>5. Data Retention</h3>
					<ul>
							<li><p><b>Local Data:</b> Remains on your device until you delete the App or clean your local application support directories.</p></li>
							<li><p><b>Billing Data:</b> Transaction records stored by RevenueCat are retained as long as your subscription is active, and subsequently archived for the duration required to fulfill local statutory tax, accounting, and legal audit obligations (typically up to 7 years depending on jurisdiction).</p></li>
					</ul>
					<br></br>
					<h3>6. Your Rights Under the GDPR</h3>
					<p>If you are a resident of the EU/EEA, you possess the following rights regarding your personal data:</p>
					<ul>
							<li><p><b>Right of Access:</b> You can request a copy of the billing data linked to your account.</p></li>
							<li><p><b>Right to Rectification:</b> You can update your billing details via the self-service customer portal.</p></li>
							<li><p><b>Right to Erasure ("Right to be Forgotten"):</b> You can request the deletion of your billing profile, subject to statutory retention limits.</p></li>
							<li><p><b>Right to Data Portability:</b> You can request your transaction data in a structured, machine-readable format.</p></li>
							<li><p><b>Right to Object:</b> You can object to data processing executed under our legitimate interests.</p></li>
					</ul>
					<p>To exercise any of these rights, please contact us at <mailLink>service@zentru.systems</mailLink>. You also retain the right to lodge a formal complaint with your local Data Protection Authority.</p>
					<br></br>
					<h3>7. Changes to This Policy</h3>
					<p>We reserve the right to modify this Privacy Policy at any time. Any changes will be published directly on this page with an updated "Last Updated" timestamp.</p>`
			}
		},
	},
	"Main": {
		"because1": "Because we want customers to be treated well.",
		"because2": "Because we care about good design.",
		"because3": "Because we <span>love</span> really good.",

		"weBelieve": `We believe that whatever we do, we should do it really good.<br></br>
			We believe this, because we strive for the thoughtfulness and sustainable design of the past.<br></br>
			<br></br>
			Just think of all the timeless designs we got – that’s what we love.<br></br>
			<span>{quoteer, select, us {As we put it} other {As {quoteer} put it}}</span>`,
		"timelessStark": "Timeless design is the only design that can be sustainable and the only design we should focus on",
		"timelessWe": "No unnecessary features, no compromises—just well-executed systems that do exactly what they should, nothing more, nothing less.",

		"weFocusOn": `We focus on what you feel, not how we deliver that feeling, just making sure you get more of it.<br></br>
							<br></br>
							The undescribable feeling of using a product that is <i>really good</i>.`,

		// The About section at the end of /about. Anchored at #about, linked from the footer.
		"about": {
			"title": "About me",
			"body": `<p>I am Felix, a developer, musician, design lover and a person that loves to make things
				happen.</p>
				<p>To me doing cool things with cool people is the best I can do.</p>
				<p>And while doing that I like to do things "really good", to me that means that I always think about
				what would be a good balance to achieve the goals we set, how people will use my products, and what would
				be the best choice, not for me and my company, but for everyone.</p>`,
			"findMe": "You can find me and Zentru Systems on LinkedIn and GitHub:",
			// Names the row each set of icons belongs to – the icons alone cannot say whose they are
			"mineLabel": "Me",
			"zentruLabel": "Zentru Systems",
			"closing": `<p>If you ever need any support, you can reach me there or via
				<mailLink>service@zentru.systems</mailLink></p>`,
		},
	},
	"Fields": {
		"digitalExperiences": {
			"name": "Digital Experiences",
			"subline": "Useful, beautiful, emotional – an experience",
			"headline-p1": "We can help you making your ",
			"headline-p2/1": "product",
			"headline-p2/2": "project",
			"headline-p3": "an <span>experience</span>.",
			"text1":
				`<p>To make customers feel what you mean.</p>
						<br></br>
						<br></br>
						<p>Our expertise contains: User interface design, Sonic design, Scoring and Music production</p>
						<br></br>
						<br></br>
						<p>Physical soul for the digital world.</p>
						<p>Many things we love are in the physical world, we want to provide that character and soul for digital things as well</p>`,
			"ui": {
				"headline": "User Interfaces",
				"text": `<p>Apps, Websites and Game interfaces, designed to solve problems, designed to be an experience.</p>`,
			},
			"sonicDesign": {
				"headline": "Sonic design",
				"text":
					`<p>We make sound effects, sweeping soundscapes and music in harmony to convey the right feelings.
						<br></br>
						<br></br>
						Video scores for film, animation and advertising
					</p>`,
			},
			"reference": {
				"headline": "Reference: Tape Player",
				"text": `<p>True to the soul tape emulation, not only in sound, but also interaction and noise. Built for use and
					music production.</p>`,
				"images": {
					"player": "Tape Player: a cassette deck window playing Autumn Leaves, with reels, VU meters and a spectrum analyser",
					"fx": "Tape Player FX in its dark skin: a cassette, tape types, and the character and master controls",
					"fxPlatinum": "Tape Player FX in its light Platinum skin",
				},
			},
		},
		// /project-management – the page has one job: a booked strategy call
		"projectBootstrap": {
			// The card on /fields
			"name": "Project Management",
			"subline": "On budget, on time, fewer meetings",
			"meta": {
				"title": "Project Management for AI and Software Startups | Zentru Systems",
				// Search results cut this off at ~160 characters
				"description": "We get AI and software startups from idea or prototype to production: requirements, architecture, timeline and execution, with one weekly update.",
			},
			// Not shown on the page: llms.txt and the structured data
			"seo": {
				"summary": `We help AI and software startups get their ideas and prototypes to production, time- and
					cost-efficiently, by extracting requirements, architecture and timeline, then managing execution and team
					decisions end to end – with one weekly decision and progress update and everything else handled, so they can
					focus on the important parts.`,
				"audience": "AI and software startups",
				"area": `In person in Vienna and across Austria, remote everywhere else. We know the DACH region and the EU
					best, and work with clients anywhere.`,
				"links": "Links",
				"page": "The full page",
				"otherLanguage": "Deutsche Version",
				"email": "Email",
			},
			"hero": {
				// <audience> is left out on a phone, where the headline right below already says it
				"eyebrow": "Project Management<audience> · for AI and software startups</audience>",
				"headline": "We manage software projects for AI and software startups, on budget and on time.",
				"sub": `We get your idea or prototype to production, time- and cost-efficiently: we work out the requirements,
					the architecture and the timeline, then manage execution and team decisions end to end. You get one weekly
					decision and progress update, everything else is handled, so you can focus on the important parts.
					Explained in plain text throughout.`,
				"note": "Free and without obligation. You get a short assessment of your project.",
			},
			// The one conversion action on the page – the same words wherever it appears
			"cta": {
				"label": "Book a Free Strategy Call",
			},
			"proof": {
				"label": "Recent work",
				"items": {
					"forecasting": {
						"title": "Forecasting platform",
						"text": "Bayesian regression with a Monte Carlo roll-up",
					},
					"marketData": {
						"title": "AI news filtering",
						"text": "Market news weighed and filtered by AI, live from the FastMarkets API",
					},
					"documents": {
						"title": "AI document extraction",
						"text": "Report data from PDF, Word, Excel and CSV",
					},
					"jobs": {
						"title": "Job intake",
						"text": "From email into Google Sheets and a custom job system",
					},
				},
			},
			"problem": {
				"title": "A good idea isn't a project yet.",
				"intro": `You have an idea, maybe a prototype an AI tool built for you. What is missing is everything
					between that and a team that delivers: the tools, the structure, the order of work, and the people.`,
				"items": {
					"tools": {
						"title": "Paying for the wrong tools",
						"text": "Too many subscriptions, or the expensive ones, and tools that do not talk to each other.",
					},
					"outsourcing": {
						"title": "Built the way that suits them",
						"text": `An external team builds the way that is easiest for them. Without a plan of your own you
							cannot tell whether that is best for you.`,
					},
					"plan": {
						"title": "No plan to steer by",
						"text": `Without milestones and work packages nobody can say whether the project is on track, until
							it is over budget.`,
					},
				},
			},
			"outcomes": {
				"title": "Lower costs, fewer worries, and your time back.",
				"items": {
					"tools": {
						"title": "You only pay for tools you use",
						"text": "The right tools, sized for your business. No stack of subscriptions nobody opens.",
					},
					"structure": {
						"title": "Nothing gets built twice",
						"text": "One architecture up front, so the parts fit together instead of being rebuilt later.",
					},
					"budget": {
						"title": "No surprises in budget or timeline",
						"text": `A timeline and a budget to steer by, issues handled as they come up, and tech and hiring
							decisions explained before you commit money to them.`,
					},
					"meetings": {
						"title": "Your week back",
						"text": `We run the day-to-day. One weekly check-in and a status report, so your hours go into your
							product and your customers.`,
					},
				},
				"evidence": `This freed two of the clients below to take on more work: one runs parallel projects and has won
					new clients, the other takes on more jobs with an error rate close to zero.`,
			},
			"solution": {
				"title": "One person between your business and your tech.",
				"intro": `<p>We manage your project from the initial idea to the finished product, including its structure,
					tools, consulting, hiring support and day-to-day operations. And we translate between business and tech,
					so a misunderstanding doesn't turn into weeks of rework.</p>
					<p>Our expertise combines hands-on experience in software development with an academic education, so
					our work rests on both practice and theory.</p>`,
				"estimate": "We solve about 95% of the issues that come up without you having to do anything.",
				"ctaLine": "Get on a call, get your assessment, and start cutting time and cost.",
				"portraitAlt": "Felix, who runs Zentru Systems",
				"stagesTitle": "How a project comes together",
				"ongoing": "Ongoing",
				"stages": {
					"assess": {
						"title": "Assess",
						"text": "Where your idea or prototype stands, and what is missing.",
					},
					"architecture": {
						"title": "Structure",
						"text": "One system architecture, so every part fits together.",
					},
					"tools": {
						"title": "Tools",
						"text": "Select, set up and connect the tools the project needs.",
					},
					"onboarding": {
						"title": "Onboarding",
						"text": "You and your team learn every tool that is new to you.",
					},
					"manage": {
						"title": "Manage",
						"text": "Issues, tasks, requirements, hires and meetings, handled continuously.",
					},
				},
			},
			"cases": {
				"title": "Results from real projects",
				"intro": "Two we bootstrapped and managed, one we built.",
				// On the one case that was built, not managed – so nobody reads the other two into it
				"implementationTag": "Implementation",
				"labels": {
					"challenge": "The situation",
					"work": "What we did",
					"result": "The result",
				},
				"items": {
					"forecasting": {
						"title": "A finance forecasting system",
						"challenge": `An AI prototype, a first pilot client and a development team already hired in
							India – but no plan that turned the idea of an advanced forecasting system into a system they could build.`,
						"work": `Set up the project management tools, planned the idea into a system, and created,
							delegated and managed the work with the team. When the forecasting engine put the budget and the
							timeline at risk, we stepped in and built it ourselves.`,
						"result": "The client was freed up to run parallel projects and win new clients.",
					},
					"jobs": {
						"title": "Job extraction from email",
						"challenge": "Job orders arrived by email and were moved into the job system by hand: slow and error-prone.",
						"work": "A system that extracts jobs from incoming email into Google Sheets and a custom job system.",
						"result": `More jobs taken on, errors practically at zero, and time to handle special jobs
							personally, which improved retention and satisfaction.`,
					},
					"crm": {
						"title": "Integrations for a CRM platform",
						"challenge": `A platform that takes customers from first contact to conversion and on down the
							funnel needed Outreach and PersistIQ integrated, and the funnel made visible.`,
						"work": "Built and tested the Outreach and PersistIQ integrations and the funnel visualization.",
						"result": "The core visualization funnel is used and brings value to every of their customers, which increased customer retention.",
					},
				},
			},
			"process": {
				"title": "How it works",
				"steps": {
					"call": {
						"title": "Book a strategy call",
						"text": "We talk about your project, what it should achieve and where it is stuck.",
					},
					"plan": {
						"title": "Get an assessment and a plan",
						"text": "We work out the current state and the solutions, then create the timeline and the architecture.",
					},
					"implement": {
						"title": "Tools get implemented",
						"text": "We set up and connect the agreed tools, onboard your team and create the tasks.",
					},
					"manage": {
						"title": "The project gets managed",
						"text": "We run the day-to-day – tasks, issues, hires and costs – with one weekly check-in and a status report.",
					},
				},
			},
			"packages": {
				"title": "What's included",
				"intro": `We manage your project, with one weekly check-in to keep you up to date – setting it
					up and choosing the right tools are part of that.`,
				"caption": "What the package includes",
				"featureLabel": "Included",
				"included": "Included",
				"notIncluded": "Not included",
				"priceLabel": "Pricing",
				"management": {
					"name": "Project Management",
					"summary": "Your project, managed – set-up and tools included.",
					"fit": "With one weekly check-in to keep you up to date.",
					"price": "Setup at a fixed price, then monthly or hourly",
				},
				"rows": {
					"assessment": "Project assessment report",
					"architecture": "System architecture and work packages",
					"timeline": "Timeline and budget to steer by",
					"tools": "The right tools, set up and connected",
					"onboarding": "Onboarding for you and your team",
					"consulting": "Tech and hiring consulting",
					"translation": "One contact who translates between tech and business",
					"dayToDay": "Day-to-day project management",
					"meetings": "One weekly check-in instead of many meetings",
					"reports": "Status reports",
					"issues": "Issue handling and cost control",
				},
			},
			// Plain strings: they also go into the page's structured data
			"faq": {
				"title": "Questions",
				"items": {
					"software": {
						"question": "Will this work with our existing software?",
						"answer": "Yes. We start from the tools you already use and build around them.",
					},
					"knowledge": {
						"question": "Do we need technical knowledge?",
						"answer": "No. We explain everything in plain language. If you do have technical knowledge, all the better.",
					},
					"duration": {
						"question": "How long does implementation take?",
						"answer": `Management is ongoing. Setting the project up, as part of it, usually takes one to two weeks,
							faster if we get the information we need when we need it. Shaping the idea together takes longer.`,
					},
					"consulting": {
						"question": "Is the consulting included?",
						"answer": "Yes. Tech and hiring consulting is part of the management.",
					},
					"handover": {
						"question": "Can others work with the system?",
						"answer": `Yes. We build the setup, and onboard your team on it, so that your managers can step in
							and onboard new hires themselves.`,
					},
					"breaks": {
						"question": "What happens if something stops working?",
						"answer": `You can always reach out to us. With our standard setup we also let you know about problems
							other clients run into, and help you apply the fix.`,
					},
					"smallBusiness": {
						"question": "Is this suitable for an early-stage startup?",
						"answer": `Yes, that is who it is for. A young startup without a large team of its own should still be
							able to build world-class software.`,
					},
					"involvement": {
						"question": "How much involvement is required from our team?",
						"answer": "As much as you want. At the minimum you talk to us only once a week and we do the rest.",
					},
					"pricing": {
						"question": "How is the service priced?",
						"answer": `The setup, up to {weeks} weeks, is a fixed price. Management afterwards is billed monthly
							or by the hour, whichever fits your project better.`,
					},
					"call": {
						"question": "What happens during the call?",
						"answer": `We learn about the project you have in mind, and whether and how we can help best. If we
							work together, we start right away.`,
					},
				},
			},
			"finalCta": {
				"title": "Find out how your project can finish strong.",
				"intro": "In a free strategy call you get:",
				"items": {
					"assessment": "A brief assessment of where your project stands",
					"recommendations": "Practical recommendations on technology and project structure",
					"nextSteps": "Clear next steps, whether you work with us or not",
				},
				"note": "For AI and software startups with a project in mind. Free, no obligation.",
			},
			// The page the booking tool sends people back to
			"booked": {
				"title": "Your call is booked.",
				"intro": "Thank you. The confirmation and the calendar invite are on their way to your inbox.",
				"prepareTitle": "To get the most out of the call",
				"prepare": `<ul>
					<li>A few sentences about your idea, or a link to your prototype</li>
					<li>What the project should achieve, and by when</li>
					<li>The tools and people you already have</li>
				</ul>`,
				"change": "Need to move the call? Use the link in your confirmation email.",
				"back": "Back to Project Management",
			},
		},
		// /development-integrated-design – the same single job as /project-management: a booked strategy call.
		// What both pages say word for word (the button, the case labels, the CRM case, the table labels, the
		// service area) is read from projectBootstrap rather than repeated here.
		"designAgencies": {
			// The tile on /services
			"name": "Development integrated Design",
			"subline": "Development services for design agencies",
			"meta": {
				"title": "Development Services for Design Agencies | Zentru Systems",
				// Search results cut this off at ~160 characters
				"description": "We help design agencies set up and manage development services for more revenue, with a process that follows design and one weekly update.",
			},
			// Not shown on the page: llms.txt and the structured data
			"seo": {
				"summary": `We help design agencies set up and manage their development services for more revenue, using
					design-friendly systems and tools – requiring only one weekly decision and progress update, with
					everything else handled. So they can focus on designing.`,
				"audience": "Design agencies",
				// The link to this page's llms.txt, from the site's own
				"llmsTxt": "This service as llms.txt",
			},
			"hero": {
				// <audience> is left out on a phone, where the headline right below already says it
				"eyebrow": "Development integrated Design<audience> · for design agencies</audience>",
				"headline": "We help design agencies set up and manage their development services.",
				"sub": `For more revenue, from the clients you already design for. Our systems and tools are design
					friendly: the process follows your design process instead of working against it. You get one weekly
					decision and progress update, everything else is handled, so you can focus on designing.`,
				"note": "Free and without obligation. You get a short assessment of how development fits your agency.",
			},
			"proof": {
				"label": "Recent work",
				"items": {
					"finance": {
						"title": "Finance forecasting UI/UX",
						"text": "Ideated, designed and implemented, with animations, colors and design cues",
					},
					"funnel": {
						"title": "Funnel visualization",
						"text": "The core of a CRM platform, of value to every one of its customers",
					},
				},
			},
			"problem": {
				"title": "A design handed off is revenue handed off.",
				"intro": `Your clients need their designs built. When development isn't part of your offer, that part of
					the project goes elsewhere – and offering it yourself takes a process, tools and people that have to be
					in place first.`,
				"items": {
					"handoff": {
						"title": "Revenue that ends at the handoff",
						"text": "The design is done, the build goes to someone else, and the revenue goes with it.",
					},
					"process": {
						"title": "A process that works against design",
						"text": "Development runs on its own terms and processes.",
					},
					"time": {
						"title": "Design, don't code",
						"text": "Coming up with great designs is hard enough, spreading yourself thin between code and design won't help.",
					},
				},
			},
			"outcomes": {
				"title": "More revenue, a process that fits, and your time for design.",
				// On the outcome only Management delivers
				"managementTag": "With Management",
				"items": {
					"revenue": {
						"title": "Development revenue from clients you already have",
						"text": `Your clients' projects don't end at the design: you offer the build too, and the revenue stays
							with you.`,
					},
					"process": {
						"title": "A process that follows design",
						"text": `Design has its own process. Ours follows it instead of working against it, so the translation
							from design to outcome is much better.`,
					},
					"noTeam": {
						"title": "Start without a development team",
						"text": `If you want, we implement your smaller projects ourselves, so you can offer development
							before you have developers.`,
					},
					"time": {
						"title": "Your week back",
						"text": `We run the development day-to-day. One weekly decision and progress update, everything else
							handled, so your hours go into design.`,
					},
				},
				"evidence": `One example from below: the funnel visualization we built for a CRM platform brings value to every
					one of its customers, which increased the platform's customer retention.`,
			},
			"solution": {
				"title": "One person between your design and its development.",
				"intro": `<p>We set up your agency's development services – the structure, the process, the tools and the
					consulting – around the way you design. If you want, we also manage the development for you, and implement
					your smaller projects ourselves. And we translate between design and development, so a
					misunderstanding doesn't turn into weeks of rework.</p>
					<p>Our expertise combines hands-on experience in software development with an academic education, so
					our work rests on both practice and theory.</p>`,
				"ctaLine": "Get on a call, get your assessment, and start offering development.",
				"stagesTitle": "How your development service comes together",
				// Under the last stage, which is both
				"ongoing": "Optional, ongoing",
				"stages": {
					"assess": {
						"title": "Assess",
						"text": "Where your agency stands, how you design, and what development needs to fit in.",
					},
					"architecture": {
						"title": "Structure",
						"text": "One structure for your development service, built around your design process.",
					},
					"tools": {
						"title": "Tools",
						"text": "Select, set up and connect design-friendly tools, starting from the ones you use.",
					},
					"onboarding": {
						"title": "Onboarding",
						"text": "You and your team learn every tool that is new to you.",
					},
					"manage": {
						"title": "Manage",
						"text": "If you want: development, issues, tasks and hires, handled continuously.",
					},
				},
			},
			"cases": {
				"title": "Results from real projects",
				// On the finance case – the CRM case keeps Project Management's "Implementation"
				"designTag": "Design and implementation",
				// The CRM case's image – the case's words are Project Management's, its picture is this page's
				"crmMediaAlt": "The platform's funnel visualization, from 258 contacted prospects down to 2 opportunities",
				// The carousel's buttons
				"previous": "Previous",
				"next": "Next",
				"items": {
					"finance": {
						"title": "A next-generation interface for finance forecasting",
						"challenge": `A finance forecasting platform needed an interface to match: a UI/UX not seen in finance
							tools before.`,
						"work": `Ideated, designed and implemented a next-generation experience for finance tools, with
							thoughtful animations, colors and design cues.`,
						"result": "Through this design and the bespoke process, the client could increase prices while raising satisfaction.",
						// Describes every image and video in the case's carousel
						"mediaAlt": "The finance forecasting interface",
					},
				},
			},
			"process": {
				"title": "How it works",
				"steps": {
					"call": {
						"title": "Book a strategy call",
						"text": "We talk about your agency, your clients and how you design.",
					},
					"plan": {
						"title": "Get an assessment and a plan",
						"text": "We work out how and where development fits in with your design process.",
					},
					"setup": {
						"title": "Your development service gets set up",
						"text": "We set up and connect the tools, onboard your team and integrate the process in yours. At a fixed price, consulting included.",
					},
					"options": {
						"title": "If you want: management and implementation",
						"text": `We manage the development with one weekly decision and progress update, and implement your
							smaller projects. Management can be added at any time.`,
					},
				},
			},
			"packages": {
				"title": "What's included",
				"intro": `The Setup is the offer: your development service, set up at a fixed price, with consulting included.
					Management can be added at any time. Implementing your smaller projects is billed separately,
					because it depends on your client's project.`,
				"caption": "What each package includes",
				// Over the rows only Management covers – they are about the development, not the setup
				"developmentRows": "Managing the development itself",
				"setup": {
					"tag": "The default",
					"name": "Setup",
					"summary": "Your development service, set up around your design process.",
					"fit": "For agencies that run development themselves, with the right structure and tools.",
					"price": "Fixed price, consulting included",
				},
				"management": {
					"tag": "Upgrade",
					"name": "Setup + Management",
					"summary": "Your development service, set up and managed.",
					"fit": "With one weekly decision and progress update, everything else handled.",
					"price": "Setup at a fixed price, then monthly or hourly",
				},
				"rows": {
					"assessment": "Assessment report",
					"architecture": "Structure for your development service",
					"process": "A development process that follows your design process",
					"tools": "Design-friendly tools, set up and connected",
					"onboarding": "Onboarding for you and your team",
					"consulting": "Tech and hiring consulting",
					"translation": "One contact who translates between design and development",
					"dayToDay": "Day-to-day development management",
					"meetings": "One weekly decision and progress update",
					"reports": "Status reports",
					"issues": "Issue handling and cost control",
				},
			},
			// Plain strings: they also go into the page's structured data
			"faq": {
				"title": "Questions",
				"items": {
					"designProcess": {
						"question": "Will this change how we design?",
						"answer": `No. Design has its own process, and our systems and tools follow it instead of working
							against it. Development fits around the way you already work.`,
					},
					"implementation": {
						"question": "Do you build the projects yourselves?",
						"answer": `If you want, your smaller ones. Implementation is billed separately, because it
							depends on your client's project.`,
					},
					"management": {
						"question": "Do we have to hand over the management?",
						"answer": `No. The Setup is the offer, and you can run development yourselves. If you want us to manage
							it, you can add that at any time.`,
					},
					"developers": {
						"question": "Do we need our own developers?",
						"answer": "Not to start. We can implement your smaller projects while your development service grows.",
					},
					"revenue": {
						"question": "How does this bring in more revenue?",
						"answer": `Your clients' projects don't end at the design. With development in your offer, you build
							what you design, for the clients you already have, instead of handing that part of the project to
							someone else.`,
					},
					"software": {
						"question": "Will this work with our existing tools?",
						"answer": "Yes. We start from the tools you already use and build around them.",
					},
					"knowledge": {
						"question": "Do we need technical knowledge?",
						"answer": "No. We explain everything in plain language. If you do have technical knowledge, all the better.",
					},
					"involvement": {
						"question": "How much of our time does it take?",
						"answer": `As much as you want. With Management, you talk to us only once a week – one decision and
							progress update – and we do the rest.`,
					},
					"pricing": {
						"question": "How is the service priced?",
						"answer": `The Setup is a fixed price, with no time limit and consulting included. Management, if you
							add it, is billed monthly or by the hour, whichever fits better. Implementation is billed separately,
							because it depends on your client's project.`,
					},
					"call": {
						"question": "What happens during the call?",
						"answer": `We learn about your agency, your clients and how you design, and whether and how we can help
							best. If we work together, we start right away.`,
					},
				},
			},
			"finalCta": {
				"title": "Find out how development fits into your agency.",
				"intro": "In a free strategy call you get:",
				"items": {
					"assessment": "A brief assessment of where your agency stands",
					"recommendations": "Practical recommendations on process, tools and structure",
					"nextSteps": "Clear next steps, whether you work with us or not",
				},
				"note": "For design agencies that want to offer development. Free, no obligation.",
			},
			// The page the booking tool sends people back to. Its other lines are Project Management's.
			"booked": {
				"prepare": `<ul>
					<li>A few sentences about your agency and how you design</li>
					<li>The kind of projects your clients bring you</li>
					<li>The tools and people you already have</li>
				</ul>`,
				"back": "Back to Development integrated Design",
			},
		},
		"evar": {
			"subline": "Games, space games",
		},
	},
	// always there, nav, footer general translations
	"Always": {
		// Nav
		"products": "Products",
		"services": "Services",
		"aboutPage": "About",
		// Footer
		"letsMeetAt": "Let's meet at",
		"weAre": "This is",
		"imprint": "Imprint",
		"about": "About",
		"privacyPolicy": "Privacy Policy",
		"email": "E-Mail",
		"valid": "valid",
		"invalid": "invalid",
		// The consent banner, and the footer entry that reopens it
		"cookies": {
			"label": "Cookie consent",
			"text": `This site uses Google Analytics to understand how visitors use it. It sets cookies and only runs if
				you accept. Anonymous, cookie-free statistics from Vercel run either way.`,
			"policy": "Privacy Policy",
			"accept": "Accept",
			"decline": "Decline",
			"settings": "Cookie settings",
		},
	},
	//
	"Signup": {
		"share": "Share what you found?",
		"noticed": "You will hear back from us as soon as possible.",
		"multipleNotice": "We won't send you two emails, but we registered your eagerness!",
	},
	//
	"createdBy": "Designed and built by Zentru Systems 🫀 ❤️"
} as const