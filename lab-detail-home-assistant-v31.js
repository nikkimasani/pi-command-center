/* Pi Lab v31 — detailed Home Assistant Panel. Home Assistant OS is set up through its web pages, so most steps are clicks, not commands. */
window.PI_DETAIL&&PI_DETAIL('home-assistant',{lessons:[
{t:'Prepare a dedicated Home Assistant Pi and installation card',time:'20–30 min',
 g:'Get the right hardware ready. Home Assistant OS takes over the whole card — it doesn’t run alongside your normal desktop.',
 a:[
  ['Understand what you’re building','Home Assistant OS turns the Pi into a dedicated smart-home hub.',[
    'This card will boot straight into Home Assistant — there is no Raspberry Pi desktop on it.',
    'Use a separate microSD card from your other labs, or a second Pi.',
    'You will control it from a web browser on your phone or computer.']],
  ['Gather the parts','Ethernet is required for the first setup.',[
    'Raspberry Pi 5 (2 GB or more), the official 27W power supply, a 32 GB or larger microSD card, and a card reader.',
    'An Ethernet cable long enough to reach your router.',
    'A phone or computer on the same home network.']],
  ['Open Raspberry Pi Imager on your computer','You’ll use the same app as in the Foundation lab.',[
    'Open Imager (download it from raspberrypi.com/software if needed).',
    'Insert the Home Assistant microSD card. Make sure it is not a card from another project.',
    'Keep the Pi unplugged.']]
 ],
 s:'You have a dedicated card, the Pi, an Ethernet cable, and Imager open — with the Pi still off.',
 q:['What happens to the card when you install Home Assistant OS?',['Everything on it is replaced','Home Assistant is added beside Raspberry Pi OS','Nothing until you log in'],'Use a card you don’t need for anything else.'],
 links:[['Home Assistant on Raspberry Pi','https://www.home-assistant.io/installation/raspberrypi'],['Raspberry Pi Imager','https://www.raspberrypi.com/software/']]},

{t:'Write Home Assistant OS with Raspberry Pi Imager',time:'20–30 min',
 g:'Write the official Home Assistant OS image for the Pi 5 to the card.',
 a:[
  ['Choose the device','Make sure Imager knows it’s a Pi 5.',[
    'Device: Raspberry Pi 5 → Next.']],
  ['Find Home Assistant in the OS list','It’s in the specific-purpose section.',[
    'In the OS step, scroll down and click Other specific-purpose OS.',
    'Click Home assistants and home automation, then Home Assistant.',
    'Choose Home Assistant OS for Raspberry Pi 5 (not the Pi 4 version). Click Next.']],
  ['Choose the card','Check the size carefully.',[
    'In Storage, click the entry that matches your card’s size → Next.',
    'Imager skips Customisation for Home Assistant — that’s normal; you’ll set things up in the browser.']],
  ['Write and verify','This takes 5–15 minutes.',[
    'Click Write, then “I understand, erase and write”.',
    'Wait for Writing and Verifying to finish.',
    'Eject the card, then insert it into the powered-off Pi (contacts facing the board).']]
 ],
 s:'The Home Assistant OS (Pi 5) card is verified and in the powered-off Pi.',
 q:['Which image does a Raspberry Pi 5 need?',['Home Assistant OS for Raspberry Pi 5','Any Raspberry Pi OS image','The Raspberry Pi 4 image'],'Each Pi model has its own Home Assistant OS image.'],
 fix:[['I can’t find Home Assistant in the list','Make sure Device is set to Raspberry Pi 5, then look under Other specific-purpose OS → Home assistants and home automation.']]},

{t:'Complete the first boot and open Home Assistant',time:'15–25 min',
 g:'Start the Pi on Ethernet and open the Home Assistant welcome page from your phone or computer.',
 a:[
  ['Connect Ethernet, then power','No monitor or keyboard is needed.',[
    'Plug the Ethernet cable from the Pi into your router.',
    'Plug in USB-C power last. The lights on the Ethernet port should blink.']],
  ['Wait for it to prepare','The first start downloads and sets up Home Assistant.',[
    'Wait about 5 minutes before trying anything else.',
    'Don’t unplug it during this time.']],
  ['Open the welcome page','Use a phone or computer on the same network.',[
    'In a web browser, go to http://homeassistant.local:8123',
    'If it says “Preparing Home Assistant”, leave it — this can take up to 20 minutes on first start.',
    'If the page won’t load, find the Pi’s address in your router’s app (listed as homeassistant) and go to http://THAT-ADDRESS:8123.']]
 ],
 s:'The Home Assistant welcome (onboarding) page opens on your phone or computer.',
 q:['What connection does the first Home Assistant setup need?',['Ethernet','Bluetooth only','A phone hotspot'],'Wi-Fi can be set up later, after onboarding.'],
 fix:[['The page doesn’t open after 10 minutes','Check the Ethernet lights are blinking. Look in your router’s app for a device named homeassistant and use its address with :8123.'],['The Pi never shows up on the network','Connect an HDMI monitor to see what’s happening. If you see errors, rewrite the card in Imager.']]},

{t:'Create the Home Assistant owner account and location',time:'20–30 min',
 g:'Create your owner account and set your home’s location, time zone, and units.',
 a:[
  ['Start onboarding','The first screen offers to create a new home.',[
    'Click Create my smart home. (Choose restore only if you have a Home Assistant backup.)']],
  ['Create the owner account','This account controls everything.',[
    'Enter your name, a username, and a strong password you don’t use anywhere else.',
    'Save the password in your password manager. Click Create account.']],
  ['Set your home location','Used for sunrise/sunset and weather.',[
    'Search for your address or drag the pin to your area — a nearby street is precise enough.',
    'Check the time zone, units (Imperial or Metric), and currency, then click Next.']],
  ['Finish the setup','Home Assistant may list devices it found.',[
    'Choose whether to share anonymous usage data, then Next.',
    'If it lists found devices, just note them — you’ll add one at a time later. Click Finish.',
    'You should now see the Overview dashboard.']]
 ],
 s:'You can sign in as the owner and see the Overview dashboard with the right location and time zone.',
 q:['Why does the time zone matter?',['Schedules and automations depend on it','It changes Ethernet speed','It formats the card'],'A wrong time zone makes timed automations fire at the wrong hour.'],
 fix:[['I forgot the owner password','There’s no email reset. Connect a monitor and keyboard to the Pi and use the console command auth reset --username YOURNAME at the ha > prompt.']]},

{t:'Add one integration and verify one real entity',time:'25–40 min',
 g:'Connect one real device or service and confirm Home Assistant can read or control it.',
 a:[
  ['Open Devices & services','This is where everything gets connected.',[
    'In the left sidebar, click Settings → Devices & services.',
    'Any devices Home Assistant discovered appear at the top with a Configure button.']],
  ['Add one integration','Start with something you own and can see — a smart plug, bulb, TV, or the free Met.no weather service.',[
    'Click Configure on a discovered device, or click + Add integration at the bottom right and search for your brand.',
    'Follow the on-screen pairing or sign-in steps for that brand.',
    'When it asks which area, choose a room (for example Living room). Click Finish.']],
  ['Find its entities','An entity is one thing you can read or control, like “Lamp power” or “Temperature”.',[
    'Click the integration, then the device. The entities are listed under Controls and Sensors.']],
  ['Test one entity','Prove it’s really connected.',[
    'Toggle a light or plug you can see, or compare a temperature reading with the real thing.',
    'The state in Home Assistant should match what you see.']]
 ],
 s:'At least one real device works in Home Assistant and its state matches reality.',
 q:['What is an entity in Home Assistant?',['One readable or controllable item from a device','A microSD card partition','The Ethernet cable'],'A smart plug might have a power switch entity and an energy sensor entity.'],
 fix:[['The entity says Unavailable','Make sure the device is on and on the same network. Restart the device, then reload the integration (⋮ menu → Reload).'],['My brand isn’t listed','Search the Home Assistant integrations page for your brand. Some devices need their own app set to “local control”.']],
 links:[['Home Assistant integrations','https://www.home-assistant.io/integrations/']]},

{t:'Build a useful dashboard before adding automations',time:'25–35 min',
 g:'Make a small, tidy dashboard with only the things you check every day.',
 a:[
  ['Create a dashboard','Use the built-in editor.',[
    'Click Settings → Dashboards → + Add dashboard → New dashboard from scratch.',
    'Name it (for example Home), pick an icon, and click Create. Open it from the sidebar.']],
  ['Add a card for your entity','Cards show entities.',[
    'Click the pencil (Edit dashboard) at the top right.',
    'Click + Add card, choose Tile, pick your entity, and click Save.']],
  ['Add a few more useful cards','Keep it small.',[
    'Add 2–4 more cards: maybe weather, a light, and a sensor.',
    'Drag cards to put the most-used one first. Click Done.']],
  ['Test on your phone','Check it where you’ll actually use it.',[
    'Install the Home Assistant Companion app, or open http://homeassistant.local:8123 in your phone’s browser.',
    'Tap a control and check the real device responds.']]
 ],
 s:'A small dashboard with your useful items works from your phone.',
 q:['Why start with the built-in cards?',['They need no extra downloads and are easy to fix','Custom cards are impossible','Built-in cards need internet'],'Fewer add-ons means fewer things to break.'],
 fix:[['I can’t see the pencil icon','Make sure you’re logged in as the owner and inside the dashboard you created.']]},

{t:'Create a backup and learn the safe update path',time:'20–30 min',
 g:'Make a backup, store a copy off the Pi, and learn where updates live.',
 a:[
  ['Make a backup','Do this before any big change.',[
    'Click Settings → System → Backups.',
    'If asked, set up backups: download and save the Emergency kit (it contains your backup encryption key — keep it safe).',
    'Click Back up now → Manual backup, choose everything, and start it.',
    'Wait until it appears in the list. Don’t restart during the backup.']],
  ['Copy the backup off the Pi','A backup only on the same card can’t save you if the card fails.',[
    'Click the new backup → ⋮ menu → Download. Save it on your computer or cloud storage.']],
  ['Find updates','Updates show up in Settings.',[
    'Updates appear at the top of Settings when available (Home Assistant Core, Operating System, and add-ons are separate).',
    'Before a big update, read its release notes, make a fresh backup, then click Update.',
    'Never unplug the Pi during an update.']]
 ],
 s:'A named backup exists, a copy is saved off the Pi, and you know where updates are.',
 q:['When should you make a backup?',['Before big updates or changes','Only after something breaks','Never'],'Back up first, then change.'],
 fix:[['Backup failed: not enough space','Delete old backups in the list, or use a bigger card.']]},

{t:'Run the final reboot and local-access recovery test',time:'15–25 min',
 g:'Prove Home Assistant comes back after a reboot and your device reconnects.',
 a:[
  ['Restart the right way','Use Home Assistant’s own controls, never just pull the plug.',[
    'Click Settings → ⋮ (top right) → Restart Home Assistant → Reboot system.',
    'Confirm, then wait 2–5 minutes.']],
  ['Open it again','Use the name or the address.',[
    'Go to http://homeassistant.local:8123 (or the IP address with :8123).',
    'Sign in if asked.']],
  ['Check everything came back','A loaded page isn’t enough — check your real device.',[
    'Open your dashboard and toggle or read your entity again.',
    'Open Settings → System → Backups and confirm your backup is still there.']]
 ],
 s:'Home Assistant returns after a clean reboot, your device reconnects, and the backup is still listed.',
 q:['How should you reboot Home Assistant?',['Use Settings → Restart → Reboot system','Pull the USB-C power','Remove the microSD card'],'A clean restart protects the card and your settings.'],
 fix:[['It doesn’t come back','Wait 10 minutes. If still down, unplug power for 10 seconds and plug back in, then check your router for its address.']]}
]});
