/* Pi Lab v31 — detailed Personal Dashboard. One small Python program serves the page and live Pi status. */
(()=>{
const HTML=`<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Pi Dashboard</title>
<style>
  body { margin: 0; min-height: 100vh; background: #0b1520; color: #eef4f8;
         font-family: system-ui, sans-serif; display: grid; place-items: center; }
  .wrap { width: min(94vw, 1100px); display: grid; gap: 2vh; }
  #time { font-size: clamp(64px, 16vw, 200px); font-weight: 800; line-height: 1; }
  #date { font-size: clamp(20px, 3.5vw, 42px); color: #9fb6c8; }
  .grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(200px, 1fr)); gap: 16px; }
  .card { background: #13212f; border: 1px solid #27405a; border-radius: 16px; padding: 18px; }
  .card b { display: block; color: #9fb6c8; font-size: 15px; font-weight: 600; margin-bottom: 6px; }
  .card span { font-size: clamp(20px, 2.6vw, 30px); font-weight: 700; }
  #note { font-size: clamp(18px, 2.2vw, 26px); color: #d7e3ec; }
</style>
</head>
<body>
<main class="wrap">
  <div id="time">--:--</div>
  <div id="date"></div>
  <section class="grid">
    <div class="card"><b>Pi</b><span id="host">Waiting…</span></div>
    <div class="card"><b>Temperature</b><span id="temp">Waiting…</span></div>
    <div class="card"><b>Up for</b><span id="uptime">Waiting…</span></div>
    <div class="card"><b>Storage</b><span id="disk">Waiting…</span></div>
  </section>
  <p id="note">Today: edit this line in index.html</p>
</main>
<script>
function tick() {
  const now = new Date();
  document.getElementById("time").textContent =
    now.toLocaleTimeString([], { hour: "numeric", minute: "2-digit" });
  document.getElementById("date").textContent =
    now.toLocaleDateString([], { weekday: "long", month: "long", day: "numeric" });
}
async function status() {
  try {
    const s = await (await fetch("/status", { cache: "no-store" })).json();
    host.textContent = s.host; temp.textContent = s.temp;
    uptime.textContent = s.uptime; disk.textContent = s.disk_free;
  } catch (e) {
    for (const id of ["host", "temp", "uptime", "disk"])
      document.getElementById(id).textContent = "Unavailable";
  }
}
tick(); status();
setInterval(tick, 1000);
setInterval(status, 10000);
</script>
</body>
</html>`;
const PY=`#!/usr/bin/env python3
"""Pi dashboard: serves index.html and live Pi status at http://127.0.0.1:8080"""
import json, shutil, socket, subprocess
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path

HERE = Path(__file__).resolve().parent

def cmd(args):
    try:
        return subprocess.run(args, capture_output=True, text=True, timeout=3).stdout.strip()
    except Exception:
        return ""

def status():
    temp = cmd(["vcgencmd", "measure_temp"]).replace("temp=", "") or "Unavailable"
    with open("/proc/uptime") as f:
        secs = int(float(f.read().split()[0]))
    disk = shutil.disk_usage("/")
    return {
        "host": socket.gethostname(),
        "temp": temp,
        "uptime": f"{secs // 86400}d {secs % 86400 // 3600}h {secs % 3600 // 60}m",
        "disk_free": f"{disk.free / 1e9:.1f} GB free",
    }

class Handler(SimpleHTTPRequestHandler):
    def __init__(self, *args, **kwargs):
        super().__init__(*args, directory=str(HERE), **kwargs)

    def do_GET(self):
        if self.path == "/status":
            body = json.dumps(status()).encode()
            self.send_response(200)
            self.send_header("Content-Type", "application/json")
            self.send_header("Cache-Control", "no-store")
            self.end_headers()
            self.wfile.write(body)
        else:
            super().do_GET()

    def log_message(self, *args):
        pass

ThreadingHTTPServer(("127.0.0.1", 8080), Handler).serve_forever()`;
const UNIT=`sudo tee /etc/systemd/system/pi-dashboard.service > /dev/null <<EOF
[Unit]
Description=Pi dashboard web server
After=network.target

[Service]
User=$USER
ExecStart=/usr/bin/python3 /home/$USER/pi-dashboard/dashboard.py
Restart=on-failure

[Install]
WantedBy=multi-user.target
EOF`;
const KIOSK='chromium --kiosk --noerrdialogs --disable-infobars http://127.0.0.1:8080';
window.PI_DETAIL&&PI_DETAIL('personal-dashboard',{exact:true,
materials:['A Raspberry Pi that finished the Foundation lab','The monitor or touchscreen you’ll use every day','Keyboard and mouse for setup','A network connection (only for setup — the dashboard itself runs offline)'],
safety:['Test the exit shortcut (Alt+F4) before turning on automatic start.','Never put passwords or API keys inside index.html — anyone who can open the page can read them.'],
lessons:[
{t:'Set up the screen and project folder',time:'15–20 min',
 g:'Get the real screen set the way it will stay, and make the folder for the dashboard files.',
 a:[
  ['Boot with the final screen','Design for the screen you’ll actually use.',[
    'Connect the everyday monitor to micro-HDMI 0 (next to USB-C), then plug in power.']],
  ['Set orientation and resolution','Decide portrait or landscape now — the layout depends on it.',[
    'Raspberry menu → Preferences → Screen Configuration.',
    'Right-click the screen box → Orientation (normal = landscape, left/right = portrait). Click Apply, then OK to keep it.']],
  ['Check text size from where you’ll stand','Small text is the most common complaint.',[
    'Step back to your normal viewing distance. If menu text is hard to read, raise the scale: Raspberry menu → Preferences → Appearance Settings → Defaults → choose “For large screens”.']],
  ['Make the project folder','All dashboard files live here.',[
    'Open Terminal (Ctrl+Alt+T) and run the command.'],[
    ['Create and enter the folder','mkdir -p ~/pi-dashboard && cd ~/pi-dashboard && pwd','The path ends in /pi-dashboard']]]
 ],
 s:'The screen is in its final orientation, text is readable from your spot, and ~/pi-dashboard exists.',
 q:['When should you choose portrait or landscape?',['Before designing the layout','After mounting it permanently','After autostart is set up'],'The layout is built for the screen’s shape.'],
 fix:[['No Screen Configuration menu','Use Raspberry menu → Preferences → Control Centre → Screen.']]},

{t:'Build the dashboard page',time:'25–35 min',
 g:'Make one page with a big clock, the date, four status cards and a note.',
 a:[
  ['Create index.html','One self-contained file: layout, styles and clock together.',[
    'Run the nano command.','Copy the whole page below and paste it into nano.','Save with Ctrl+O then Enter. Exit with Ctrl+X.'],[
    ['Open a new file','nano ~/pi-dashboard/index.html','nano opens an empty file.'],
    ['Page to paste',HTML,'Paste, save, exit.']]],
  ['Open it with a test server','A tiny built-in server shows the page the same way the finished dashboard will.',[
    'Run the first command. Leave that window open — it’s now serving the page.',
    'Open a second Terminal (Ctrl+Alt+T) and run the second command.'],[
    ['Start a test server','cd ~/pi-dashboard && python3 -m http.server 8080 --bind 127.0.0.1','Serving HTTP on 127.0.0.1 port 8080'],
    ['Open the page','chromium http://127.0.0.1:8080','Big clock, date, and four cards saying “Unavailable”']]],
  ['Check the layout','Status shows Unavailable for now — the live data comes in the next phase.',[
    'The clock should tick every second and fit with no sideways scrolling.',
    'Edit the note line in index.html to something of yours, save, and press F5 in Chromium to reload.']],
  ['Stop the test server','The real server replaces it next.',[
    'Close Chromium. In the first Terminal window press Ctrl+C.']]
 ],
 s:'The page shows a live clock, the date, four cards and your note, with no sideways scrolling.',
 q:['Why test the page by hand before setting up automatic start?',['It separates page problems from startup problems','Kiosk mode writes the HTML','It changes the resolution'],'Fix one layer at a time.'],
 fix:[['“Address already in use”','Another server is running. Close its window or press Ctrl+C there, then try again.'],['Page is blank','Re-paste index.html — part of it was probably cut off.']]},

{t:'Add live Pi status',time:'25–35 min',
 g:'Run a small Python program that serves the page and answers /status with your Pi’s real numbers.',
 a:[
  ['Create dashboard.py','A browser can’t read the Pi’s temperature itself, so this program does it and serves the page too.',[
    'Run the nano command.','Paste the program, save (Ctrl+O, Enter) and exit (Ctrl+X).'],[
    ['Open a new file','nano ~/pi-dashboard/dashboard.py','nano opens an empty file.'],
    ['Program to paste',PY,'Paste, save, exit.']]],
  ['Run it','It only listens on 127.0.0.1, so nothing outside this Pi can reach it.',[
    'Run the command. It stays running with no output — that’s correct.'],[
    ['Start the dashboard server','python3 ~/pi-dashboard/dashboard.py','No output; the cursor sits there.']]],
  ['Test /status','Check the data before looking at the page.',[
    'Open a second Terminal and run the command.'],[
    ['Ask for the status','curl http://127.0.0.1:8080/status','{"host": "…", "temp": "48.3\'C", "uptime": "0d 1h 12m", "disk_free": "92.4 GB free"}']]],
  ['See it on the page','The page asks /status every 10 seconds.',[
    'Run the open command. The cards now show your Pi’s name, temperature, uptime and free space.',
    'Wait a minute — uptime and temperature update by themselves.',
    'Close Chromium and press Ctrl+C in the server window when done.'],[
    ['Open the dashboard','chromium http://127.0.0.1:8080','Four cards with real values']]]
 ],
 s:'curl shows your Pi’s status and the dashboard cards fill in with live values.',
 q:['Why does the server listen on 127.0.0.1 only?',['Only programs on this Pi can reach it','It makes the CPU faster','It turns on Bluetooth'],'Nothing on your network can poke at it.'],
 fix:[['Cards still say Unavailable','The server isn’t running, or the page was opened as a file. Use http://127.0.0.1:8080.'],['IndentationError','Re-paste the whole of dashboard.py in one go.']]},

{t:'Start the server automatically',time:'20–30 min',
 g:'Make the dashboard server start on every boot and restart if it ever crashes.',
 a:[
  ['Create the service file','This one command writes the file and fills in your username for you.',[
    'Copy the whole block (all lines down to EOF) and paste it into Terminal, then press Enter.'],[
    ['Create pi-dashboard.service',UNIT,'No output.']]],
  ['Check what was written','Make sure your username appears, not $USER.',[
    'Run the command and look at the User= and ExecStart= lines.'],[
    ['Show the service file','cat /etc/systemd/system/pi-dashboard.service','User=yourname and /home/yourname/pi-dashboard/dashboard.py']]],
  ['Turn it on','enable = start at every boot. --now = also start it right now.',[
    'Run the two commands.'],[
    ['Reload and enable','sudo systemctl daemon-reload && sudo systemctl enable --now pi-dashboard.service','Created symlink … pi-dashboard.service'],
    ['Check it’s running','systemctl is-active pi-dashboard.service','active']]],
  ['Test it','The page should load with no Terminal window open.',[
    'Run the check. Then open the page in Chromium to see it.'],[
    ['Ask for the page','curl -sI http://127.0.0.1:8080 | head -1','HTTP/1.0 200 OK']]]
 ],
 s:'pi-dashboard.service is active and the page loads without any Terminal window.',
 q:['What’s the difference between enable and start?',['enable = future boots, start = right now','They’re identical','start formats the card'],'--now does both at once.'],
 fix:[['status shows failed','Run journalctl -u pi-dashboard.service -n 20 --no-pager and read the last lines. A wrong path is the usual cause.'],['“Address already in use”','A test server is still running. Close it, then sudo systemctl restart pi-dashboard.service.']]},

{t:'Open the dashboard full-screen at startup',time:'20–30 min',
 g:'Make Chromium open the dashboard full-screen by itself after the desktop starts.',
 a:[
  ['Try kiosk mode by hand','Kiosk mode hides the browser bars.',[
    'Run the command. The dashboard fills the screen.',
    'Press Alt+F4 to close it. Remember this — it’s how you get out later.'],[
    ['Full-screen test',KIOSK,'The dashboard fills the whole screen']]],
  ['Stop the screen going black','Raspberry Pi OS turns the screen off after 10 minutes by default.',[
    'Run raspi-config, choose Display Options → Screen Blanking → No. Then Finish.'],[
    ['Open the configuration tool','sudo raspi-config','A blue menu opens.']]],
  ['Add Chromium to startup','The desktop (labwc) runs the lines in this file when it starts. sleep 5 gives the server time to be ready.',[
    'Run the two commands. The second adds one line to the file.'],[
    ['Make the folder','mkdir -p ~/.config/labwc','No output.'],
    ['Add the startup line',`echo 'sleep 5 && ${KIOSK} &' >> ~/.config/labwc/autostart`,'No output.'],
    ['Check the file','cat ~/.config/labwc/autostart','The sleep 5 && chromium --kiosk … line']]],
  ['Reboot and don’t touch anything','The real test.',[
    'Run the reboot command and keep your hands off the keyboard.'],[
    ['Reboot','sudo reboot','After the desktop appears, the dashboard opens full-screen by itself']]]
 ],
 s:'After a reboot the dashboard opens full-screen on its own, and Alt+F4 gets you out.',
 q:['Why test Alt+F4 before turning on autostart?',['So you know how to get out of full-screen','It installs Chromium','It turns on SSH'],'Otherwise you’re stuck behind the dashboard.'],
 fix:[['Chromium opens with “page can’t be reached”','The server wasn’t ready. Change sleep 5 to sleep 10 in ~/.config/labwc/autostart.'],['Two dashboards open','The line was added twice. Edit the file with nano and delete one.'],['Nothing opens','Older desktops don’t use labwc. Check Raspberry menu → Preferences → Raspberry Pi Configuration shows Wayland/labwc.']]},

{t:'Final readability and recovery test',time:'15–20 min',
 g:'Prove it’s readable, works without internet, and can be recovered without a rebuild.',
 a:[
  ['Read it from your normal spot','The dashboard is only useful if you can read it at a glance.',[
    'Check: clock readable, numbers not cut off, note visible. If anything is small, increase the clamp() sizes in index.html.']],
  ['Test without internet','Everything on this page is local.',[
    'Turn Wi-Fi off from the network icon. The clock keeps ticking and the status keeps updating.',
    'Turn Wi-Fi back on.']],
  ['Recover from a closed browser','A browser crash shouldn’t need a rebuild.',[
    'Press Alt+F4. Open Terminal and check the server is still running, then reopen the dashboard.'],[
    ['Server still running?','systemctl is-active pi-dashboard.service','active'],
    ['Reopen the dashboard',`${KIOSK} &`,'Full-screen dashboard returns']]],
  ['Know where the logs are','If something breaks later, start here.',[
    'Run the command to see the server’s recent messages.'],[
    ['Recent server log','journalctl -u pi-dashboard.service -n 30 --no-pager','Recent lines, or “No entries” if all is quiet']]]
 ],
 s:'The dashboard is readable, works offline, survives a browser close, and you know where its logs are.',
 q:['What keeps working with no internet?',['The page, clock and Pi status — all local','Only outside websites','Nothing'],'Everything runs on the Pi itself.'],
 fix:[['Status stuck on old numbers','Reload with F5. If still stuck, sudo systemctl restart pi-dashboard.service.']]}
]});
const c=window.PI_LAB&&PI_LAB.courses.find(x=>x.id==='personal-dashboard');if(c)c.links=[['Raspberry Pi: configuration (raspi-config)','https://www.raspberrypi.com/documentation/computers/configuration.html'],['Python http.server','https://docs.python.org/3/library/http.server.html']];
})();
