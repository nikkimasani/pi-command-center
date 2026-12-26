/* Pi Lab v31 — detailed Desk Info Center. Weather uses Open-Meteo, which needs no API key. */
(()=>{
const HTML='<!DOCTYPE html>\n<html lang="en">\n<head>\n<meta charset="utf-8">\n<title>Desk Info</title>\n<style>\n  html,body{margin:0;height:100%;background:#000;color:#f2f2f2;font-family:system-ui,sans-serif;overflow:hidden}\n  main{height:100%;display:flex;flex-direction:column;justify-content:center;align-items:center;gap:2vh}\n  #time{font-size:22vw;font-weight:700;line-height:1;letter-spacing:-0.03em}\n  #date{font-size:6vw;opacity:.8}\n  #extra{font-size:4.5vw;opacity:.7;min-height:1.2em}\n</style>\n</head>\n<body>\n<main>\n  <div id="time">--:--</div>\n  <div id="date"></div>\n  <div id="extra">Weather loading...</div>\n</main>\n<script>\n  // Change these to your location (find yours at latlong.net)\n  const LAT = 29.76, LON = -95.37;\n  function tick(){\n    const now = new Date();\n    document.getElementById("time").textContent = now.toLocaleTimeString([], {hour:"numeric", minute:"2-digit"});\n    document.getElementById("date").textContent = now.toLocaleDateString([], {weekday:"long", month:"long", day:"numeric"});\n  }\n  async function weather(){\n    const box = document.getElementById("extra");\n    try {\n      const r = await fetch(`https://api.open-meteo.com/v1/forecast?latitude=${LAT}&longitude=${LON}&current=temperature_2m&temperature_unit=fahrenheit`);\n      const d = await r.json();\n      box.textContent = `${Math.round(d.current.temperature_2m)}°F outside`;\n    } catch (e) {\n      box.textContent = box.dataset.last || "Weather unavailable";\n    }\n    box.dataset.last = box.textContent;\n  }\n  tick(); setInterval(tick, 1000);\n  weather(); setInterval(weather, 10 * 60 * 1000);\n</script>\n</body>\n</html>';
const UNIT='[Unit]\nDescription=Desk Info local web page\nAfter=network.target\n\n[Service]\nUser=YOURNAME\nWorkingDirectory=/home/YOURNAME/desk-info\nExecStart=/usr/bin/python3 -m http.server 8082 --bind 127.0.0.1\nRestart=on-failure\n\n[Install]\nWantedBy=multi-user.target';
window.PI_DETAIL&&PI_DETAIL('desk-info',{
materials:['A Raspberry Pi 5 that finished the Foundation lab','A small HDMI or DSI screen for your desk','Keyboard and mouse for setup','Wi-Fi or Ethernet (only needed for the weather line)'],
lessons:[
{t:'Prepare the desk display and choose a viewing layout',time:'15–20 min',
 g:'Set up the screen, choose its orientation, and create the project folder.',
 a:[
  ['Connect and boot','Connect cables with the Pi off.',[
    'Connect the desk screen (HDMI 0 or the DSI ribbon) with power unplugged, then power on.']],
  ['Set orientation and brightness','Match how the screen will stand on your desk.',[
    'For a tall screen: Raspberry menu → Preferences → Screen Configuration → right-click the screen → Orientation → Apply → OK.',
    'Turn brightness down to a comfortable level using the screen’s buttons — an always-on clock doesn’t need full brightness.']],
  ['Plan the layout','Biggest = most important.',[
    'Time: largest. Date: below it. Weather or status: smaller, at the bottom.']],
  ['Create the project folder','All files for this project live here.',[
    'Open Terminal (Ctrl+Alt+T) and run the command.'],[
    ['Create the folder','mkdir -p ~/desk-info','No output means it worked.']]]
 ],
 s:'The screen is oriented and readable, and ~/desk-info exists.',
 q:['What should decide the page layout first?',['The real screen orientation and viewing distance','The browser’s home page','The microSD card brand'],'Design for how the screen will actually be seen.'],
 fix:[['The screen is blank','Power off and check the cable is in HDMI 0 (closest to USB-C) or the DSI latch is closed.']]},

{t:'Build the local clock and date page',time:'25–30 min',
 g:'Create a web page that shows a big clock and the date, even with no internet.',
 a:[
  ['Create the page','You paste a complete page — no coding needed.',[
    'Run the nano command, paste the page below, then save (Ctrl+O, Enter) and exit (Ctrl+X).',
    'In the page, LAT and LON are Houston. Change them to your location (find yours at latlong.net) — keep the comma between them.'],[
    ['Create index.html','nano ~/desk-info/index.html','An empty nano window.'],
    ['Page (paste into nano)',HTML,'The whole page is in the file, starting with <!DOCTYPE html>.']]],
  ['Start a test web server','This serves the page to the browser on the Pi only.',[
    'Run the command below. It keeps running — leave this Terminal open.'],[
    ['Start the test server','cd ~/desk-info && python3 -m http.server 8082 --bind 127.0.0.1','“Serving HTTP on 127.0.0.1 port 8082 …”']]],
  ['Open the page','Use a second Terminal window.',[
    'Open a new Terminal (Ctrl+Alt+T) and run the open command.',
    'The big clock and date should appear. Check it’s readable from your chair.',
    'Close the browser, then press Ctrl+C in the first Terminal to stop the test server.'],[
    ['Open the page in Chromium','chromium http://127.0.0.1:8082','A black page with a big clock and the date.']]]
 ],
 s:'The page shows a live, readable clock and date on your desk screen.',
 q:['Which part works without internet?',['The clock and date','Only the weather','Nothing'],'The clock uses the Pi’s own time.'],
 fix:[['“Address already in use”','A server is already running on 8082. Close the other Terminal or reboot.'],['The page is blank','Re-open index.html in nano and check the whole page was pasted.']]},

{t:'Add optional information without making the page fragile',time:'25–35 min',
 g:'Make sure the weather line is helpful when it works and harmless when it doesn’t.',
 a:[
  ['Check the weather line','The page already asks Open-Meteo (a free, no-key weather service) every 10 minutes.',[
    'Start the test server and open the page again (same two commands as before).',
    'After a few seconds the bottom line should say something like “72°F outside”.']],
  ['Test what happens offline','The clock must keep working.',[
    'Turn Wi-Fi off: click the network icon at the top-right → turn off Wireless.',
    'Reload the page (F5). The clock still works and the bottom line says “Weather unavailable” or the last reading.',
    'Turn Wi-Fi back on.']],
  ['Keep secrets out of the page','Anyone can view a web page’s source.',[
    'Open-Meteo needs no key. If you later use a service that needs an API key, never paste the key into index.html — use a small server program instead.']]
 ],
 s:'The page stays readable with Wi-Fi off and shows weather when it’s back on.',
 q:['Why should the weather fail gracefully?',['So the desk display stays useful during an outage','Browsers require it','It makes the screen brighter'],'A blank or broken page is worse than a missing weather line.'],
 fix:[['Weather never appears','Check LAT and LON have a comma between them, and that the Pi is online (ping -c 3 api.open-meteo.com).']]},

{t:'Create the local web service and kiosk launch',time:'30–40 min',
 g:'Serve the page automatically at boot and open it full-screen.',
 a:[
  ['Create the web server service','systemd will run the server at boot.',[
    'Run whoami to see your username.',
    'Open the service file, paste the text, and replace all three YOURNAME with your username. Save and exit.'],[
    ['Show your username','whoami','For example nikki.'],
    ['Create the service file','sudo nano /etc/systemd/system/desk-info.service','An empty nano window.'],
    ['Service text (paste, replace YOURNAME)',UNIT,'User= and both paths show your username.']]],
  ['Turn it on and test it','The server should answer even with no browser open.',[
    'Run the enable command, then the test.'],[
    ['Enable and start the server','sudo systemctl daemon-reload && sudo systemctl enable --now desk-info.service','“Created symlink …”'],
    ['Test the server','curl -I http://127.0.0.1:8082','The first line says HTTP/1.0 200 OK.']]],
  ['Try kiosk mode','Kiosk mode fills the screen with no browser bars.',[
    'Run the kiosk command. The page fills the screen.',
    'Press Alt+F4 to exit — remember this.'],[
    ['Test kiosk mode','chromium --kiosk --noerrdialogs http://127.0.0.1:8082','The page fills the whole screen.']]],
  ['Start kiosk at login','Add one line to the desktop autostart file.',[
    'Open the autostart file, add the line below on its own line at the end, save, and exit.',
    'Make sure Auto login is on: Raspberry menu → Preferences → Raspberry Pi Configuration → System → Auto login.'],[
    ['Open the autostart file','mkdir -p ~/.config/labwc && nano ~/.config/labwc/autostart','nano opens the file.'],
    ['Line to add','sleep 5 && chromium --kiosk --noerrdialogs http://127.0.0.1:8082 &','The line is at the end of the file.']]],
  ['Reboot and watch','Don’t touch anything.',[
    'Run sudo reboot. The desktop appears, then the clock page fills the screen.'],[
    ['Reboot','sudo reboot','The desk page opens full-screen by itself.']]]
 ],
 s:'After a reboot the desk page opens full-screen by itself.',
 q:['Why start the web server before Chromium?',['The browser needs a page to load','Chromium installs Python','It rotates the screen'],'If the server isn’t up, the kiosk shows an error page.'],
 fix:[['The kiosk shows “This site can’t be reached”','Run systemctl status desk-info.service. If failed, fix the YOURNAME paths and restart it.'],['A “Restore pages?” bar appears','It’s harmless; --noerrdialogs reduces it. Exit with Alt+F4 next time instead of unplugging.']]},

{t:'Tune brightness, heat, and screen behavior',time:'20–30 min',
 g:'Make the display comfortable and stable for all-day use.',
 a:[
  ['Turn off screen blanking','An always-on clock shouldn’t go black.',[
    'Exit kiosk (Alt+F4). Open Raspberry menu → Preferences → Raspberry Pi Configuration → Display.',
    'Turn Screen Blanking off, click OK, and reboot.']],
  ['Run for 20 minutes, then check health','Over SSH from your computer, or exit kiosk and open Terminal.',[
    'Under 70°C and throttled=0x0 is healthy.'],[
    ['Check temperature','vcgencmd measure_temp','For example temp=50.0\'C.'],
    ['Check for power or heat problems','vcgencmd get_throttled','throttled=0x0']]],
  ['Check the edges','Kiosk mode can change how much fits.',[
    'Look for cut-off text or scroll bars. If the clock is too big, edit index.html and lower 22vw (the clock size) to 18vw, save, and press F5 in the browser.']]
 ],
 s:'The display is comfortable, never blanks, and the Pi stays healthy.',
 q:['Why check after a long run instead of at boot?',['Heat and blanking show up over time','The clock needs 20 minutes to start','GPIO is slow to start'],'Problems that build up won’t show in the first minute.'],
 fix:[['It still blanks','Recheck Screen Blanking is off, then reboot.']]},

{t:'Perform the final power-cycle and recovery test',time:'15 min',
 g:'Prove it starts by itself and that you can fix it without rebuilding.',
 a:[
  ['Power-cycle test','The real-world test.',[
    'Run sudo shutdown -h now, wait for the green light to stop, unplug power for 10 seconds, then plug it back in.',
    'The clock page should return on its own.']],
  ['Practice recovery','How to fix it if the browser closes.',[
    'Press Alt+F4 to exit the kiosk.',
    'Check the server is still running, then relaunch the kiosk by hand.'],[
    ['Check the server','systemctl is-active desk-info.service','active'],
    ['Relaunch kiosk by hand','chromium --kiosk --noerrdialogs http://127.0.0.1:8082 &','The page fills the screen again.']]]
 ],
 s:'The desk display survives a power cut and you know how to relaunch it by hand.',
 q:['What should you test besides automatic startup?',['How to recover it by hand','Only the wallpaper','Nothing'],'You’ll need the recovery steps someday.'],
 fix:[['It doesn’t come back after a power cut','Check Auto login is on and the autostart line is saved, then reboot.']]}
]});
})();
