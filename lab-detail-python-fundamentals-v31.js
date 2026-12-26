/* Pi Lab v31 — detailed Python Fundamentals. Every program is typed or pasted into nano, saved, then run. */
(()=>{
const P={
hello:'print("Hello from Raspberry Pi")',
vars:'project_name = "Pi Lab"\ntemperature_c = 24.5\noffset = 1.0\nadjusted = temperature_c + offset\nprint(f"{project_name}: adjusted temperature = {adjusted} C")',
cond:'temp = 55\n\nif temp >= 80:\n    print("Hot")\nelif temp >= 50:\n    print("Warm")\nelse:\n    print("Cool")',
loops:'for number in range(5):\n    print(f"for: {number}")\n\ncount = 3\nwhile count > 0:\n    print(f"while: {count}")\n    count -= 1\n\nprint("done")',
func:'def c_to_f(celsius):\n    return (celsius * 9 / 5) + 32\n\nfor value in [0, 20, 30]:\n    print(f"{value} C = {c_to_f(value)} F")',
input:'raw = input("Temperature in C: ")\n\ntry:\n    c = float(raw)\n    f = (c * 9 / 5) + 32\n    print(f"{c} C = {f} F")\nexcept ValueError:\n    print("Please enter a number, like 21.5")',
check:'import subprocess\n\ndef run(args):\n    """Run a command and return its output as text."""\n    try:\n        result = subprocess.run(args, capture_output=True, text=True, check=False)\n    except FileNotFoundError:\n        return "Unavailable"\n    return result.stdout.strip() or result.stderr.strip()\n\nhost = run(["hostname"])\ntemp = run(["vcgencmd", "measure_temp"])\nthrottle = run(["vcgencmd", "get_throttled"])\n\nprint(f"Host: {host}")\nprint(f"Temperature: {temp}")\nif throttle == "throttled=0x0":\n    print("Power/throttle status: OK")\nelse:\n    print(f"Power/throttle status: {throttle}")'
};
const nanoSteps=f=>['Run the nano command. An empty editor opens.','Copy the program below and paste it into nano (right-click → Paste, or Ctrl+Shift+V).','Save with Ctrl+O then Enter. Exit with Ctrl+X.'];
window.PI_DETAIL&&PI_DETAIL('python-fundamentals',{
materials:['A Raspberry Pi that finished the Foundation lab','Keyboard and screen, or SSH from your computer','Python 3 (already included in Raspberry Pi OS)'],
safety:['Keep every practice file in ~/python-lab so it’s easy to find and delete later.','Never paste code from an unknown source into a command that starts with sudo.'],
lessons:[
{t:'Set up a Python workspace',time:'15 min',
 g:'Check that Python works and make one folder for every program in this lab.',
 a:[
  ['Open Terminal','All the programs are run from Terminal.',[
    'On the Pi desktop press Ctrl+Alt+T. Over SSH you are already in a terminal.']],
  ['Check Python is installed','Raspberry Pi OS includes Python 3.',[
    'Run the command. Any version starting with 3 is fine.'],[
    ['Show the Python version','python3 --version','Python 3.11.2 (or another 3.x version)']]],
  ['Make the lab folder and go into it','Every command after this assumes you are in ~/python-lab.',[
    'Run the command.'],[
    ['Create and enter the folder','mkdir -p ~/python-lab && cd ~/python-lab && pwd','The path ends in /python-lab']]],
  ['Try the Python prompt','The >>> prompt runs one line at a time — handy for quick tests.',[
    'Run python3. The prompt changes to >>>.',
    'Type 2 + 3 and press Enter. Python answers 5.',
    'Type exit() and press Enter to leave.'],[
    ['Start interactive Python','python3','>>> appears'],
    ['Try a sum (at >>>)','2 + 3','5'],
    ['Leave (at >>>)','exit()','Back to the normal $ prompt']]]
 ],
 s:'python3 runs and Terminal is inside ~/python-lab.',
 q:['Which prompt means you are typing into Python itself?',['>>>','$','C:\\'],'$ is the Linux shell; >>> is Python.'],
 fix:[['“command not found: python”','Type python3, not python.'],['Stuck at >>>','Type exit() and press Enter, or press Ctrl+D.']]},

{t:'Write and run your first program',time:'20 min',
 g:'Make a .py file, save it, run it, change it and run it again — the loop you’ll use for every program.',
 a:[
  ['Create hello.py','The .py ending tells everyone it’s Python.',nanoSteps(),[
    ['Open a new file','nano ~/python-lab/hello.py','nano opens an empty file.'],
    ['Program to type or paste',P.hello,'Quotes and brackets must match exactly.']]],
  ['Run it','python3 runs the saved file from top to bottom.',[
    'Run the command.'],[
    ['Run the program','python3 ~/python-lab/hello.py','Hello from Raspberry Pi']]],
  ['Change it and run again','Edit → save → run is the whole cycle.',[
    'Open the file again and change the words inside the quotes to anything you like.',
    'Save (Ctrl+O, Enter), exit (Ctrl+X), and run it again. Your new message prints.'],[
    ['Open it again','nano ~/python-lab/hello.py','Your line appears.']]],
  ['Break it on purpose','Seeing an error once makes it less scary later.',[
    'Delete the closing ) at the end, save, and run it. Python prints SyntaxError and points at the problem.',
    'Put the ) back, save, and run it again to fix it.']]
 ],
 s:'You can edit hello.py, run it, and fix a SyntaxError.',
 q:['You changed the file but the old message still prints. Why?',['The file wasn’t saved','Python is broken','The Pi needs a reboot'],'Python runs the saved file, not what is on screen.'],
 fix:[['SyntaxError: unterminated string','A quote is missing. Both ends of the text need a " mark.'],['No such file or directory','Run the command exactly as shown, or cd ~/python-lab first.']]},

{t:'Variables, numbers and text',time:'25 min',
 g:'Store values with names, do maths with them, and print them neatly with an f-string.',
 a:[
  ['Create variables.py','A variable is a name that holds a value.',nanoSteps(),[
    ['Open a new file','nano ~/python-lab/variables.py','nano opens an empty file.'],
    ['Program to paste',P.vars,'Paste, save, exit.']]],
  ['Run it','The program adds 1.0 to 24.5 and prints the result.',[
    'Run the command.'],[
    ['Run the program','python3 ~/python-lab/variables.py','Pi Lab: adjusted temperature = 25.5 C']]],
  ['Read it line by line','Text goes in quotes ("Pi Lab"). Numbers don’t (24.5).',[
    'project_name holds text. temperature_c and offset hold numbers.',
    'adjusted is calculated, not typed in — change offset and it updates by itself.',
    'f"…{adjusted}…" puts the variable’s value inside the text.']],
  ['Change a value','Prove the calculation follows the variables.',[
    'Open the file, change offset = 1.0 to offset = 3.0, save, and run it. It now prints 27.5.'],[
    ['Open it again','nano ~/python-lab/variables.py','Your program appears.']]]
 ],
 s:'You can explain text vs numbers, a variable, and an f-string, and changing offset changes the output.',
 q:['What is a variable?',['A name that refers to a value','A Linux password','A folder permission'],'temperature_c is a name for 24.5.'],
 fix:[['It prints {adjusted} literally','The f before the opening quote is missing.'],['TypeError: can only concatenate str','You mixed text and a number with +. Use an f-string instead.']]},

{t:'Make decisions with if, elif and else',time:'25 min',
 g:'Make the program choose what to do based on a value — and test every branch.',
 a:[
  ['Create conditions.py','Python checks each condition from the top and runs only the first one that’s true.',nanoSteps(),[
    ['Open a new file','nano ~/python-lab/conditions.py','nano opens an empty file.'],
    ['Program to paste',P.cond,'The print lines are indented with 4 spaces.']]],
  ['Run it','temp is 55, so the elif branch runs.',[
    'Run the command.'],[
    ['Run the program','python3 ~/python-lab/conditions.py','Warm']]],
  ['Test every branch','A branch you never ran is a branch you haven’t tested.',[
    'Change temp = 55 to temp = 90, save, run. It prints Hot.',
    'Change it to temp = 10, save, run. It prints Cool.'],[
    ['Open it again','nano ~/python-lab/conditions.py','Your program appears.']]],
  ['Understand indentation','The 4 spaces tell Python which lines belong to each branch.',[
    'Remove the spaces in front of one print line, save and run. You get IndentationError.',
    'Put the 4 spaces back and run it again.']]
 ],
 s:'You’ve seen Hot, Warm and Cool printed, and you can explain why only one branch runs.',
 q:['temp = 90. Which line prints?',['Hot','Warm','Hot and Warm'],'Python stops at the first true condition.'],
 fix:[['IndentationError: expected an indented block','The line under if/elif/else needs 4 spaces in front.'],['SyntaxError near if','Check each if/elif/else line ends with a colon :']]},

{t:'Repeat work with loops',time:'25 min',
 g:'Repeat a fixed number of times with for, and until something changes with while.',
 a:[
  ['Create loops.py','range(5) gives 0, 1, 2, 3, 4 — five values.',nanoSteps(),[
    ['Open a new file','nano ~/python-lab/loops.py','nano opens an empty file.'],
    ['Program to paste',P.loops,'Paste, save, exit.']]],
  ['Run it','The for loop runs 5 times, the while loop counts down from 3.',[
    'Run the command.'],[
    ['Run the program','python3 ~/python-lab/loops.py','for: 0 … for: 4, while: 3, while: 2, while: 1, done']]],
  ['See what stops the while loop','count -= 1 makes count smaller each time. When it reaches 0, count > 0 is false and the loop stops.',[
    'Change count = 3 to count = 5, save and run. It now counts down from 5.']],
  ['Know how to stop a runaway program','If a loop never ends, Ctrl+C stops it.',[
    'Run the endless test below. It prints forever.',
    'Press Ctrl+C. Python stops and prints KeyboardInterrupt. That’s normal.'],[
    ['Endless loop test','python3 -c "while True: print(\'running — press Ctrl+C\')"','Lines repeat until you press Ctrl+C']]]
 ],
 s:'Both loops finish on their own, and you can stop a runaway program with Ctrl+C.',
 q:['When does a while loop stop?',['When its condition becomes false','After exactly one line','Only when the Pi reboots'],'while count > 0 stops when count reaches 0.'],
 fix:[['The countdown never ends','The count -= 1 line is missing or not indented under while.']]},

{t:'Package code in functions',time:'30–40 min',
 g:'Write a function that takes a value, returns an answer, and gets reused.',
 a:[
  ['Create functions.py','def defines a function. return sends the answer back.',nanoSteps(),[
    ['Open a new file','nano ~/python-lab/functions.py','nano opens an empty file.'],
    ['Program to paste',P.func,'Paste, save, exit.']]],
  ['Run it','The same function converts three temperatures.',[
    'Run the command.'],[
    ['Run the program','python3 ~/python-lab/functions.py','0 C = 32.0 F, 20 C = 68.0 F, 30 C = 86.0 F']]],
  ['Name the parts','Knowing the words makes reading other people’s code easier.',[
    'celsius is the parameter — the value going in.',
    'return (…) is the return value — the answer coming out.',
    'c_to_f(value) is a call — using the function.']],
  ['Reuse it once more','Add a value and the function handles it with no new maths.',[
    'Change [0, 20, 30] to [0, 20, 30, 100], save, run. A fourth line shows 100 C = 212.0 F.']]
 ],
 s:'You can point to the parameter, the return value and a call, and the function works for any value.',
 q:['What does return do inside a function?',['Sends a value back to whoever called it','Ends Linux','Creates a folder'],'print only shows text; return hands the value back.'],
 fix:[['NameError: c_to_f is not defined','The def block must come before the line that uses it.'],['It prints None','The function is missing return.']]},

{t:'Ask the user and handle bad input',time:'25 min',
 g:'Read what the user types and turn mistakes into a friendly message instead of a crash.',
 a:[
  ['Create input_demo.py','input() always gives back text, even if you type digits.',nanoSteps(),[
    ['Open a new file','nano ~/python-lab/input_demo.py','nano opens an empty file.'],
    ['Program to paste',P.input,'Paste, save, exit.']]],
  ['Run it with a number','float() turns the text into a number.',[
    'Run it, type 21.5 and press Enter.'],[
    ['Run the program','python3 ~/python-lab/input_demo.py','Temperature in C: 21.5 → 21.5 C = 70.7 F']]],
  ['Run it with text','try/except catches the error so the program doesn’t crash.',[
    'Run it again and type abc.',
    'You see the friendly message, not a red traceback.'],[
    ['Run the program again','python3 ~/python-lab/input_demo.py','Please enter a number, like 21.5']]]
 ],
 s:'A number converts correctly and text prints a friendly message without crashing.',
 q:['Why is float(raw) inside try/except?',['Text that isn’t a number would otherwise crash with ValueError','Python requires try on every line','It makes the number bigger'],'except ValueError handles exactly that case.'],
 fix:[['It crashes with ValueError anyway','The float(...) line must be indented under try:.']]},

{t:'Build a Pi system-check script',time:'30–40 min',
 g:'Combine everything into one useful script that reports the Pi’s name, temperature and power status.',
 a:[
  ['Create pi_check.py','It runs Linux commands from Python and reads their answers.',nanoSteps(),[
    ['Open a new file','nano ~/python-lab/pi_check.py','nano opens an empty file.'],
    ['Program to paste',P.check,'Paste, save, exit.']]],
  ['Run it','It prints three lines about your Pi.',[
    'Run the command.'],[
    ['Run the script','python3 ~/python-lab/pi_check.py','Host: your-hostname, Temperature: temp=48.0\'C, Power/throttle status: OK']]],
  ['Spot what you learned','Every lesson shows up in this one file.',[
    'import subprocess — uses a built-in Python module.',
    'def run(args) — a function with a parameter and a return value.',
    'try/except — handles a missing command without crashing.',
    'if throttle == … — a decision. f"…" — formatted output.']],
  ['Read the power status','0x0 means the power supply has been fine since boot.',[
    'If it shows anything other than OK, the Pi has seen low voltage or overheating. Use the official 27W supply and check the cooler.']],
  ['Clean up (optional)','Only when you’re finished with the lab.',[
    'Go home first, then delete the practice folder.'],[
    ['Remove the lab folder','cd ~ && rm -r ~/python-lab','No output.']]]
 ],
 s:'pi_check.py prints host, temperature and power status with no traceback.',
 q:['Why does run() catch FileNotFoundError?',['So a missing command prints “Unavailable” instead of crashing','To make the Pi faster','Python requires it for every import'],'The script keeps going even if vcgencmd isn’t there.'],
 fix:[['Temperature: Unavailable','vcgencmd isn’t on this system. Run vcgencmd measure_temp in Terminal to check.'],['IndentationError','Lines inside def, try and if need consistent 4-space indents. Re-paste the whole program.']]}
]});
const c=window.PI_LAB&&PI_LAB.courses.find(x=>x.id==='python-fundamentals');if(c)c.links=[['Python tutorial','https://docs.python.org/3/tutorial/'],['Raspberry Pi: Python','https://www.raspberrypi.com/documentation/computers/os.html#python-on-raspberry-pi']];
})();
