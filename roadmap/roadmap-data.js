/* THE ROADMAP. This is the only file you need to edit to change what the page says.

   status:  'done'  built and in the game's code        'now'   being worked on
            'plan'  decided, not started                'idea'  a suggestion, may never happen
   Each area has its own status (how its landmark is drawn) and a list of items, each with its own status.
   fresh: true  marks something that arrives with the next update rather than the last public download.
   A new area with a new id gets a plain signpost until someone builds it a landmark in valley.js. */
window.ROADMAP = {
  updated: '26 December 2026',
  next: '', // name of the coming update, e.g. 'Co-op Update 08'; needed as soon as any line is marked fresh
  play: 'https://ashandbell.github.io/download.html',
  areas: [
    {id: 'hold', name: 'Ashcrown Hold', status: 'done', hook: 'The bell went quiet, the grey blight came back, and you turned up with an axe.', items: [
      ['done', 'The main story: three stolen embers, three shrines, one very large bell'],
      ['done', 'A castle you can walk all over, with a working drawbridge, portcullis and gate'],
      ['done', 'Sieges by the Ashen Pact, with a battering ram and a trebuchet'],
      ['done', 'The gate shuts and the bridge goes up. They rope it, haul it down and push the ram up by hand'],
      ['done', 'Five paths to follow: warrior, thief, assassin, ranger and warden'],
      ['done', 'A walk-through palace: great hall, throne, war room, cellars, and a court wizard called Pell the Adequate'],
      ['done', 'The Bell of Ash itself, newly cast in bronze, with three cups waiting for the embers']]},
    {id: 'yard', name: 'The Training Yard', status: 'done', hook: 'Hit things properly, or be hit properly.', items: [
      ['done', 'Swords, axes, maces, spears, daggers, bows and shields'],
      ['done', 'Eight big weapons: flail, quarterstaff, halberd, greatsword, greataxe, maul and two crossbows'],
      ['done', 'A bow that bends, and headshots that hurt'],
      ['done', 'Sneaking past guards who can really see and hear you'],
      ['done', 'Duels between friends, only if you both say yes'],
      ['done', 'Rebuilt melee: aimed swings, charged blows, parries and staggering']]},
    {id: 'town', name: 'Your Own Town', status: 'done', hook: 'Found a town. Discover that people have opinions.', items: [
      ['done', 'Settlers with families, jobs, gossip and beds to go home to'],
      ['done', 'A council, five quarrelling factions, spies, fevers and festivals'],
      ['done', 'Watch duty, walls and raids with real losses'],
      ['done', 'Marry, raise an heir and hand the town on'],
      ['done', 'Vote on town laws at the council'],
      ['done', 'Towns with better houses, upper floors, halls, temples and markets'],
      ['idea', 'A family crypt, a written family history and heirlooms to hand down']]},
    {id: 'ember', name: 'The Last Ember', status: 'done', hook: 'Good ale, loud pipes and a man called Fingal who sells nothing illegal.', items: [
      ['done', 'Trading, caravans and prices that change with the valley'],
      ['done', 'A night market and ten feasts through the year'],
      ['done', 'Farming, fishing and running your own business'],
      ['done', 'Murmuring taverns, dripping caves and people who talk out loud, some of them sensibly'],
      ['done', 'A tavern you can walk into, sit down in and regret'],
      ['done', 'Tyme’s Place: a show house with dancers, a band, a bar and a table behind a rope'],
      ['done', 'Brewing and pipe leaf, with licences, gate searches and hangovers'],
      ['idea', 'More to own: inns, stables and your own company of hired swords']]},
    {id: 'mason', name: "The Builder's Plot", status: 'done', hook: 'From four sticks to four floors.', items: [
      ['done', 'Building in twig, timber, stone and iron'],
      ['done', 'Digging and raising the ground'],
      ['done', 'Round towers, domes, spires and winding stairs'],
      ['done', 'Ten styles of furniture, plus chests that may be watching you'],
      ['done', 'Put any item down anywhere: sword on the wall, bread on the shelf'],
      ['idea', "The Mason's Bag: drag out whole walls, undo, mirror, and copy a finished house"],
      ['idea', 'Friends fill in a ghost blueprint piece by piece']]},
    {id: 'mine', name: 'The Deep', status: 'done', hook: 'Six layers down. Something is clicking.', items: [
      ['done', 'Six cave layers you can walk through, with ore, floods and cave-ins'],
      ['done', 'Natural cave mouths in the hillsides'],
      ['done', 'The lost dwarven town of Deephold and the Sunken Engine'],
      ['done', 'Mine carts, lifts and tunnel crawlers']]},
    {id: 'water', name: 'Mill and Dam', status: 'done', hook: 'Move a river. Annoy everyone downstream.', items: [
      ['done', 'Rivers that follow the land'],
      ['done', 'Dams that back up lakes and push the river somewhere new'],
      ['done', 'Canals, sluices, watermills and dry summers'],
      ['done', 'Ponds you dig and fill by the bucket, and wellsprings that find their own way downhill']]},
    {id: 'slipway', name: "Leonardo's Slipway", status: 'done', hook: 'It flies. We are as surprised as you are.', items: [
      ['done', 'Books to research and print, from anatomy to black powder'],
      ['done', 'The Great Flying Machine, built together in five stages'],
      ['done', 'Hot-air balloon, airship, telescope and spring cart'],
      ['plan', 'More of the notebooks: machines you design and test yourself']]},
    {id: 'folk', name: 'The Strange Folk', status: 'done', hook: 'They were here first. They would like that known.', items: [
      ['done', 'The Ash Troll, who throws rocks and holds grudges'],
      ['done', 'Eight strange folk, from the Stitchling to the Mire Mother, all newly sculpted'],
      ['done', 'The Bellwether of Harrow: a giant ram, a stolen bell, and a story you can end two ways'],
      ['done', 'A bestiary you fill in by watching']]},
    {id: 'stables', name: "Hal's Stables", status: 'done', hook: 'Horses, hounds and hens with strong views.', items: [
      ['done', 'Ride horses and stags, tamed by hand'],
      ['done', 'A loyal wolfhound who follows, stays or guards'],
      ['done', 'Hens, coops, eggs and chicks'],
      ['done', 'Cows, sheep and goats, with milk, wool, cheese and calves'],
      ['done', 'Rabbits, foxes, bears, mountain goats, crows and ducks out in the wild'],
      ['done', 'New models and riding seats, with feet that find the slope']]},
    {id: 'ferry', name: 'The Ferry Landing', status: 'now', hook: 'Playing together. The ferry no longer waits for the host.', items: [
      ['done', 'Host a world and have friends join it'],
      ['done', 'Shared towns, story, building, sieges and gestures'],
      ['done', 'Run your own server: a world your friends can join without you hosting, with a password, kicks, bans and backups'],
      ['done', 'Join from a phone or a browser, with nothing to install'],
      ['done', 'Found a town with a friend, rule it together, and mark your land so nobody builds a pigsty on it'],
      ['now', 'Making the phone version run smoothly, and proving servers with more people on them']]},
    {id: 'boatyard', name: 'The Boatyard', status: 'plan', hook: 'There is a drawing. There is some string. There is no boat.', items: [
      ['plan', 'Boats you build, then build on'],
      ['plan', 'Horse-drawn carts and wagons']]},
    {id: 'survey', name: "The Surveyor's Field", status: 'plan', hook: 'Pegged out, argued over, not dug yet.', items: [
      ['done', 'First steps for new arrivals, up to a roof of your own'],
      ['plan', 'A simple world editor'],
      ['done', 'Breeding and raising farm animals from young'],
      ['done', 'Music out in the world']]},
    {id: 'trouble', name: 'Trouble in the Valley', status: 'plan', hook: 'The wolves ate the sheep. Now a pie costs more than a sword.', items: [
      ['plan', 'Droughts, wolf packs, mine collapses and robbed caravans that change what things cost'],
      ['plan', 'Every village has its own fortunes. Help one and it grows. Ignore it and it rots'],
      ['plan', 'Shop shelves that show what is really in stock'],
      ['plan', 'Fix the trouble, make money from it, or walk away whistling']]},
    {id: 'relics', name: 'Things with a Past', status: 'plan', hook: 'Every sword has a story. Some should not be repeated at dinner.', items: [
      ['plan', 'Name your own gear and engrave it'],
      ['plan', 'Good things remember who made them, who carried them and what they did'],
      ['plan', 'Use an ordinary axe for long enough and it becomes a famous one']]},
    {id: 'memories', name: 'Long Memories', status: 'plan', hook: 'You stole one hen. One. Three weeks ago.', items: [
      ['plan', 'People remember who helped them, who robbed them and who hurt their family'],
      ['plan', 'Names you earn and then have to answer to: the Honest Merchant, the Escaped Convict, the Chicken Thief'],
      ['plan', 'Friendships, debts and feuds that last']]},
    {id: 'together', name: 'Better Together', status: 'plan', hook: 'Many hands make light work. Two hands make an argument.', items: [
      ['plan', 'Side jobs that pay everyone who helped'],
      ['plan', 'Pick up a hurt friend and carry them out'],
      ['plan', 'A saw for two, and loads too heavy for one'],
      ['plan', 'Shared keys for houses and chests']]},
    {id: 'talk', name: 'Within Earshot', status: 'done', hook: 'Say it to their face. They have to be near enough to hit you, though.', items: [
      ['done', 'Local chat: only the people standing near you can read it'],
      ['done', 'Voice chat that fades with distance. Whisper in a cellar, bellow across a field'],
      ['done', 'Heads that bob a little when their owner is talking, so you know who to blame']]},
    {id: 'friends', name: 'The Split Penny', status: 'done', hook: 'Cut a coin in two. Keep half. Now they can always find you.', items: [
      ['done', 'A friends list you make in person: snap a penny with somebody and each of you keeps half'],
      ['done', 'See which server a friend is on, and go straight there'],
      ['done', 'Private letters between friends, wherever you both are'],
      ['done', 'Hide where you are, or take your half back, whenever you like'],
      ['done', 'Report a player from inside the game. A real person, the one who made it, reads every report and decides']]},
    {id: 'exchange', name: 'The Grand Weighhouse', status: 'done', hook: 'Four hundred turnips, one buyer, no questions.', items: [
      ['done', 'One market for every player on a server: post what you are selling, or what you want and what you will pay'],
      ['done', 'Offers that go on trading while you are off fighting something'],
      ['done', 'A board of what things really sold for, so prices are made by players and not by us'],
      ['done', 'Reasons to be a miner, a smith, a farmer or a crook, because somebody will buy it']]},
    {id: 'magic', name: 'A Better Tower for Pell', status: 'idea', hook: 'Every spell is two words. Every spell leaves soot.', items: [
      ['idea', 'Four doing-words and four things make sixteen spells: Throw Ember, Hold Bell, Wake Root, Hide Dust'],
      ['idea', 'Magic covers you in soot. Too much and there is An Incident'],
      ['idea', 'Finish a friend’s spell for them and it comes out twice the size']]},
    {id: 'cards', name: 'The Crooked Table', status: 'idea', hook: 'Lose your boots to a hen. In-game coin only, never real money.', items: [
      ['idea', 'Bury the King: lay cards face down on three graves and bluff'],
      ['idea', 'Fowl Play: when the hen turns up, slap the table'],
      ['idea', 'Thirteen Tolls: a dice game about knowing when to stop'],
      ['idea', 'A sixty-card deck where every card is a painting, and each suit joins into one long picture'],
      ['idea', 'Loaded dice, and the brawl that follows']]},
    // the owner's six races, from the concept sheets; what each one does is in src/core/races.gd
    {id: 'races', name: 'The Six Doors', status: 'done', hook: 'Six peoples, and no two of them agree on a door.', items: [
      ['done', 'Vaelkin, The Beastblooded: ears, a tail and clawed feet, with wolf, cat, stag or bear in the family. They smell trouble first'],
      ['done', 'Thalvari, The Tideborn: fins, webbed hands and no trouble with deep water'],
      ['done', 'Veyr, The Wingborn: feathered wings that really fly, for as long as their breath lasts'],
      ['done', 'Ferran, The Forged: brass and ceramic round a glowing core. They eat coal. They are not machines'],
      ['done', 'Kharuun, The Stoneborn: stone skin and crystal. They hit hard, carry a lot and are heard coming'],
      ['done', 'Myrathi, The Fungal Kin: glowing mushrooms grow on them, and they heal fast in the dark']]},
    {id: 'cult', name: 'The Quiet Congregation', status: 'plan', hook: 'Everyone in your town is smiling. Everyone.', items: [
      ['plan', 'Another way to run a town: found a creed and bring your own people into it'],
      ['plan', 'Robes, rites, and a building with no windows'],
      ['plan', 'Neighbours who notice, and a Hold that sends somebody to ask'],
      ['plan', 'Nobody has to. You can also just grow turnips']]},
    {id: 'block', name: 'The Auction Block', status: 'plan', hook: 'There are people in this valley who are bought and sold.', items: [
      ['plan', 'Slavers and markets where slaves can be bought'],
      ['plan', 'Prejudice between the six peoples, and between them and ordinary folk. Some doors shut because of what you are']]},
    {id: 'tailor', name: 'Thimble & Daughters', status: 'idea', hook: 'Dress like a duke, smell like a mine.', items: [
      ['done', 'New armour, coats, gowns, cloaks, rings, necklaces and a mask, fitted to every people'],
      ['idea', 'Hats, spectacles, belts, tattoos and layered cloaks'],
      ['idea', 'Paint your own coat of arms for your cloak, shield and town gate'],
      ['idea', 'Hats for pets. This is not optional']]},
    {id: 'paddock', name: 'The Odd Paddock', status: 'idea', hook: 'Some of them even like you.', items: [
      ['idea', 'Mounts: war goat, riding boar, donkey, and a giant goose that glides'],
      ['idea', 'Pets: cats, more dogs, snakes, and a raven that carries things to friends'],
      ['idea', 'A tame baby mimic: a chest that follows you and bites strangers']]},
    {id: 'hiring', name: 'The Hiring Post', status: 'idea', hook: 'More people with bad ideas.', items: [
      ['idea', 'Dame Ottoline Crake, 84, retired monster hunter'],
      ['idea', 'Brother Oswin, an executioner who faints'],
      ['idea', 'The Goose Auditor. The goose checks the sums'],
      ['idea', 'The Other Lot: four rivals who take your jobs and get them slightly wrong']]},
    {id: 'incident', name: 'An Incident', status: 'idea', hook: 'Some mornings, Pell has done something.', items: [
      ['idea', 'Odd days: low gravity, or everyone’s hat is a hen. Gone by dusk'],
      ['idea', 'Haunt your friends as a ghost until they revive you'],
      ['idea', 'Trial by idiot: a friend must defend you in court'],
      ['idea', 'Village games: cheese rolling, jousting and a serious egg race']]},
    {id: 'underworld', name: 'The Wrong Cellar', status: 'idea', hook: 'You took the second door on the left. Everyone is looking at you.', items: [
      ['idea', 'A fighting ring under the tavern, with bets in game coin'],
      ['idea', 'Break your friends out of gaol'],
      ['idea', 'Jobs to steal one particular thing from one particular person'],
      ['idea', 'Or take a guard’s wage and arrest the lot of them']]},
    {id: 'wounds', name: 'Cuts and Breaks', status: 'idea', hook: 'It is only a scratch. The leg is over there.', items: [
      ['idea', 'Limps, splints, and bandages that show where you were hit'],
      ['idea', 'Scars to keep and lie about'],
      ['idea', 'Healing as a proper trade'],
      ['idea', 'A switch to turn all of it off']]},
    {id: 'painter', name: 'The Painter’s Eye', status: 'idea', hook: 'Hold still. No, stiller. The hen is doing better than you.', items: [
      ['idea', 'A photo mode for showing off'],
      ['idea', 'A card of your character and their deeds, to share with friends'],
      ['idea', 'Server owners can set off a Blood Moon while everyone is peacefully fishing']]}
  ]
};
