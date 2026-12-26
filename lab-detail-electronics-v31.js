/* Pi Lab v31 — detailed Electronics Lab. Uses GPIO17 (pin 11) for the LED and GPIO27 (pin 13) for the button. */
window.PI_DETAIL&&PI_DETAIL('electronics-lab',{
materials:['A Raspberry Pi 5 that finished the Foundation lab','Half-size breadboard','Male-to-female jumper wires (at least 4)','One 5 mm LED (any color)','One 220 Ω or 330 Ω resistor','One 4-leg tactile pushbutton'],
lessons:[
{t:'Read the GPIO header before touching a jumper wire',time:'15 min',
 g:'Learn which pin is which on the Pi’s 40-pin header, and the difference between pin numbers and GPIO numbers.',
 a:[
  ['Shut down and unplug','You never connect wires to a powered Pi.',[
    'If the Pi is on, open Terminal and run the shutdown command. Wait for the green light to stop.',
    'Unplug USB-C power.'],[
    ['Shut down safely','sudo shutdown -h now','The Pi powers off.']]],
  ['Find pin 1','The 40 pins are in two rows of 20. Pin 1 is the corner pin nearest the microSD slot end.',[
    'Hold the Pi with the USB and Ethernet ports facing you and the pin header on the right edge.',
    'Pin 1 is at the far end of the inside row (farthest from you), and has a square solder pad on the underside.',
    'Odd pins (1, 3, 5…) are the inside row; even pins (2, 4, 6…) are the outside row along the board edge.']],
  ['Show the pin map on screen','The Pi can draw its own pin map.',[
    'Power the Pi back on and open Terminal (Ctrl+Alt+T).',
    'Run the pinout command. It shows every pin with its number and name.'],[
    ['Draw the pin map','pinout','A diagram of the board and a list of all 40 pins, like “GPIO17 (11)”.']]],
  ['Learn the two numbering systems','Code uses GPIO numbers. Wires use physical pin positions.',[
    'In the pinout list, “GPIO17 (11)” means GPIO number 17 is at physical pin 11.',
    'This lab uses GPIO17 = pin 11 for the LED and GPIO27 = pin 13 for the button.',
    'Ground (GND) pins are 6, 9, 14, 20, 25, 30, 34, 39. We will use pin 9 and pin 14.',
    'Pins 2 and 4 are 5V and pins 1 and 17 are 3.3V — this lab never connects to them.']],
  ['Shut down again before wiring','The next phase starts with the Pi off.',[
    'Run sudo shutdown -h now, wait for the green light to stop, and unplug power.']]
 ],
 s:'You can point to pin 11 (GPIO17), pin 13 (GPIO27), and the ground pins 9 and 14 on your Pi.',
 q:['What voltage do the GPIO signal pins use?',['3.3 V','5 V','12 V'],'GPIO pins are 3.3 V and can be damaged by 5 V.'],
 fix:[['pinout says “command not found”','Run sudo apt install -y python3-gpiozero, then try again.'],['I can’t tell which end is pin 1','Look on the underside: pin 1 has a square solder pad; the others are round.']]},

{t:'Build the LED circuit with power disconnected',time:'20 min',
 g:'Wire GPIO17 → resistor → LED → ground on the breadboard, then check it before powering on.',
 a:[
  ['Learn the breadboard','Holes in the same short row of 5 are connected; the center gap separates the two halves.',[
    'Turn the breadboard so the long center gap runs left to right.',
    'Each vertical column of 5 holes on one side of the gap is joined underneath.',
    'The long rails along the edges (marked + and –) are not used in this lab.']],
  ['Place the LED','LEDs only work one way round.',[
    'Find the longer leg (+, called the anode) and the shorter leg (–, cathode). The flat edge on the LED rim is the – side.',
    'Push the LED in so each leg is in a different column, for example long leg in column 10 and short leg in column 11.']],
  ['Add the resistor','It protects the LED and the Pi.',[
    'Put one resistor leg in the same column as the LED’s long leg (column 10).',
    'Put the other resistor leg a few columns away, for example column 6.']],
  ['Connect the jumper wires','Female ends go on the Pi pins; male ends go in the breadboard.',[
    'Wire 1: Pi pin 11 (GPIO17) → breadboard column 6 (the free resistor leg).',
    'Wire 2: Pi pin 9 (GND) → breadboard column 11 (the LED’s short leg).',
    'Push the female ends fully onto the pins.']],
  ['Check before powering on','Trace the path with your finger.',[
    'The path must be: pin 11 → resistor → LED long leg → LED short leg → pin 9.',
    'Make sure no wire connects pin 11 straight to ground.',
    'When it looks right, plug in USB-C power and let the Pi boot. The LED stays off for now.']]
 ],
 s:'The circuit is wired pin 11 → resistor → LED → pin 9, and the Pi booted normally.',
 q:['Why is the resistor needed?',['It limits the current through the LED and the GPIO pin','It raises the voltage','It stores the program'],'Without it, too much current can burn out the LED or the pin.'],
 fix:[['The Pi won’t boot after wiring','Unplug power at once. A wire is probably on a 5V or ground pin by mistake — recheck every wire against the pin map.']]},

{t:'Control the LED with gpiozero',time:'20–25 min',
 g:'Write a short Python program that blinks the LED.',
 a:[
  ['Check the GPIO library','gpiozero comes with Raspberry Pi OS.',[
    'Open Terminal and run the check. It should print a version number.'],[
    ['Check gpiozero is installed','python3 -c "import gpiozero; print(gpiozero.__version__)"','A version number like 2.0.1.']]],
  ['Create the blink program','You’ll type it into nano, a simple text editor.',[
    'Run the nano command to create a new file.',
    'Copy the program below and paste it into nano (right-click → Paste, or Ctrl+Shift+V).',
    'Save with Ctrl+O, press Enter, and exit with Ctrl+X.'],[
    ['Create the file','nano ~/led_test.py','An empty nano window titled led_test.py.'],
    ['Program (paste into nano)','from gpiozero import LED\nfrom signal import pause\n\nled = LED(17)\nled.blink(on_time=1, off_time=1)\npause()','Six lines in the file. LED(17) means GPIO17 = pin 11.']]],
  ['Run it','The LED should blink once a second.',[
    'Run the program. The LED turns on for 1 second, off for 1 second, over and over.',
    'Press Ctrl+C to stop it. You may see a few lines of text — that’s normal.'],[
    ['Run the blink program','python3 ~/led_test.py','The LED blinks on and off every second until you press Ctrl+C.']]]
 ],
 s:'The LED blinks under Python control and stops when you press Ctrl+C.',
 q:['Does LED(17) mean physical pin 17?',['No — it means GPIO17, which is physical pin 11','Yes, always','It means 17 volts'],'gpiozero uses GPIO numbers, not pin positions.'],
 fix:[['The LED never lights','Shut down and unplug. Flip the LED around (long leg toward the resistor), check every wire is in the right column, and confirm pin 11 and pin 9.'],['“GPIO busy” error','Another program is using the pin. Close other Terminal windows running a script, or reboot.'],['IndentationError or SyntaxError','Open the file again with nano and compare it line by line with the program above.']]},

{t:'Wire and test a pushbutton input',time:'20–25 min',
 g:'Add a button on GPIO27 and prove the Pi sees each press.',
 a:[
  ['Shut down and unplug','Always add wires with the power off.',[
    'Run sudo shutdown -h now, wait, then unplug USB-C power.'],[
    ['Shut down safely','sudo shutdown -h now','The Pi powers off.']]],
  ['Place the button','The button straddles the center gap.',[
    'Push the 4-leg button across the center gap of the breadboard, away from the LED, for example in columns 20–22.',
    'Two legs end up on the top half, two on the bottom half.']],
  ['Wire the button','One side goes to GPIO27, the other to ground.',[
    'Wire 3: Pi pin 13 (GPIO27) → a column touching one top leg of the button.',
    'Wire 4: Pi pin 14 (GND) → a column touching the diagonally opposite bottom leg.',
    'No resistor is needed — the Pi has a built-in pull-up that gpiozero turns on.']],
  ['Power on and create the test','Test the button by itself first.',[
    'Plug in power and let the Pi boot.',
    'Create the button program and paste in the code below. Save (Ctrl+O, Enter) and exit (Ctrl+X).'],[
    ['Create the file','nano ~/button_test.py','An empty nano window.'],
    ['Program (paste into nano)','from gpiozero import Button\n\nbutton = Button(27)\nprint("Waiting for a press...")\nbutton.wait_for_press()\nprint("Pressed!")','Six lines in the file.']]],
  ['Run the test','It should wait until you press.',[
    'Run the program. It prints “Waiting for a press...” and waits.',
    'Press the button once. It prints “Pressed!” and ends.'],[
    ['Run the button test','python3 ~/button_test.py','“Waiting for a press...”, then “Pressed!” only after you press.']]]
 ],
 s:'The program waits, then prints Pressed! only when you press the button.',
 q:['Why doesn’t this button need a resistor?',['gpiozero turns on the Pi’s built-in pull-up','The button has a battery inside','GPIO pins handle 5 V'],'The internal pull-up keeps the pin high until the button connects it to ground.'],
 fix:[['It says Pressed! immediately','The two wires are on the same side of the button. Shut down and move wire 4 to the diagonally opposite leg.'],['Nothing happens when I press','Check that the wires are on opposite sides of the center gap and that pin 13 and pin 14 are correct.']]},

{t:'Combine the button and LED into one program',time:'25 min',
 g:'Make the button turn the LED on and off.',
 a:[
  ['Keep the working circuit','Both parts already work — don’t rewire them.',[
    'Leave the LED on pin 11/9 and the button on pin 13/14.']],
  ['Create the toggle program','Each press flips the LED.',[
    'Create toggle.py and paste in the program below. Save and exit.'],[
    ['Create the file','nano ~/toggle.py','An empty nano window.'],
    ['Program (paste into nano)','from gpiozero import LED, Button\nfrom signal import pause\n\nled = LED(17)\nbutton = Button(27)\nbutton.when_pressed = led.toggle\npause()','Seven lines in the file.']]],
  ['Run and test','Press the button several times.',[
    'Run the program.',
    'Press once: LED on. Press again: LED off. Repeat 5 or 6 times.',
    'Press Ctrl+C to stop.'],[
    ['Run the toggle program','python3 ~/toggle.py','Each press switches the LED between on and off.']]]
 ],
 s:'Every press switches the LED, with no missed or double presses.',
 q:['What does led.toggle do?',['Switches the LED to the opposite state','Always turns it on','Deletes the GPIO setup'],'Toggle means on becomes off and off becomes on.'],
 fix:[['One press sometimes flips it twice','That’s switch bounce. Change Button(27) to Button(27, bounce_time=0.05) and run again.']]},

{t:'Turn the circuit into a reusable project test',time:'25–35 min',
 g:'Build a diagnostic you can run before any future GPIO project, then power down safely.',
 a:[
  ['Create the diagnostic program','Keep toggle.py as-is; this is a separate, friendlier test.',[
    'Create gpio_check.py and paste in the program below. Save and exit.',
    'If you used different pins, change LED_PIN and BUTTON_PIN at the top.'],[
    ['Create the file','nano ~/gpio_check.py','An empty nano window.'],
    ['Program (paste into nano)','from gpiozero import LED, Button\nfrom signal import pause\n\nLED_PIN = 17\nBUTTON_PIN = 27\nled = LED(LED_PIN)\nbutton = Button(BUTTON_PIN, bounce_time=0.05)\nbutton.when_pressed = led.toggle\n\nprint(f"LED: GPIO{LED_PIN}  Button: GPIO{BUTTON_PIN}")\nprint("Press the button to toggle. Ctrl+C to stop.")\ntry:\n    pause()\nexcept KeyboardInterrupt:\n    pass\nfinally:\n    led.off()\n    print("GPIO test stopped; LED off.")','The whole program is pasted. Indented lines start with 4 spaces.']]],
  ['Run it','It tells you which pins it expects.',[
    'Run the program. It prints the LED and button GPIO numbers.',
    'Press the button a few times, then press Ctrl+C. The LED turns off and “GPIO test stopped” prints.'],[
    ['Run the diagnostic','python3 ~/gpio_check.py','The pin numbers print, the button toggles the LED, and Ctrl+C turns it off.']]],
  ['Try it over SSH (optional)','Useful when a project is inside a box.',[
    'From your computer, connect with ssh yourname@yourhostname.local.',
    'Run python3 ~/gpio_check.py and press the physical button — it works the same remotely.']],
  ['Shut down before taking it apart','Never pull wires from a running Pi.',[
    'Run the shutdown command and unplug power.',
    'Remove the jumper wires from the Pi first, then from the breadboard.'],[
    ['Shut down safely','sudo shutdown -h now','The Pi powers off. Unplug before removing wires.']]]
 ],
 s:'The diagnostic works, exits cleanly with the LED off, and the Pi was shut down before disassembly.',
 q:['Why keep the small test programs?',['They’re known-good tests for troubleshooting later','Python needs duplicates','They raise GPIO voltage'],'Simple proven tests quickly tell you if a future problem is wiring or code.'],
 fix:[['IndentationError','The indented lines must start with exactly 4 spaces. Re-paste the program.']]}
]});
