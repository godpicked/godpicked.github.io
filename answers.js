// Everything the page says lives here.
// The support address players write to.
const SUPPORT_EMAIL = "confusegamin@gmail.com";
// The Web3Forms key that delivers the form to that address. It is meant to be public.
const SEND_KEY = "b6ff8e26-85f6-4867-afcc-a117a02c359e";

// [id, god, their line from the game, colour, heading, [[question, answer in HTML], ...]]
const TOPICS = [
  ["starting", "orrumak", "Breathe. Good. Again.", "#a5d67a", "Starting and crashing", [
    ["The game won’t open, or closes right away", `<ol><li>Restart your PC.</li><li>Update your graphics driver from <a href="https://www.nvidia.com/drivers">NVIDIA</a>, <a href="https://www.amd.com/support">AMD</a> or <a href="https://www.intel.com/content/www/us/en/download-center/home.html">Intel</a>. The game draws with Vulkan, and an old driver can stop it opening.</li><li>In Steam, right-click Godpicked, then Properties, Installed Files, and choose <b>Verify integrity of game files</b>.</li></ol><p>If it still won’t start, <a href="#contact">send us the log file</a>.</p>`],
    ["The screen is black or on the wrong monitor", `<p>Start the game in a window instead. Close it, press Windows + R, paste <code>%APPDATA%\\Godpicked</code> and press Enter. Open <code>settings.cfg</code> in Notepad, change <code>fullscreen=true</code> to <code>fullscreen=false</code>, and save. Change nothing else in there, because your progress is in the same file.</p>`],
    ["Does the game update itself?", `<p>Yes. On Steam, Steam does it. A copy from outside Steam checks for a new version by itself while you’re in the menu, and you can turn that off in Settings under <b>New versions</b>.</p>`],
    ["It crashed in the middle of a run", `<p>Sorry about that. Embers from that run are lost, because they’re only added when a run ends or you leave it. The ones you already had are safe. Please <a href="#contact">tell us what was happening</a> so we can fix it.</p>`],
  ]],
  ["speed", "shrezzo", "why would you ever stop", "#4fe0cf", "Slow or choppy", [
    ["How do I make it run faster?", `<ol><li>Set <b>Settings, Graphics</b> to <b>Low (faster)</b>. This helps the most.</li><li>Close other heavy programs, especially browsers with video.</li><li>On a laptop, plug it in and make sure it uses the stronger graphics card. In Windows, that’s Settings, System, Display, Graphics.</li></ol>`],
    ["It’s too dark to see", `<p>Raise <b>Brightness</b> in Settings. You can open Settings from the pause menu, so you can adjust it while looking at the map.</p>`],
    ["The camera makes me feel sick", `<p>In Settings, try a wider <b>Field of view</b> and a slower <b>Mouse speed</b>.</p>`],
  ]],
  ["friends", "oonwick", "Oh! Company. Come in, come in, mind the wax.", "#ffb45c", "Playing with friends", [
    ["How do we play together?", `<p>Up to four people can play. One person picks <b>Play with friends</b> and becomes the host.</p><p><b>Through Steam:</b> the lobby lists your friends who are online. Click a name to invite them.</p><p><b>With a code:</b> the host chooses <b>Use a code</b> and sends the code. Everyone else picks <b>Join a friend</b> and types it in. Only share an online code with people you trust, because it contains the host’s internet address.</p>`],
    ["“Couldn’t reach that game”", `<ul><li>Check the code. It’s 10 letters and numbers, like ABCDE-FGH23.</li><li>The host has to be waiting in the lobby.</li><li>Use the <b>Online code</b> from another house, and the <b>Same Wi-Fi code</b> at home.</li><li>If Windows asks the host about network access, choose Allow.</li></ul><p>Steam invites skip all of this, so try one of those if you can.</p>`],
    ["There’s no online code in my lobby", `<p>Your router didn’t let the game open a connection. Use a Steam invite, turn on UPnP in your router, or forward <b>UDP port 24515</b> to your PC. A free private network app like Tailscale also works if all of you use it.</p>`],
    ["“You and the host have different versions of the game”", `<p>Everyone needs the same version. On Steam, restart Steam so it picks up the update. Otherwise start the game again while you’re online: it updates itself while you’re in the menu, then offers to restart. The version number is at the bottom of the title screen, on the left.</p>`],
    ["Can someone join halfway through?", `<p>No, only from the lobby. If you see “They’re already out in the woods”, wait for their run to end.</p>`],
    ["What happens if the host leaves?", `<p>The run ends for everyone, and you each keep the embers you earned.</p>`],
    ["My friend is down. How do I help?", `<p>Stand right next to them for three seconds.</p>`],
  ]],
  ["saves", "gubbintock", "It was like this when I found it.", "#ff9aa8", "Saves and embers", [
    ["Where is my save?", `<p>Press Windows + R, paste <code>%APPDATA%\\Godpicked</code> and press Enter. <code>settings.cfg</code> holds your embers, gifts, upgrades, collection, best run and settings.</p>`],
    ["Move my progress to another PC", `<p>Close the game on both. Copy <code>settings.cfg</code> into the same folder on the other PC. If there’s one there already, it gets replaced, so keep a copy of whichever you might want.</p>`],
    ["My embers or gifts are gone", `<p>The game keeps the save from the time before as <code>settings.cfg.bak</code>. Close the game first and copy the whole folder somewhere safe. Then delete <code>settings.cfg</code> and start the game, and it will load the older one.</p>`],
    ["Do I keep embers if I quit a run early?", `<p>Yes, once you’re 20 seconds in. Leaving from the pause menu or closing the window both count.</p>`],
  ]],
  ["playing", "mirrowen", "I saw you before you looked up.", "#c9a8ff", "How to play", [
    ["What are the controls?", `<dl><div><dt>W A S D</dt><dd>Run (arrow keys work too)</dd></div><div><dt>Mouse</dt><dd>Look around</dd></div><div><dt>Space</dt><dd>Jump. Press it again right as you land to keep your speed</dd></div><div><dt>Shift</dt><dd>Dash, and nothing hurts you mid-dash</dd></div><div><dt>Ctrl or C</dt><dd>Hold to slide, faster downhill</dd></div><div><dt>E</dt><dd>Go through the gate, or play at the horned table</dd></div><div><dt>Number keys</dt><dd>Pick a card or an upgrade, or click it</dd></div><div><dt>Tab</dt><dd>See everything you’ve got, with the mouse free. It pauses the game if you’re alone</dd></div><div><dt>F</dt><dd>Fuse weapons, on the level-up page</dd></div><div><dt>M</dt><dd>Big map</dd></div><div><dt>B</dt><dd>Hold to show off</dd></div><div><dt>Esc</dt><dd>Menu</dd></div></dl>`],
    ["Is there a tutorial?", `<p>Yes, on the title screen. It takes about three minutes, and you can play it as often as you like.</p>`],
    ["How do I go faster?", `<p>Hold Ctrl or C to slide, best of all downhill. Or bunny hop: press jump again right as you land. In the air, let go of W, then hold A while you turn left, or D while you turn right. Every well timed hop makes you faster, up to twice your running speed.</p>`],
    ["What are the floating faces?", `<p>A god who wants a favor. Walk up to one and they tell you what to do. You get a card for it, and the first time also embers and a page for your stories. If it goes wrong, go back and try again.</p>`],
    ["How do I attack?", `<p>Your weapons fire by themselves when monsters are close enough. The god you pick decides your first one, and level-up cards add more. You can carry four weapons, and up to three can be fused.</p>`],
    ["How do I fuse two weapons?", `<p>Get a god’s weapon and one you found in the run both to level 3. The level-up page then offers to fuse them. Press <b>F</b> or click it, and pick the pair you want. Everything levels up to 15 at most.</p>`],
    ["How do the three gods work?", `<p>You start with one god. A second joins at level 4 and a third at level 9, and each brings a weapon, plus everything you bought from them. Winning at the horned table can bring one sooner. At level 24 your first god eats one of the other two, the one you took the most upgrades from. Those upgrades stay, and your first god gets a new power.</p>`],
    ["What do I spend embers on?", `<p>Open <b>The six gods</b> on the title page. Each god has a tree of 30 upgrades and six gifts. Gifts are always on. Upgrades from a tree come along in every run where that god walks with you, and they get stronger when you pick them again during a run. <b>Start over</b> gives all your embers back.</p>`],
    ["Why do the gods have new names?", `<p>We made them shorter and easier to read. They’re the same gods, and your gifts stay yours. Shrezzo is now <b>Shred</b>, Orrumak is <b>Rumble</b>, Oonwick is <b>Wick</b>, Nivvark is <b>Niv</b>, Mirrowen is <b>Mira</b> and Gubbintock is <b>Tock</b>. Versions before 0.13 still show the old names.</p>`],
    ["What is the horned table?", `<p>There’s one on every map. Press E at it and a god plays you at three quick games. Win any one of them and that god joins you, or you get a legendary card if you already have three gods. Losing costs you nothing.</p>`],
    ["Can I choose the maps?", `<p>Yes. Click <b>Where to?</b> next to the gods, or in the lobby if you’re the host, and pick up to three in the order you want. Anything you leave open is a surprise.</p>`],
    ["Why are the maps different every time?", `<p>That’s on purpose. Unless you choose, each run picks three of six maps: the Snowy Wood, the Pale Hollow, the Red Dark, the Pumpkin Fields, the Wreckers’ Shore and the Falling Blossoms. Paths, bells and altars move around too.</p>`],
    ["The gate won’t let us through", `<p>Everyone still standing has to be next to it. Then press E. It’s open from the start of each stage, so you don’t have to wait for the timer.</p>`],
    ["What happens when the ten minutes run out?", `<p>You can stay, but everything gets stronger every minute after that.</p>`],
    ["Does it work with a controller?", `<p>Not right now. It’s keyboard and mouse only. You can change every key in Settings, under <b>Change your keys</b>.</p>`],
    ["Does it run on Mac or Linux?", `<p>It’s made for Windows. We haven’t tested it on anything else.</p>`],
  ]],
];
