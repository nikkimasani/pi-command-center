/* Pi Lab v31 — detailed Pomodoro Station. Same pins as the Electronics Lab: LED GPIO17 (pin 11), button GPIO27 (pin 13). */
(()=>{
const SIMPLE='from gpiozero import Button, LED\nfrom time import sleep\n\nBUTTON_PIN = 27\nLED_PIN = 17\nWORK_SECONDS = 25 * 60\nBREAK_SECONDS = 5 * 60\n\nbutton = Button(BUTTON_PIN, bounce_time=0.05)\nled = LED(LED_PIN)\n\ndef run_cycle():\n    print("Work started", flush=True)\n    led.on()\n    sleep(WORK_SECONDS)\n    print("Break started", flush=True)\n    led.blink(0.5, 0.5)\n    sleep(BREAK_SECONDS)\n    led.off()\n    print("Cycle complete", flush=True)\n\nprint("Pomodoro ready - press the button", flush=True)\nwhile True:\n    button.wait_for_press()\n    run_cycle()';
const CANCEL='from gpiozero import Button, LED\nfrom threading import Event\nfrom time import monotonic, sleep\n\nBUTTON_PIN = 27\nLED_PIN = 17\nWORK_SECONDS = 25 * 60\nBREAK_SECONDS = 5 * 60\n\nbutton = Button(BUTTON_PIN, bounce_time=0.05)\nled = LED(LED_PIN)\npressed = Event()\nbutton.when_pressed = pressed.set\n\ndef wait(seconds):\n    """Wait up to `seconds`. Returns False if the button was pressed (cancel)."""\n    pressed.clear()\n    end = monotonic() + seconds\n    while monotonic() < end:\n        if pressed.wait(0.2):\n            return False\n    return True\n\nprint("Pomodoro ready - press the button", flush=True)\nwhile True:\n    pressed.clear()\n    pressed.wait()\n    print("Work started", flush=True)\n    led.on()\n    if wait(WORK_SECONDS):\n        print("Break started", flush=True)\n        led.blink(0.5, 0.5)\n        print("Cycle complete" if wait(BREAK_SECONDS) else "Cancelled", flush=True)\n    else:\n        print("Cancelled", flush=True)\n    led.off()\n    sleep(0.5)';
const UNIT='[Unit]\nDescription=Pomodoro focus timer\nAfter=multi-user.target\n\n[Service]\nUser=YOURNAME\nExecStart=/usr/bin/python3 -u /home/YOURNAME/pomodoro.py\nRestart=on-failure\nRestartSec=3\n\n[Install]\nWantedBy=multi-user.target';
window.PI_DETAIL&&PI_DETAIL('pomodoro',{
materials:['The working LED and button circuit from the Electronics Lab (LED on pin 11, button on pin 13)','Breadboard and jumper wires','LED and 220–330 Ω resistor','Tactile pushbutton'],
lessons:[
{t:'Plan the timer states and verify the hardware',time:'15–20 min',
 g:'Decide what the LED does in each timer state and prove the circuit still works.',
 a:[
  ['Decide how the timer behaves','Write this down — it’s your plan for the code.',[
    'Idle (waiting): LED off.',
    'Work (25 minutes): LED on solid.',
    'Break (5 minutes): LED blinking.',
    'Done: LED off, ready for the next press.']],
  ['Check the wiring with power off','Use the Electronics Lab circuit.',[
    'Shut down and unplug the Pi (sudo shutdown -h now).',
    'LED path: pin 11 (GPIO17) → resistor → LED long leg → LED short leg → pin 9 (GND).',
    'Button: pin 13 (GPIO27) → button → opposite leg → pin 14 (GND).',
    'Plug power back in and let the Pi boot.']],
  ['Re-run the known-good test','If the test fails, fix the wiring before writing the timer.',[
    'Open Terminal and run the toggle test from the Electronics Lab.',
    'Press the button a few times; the LED should switch on and off. Press Ctrl+C to stop.'],[
    ['Run the circuit test','python3 ~/toggle.py','Each press switches the LED. (If the file is missing, finish the Electronics Lab first.)']]]
 ],
 s:'The LED and button work, and you’ve written down the idle, work, break, and done states.',
 q:['Why test the simple circuit first?',['It separates wiring problems from timer-code problems','The timer can’t use Python otherwise','It resets the clock'],'If the simple test works, any later problem is in the timer code.'],
 fix:[['toggle.py doesn’t work','Go back to the Electronics Lab troubleshooting: check LED direction, columns, and pins 11, 9, 13, 14.']]},

{t:'Write the timer as explicit state functions',time:'30–40 min',
 g:'Write a first version of the timer with clear, separate steps.',
 a:[
  ['Create the timer file','You’ll paste in a complete first version.',[
    'Run the nano command.',
    'Copy the program below and paste it into nano (Ctrl+Shift+V or right-click → Paste).',
    'Save with Ctrl+O, Enter. Exit with Ctrl+X.'],[
    ['Create the file','nano ~/pomodoro.py','An empty nano window titled pomodoro.py.'],
    ['Timer program (paste into nano)',SIMPLE,'The whole program is in the file. Indented lines start with 4 spaces.']]],
  ['Understand the parts','Knowing what each part does makes changes easy.',[
    'WORK_SECONDS and BREAK_SECONDS at the top set the times — 25 × 60 seconds and 5 × 60 seconds.',
    'run_cycle() does one full work-then-break cycle.',
    'The while True loop at the bottom waits for a press, runs a cycle, and repeats forever.']]
 ],
 s:'pomodoro.py is saved with the times at the top and a run_cycle function.',
 q:['Why put the times at the top of the file?',['They’re easy to find and change for testing','Python requires it','They set the GPIO voltage'],'One place to change means fewer mistakes.'],
 fix:[['Paste lost the indentation','In nano, delete everything (hold Ctrl+K), then paste again. Each indented line needs 4 spaces.']]},

{t:'Run an accelerated end-to-end test',time:'15–20 min',
 g:'Shrink the times to seconds and watch a whole cycle in under a minute.',
 a:[
  ['Switch to test times','Temporarily use seconds.',[
    'Open the file with nano.',
    'Change WORK_SECONDS = 25 * 60 to WORK_SECONDS = 10.',
    'Change BREAK_SECONDS = 5 * 60 to BREAK_SECONDS = 8.',
    'Save (Ctrl+O, Enter) and exit (Ctrl+X).'],[
    ['Open the timer','nano ~/pomodoro.py','The program opens in nano.']]],
  ['Run a full test cycle','Watch the LED and the Terminal messages.',[
    'Run the program. It prints “Pomodoro ready”.',
    'Press the button: LED solid for 10 seconds (“Work started”).',
    'Then blinking for 8 seconds (“Break started”), then off (“Cycle complete”).',
    'Press the button again to confirm a second cycle starts. Press Ctrl+C when done.'],[
    ['Run the timer','python3 ~/pomodoro.py','“Work started”, “Break started”, “Cycle complete” with the LED matching each state.']]],
  ['Put the real times back','Do this now so you don’t forget.',[
    'Open the file again and set WORK_SECONDS = 25 * 60 and BREAK_SECONDS = 5 * 60.',
    'Save and exit.']]
 ],
 s:'Two quick cycles ran correctly and the real 25/5 minute times are restored.',
 q:['What must you do before setting up autostart?',['Put the real times back','Delete the test file','Disconnect the button'],'Otherwise your “25-minute” timer would last 10 seconds.'],
 fix:[['The LED stays on during the break','Check the line led.blink(0.5, 0.5) is there and spelled correctly.']]},

{t:'Add a cancel path and debounce-friendly behavior',time:'25–35 min',
 g:'Let a second press cancel the current cycle instead of waiting it out.',
 a:[
  ['Replace the program with the cancel version','This version checks the button every 0.2 seconds while waiting.',[
    'Open pomodoro.py in nano.',
    'Delete all the old text: hold Ctrl+K until the file is empty.',
    'Paste the new program below. Save (Ctrl+O, Enter) and exit (Ctrl+X).'],[
    ['Open the timer','nano ~/pomodoro.py','The old program opens.'],
    ['Cancel-ready program (paste into nano)',CANCEL,'The whole new program is in the file.']]],
  ['Test with short times','Use quick times again to check cancelling.',[
    'Temporarily set WORK_SECONDS = 10 and BREAK_SECONDS = 8 and save.',
    'Run the program. Press once to start; press again during work. It prints “Cancelled” and the LED turns off.',
    'Start again and let it finish to confirm “Cycle complete” still works.',
    'Press Ctrl+C, then restore 25 * 60 and 5 * 60 and save.'],[
    ['Run the timer','python3 ~/pomodoro.py','Starting, cancelling, and completing all work without restarting the program.']]]
 ],
 s:'The timer can start, finish normally, or be cancelled, and always returns to ready.',
 q:['Why not use one long 25-minute sleep?',['The program couldn’t check the button during it','GPIO stops after a minute','Linux forbids long sleeps'],'Short waits let the program notice a cancel press.'],
 fix:[['One press both starts and cancels','Increase bounce_time to 0.1 on the Button line.']]},

{t:'Install the timer as a systemd service',time:'25–35 min',
 g:'Make the timer start automatically at boot and restart itself if it crashes.',
 a:[
  ['Find your username','The service file needs it.',[
    'Run whoami and note the name it prints.'],[
    ['Show your username','whoami','Your username, for example nikki.']]],
  ['Create the service file','systemd is the part of Linux that starts programs at boot.',[
    'Run the sudo nano command below.',
    'Paste the service text. Then replace both YOURNAME with your username.',
    'Save (Ctrl+O, Enter) and exit (Ctrl+X).'],[
    ['Create the service file','sudo nano /etc/systemd/system/pomodoro.service','An empty nano window.'],
    ['Service text (paste, then replace YOURNAME twice)',UNIT,'User= and /home/… show your real username.']]],
  ['Turn the service on','Load, enable at boot, and start it now.',[
    'Run the three commands below in order.'],[
    ['Reload systemd','sudo systemctl daemon-reload','No output.'],
    ['Enable and start the timer','sudo systemctl enable --now pomodoro.service','“Created symlink …”'],
    ['Check it’s running','systemctl status pomodoro.service --no-pager','Active: active (running) and “Pomodoro ready” in the log lines.']]],
  ['Test it without Terminal','The service is now in charge.',[
    'Press the button — the LED should turn on solid.',
    'Press again to cancel.',
    'If nothing happens, read the log.'],[
    ['Read the timer’s log','journalctl -u pomodoro.service -n 30 --no-pager','Recent messages like “Work started” or any error.']]]
 ],
 s:'pomodoro.service shows active (running) and the button works without opening Terminal.',
 q:['What does Restart=on-failure do?',['Restarts the timer if it crashes','Reinstalls Raspberry Pi OS','Cancels every session'],'systemd brings the program back if it exits with an error.'],
 fix:[['status shows “failed”','Read journalctl -u pomodoro.service. Usually YOURNAME wasn’t replaced or the path is wrong. Fix the file, then run daemon-reload and restart.'],['GPIO busy error in the log','Stop any copy you started by hand (Ctrl+C in that Terminal), then sudo systemctl restart pomodoro.service.']]},

{t:'Reboot and validate everyday use',time:'15–20 min',
 g:'Prove the timer is ready by itself after the Pi is turned on.',
 a:[
  ['Reboot','Don’t start anything by hand afterwards.',[
    'Run sudo reboot and wait for the Pi to start.'],[
    ['Reboot','sudo reboot','The Pi restarts.']]],
  ['Press the button','The service should already be listening.',[
    'After about a minute, press the button. The LED goes solid — work has started.',
    'Press again to cancel so you don’t wait 25 minutes.']],
  ['Confirm the service','A quick status check.',[
    'Open Terminal and run the check.'],[
    ['Check the service','systemctl is-active pomodoro.service','active']]],
  ['Everyday tips','How to manage it later.',[
    'To stop the timer: sudo systemctl stop pomodoro.service.',
    'To change times: edit ~/pomodoro.py, then sudo systemctl restart pomodoro.service.',
    'Always shut down with sudo shutdown -h now before unplugging.']]
 ],
 s:'After a reboot the timer responds to the button with no Terminal needed.',
 q:['What proves autostart works?',['The button works after a reboot without starting Python','The file exists','nano opens it'],'Only a real reboot tests start-at-boot.'],
 fix:[['Nothing happens after reboot','Run systemctl status pomodoro.service. If it says disabled, run sudo systemctl enable --now pomodoro.service.']]}
]});
})();
