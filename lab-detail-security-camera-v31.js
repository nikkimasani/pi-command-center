/* Pi Lab v31 — detailed Security Camera (Picamera2 + numpy motion detection, systemd). */
(()=>{
const TEST=`import time
from pathlib import Path
from picamera2 import Picamera2

out = Path.home() / "camera-captures"
out.mkdir(exist_ok=True)

cam = Picamera2()
cam.configure(cam.create_still_configuration())
cam.start()
time.sleep(2)                    # let exposure settle
cam.capture_file(str(out / "python-test.jpg"))
cam.stop()
print("Saved", out / "python-test.jpg")`;
const MOTION=`#!/usr/bin/env python3
"""Simple local motion camera: saves a photo when enough of the picture changes."""
import time
from datetime import datetime
from pathlib import Path

import numpy as np
from picamera2 import Picamera2

SAVE_DIR = Path.home() / "camera-captures" / "motion"
CHANGED_PIXELS = 0.02   # fraction of the picture that must change (0.02 = 2%)
PIXEL_DIFF = 25         # how much one pixel must change to count (0-255)
COOLDOWN = 10           # seconds to wait after saving a photo

SAVE_DIR.mkdir(parents=True, exist_ok=True)
cam = Picamera2()
cam.configure(cam.create_video_configuration(
    main={"size": (1280, 720)},
    lores={"size": (320, 240), "format": "YUV420"}))
cam.start()
time.sleep(2)

previous = None
last_save = 0
print("Watching for motion. Press Ctrl+C to stop.", flush=True)
try:
    while True:
        frame = cam.capture_array("lores")[:240, :320].astype(np.int16)  # brightness only
        if previous is not None:
            changed = (np.abs(frame - previous) > PIXEL_DIFF).mean()
            if changed > CHANGED_PIXELS and time.time() - last_save > COOLDOWN:
                name = SAVE_DIR / datetime.now().strftime("%Y-%m-%d_%H-%M-%S.jpg")
                cam.capture_file(str(name))
                last_save = time.time()
                print(f"Motion ({changed:.1%} changed) -> {name.name}", flush=True)
        previous = frame
        time.sleep(0.2)
except KeyboardInterrupt:
    pass
finally:
    cam.stop()`;
const UNIT=`sudo tee /etc/systemd/system/motion-camera.service > /dev/null <<EOF
[Unit]
Description=Local motion camera
After=multi-user.target

[Service]
User=$USER
ExecStart=/usr/bin/python3 /home/$USER/motion_camera.py
Restart=on-failure

[Install]
WantedBy=multi-user.target
EOF`;
window.PI_DETAIL&&PI_DETAIL('security-camera',{exact:true,
materials:['A Raspberry Pi that finished the Foundation lab','A Raspberry Pi Camera Module (Camera Module 3 recommended)','A Raspberry Pi 5 camera cable (narrow 22-pin end for the Pi, wide 15-pin end for the camera)','A stand or mount for the camera'],
safety:['Only record places you’re allowed to: your own space, with the people who live there aware of it. Check local laws before pointing a camera at shared or public areas.','Always unplug power before touching the ribbon cable.','Recordings stay on the Pi — don’t share or upload them without permission.'],
lessons:[
{t:'Connect the camera',time:'15–25 min',
 g:'Attach the camera ribbon to the Pi without damaging either connector.',
 a:[
  ['Shut down and unplug','Never connect a ribbon with power on.',[
    'Run the shutdown command, wait for the green light to stop, then unplug USB-C.'],[
    ['Shut down','sudo shutdown -h now','The green light stops flickering']]],
  ['Check you have the right cable','The Pi 5 uses a smaller connector than older Pis.',[
    'The Pi 5 camera cable has a narrow end (Pi) and a wide end (camera). Older all-wide cables won’t fit the Pi 5.']],
  ['Find a camera connector','The Pi 5 has two identical CAM/DISP connectors between the HDMI ports and the Ethernet port. Either works; use CAM/DISP 0 if unsure.',[
    'They’re the two small dark connectors in the middle of the board, labelled CAM/DISP 0 and CAM/DISP 1.']],
  ['Connect the Pi end','The latch moves only 1–2 mm.',[
    'Gently lift the dark latch with a fingernail.',
    'Slide the narrow end in straight, metal contacts facing the contacts inside the connector.',
    'Press the latch down evenly. A very gentle tug shouldn’t pull the ribbon out.']],
  ['Connect the camera end','Same method on the camera board.',[
    'Lift the camera’s latch, insert the wide end fully and straight, press the latch closed.',
    'Don’t touch the lens. Peel off any protective film on the lens.']],
  ['Stand it up loosely','Don’t mount it permanently yet.',[
    'Prop the camera so it faces a safe direction (a wall or your desk) for testing.']]
 ],
 s:'The ribbon is square and latched at both ends, and the camera faces a safe test direction.',
 q:['When is it safe to connect the ribbon?',['Only with the Pi shut down and unplugged','Any time','Only while the camera is recording'],'Connecting with power on can damage the Pi.'],
 fix:[['The ribbon won’t go in','The latch isn’t fully open, or you’re using an old wide-to-wide cable.']],
 links:[['Raspberry Pi camera documentation','https://www.raspberrypi.com/documentation/accessories/camera.html']]},

{t:'Test the camera',time:'15–20 min',
 g:'Prove the camera works with Raspberry Pi’s built-in camera tools.',
 a:[
  ['Power on','Power goes in last.',[
    'Plug in USB-C and wait for the desktop.']],
  ['Check the Pi sees the camera','This lists every connected camera.',[
    'Open Terminal and run it.'],[
    ['List cameras','rpicam-hello --list-cameras','0 : imx708 [4608x2592 …] (or another sensor name)']]],
  ['Show a live preview','A preview window opens for 5 seconds.',[
    'Run it and wave at the camera.'],[
    ['5-second preview','rpicam-hello -t 5000','A live picture for about 5 seconds']]],
  ['Take a photo','Saved into a new captures folder.',[
    'Run both commands, then open the photo from the file manager (Home → camera-captures).'],[
    ['Make the folder','mkdir -p ~/camera-captures','No output.'],
    ['Take a photo','rpicam-still -o ~/camera-captures/test.jpg','A preview, then test.jpg is saved']]],
  ['Record 10 seconds of video','Proves the camera keeps working, not just one frame.',[
    'Run it, then check the file sizes.'],[
    ['Record video','rpicam-vid -t 10000 -o ~/camera-captures/test.h264','Recording for 10 seconds'],
    ['Check the files','ls -lh ~/camera-captures','test.jpg and test.h264, both bigger than 0']]]
 ],
 s:'The camera is listed, the preview shows a live picture, and the photo and video saved.',
 q:['What does rpicam-hello --list-cameras prove?',['The Pi detects the camera','The motion code works','The service is enabled'],'Check hardware first.'],
 fix:[['“No cameras available”','Shut down, unplug, reseat both ends of the ribbon (contacts facing the connector contacts), then boot again.'],['Picture upside down','Add --rotation 180 to the commands. In Python use Transform(hflip=1, vflip=1).']]},

{t:'Take a photo from Python',time:'20–30 min',
 g:'Use the Picamera2 library to take a photo from your own program.',
 a:[
  ['Install the camera libraries','Raspberry Pi OS packages are the supported way to install Picamera2.',[
    'Run it. It may say they’re already installed.'],[
    ['Install Picamera2','sudo apt update && sudo apt install -y python3-picamera2 python3-numpy','Installs or already newest version']]],
  ['Create camera_test.py','Start the camera, wait 2 seconds for exposure, take a photo, stop.',[
    'Run the nano command.','Paste the program, save (Ctrl+O, Enter), exit (Ctrl+X).'],[
    ['Open a new file','nano ~/camera_test.py','nano opens an empty file.'],
    ['Program to paste',TEST,'Paste, save, exit.']]],
  ['Run it','Compare the result with the photo from the last phase.',[
    'Run the command, then open python-test.jpg from the camera-captures folder.'],[
    ['Run the test','python3 ~/camera_test.py','Saved /home/you/camera-captures/python-test.jpg']]]
 ],
 s:'camera_test.py saves python-test.jpg and it looks like the rpicam photo.',
 q:['Why wait 2 seconds before capturing?',['So exposure and white balance can settle','Python is slow','The file needs time to be named'],'The first frames are often too dark.'],
 fix:[['“Camera __init__ sequence did not complete” / camera busy','Another program is using the camera. Close any preview windows and try again.']]},

{t:'Detect motion',time:'30–45 min',
 g:'Compare each frame with the one before and save a photo only when enough of the picture changes.',
 a:[
  ['Create motion_camera.py','It watches a small low-resolution copy of the picture, so it’s light on the Pi.',[
    'Run the nano command.','Paste the program, save, exit.'],[
    ['Open a new file','nano ~/motion_camera.py','nano opens an empty file.'],
    ['Program to paste',MOTION,'Paste, save, exit.']]],
  ['Understand the three settings','These are the numbers you’ll tune.',[
    'CHANGED_PIXELS: how much of the picture must change. 0.02 = 2%.',
    'PIXEL_DIFF: how much one pixel must change to count.',
    'COOLDOWN: seconds to wait after a photo, so one walk-past doesn’t make 100 photos.']],
  ['Run it and walk past','Stay still first, then move.',[
    'Run it. Sit still for 20 seconds — nothing should save.',
    'Wave or walk through the view. A “Motion … ->” line prints and a photo saves.',
    'Press Ctrl+C to stop.'],[
    ['Start watching','python3 ~/motion_camera.py','Watching for motion… then Motion (8.4% changed) -> 2026-…jpg']]],
  ['Look at the photos','Only real motion should have saved.',[
    'Run it.'],[
    ['List motion photos','ls -lh ~/camera-captures/motion','A few dated .jpg files']]]
 ],
 s:'Sitting still saves nothing; moving through the view saves one dated photo.',
 q:['What does COOLDOWN prevent?',['Hundreds of near-identical photos from one event','The Pi overheating','Blurry photos'],'One event, one photo.'],
 fix:[['Saves photos constantly','Raise CHANGED_PIXELS to 0.05, or point the camera away from a window, screen or fan.'],['Never saves','Lower CHANGED_PIXELS to 0.01 and make sure there’s enough light.']]},

{t:'Tune it and limit storage',time:'20–30 min',
 g:'Set the sensitivity for the real spot, and make old photos clean up safely.',
 a:[
  ['Test in the real position','Light and shadows change everything.',[
    'Put the camera where it will live, run the script and leave it for 10 minutes.']],
  ['Note false alarms','Write down what triggered it.',[
    'Common causes: sunlight moving, a TV, a ceiling fan, pets, curtains.']],
  ['Change one number at a time','Then test again.',[
    'Open the file, change CHANGED_PIXELS (e.g. 0.02 → 0.04), save, run again for 10 minutes.'],[
    ['Edit the settings','nano ~/motion_camera.py','The settings are near the top']]],
  ['Preview old photos to delete','Always see the list before deleting.',[
    'This only lists photos older than 7 days — nothing is deleted.'],[
    ['List photos older than 7 days','find ~/camera-captures/motion -name "*.jpg" -mtime +7 -print','A list, or nothing if all are new']]],
  ['Delete them','Same command with -delete instead of -print.',[
    'Only after checking the list above.'],[
    ['Delete photos older than 7 days','find ~/camera-captures/motion -name "*.jpg" -mtime +7 -delete','No output'],
    ['Check space used','du -sh ~/camera-captures','e.g. 120M']]]
 ],
 s:'False alarms are rare in the real spot, and you can safely remove photos older than 7 days.',
 q:['Why run find with -print before -delete?',['To see exactly what would be deleted','It’s faster','-delete needs it'],'Look, then delete.'],
 fix:[['find deleted nothing','Nothing is older than 7 days yet. That’s fine.']]},

{t:'Run it as a background service',time:'20–30 min',
 g:'Make motion detection start at boot, restart if it crashes, and be easy to pause.',
 a:[
  ['Create the service','This one block writes the file and fills in your username.',[
    'Copy the whole block down to EOF, paste it into Terminal, press Enter.'],[
    ['Create motion-camera.service',UNIT,'No output.']]],
  ['Turn it on','enable = every boot, --now = start now.',[
    'Run both commands.'],[
    ['Enable and start','sudo systemctl daemon-reload && sudo systemctl enable --now motion-camera.service','Created symlink …'],
    ['Check it','systemctl is-active motion-camera.service','active']]],
  ['Test with no Terminal open','It should save photos by itself.',[
    'Walk past the camera, then check the log and the folder.'],[
    ['Recent log','journalctl -u motion-camera.service -n 10 --no-pager','Motion (…) -> 2026-…jpg']]],
  ['Pause and resume recording','For privacy, guests, or maintenance.',[
    'Stop it, check it says inactive, then start it again.'],[
    ['Pause','sudo systemctl stop motion-camera.service','No output'],
    ['Resume','sudo systemctl start motion-camera.service','No output']]]
 ],
 s:'The service is active, saves photos with no Terminal open, and you can pause and resume it.',
 q:['How do you pause recording?',['sudo systemctl stop motion-camera.service','Unplug the camera','Delete the script'],'Start it again with systemctl start.'],
 fix:[['Status shows failed','journalctl -u motion-camera.service -n 30 --no-pager — usually the camera is busy or the path is wrong.']]},

{t:'Mount it and run the final test',time:'20–30 min',
 g:'Fix the camera in place without straining the ribbon, and check it works for real.',
 a:[
  ['Stop and power off first','Never move the ribbon with power on.',[
    'Run the stop and shutdown, then unplug.'],[
    ['Stop and shut down','sudo systemctl stop motion-camera.service && sudo shutdown -h now','The green light stops']]],
  ['Mount with slack in the ribbon','The ribbon should never pull sideways on either connector.',[
    'Mount the camera, leave a gentle curve in the ribbon, and tape the ribbon down along the way if needed.']],
  ['Power on and check the view','The service starts by itself.',[
    'Plug in power. Take a test photo to check the view isn’t blocked.'],[
    ['Service running?','systemctl is-active motion-camera.service','active']]],
  ['Run for a day','Check it catches what you want and ignores what you don’t.',[
    'Next day, look through the photos and the space used.'],[
    ['Space used','du -sh ~/camera-captures','A size that fits your 7-day plan']]],
  ['Check temperature','The camera runs all the time, so check heat in its final spot.',[
    'Run it after a few hours.'],[
    ['Temperature','vcgencmd measure_temp','Under 70 °C is comfortable']]]
 ],
 s:'The camera is mounted with a slack ribbon, the service runs by itself, photos are useful, and temperature is fine.',
 q:['How should the ribbon be mounted?',['With slack, never pulling sideways on a connector','Stretched tight','Folded sharply'],'Strain damages the connectors.'],
 fix:[['Photos stopped after mounting','Ribbon pulled loose. Shut down, reseat both ends, leave more slack.']]}
]});
const c=window.PI_LAB&&PI_LAB.courses.find(x=>x.id==='security-camera');if(c)c.links=[['Raspberry Pi camera software','https://www.raspberrypi.com/documentation/computers/camera_software.html'],['Picamera2 manual','https://datasheets.raspberrypi.com/camera/picamera2-manual.pdf']];
})();
