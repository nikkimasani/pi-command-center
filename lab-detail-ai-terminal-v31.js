/* Pi Lab v31 — detailed Mini AI Terminal. */
(()=>{
const TEST='import os\nfrom openai import OpenAI\n\nMODEL = os.getenv("AI_MODEL", "gpt-6-astra")\nclient = OpenAI()  # reads OPENAI_API_KEY from the environment\nresponse = client.responses.create(\n    model=MODEL,\n    input="Reply with exactly: Raspberry Pi API connection works."\n)\nprint(response.output_text)';
const LOOP='import os\nfrom openai import OpenAI\n\nMODEL = os.getenv("AI_MODEL", "gpt-6-astra")\nclient = OpenAI()\nprint(f"AI Terminal ({MODEL}). Type /quit to exit.")\n\nwhile True:\n    try:\n        prompt = input("You> ").strip()\n    except (EOFError, KeyboardInterrupt):\n        print()\n        break\n    if prompt == "/quit":\n        break\n    if not prompt:\n        continue\n    try:\n        r = client.responses.create(model=MODEL, input=prompt)\n        print("AI>", r.output_text)\n    except Exception as e:\n        print("Request failed:", e)';
const HIST='import os\nfrom openai import OpenAI\n\nMODEL = os.getenv("AI_MODEL", "gpt-6-astra")\nMAX_TURNS = 6  # how many recent exchanges to remember\nclient = OpenAI()\nhistory = []\nprint(f"AI Terminal ({MODEL}). /quit exits, /clear forgets the conversation.")\n\nwhile True:\n    try:\n        prompt = input("You> ").strip()\n    except (EOFError, KeyboardInterrupt):\n        print()\n        break\n    if prompt == "/quit":\n        break\n    if prompt == "/clear":\n        history.clear()\n        print("(conversation cleared)")\n        continue\n    if not prompt:\n        continue\n    transcript = "".join(f"You: {u}\\nAI: {a}\\n" for u, a in history)\n    try:\n        r = client.responses.create(model=MODEL, input=transcript + f"You: {prompt}\\nAI:")\n        answer = r.output_text.strip()\n        print("AI>", answer)\n        history.append((prompt, answer))\n        history[:] = history[-MAX_TURNS:]\n    except Exception as e:\n        print("Request failed:", e)';
const RUN='#!/bin/bash\n# Loads the private key file, activates Python, starts the client.\nsource "$HOME/.config/ai-terminal/env"\nsource "$HOME/ai-terminal/.venv/bin/activate"\nexec python "$HOME/ai-terminal/ai_terminal.py"';
window.PI_DETAIL&&PI_DETAIL('ai-terminal',{
materials:['A Raspberry Pi 5 that finished the Foundation lab','Keyboard and screen, or SSH from your computer','A working internet connection','An OpenAI account with billing set up and an API key (platform.openai.com → API keys)'],
safety:['Never paste your API key into a script, a screenshot, GitHub, or a shared note. Anyone with the key can spend your money.','API use is billed. Set a monthly budget in your OpenAI account (Settings → Limits) before you start.','If a key leaks, delete it in the OpenAI dashboard right away and make a new one.'],
lessons:[
{t:'Prepare Python and get your API key ready',time:'20–30 min',
 g:'Make a project folder with its own Python environment, install the OpenAI library, and load your key without writing it into any file yet.',
 a:[
  ['Create an API key','Do this on any computer in a web browser.',[
    'Go to platform.openai.com and sign in.',
    'Open Settings → Limits and set a monthly budget you are comfortable with (for example $5).',
    'Open API keys → Create new secret key. Name it “pi-lab”. Click Create.',
    'Copy the key (it starts with sk-) and keep the page open. You can’t see it again after you close it.']],
  ['Install Python environment support','On the Pi, open Terminal (Ctrl+Alt+T) or connect with SSH.',[
    'Run the command. Type your password if asked.'],[
    ['Install venv support','sudo apt update && sudo apt install -y python3-venv','The install finishes, or says python3-venv is already the newest version.']]],
  ['Create the project folder and environment','A virtual environment keeps this project’s Python packages separate from the system.',[
    'Run the command. It makes ~/ai-terminal with a hidden .venv folder inside.'],[
    ['Create folder and environment','mkdir -p ~/ai-terminal && python3 -m venv ~/ai-terminal/.venv','No output means it worked.']]],
  ['Turn the environment on and install the OpenAI library','You must turn the environment on in every new Terminal window before running the project.',[
    'Run the activate command. Your prompt now starts with (.venv).',
    'Run the install command.'],[
    ['Activate the environment','source ~/ai-terminal/.venv/bin/activate','The prompt starts with (.venv).'],
    ['Install the OpenAI library','python -m pip install --upgrade openai','Ends with “Successfully installed openai-…”.']]],
  ['Load your key for this Terminal window only','This is temporary. Phase 4 stores it safely for good.',[
    'Copy the export command, replace sk-your-key-here with your real key (keep the quotes), and press Enter.',
    'Run the check. It prints True or False, never the key itself.'],[
    ['Set the key for this session','export OPENAI_API_KEY="sk-your-key-here"','No output. The key now lives only in this Terminal window.'],
    ['Check the key is loaded','python -c \'import os; print("API key loaded:", bool(os.getenv("OPENAI_API_KEY")))\'','API key loaded: True']]]
 ],
 s:'The environment works, the OpenAI library is installed, and your key is loaded without being printed or saved in a file.',
 q:['Where should the API key live?',['In an environment variable or a private file, never in the code','Directly in the Python script','In the GitHub README'],'Code gets shared and copied. Keys in code leak.'],
 fix:[['“command not found: python”','The environment isn’t on. Run source ~/ai-terminal/.venv/bin/activate first.'],['pip says “externally-managed-environment”','You ran pip outside the environment. Activate it, then install again.'],['The check prints False','Run the export line again in this same window. Each new window starts empty.']],
 links:[['OpenAI API keys','https://platform.openai.com/api-keys'],['OpenAI quickstart','https://platform.openai.com/docs/quickstart']]},

{t:'Send your first request',time:'20–30 min',
 g:'Prove the Pi can reach OpenAI by running a tiny script that prints one reply.',
 a:[
  ['Check the current model name','Model names change. The code reads AI_MODEL if you set one.',[
    'Open platform.openai.com/docs/models in a browser and note a current general model name.',
    'If it differs from gpt-6-astra, run the export command with that name. Otherwise skip it.'],[
    ['Optional: choose a different model','export AI_MODEL="model-name-here"','No output.']]],
  ['Create the test script','nano is a simple text editor inside Terminal.',[
    'Run the nano command. A blank editor opens.',
    'Copy the whole script below and paste it into nano (right-click → Paste, or Ctrl+Shift+V).',
    'Save with Ctrl+O then Enter. Exit with Ctrl+X.'],[
    ['Open a new file','nano ~/ai-terminal/test_response.py','nano opens an empty file.'],
    ['Script to paste',TEST,'Paste, save (Ctrl+O, Enter), exit (Ctrl+X).']]],
  ['Run it','Use the same Terminal window where you set the key.',[
    'Run the command and wait a few seconds.',
    'If you see an error, read the last line. It usually names the problem (key, billing, or model).'],[
    ['Run the test','source ~/ai-terminal/.venv/bin/activate && python ~/ai-terminal/test_response.py','Raspberry Pi API connection works.']]]
 ],
 s:'The Pi sends a request and prints the model’s reply.',
 q:['Why does OpenAI() work without the key in the script?',['The library reads OPENAI_API_KEY from the environment','The API needs no login','It uses the Pi’s serial number'],'Keeping the key out of the code is the whole point.'],
 fix:[['AuthenticationError / 401','The key is wrong or missing in this window. Run the export line again with the full key.'],['RateLimitError mentioning quota or billing','Add a payment method or credit in your OpenAI account.'],['“model not found”','Set AI_MODEL to a name from the models page.'],['Connection error','Check the Pi’s internet: ping -c 3 openai.com']],
 links:[['OpenAI models','https://platform.openai.com/docs/models']]},

{t:'Build an interactive chat loop',time:'30–40 min',
 g:'Turn the one-shot test into a program you can keep talking to until you type /quit.',
 a:[
  ['Create the chat program','Keep test_response.py as a known-good check.',[
    'Run the nano command, paste the program, save and exit.'],[
    ['Open a new file','nano ~/ai-terminal/ai_terminal.py','nano opens an empty file.'],
    ['Program to paste',LOOP,'Paste, save (Ctrl+O, Enter), exit (Ctrl+X).']]],
  ['Run it and chat','The program waits at You> for you to type.',[
    'Run the command. Type a question and press Enter. The answer appears after AI>.',
    'Press Enter on an empty line: nothing is sent.',
    'Type /quit to leave.'],[
    ['Start the chat','source ~/ai-terminal/.venv/bin/activate && python ~/ai-terminal/ai_terminal.py','You> appears and replies start with AI>.']]],
  ['Test the error message','A failed request should print a message, not crash.',[
    'Open a second Terminal window (no key set there) and run the start command again.',
    'Type hi. You should see “Request failed: …” and the program keeps running. Type /quit and close that window.']]
 ],
 s:'You can ask several questions in a row, errors print a message instead of crashing, and /quit exits.',
 q:['What does /quit do?',['Ends the loop cleanly','Deletes the API key','Reboots the Pi'],'It breaks out of the while loop.'],
 fix:[['IndentationError','Python needs the spaces exactly as shown. Delete the file and paste again in one go.'],['Nothing happens after you type','Wait a few seconds. Long answers take longer.']]},

{t:'Store the key safely and make a launcher',time:'20–30 min',
 g:'Save the key in a private file only your user can read, and make one command that starts everything.',
 a:[
  ['Create a private folder and key file','chmod 700 and 600 mean only you can open them.',[
    'Run the folder command.',
    'Run the nano command. Type one line: export OPENAI_API_KEY="sk-your-key" with your real key. Save and exit.',
    'Run the chmod command to lock the file.'],[
    ['Create a private folder','mkdir -p ~/.config/ai-terminal && chmod 700 ~/.config/ai-terminal','No output.'],
    ['Create the key file','nano ~/.config/ai-terminal/env','Type the export line, save, exit.'],
    ['Lock the key file','chmod 600 ~/.config/ai-terminal/env','No output.']]],
  ['Create the launcher','One command will load the key, turn on Python, and start the chat.',[
    'Open the launcher file, paste the script, save and exit.',
    'Make it runnable.'],[
    ['Open the launcher file','nano ~/ai-terminal/run-ai','nano opens an empty file.'],
    ['Launcher to paste',RUN,'Paste, save, exit.'],
    ['Make it runnable','chmod +x ~/ai-terminal/run-ai','No output.']]],
  ['Test it in a fresh window','Close all Terminal windows first so no old key is lying around.',[
    'Open a new Terminal and run the launcher. The chat should start straight away.'],[
    ['Start the AI terminal','~/ai-terminal/run-ai','AI Terminal (…). Type /quit to exit.']]],
  ['Make sure no key is in your code','Do this before ever sharing the folder or using Git.',[
    'Run the search. It should print nothing.'],[
    ['Search for a key in the code','grep -R "sk-" ~/ai-terminal --exclude-dir=.venv || true','No output.']]]
 ],
 s:'The key lives only in a private file, and ~/ai-terminal/run-ai starts the chat in any new window.',
 q:['What does chmod 600 do to the key file?',['Only you can read and write it','Publishes it to the web','Encrypts the whole Pi'],'Other users on the Pi can’t open it.'],
 fix:[['“Permission denied” when running run-ai','Run chmod +x ~/ai-terminal/run-ai.'],['“No such file” for env','Check the path: ls -l ~/.config/ai-terminal/'],['The grep finds your key','Remove it from that file and make a new key in your OpenAI account.']]},

{t:'Remember the conversation',time:'30–40 min',
 g:'Let the chat remember your last few messages so follow-up questions make sense, without letting it grow forever.',
 a:[
  ['Replace the program with the memory version','It keeps the last 6 exchanges and adds /clear.',[
    'Open ai_terminal.py, delete everything (hold Ctrl+K until empty), paste the new program, save and exit.'],[
    ['Open the program','nano ~/ai-terminal/ai_terminal.py','nano shows the old code.'],
    ['New program to paste',HIST,'Paste, save, exit.']]],
  ['Test a follow-up question','The second question only makes sense if it remembers the first.',[
    'Start the launcher. Ask: “Name three Raspberry Pi models.”',
    'Then ask: “Which of those is newest?” It should answer about the same three.',
    'Type /clear, then ask “Which of those is newest?” again. Now it won’t know what you mean.'],[
    ['Start the AI terminal','~/ai-terminal/run-ai','The prompt mentions /clear.']]]
 ],
 s:'Follow-up questions use recent context, /clear forgets it, and the program still exits cleanly.',
 q:['Why keep only the last few exchanges?',['So cost and request size don’t grow without limit','The library only allows one sentence','Linux deletes long text'],'Every remembered line is sent again with each request.'],
 fix:[['It forgets right away','Make sure you replaced the whole file with the new version.'],['Answers get slow over time','Lower MAX_TURNS, or type /clear.']]},

{t:'Check errors, safety, and recovery',time:'20–30 min',
 g:'Know how to tell a network problem from a key problem from a code problem, and confirm the key stays private.',
 a:[
  ['Run the known-good test','If this works, the key and network are fine and any problem is in the chat program.',[
    'Run the command in a fresh Terminal.'],[
    ['Known-good test','source ~/.config/ai-terminal/env && source ~/ai-terminal/.venv/bin/activate && python ~/ai-terminal/test_response.py','Raspberry Pi API connection works.']]],
  ['See what a network error looks like','So you recognise it later.',[
    'Turn Wi-Fi off from the network icon (top-right).',
    'Start the launcher and ask anything. You’ll see “Request failed: Connection error”.',
    'Turn Wi-Fi back on and ask again. It works.']],
  ['Confirm the key file is still private','It should say 600.',[
    'Run the check.'],[
    ['Check the key file permissions','stat -c "%a %n" ~/.config/ai-terminal/env','600 /home/…/.config/ai-terminal/env']]],
  ['Know your account controls','Spending limits and key changes are done in your OpenAI account, not on the Pi.',[
    'In platform.openai.com, check Usage to see what this lab cost.',
    'If you ever think the key leaked: API keys → delete it, create a new one, and put the new one in ~/.config/ai-terminal/env.']]
 ],
 s:'The test and the chat both work, the key file is still 600, and you know where to look for each kind of failure.',
 q:['The test works but the chat program fails. Where do you look first?',['The chat program code','The Pi power supply','The microSD card'],'The test proves the key and network are fine.'],
 fix:[['Everything fails with a connection error','Check internet: ping -c 3 openai.com'],['Only the chat fails','Compare ai_terminal.py with the code above; a missing line or wrong indentation is likely.']],
 links:[['OpenAI usage dashboard','https://platform.openai.com/usage']]}
]});
const c=window.PI_LAB&&PI_LAB.courses.find(x=>x.id==='ai-terminal');if(c)c.links=[['OpenAI API docs','https://platform.openai.com/docs/'],['OpenAI models','https://platform.openai.com/docs/models']];
})();
