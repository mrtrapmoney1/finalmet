import type { Situation } from "@/lib/situations";

/** Things that come to the shop: TVs, audio and commercial microwaves. Rules are in lib/situations.ts. */

const TV: readonly Situation[] = [
  {
    slug: "tv-cracked", item: "tv", label: "TV screen is cracked",
    aka: ["cracked screen", "broken screen", "tv fell", "tv got hit", "tv was dropped", "something hit the tv", "impact damage", "spider web on the screen"],
    answer: "Unplug it, and keep children and pets away from loose glass. A cracked screen means a new panel, and that can cost more than a new TV. Call before you haul it in.",
    stop: "Don't plug it back in, and don't open the back. Manufacturer warranties generally leave out cracked screens, but a protection plan with accident coverage may not.",
    look: ["Whether a panel can still be found", "What it costs next to a new TV"], off: true,
  },
  {
    slug: "tv-internet", item: "tv", label: "TV won't connect, or apps don't work",
    aka: ["won't connect to wifi", "no internet on tv", "netflix not working", "apps won't open", "app keeps crashing", "tv won't update", "smart tv not working", "tv won't stream", "tv keeps buffering", "wifi not working on tv"],
    answer: "Good news: this can often be fixed at home, without a repair.",
    checks: [
      "Try the internet on your phone, on the same Wi-Fi.",
      "Unplug the TV and the router for one minute. Plug the router in first, wait two minutes, then the TV.",
      "Check for a software update in the TV's settings.",
      "Sign out of the app, or remove it and add it again.",
    ],
    stop: "An older TV can lose an app for good when the app's maker stops supporting it. A streaming stick is a low-cost way around that.",
    look: ["Wi-Fi module", "Main board", "Software"],
  },
  {
    slug: "tv-hdmi", item: "tv", label: "TV input or HDMI port isn't working",
    aka: ["hdmi not working", "no signal", "hdmi port broken", "input not working", "cable box won't show", "antenna not working", "no channels", "won't recognize the cable box", "says no signal", "weak or no signal"],
    answer: "\"No signal\" means the TV has power but isn't getting a picture from the source. The cable, the box or the TV's own port can cause it. Swap one thing at a time.",
    checks: [
      "Check that the TV is on the right input.",
      "Try a different HDMI cable, then a different port.",
      "Unplug the cable box or player for one minute.",
      "For an antenna, run the channel scan again.",
    ],
    stop: "If an HDMI port is loose or pushed in, don't force a plug into it.",
    look: ["HDMI port", "Main board", "Tuner"],
  },
  {
    slug: "tv-remote", item: "tv", label: "TV remote or buttons don't work",
    aka: ["remote not working", "tv won't respond to remote", "buttons on tv don't work", "volume button stuck", "lost remote", "remote won't pair"],
    answer: "Try the remote first. It's the simplest part of the whole system.",
    checks: [
      "Put in new batteries.",
      "Look at the front end of the remote through a phone camera and press a button. Many remotes show a flicker of light.",
      "Unplug the TV for one minute, then pair the remote again if yours pairs.",
      "Try the button on the TV itself, often under the bottom edge.",
    ],
    stop: "If a child may have swallowed a button battery, get help right away. Call 911, or the National Battery Ingestion Hotline at 1-800-498-8666.",
    look: ["Infrared receiver", "Button board", "Main board"],
  },
  {
    slug: "tv-dark", item: "tv", label: "TV picture is dim or has spots",
    aka: ["screen is dark", "picture too dark", "dark spots on the screen", "shadows on the screen", "white spots on tv", "tv is dim", "bright spots", "bright dots"],
    answer: "Rule out a power-saving setting first. Spots or a dark band that never move point to the TV itself.",
    checks: [
      "Turn off power saving, ambient light and eco modes.",
      "Set the picture mode to standard.",
      "Look at the TV's own menu. If the menu is dim too, it's the TV.",
    ],
    stop: "Don't press on the screen, and don't open the back.",
    look: ["Backlight", "Power supply", "Panel"],
  },
  {
    slug: "tv-logo", item: "tv", label: "TV is stuck on the logo",
    aka: ["stuck on logo", "won't get past the logo", "logo keeps coming up", "boot loop", "stuck on loading screen", "tv frozen", "tv is frozen", "stuck on the start screen"],
    answer: "The TV has power but can't finish starting. That can be software or a board.",
    checks: [
      "Unplug the TV from the wall for five minutes, then try again.",
      "Unplug everything from its HDMI and USB ports, then turn it on.",
    ],
    stop: "A factory reset erases your settings and apps. Try it only if you're ready to set the TV up again.",
    look: ["Main board", "Software", "Panel board"],
  },
  {
    slug: "tv-burn-in", item: "tv", label: "Ghost image stays on the TV",
    aka: ["burn in", "image burned into the screen", "ghosting", "logo burned in", "channel logo stays on screen", "faint image on screen"],
    answer: "Some of this fades. If it doesn't, it's wear in the panel, and a new panel can cost more than a new TV.",
    checks: [
      "Change the channel or show moving pictures for an hour, and see whether it fades.",
      "On an OLED, run the panel or pixel refresh in the menu, as the maker describes.",
    ],
    stop: "Don't run a panel refresh over and over. Follow your manual on how often.",
    look: ["Panel"],
  },
  {
    slug: "tv-old", item: "tv", label: "Older TV: tube, projection or plasma",
    aka: ["tube tv", "crt tv", "projection tv", "plasma tv", "old tv", "big screen projection", "dlp lamp"],
    answer: "It depends on whether parts can still be found. Call with the brand and model before you move it.",
    stop: "Never open a tube TV. It can hold a dangerous charge long after it's unplugged. They're also heavy, so don't lift one alone.",
    look: ["Whether parts still exist", "Power supply", "Lamp, on some projection sets"],
  },
];

const MICROWAVE: readonly Situation[] = [
  {
    slug: "microwave-door-open", item: "commercial", label: "Microwave runs with the door open",
    aka: ["runs with door open", "starts when door is open", "turns on when I open the door", "starts by itself", "microwave comes on by itself", "fan runs when door opens", "won't turn off", "keeps running"],
    answer: "Unplug it now, and tag it so nobody plugs it back in. A microwave should never run with its door open.",
    stop: "Don't test it again, and don't open the case.", off: true,
    look: ["Door switches", "Door and latch", "Control board"],
  },
  {
    slug: "microwave-door", item: "commercial", label: "Microwave door or handle is broken",
    aka: ["door won't close", "door won't latch", "handle broken", "hinge broken", "door is cracked", "door won't open", "bent door"],
    answer: "Stop using it and unplug it. The door has to close tightly and be undamaged for the microwave to be safe.",
    stop: "Don't run it with a bent, cracked or loose door, even if it still heats.", off: true,
    look: ["Door, hinge and latch", "Door switches", "Leakage test"],
    link: { label: "Microwave oven safety from the FDA", href: "https://www.fda.gov/radiation-emitting-products/resources-you-radiation-emitting-products/microwave-ovens" },
  },
  {
    slug: "microwave-code", item: "commercial", label: "Microwave shows an error code",
    aka: ["error code on microwave", "microwave shows an error", "microwave display code", "filter message", "service light"],
    answer: "Write the code down with the model number. The same code can mean different things on different models.",
    checks: [
      "Look for a filter message. If yours has an air filter, clean it the way the manual says.",
      "Unplug it for one minute, then plug it back in and try once.",
    ],
    stop: "If the code comes back, stop there. Don't open the case: a microwave holds a dangerous charge even when it's unplugged.",
    look: ["Control board", "Sensors", "Heating circuit"],
  },
  {
    slug: "microwave-noise", item: "commercial", label: "Microwave is loud",
    aka: ["microwave making noise", "loud buzzing", "microwave humming loud", "grinding noise", "loud fan in microwave", "microwave buzzing"],
    answer: "A steady fan is normal. A loud buzz, above all with weak heat, isn't.",
    checks: ["Check that the air filter and vents are clean.", "Check that nothing is loose inside, such as a shelf or a splatter cover."],
    stop: "If the loud buzz comes with little or no heat, unplug it and call.",
    look: ["High-voltage parts", "Cooling fan", "Stirrer or turntable motor"],
  },
  {
    slug: "microwave-stops", item: "commercial", label: "Microwave shuts off while it's running",
    aka: ["shuts off during cooking", "stops after a few seconds", "microwave stops", "microwave shuts off", "microwave trips breaker", "cuts out", "overheats"],
    answer: "Check the outlet and the airflow. Many models shut down on purpose when they overheat.",
    checks: [
      "If it's an ordinary household outlet, try a lamp in it. Never use an adapter.",
      "Look at the breaker. If it tripped, reset it once.",
      "Clean the air filter, clear the vents, and let it cool for 30 minutes.",
    ],
    stop: "If it trips the breaker again, unplug it and leave it off. Don't use an extension cord.",
    look: ["Thermal cutout and fuse", "Door switches", "Cooling fan"],
  },
  {
    slug: "microwave-small", item: "commercial", label: "Microwave light or tray problem",
    aka: ["light out in microwave", "tray won't turn", "plate doesn't spin", "microwave bulb", "cracked tray", "turntable not spinning"],
    answer: "Not every commercial microwave has a turntable. If yours heats evenly, this can wait.",
    checks: ["If it has a turntable, check that the plate and its ring are seated. Don't use a cracked tray.", "Check your manual: on some models the bulb has its own outside cover. Unplug the microwave and let the bulb cool before you change it."],
    stop: "If the bulb is inside the case, leave it. Never open the case.",
    look: ["Bulb", "Turntable or stirrer motor"],
  },
];

const AUDIO: readonly Situation[] = [
  {
    slug: "audio-disc", item: "audio", label: "CD or disc player skips or won't read",
    aka: ["cd player not working", "cd skips", "won't read discs", "says no disc", "disc tray stuck", "tray won't open", "cd changer stuck", "dvd player won't play", "disc is stuck", "blu ray won't read"],
    answer: "Try a clean disc that you know works. That tells you whether it's the disc or the player.",
    checks: [
      "Try a new, factory-made disc. Older players can struggle with burned ones.",
      "Wipe the disc from the center out with a soft, dry cloth.",
      "Set the player flat, away from the speakers.",
    ],
    stop: "Don't pry the tray. Players use a laser, so leave the case closed.",
    look: ["Laser and its track", "Tray belt", "Disc motor"],
  },
  {
    slug: "audio-tape", item: "audio", label: "Tape deck won't play, or eats tapes",
    aka: ["cassette player not working", "tape deck eats tapes", "cassette deck won't play", "reel to reel not working", "tape won't rewind", "tape plays slow", "eats tapes", "vcr eats tapes", "vcr not working", "8 track"],
    answer: "Stop before it damages a tape you care about. Rubber parts in a deck harden or soften with age.",
    checks: ["Try a tape you don't mind losing.", "On a cassette or reel deck, unplug it, then clean the heads and the metal post with alcohol on a cotton swab. Don't do this on a VCR."],
    stop: "Don't pull on a trapped tape. Unplug the deck and bring it in with the tape still inside.",
    look: ["Belts", "Pinch roller", "Heads and motor"],
  },
  {
    slug: "audio-radio", item: "audio", label: "Radio or tuner has poor reception",
    aka: ["no radio stations", "fm not working", "am radio static", "tuner not working", "radio won't tune", "won't pick up stations", "weak reception"],
    answer: "Rule out the antenna before the tuner.",
    checks: ["Check that the antenna wire is connected at the back.", "Move the indoor antenna, or try the unit near a window.", "Try both FM and AM. Tell us which one works."],
    stop: "If you have an outdoor antenna, never work on it near power lines or in a storm.",
    look: ["Antenna input", "Tuner alignment", "Dial and its cord"],
  },
  {
    slug: "audio-no-sound", item: "audio", label: "It powers on but there's no sound",
    aka: ["no sound from receiver", "receiver no sound", "no audio from stereo", "stereo has no sound", "speakers not working", "amp turns on but no sound", "surround sound not working", "soundbar no sound", "sound bar not working"],
    answer: "Check the settings first. One wrong button can silence a whole system.",
    checks: [
      "Turn the volume down first. Then check the input, the mute, and the A/B speaker buttons.",
      "Unplug any headphones.",
      "Turn off \"Tape Monitor\", if it has one.",
      "Try a different source, such as the radio.",
    ],
    stop: "If the display says \"Protect\", turn it off and don't keep restarting it.",
    look: ["Speaker relay", "Output stage", "Input switching"],
  },
  {
    slug: "audio-knob", item: "audio", label: "Knob crackles, or the display is out",
    aka: ["scratchy volume knob", "volume knob crackles", "display is dim", "receiver lights out", "bulbs burned out", "knob is loose", "button stuck", "volume jumps", "lights don't work on receiver"],
    answer: "Worn controls and tired lamps are ordinary on older gear, and worth a call before you give up on it.",
    checks: ["With the unit switched off, turn the knob through its whole range ten times. Dust on the contact may clear. Set it back to low before you switch it on."],
    stop: "Don't spray cleaner into the unit. The wrong one can ruin a control or catch fire.",
    look: ["Controls and switches", "Lamps", "Display"],
  },
  {
    slug: "audio-speaker", item: "audio", label: "Speaker or subwoofer is blown",
    aka: ["blown speaker", "speaker rattles", "subwoofer not working", "speaker foam rotted", "woofer torn", "tweeter not working", "sub hums", "powered subwoofer dead", "speaker cone ripped", "speaker buzzes"],
    answer: "With the amp unplugged, swap the left and right speaker wires at the back, then play music quietly. If the bad sound moves to the other speaker, it's the amp or the source. If it stays put, it's the speaker or its wire.",
    checks: [
      "With the amp off and unplugged, check the wire at both ends.",
      "Look at the soft edge around the cone for cracks or crumbling.",
    ],
    stop: "Turn it down or stop. A damaged speaker can damage the amp that drives it.",
    look: ["Driver", "Foam surround", "Built-in amplifier, on a powered subwoofer"],
  },
  {
    slug: "audio-turntable-setup", item: "audio", label: "Turntable needs a belt, needle or setup",
    aka: ["needs a needle", "new stylus", "needs a belt", "needle broken", "tonearm won't move", "tonearm won't return", "record player not working", "record player needs repair", "cartridge replacement", "turntable tune up", "arm doesn't lift", "record player won't play"],
    answer: "Bring the whole turntable, with its headshell and power supply. Setup is done on the bench.",
    checks: ["Look at the needle from the side. A bent or missing tip will damage records.", "Make sure the arm lock is open and the platter turns freely by hand."],
    stop: "Don't play a record you care about until the needle has been checked.",
    look: ["Stylus and cartridge", "Belt", "Tonearm and its settings"],
  },
  {
    slug: "audio-tune-up", item: "audio", label: "Older audio needs a checkup",
    aka: ["needs cleaning", "vintage receiver service", "stereo needs service", "check it over", "tune up", "restore vintage stereo", "been in storage", "inherited a stereo", "tube amp", "guitar amp", "old stereo", "old radio"],
    answer: "Good first step. Tell us the brand, the model and how long it has been sitting.",
    checks: ["If it has sat for years, leave it unplugged. Either way, look at the power cord, and don't plug it in if it's cracked."],
    stop: "Don't open the case. Old parts can fail when power comes back, and tube gear can hold a dangerous charge.",
    look: ["Capacitors", "Belts", "Controls and switches"],
  },
];

export const SHOP_SITUATIONS: readonly Situation[] = [...TV, ...MICROWAVE, ...AUDIO];
