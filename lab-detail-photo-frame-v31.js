/* Pi Lab v31 — detailed Digital Photo Frame. */
(()=>{
const LAUNCH='#!/bin/bash\nexec feh --fullscreen --auto-zoom --scale-down --slideshow-delay 30 --hide-pointer --randomize "$HOME/Pictures/frame"';
window.PI_DETAIL&&PI_DETAIL('photo-frame',{
materials:['A Raspberry Pi 5 that finished the Foundation lab','The monitor or screen you will use as the frame (HDMI or DSI)','Photos you own or have permission to use (copies — keep the originals elsewhere)','USB flash drive (optional, for copying photos)','Keyboard and mouse for setup'],
lessons:[
{t:'Prepare the frame display and photo library',time:'20–30 min',
 g:'Set the screen orientation and create the folders the slideshow will use.',
 a:[
  ['Connect the frame screen','Use the screen you’ll actually hang up.',[
    'With the Pi off, connect the frame screen (HDMI 0 for HDMI screens). Plug in power and boot.',
    'If the frame will be tall (portrait), open Raspberry menu → Preferences → Screen Configuration, right-click the screen → Orientation → choose the rotation, then Apply and OK.']],
  ['Create the two photo folders','frame is what the slideshow shows; frame-incoming is for checking new photos first.',[
    'Open Terminal (Ctrl+Alt+T) and run the command below.'],[
    ['Create the folders','mkdir -p ~/Pictures/frame ~/Pictures/frame-incoming','No output means both folders were created.']]],
  ['Copy 5–10 test photos','Start small so testing is quick. Use both tall and wide photos.',[
    'From a USB drive: plug it into the Pi. A file window opens — copy 5–10 photos into Pictures → frame.',
    'Or from your computer over the network: run the scp command on your computer, in the folder that holds your photos (replace the names).',
    'Eject the USB drive from the desktop (eject icon at the top-right) before unplugging it.'],[
    ['From your computer: copy photos to the Pi','scp *.jpg yourname@yourhostname.local:~/Pictures/frame/','Each file name scrolls by with 100%.']]],
  ['Check what’s in the folder','Make sure the photos arrived.',[
    'Run the list command on the Pi.'],[
    ['List the frame photos','ls -l ~/Pictures/frame','Your photo file names are listed.']]]
 ],
 s:'The screen orientation is set and ~/Pictures/frame holds a small set of test photos.',
 q:['Why start with only a few photos?',['You can tune settings quickly before adding hundreds','The Pi can only hold ten photos','Linux deletes big folders'],'Small tests are fast to repeat.'],
 fix:[['scp says “Could not resolve hostname”','Use the Pi’s IP address instead (run hostname -I on the Pi).'],['The USB drive doesn’t open','Wait 10 seconds, or open the File Manager and look for the drive in the left panel.']]},

{t:'Install and test the slideshow viewer',time:'20–30 min',
 g:'Install feh, a small image viewer, and run a test slideshow.',
 a:[
  ['Install feh','A lightweight slideshow program.',[
    'Run the install command.'],[
    ['Install feh','sudo apt update && sudo apt install -y feh','The install finishes and returns to the prompt.']]],
  ['Run a quick test slideshow','Photos change every 5 seconds for testing.',[
    'Run the slideshow command. The screen fills with your first photo.',
    'Watch several photos. Tall and wide photos should fit the screen without being stretched.'],[
    ['Start a test slideshow','feh --fullscreen --auto-zoom --scale-down --slideshow-delay 5 --hide-pointer ~/Pictures/frame','Photos fill the screen and change every 5 seconds.']]],
  ['Learn the controls','You’ll need these later.',[
    'Right arrow: next photo. Left arrow: previous photo.',
    'q or Escape: quit the slideshow.',
    'Press q now to return to the desktop.']]
 ],
 s:'The slideshow runs full-screen with good scaling and you can quit it with q.',
 q:['What should you check before setting up autostart?',['Full-screen scaling and how to quit','Only the folder name','The SSH password'],'You need to know how to get back to the desktop.'],
 fix:[['“feh: No loadable images”','The folder is empty or has no image files. Run ls ~/Pictures/frame.'],['The slideshow opens in a small window','Make sure --fullscreen is in the command.']]},

{t:'Normalize photo orientation and remove problem files',time:'25–35 min',
 g:'Make sure every photo shows the right way up and remove files that aren’t photos.',
 a:[
  ['Check each file is an image','The file command reports what each file really is.',[
    'Run the check below. Every line should say JPEG, PNG, or another image type.'],[
    ['Check file types','file ~/Pictures/frame/*','Lines like “JPEG image data” for every file.']]],
  ['Fix sideways photos automatically','Phone photos store their rotation in hidden data (EXIF). This tool applies it.',[
    'Install the tool, then run the rotate command once on the folder.'],[
    ['Install the rotation tool','sudo apt install -y exiftran','The install finishes.'],
    ['Rotate photos to match their EXIF data','exiftran -ai ~/Pictures/frame/*.jpg','Each JPEG is processed; sideways photos are turned upright.']]],
  ['Move problem files out','Don’t delete — move them aside to review.',[
    'Note any file that is not an image, very blurry, or still sideways.',
    'Move it to frame-incoming with the command below (replace the file name).'],[
    ['Move one file out of the slideshow','mv ~/Pictures/frame/problem-photo.jpg ~/Pictures/frame-incoming/','The file disappears from frame and appears in frame-incoming.']]],
  ['Retest','Every remaining photo should show cleanly.',[
    'Run the test slideshow again and watch every photo once. Press q when done.'],[
    ['Retest the slideshow','feh --fullscreen --auto-zoom --scale-down --slideshow-delay 5 --hide-pointer ~/Pictures/frame','Every photo displays the right way up.']]]
 ],
 s:'Every file in the frame folder is a good photo that shows the right way up.',
 q:['Why move problem files instead of deleting them?',['You keep the original while you decide','mv makes them sharper','feh needs a second folder'],'Moving keeps your only copy safe.'],
 fix:[['A photo is still sideways','Open it on your computer, rotate and save it, then copy it back.'],['HEIC photos from an iPhone don’t show','Convert them to JPEG on your phone or computer first (iPhone: Settings → Camera → Formats → Most Compatible for future photos).']]},

{t:'Create the everyday slideshow launcher',time:'20–25 min',
 g:'Put all the slideshow settings in one small script so they’re easy to change.',
 a:[
  ['Create the launcher script','One file holds every setting.',[
    'Run the nano command, paste the two script lines, save (Ctrl+O, Enter), and exit (Ctrl+X).',
    '--slideshow-delay 30 means a new photo every 30 seconds. Change it if you like.',
    'Remove --randomize if you want photos in file-name order.'],[
    ['Create the script','nano ~/photo-frame.sh','An empty nano window.'],
    ['Script (paste into nano)',LAUNCH,'Two lines in the file.']]],
  ['Make it runnable and test it','The script should behave exactly like your test command.',[
    'Run the chmod command, then run the script. Press q to quit.'],[
    ['Make it runnable','chmod +x ~/photo-frame.sh','No output means it worked.'],
    ['Run the launcher','~/photo-frame.sh','The slideshow starts full-screen with your chosen timing.']]]
 ],
 s:'~/photo-frame.sh starts the slideshow with your everyday settings.',
 q:['Why use a launcher script?',['All settings live in one easy place','It sharpens photos','It replaces the photo folder'],'Change it once and every start uses the new settings.'],
 fix:[['“Permission denied”','Run chmod +x ~/photo-frame.sh again.']]},

{t:'Start the photo frame automatically with the desktop',time:'25–35 min',
 g:'Make the slideshow start by itself whenever the Pi turns on.',
 a:[
  ['Find your username','The autostart line needs your exact home folder.',[
    'Run whoami and note the name.'],[
    ['Show your username','whoami','For example nikki.']]],
  ['Open the desktop autostart file','Raspberry Pi OS’s desktop (labwc) runs the commands in this file at login.',[
    'Create the folder, then open the file with nano.'],[
    ['Create the folder','mkdir -p ~/.config/labwc','No output.'],
    ['Open the autostart file','nano ~/.config/labwc/autostart','nano opens (the file may be empty).']]],
  ['Add the start line','The 5-second pause lets the desktop finish loading.',[
    'On a new line at the bottom, paste the line below and replace YOURNAME with your username.',
    'Save (Ctrl+O, Enter) and exit (Ctrl+X).'],[
    ['Line to add (replace YOURNAME)','sleep 5 && /home/YOURNAME/photo-frame.sh &','The line is at the end of the file.']]],
  ['Make sure the Pi logs in by itself','Autostart only runs after the desktop logs in.',[
    'Open Raspberry menu → Preferences → Raspberry Pi Configuration → System.',
    'Set Auto login to on (Desktop Autologin), then click OK.']],
  ['Reboot and watch','Don’t touch the keyboard.',[
    'Run sudo reboot. The desktop appears, then after about 5 seconds the slideshow starts.',
    'Press q once, then run ~/photo-frame.sh to confirm manual start still works.'],[
    ['Reboot','sudo reboot','The slideshow starts by itself after the desktop loads.']]]
 ],
 s:'After a reboot the slideshow starts by itself, and you can still quit and restart it.',
 q:['What should the autostart line run?',['The tested photo-frame.sh script','Raspberry Pi Imager','The microSD card'],'Reuse the launcher you already proved works.'],
 fix:[['Nothing starts after login','Run ~/photo-frame.sh by hand. If that works, check the autostart line’s username and that Auto login is on.'],['It starts on the wrong screen or rotated','Set orientation again in Screen Configuration, Apply, then OK.']]},

{t:'Build a safe photo-update workflow',time:'20–30 min',
 g:'Add new photos safely: copy to incoming, check, then approve.',
 a:[
  ['Copy new photos to incoming','Never copy straight into the live folder.',[
    'Use a USB drive or the scp command from your computer to copy new photos into ~/Pictures/frame-incoming.'],[
    ['From your computer: copy to incoming','scp *.jpg yourname@yourhostname.local:~/Pictures/frame-incoming/','Each file shows 100%.']]],
  ['Check the new photos','Fix orientation and look at each one.',[
    'Run the rotation fix on the incoming folder.',
    'Open a quick viewer on the incoming folder and step through with the arrow keys. Press q when done.'],[
    ['Fix rotation on new photos','exiftran -ai ~/Pictures/frame-incoming/*.jpg','Each new JPEG is processed.'],
    ['Preview the new photos','feh --fullscreen --auto-zoom --scale-down ~/Pictures/frame-incoming','The new photos display one at a time.']]],
  ['Approve the good ones','Move approved photos into the live folder.',[
    'Move one photo with the first command (replace the name), or all of them with the second.',
    'The next time the slideshow starts, it includes them. To refresh now, press q and run ~/photo-frame.sh.'],[
    ['Approve one photo','mv ~/Pictures/frame-incoming/new-photo.jpg ~/Pictures/frame/','The photo moves to the live folder.'],
    ['Approve all incoming JPEGs','mv ~/Pictures/frame-incoming/*.jpg ~/Pictures/frame/','All new JPEGs move to the live folder.'],
    ['Count live photos','ls ~/Pictures/frame | wc -l','The number of photos in the slideshow.']]]
 ],
 s:'You can add, check, and approve photos without ever risking your originals.',
 q:['What is the frame’s microSD card for?',['A display copy, not your only backup','Your only photo backup','A public file share'],'Keep originals on your computer or cloud storage.'],
 fix:[['New photos don’t appear','The slideshow loads the folder at start. Press q and run ~/photo-frame.sh, or reboot.']]},

{t:'Run the final long-duration frame test',time:'30+ min',
 g:'Run the frame for half an hour to check stability, screen blanking, and heat.',
 a:[
  ['Turn off screen blanking','Otherwise the screen goes black after 10 minutes.',[
    'Open Raspberry menu → Preferences → Raspberry Pi Configuration → Display.',
    'Turn Screen Blanking off and click OK.']],
  ['Run for 30 minutes','Leave it running in place.',[
    'Start the slideshow (reboot or run ~/photo-frame.sh).',
    'Check back a few times. Photos should keep changing and the screen should stay on.']],
  ['Check temperature and power','Connect over SSH from your computer or press q and open Terminal.',[
    'Run the two checks. Under 70°C and throttled=0x0 is healthy.'],[
    ['Check temperature','vcgencmd measure_temp','For example temp=52.0\'C.'],
    ['Check for power or heat problems','vcgencmd get_throttled','throttled=0x0']]],
  ['Final reboot test','The last proof.',[
    'Run sudo reboot and confirm the slideshow returns by itself.'],[
    ['Reboot','sudo reboot','The slideshow starts on its own.']]]
 ],
 s:'The frame runs 30 minutes without blanking, stays cool, and restarts the slideshow after a reboot.',
 q:['Why run a long test?',['Heat and blanking problems only show up over time','Photos need time to download','feh only works after 30 minutes'],'Short tests miss problems that appear later.'],
 fix:[['The screen still goes black','Recheck Screen Blanking is off, then reboot.'],['It runs hot inside a frame','Leave a ventilation gap or add a small heatsink to the Pi.']]}
]});
})();
