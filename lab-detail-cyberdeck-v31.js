/* Pi Lab v31 — detailed Cyberdeck (PiSugar 3 Plus battery, compact display, portable tools). */
(()=>{
const STATUS=`#!/bin/bash
# Quick cyberdeck status — works offline.
echo "Host:     $(hostname)"
echo "Address:  $(hostname -I | awk '{print $1}')"
echo "Temp:     $(vcgencmd measure_temp | cut -d= -f2)"
echo "Power:    $(vcgencmd get_throttled)"
echo "Storage:  $(df -h / | awk 'NR==2 {print $4 " free of " $2}')"
echo "Up:       $(uptime -p)"
BATT=$(echo "get battery" | nc -q 0 127.0.0.1 8423 2>/dev/null)
echo "Battery:  \${BATT:-not available}"`;
const README=`# Cyberdeck tools

status.sh   - host, address, temperature, power flags, storage, uptime, battery
              run: ~/cyberdeck-tools/status.sh

Network (my own networks and devices only):
  nmcli device status      - which network I'm on
  nmcli device wifi list   - nearby Wi-Fi networks
  ping -c 3 raspberrypi.com - is the internet reachable?
  ssh me@other-pi.local    - connect to my other Pi

Battery web page: http://localhost:8421
Shut down:        sudo shutdown -h now`;
window.PI_DETAIL&&PI_DETAIL('cyberdeck',{exact:true,
materials:['A Raspberry Pi 5 that finished the Foundation lab, with the active cooler','A PiSugar 3 Plus battery (the PiSugar 3 series lists Pi 5 support)','A small screen (HDMI or DSI) and its cable','A compact USB or Bluetooth keyboard (with touchpad if possible)','A case or box to build into','The PiSugar’s USB-C charger'],
safety:['Do all hardware work with the Pi shut down and the battery switched off.','Lithium batteries: never pierce, bend or squash the pack, never cover it with foam near the cooler, and stop if anything gets hot or smells.','The PiSugar 3 Plus gives up to 3 A — enough for the Pi, screen and keyboard, but not for power-hungry USB drives.'],
lessons:[
{t:'Plan the layout',time:'20–30 min',
 g:'Lay everything out and decide where each part goes before building anything.',
 a:[
  ['Lay out the parts','Nothing powered, battery switched off.',[
    'Put the Pi, PiSugar, screen and keyboard on the table in roughly the shape you want.']],
  ['Find the important spots','You’ll need to reach these with the case closed.',[
    'PiSugar: its USB-C charging port and its power button/switch.',
    'Pi: the microSD slot and at least one USB port for recovery.']],
  ['Choose screen orientation','Decide before cutting or routing short cables.',[
    'Landscape is easiest for Terminal work. Note your choice.']],
  ['Leave room for air','The Pi 5 cooler needs space above it.',[
    'Keep at least 1 cm above the cooler, and never put the battery or foam against it.']],
  ['Leave slack in cables','So you can open the case without ripping a connector.',[
    'Plan a small loop of spare length in each cable.']]
 ],
 s:'You know where every part goes, and the charging port, microSD and one USB port stay reachable.',
 q:['What must stay reachable with the case closed?',['The charging port, microSD and one USB port','Only the screen','Nothing'],'You’ll need them to charge and recover.']},

{t:'Fit the battery',time:'20–30 min',
 g:'Attach the PiSugar under the Pi with everything off, then power up carefully.',
 a:[
  ['Shut down and unplug everything','No power anywhere.',[
    'Run it, wait for the green light to stop, then unplug USB-C.'],[
    ['Shut down','sudo shutdown -h now','The green light stops']]],
  ['Switch the PiSugar off','Never fit a live battery board.',[
    'Make sure its switch is off and no LEDs are lit.']],
  ['Line up the contacts','PiSugar connects with spring pins (pogo pins) under the GPIO area.',[
    'Check the pins line up with the pads under the Pi’s GPIO header, as shown in the PiSugar guide.']],
  ['Screw it together evenly','Don’t bend the Pi’s board.',[
    'Use the supplied standoffs and screws. Tighten each a little at a time, corner to corner.']],
  ['Check clearance','Nothing should touch anything it shouldn’t.',[
    'Look from the side: no pins bent, the cooler clear, no metal touching exposed contacts.']],
  ['Power on from the battery','Watch closely the first time.',[
    'Turn the PiSugar on (short press then long press on most models). The Pi should boot normally.',
    'If anything gets hot, smells or sparks, switch it off at once.']]
 ],
 s:'The Pi boots from the battery and nothing is hot or touching.',
 q:['When can you fit the battery board?',['With the Pi shut down and the battery switched off','While the Pi is running','While charging'],'Never fit live hardware.'],
 fix:[['Pi doesn’t start','Battery may be flat — charge it via the PiSugar’s USB-C port for 30 minutes and retry. Recheck pin alignment.']],
 links:[['PiSugar wiki','https://github.com/PiSugar/PiSugar/wiki']]},

{t:'Install battery monitoring',time:'20–30 min',
 g:'Let the Pi read the battery level, and see it change when you plug in the charger.',
 a:[
  ['Turn on I2C','PiSugar talks to the Pi over I2C.',[
    'Run raspi-config → Interface Options → I2C → Yes → Finish.'],[
    ['Open configuration','sudo raspi-config','A blue menu opens']]],
  ['Check the Pi sees the battery','PiSugar 3 shows up at 57 (battery) and 68 (clock).',[
    'Install the tools, then scan.'],[
    ['Install i2c-tools','sudo apt update && sudo apt install -y i2c-tools','Installs'],
    ['Scan bus 1','i2cdetect -y 1','57 and 68 in the grid']]],
  ['Install PiSugar Power Manager','Use the official PiSugar installer.',[
    'Run the two commands. Choose your model (PiSugar 3) when asked.'],[
    ['Download the installer','wget https://cdn.pisugar.com/release/pisugar-power-manager.sh','Saved pisugar-power-manager.sh'],
    ['Run it','bash pisugar-power-manager.sh -c release','Installs and asks for your model']]],
  ['Read the battery level','From Terminal and from the web page.',[
    'Run the command. Then open http://localhost:8421 in Chromium for the battery page.'],[
    ['Battery level','echo "get battery" | nc -q 0 127.0.0.1 8423','battery: 87.3 (for example)']]],
  ['Test charging','The page should say charging, then back to battery.',[
    'Plug the charger into the PiSugar’s USB-C port. The web page shows charging.',
    'Unplug it again. It returns to battery.']]
 ],
 s:'The battery level shows in Terminal and on the web page, and charging is detected.',
 q:['What do 57 and 68 in i2cdetect mean?',['The PiSugar battery chip and its clock','Two broken pins','The screen'],'It proves the contacts work.'],
 fix:[['Grid is empty','Shut down, switch the battery off, and reseat it — the pogo pins aren’t touching.'],['nc: command not found','sudo apt install -y netcat-openbsd']]},

{t:'Connect the screen and keyboard',time:'20–30 min',
 g:'Use only the portable screen and keyboard from here on.',
 a:[
  ['Shut down before connecting a ribbon screen','HDMI can go in any time, ribbon (DSI) screens only with power off.',[
    'For a DSI screen: shut down, switch the battery off, connect the ribbon to a CAM/DISP connector (latch up, ribbon in straight, latch down).'],[
    ['Shut down','sudo shutdown -h now','The green light stops']]],
  ['Use the final cable','Test with what will go in the case.',[
    'Connect the screen with the cable length you’ll actually use.']],
  ['Set orientation and text size','Readable at arm’s length.',[
    'Raspberry menu → Preferences → Screen Configuration → set orientation → Apply.',
    'If text is tiny: Preferences → Appearance Settings → Defaults → For large screens.']],
  ['Pair a Bluetooth keyboard','Skip this for a USB keyboard.',[
    'Click the Bluetooth icon (top-right) → Add Device. Put the keyboard in pairing mode, select it, type the code if asked.',
    'Turn the keyboard off and on — it should reconnect by itself.']],
  ['Test every key','Compact keyboards hide keys behind Fn.',[
    'Open Terminal (Ctrl+Alt+T). Try arrows, Esc, Tab, Ctrl+C, and any Fn combinations.']],
  ['Reboot with only portable gear','The real test.',[
    'Unplug the setup keyboard and mouse and reboot. You should reach the desktop and open Terminal with portable input only.'],[
    ['Reboot','sudo reboot','Desktop appears on the small screen']]]
 ],
 s:'After a reboot the deck is fully usable with only its own screen and keyboard.',
 q:['When can you connect a ribbon (DSI) screen?',['Only with the Pi shut down and the battery off','Any time','While it’s booting'],'Ribbons must be connected unpowered.'],
 fix:[['Bluetooth keyboard doesn’t reconnect','Remove it in the Bluetooth menu and pair again; check its battery.']]},

{t:'Make a pocket toolkit',time:'25–35 min',
 g:'Make a one-command status check and a short notes file that work without internet.',
 a:[
  ['Make the tools folder','Your portable utilities live here.',[
    'Run it.'],[
    ['Create the folder','mkdir -p ~/cyberdeck-tools','No output']]],
  ['Create status.sh','One command: name, address, temperature, power, storage, uptime and battery.',[
    'Run nano, paste the script, save (Ctrl+O, Enter), exit (Ctrl+X).'],[
    ['Open a new file','nano ~/cyberdeck-tools/status.sh','nano opens an empty file.'],
    ['Script to paste',STATUS,'Paste, save, exit.']]],
  ['Make it runnable and run it','Only you can run it.',[
    'Run both.'],[
    ['Make it runnable','chmod u+x ~/cyberdeck-tools/status.sh','No output'],
    ['Run it','~/cyberdeck-tools/status.sh','Host, Address, Temp, Power, Storage, Up, Battery']]],
  ['Write a README','Future you will forget the commands.',[
    'Create the file and paste the notes. Add your own commands as you go.'],[
    ['Open the README','nano ~/cyberdeck-tools/README.md','nano opens an empty file.'],
    ['Notes to paste',README,'Paste, save, exit.']]],
  ['Use network tools only on your own stuff','Scanning other people’s networks isn’t okay, and in many places isn’t legal.',[
    'Check which network you’re on.'],[
    ['Network status','nmcli device status','wlan0 connected YourNetwork']]],
  ['Test offline','Your deck should still be useful.',[
    'Turn Wi-Fi off from the network icon and run status.sh again — everything except the address still works. Turn Wi-Fi back on.']]
 ],
 s:'status.sh runs offline and README.md lists your commands.',
 q:['Which networks may you use the network tools on?',['Your own networks and devices','Any network nearby','Public networks only'],'Only what you own or have permission for.'],
 fix:[['status.sh: Permission denied','Run chmod u+x ~/cyberdeck-tools/status.sh.']]},

{t:'Measure real battery life',time:'60+ min',
 g:'Find out how long the deck really lasts doing what you’d normally do.',
 a:[
  ['Charge fully','Start from a known level.',[
    'Charge until the PiSugar page shows 100%.']],
  ['Set normal brightness','Max brightness gives a misleading result.',[
    'Set the screen to the brightness you’d really use.']],
  ['Note your starting point','Time, battery and temperature.',[
    'Unplug the charger and run status.sh. Write down the time, battery and temperature.'],[
    ['Starting status','~/cyberdeck-tools/status.sh','Battery: 100 …']]],
  ['Use it normally','Terminal, a browser, Wi-Fi — whatever you’d really do.',[
    'Every 15 minutes, run status.sh and write down the battery level.']],
  ['Check heat and power flags halfway','0x0 means no power or heat problems.',[
    'Run it.'],[
    ['Power and throttling flags','vcgencmd get_throttled','throttled=0x0']]],
  ['Stop at about 20%','Don’t run a lithium battery flat just for a test.',[
    'Plug the charger back in. Your runtime ≈ time from 100% to 20%, then add a little.']]
 ],
 s:'You’ve measured real runtime with normal use, and get_throttled stayed at 0x0.',
 q:['Why stop the test at about 20%?',['Deep discharge shortens lithium battery life','The screen turns off at 20%','It’s faster'],'Protect the battery.'],
 fix:[['get_throttled isn’t 0x0','Under-voltage or heat. Remove extra USB devices, check the cooler and airflow.']]},

{t:'Set up safe shutdown',time:'20–30 min',
 g:'Make sure the Pi always shuts down cleanly before the battery runs out.',
 a:[
  ['Open the PiSugar settings page','The power manager handles automatic shutdown.',[
    'Open http://localhost:8421 in Chromium.']],
  ['Set a safe low-battery shutdown','Leave enough charge for shutdown to finish.',[
    'Find Safe Shutdown and set it to 15%. Save.']],
  ['Set the button action','Use the PiSugar button as a shutdown button.',[
    'Under button settings, set Long press → Shutdown (or Custom: sudo shutdown -h now). Save.']],
  ['Practise a keyboard shutdown','Always have a manual route too.',[
    'Run it. Wait for the green light to stop before switching the PiSugar off.'],[
    ['Shut down','sudo shutdown -h now','The Pi halts; then switch the battery off']]]
 ],
 s:'Automatic shutdown is set to 15%, the button can shut down, and you know the manual command.',
 q:['Why shut down at 15% instead of 1%?',['There must be enough charge left to finish shutting down','15% is the maximum','To save the screen'],'Running out mid-shutdown can corrupt the card.'],
 fix:[['Settings page won’t load','Run sudo systemctl status pisugar-server and restart it with sudo systemctl restart pisugar-server.']]},

{t:'Close it up and final test',time:'30–45 min',
 g:'Build everything into the case and prove it works as a sealed, portable machine.',
 a:[
  ['Power off completely','Shut down and switch the battery off.',[
    'Run it, then switch the PiSugar off.'],[
    ['Shut down','sudo shutdown -h now','The green light stops']]],
  ['Route cables gently','No sharp bends, and leave the small loops of slack.',[
    'Tape or clip cables where they leave the case so a tug doesn’t reach the connector.']],
  ['Keep the cooler clear','Heat is the main enemy in a closed box.',[
    'No foam, Velcro or battery covering the cooler or vents.']],
  ['Close without force','If it needs pressing, something’s in the way.',[
    'Close the case. Nothing bulges, nothing pinches the ribbon or battery.']],
  ['Boot from the battery','With the case closed.',[
    'Turn the PiSugar on and check the screen and keyboard work.']],
  ['Charge without opening it','The charging port must be reachable.',[
    'Plug in the charger. The battery page shows charging.']],
  ['Check heat after 20 minutes','Closed-case temperature is what matters.',[
    'Use it for 20 minutes, then run the check.'],[
    ['Final health check','~/cyberdeck-tools/status.sh && vcgencmd get_throttled','Temp under 75 °C and throttled=0x0']]],
  ['One last cold start','The full portable routine.',[
    'Shut down, switch the battery off, wait 10 seconds, switch it on. It boots to a usable desktop.']]
 ],
 s:'The closed deck boots on battery, charges from outside, stays cool, and shuts down cleanly.',
 q:['The case only closes if you press hard. What do you do?',['Open it and find what’s in the way','Press harder','Remove the cooler'],'Pressure can crush the battery or ribbon.'],
 fix:[['Overheats in the case','Add vent holes above the cooler or use a case with a fan opening.']]}
]});
const c=window.PI_LAB&&PI_LAB.courses.find(x=>x.id==='cyberdeck');if(c)c.links=[['PiSugar wiki','https://github.com/PiSugar/PiSugar/wiki'],['PiSugar Power Manager','https://github.com/PiSugar/pisugar-power-manager-rs']];
})();
