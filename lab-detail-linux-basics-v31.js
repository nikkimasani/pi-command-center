/* Pi Lab v31 — detailed Linux & Terminal Basics. */
(()=>{
window.PI_DETAIL&&PI_DETAIL('linux-basics',{
materials:['A Raspberry Pi that finished the Foundation lab','Keyboard and screen, or SSH from your computer','A working internet connection (only for the apt phase)'],
safety:['Do every file exercise inside ~/linux-lab. Nothing there matters.','rm deletes for good — there is no recycle bin. Read every rm line twice before pressing Enter.','Only type sudo when a step tells you to.'],
lessons:[
{t:'Open a safe practice folder',time:'15 min',
 g:'Open Terminal and make one throwaway folder where every exercise in this lab happens.',
 a:[
  ['Open Terminal','Terminal is where you type commands.',[
    'On the Pi desktop press Ctrl+Alt+T, or click the black screen icon in the top bar.',
    'Over SSH you are already in a terminal — skip this.',
    'You’ll see a prompt like pi@raspberrypi:~ $ with a blinking cursor. That’s where you type.']],
  ['See where you are','pwd means “print working directory”.',[
    'Type the command and press Enter.'],[
    ['Show current folder','pwd','/home/ followed by your username, e.g. /home/pi']]],
  ['Make the practice folder','~ is a shortcut for your home folder. -p means “no error if it already exists”.',[
    'Run the command. No output means it worked.'],[
    ['Create the folder','mkdir -p ~/linux-lab','No output.']]],
  ['Go into it and look','cd means “change directory”. ls -la lists everything, including hidden entries.',[
    'Run the command.',
    'You’ll see only . (this folder) and .. (the folder above). It’s empty.'],[
    ['Enter and list','cd ~/linux-lab && pwd && ls -la','The path ends in /linux-lab and only . and .. are listed.']]]
 ],
 s:'Terminal is open inside ~/linux-lab and pwd confirms it.',
 q:['Which command shows the folder you are in?',['pwd','rm','sudo'],'pwd = print working directory.'],
 fix:[['“No such file or directory” after cd','Check spelling: it’s linux-lab with a hyphen. Run mkdir -p ~/linux-lab again.'],['The prompt shows $ but nothing happens','Press Enter after each command.']]},

{t:'Move around with paths',time:'20 min',
 g:'Move between folders on purpose and understand ., .., ~ and relative paths.',
 a:[
  ['Make two nested folders','projects/demo means “demo inside projects”.',[
    'Run the command, then ls to see projects.'],[
    ['Create nested folders','mkdir -p projects/demo && ls','projects']]],
  ['Go down into demo','A relative path starts from where you are now.',[
    'Run the command. The path should end in projects/demo.'],[
    ['Enter demo','cd projects/demo && pwd','…/linux-lab/projects/demo']]],
  ['Go up one level','.. always means “the folder above”.',[
    'Run it. You are now in projects.'],[
    ['Up one level','cd .. && pwd','…/linux-lab/projects']]],
  ['Jump home and come back','~ works from anywhere, so ~/linux-lab always finds the lab.',[
    'Run the two commands one after the other.'],[
    ['Go home','cd ~ && pwd','/home/your-username'],
    ['Back to the lab','cd ~/linux-lab && pwd','…/linux-lab']]],
  ['Use Tab to save typing','Tab completes names for you and catches typos.',[
    'Type cd pro and press Tab. It completes to projects/. Press Enter.',
    'Type cd .. and Enter to come back.']]
 ],
 s:'You can explain ., .., ~ and a relative path, and Tab completes folder names.',
 q:['What does cd .. do?',['Moves to the folder above','Deletes the current folder','Lists hidden files'],'.. is the parent folder.'],
 fix:[['Tab does nothing','No match exists yet, or more than one does. Press Tab twice to see the choices.']]},

{t:'Create, read and edit a text file',time:'25–35 min',
 g:'Make a file, read it, change it in the nano editor, and prove the change saved.',
 a:[
  ['Create a file with one line','> writes the text into a new file (it replaces the file if it exists).',[
    'Make sure you’re in ~/linux-lab (run pwd if unsure), then run the command.'],[
    ['Create notes.txt','printf "Raspberry Pi Linux Lab\\n" > notes.txt','No output.']]],
  ['Read it','cat prints a short file to the screen.',[
    'Run the command.'],[
    ['Read the file','cat notes.txt','Raspberry Pi Linux Lab']]],
  ['Edit it in nano','nano is a simple editor that runs inside Terminal. The menu at the bottom uses ^ for Ctrl.',[
    'Open the file with the command.',
    'Use the arrow keys to go to the end, press Enter, and type: My second line.',
    'Save: press Ctrl+O, then Enter.',
    'Exit: press Ctrl+X.'],[
    ['Open in nano','nano notes.txt','nano opens with your line at the top.']]],
  ['Check the change saved','Always confirm — an unsaved edit disappears.',[
    'Run the command. Both lines should print.'],[
    ['Read it again','cat notes.txt','Raspberry Pi Linux Lab, then My second line']]]
 ],
 s:'notes.txt has two lines and cat shows both.',
 q:['In nano, which keys save the file?',['Ctrl+O then Enter','Ctrl+S','Esc then :w'],'nano shows ^O WriteOut at the bottom.'],
 fix:[['Only one line prints','You exited without saving. Open nano again, add the line, press Ctrl+O then Enter.'],['nano asks “Save modified buffer?”','You pressed Ctrl+X first. Press Y, then Enter.']]},

{t:'Copy, move, rename and delete safely',time:'20–30 min',
 g:'Use cp, mv, rm and rmdir on throwaway copies and always look before you delete.',
 a:[
  ['Make a copy','cp copies. The original stays.',[
    'Run it. You should see both files in the list.'],[
    ['Copy the file','cp notes.txt notes-backup.txt && ls -l','notes.txt and notes-backup.txt']]],
  ['Rename the copy','mv renames when you give it a new name in the same folder.',[
    'Run it, then ls to check.'],[
    ['Rename','mv notes-backup.txt notes-copy.txt && ls','notes-copy.txt notes.txt projects']]],
  ['Move the copy into a folder','mv also moves files when you give it a folder.',[
    'Run it. notes-copy.txt is now inside temp.'],[
    ['Make temp and move','mkdir temp && mv notes-copy.txt temp/ && ls temp','notes-copy.txt']]],
  ['Look before you delete','Seeing the exact target first is the habit that prevents accidents.',[
    'Run the list command and read the result.'],[
    ['Check the target','ls -l temp/notes-copy.txt','One line showing temp/notes-copy.txt']]],
  ['Delete the copy and the empty folder','rm removes files. rmdir removes only empty folders.',[
    'Read the command twice, then run it.',
    'Run ls to confirm notes.txt is still there.'],[
    ['Delete safely','rm temp/notes-copy.txt && rmdir temp && ls','notes.txt projects — temp is gone.']]]
 ],
 s:'The original notes.txt is still there and you know what cp, mv, rm and rmdir each do.',
 q:['Why practise rm only inside ~/linux-lab?',['rm deletes for good, with no recycle bin','rm only works there','Linux requires it'],'Mistakes there cost nothing.'],
 fix:[['rmdir: Directory not empty','Something is still inside. ls temp to see it.'],['“cannot stat” error','The file name is wrong or you’re in a different folder. Run pwd and ls.']]},

{t:'Check what the Pi is doing',time:'25 min',
 g:'Read uptime, storage, memory, processes and a service — the first things to check before troubleshooting.',
 a:[
  ['Uptime and load','Load numbers near or above 4 on a Pi 5 mean it’s very busy.',[
    'Run the command.'],[
    ['Show uptime','uptime','“up 2:13” and three load averages']]],
  ['Storage','df shows free space on the whole card. du shows the size of one folder. -h means human-readable (G, M).',[
    'Run both. Keep at least a few GB free on /.'],[
    ['Free space','df -h /','Size, Used, Avail, Use% for /'],
    ['Lab folder size','du -sh ~/linux-lab','A small size like 16K']]],
  ['Memory','“available” is what programs can still use.',[
    'Run it.'],[
    ['Show memory','free -h','Mem: total, used, available']]],
  ['Running programs','ps lists processes. head shows only the first 10 lines.',[
    'Run it. Nothing is changed — this only looks.'],[
    ['List processes','ps aux | head','A header row and ten processes']]],
  ['Check a service','systemd runs background services. SSH is one.',[
    'Run it. “active” means SSH is on; “inactive” just means you didn’t turn it on in Foundation.'],[
    ['SSH status','systemctl is-active ssh','active or inactive']]],
  ['Read a service’s log','journalctl shows what a service has been saying.',[
    'Run it. Press q to quit if it opens a pager.'],[
    ['Last 20 SSH log lines','journalctl -u ssh -n 20 --no-pager','Recent SSH log lines, or “No entries”.']]]
 ],
 s:'You can check load, storage, memory, processes and a service’s state and log without changing anything.',
 q:['Which command reads the log for one service?',['journalctl -u service-name','mkdir','pwd'],'-u picks the unit (service).'],
 fix:[['journalctl says “Hint: You are currently not seeing messages…”','Add sudo in front to see all messages.'],['Output scrolls off the screen','Add | less to the end, scroll with arrows, q to quit.']]},

{t:'Update software with apt',time:'20 min',
 g:'Know the difference between refreshing the package list and actually upgrading, and do both safely.',
 a:[
  ['Refresh the package list','apt update downloads the latest list of versions. It doesn’t install anything.',[
    'Run it and type your password if asked (nothing shows as you type — that’s normal).'],[
    ['Refresh lists','sudo apt update','Ends with “All packages are up to date” or “N packages can be upgraded”.']]],
  ['See what would change','Look before you upgrade.',[
    'Run it. An empty list means you’re current.'],[
    ['List upgrades','apt list --upgradable','A list of packages, or just “Listing… Done”.']]],
  ['Install the upgrades','full-upgrade is what Raspberry Pi recommends. It can take several minutes.',[
    'Run it and wait for the prompt to come back. Don’t unplug the Pi during this.',
    'If it mentions a new kernel, reboot afterwards with sudo reboot.'],[
    ['Upgrade','sudo apt full-upgrade -y','Lines of progress, then the prompt returns.']]],
  ['Don’t install software just to practise','Each install changes the real system. Only add what a lab asks for.',[
    'To see what a package is before installing, use apt show.'],[
    ['Look up a package','apt show tree','A description of the tree package (nothing is installed).']]]
 ],
 s:'Your Pi is up to date and you can explain update vs upgrade.',
 q:['Why run sudo apt update before installing?',['To refresh the list of available versions','To reboot the Pi','To create a user'],'Without it, apt may try old versions that no longer download.'],
 fix:[['“Could not get lock /var/lib/dpkg/lock”','Another update is running (often the desktop’s updater). Wait a few minutes and try again.'],['“Temporary failure resolving”','No internet. Check Wi-Fi, then ping -c 3 raspberrypi.com']]},

{t:'Permissions and using sudo on purpose',time:'25 min',
 g:'Read a permission string, make one script runnable for you only, and know when sudo is needed.',
 a:[
  ['Create a tiny script','The first line (#!/bin/bash) tells Linux which program runs it.',[
    'Run it from ~/linux-lab.'],[
    ['Create hello.sh','printf "#!/bin/bash\\necho Hello from Linux Lab\\n" > hello.sh','No output.']]],
  ['Read its permissions','The string like -rw-r--r-- is three groups of rwx: you, your group, everyone else.',[
    'Run it. There’s no x yet, so it can’t run.'],[
    ['Show permissions','ls -l hello.sh','-rw-r--r-- 1 you you … hello.sh']]],
  ['Make it runnable for you only','u+x adds execute for the owner (you) only.',[
    'Run it. The first group becomes rwx.'],[
    ['Add execute for you','chmod u+x hello.sh && ls -l hello.sh','-rwxr--r-- … hello.sh']]],
  ['Run it','./ means “in this folder”. Linux doesn’t look in the current folder automatically.',[
    'Run it.'],[
    ['Run the script','./hello.sh','Hello from Linux Lab']]],
  ['Know when sudo is needed','sudo runs one command as administrator. Use it only for system changes (installing, editing system files, services).',[
    'Run groups to see your account’s groups. sudo in the list means you’re allowed to use sudo.',
    'Try a harmless admin-only read to feel the difference: the first command fails, the second works.'],[
    ['Your groups','groups','A list including sudo'],
    ['Without sudo','ls /root','Permission denied'],
    ['With sudo','sudo ls /root','The listing (often empty) — no error']]]
 ],
 s:'hello.sh runs with ./hello.sh, only you can execute it, and you can say when sudo is needed.',
 q:['What does chmod u+x do?',['Adds execute permission for the owner','Deletes the file','Changes the owner'],'u = user (owner), x = execute.'],
 fix:[['./hello.sh: Permission denied','The x is missing. Run chmod u+x hello.sh.'],['“bad interpreter”','The first line is wrong. Recreate the file with the command above.']]},

{t:'Review and clean up',time:'10 min',
 g:'Remember the core commands and delete only the practice folder.',
 a:[
  ['Review the commands','Core set: pwd, ls, cd, mkdir, cat, nano, cp, mv, rm, rmdir, df, du, free, ps, systemctl, journalctl, apt, chmod, sudo.',[
    'Run history to see every command you typed in this lab.'],[
    ['Show your command history','history | tail -40','Your last 40 commands, numbered.']]],
  ['Look at what will be deleted','Never delete a folder without seeing what’s inside.',[
    'Run it and check it’s only lab files.'],[
    ['Inspect the lab folder','ls -la ~/linux-lab','notes.txt, hello.sh, projects']]],
  ['Step out of the folder first','Don’t delete the folder you’re standing in.',[
    'Run it. The path should be your home folder.'],[
    ['Go home','cd ~ && pwd','/home/your-username']]],
  ['Delete the practice folder','-r means “and everything inside”. Read the path twice: it must be ~/linux-lab.',[
    'Run the delete, then the check.'],[
    ['Remove the lab folder','rm -r ~/linux-lab','No output.'],
    ['Confirm it’s gone','test ! -e ~/linux-lab && echo "Linux Lab cleaned up"','Linux Lab cleaned up']]]
 ],
 s:'~/linux-lab is gone, nothing else was touched, and you know the core commands.',
 q:['Before rm -r, what should you always do?',['List the folder and check the exact path','Add sudo','Reboot first'],'Look, then delete.'],
 fix:[['rm asks “remove write-protected file?”','Press n and check the path — you may be pointing at the wrong folder.']]}
]});
const c=window.PI_LAB&&PI_LAB.courses.find(x=>x.id==='linux-basics');if(c)c.links=[['Raspberry Pi: using the terminal','https://www.raspberrypi.com/documentation/computers/using_linux.html'],['Debian reference: tutorials','https://www.debian.org/doc/manuals/debian-reference/ch01.en.html']];
})();
