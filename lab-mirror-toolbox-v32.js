/* Pi Lab v32 — Smart Mirror: open your web-app toolbox on the mirror.
 * Inserts a new phase before the final close-the-frame phase (so the Pi's USB
 * ports are still reachable), then fills it through PI_DETAIL.
 * Load after lab-detail-mirror-v31.js and before lab-v20.js. */
(()=>{
const D=window.PI_LAB;const c=D?.courses?.find(x=>x.id==='mirror');
if(!c||!window.PI_DETAIL||c.lessons.some(l=>l.id==='mirror-toolbox'))return;
const AT=7; // before "Run the final open-frame boot, close the frame…"
c.lessons.splice(AT,0,{id:'mirror-toolbox',kind:'diagram',diagram:'mirror-toolbox',title:'Add a toolbox launcher for your web apps',actions:[],commands:[],links:[],
  check:{q:'',options:['',''],answer:0,why:''},success:''});
if(Array.isArray(c.materials))c.materials.push('Optional: mini wireless keyboard with a built-in touchpad (USB receiver or Bluetooth) to control the mirror');

const SCRIPT=`#!/bin/bash
# Opens your toolbox full-screen, then brings MagicMirror back when you close it.
TOOLBOX_URL="https://nikkis-toolbox-cloudflare.pages.dev"

export XDG_RUNTIME_DIR="\${XDG_RUNTIME_DIR:-/run/user/$(id -u)}"
export WAYLAND_DISPLAY="\${WAYLAND_DISPLAY:-wayland-0}"
export PATH="$PATH:/usr/local/bin:/usr/bin"

pm2 stop mirror >/dev/null 2>&1
chromium --kiosk --noerrdialogs --disable-infobars --password-store=basic "$TOOLBOX_URL"
pm2 start mirror >/dev/null 2>&1`;

const ADD_KEY=`sed -i "s#</keyboard>#  <keybind key=\\"W-t\\"><action name=\\"Execute\\" command=\\"$HOME/toolbox.sh\\" /></keybind>\\n</keyboard>#" ~/.config/labwc/rc.xml`;

const spec=[];
spec[AT]={t:'Add a toolbox launcher for your web apps',time:'40–60 min',
 g:'Open your toolbox of web apps full-screen on the mirror with one key (or from your phone), and get MagicMirror back when you close it.',
 a:[
  ['Pick how you’ll control the mirror','The touchscreen won’t work through the acrylic, so plan a keyboard or your phone.',[
    'The Hosyond screen has touch, but it only senses a finger on its own glass. With the two-way acrylic (and the small gap) in front of it, taps usually don’t register.',
    'Easiest option: a mini wireless keyboard with a built-in touchpad. Plug its USB receiver into one of the Pi’s blue USB 3 ports now, while the frame back is still open.',
    'No keyboard? You can do everything from your phone or computer over SSH. The commands are on the next cards.',
    'Want to really tap the glass? See the touch-foil upgrade on the last card of this phase. (Standard IR touch frames come in TV sizes and don’t fit a 12×12 square mirror with a 7-inch screen.)']],
  ['Check Chromium and the screen name','The launcher uses Chromium, the browser that comes with Raspberry Pi OS.',[
    'Connect from your computer (ssh yourname@mirror.local) or use a keyboard on the Pi.',
    'Run the first check. If it says “command not found”, run the install command, then check again.',
    'Run the screen check. Write down the name it prints, usually wayland-0.'],[
    ['Check Chromium is installed','chromium --version','A line like “Chromium 1xx.x… built on Debian”'],
    ['Only if Chromium is missing: install it','sudo apt install -y chromium','The prompt returns and chromium --version works.'],
    ['Find the screen’s name','ls /run/user/$(id -u)/ | grep wayland','wayland-0 and wayland-0.lock']]],
  ['Create the launcher script','One small script opens the toolbox and brings the mirror back afterwards.',[
    'Open a new file with nano (first command).',
    'Copy the whole script below and paste it into nano (Ctrl+Shift+V).',
    'The only line you change is TOOLBOX_URL. Keep the quotes. To open a different web app, put its address there.',
    'If the screen check showed something other than wayland-0, change wayland-0 in the script to match.',
    'Save with Ctrl+O, Enter, then exit with Ctrl+X, and make the script runnable.'],[
    ['Create the script file','nano ~/toolbox.sh','An empty nano window opens.'],
    ['Script contents (paste into nano)',SCRIPT,'Paste, save, and exit.'],
    ['Make it runnable','chmod +x ~/toolbox.sh','No output means it worked.']]],
  ['Understand what the script does','Knowing this makes problems easy to fix.',[
    'pm2 stop mirror closes MagicMirror first. That keeps the toolbox in front of everything and frees the Pi’s memory for your apps.',
    'chromium --kiosk opens the address full-screen with no address bar or tabs. --password-store=basic stops a “Unlock keyring” pop-up from blocking the screen.',
    'The script waits while Chromium is open. When you close it, pm2 start mirror brings MagicMirror back. That takes about 20–40 seconds.']],
  ['Test it over SSH','SSH is the most reliable first test because MagicMirror covers the desktop.',[
    'On your computer, connect with SSH (first command).',
    'Run the launch command. nohup keeps the toolbox open after you close SSH.',
    'Watch the mirror: MagicMirror closes, and the toolbox fills the screen within 10–20 seconds.',
    'Use the touchpad to open one of your apps. If an app needs you to sign in, do it once now. Chromium remembers it.',
    'Text too small or too big? Press Ctrl and + or Ctrl and −. Chromium remembers the zoom for each site.'],[
    ['Connect from your computer','ssh yourname@mirror.local','The prompt changes to yourname@mirror'],
    ['Open the toolbox on the mirror','nohup ~/toolbox.sh >/dev/null 2>&1 &','A line like [1] 2345, and the toolbox appears on the mirror']]],
  ['Switch back to the mirror','Two ways: the keyboard, or one command from your phone or computer.',[
    'With the keyboard: press Alt+F4. Chromium closes and MagicMirror returns in 20–40 seconds.',
    'Over SSH (any SSH app on your phone works too): run the close command.',
    'Run pm2 status to confirm mirror says online again.'],[
    ['Close the toolbox remotely','pkill -f -- "--kiosk"','No output. The toolbox closes and MagicMirror comes back.'],
    ['Check MagicMirror is back','pm2 status','mirror │ online']]],
  ['Add a keyboard shortcut: Super+T','Super is the Windows-logo key. T stands for toolbox.',[
    'Run the first command. It makes your own copy of the desktop’s shortcut settings and a backup of it.',
    'Run the add command exactly once. It adds one shortcut line just above </keyboard>.',
    'Check that the line is there and that the file is still valid.',
    'If the first command says “No such file”, your system keeps its shortcuts somewhere else. Skip this card and use the SSH commands instead.'],[
    ['Make your settings copy and a backup','mkdir -p ~/.config/labwc && [ -f ~/.config/labwc/rc.xml ] || cp /etc/xdg/labwc/rc.xml ~/.config/labwc/rc.xml; cp ~/.config/labwc/rc.xml ~/rc.xml.backup && echo ready','ready'],
    ['Add the Super+T shortcut (run once)',ADD_KEY,'No output.'],
    ['Check the shortcut line','grep -n toolbox ~/.config/labwc/rc.xml','One line containing key="W-t" and /home/yourname/toolbox.sh'],
    ['Check the file is valid','sudo apt install -y libxml2-utils && xmllint --noout ~/.config/labwc/rc.xml && echo "XML OK"','XML OK']]],
  ['Prove it after a reboot','The real test: everything starts by itself and the shortcut works.',[
    'Reboot and keep your hands off the keyboard. MagicMirror should open by itself as before.',
    'Press Super+T. The toolbox opens full-screen.',
    'Press Alt+F4. MagicMirror returns.',
    'Do it twice to be sure. Then move on to the final phase and close the frame.'],[
    ['Reboot','sudo reboot','MagicMirror opens on its own; Super+T opens the toolbox']]],
  ['Optional: start on the toolbox instead','Only do this if you want the toolbox to be the first thing you see.',[
    'Run the two commands. After a reboot the toolbox opens instead of MagicMirror.',
    'Closing the toolbox (Alt+F4 or the pkill command) still brings MagicMirror back.',
    'To undo: open ~/.config/labwc/autostart with nano, delete the toolbox.sh line, then run pm2 start mirror && pm2 save.'],[
    ['Keep MagicMirror stopped at boot','pm2 stop mirror && pm2 save','“Successfully saved in …/dump.pm2”'],
    ['Open the toolbox at startup',`echo 'sleep 10 && $HOME/toolbox.sh &' >> ~/.config/labwc/autostart`,'No output.']]],
  ['Optional upgrade: add a touch foil for real tapping','A touch foil is a clear film that sticks to the back of the mirror and senses your finger through it. Do this before the frame is closed.',[
    'Check your acrylic first. Touch foils sense through acrylic only up to about 4 mm. Measure yours with a ruler or check the listing; many 12×12 two-way sheets are about 3 mm, but check yours.',
    'Shop for a USB PCAP (projected capacitive) touch foil that says “HID”, “driver-free” and Linux support, and that works behind a two-way mirror. The mirror’s metal coating can block cheap foils, so look for that wording.',
    'Size it to your screen, not the mirror: its touch area should match the Hosyond’s visible picture (about 6 × 3.5 in — check the screen’s spec sheet). A foil bigger than the screen makes taps land in the wrong place.',
    'Small foils are harder to find than big ones. If you can’t find one near 7 inches, the wireless keyboard is still the simpler choice.',
    'Power off. Clean the back (tinted side) of the acrylic with a dry microfiber cloth. Peel the foil’s liner a little at a time and smooth it on from one edge so no bubbles form, centered exactly where the screen sits.',
    'Keep the foil’s small controller board and cable flat beside the screen, then plug its USB cable into one of the Pi’s blue USB 3 ports.',
    'Power on and run the checks. Then tap near each corner and the center of the picture through the mirror — the pointer should land under your finger.'],[
    ['See the foil on USB','lsusb','A new line for the touch controller (often named after its chip, like ILITEK or eGalax)'],
    ['Check it’s a touch device','grep -i -B1 -A4 touch /proc/bus/input/devices','A block with “touch” in its Name and Handlers=… event…']]]
 ],
 s:'Super+T (or the SSH command) opens your toolbox full-screen on the mirror, and Alt+F4 brings MagicMirror back, including after a reboot.',
 q:['Why does the launcher stop MagicMirror before opening Chromium?',['So the toolbox is always in front and has the Pi’s memory','Chromium can’t run while PM2 is installed','It deletes config.js'],'Only one full-screen app runs at a time, so nothing can cover the toolbox.'],
 fix:[
  ['Taps on the mirror do nothing','Without a touch foil that’s expected — the screen’s own touch can’t reach through the acrylic. Use the wireless keyboard’s touchpad, your phone over SSH, or the touch-foil upgrade card.'],
  ['The foil isn’t detected','Power off, reseat its USB cable and the ribbon between the foil and its controller board, then check lsusb again.'],
  ['Foil taps land in the wrong place','The foil’s touch area doesn’t match the picture, or it isn’t centered on the screen. Re-center it if you can; otherwise you need a foil sized to the screen.'],
  ['Foil touch is jumpy or misses taps','The mirror coating or acrylic thickness is too much for that foil. Check its rated thickness and that it says it works with mirrors.'],
  ['Super+T does nothing','Reboot first. Then run grep -n toolbox ~/.config/labwc/rc.xml. If nothing shows, run the add command again (once). Check the keyboard receiver is plugged in.'],
  ['Other desktop shortcuts stopped working','Undo your copy and reboot: rm ~/.config/labwc/rc.xml && sudo reboot. The desktop goes back to its built-in shortcuts.'],
  ['The launch command runs but nothing appears','Check the screen name again (ls /run/user/$(id -u)/ | grep wayland) and make the WAYLAND_DISPLAY line in ~/toolbox.sh match.'],
  ['An “Unlock keyring” box appears','Make sure the chromium line in ~/toolbox.sh includes --password-store=basic, then try again.'],
  ['“This site can’t be reached”','Check the Pi’s Wi-Fi and the TOOLBOX_URL spelling. For the optional start-on-toolbox setup, change sleep 10 to sleep 20.'],
  ['MagicMirror didn’t come back','Run pm2 start mirror. If it still fails, run pm2 logs mirror and read the last lines.'],
  ['The screen goes black after 10 minutes in the toolbox','Turn off screen blanking: sudo raspi-config → Display Options → Screen Blanking → No.'],
  ['The mirror effect disappears while the toolbox is open','That’s normal. The mirror look only works with black backgrounds. Apps with a dark theme look best through the acrylic.']],
 links:[['labwc: config files and shortcuts','https://labwc.github.io/getting-started.html'],['PM2 quick start','https://pm2.keymetrics.io/docs/usage/quick-start/'],['Raspberry Pi: remote access (SSH)','https://www.raspberrypi.com/documentation/computers/remote-access.html']]};
PI_DETAIL('mirror',{lessons:spec});
})();
