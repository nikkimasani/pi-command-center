/* Pi Lab v31 — detailed Weather Station (BME280 over I2C, venv, CSV log, cron). */
(()=>{
const SENSOR=`import board
from adafruit_bme280 import basic as adafruit_bme280

def open_sensor():
    i2c = board.I2C()
    for address in (0x76, 0x77):        # breakouts use one or the other
        try:
            return adafruit_bme280.Adafruit_BME280_I2C(i2c, address=address)
        except (ValueError, RuntimeError):
            pass
    raise SystemExit("No BME280 found at 0x76 or 0x77 - check wiring and i2cdetect")`;
const READ=SENSOR+`

sensor = open_sensor()
print(f"Temperature: {sensor.temperature:.1f} C")
print(f"Humidity:    {sensor.relative_humidity:.1f} %")
print(f"Pressure:    {sensor.pressure:.1f} hPa")`;
const LOG=SENSOR+`

import csv
from datetime import datetime
from pathlib import Path

log = Path.home() / "weather-log.csv"
new_file = not log.exists()
sensor = open_sensor()

with log.open("a", newline="") as f:
    writer = csv.writer(f)
    if new_file:
        writer.writerow(["time", "temp_c", "humidity_pct", "pressure_hpa"])
    writer.writerow([datetime.now().isoformat(timespec="seconds"),
                     round(sensor.temperature, 2),
                     round(sensor.relative_humidity, 2),
                     round(sensor.pressure, 2)])
print("Logged to", log)`;
const SUM=`~/weather-env/bin/python - <<'PY'
import csv
from pathlib import Path
rows = list(csv.DictReader((Path.home() / "weather-log.csv").open()))
for key in ("temp_c", "humidity_pct", "pressure_hpa"):
    vals = [float(r[key]) for r in rows]
    print(f"{key:13} min {min(vals):7.1f}  max {max(vals):7.1f}  avg {sum(vals)/len(vals):7.1f}")
print(len(rows), "readings")
PY`;
const CRON=`(crontab -l 2>/dev/null; echo "*/5 * * * * $HOME/weather-env/bin/python $HOME/log_weather.py >> $HOME/weather-cron.log 2>&1") | crontab -`;
window.PI_DETAIL&&PI_DETAIL('weather-station',{exact:true,
materials:['A Raspberry Pi that finished Foundation (Python Fundamentals helps)','A BME280 sensor breakout (temperature, humidity, pressure)','Four female-to-female jumper wires (or a breadboard and male-to-female wires)'],
safety:['Shut down and unplug before touching any wire on the GPIO pins.','Power the BME280 from 3.3 V (pin 1) unless your board’s label says otherwise — never guess.'],
lessons:[
{t:'Wire the sensor with the power off',time:'15–25 min',
 g:'Connect four wires: power, ground, and the two I2C data lines.',
 a:[
  ['Shut down and unplug','Never move GPIO wires while powered.',[
    'Run it, wait for the green light to stop, unplug USB-C.'],[
    ['Shut down','sudo shutdown -h now','The green light stops']]],
  ['Read your sensor’s labels','Use the labels printed on your board, not a photo online.',[
    'Find the pins marked VIN (or 3V3/VCC), GND, SCL and SDA. Ignore extra pins like CSB or SDO.']],
  ['Wire power and ground first','Pin 1 is the corner pin nearest the board edge (square pad).',[
    'Sensor VIN → Pi pin 1 (3.3 V).',
    'Sensor GND → Pi pin 6 (GND).']],
  ['Wire the two data lines','Don’t swap them.',[
    'Sensor SDA → Pi pin 3 (GPIO2, SDA).',
    'Sensor SCL → Pi pin 5 (GPIO3, SCL).']],
  ['Trace each wire once','Four wires, four clear paths.',[
    'Follow each wire with your finger from sensor to Pi and check it against the list above.']]
 ],
 s:'VIN→pin 1, GND→pin 6, SDA→pin 3, SCL→pin 5, all checked with the power off.',
 q:['Which Pi pin is SDA?',['Pin 3 (GPIO2)','Pin 5 (GPIO3)','Pin 1 (3.3 V)'],'SCL is pin 5.'],
 fix:[['Not sure which end is pin 1','Pin 1 has a square pad, on the inner row, at the end farthest from the USB ports.']]},

{t:'Turn on I2C and find the sensor',time:'15–20 min',
 g:'Switch on the Pi’s I2C bus and see the sensor’s address appear.',
 a:[
  ['Power on','Leave the wires alone while it boots.',[
    'Plug in USB-C and wait for the desktop.']],
  ['Turn on I2C','It’s off by default.',[
    'Run raspi-config. Choose Interface Options → I2C → Yes. Then Finish.'],[
    ['Open configuration','sudo raspi-config','A blue menu opens']]],
  ['Install the I2C tools','i2cdetect lists every device on the bus.',[
    'Run it.'],[
    ['Install i2c-tools','sudo apt update && sudo apt install -y i2c-tools','Installs or already newest']]],
  ['Scan for the sensor','The BME280 shows up as 76 or 77.',[
    'Run it and look for a number in the grid. Write it down.'],[
    ['Scan bus 1','i2cdetect -y 1','A grid with 76 or 77 in it']]]
 ],
 s:'i2cdetect shows 76 or 77.',
 q:['What does 76 or 77 in the grid mean?',['The Pi can see the BME280','The sensor is too hot','I2C is off'],'That’s the sensor’s address.'],
 fix:[['Grid shows only --','Shut down and unplug, then check all four wires (SDA/SCL swapped is common). Make sure I2C is enabled.'],['“Could not open file /dev/i2c-1”','I2C isn’t enabled. Redo the raspi-config step and reboot.']]},

{t:'Install the sensor library',time:'15–25 min',
 g:'Make a Python environment for this project and install the BME280 library into it.',
 a:[
  ['Install venv support','Raspberry Pi OS stops pip from installing into the system Python, so projects get their own environment.',[
    'Run it.'],[
    ['Install venv','sudo apt install -y python3-venv','Installs or already newest']]],
  ['Create the environment','--system-site-packages lets it use the Pi’s built-in GPIO libraries too.',[
    'Run it.'],[
    ['Create weather-env','python3 -m venv --system-site-packages ~/weather-env','No output']]],
  ['Install the BME280 library','Into the environment only.',[
    'Run it. It takes a minute.'],[
    ['Install the library','~/weather-env/bin/python -m pip install adafruit-circuitpython-bme280','Successfully installed adafruit-circuitpython-bme280 …']]],
  ['Check it imports','Catch install problems now.',[
    'Run it.'],[
    ['Import test','~/weather-env/bin/python -c "from adafruit_bme280 import basic; print(\'BME280 library loaded\')"','BME280 library loaded']]]
 ],
 s:'The import test prints “BME280 library loaded”.',
 q:['Why a separate Python environment?',['Raspberry Pi OS protects system Python from pip installs','It makes the sensor faster','The BME280 requires it'],'Each project keeps its own packages.'],
 fix:[['error: externally-managed-environment','You ran pip without the environment. Use the full ~/weather-env/bin/python path.']]},

{t:'Read the sensor',time:'20–30 min',
 g:'Print live temperature, humidity and pressure, and check they make sense.',
 a:[
  ['Create read_weather.py','It tries both possible addresses for you.',[
    'Run nano, paste the program, save (Ctrl+O, Enter), exit (Ctrl+X).'],[
    ['Open a new file','nano ~/read_weather.py','nano opens an empty file.'],
    ['Program to paste',READ,'Paste, save, exit.']]],
  ['Run it','Use the environment’s Python.',[
    'Run it.'],[
    ['Read the sensor','~/weather-env/bin/python ~/read_weather.py','Temperature: 22.4 C · Humidity: 41.0 % · Pressure: 1013.2 hPa']]],
  ['Sanity-check the numbers','Indoors you’d expect roughly 18–28 °C, 20–70 % humidity, 950–1050 hPa.',[
    'Run it a few times over a couple of minutes. The numbers should move a little, not jump wildly.',
    'Breathe gently on the sensor — humidity and temperature should rise, then settle back.']]
 ],
 s:'Three believable readings print and react when you breathe on the sensor.',
 q:['Readings jump from 22 °C to 80 °C and back. Most likely cause?',['A loose wire','The weather changed','The library is outdated'],'Impossible jumps usually mean wiring.'],
 fix:[['“No BME280 found”','Run i2cdetect -y 1. If it’s empty, recheck wiring with the power off.'],['Temperature reads a few degrees high','The Pi’s heat warms the sensor. You’ll fix placement in phase 7.']]},

{t:'Log readings to a CSV file',time:'25–35 min',
 g:'Save each reading with a timestamp into a spreadsheet-friendly file.',
 a:[
  ['Create log_weather.py','Keep read_weather.py as your quick test.',[
    'Run nano, paste the program, save, exit.'],[
    ['Open a new file','nano ~/log_weather.py','nano opens an empty file.'],
    ['Program to paste',LOG,'Paste, save, exit.']]],
  ['Run it three times','The header is written only the first time.',[
    'Run the command three times.'],[
    ['Log one reading','~/weather-env/bin/python ~/log_weather.py','Logged to /home/you/weather-log.csv']]],
  ['Check the file','One header line, then one row per run.',[
    'Run it.'],[
    ['Show the log','cat ~/weather-log.csv','time,temp_c,humidity_pct,pressure_hpa then 3 dated rows']]]
 ],
 s:'weather-log.csv has one header and three timestamped rows.',
 q:['Why write the header only when the file is new?',['So it appears once, at the top','Python requires it','It saves power'],'Spreadsheets expect one header.'],
 fix:[['Header appears more than once','You deleted and recreated the file mid-way. Delete it (rm ~/weather-log.csv) and log again.']]},

{t:'Log automatically every 5 minutes',time:'15–25 min',
 g:'Use cron to run the logger every 5 minutes, even after reboots.',
 a:[
  ['Add the schedule','This adds one line to your personal schedule (crontab) with your real paths filled in.',[
    'Copy and run the command.'],[
    ['Add the cron job',CRON,'No output']]],
  ['Check it was added','*/5 means every 5 minutes.',[
    'Run it.'],[
    ['Show your schedule','crontab -l','*/5 * * * * /home/you/weather-env/bin/python /home/you/log_weather.py …']]],
  ['Wait 10 minutes, then check','Don’t trust it until new rows appear.',[
    'After 10 minutes, look at the newest rows and the error log.'],[
    ['Newest rows','tail -n 5 ~/weather-log.csv','Rows from the last few minutes'],
    ['Any errors?','tail -n 20 ~/weather-cron.log','Logged to … lines, no errors']]]
 ],
 s:'New rows appear every 5 minutes without you running anything.',
 q:['Why use the full ~/weather-env/bin/python path in cron?',['Cron doesn’t activate environments for you','It’s shorter','Cron only runs Python 2'],'The full path picks the right Python.'],
 fix:[['No new rows','Check weather-cron.log for errors. If the file doesn’t exist, run crontab -l to confirm the line is there.'],['Added the line twice','Run crontab -e and delete the duplicate.']]},

{t:'Check trends and sensor placement',time:'20–40 min',
 g:'Summarise your data and make sure the Pi’s own heat isn’t skewing the temperature.',
 a:[
  ['Collect 30 minutes of data','A few readings can’t show a trend.',[
    'Leave it logging for at least 30 minutes.']],
  ['Summarise min, max and average','A short Python summary — no spreadsheet needed.',[
    'Copy the whole block and run it.'],[
    ['Summarise the log',SUM,'temp_c min … max … avg … and the number of readings']]],
  ['Move the sensor away from the Pi','The Pi’s processor warms the air around it.',[
    'Shut down, use longer wires to put the sensor 10–20 cm away from the Pi (not above it), then power on.']],
  ['Compare again','Change only placement so you know what made the difference.',[
    'After another 30 minutes, run the summary again. Temperature is often 1–3 °C lower.']]
 ],
 s:'You’ve summarised your data and moved the sensor away from the Pi’s heat.',
 q:['Temperature reads warmer than the room. Most likely cause?',['The sensor is too close to the Pi','Pressure is too high','The CSV is wrong'],'The Pi heats nearby air.'],
 fix:[['ValueError in the summary','A row is incomplete. Open weather-log.csv in nano and delete any broken line.']]},

{t:'Reboot test',time:'15–20 min',
 g:'Prove logging carries on by itself after a reboot.',
 a:[
  ['Note the last reading time','Your before-marker.',[
    'Run it and note the time on the last row.'],[
    ['Last reading','tail -n 1 ~/weather-log.csv','The most recent row']]],
  ['Reboot','Leave the sensor connected.',[
    'Run it, then wait at least 5 minutes after the desktop appears.'],[
    ['Reboot','sudo reboot','The Pi restarts']]],
  ['Check for new rows','A row newer than the reboot proves it recovered.',[
    'Run the checks.'],[
    ['Sensor still on the bus?','i2cdetect -y 1','76 or 77'],
    ['New readings?','tail -n 3 ~/weather-log.csv','At least one row after the reboot'],
    ['Any errors?','tail -n 10 ~/weather-cron.log','No repeating errors']]]
 ],
 s:'New rows appear after the reboot with no errors.',
 q:['No new rows after reboot, but i2cdetect shows 76. Where do you look?',['weather-cron.log and crontab -l','The wiring','The power supply'],'The sensor is fine, so check the schedule.'],
 fix:[['i2cdetect shows nothing after reboot','A wire came loose. Shut down, unplug, reseat all four.']]}
]});
const c=window.PI_LAB&&PI_LAB.courses.find(x=>x.id==='weather-station');if(c)c.links=[['Adafruit BME280 guide','https://learn.adafruit.com/adafruit-bme280-humidity-barometric-pressure-temperature-sensor-breakout'],['Raspberry Pi GPIO pinout','https://pinout.xyz/']];
})();
