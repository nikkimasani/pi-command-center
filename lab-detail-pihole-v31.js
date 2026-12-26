/* Pi Lab v31 — detailed Pi-hole (v6 commands: setpassword, allow, deny). */
(()=>{
window.PI_DETAIL&&PI_DETAIL('pihole',{exact:true,
materials:['A Raspberry Pi that finished the Foundation lab','An Ethernet cable from the Pi to your router (strongly recommended)','Access to your router’s app or admin page','A second device (phone or laptop) to test with'],
safety:['Test with one device before changing DNS for the whole house — and know how to undo it.','Pi-hole needs an address that never changes. Reserve it in your router first.','Never open Pi-hole to the internet (no port forwarding). It is for your home network only.'],
lessons:[
{t:'Give the Pi an address that never changes',time:'20–30 min',
 g:'Find the Pi’s address and tell your router to always give it the same one.',
 a:[
  ['Plug in Ethernet','DNS is something every device depends on — a cable is more reliable than Wi-Fi.',[
    'Shut the Pi down, connect an Ethernet cable from the Pi to your router, then power it back on.']],
  ['Find the Pi’s address and your router','You’ll need both numbers.',[
    'Open Terminal (or SSH in) and run the two commands. Write both down.'],[
    ['The Pi’s address','hostname -I','e.g. 192.168.1.50 (first number shown)'],
    ['Your router’s address','ip route | grep default','default via 192.168.1.1 …']]],
  ['Reserve the address in your router','Every router calls it something different.',[
    'Open your router’s app, or type the router address into a browser and sign in.',
    'Find the connected-devices list and your Pi (by hostname or the address above).',
    'Choose Reserve IP / Address reservation / Static lease / Fixed IP. Save.']],
  ['Note your current DNS setting','This is your undo button for later.',[
    'In the router, find the LAN or DHCP settings and write down the DNS server it currently gives out (often “automatic” or the router’s own address).']],
  ['Confirm it stuck','Reboot and check the address is the same.',[
    'Reboot the Pi, then run the check again.'],[
    ['Reboot','sudo reboot','The Pi restarts'],
    ['Check the address again','hostname -I','The same address as before']]]
 ],
 s:'The router always gives the Pi the same address, and you’ve written down the old DNS setting.',
 q:['Why does Pi-hole need an address that never changes?',['Every device needs to find it at the same place','It makes the Pi faster','It changes the block lists'],'Devices are told “ask this address for DNS”.'],
 fix:[['Can’t find the Pi in the router list','Look for its hostname, or match the address from hostname -I.'],['Address changed after reboot','The reservation wasn’t saved. Redo it and reboot the router too.']],
 links:[['Pi-hole prerequisites','https://docs.pi-hole.net/main/prerequisites/']]},

{t:'Update the Pi',time:'10–20 min',
 g:'Start from an up-to-date system before installing network software.',
 a:[
  ['Install updates','Same update you did in Foundation.',[
    'Run the command and wait for the prompt to return.'],[
    ['Update everything','sudo apt update && sudo apt full-upgrade -y','Finishes and the prompt returns']]],
  ['See what DNS the Pi uses now','A before-picture to compare with later.',[
    'Run the command.'],[
    ['Current DNS','cat /etc/resolv.conf','nameserver 192.168.1.1 (or similar)']]],
  ['Reboot if a new kernel was installed','Then confirm the address is still the reserved one.',[
    'Run both commands.'],[
    ['Reboot','sudo reboot','The Pi restarts'],
    ['Check the address','hostname -I','Your reserved address']]]
 ],
 s:'The Pi is updated and still on its reserved address.',
 q:['What must stay the same after a reboot?',['The reserved Pi address','The package cache','Your shell history'],'Devices will be pointed at that address.'],
 fix:[['“Could not get lock”','Another update is running. Wait a few minutes and try again.']]},

{t:'Install Pi-hole',time:'20–30 min',
 g:'Run the official installer and read each screen instead of pressing Enter blindly.',
 a:[
  ['Read the official install page first','It explains each screen and offers a review-first method if you prefer.',[
    'On any device, open docs.pi-hole.net → Installation.']],
  ['Start the installer','This downloads and runs Pi-hole’s official script.',[
    'Run the command. A blue text-menu installer opens. Use arrow keys, Space to select, Enter to confirm.'],[
    ['Official installer','curl -sSL https://install.pi-hole.net | bash','The Pi-hole installer opens']]],
  ['Answer the key screens','These choices matter.',[
    'Interface: choose eth0 (Ethernet) if you plugged in a cable.',
    'Static IP warning: it reminds you to reserve the address — you already did. Continue.',
    'Upstream DNS: pick a provider (Cloudflare or Quad9 are good choices).',
    'Blocklist: keep the default list. Web admin interface: keep it on. Query logging: on.']],
  ['Set your admin password','The installer shows a random password at the end. Replace it with your own.',[
    'When the installer finishes, run the command and type a new password twice. Save it in your password manager.'],[
    ['Set the web password','sudo pihole setpassword','Password set']]]
 ],
 s:'The installer finished and you’ve set your own admin password.',
 q:['What should you do during the installer?',['Read and confirm interface, upstream DNS and web-admin choices','Unplug Ethernet','Press Enter on every screen'],'Wrong interface = Pi-hole listens on the wrong network.'],
 fix:[['Installer says the OS is unsupported','Use the current Raspberry Pi OS (64-bit) from the Foundation lab.'],['curl: command not found','sudo apt install -y curl, then run the installer again.']],
 links:[['Pi-hole installation','https://docs.pi-hole.net/main/basic-install/']]},

{t:'Check Pi-hole works before using it',time:'15–20 min',
 g:'Prove the dashboard loads and Pi-hole answers DNS, before any device depends on it.',
 a:[
  ['Open the admin page from another device','Use the Pi’s reserved address followed by /admin.',[
    'On your phone or laptop, open a browser and go to http://YOUR-PI-ADDRESS/admin (for example http://192.168.1.50/admin).',
    'Sign in with the password you just set.']],
  ['Check Pi-hole’s status','Run this on the Pi.',[
    'Run the command.'],[
    ['Pi-hole status','pihole status','DNS service is listening, Pi-hole blocking is enabled']]],
  ['Ask Pi-hole for a website directly','This tests Pi-hole without changing any device settings.',[
    'Install dig, then ask Pi-hole for example.com. Replace 192.168.1.50 with your Pi’s address.'],[
    ['Install dig','sudo apt install -y dnsutils','Installs, or says already installed'],
    ['Ask Pi-hole directly','dig @192.168.1.50 example.com +short','One or more IP addresses']]],
  ['Ask for a blocked domain','Blocked names get answered with 0.0.0.0.',[
    'Run it. Use your Pi’s address.'],[
    ['Try a known ad domain','dig @192.168.1.50 doubleclick.net +short','0.0.0.0']]]
 ],
 s:'The admin page loads, pihole status is healthy, a normal site resolves and an ad domain returns 0.0.0.0.',
 q:['Why ask the Pi-hole address directly before changing a device?',['It proves Pi-hole works on its own','It turns on Wi-Fi','It changes the block list'],'Separate Pi-hole problems from device problems.'],
 fix:[['Admin page won’t load','Check the address and include /admin. Try http:// not https://.'],['dig times out','Run pihole status. If DNS isn’t listening, run pihole restartdns.']]},

{t:'Point one device at Pi-hole',time:'20–30 min',
 g:'Switch one test device to Pi-hole, see it working, then practise undoing it.',
 a:[
  ['Pick one test device','Something you can afford to break for ten minutes — not the family TV.',[
    'A laptop or your own phone is ideal.']],
  ['Set its DNS to the Pi','Only this device changes.',[
    'iPhone: Settings → Wi-Fi → (i) next to your network → Configure DNS → Manual → remove others → add your Pi’s address.',
    'Android: Settings → Network → Wi-Fi → your network → edit → IP settings Static → DNS 1 = your Pi’s address.',
    'Windows: Settings → Network → your connection → DNS server assignment → Edit → Manual → IPv4 preferred DNS = your Pi’s address.',
    'Mac: System Settings → Network → Wi-Fi → Details → DNS → replace with your Pi’s address.']],
  ['Browse normally','Normal sites should work exactly as before.',[
    'Open a few websites you use every day.']],
  ['See it in the query log','Proof it’s really going through Pi-hole.',[
    'In the admin page open Query Log. Your test device appears with its requests.',
    'Visit a site with ads. Some requests show as Blocked.']],
  ['Undo it once, then redo it','Now you know the escape route.',[
    'Set the test device’s DNS back to Automatic. Browse — it still works.',
    'Set it to the Pi again.']]
 ],
 s:'The test device browses normally, blocked requests show in the log, and you’ve practised switching back.',
 q:['Why test one device before the whole network?',['A mistake only affects that one device','Pi-hole only supports one device','Routers can’t use DNS'],'You learn the undo before anyone else is affected.'],
 fix:[['Nothing shows in the query log','The device may still have a second DNS server. Remove all others.'],['Sites won’t load','Switch the device back to Automatic DNS, then check pihole status.']]},

{t:'Fix something that got blocked by mistake',time:'15–25 min',
 g:'Use the log to find exactly what’s blocked and allow just that one name.',
 a:[
  ['Find the blocked request','When an app or site breaks, check the log first.',[
    'Admin page → Query Log. Filter by your device and look for Blocked entries around the time it broke.']],
  ['Allow only what’s needed','Allow the single domain, not a whole wildcard.',[
    'Click the blocked domain → Allow. Or run the command on the Pi with the exact domain.'],[
    ['Allow one domain','pihole allow example-needed-domain.com','Added example-needed-domain.com to the allowlist']]],
  ['Retest','A fix isn’t done until the app works.',[
    'Reload the app or site. It should work, and other ads should still be blocked.']],
  ['Undo an allow if you change your mind','Every change is reversible.',[
    'Admin page → Domains, find the entry and click the red delete button.']]
 ],
 s:'You traced a blocked request to a device and made one small, reversible change.',
 q:['Best response to something blocked by mistake?',['Find it in the log and allow just that domain','Turn Pi-hole off for good','Allow everything from that device'],'Small, specific, reversible.'],
 fix:[['Still broken after allowing','Look for more blocked entries from the same app — some need two or three domains.']]},

{t:'Optional: use Pi-hole for the whole house',time:'20–30 min',
 g:'Only after the test device has worked for a while, make the router hand out Pi-hole to everyone.',
 a:[
  ['Check you’re ready','Don’t do this while anything is still uncertain.',[
    'The Pi has rebooted at least once and kept its address.',
    'Your test device has used Pi-hole for at least a day with no problems.']],
  ['Find the router’s LAN DNS setting','This is in the DHCP/LAN section — not the internet/WAN DNS.',[
    'Write down (or screenshot) the current value first.']],
  ['Set it to the Pi’s address','Leave no second DNS server, or devices will skip Pi-hole.',[
    'Enter your Pi’s address as the only DNS server. Save.',
    'Devices pick it up when they reconnect — turn Wi-Fi off and on, or wait a few hours.']],
  ['Check several devices','Phones, laptops, TVs and smart speakers all behave differently.',[
    'In the admin page, Clients should now list many devices.']],
  ['If anything important breaks','Undo first, investigate after.',[
    'Put the old router DNS value back. Then go back to testing with one device.']]
 ],
 s:'If you chose whole-house mode, several devices go through Pi-hole and you know how to switch back.',
 q:['What must you write down before changing the router’s DNS?',['The old DNS value','The Pi’s temperature','Your browser zoom'],'That’s your undo.'],
 fix:[['Some devices never show up','They may have DNS hard-coded. That’s normal for some smart TVs.']]},

{t:'Reboot test and maintenance',time:'15–20 min',
 g:'Prove Pi-hole comes back by itself after a reboot, and learn the routine upkeep commands.',
 a:[
  ['Reboot','If the house uses Pi-hole, DNS pauses for about a minute.',[
    'Pick a quiet time and run it.'],[
    ['Reboot','sudo reboot','The Pi restarts']]],
  ['Check it came back','Address, status, then one lookup.',[
    'Run the three commands (use your Pi’s address).'],[
    ['Same address?','hostname -I','Your reserved address'],
    ['Pi-hole running?','pihole status','Blocking is enabled'],
    ['Answering?','dig @192.168.1.50 example.com +short','An IP address']]],
  ['Refresh the block lists','Pi-hole calls this “gravity”. It also runs weekly by itself.',[
    'Run it.'],[
    ['Update block lists','pihole -g','Ends with a count of blocked domains']]],
  ['Update Pi-hole itself','Do this every month or two.',[
    'Run it.'],[
    ['Update Pi-hole','pihole -up','Everything up to date, or it updates']]],
  ['Pause blocking briefly','Handy when a site misbehaves and you want to check if Pi-hole is the cause.',[
    'Run it. Blocking switches back on after 5 minutes.'],[
    ['Pause for 5 minutes','pihole disable 5m','Blocking disabled for 5m']]]
 ],
 s:'Pi-hole returns after reboot on the same address, answers DNS, and you know how to update and pause it.',
 q:['What proves Pi-hole recovered after a reboot?',['Same address, healthy status, and a working lookup','The power light alone','The card feels warm'],'Check all three.'],
 fix:[['DNS dead after reboot','Run pihole status. If it’s not running: pihole restartdns. Worst case, switch the router back to the old DNS.']]}
]});
const c=window.PI_LAB&&PI_LAB.courses.find(x=>x.id==='pihole');if(c)c.links=[['Pi-hole documentation','https://docs.pi-hole.net/'],['The pihole command','https://docs.pi-hole.net/main/pihole-command/']];
})();
