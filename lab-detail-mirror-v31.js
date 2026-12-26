/* Pi Lab v31 — detailed Smart Mirror lab. */
window.PI_DETAIL&&PI_DETAIL('mirror',{lessons:[
{t:'Prepare the Pi and microSD card',time:'25–40 min',
 g:'Make a configured Raspberry Pi OS card for the mirror before touching the display or frame.',
 a:[
  ['Gather only this phase’s parts','Keep the display, acrylic, and frame in their boxes for now.',[
    'Set out the Raspberry Pi 5, the SanDisk 128GB microSD card, a card reader, your computer, and the CanaKit power supply.',
    'Leave the power supply unplugged.',
    'If you already finished the Raspberry Pi 5 Foundation lab, you know these steps — follow them again with the settings below.']],
  ['Open Raspberry Pi Imager and choose the basics','Imager is the free app from raspberrypi.com/software.',[
    'Insert the microSD card into your computer. Close any “format this disk?” pop-up.',
    'Open Imager. Device: Raspberry Pi 5 → Next.',
    'OS: Raspberry Pi OS (64-bit) → Next.',
    'Storage: the entry that matches your card’s size (about 119 GB for a 128 GB card) → Next.']],
  ['Fill in Customisation','These settings make the mirror easy to reach later.',[
    'Hostname: mirror (you will reach it as mirror.local).',
    'Localisation: your capital city, time zone, and keyboard.',
    'User: a lowercase username and a password you will remember.',
    'Wi-Fi: Secured, your exact network name and password.',
    'Remote access: turn on Enable SSH → Use password authentication. Click Next.']],
  ['Write, verify, and eject','Writing erases the card.',[
    'Check the summary, click Write, then “I understand, erase and write”.',
    'Wait for Writing and then Verifying to finish (5–20 minutes).',
    'Eject the card when Imager says it is done. Click Cancel if Windows asks to format it.']],
  ['Put the card in the Pi','Power stays off.',[
    'Turn the Pi over and slide the card into the slot, gold contacts facing the board.',
    'Write down the hostname and username you chose.']]
 ],
 s:'The configured card is in the powered-off Pi, and you know its hostname (mirror), username, and Wi-Fi.',
 q:['When do you connect USB-C power?',['After the card and display are connected','Before inserting the microSD card','While Imager is writing'],'Power always goes in last.'],
 fix:[['Imager doesn’t show my card','Reseat it, try another USB port or reader, and click Storage again.'],['Write or verify failed','Try a different reader, then write again. If it fails twice, use another card.']],
 links:[['Raspberry Pi Imager','https://www.raspberrypi.com/software/']]},

{t:'Connect the DSI display and complete first boot',time:'25–40 min',
 g:'Connect the 7-inch DSI screen with the ribbon cable, boot to the desktop, and update the system.',
 a:[
  ['Lay out the display parts','Work on a soft cloth so the screen glass does not scratch.',[
    'Set out the Pi, the Hosyond 7-inch screen (face down on the cloth), the Waveshare 22-to-15-pin ribbon cable, and the power supply.',
    'Make sure the power supply is unplugged from the Pi.']],
  ['Find both ribbon connectors','The narrow 22-pin end goes to the Pi; the wider 15-pin end goes to the screen.',[
    'On the Pi 5, find the two small connectors labelled CAM/DISP 0 and CAM/DISP 1 between the HDMI and Ethernet ends. Either works; use DISP 1 if unsure and remember which.',
    'On the back of the screen board, find the 15-pin DSI connector.',
    'Look at the cable: the narrow end matches the Pi, the wide end matches the screen.']],
  ['Connect the cable to the Pi','The connector has a tiny latch that slides or flips up about 1–2 mm.',[
    'Gently lift the dark latch on the Pi connector with a fingernail. Do not pull it off.',
    'Slide the narrow end in straight, with the exposed metal contacts facing toward the contacts inside the connector (usually facing the board’s center).',
    'Push the latch closed. Tug the cable very lightly — it should not move.']],
  ['Connect the cable to the screen','Same method on the screen board.',[
    'Open the screen connector’s latch.',
    'Insert the wide end fully and straight, contacts facing the connector’s contacts.',
    'Close the latch evenly. Keep the ribbon flat with no sharp folds.']],
  ['Power on and update','Plug in power only after both latches are closed.',[
    'Plug the power supply into the wall, then into the Pi’s USB-C port.',
    'The screen lights up and the desktop appears after 1–3 minutes (first boot can restart once).',
    'Check the Wi-Fi icon at the top-right, then press Ctrl+Alt+T to open Terminal.',
    'Run the three commands below one at a time. Your password won’t show as you type it.'],[
    ['Refresh the update list','sudo apt update','Lines ending with “All packages are up to date” or “N packages can be upgraded”.'],
    ['Install all updates','sudo apt full-upgrade -y','Packages install and the prompt returns (5–20 minutes).'],
    ['Restart','sudo reboot','The screen goes dark and the desktop returns on the DSI display.']]]
 ],
 s:'The DSI screen shows the Raspberry Pi desktop after a reboot and Wi-Fi is connected.',
 q:['The screen stays black. What do you do before touching the ribbon cable?',['Unplug USB-C power','Keep the Pi running and wiggle the cable','Install MagicMirror first'],'Ribbon cables are only handled with the power off.'],
 fix:[['The screen stays black','Unplug power. Reopen both latches, check that the cable is fully in and the contacts face the right way, close the latches, and power on again.'],['The backlight is on but nothing appears','Try the other CAM/DISP connector on the Pi (power off first).'],['The image is upside down','You can rotate it later in phase 7 — leave it for now.']]},

{t:'Install and prove MagicMirror²',time:'45–75 min',
 g:'Install MagicMirror² from its official repository and prove it starts twice before any frame work.',
 a:[
  ['Keep everything on the bench','You need easy access to the keyboard, screen, and power while installing.',[
    'Leave the Pi and screen loose — don’t put anything in the frame yet.',
    'Open Terminal with Ctrl+Alt+T.']],
  ['Check the tools MagicMirror needs','MagicMirror needs Git and a recent Node.js.',[
    'Run the check below. Both should print a version number.',
    'If node says “command not found”, run the two Node install commands, then check again.'],[
    ['Check Git and Node.js','git --version && node -v','Two lines like “git version 2.x” and “v22.x.x”.'],
    ['Only if Node is missing: add the Node.js 22 source','curl -fsSL https://deb.nodesource.com/setup_22.x | sudo -E bash -','The script finishes and says to run apt install nodejs.'],
    ['Only if Node is missing: install Node.js','sudo apt install -y nodejs','node -v now prints v22.x.x.']]],
  ['Download MagicMirror','This creates a MagicMirror folder in your home folder.',[
    'Run the clone command. It takes about a minute.'],[
    ['Download the MagicMirror code','cd ~ && git clone https://github.com/MagicMirrorOrg/MagicMirror.git','Ends with “Resolving deltas: 100% … done.”']]],
  ['Install MagicMirror','This downloads everything MagicMirror needs. It can take 10–30 minutes.',[
    'Run the install command and leave the Pi alone until the prompt returns.',
    'Warnings in yellow are normal. Red “ERR!” lines mean something failed — see the fixes on the last card.'],[
    ['Install MagicMirror','cd ~/MagicMirror && node --run install-mm','The prompt returns without red ERR! lines.']]],
  ['Create your settings file','MagicMirror reads config.js. You start from the sample.',[
    'Run the copy command below.'],[
    ['Create config.js from the sample','cd ~/MagicMirror && cp config/config.js.sample config/config.js','No output means it worked.']]],
  ['Start it, stop it, start it again','Two clean starts prove the install is solid.',[
    'Run the start command. After 20–60 seconds the black MagicMirror screen with a clock and compliments appears.',
    'Press Ctrl+Q (or Alt+F4) to close the window, then press Ctrl+C in Terminal if it is still running.',
    'Run the start command again and confirm it opens a second time.'],[
    ['Start MagicMirror','cd ~/MagicMirror && node --run start','A full-screen black page with the time and date appears.']]]
 ],
 s:'MagicMirror opens, closes cleanly, and opens again a second time.',
 q:['Why prove MagicMirror works before building the frame?',['Problems are much easier to fix while everything is reachable','The frame installs Node.js','MagicMirror only runs outside the acrylic'],'Once parts are mounted, cables and the keyboard are hard to reach.'],
 fix:[['install-mm shows red ERR! lines','Check node -v. MagicMirror needs a current Node.js (v22 or newer). Install it with the two Node commands, then run install-mm again.'],['The window never appears','Run cd ~/MagicMirror && node --run start:dev to see detailed errors. If you see a Wayland/X11 message, try node --run start:wayland.'],['“config.js not found”','Run the copy command in the “Create your settings file” step.']],
 links:[['MagicMirror installation guide','https://docs.magicmirror.builders/getting-started/installation.html']]},

{t:'Test the two-way mirror optical effect',time:'20–30 min',
 g:'Find the correct side of the acrylic and a brightness that makes the text clear but keeps the mirror look.',
 a:[
  ['Get MagicMirror running','You need the bright text on screen for this test.',[
    'Start MagicMirror (node --run start in ~/MagicMirror).',
    'Have the acrylic sheet and a soft microfiber cloth ready. Leave the frame aside.']],
  ['Find the mirror side','Two-way acrylic has a shinier mirror side that faces the room.',[
    'Peel back only a corner of the protective film on each side.',
    'The side that looks like a clear mirror faces outward; the slightly darker or tinted side faces the screen.',
    'Put a piece of tape on the outward side’s film and write OUT on it.']],
  ['Hold the acrylic over the screen','Don’t press on the screen.',[
    'Hold or rest the acrylic flat over the working display, OUT side toward you.',
    'Step back to where you will normally stand in front of the mirror.',
    'White text should show through; black areas should look like a mirror.']],
  ['Adjust brightness','Change one thing at a time.',[
    'If text is too faint, turn the screen brightness up (screen buttons or settings).',
    'If you can see the screen’s edges glowing, lower brightness slightly.',
    'Test with the room lights how they’ll normally be — results change a lot with lighting.']]
 ],
 s:'MagicMirror text reads clearly through the acrylic, the reflection looks good, and the OUT side is marked.',
 q:['Which side of the acrylic faces the room?',['The shinier, mirror-like side','The darker, tinted side','It doesn’t matter'],'The mirror side faces outward; the tinted side lets light through from the screen.'],
 fix:[['Text is hard to read','Increase screen brightness and use the default black background — any grey background ruins the effect.'],['I can see the screen outline','Lower brightness a little and make sure the area around the screen behind the acrylic is black.']]},

{t:'Configure modules for the mirror layout',time:'30–50 min',
 g:'Choose what the mirror shows by editing config.js in small, safe steps.',
 a:[
  ['Stop MagicMirror and back up the settings','A backup lets you undo any mistake.',[
    'Close MagicMirror (Ctrl+Q) and press Ctrl+C in Terminal.',
    'Run the backup command.'],[
    ['Back up config.js','cd ~/MagicMirror && cp config/config.js config/config.backup.js','No output means the backup was made.']]],
  ['Open the settings file','You will edit it with nano, a simple text editor.',[
    'Run the command below. Use the arrow keys to move around; the mouse does not work in nano.'],[
    ['Open config.js in nano','cd ~/MagicMirror && nano config/config.js','The file opens, showing “let config = {”.']]],
  ['Set your weather location','The default weather module needs your city.',[
    'Scroll to the module named “weather”. Inside it, find the line with location or lat/lon.',
    'Replace the example with your city (for example lat: 29.76, lon: -95.37 for Houston). Keep the commas and quotes exactly as they are.',
    'Leave modules you don’t want in place for now — remove them one at a time later.']],
  ['Save and test','Check your change right away.',[
    'Press Ctrl+O, then Enter to save. Press Ctrl+X to exit nano.',
    'Start MagicMirror and look at it through the acrylic.',
    'If it shows a black screen or an error, restore the backup with the command below and try again more carefully.'],[
    ['Start MagicMirror','cd ~/MagicMirror && node --run start','Your updated layout appears.'],
    ['Undo: restore the backup','cd ~/MagicMirror && cp config/config.backup.js config/config.js','The last working settings are back.']]],
  ['Check the config for mistakes','MagicMirror can check your file for typos.',[
    'Run the check command. It points to the line with any problem.'],[
    ['Check config.js for errors','cd ~/MagicMirror && node --run config:check','“Your configuration file doesn’t contain syntax errors :)”']]]
 ],
 s:'Your chosen modules show correctly and are readable through the acrylic.',
 q:['Why make config.backup.js first?',['So you can undo a broken edit','MagicMirror needs two config files','It stores your Wi-Fi password'],'A backup is your known-good restore point.'],
 fix:[['Black screen after editing','A comma or bracket is missing. Run node --run config:check, fix the line it names, or restore the backup.'],['Weather shows an error','Some weather providers need a free API key. Check the module’s settings in the MagicMirror docs.']],
 links:[['MagicMirror configuration','https://docs.magicmirror.builders/configuration/introduction.html'],['Default modules','https://docs.magicmirror.builders/modules/introduction.html']]},

{t:'Configure automatic startup and prove reboot recovery',time:'25–40 min',
 g:'Make MagicMirror start by itself every time the Pi turns on, using PM2.',
 a:[
  ['Install PM2','PM2 keeps MagicMirror running and restarts it at boot.',[
    'Make sure MagicMirror is closed.',
    'Run the install command.'],[
    ['Install PM2','sudo npm install -g pm2','Ends with “added … packages”.']]],
  ['Create a start script','A tiny script that tells PM2 how to start MagicMirror.',[
    'Open a new file with nano (first command).',
    'Copy the two script lines below and paste them into nano (right-click → Paste or Ctrl+Shift+V).',
    'Save with Ctrl+O, Enter, then exit with Ctrl+X.',
    'Make the script runnable with the chmod command.'],[
    ['Create the script file','nano ~/mm.sh','An empty nano window opens.'],
    ['Script contents (paste into nano)','cd ~/MagicMirror\nnode --run start:wayland','Two lines in the file. Save and exit.'],
    ['Make it runnable','chmod +x ~/mm.sh','No output means it worked.']]],
  ['Start MagicMirror with PM2','Give it the name mirror so it’s easy to find.',[
    'Run the start command. MagicMirror should open on the screen.',
    'Run pm2 status — mirror should say online.'],[
    ['Start under PM2','pm2 start ~/mm.sh --name mirror','A table shows mirror with status online.'],
    ['Check status','pm2 status','mirror │ online']]],
  ['Turn on start-at-boot','PM2 prints a special command for your Pi that you must run.',[
    'Run pm2 startup. It prints a line starting with sudo env PATH=…',
    'Copy that whole printed line and run it.',
    'Then run pm2 save so PM2 remembers to start mirror.'],[
    ['Generate the boot command','pm2 startup','A line starting with “sudo env PATH=” is printed. Copy and run it.'],
    ['Save the process list','pm2 save','“Successfully saved in …/dump.pm2”']]],
  ['Prove it with a reboot','Don’t touch anything after the reboot.',[
    'Run sudo reboot.',
    'Wait 1–2 minutes. MagicMirror should appear on its own.'],[
    ['Reboot','sudo reboot','After the desktop loads, MagicMirror opens by itself.']]]
 ],
 s:'After a reboot MagicMirror opens by itself, and pm2 status shows mirror online.',
 q:['What proves autostart really works?',['A reboot where MagicMirror opens with no help','PM2 is installed','mm.sh exists'],'Only a real reboot tests the whole chain.'],
 fix:[['It doesn’t start after reboot','Open Terminal and run pm2 logs mirror. If pm2 status is empty, run pm2 startup again, run the printed sudo line, start mirror again, and pm2 save.'],['PM2 says online but the screen stays on the desktop','Edit ~/mm.sh and change start:wayland to start:x11, then pm2 restart mirror.'],['“pm2: command not found”','Run sudo npm install -g pm2 again and open a new Terminal.']]},

{t:'Set orientation, test touch, and dry-fit the full mirror stack',time:'30–45 min',
 g:'Choose portrait or landscape, check touch, and make sure every layer fits the frame before anything is stuck down.',
 a:[
  ['Pick the orientation','Decide how the frame will hang.',[
    'Hold the empty shadow box up in portrait (tall) and landscape (wide) and choose.',
    'Open Raspberry menu → Preferences → Screen Configuration.',
    'Right-click the screen (DSI-1 or DSI-2) → Orientation → choose the rotation → click Apply, then OK.',
    'Restart MagicMirror (pm2 restart mirror) and check the layout still fits.']],
  ['Test touch if you will use it','Skip this if the mirror is display-only.',[
    'Tap near each corner and the center. The pointer should land where you tap.',
    'Touch only works on the bare screen. Once the acrylic is in front, taps usually won’t register — the next phase sets up keyboard and phone control.',
    'Only if it is off: install and run the calibrator below.'],[
    ['Only if touch is off: install the calibrator','sudo apt install -y xinput-calibrator','The package installs.'],
    ['Only if touch is off: run calibration','xinput_calibrator','Crosshairs appear; tap each one.']]],
  ['Power off before assembly','All fitting is done with power disconnected.',[
    'Run the shutdown command and wait for the green light to stop.',
    'Unplug USB-C power.'],[
    ['Shut down safely','sudo shutdown -h now','The Pi powers off.']]],
  ['Dry-fit the layers','Nothing is stuck down yet.',[
    'Lay the frame face down on a soft towel.',
    'Place the acrylic in with the OUT side facing the frame’s front (protective film still on).',
    'Place the screen face down on the acrylic, centered in the visible area. Don’t press on it.',
    'Place the Pi in its case where the ribbon cable reaches without bending sharply.']],
  ['Route cables, then fasten','Velcro goes on only when everything fits.',[
    'Run the power cable out through a gap or notch in the frame back.',
    'Check that the back can close without squeezing the ribbon or power cable.',
    'Stick Velcro to the screen back and Pi case, and press them into place.']]
 ],
 s:'Orientation is right, touch works if used, and every layer fits with no pinched cables.',
 q:['When should you install touch calibration?',['Only if touch is actually off','Before first boot, always','After sealing the frame'],'Extra software is only needed when there is a problem to fix.'],
 fix:[['Rotation reset after reboot','Set it again in Screen Configuration and make sure you click Apply and then OK so it is saved.'],['The ribbon has to bend sharply','Move the Pi case closer to the screen connector, or turn the case so the connector faces the screen.']]},

{t:'Run the final open-frame boot, close the frame, and place the mirror',time:'25–40 min',
 g:'Test the fully assembled mirror with the back open, then close it and put it in place.',
 a:[
  ['Boot with the back open','This keeps everything reachable if something fails.',[
    'Leave the back of the shadow box off.',
    'Plug in power. Don’t touch the keyboard.',
    'MagicMirror should appear through the acrylic within 2 minutes.']],
  ['Run a 20-minute heat test','The closed frame traps some heat, so check it first.',[
    'Let it run at least 20 minutes.',
    'Connect over SSH from your computer (ssh yourname@mirror.local) and run the two checks below.',
    'Under 70°C and throttled=0x0 means it’s healthy.'],[
    ['Check temperature','vcgencmd measure_temp','For example temp=55.0\'C.'],
    ['Check for power or heat problems','vcgencmd get_throttled','throttled=0x0']]],
  ['Shut down and close the back','Power off first.',[
    'Run the shutdown command and unplug power when the green light stops.',
    'Close the back slowly, watching that no cable gets caught.'],[
    ['Shut down safely','sudo shutdown -h now','The Pi powers off.']]],
  ['Final power-on and placement','The last proof.',[
    'Plug in power with the frame closed. MagicMirror should return on its own.',
    'Peel the protective film off the front of the acrylic.',
    'Stand it on a sturdy surface, or hang it with wall hardware rated for its weight — not Velcro alone.']]
 ],
 s:'The closed mirror boots by itself, shows your layout, stays cool, and has no pinched cables.',
 q:['When should the frame back be closed for good?',['After the open-frame boot and heat test pass','Before installing software','Before routing the ribbon cable'],'Close it only once everything is proven.'],
 fix:[['It runs hot (over 75°C)','Leave a gap at the top and bottom of the frame back for airflow, or add a small heatsink or fan.'],['It stopped starting after closing','A cable likely moved. Open the back, power off, reseat the ribbon cable, and test again.']]}
]});
