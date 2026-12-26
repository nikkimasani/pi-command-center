/* Pi Lab v31 — detailed RetroPie on Raspberry Pi 5 (manual install with RetroPie-Setup; no official Pi 5 image). */
(()=>{
window.PI_DETAIL&&PI_DETAIL('retropie',{exact:true,
materials:['Raspberry Pi 5 with the official 27W power supply and active cooler','A separate microSD card just for gaming (32 GB or larger)','A TV or monitor with a micro-HDMI cable','A USB game controller (an Xbox or 8BitDo controller works well)','A USB keyboard for setup'],
safety:['Use a separate card — don’t risk the card from your other labs.','Only use games you legally own, or free homebrew games. Pi Lab doesn’t provide or link to ROMs.','Shut down from the menu before unplugging, or you can corrupt the card.'],
lessons:[
{t:'Know how RetroPie works on a Pi 5',time:'10 min',
 g:'Understand why the Pi 5 needs a manual install, and gather everything before starting.',
 a:[
  ['Why there’s no download for the Pi 5','RetroPie’s ready-made images stop at the Pi 4.',[
    'On a Pi 5 you install normal Raspberry Pi OS Lite first, then run RetroPie’s own setup script on top. That’s what this lab does.',
    'Ignore “RetroPie for Pi 5” images on random websites — they aren’t from the RetroPie project.']],
  ['Use a dedicated card','Keeps your other projects safe.',[
    'Label a microSD card “RetroPie”. Everything on it will be erased.']],
  ['Gather the hardware','You’ll need the keyboard until the controller is set up.',[
    'Pi 5 with active cooler fitted, 27W power supply, micro-HDMI cable to the TV, USB controller and USB keyboard.']]
 ],
 s:'You know the Pi 5 route is OS Lite + RetroPie-Setup, and everything is on the desk.',
 q:['How do you get RetroPie on a Pi 5?',['Install Raspberry Pi OS Lite, then run RetroPie-Setup','Download the official Pi 5 image','Copy files from a Pi 4 card'],'There’s no official Pi 5 image.'],
 links:[['RetroPie manual installation','https://retropie.org.uk/docs/Manual-Installation/']]},

{t:'Write Raspberry Pi OS Lite to the card',time:'20–30 min',
 g:'Use Imager on your computer to write the lightweight, no-desktop version of Raspberry Pi OS.',
 a:[
  ['Choose the device and OS','Lite has no desktop, so games get all the Pi’s power.',[
    'Open Raspberry Pi Imager. In the Device step, click Raspberry Pi 5. Click Next.',
    'In the OS step, click Raspberry Pi OS (other), then Raspberry Pi OS Lite (64-bit). Click Next.']],
  ['Choose the gaming card','Check the size twice — this erases it.',[
    'Insert the RetroPie card. In the Storage step, click the entry that matches its size. Click Next.']],
  ['Fill in Customisation','Same as Foundation, with a different name.',[
    'Hostname: retropie',
    'User: a lowercase username and a password you’ll remember.',
    'Wi-Fi: your network name and password.',
    'Remote access: turn on Enable SSH → Use password authentication. Click Next.']],
  ['Write and verify','Don’t remove the card until it says finished.',[
    'Click Write, then “I understand, erase and write”. Wait for Writing and Verifying to finish, then eject the card.']],
  ['Connect and boot','Power always goes in last.',[
    'Put the card in the Pi. Connect micro-HDMI (port 0, next to USB-C) to the TV, plug in the keyboard and controller, then plug in USB-C power.',
    'After a minute you’ll see a text login prompt — that’s correct for Lite. Log in with your username and password.']]
 ],
 s:'The Pi boots to a text login and you can sign in.',
 q:['Why Raspberry Pi OS Lite?',['No desktop, so emulators get all the power','It includes the games','It’s the only version Imager has'],'EmulationStation replaces the desktop.'],
 fix:[['Blank TV','Use the micro-HDMI port next to USB-C, and pick the right TV input.'],['Login says incorrect','Usernames are lowercase. Check Caps Lock.']]},

{t:'Update and download RetroPie-Setup',time:'15–25 min',
 g:'Bring the system up to date and download RetroPie’s official setup script.',
 a:[
  ['Update the system','Do this before the long install.',[
    'Run the command, then reboot if it installed a new kernel.'],[
    ['Update everything','sudo apt update && sudo apt full-upgrade -y','Finishes and the prompt returns'],
    ['Reboot','sudo reboot','Log back in afterwards']]],
  ['Install Git','RetroPie-Setup lives on GitHub.',[
    'Run it.'],[
    ['Install Git','sudo apt install -y git lsb-release','Installs, or already newest version']]],
  ['Download RetroPie-Setup','This copies the official script into your home folder.',[
    'Run it.'],[
    ['Download the setup script','git clone --depth=1 https://github.com/RetroPie/RetroPie-Setup.git','Cloning into RetroPie-Setup… done.']]],
  ['Open the setup menu','A blue text menu opens. Arrow keys move, Enter selects.',[
    'Run it. Read the menu, but don’t choose anything yet.'],[
    ['Start RetroPie-Setup','cd ~/RetroPie-Setup && sudo ./retropie_setup.sh','The RetroPie-Setup menu appears']]]
 ],
 s:'The RetroPie-Setup menu opens.',
 q:['Where should RetroPie-Setup come from?',['The official RetroPie GitHub repository','Any video description link','A random image site'],'Only the official source.'],
 fix:[['“Permission denied” running the script','Include sudo and the ./ at the start.']]},

{t:'Install RetroPie and start EmulationStation',time:'45–120 min',
 g:'Run the Basic Install and open the game menu for the first time.',
 a:[
  ['Choose Basic install','It installs EmulationStation (the game menu), RetroArch and the main emulators.',[
    'In the menu choose Basic install → Yes.',
    'On the newest Raspberry Pi OS, many parts are built from source, which can take one to two hours. That’s normal — leave it running.']],
  ['Don’t unplug it','The screen can sit still for long stretches.',[
    'Keep power connected. If the screen goes dark, press Shift — it’s just blanking.']],
  ['Turn on autostart','So the Pi boots straight into the game menu.',[
    'Back in the menu: Configuration / tools → autostart → Start EmulationStation at boot. Then OK and exit to the prompt.']],
  ['Reboot into EmulationStation','The first start asks you to set up a controller.',[
    'Run the reboot. EmulationStation opens and says “1 gamepad detected”.'],[
    ['Reboot','sudo reboot','EmulationStation starts']]]
 ],
 s:'The Basic install finished and EmulationStation opens after a reboot.',
 q:['The install seems frozen for 10 minutes. What do you do?',['Wait — building takes a long time','Unplug and retry','Reinstall the OS'],'Compiling shows little on screen.'],
 fix:[['Install ends with errors','Rerun sudo ./retropie_setup.sh → Update, then Basic install again. Check free space with df -h /.'],['Boots to text, not EmulationStation','Run emulationstation to start it, then redo the autostart setting.']]},

{t:'Set up the controller',time:'15–25 min',
 g:'Map every button on your controller so you can play without the keyboard.',
 a:[
  ['Start configuring','EmulationStation asks on first start.',[
    'Hold any button on your controller for a couple of seconds. A list of buttons to map appears.']],
  ['Map each button','Press the button the screen asks for.',[
    'Follow the on-screen order: D-pad, Start, Select, A, B, X, Y, shoulders, triggers, sticks.',
    'If your controller doesn’t have a button it asks for, hold any button to skip it.']],
  ['Set the hotkey','Hotkey + Start quits a game, so choose a button you won’t press by accident.',[
    'When it asks for Hotkey Enable, press Select. Then confirm with OK.']],
  ['Test the menus','Make sure you can move and select.',[
    'Move through the menu with the D-pad, select with A, go back with B.',
    'Keep the keyboard plugged in until the whole lab is done — it’s your backup.']]
 ],
 s:'The controller moves through the menus and the hotkey is set to Select.',
 q:['What does Hotkey + Start do in a game?',['Quits back to the menu','Deletes the save','Shuts off the TV'],'It’s how you leave a game.'],
 fix:[['Mapped a button wrong','Press Start → Configure Input → OK, and map again.']]},

{t:'Add one game you own',time:'20–30 min',
 g:'Copy one legal game into the right folder and check it plays.',
 a:[
  ['Use a game you’re allowed to use','Free homebrew games are the easiest legal option.',[
    'Use a backup of a game you own, or a free homebrew game from its author’s site. Pi Lab doesn’t provide ROMs.']],
  ['Find the right folder','Each console has its own folder.',[
    'Games go in ~/RetroPie/roms/<system>, e.g. ~/RetroPie/roms/nes for NES or ~/RetroPie/roms/snes for Super Nintendo.']],
  ['Copy one file from your computer','scp copies a file over the network. Run this on your computer, not the Pi.',[
    'In your computer’s Terminal, run the command with your file name and your Pi username.'],[
    ['Copy a game (on your computer)','scp mygame.nes yourname@retropie.local:~/RetroPie/roms/nes/','100% and the file name']]],
  ['Restart EmulationStation','It looks for new games when it starts.',[
    'Press Start → Quit → Restart EmulationStation. The NES system now appears.']],
  ['Play it','Check picture, sound and controls, then exit.',[
    'Open the system, choose the game, play for a minute.',
    'Press Hotkey (Select) + Start together to quit back to the menu.']]
 ],
 s:'One game appears, plays with sound, and Select + Start exits it.',
 q:['Where does a NES game go?',['~/RetroPie/roms/nes','The desktop','/boot'],'Each console has its own folder.'],
 fix:[['The system doesn’t appear','Check the file is in the right folder with the right extension (.nes, .sfc…), then restart EmulationStation.'],['scp: connection refused','SSH wasn’t enabled in Imager. On the Pi run sudo raspi-config → Interface Options → SSH → Yes.']]},

{t:'Check sound, picture and temperature',time:'20–30 min',
 g:'Fix sound and video one setting at a time, and make sure the Pi stays cool.',
 a:[
  ['Check the sound goes to the TV','The Pi 5 has no headphone jack — sound comes through HDMI (or USB/Bluetooth).',[
    'If there’s no sound, check the TV volume first.',
    'Then in EmulationStation: Start → Sound Settings → Audio card: default, Audio device: HDMI.']],
  ['Change one setting at a time','So you know what actually helped.',[
    'Play the same scene before and after each change. Leave video settings at their defaults unless something looks wrong.']],
  ['Don’t overclock to fix problems','Most slowdowns are power, cooling or the wrong emulator.',[
    'Use the official 27W supply and the active cooler before anything else.']],
  ['Check temperature while playing','Under 80 °C during play is fine.',[
    'Press F4 on the keyboard to get to a prompt (or SSH in from your computer) and run the command.'],[
    ['Check temperature','vcgencmd measure_temp','temp=62.0\'C (anything under 80 is fine)']]]
 ],
 s:'Sound comes through the TV, picture looks right, and the Pi stays under 80 °C while playing.',
 q:['Game is slow. What should you check first?',['Power supply and cooling','Overclock it','Add more games'],'Fix the basics first.'],
 fix:[['Black borders or wrong size','Usually fine to leave. If needed: Start → (in game) Hotkey + X → RetroArch menu → Video → Scaling.']]},

{t:'Learn safe shutdown',time:'10–15 min',
 g:'Always shut down from the menu, then prove your settings survive a restart.',
 a:[
  ['Use the Quit menu','Pulling the power can corrupt the card.',[
    'In EmulationStation press Start → Quit → Shutdown System → Yes.']],
  ['Wait for the light','The green light stops flickering when it’s safe.',[
    'Wait until the green light has been still for a few seconds, then unplug or switch off.']],
  ['Start it again','Your controller setup and game should still be there.',[
    'Plug power back in. EmulationStation opens, the controller works, and your game is listed.']]
 ],
 s:'You can shut down from the controller and everything is still there after power-on.',
 q:['How should you turn the console off?',['Start → Quit → Shutdown System','Unplug it','Hold the TV power button'],'Then wait for the green light to stop.'],
 fix:[['Controller settings lost','The Pi was unplugged before it finished saving. Reconfigure and always use Shutdown System.']]},

{t:'Final controller-only test',time:'15–20 min',
 g:'Play from power-on to shutdown using only the controller.',
 a:[
  ['Power on','Hands off the keyboard from here.',[
    'Plug in power and wait for EmulationStation.']],
  ['Pick and play your test game','Use the same game as before so you’re testing one thing.',[
    'Navigate with the controller only and play for a couple of minutes. Check picture, sound and buttons.']],
  ['Exit and shut down','The full routine.',[
    'Select + Start to quit the game, then Start → Quit → Shutdown System.']],
  ['Know how to update later','RetroPie updates through the same script.',[
    'From a prompt: run the setup script → Update. Updates on a Pi 5 can take a while and occasionally change things, so update when you have time to test.'],[
    ['Open RetroPie-Setup later','cd ~/RetroPie-Setup && sudo ./retropie_setup.sh','The setup menu (choose Update)']]]
 ],
 s:'You played from power-on to shutdown using only the controller.',
 q:['Why use the same test game for the final check?',['Only one thing changes, so problems are easy to spot','It’s faster to download','RetroPie requires it'],'Change one variable at a time.']}
]});
const c=window.PI_LAB&&PI_LAB.courses.find(x=>x.id==='retropie');if(c)c.links=[['RetroPie manual installation','https://retropie.org.uk/docs/Manual-Installation/'],['RetroPie docs','https://retropie.org.uk/docs/']];
})();
