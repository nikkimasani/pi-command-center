/* Pi Lab v31 — detailed Raspberry Pi 5 Foundation (the Pi setup lab).
 * Replaces the terse Foundation phases with click-by-click sub-steps, the right
 * commands in the right phase, troubleshooting, and real quick checks.
 * Action format: [title, summary, [sub-steps...]]. Loaded after the v28 content
 * files and before lab-v20.js, which applies photos by lesson index. */
(()=>{
const D=window.PI_LAB;if(!D)return;
const c=D.courses.find(x=>x.id==='foundation');if(!c)return;
c.materials=[
  'Raspberry Pi 5 (any memory size)',
  'Official Raspberry Pi 27 W USB-C power supply (or a 5 V / 5 A USB-C PD supply)',
  'microSD card, 32 GB or larger (A2 class recommended), that you are happy to erase',
  'microSD card reader for your computer (built-in slot or USB adapter)',
  'Windows, Mac, or Linux computer with internet access',
  'micro-HDMI to HDMI cable (or micro-HDMI adapter) and a monitor or TV',
  'USB keyboard and mouse',
  'Ethernet cable (optional, useful if Wi-Fi gives you trouble)'
];
c.safety=[
  'Keep the USB-C power cable unplugged while you insert or remove the microSD card or change cables.',
  'Raspberry Pi Imager erases the card you pick. Check the name and size before you write.',
  'Always shut the Pi down from the operating system before you unplug power.',
  'Hold the board by its edges and keep it off metal surfaces and loose screws.'
];
const L=c.lessons;
const set=(i,o)=>{if(L[i])Object.assign(L[i],o)};

set(0,{
  title:'Prepare a safe Raspberry Pi workbench',time:'15–20 min',
  goal:'Lay out every part, learn where each connector goes on the Pi 5, and pick the microSD card you will erase — all with the power unplugged.',
  actions:[
    ['Clear a safe work area','You want a dry, uncluttered, non-metal surface with room for the Pi, monitor, keyboard, and mouse.',[
      'Clear the table of drinks, loose screws, and metal tools.',
      'Put down a cloth, cardboard, or the Pi’s box as a non-conductive mat.',
      'Make sure a wall outlet or power strip is within reach of the monitor and the Pi power supply.']],
    ['Unbox and lay out every part','Put each item in a row so you can tick it off against the materials list.',[
      'Take the Raspberry Pi 5 out of its anti-static bag. Hold it by the edges, not the components.',
      'Lay out the power supply, microSD card, card reader, micro-HDMI cable, keyboard, and mouse.',
      'Read the label on the power supply. It should say 5V and 5A (27W) or be the official Raspberry Pi 27W supply.',
      'Leave the power supply unplugged from the wall for now.']],
    ['Learn the Pi 5 ports','Knowing which port is which means you will never force a cable into the wrong place.',[
      'Find the USB-C port on the short edge — this is power only.',
      'Next to it are two small micro-HDMI ports. The one closest to USB-C is HDMI 0; use that one for your monitor.',
      'On the opposite short edge are four USB ports (two blue USB 3.0, two black USB 2.0) and the Ethernet port.',
      'The microSD slot is on the underside of the board, at the end opposite the USB ports.']],
    ['Choose the microSD card you will erase','Everything on the card will be deleted, so pick one with nothing you need.',[
      'Read the size printed on the card (for example 32 GB or 64 GB) and remember it.',
      'If the card has photos or files you want, copy them off first.',
      'Unplug any USB drives or external disks from your computer so you cannot pick the wrong one later.']],
    ['Check the display cable','The Pi 5 uses micro-HDMI, which is smaller than the HDMI on your monitor.',[
      'Look at both ends of your cable: the small end goes into the Pi, the full-size end into the monitor.',
      'If your cable is HDMI on both ends, you need a micro-HDMI adapter for the Pi end.',
      'Never push a connector that will not slide in easily. Check the shape and turn it over.']]
  ],
  commands:[],
  success:'Every part is laid out and checked, you know which port is HDMI 0 and where the microSD slot is, and the Pi is still unplugged.',
  check:{q:'Which cable do you plug in last, right before the first boot?',options:['USB-C power','The microSD card','The micro-HDMI cable'],answer:0,why:'Power always goes in last, after the card, display, keyboard, and mouse are connected.'},
  troubleshoot:[
    ['The power supply is not the official one','Check the label for 5V 5A (or 27W) USB-C PD. Phone chargers often give only 3A, which causes low-voltage warnings and random crashes on a Pi 5.'],
    ['My monitor has no HDMI input','Use a micro-HDMI to DisplayPort/DVI adapter cable, or a TV with HDMI. VGA needs an active converter.']
  ]
});

set(1,{
  title:'Install Raspberry Pi Imager on your computer',time:'10–20 min',
  goal:'Download and open Raspberry Pi Imager, the official free app that puts Raspberry Pi OS onto your microSD card.',
  actions:[
    ['Open the official download page','Do this on your regular computer — not on the Pi.',[
      'Open a web browser and go to raspberrypi.com/software (the link is under Official sources).',
      'Scroll to the “Install Raspberry Pi OS using Raspberry Pi Imager” section.']],
    ['Download the version for your computer','Pick the button that matches the computer you are using right now.',[
      'Windows: click “Download for Windows”. A file named like imager_2.x.x.exe downloads.',
      'Mac: click “Download for macOS”. A .dmg file downloads.',
      'Linux (Ubuntu/Debian): you can download it, or install it with the Terminal command in this phase.']],
    ['Install Imager','Run the installer the normal way for your system.',[
      'Windows: open the .exe from your Downloads folder. If a blue “Windows protected your PC” box appears, click More info, then Run anyway. Click Yes when asked to allow changes, then follow the installer.',
      'Mac: open the .dmg and drag Raspberry Pi Imager into the Applications folder. Open it from Applications; if macOS asks, click Open.',
      'Linux: run the install command below in Terminal, then open Raspberry Pi Imager from your app menu.']],
    ['Open Imager and look at the steps','Imager walks you through the setup one stage at a time.',[
      'Open Raspberry Pi Imager. If it offers an update, accept it.',
      'You will see the stages listed: Device, OS, Storage, Customisation, Writing.',
      'Leave it open — the next phase starts here.']]
  ],
  commands:[
    ['Linux only: install Imager from the package manager','sudo apt install rpi-imager','The install finishes and returns to the prompt. Skip this on Windows and Mac.']
  ],
  success:'Raspberry Pi Imager is open on your computer and shows the Device step.',
  check:{q:'Where do you install Raspberry Pi Imager?',options:['On your regular computer','On the Raspberry Pi','On the microSD card'],answer:0,why:'Imager runs on your Windows, Mac, or Linux computer and writes the OS onto the card for the Pi.'},
  troubleshoot:[
    ['Windows blocks the installer','Click More info, then Run anyway. If your work laptop blocks installs completely, use a personal computer.'],
    ['Mac says the app can’t be opened','Open System Settings → Privacy & Security, scroll down, and click Open Anyway next to Raspberry Pi Imager.'],
    ['The download is very slow or fails','Try again on a wired or stronger connection. Imager is about 50 MB; the OS it downloads later is about 1.5 GB.']
  ],
  links:[['Raspberry Pi Imager download','https://www.raspberrypi.com/software/'],['Getting started guide','https://www.raspberrypi.com/documentation/computers/getting-started.html']]
});

set(2,{
  title:'Choose Raspberry Pi 5, Raspberry Pi OS, and the correct card',time:'10–15 min',
  goal:'Tell Imager which board you have, which operating system to install, and exactly which card to write to.',
  actions:[
    ['Insert the microSD card into your computer','Use your computer’s card slot or a USB card reader.',[
      'Slide the microSD card into the reader (use the full-size SD adapter if your slot needs it).',
      'Wait a few seconds. If your computer offers to format the card or open it, close that window — do not format it.']],
    ['Choose your device','This makes sure Imager only shows software that works on a Pi 5.',[
      'In Imager’s Device step, click Raspberry Pi 5.',
      'Click Next.']],
    ['Choose the operating system','Use the standard desktop version for all the labs.',[
      'In the OS step, click Raspberry Pi OS (64-bit). It is at the top and marked as recommended.',
      'Do not choose “Lite” — it has no desktop, and the labs expect one.',
      'Click Next.']],
    ['Choose your microSD card','This is the most important click in the whole setup.',[
      'In the Storage step, find the entry whose size matches your card (for example 31.9 GB for a 32 GB card).',
      'Click it. If you see more than one removable drive and you are not sure which is the card, stop, unplug the others, and come back.',
      'Click Next.']]
  ],
  commands:[],
  success:'Imager shows Raspberry Pi 5, Raspberry Pi OS (64-bit), and your microSD card selected, and you are on the Customisation step.',
  check:{q:'You see two removable drives in the Storage list and aren’t sure which is the card. What do you do?',options:['Unplug the other drive and check again','Pick the bigger one','Pick either — Imager will warn you'],answer:0,why:'Imager erases whatever you select. Remove the doubt before you continue.'},
  troubleshoot:[
    ['My card does not appear in Storage','Take it out and push it back in firmly, try a different USB port or reader, and click the Storage step again. Some built-in laptop readers do not work — a cheap USB reader usually does.'],
    ['The card shows a much smaller size than printed','Cards show slightly less (a 32 GB card shows about 29–31.9 GB). If a 64 GB card shows 8 GB or less, it may be fake or damaged — use another card.']
  ]
});

set(3,{
  title:'Configure hostname, account, Wi-Fi, locale, and SSH',time:'10–15 min',
  goal:'Pre-set the Pi’s name, your login, your Wi-Fi, and remote access so it is ready the moment it first boots.',
  actions:[
    ['Choose a hostname','The hostname is your Pi’s name on the network.',[
      'In Customisation → Hostname, type a short name like pi-lab (lowercase letters, numbers, and hyphens only).',
      'Write it down. Later you will reach the Pi as pi-lab.local.']],
    ['Set your location','This sets the clock, the keyboard layout, and the legal Wi-Fi channels.',[
      'In Localisation, choose the capital city nearest you (for example “Washington, D.C. (United States)” or your own country’s capital).',
      'Check that the time zone (for example America/Chicago) and keyboard layout (for example us) are right; change them if not.']],
    ['Create your user account','This is the username and password you will log in with. There is no default “pi” account anymore.',[
      'In User, type a username in lowercase, for example nikki.',
      'Type a password you will remember, and type it again to confirm.',
      'Write the username down. Keep the password somewhere private — never in project notes or code.']],
    ['Enter your Wi-Fi','The Pi will join your network on first boot.',[
      'In Wi-Fi, choose Secured.',
      'Type your Wi-Fi network name (SSID) exactly as it appears on your phone — capitals and spaces matter.',
      'Type the Wi-Fi password carefully. Leave Hidden SSID off unless your network is hidden.',
      'If your router has separate 2.4 GHz and 5 GHz names, either works on a Pi 5.']],
    ['Turn on SSH','SSH lets you control the Pi from your computer’s Terminal later.',[
      'In Remote access, switch Enable SSH on.',
      'Choose Use password authentication (the simplest option for beginners).',
      'Skip Raspberry Pi Connect for now — you can add it later.',
      'Click Next to leave Customisation.']]
  ],
  commands:[],
  success:'Hostname, location, user, Wi-Fi, and SSH are all filled in, and Imager is on the Writing step.',
  check:{q:'What username will you use to log in to the Pi?',options:['The one you just created in Imager','Always “pi”','Your Wi-Fi network name'],answer:0,why:'New Raspberry Pi OS installs only have the account you create in Imager.'},
  troubleshoot:[
    ['I don’t see a Customisation step','Customisation only appears for Raspberry Pi OS. Go back to the OS step and choose Raspberry Pi OS (64-bit).'],
    ['I’m not sure of my Wi-Fi name','On your phone, open Wi-Fi settings and copy the name exactly. Or plug the Pi into your router with an Ethernet cable on first boot — no Wi-Fi details needed.']
  ]
});

set(4,{
  title:'Write and verify the Raspberry Pi OS card',time:'10–25 min',
  goal:'Write Raspberry Pi OS to the card, let Imager verify it, and eject it safely.',
  actions:[
    ['Do a final check','Writing erases the card completely.',[
      'Look at the summary: Raspberry Pi 5, Raspberry Pi OS (64-bit), and the storage name and size of your card.',
      'If anything looks wrong, click Back and fix it.']],
    ['Start writing','Imager downloads Raspberry Pi OS and writes it to the card.',[
      'Click Write.',
      'Read the warning, then click “I understand, erase and write”.',
      'If your computer asks for your password or for permission, allow it.']],
    ['Wait for writing and verifying','This usually takes 5–20 minutes depending on your internet and card speed.',[
      'The progress bar shows Writing, then Verifying.',
      'Do not remove the card when Writing reaches 100% — verifying checks that every byte was written correctly.',
      'Wait for the “Write complete” or “Finished” message.']],
    ['Eject the card','Imager usually ejects it for you.',[
      'If Imager says the card was ejected, simply pull it out.',
      'If not, eject it first (Windows: the USB icon in the taskbar → Eject; Mac: drag it to the Trash/Eject).',
      'If Windows pops up saying the drive needs to be formatted, click Cancel — that is normal for a Pi card.',
      'Close Imager.']]
  ],
  commands:[],
  success:'Imager reported that writing and verification finished, and the card has been ejected.',
  check:{q:'Writing reaches 100%. What next?',options:['Wait for verifying to finish','Pull the card out right away','Click Write again'],answer:0,why:'Verification makes sure the card works. Removing it early can leave you with a card that won’t boot.'},
  troubleshoot:[
    ['Write failed or verification failed','Try a different USB port or card reader, then write again. If it fails twice, the card is likely faulty — use another one.'],
    ['Windows says “You need to format the disk”','Click Cancel. Windows can’t read the Pi’s Linux partition. Never format it.'],
    ['Antivirus blocked the write','Allow Raspberry Pi Imager in your antivirus temporarily, or try again after closing other apps that might be using the card.']
  ]
});

set(5,{
  title:'Connect the Pi for first boot',time:'10–20 min',
  goal:'Connect everything in the safe order and reach the Raspberry Pi desktop for the first time.',
  actions:[
    ['Insert the microSD card','With power unplugged, put the card in the Pi.',[
      'Turn the Pi over. Find the microSD slot at the edge opposite the USB ports.',
      'Hold the card with the gold contacts facing up toward the board.',
      'Slide it in until it stops. It sits flush and does not click.']],
    ['Connect the monitor','Use HDMI 0, the micro-HDMI port closest to USB-C.',[
      'Plug the small end of the cable into HDMI 0 on the Pi.',
      'Plug the other end into your monitor and turn the monitor on.',
      'Set the monitor to the matching HDMI input.']],
    ['Connect keyboard and mouse','Any USB port works.',[
      'Plug the keyboard and mouse into the USB ports (wireless dongles work too).',
      'Optional: plug in an Ethernet cable from your router.']],
    ['Plug in power last','The Pi 5 has a power button, but it also turns on as soon as power is connected.',[
      'Plug the power supply into the wall.',
      'Plug the USB-C end into the Pi.',
      'The status LED turns on and the green light flickers while it reads the card.']],
    ['Wait for the desktop','The first boot is slower than normal and may restart once by itself.',[
      'You will see a rainbow or Raspberry Pi logo, then text scrolling, then the desktop. This can take 2–5 minutes.',
      'Do not unplug it while it is starting — it is setting up the card.',
      'When the desktop appears, move the mouse to confirm everything responds.',
      'If a welcome window appears, follow it; your settings from Imager are already filled in.']]
  ],
  commands:[],
  success:'The Raspberry Pi desktop is on screen and the keyboard and mouse work.',
  check:{q:'Which micro-HDMI port should the monitor use?',options:['HDMI 0, closest to the USB-C port','HDMI 1, farther from USB-C','Either one, it makes no difference to boot'],answer:0,why:'HDMI 0 is the primary display port. Using it avoids a blank screen on first boot.'},
  troubleshoot:[
    ['Nothing on the screen','Unplug power. Move the cable to HDMI 0 (closest to USB-C), check the monitor input, then plug power back in.'],
    ['Only a red light, no green flicker','The Pi can’t read the card. Unplug power, reseat the card (contacts facing the board), and try again. If it still fails, rewrite the card in Imager.'],
    ['A lightning bolt or low-voltage warning appears','Your power supply is too weak. Use the official 27W supply.'],
    ['It keeps restarting over and over','One restart is normal. Endless restarts usually mean a weak power supply or a bad card write.']
  ]
});

set(6,{
  title:'Verify networking and update Raspberry Pi OS',time:'15–30 min',
  goal:'Confirm the Pi is online, then install all the latest updates.',
  actions:[
    ['Check the network connection','The network icon is at the top-right of the screen.',[
      'Look at the top-right corner. A Wi-Fi fan icon (or two arrows for Ethernet) means you are connected.',
      'If you see a red X or no signal, click the icon, pick your Wi-Fi network, and type the password.']],
    ['Open Terminal','Terminal is where you type commands.',[
      'Press Ctrl+Alt+T, or click the Raspberry menu (top-left) → Accessories → Terminal.',
      'A black window opens with a prompt like nikki@pi-lab:~ $ .']],
    ['Confirm the Pi has an address and internet','Run the two commands below on the Pi.',[
      'Tap Copy below, then right-click in Terminal and choose Paste (or press Ctrl+Shift+V). Press Enter.',
      'hostname -I should print an address like 192.168.1.42. Write it down.',
      'The ping test should show 3 replies and “0% packet loss”.']],
    ['Install updates','This brings every installed program up to date. It can take 5–20 minutes.',[
      'Run sudo apt update. Type your password if asked — nothing appears as you type; that is normal. Press Enter.',
      'When the prompt returns, run sudo apt full-upgrade -y.',
      'Wait until the prompt comes back. Do not close Terminal or unplug the Pi while it works.']],
    ['Restart','Restarting loads the updates cleanly.',[
      'Run sudo reboot.',
      'Wait for the desktop to come back, then check the network icon again.']]
  ],
  commands:[
    ['Show the Pi’s network address','hostname -I','One or more numbers like 192.168.1.42 are printed. If nothing prints, the Pi is not connected.'],
    ['Test the internet connection','ping -c 3 raspberrypi.com','Three reply lines, then “3 packets transmitted, 3 received, 0% packet loss”.'],
    ['Refresh the list of available updates','sudo apt update','Lines starting with Hit or Get, ending with “All packages are up to date” or “N packages can be upgraded”.'],
    ['Install all updates','sudo apt full-upgrade -y','Packages download and install, then the prompt returns.'],
    ['Restart the Pi','sudo reboot','Terminal closes, the screen goes blank, and the desktop returns in about a minute.']
  ],
  success:'The Pi is online, fully updated, and has restarted back to the desktop.',
  check:{q:'Why run sudo apt update before sudo apt full-upgrade?',options:['It downloads the latest list of available updates','It deletes old files','It turns on Wi-Fi'],answer:0,why:'update refreshes the list; full-upgrade then installs everything on that list.'},
  troubleshoot:[
    ['hostname -I prints nothing','The Pi is not on the network. Click the network icon and reconnect to Wi-Fi, or plug in an Ethernet cable.'],
    ['ping says “Temporary failure in name resolution”','The Pi has no internet. Check your Wi-Fi password, restart your router, or try Ethernet.'],
    ['apt says “Could not get lock”','Another update is already running in the background. Wait 5 minutes and try again.'],
    ['I typed my password but nothing appeared','That’s normal — Linux hides passwords as you type. Type it and press Enter.']
  ]
});

set(7,{
  title:'Prove SSH and basic system health',time:'15–25 min',
  goal:'Control the Pi from your computer over SSH, run a quick health check, and learn the safe way to shut down.',
  actions:[
    ['Open a terminal on your computer','You are now working on your regular computer, not the Pi.',[
      'Windows: press the Windows key, type Terminal (or PowerShell), and open it.',
      'Mac: press Cmd+Space, type Terminal, and press Enter.',
      'Make sure your computer is on the same Wi-Fi network as the Pi.']],
    ['Connect to the Pi with SSH','Use the username and hostname you set in Imager.',[
      'Type ssh, a space, your username, @, your hostname, then .local — for example ssh nikki@pi-lab.local — and press Enter.',
      'The first time, it asks “Are you sure you want to continue connecting?”. Type yes and press Enter.',
      'Type your Pi password (it stays invisible) and press Enter.',
      'The prompt changes to something like nikki@pi-lab:~ $ — you are now typing on the Pi.']],
    ['Run the health check','These commands report the Pi’s name, temperature, power, storage, and memory.',[
      'Copy and run each command below in order, comparing what you see with “Then look for”.',
      'Temperature under about 60°C at rest is normal.',
      'get_throttled should say throttled=0x0. Anything else usually means the power supply is too weak.']],
    ['Leave SSH and shut down safely','Never just pull the plug.',[
      'Type exit to close the SSH session; your computer’s normal prompt returns.',
      'On the Pi (in its own Terminal), run sudo shutdown -h now.',
      'Wait until the green light stops flashing (about 10–20 seconds). Then unplug USB-C power.']]
  ],
  commands:[
    ['Connect from your computer (replace the example names with yours)','ssh nikki@pi-lab.local','After yes and your password, the prompt shows your username and the Pi’s hostname.'],
    ['If .local doesn’t work, connect by address','ssh nikki@192.168.1.42','Use the address you wrote down from hostname -I.'],
    ['Show the hostname','hostname','Your Pi’s name, for example pi-lab.'],
    ['Check temperature','vcgencmd measure_temp','Something like temp=48.0\'C.'],
    ['Check for power problems','vcgencmd get_throttled','throttled=0x0 means no low-voltage or overheating has happened.'],
    ['Check free storage','df -h /','A line for / showing Size, Used, and Avail. Several GB available is healthy.'],
    ['Check memory','free -h','Total, used, and available memory are shown.'],
    ['Close the SSH session','exit','“Connection to pi-lab.local closed.” and your computer’s own prompt returns.'],
    ['Shut down the Pi safely','sudo shutdown -h now','The Pi powers off; wait for the green light to stop before unplugging.']
  ],
  success:'You connected over SSH, the health checks look normal (throttled=0x0), and you shut the Pi down safely.',
  check:{q:'vcgencmd get_throttled returns throttled=0x0. What does that mean?',options:['No power or overheating problems','The Pi is turned off','SSH is disabled'],answer:0,why:'0x0 means no throttling or under-voltage has been recorded since boot.'},
  troubleshoot:[
    ['“Could not resolve hostname pi-lab.local”','Use the IP address instead (ssh username@192.168.x.x). Check that your computer and the Pi are on the same network.'],
    ['“Connection refused”','SSH is off. On the Pi, open Raspberry menu → Preferences → Raspberry Pi Configuration → Interfaces and turn SSH on.'],
    ['“Permission denied, please try again”','Check the username (lowercase) and password. The username is the one from Imager, not “pi”.'],
    ['“REMOTE HOST IDENTIFICATION HAS CHANGED”','This happens after you rewrite the card. On your computer, run ssh-keygen -R pi-lab.local, then connect again.']
  ],
  links:[['Remote access with SSH','https://www.raspberrypi.com/documentation/computers/remote-access.html'],['Raspberry Pi OS updates','https://www.raspberrypi.com/documentation/computers/os.html']]
});
// Put each command on the step that uses it, so every card is self-contained.
const attach=(i,map)=>{const l=L[i];if(!l)return;Object.entries(map).forEach(([a,idx])=>{const act=l.actions[+a];if(act)act[3]=idx.map(n=>l.commands[n]).filter(Boolean)})};
attach(1,{2:[0]});
attach(6,{2:[0,1],3:[2,3],4:[4]});
attach(7,{1:[0,1],2:[2,3,4,5,6],3:[7,8]});
})();
