const JOBS = [
  {
    id: 'chef',
    name: 'Chef',
    emoji: '\u{1F468}\u200D\u{1F373}',
    tag: 'kitchen',
    color: 15921906,
    ab: 'hint',
    abName: 'Secret Recipe',
    abDesc: 'Remove 2 wrong answers on a question (2 times).',
    charges: 2,
  },
  {
    id: 'doctor',
    name: 'Doctor',
    emoji: '\u{1FA7A}',
    tag: 'clinic',
    color: 4171680,
    ab: 'revive',
    abName: 'Revive',
    abDesc: 'Bring back a caught teammate. Stand next to their body and press Q (once).',
    charges: 1,
  },
  {
    id: 'librarian',
    name: 'Librarian',
    emoji: '\u{1F4DA}',
    tag: 'library',
    color: 8081312,
    ab: 'clue',
    abName: 'Book of Secrets',
    abDesc: 'Reveal one extra clue about the killer (once). Press Q.',
    charges: 1,
  },
  {
    id: 'scientist',
    name: 'Scientist',
    emoji: '\u{1F52C}',
    tag: 'lab',
    color: 15263976,
    ab: 'danger',
    abName: 'Danger Sense',
    abDesc: 'Your screen pulses red when the killer is close (automatic).',
    charges: 0,
  },
  {
    id: 'engineer',
    name: 'Engineer',
    emoji: '\u{1F527}',
    tag: 'workshop',
    color: 15902976,
    ab: 'second',
    abName: 'Second Chance',
    abDesc: 'A wrong answer will NOT power up the killer (2 times, automatic).',
    charges: 2,
  },
  {
    id: 'detective',
    name: 'Detective',
    emoji: '\u{1F575}\uFE0F',
    tag: 'office',
    color: 7031342,
    ab: 'xray',
    abName: 'X-Ray Eyes',
    abDesc: 'See everyone through walls for 5 seconds. Press Q (45s recharge).',
    cd: 45,
    dur: 5,
  },
  {
    id: 'explorer',
    name: 'Explorer',
    emoji: '\u{1F9ED}',
    tag: 'outdoor',
    color: 3967548,
    ab: 'sprint',
    abName: 'Super Sprint',
    abDesc: 'Run much faster for 4 seconds. Press Q (25s recharge).',
    cd: 25,
    dur: 4,
  },
  {
    id: 'artist',
    name: 'Artist',
    emoji: '\u{1F3A8}',
    tag: 'art',
    color: 14174826,
    ab: 'lamp',
    abName: 'Glow Lamp',
    abDesc: 'Drop a bright lamp that glows for 40 seconds. Press Q (30s recharge).',
    cd: 30,
    dur: 40,
  },
  {
    id: 'dog',
    name: 'Dog Handler',
    emoji: '\u{1F415}',
    tag: 'outdoor',
    color: 9067051,
    ab: 'sniff',
    abName: 'Sniff',
    abDesc: 'Your dog sniffs out the nearest unfinished task. An arrow points the way for 8 seconds. Press Q (20s recharge).',
    cd: 20,
    dur: 8,
  },
  {
    id: 'magician',
    name: 'Magician',
    emoji: '\u{1F9D9}',
    tag: 'art',
    color: 4927370,
    ab: 'swap',
    abName: 'Magic Swap',
    abDesc: 'Swap places with the nearest teammate (within 14 steps). Great for escaping! Press Q (35s recharge).',
    cd: 35,
  },
  {
    id: 'firefighter',
    name: 'Firefighter',
    emoji: '\u{1F9D1}\u200D\u{1F692}',
    tag: 'workshop',
    color: 13712174,
    ab: 'axe',
    abName: 'Axe',
    abDesc: 'Break open the nearest locked door, no question needed (2 times). Press Q.',
    charges: 2,
  },
  {
    id: 'guard',
    name: 'Guard',
    emoji: '\u{1F6E1}\uFE0F',
    tag: 'office',
    color: 3104691,
    ab: 'shield',
    abName: 'Shield',
    abDesc: 'A shield protects you and teammates nearby from being caught for 5 seconds. Press Q (40s recharge).',
    cd: 40,
    dur: 5,
  },
  {
    id: 'musician',
    name: 'Musician',
    emoji: '\u{1F3B5}',
    tag: 'library',
    color: 2072202,
    ab: 'lullaby',
    abName: 'Lullaby',
    abDesc: 'Play a calm tune. The killer slows down for 6 seconds if close. Press Q (35s recharge).',
    cd: 35,
    dur: 6,
  },
  {
    id: 'radio',
    name: 'Radio Operator',
    emoji: '\u{1F4E1}',
    tag: 'lab',
    color: 5925690,
    ab: 'scan',
    abName: 'Scan',
    abDesc: 'Your radio shows where everyone is on the map for 5 seconds. Press Q (40s recharge).',
    cd: 40,
    dur: 5,
  },
];
const jobById = (id) => JOBS.find((j) => j.id === id) || JOBS[0];
// ---------- hats and emotes students buy with coins (looks only, no advantage) ----------
const HATS = [
  { id: 'party', name: 'Party Hat', emoji: '🥳', price: 5 },
  { id: 'flower', name: 'Flower Crown', emoji: '🌸', price: 10 },
  { id: 'cap', name: 'Propeller Cap', emoji: '🚁', price: 15 },
  { id: 'viking', name: 'Viking Helmet', emoji: '🛡️', price: 20 },
  { id: 'pumpkin', name: 'Pumpkin Head', emoji: '🎃', price: 25 },
  { id: 'unicorn', name: 'Unicorn Horn', emoji: '🦄', price: 30 },
  { id: 'halo', name: 'Angel Halo', emoji: '😇', price: 35 },
  { id: 'crown', name: 'Gold Crown', emoji: '👑', price: 50 },
];
const EMOTES = [
  { id: 'wave', name: 'Wave', emoji: '👋', price: 0 },
  { id: 'cheer', name: 'Cheer', emoji: '🎉', price: 0 },
  { id: 'dance', name: 'Dance', emoji: '💃', price: 15 },
  { id: 'spin', name: 'Spin', emoji: '🌀', price: 20 },
];
const STATION_NAMES = {
  kitchen: 'Stove',
  clinic: 'Hospital Bed',
  library: 'Bookshelf',
  lab: 'Lab Bench',
  workshop: 'Workbench',
  office: 'Desk',
  outdoor: 'Supply Crates',
  art: 'Easel',
};
const MAPS = {
  school: {
    name: 'Haunted School',
    emoji: '\u{1F3EB}',
    seed: 11,
    indoor: true,
    H: 3.8,
    bg: 263432,
    fog: 0.085,
    hemi: [4871288, 1709330, 0.6],
    floor: [4867646, 4209717],
    wall: 7301467,
    ceil: 2828839,
    trim: 3814701,
    bulb: 16770728,
    blood: 6949900,
    pc: [8018490, 6112816, 4087658],
    props: ['table', 'locker', 'shelf', 'crate', 'table'],
    hub: 'Main Hall',
    exit: 'Front Gate',
    rooms: {
      '0,0': ['library', 'Library'],
      '1,0': ['lab', 'Science Lab'],
      '2,0': ['art', 'Art Room'],
      '0,1': ['kitchen', 'Canteen'],
      '2,1': ['clinic', 'Sick Bay'],
      '0,2': ['workshop', 'Workshop'],
      '1,2': ['outdoor', 'Gym'],
      '2,2': ['office', "Principal's Office"],
    },
    links: ['11-10', '11-01', '11-21*', '11-12', '00-10', '00-01*', '20-10', '02-01', '22-21', '22-12*'],
  },
  hospital: {
    name: 'Abandoned Hospital',
    emoji: '\u{1F3E5}',
    seed: 23,
    indoor: true,
    H: 3.6,
    bg: 198408,
    fog: 0.09,
    hemi: [5933702, 1055256, 0.6],
    floor: [8227462, 7306360],
    wall: 10334378,
    ceil: 5201242,
    trim: 6255213,
    bulb: 13172720,
    blood: 7343373,
    pc: [14212828, 11057332, 7177600],
    props: ['bed', 'bed', 'locker', 'crate', 'table'],
    hub: 'Reception',
    exit: 'Ambulance Bay',
    rooms: {
      '0,0': ['clinic', 'Patient Ward'],
      '1,0': ['lab', 'Laboratory'],
      '2,0': ['library', 'Records Room'],
      '0,1': ['kitchen', 'Cafeteria'],
      '2,1': ['workshop', 'Boiler Room'],
      '0,2': ['art', 'Therapy Room'],
      '1,2': ['office', 'Admin Office'],
      '2,2': ['outdoor', 'Courtyard'],
    },
    links: ['11-10', '11-01*', '11-21', '11-12', '00-10', '00-01', '10-20', '20-21', '02-12', '02-01*', '22-12', '22-21*'],
  },
  mansion: {
    name: 'Creepy Mansion',
    emoji: '\u{1F3DA}\uFE0F',
    seed: 37,
    indoor: true,
    H: 5,
    bg: 459526,
    fog: 0.075,
    hemi: [6963810, 1838606, 0.6],
    floor: [5908014, 4857638],
    wall: 7030326,
    ceil: 2758674,
    trim: 10123818,
    bulb: 16757594,
    blood: 4851206,
    pc: [3810328, 5913130, 8006186],
    props: ['couch', 'table', 'pillar', 'coffin', 'shelf'],
    hub: 'Grand Hall',
    exit: 'Front Door',
    rooms: {
      '0,0': ['kitchen', 'Old Kitchen'],
      '1,0': ['library', 'Grand Library'],
      '2,0': ['art', 'Portrait Gallery'],
      '0,1': ['workshop', 'Cellar Workshop'],
      '2,1': ['lab', "Alchemist's Study"],
      '0,2': ['clinic', 'Sick Room'],
      '1,2': ['office', "Butler's Office"],
      '2,2': ['outdoor', 'Conservatory'],
    },
    links: ['11-10', '11-01', '11-21', '11-12*', '00-10', '00-01', '20-10*', '20-21', '02-01', '22-12', '22-21*', '02-12'],
  },
  cabin: {
    name: 'Dark Forest Cabin',
    emoji: '\u{1F332}',
    seed: 53,
    indoor: false,
    H: 4.4,
    bg: 132362,
    fog: 0.065,
    hemi: [4873882, 1451546, 0.75],
    floor: [3428394, 2835491],
    wall: 1853992,
    ceil: 0,
    trim: 2759178,
    bulb: 16751168,
    blood: 5376008,
    pc: [3811866, 4863522, 2833186],
    props: ['tree', 'log', 'tree', 'grave', 'crate'],
    hub: 'Cabin Clearing',
    exit: 'Forest Road',
    rooms: {
      '0,0': ['workshop', "Woodcutter's Shed"],
      '1,0': ['outdoor', 'Old Graveyard'],
      '2,0': ['library', "Witch's Library"],
      '0,1': ['kitchen', 'Campfire Kitchen'],
      '2,1': ['clinic', "Healer's Hut"],
      '0,2': ['lab', 'Swamp Lab'],
      '1,2': ['office', 'Ranger Station'],
      '2,2': ['art', "Painter's Cabin"],
    },
    links: ['11-10*', '11-01', '11-21', '11-12', '00-10', '20-21', '02-01', '22-12', '22-21', '10-20*', '00-01*'],
  },
  asylum: {
    name: 'Abandoned Asylum',
    emoji: '\u{1F9E0}',
    seed: 71,
    indoor: true,
    H: 3.7,
    bg: 197892,
    fog: 0.1,
    hemi: [6982258, 1186324, 0.62],
    floor: [5925468, 5135440],
    wall: 9149062,
    ceil: 2765356,
    trim: 3884605,
    bulb: 13625520,
    blood: 5900296,
    pc: [10135706, 7306352, 5134928],
    props: ['bed', 'locker', 'crate', 'table', 'pillar'],
    hub: 'Central Ward',
    exit: 'Main Gate',
    rooms: {
      '0,0': ['clinic', 'Patient Cells'],
      '1,0': ['lab', 'Treatment Room'],
      '2,0': ['library', 'Records Archive'],
      '0,1': ['kitchen', 'Mess Hall'],
      '2,1': ['office', "Director's Office"],
      '0,2': ['workshop', 'Boiler Basement'],
      '1,2': ['art', 'Therapy Room'],
      '2,2': ['outdoor', 'Padded Block'],
    },
    links: ['11-10', '11-01*', '11-21', '11-12', '00-10', '00-01', '20-10*', '20-21', '02-01', '22-12*', '22-21', '02-12'],
    sn: {
      kitchen: 'Rusty Stove',
      clinic: 'Padded Bed',
      library: 'Patient Files',
      lab: 'Treatment Table',
      workshop: 'Fuse Box',
      office: "Director's Desk",
      outdoor: 'Supply Crates',
      art: 'Drawing Wall',
    },
    story: 'The patients are gone... but something is still walking the halls. Find the fuses before the lights die.',
    hazard: 'blackout',
    hatch: ['0,0', '2,2'],
  },
  hotel: {
    name: 'Haunted Hotel',
    emoji: '\u{1F3E8}',
    seed: 83,
    indoor: true,
    H: 3.4,
    bg: 328709,
    fog: 0.08,
    hemi: [6969928, 1577488, 0.6],
    floor: [3099210, 2506302],
    wall: 10259050,
    ceil: 2825240,
    trim: 13214282,
    bulb: 16765834,
    blood: 3802373,
    pc: [6965808, 9075290, 3099210],
    props: ['couch', 'table', 'pillar', 'shelf', 'bed'],
    hub: 'Grand Lobby',
    exit: 'Hotel Entrance',
    rooms: {
      '0,0': ['clinic', 'Room 13'],
      '1,0': ['library', 'Reading Lounge'],
      '2,0': ['lab', 'Pool Pump Room'],
      '0,1': ['kitchen', 'Hotel Kitchen'],
      '2,1': ['office', 'Front Office'],
      '0,2': ['workshop', 'Maintenance'],
      '1,2': ['art', 'Ballroom'],
      '2,2': ['outdoor', 'Luggage Store'],
    },
    links: ['11-10', '11-01', '11-21*', '11-12', '00-10*', '10-20', '00-01', '20-21', '02-01*', '02-12', '22-12', '22-21'],
    sn: {
      kitchen: 'Hotel Stove',
      clinic: 'Guest Bed',
      library: 'Guest Book',
      lab: 'Pool Chemicals',
      workshop: 'Maintenance Bench',
      office: 'Front Desk',
      outdoor: 'Luggage Pile',
      art: 'Painting Wall',
    },
    story: 'Check-out time was 100 years ago. The doors here slam shut on their own... Keep moving.',
    hazard: 'slam',
    hatch: ['2,0', '0,2'],
  },
  bunker: {
    name: 'Underground Bunker',
    emoji: '\u{1F6A8}',
    seed: 97,
    indoor: true,
    H: 3,
    bg: 262915,
    fog: 0.09,
    hemi: [8010296, 1312776, 0.5],
    floor: [5593694, 4869971],
    wall: 6975606,
    ceil: 2895667,
    trim: 9054762,
    bulb: 16743002,
    blood: 3801088,
    pc: [4870232, 6975606, 5913136],
    props: ['crate', 'locker', 'shelf', 'table', 'pillar'],
    hub: 'Command Hall',
    exit: 'Blast Door',
    rooms: {
      '0,0': ['lab', 'Reactor Lab'],
      '1,0': ['clinic', 'Medical Bay'],
      '2,0': ['library', 'Archive Vault'],
      '0,1': ['kitchen', 'Ration Hall'],
      '2,1': ['office', 'Radio Room'],
      '0,2': ['workshop', 'Generator Room'],
      '1,2': ['outdoor', 'Supply Depot'],
      '2,2': ['art', 'Barracks'],
    },
    links: ['11-10', '11-01*', '11-21', '11-12*', '00-10', '10-20*', '00-01', '20-21', '02-01', '22-21*', '02-12', '22-12'],
    sn: {
      kitchen: 'Ration Stove',
      clinic: 'Medical Bunk',
      library: 'Archive Terminal',
      lab: 'Reactor Console',
      workshop: 'Generator',
      office: 'Radio Desk',
      outdoor: 'Supply Lockers',
      art: 'Wall Map',
    },
    story: 'Deep underground, the air is bad and the siren will not stop. Avoid the green gas clouds!',
    hazard: 'gas',
    hatch: ['0,0', '2,1'],
    gas: ['1,0', '0,1', '1,2'],
  },
  carnival: {
    name: 'Creepy Carnival',
    emoji: '\u{1F3AA}',
    seed: 109,
    indoor: true,
    H: 6.2,
    bg: 459530,
    fog: 0.07,
    hemi: [8014474, 1706528, 0.65],
    floor: [6957658, 4857928],
    wall: 10107450,
    ceil: 2756656,
    trim: 14725168,
    bulb: 16765183,
    blood: 5245450,
    pc: [14725168, 11553354, 4864650],
    props: ['crate', 'table', 'pillar', 'log', 'couch'],
    hub: 'Midway Square',
    exit: 'Main Gate',
    rooms: {
      '0,0': ['library', 'Ticket Office'],
      '1,0': ['lab', 'Mirror Maze'],
      '2,0': ['kitchen', 'Candy Stall'],
      '0,1': ['clinic', 'Fortune Teller Tent'],
      '2,1': ['office', "Ringmaster's Wagon"],
      '0,2': ['workshop', 'Ride Repair Shed'],
      '1,2': ['art', 'Clown Tent'],
      '2,2': ['outdoor', 'Prize Crates'],
    },
    links: ['11-10', '11-01', '11-21', '11-12', '00-10*', '10-20', '00-01*', '20-21', '02-01', '22-21*', '02-12*', '22-12'],
    sn: {
      kitchen: 'Popcorn Machine',
      clinic: "Fortune Teller's Table",
      library: 'Ticket Booth',
      lab: 'Mirror Panel',
      workshop: 'Ride Control Box',
      office: "Ringmaster's Desk",
      outdoor: 'Prize Crates',
      art: 'Face-Paint Stand',
    },
    story: 'The show never ended... and the clown is still laughing. The funhouse mirrors play tricks on your map!',
    hazard: 'mirror',
    hatch: ['2,0', '0,2'],
  },
  graveyard: {
    name: 'Stormy Graveyard & Chapel',
    emoji: '\u26C8\uFE0F',
    seed: 127,
    indoor: false,
    H: 4.2,
    bg: 197900,
    fog: 0.07,
    hemi: [5925530, 923168, 0.72],
    floor: [2897966, 2437417],
    wall: 3164220,
    ceil: 0,
    trim: 3816004,
    bulb: 11061503,
    blood: 4851720,
    pc: [5922662, 3817286, 4868666],
    props: ['grave', 'grave', 'tree', 'coffin', 'crate', 'log'],
    hub: 'Chapel Courtyard',
    exit: 'Cemetery Gate',
    rooms: {
      '0,0': ['workshop', "Gravedigger's Hut"],
      '1,0': ['library', 'Chapel Library'],
      '2,0': ['art', 'Stained-Glass Hall'],
      '0,1': ['clinic', 'Crypt'],
      '2,1': ['lab', 'Bell Tower'],
      '0,2': ['kitchen', "Caretaker's Kitchen"],
      '1,2': ['office', "Vicar's Study"],
      '2,2': ['outdoor', 'Old Graves'],
    },
    links: ['11-10', '11-01', '11-21*', '11-12', '00-10*', '10-20', '00-01', '20-21', '02-01*', '02-12', '22-12', '22-21*'],
    sn: {
      kitchen: 'Cold Hearth',
      clinic: 'Stone Coffin',
      library: 'Burial Records',
      lab: 'Bell Ropes',
      workshop: "Digger's Bench",
      office: "Vicar's Desk",
      outdoor: 'Flower Crates',
      art: 'Stained-Glass Panel',
    },
    story: 'A storm is rolling over the old chapel... Lightning flashes, thunder cracks, and something is moving between the graves. Stay together... or not.',
    hazard: 'storm',
    hatch: ['0,0', '2,1'],
  },
  ship: {
    name: 'Ghost Ship',
    emoji: '🚢',
    seed: 139,
    indoor: true,
    H: 3.6,
    bg: 0x040a10,
    fog: 0.08,
    hemi: [0x5f8fa0, 0x141c1e, 0.62],
    floor: [0x5a4530, 0x4c3a28],
    wall: 0x6a5238,
    ceil: 0x33281c,
    trim: 0x8a7440,
    bulb: 0xffc878,
    blood: 0x3f0d08,
    pc: [0x7a5a34, 0x5c4a34, 0x4a5a5c],
    props: ['barrel', 'barrel', 'crate', 'trunk', 'table', 'pillar'],
    hub: 'Main Deck Hall',
    exit: 'Lifeboat Dock',
    rooms: {
      '0,0': ['office', "Captain's Cabin"],
      '1,0': ['library', 'Bridge'],
      '2,0': ['art', 'Figurehead Room'],
      '0,1': ['kitchen', 'Ship Galley'],
      '2,1': ['clinic', 'Crew Bunks'],
      '0,2': ['workshop', 'Engine Room'],
      '1,2': ['outdoor', 'Cargo Hold'],
      '2,2': ['lab', 'Rum Cellar'],
    },
    links: ['11-10', '11-01*', '11-21', '11-12', '00-10*', '10-20', '00-01', '20-21*', '02-01', '02-12*', '22-12', '22-21'],
    big: { '1,0': 'helm', '0,2': 'engine' },
    sn: { kitchen: 'Galley Stove', clinic: 'Crew Bunk', library: 'Old Sea Maps', lab: 'Rum Bottles', workshop: 'Steam Valves', office: "Captain's Log", outdoor: 'Cargo Crates', art: 'Mermaid Painting' },
    story: 'This ship vanished 100 years ago. Tonight it came back, with nobody on board... Hold on tight when the big waves hit!',
    hazard: 'wave',
    hatch: ['0,0', '2,2'],
  },
  mall: {
    name: 'Abandoned Mall',
    emoji: '🛍️',
    seed: 151,
    indoor: true,
    H: 4.6,
    bg: 0x0a0810,
    fog: 0.07,
    hemi: [0x8a86a8, 0x1c1822, 0.62],
    floor: [0x8a8690, 0x74707c],
    wall: 0x9a90a0,
    ceil: 0x2c2832,
    trim: 0xb04a78,
    bulb: 0xffd8f0,
    blood: 0x5a0d14,
    pc: [0x9a5a7a, 0x5a7a9a, 0x8a8a94],
    props: ['rack', 'rack', 'seat', 'table', 'crate', 'pillar'],
    hub: 'Fountain Court',
    exit: 'Parking Garage',
    rooms: {
      '0,0': ['outdoor', 'Toy Shop'],
      '1,0': ['art', 'Cinema'],
      '2,0': ['lab', 'Phone Shop'],
      '0,1': ['kitchen', 'Food Court'],
      '2,1': ['clinic', 'Pharmacy'],
      '0,2': ['library', 'Book Shop'],
      '1,2': ['workshop', 'Store Room'],
      '2,2': ['office', 'Security Office'],
    },
    links: ['11-10', '11-01', '11-21*', '11-12', '00-10*', '10-20', '00-01', '20-21', '02-01*', '02-12', '22-12*', '22-21'],
    big: { '1,0': 'screen', '0,1': 'fountain' },
    sn: { kitchen: 'Burger Grill', clinic: 'Medicine Counter', library: 'Fallen Books', lab: 'Broken Phones', workshop: 'Delivery Bench', office: 'Camera Desk', outdoor: 'Toy Boxes', art: 'Movie Poster' },
    story: 'The mall closed years ago, but the mannequins never left. They only move when nobody is looking...',
    hazard: 'mannequin',
    hatch: ['2,0', '0,2'],
  },
  museum: {
    name: 'Cursed Museum',
    emoji: '🏛️',
    seed: 163,
    indoor: true,
    H: 5.2,
    bg: 0x080706,
    fog: 0.065,
    hemi: [0x9a8f78, 0x1c1812, 0.62],
    floor: [0x7a6a54, 0x655745],
    wall: 0x7c6a58,
    ceil: 0x2a241c,
    trim: 0xc0a050,
    bulb: 0xffe2a8,
    blood: 0x55100a,
    pc: [0x8a7a60, 0xa89878, 0x6a5a48],
    props: ['case', 'case', 'statue', 'pillar', 'crate'],
    hub: 'Grand Rotunda',
    exit: 'Museum Steps',
    rooms: {
      '0,0': ['clinic', 'Mummy Room'],
      '1,0': ['outdoor', 'Dinosaur Hall'],
      '2,0': ['art', 'Painting Gallery'],
      '0,1': ['library', 'Ancient Scrolls'],
      '2,1': ['office', 'Diamond Vault'],
      '0,2': ['kitchen', 'Museum Cafe'],
      '1,2': ['lab', 'Space Exhibit'],
      '2,2': ['workshop', 'Repair Workshop'],
    },
    links: ['11-10', '11-01*', '11-21', '11-12', '00-10', '10-20*', '00-01', '20-21', '02-01', '02-12*', '22-12', '22-21*'],
    big: { '0,0': 'mummy', '1,0': 'dino' },
    lasers: ['0,0', '2,1', '2,0', '1,2'],
    sn: { kitchen: 'Coffee Machine', clinic: 'Mummy Table', library: 'Ancient Scroll', lab: 'Moon Rock', workshop: 'Repair Bench', office: 'Vault Computer', outdoor: 'Dinosaur Bones', art: 'Cursed Painting' },
    story: 'Someone stole the cursed diamond, and the statues are angry. Wait until the red lasers switch off, or the killer will know where you are!',
    hazard: 'laser',
    hatch: ['2,0', '0,2'],
  },
  train: {
    name: 'Night Train',
    emoji: '🚂',
    seed: 179,
    indoor: true,
    H: 3.2,
    bg: 0x06060c,
    fog: 0.085,
    hemi: [0x8a7f9a, 0x181420, 0.6],
    floor: [0x5a2f34, 0x4b272c],
    wall: 0x4c5a48,
    ceil: 0x2a2420,
    trim: 0xb08a48,
    bulb: 0xffd090,
    blood: 0x35080a,
    pc: [0x7a3038, 0x3f5a48, 0x6a4a30],
    props: ['seat', 'seat', 'seat', 'trunk', 'table'],
    hub: 'Station Platform',
    exit: 'Last Stop',
    rooms: {
      '0,0': ['workshop', 'Locomotive'],
      '1,0': ['kitchen', 'Dining Car'],
      '2,0': ['clinic', 'Sleeper Car'],
      '0,1': ['outdoor', 'Luggage Car'],
      '2,1': ['library', 'Reading Car'],
      '0,2': ['office', 'Ticket Hall'],
      '1,2': ['art', 'Royal Car'],
      '2,2': ['lab', 'Signal Room'],
    },
    links: ['11-10*', '11-01', '11-21', '11-12', '00-10', '10-20*', '00-01', '20-21', '02-01*', '02-12', '22-12', '22-21*'],
    big: { '0,0': 'engine' },
    sn: { kitchen: 'Dining Stove', clinic: 'Sleeper Bed', library: 'Old Newspapers', lab: 'Signal Levers', workshop: 'Coal Engine', office: 'Ticket Machine', outdoor: 'Lost Luggage', art: 'Royal Portrait' },
    story: 'The midnight train has no driver and no last stop. When it enters a tunnel, every light goes out...',
    hazard: 'tunnel',
    hatch: ['2,0', '0,2'],
  },
};
const MAP_LIST = Object.keys(MAPS).map((id) => ({
  id: id,
  name: MAPS[id].name,
  emoji: MAPS[id].emoji,
}));
function rng(seed) {
  let a = seed >>> 0;
  return () => {
    a = (a + 1831565813) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    return ((t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t), ((t ^ (t >>> 14)) >>> 0) / 4294967296);
  };
}
function shade(hex, f) {
  let r = Math.min(255, Math.round(((hex >> 16) & 255) * f));
  let g = Math.min(255, Math.round(((hex >> 8) & 255) * f));
  let b = Math.min(255, Math.round((hex & 255) * f));
  return (r << 16) | (g << 8) | b;
}
const KIND = {
  table: {
    w: 1.8,
    h: 0.8,
    d: 1,
  },
  couch: {
    w: 2.2,
    h: 0.8,
    d: 0.9,
  },
  crate: {
    w: 1,
    h: 1,
    d: 1,
  },
  bed: {
    w: 2,
    h: 0.55,
    d: 0.95,
  },
  coffin: {
    w: 0.9,
    h: 0.7,
    d: 2,
  },
  log: {
    w: 2.4,
    h: 0.5,
    d: 0.55,
  },
  grave: {
    w: 0.8,
    h: 1.1,
    d: 0.25,
  },
  pillar: {
    w: 0.7,
    h: -1,
    d: 0.7,
  },
  tree: {
    w: 0.5,
    h: 3.2,
    d: 0.5,
  },
  barrel: { w: 0.8, h: 1.1, d: 0.8 },
  rack: { w: 1.8, h: 1.5, d: 0.6 },
  case: { w: 1, h: 1.7, d: 1 },
  statue: { w: 0.8, h: 2, d: 0.8 },
  seat: { w: 1.9, h: 1.1, d: 0.8 },
  trunk: { w: 1.2, h: 0.7, d: 0.7 },
  shelf: {
    w: 0.6,
    h: 2.1,
    d: 2.2,
    wall: true,
  },
  locker: {
    w: 0.6,
    h: 2,
    d: 1.6,
    wall: true,
  },
};
function buildMap(id, opts) {
  let D = MAPS[id];
  let lockAll = !!(opts && opts.lockAll);
  let R = rng(D.seed);
  let H = D.H;
  let parts = [];
  let glow = [];
  let cols = [];
  let doors = [];
  let rooms = [];
  let stations = [];
  let panels2 = [];
  let lamps = [];
  let add = (arr, s, x, y0, z, w, h, d, c, f) =>
    arr.push({
      s: s,
      x: x,
      y: y0 + h / 2,
      z: z,
      w: w,
      h: h,
      d: d,
      c: c,
      f: f || 0,
    });
  let B = (x, y0, z, w, h, d, c) => add(parts, 'b', x, y0, z, w, h, d, c);
  let GL = (x, y0, z, w, h, d, c, f) => add(glow, 'b', x, y0, z, w, h, d, c, f);
  let C = (x0, z0, x1, z1) =>
    cols.push({
      x0: x0,
      z0: z0,
      x1: x1,
      z1: z1,
    });
  let cells = [];
  for (let r = 0; r < 3; r++) for (let c = 0; c < 3; c++) cells.push([c, r]);
  cells.push([1, 3]);
  let has = (c, r) => (c >= 0 && c < 3 && r >= 0 && r < 3) || (c === 1 && r === 3);
  let key = (a, b) => (a < b ? a + '-' + b : b + '-' + a);
  let linkMap = new Map();
  for (let l of D.links)
    linkMap.set(key(l.slice(0, 2), l.slice(3, 5)), {
      locked: l.endsWith('*') || lockAll,
    });
  linkMap.set(key('12', '13'), {
    gate: true,
  });
  for (let [c, r] of cells) {
    let x0 = c * 16;
    let z0 = r * 16;
    let tag = 'hub';
    let name = D.hub;
    let kind = 'hub';
    if (c === 1 && r === 3) ((tag = 'exit'), (name = D.exit), (kind = 'exit'));
    else if (!(c === 1 && r === 1)) {
      let rr = D.rooms[c + ',' + r];
      tag = rr[0];
      name = rr[1];
      kind = 'room';
    }
    rooms.push({
      cell: '' + c + r,
      c: c,
      r: r,
      tag: tag,
      name: name,
      kind: kind,
      x0: x0,
      z0: z0,
      x1: x0 + 16,
      z1: z0 + 16,
      cx: x0 + 16 / 2,
      cz: z0 + 16 / 2,
    });
  }
  let A = (D.hatch || []).map((R, P) => {
    let U = rooms.find((F) => F.c + ',' + F.r === R);
    return {
      id: P,
      room: rooms.indexOf(U),
      x: U.x1 - 2.4,
      z: U.z0 + 2.4,
      ox: U.x1 - 4.6,
      oz: U.z0 + 4.6,
    };
  });
  let _ = (D.gas || []).map((R) => {
    let P = rooms.find((U) => U.c + ',' + U.r === R);
    return {
      x: P.cx,
      z: P.cz,
      r: 2.8,
    };
  });
  // Museum lasers: one beam across each listed room, guarding the second task spot
  let lasers = (D.lasers || []).map((k) => {
    let q = rooms.find((a) => a.c + ',' + a.r === k);
    return { x0: q.x0 + 0.2, x1: q.x1 - 0.2, z: q.z1 - 6 };
  });
  for (let rm of rooms) {
    let fc = D.floor[(rm.c + rm.r) % 2];
    if ((rm.kind === 'hub' && (fc = shade(fc, 1.25)), rm.kind === 'exit' && (fc = 2050602), B(rm.cx, -0.3, rm.cz, 16, 0.3, 16, fc), D.indoor))
      (B(rm.cx, H, rm.cz, 16, 0.3, 16, D.ceil),
        GL(rm.cx, H - 0.1, rm.cz, 0.9, 0.1, 0.9, rm.kind === 'exit' ? 6750105 : D.bulb, 1),
        lamps.push({
          x: rm.cx,
          y: H - 0.15,
          z: rm.cz,
          c: rm.kind === 'exit' ? 3407752 : D.bulb,
          r: 5.8,
        }));
    else {
      let px = rm.cx + (R() < 0.5 ? -1 : 1) * 2.5;
      let pz = rm.cz + (R() < 0.5 ? -1 : 1) * 2.5;
      B(px, 0, pz, 0.14, 2.4, 0.14, D.trim);
      GL(px, 2.4, pz, 0.32, 0.32, 0.32, rm.kind === 'exit' ? 6750105 : D.bulb, 1);
      lamps.push({
        x: px,
        y: 2.55,
        z: pz,
        c: rm.kind === 'exit' ? 3407752 : D.bulb,
        r: 4.6,
      });
      C(px - 0.1, pz - 0.1, px + 0.1, pz + 0.1);
    }
  }
  function wallLine(o, fixed, a, b, gapC) {
    let segs =
      gapC == null
        ? [[a, b]]
        : [
            [a, gapC - 1.7],
            [gapC + 1.7, b],
          ];
    for (let [s0, s1] of segs) {
      let len = s1 - s0;
      if (len < 0.02) continue;
      let m = (s0 + s1) / 2;
      let col = shade(D.wall, 0.86 + 0.28 * R());
      if (
        (o === 'v'
          ? (B(fixed, 0, m, 0.4, H, len + 0.4, col),
            B(fixed, 0, m, 0.4 + 0.08, 0.3, len + 0.4, D.trim),
            C(fixed - 0.4 / 2, s0 - 0.4 / 2, fixed + 0.4 / 2, s1 + 0.4 / 2))
          : (B(m, 0, fixed, len + 0.4, H, 0.4, col),
            B(m, 0, fixed, len + 0.4, 0.3, 0.4 + 0.08, D.trim),
            C(s0 - 0.4 / 2, fixed - 0.4 / 2, s1 + 0.4 / 2, fixed + 0.4 / 2)),
        !D.indoor)
      )
        for (let t = s0 + 0.8; t < s1; t += 2.3) {
          let k = parts.length;
          add(parts, 'k', o === 'v' ? fixed : t, H - 0.4, o === 'v' ? t : fixed, 2.8, 3.4, 2.8, shade(D.wall, 0.8 + 0.5 * R()));
        }
    }
    if (gapC != null) {
      D.indoor && (o === 'v' ? B(fixed, 3, gapC, 0.4, H - 3, 3.4, shade(D.wall, 0.9)) : B(gapC, 3, fixed, 3.4, H - 3, 0.4, shade(D.wall, 0.9)));
      for (let sgn of [-1, 1]) {
        let p = gapC + sgn * 1.7;
        o === 'v' ? B(fixed, 0, p, 0.4 + 0.14, 3, 0.16, D.trim) : B(p, 0, fixed, 0.16, 3, 0.4 + 0.14, D.trim);
      }
    }
  }
  function addDoor(L, o, cx, cz) {
    let d = {
      id: doors.length,
      kind: L.gate ? 'gate' : 'lock',
      o: o,
      cx: cx,
      cz: cz,
    };
    d.col =
      o === 'v'
        ? {
            x0: cx - 0.2,
            z0: cz - 3.4 / 2,
            x1: cx + 0.2,
            z1: cz + 3.4 / 2,
          }
        : {
            x0: cx - 3.4 / 2,
            z0: cz - 0.2,
            x1: cx + 3.4 / 2,
            z1: cz + 0.2,
          };
    doors.push(d);
    d.kind === 'lock' &&
      (o === 'v'
        ? (panels2.push({
            door: d.id,
            x: cx - 0.34,
            z: cz + 3.4 / 2 + 0.4,
            o: o,
          }),
          panels2.push({
            door: d.id,
            x: cx + 0.34,
            z: cz - 3.4 / 2 - 0.4,
            o: o,
          }))
        : (panels2.push({
            door: d.id,
            x: cx + 3.4 / 2 + 0.4,
            z: cz - 0.34,
            o: o,
          }),
          panels2.push({
            door: d.id,
            x: cx - 3.4 / 2 - 0.4,
            z: cz + 0.34,
            o: o,
          })));
  }
  for (let [c, r] of cells) {
    let x0 = c * 16;
    let z0 = r * 16;
    if (has(c + 1, r)) {
      let L = linkMap.get(key('' + c + r, '' + (c + 1) + r));
      wallLine('v', x0 + 16, z0, z0 + 16, L ? z0 + 16 / 2 : null);
      L && (L.locked || L.gate) && addDoor(L, 'v', x0 + 16, z0 + 16 / 2);
    } else wallLine('v', x0 + 16, z0, z0 + 16, null);
    if (has(c, r + 1)) {
      let L = linkMap.get(key('' + c + r, '' + c + (r + 1)));
      wallLine('h', z0 + 16, x0, x0 + 16, L ? x0 + 16 / 2 : null);
      L && (L.locked || L.gate) && addDoor(L, 'h', x0 + 16 / 2, z0 + 16);
    } else wallLine('h', z0 + 16, x0, x0 + 16, null);
    has(c - 1, r) || wallLine('v', x0, z0, z0 + 16, null);
    has(c, r - 1) || wallLine('h', z0, x0, x0 + 16, null);
  }
  function stationObj(tag, x, z) {
    let col = [12595248, 3170496, 3186768, 13672480];
    switch (tag) {
      case 'kitchen':
        B(x, 0, z, 1.5, 0.9, 0.9, 4870230);
        GL(x - 0.3, 0.9, z, 0.45, 0.05, 0.45, 16742938, 1);
        B(x + 0.35, 0.9, z, 0.4, 0.35, 0.4, 10066329);
        C(x - 0.8, z - 0.5, x + 0.8, z + 0.5);
        break;
      case 'clinic':
        B(x, 0.3, z, 2, 0.25, 0.95, 14474460);
        B(x - 0.7, 0.55, z, 0.4, 0.15, 0.6, 16777215);
        B(x + 1.3, 0, z + 0.4, 0.05, 1.7, 0.05, 11184810);
        GL(x + 1.3, 1.3, z + 0.4, 0.14, 0.3, 0.1, 6737151, 0);
        C(x - 1, z - 0.5, x + 1, z + 0.5);
        break;
      case 'library':
        B(x, 0, z, 1.8, 2.1, 0.55, 5913122);
        for (let i = 0; i < 4; i++) B(x - 0.6 + i * 0.4, 0.9, z + 0.3, 0.15, 0.4, 0.1, col[i]);
        C(x - 0.95, z - 0.3, x + 0.95, z + 0.3);
        break;
      case 'lab':
        B(x, 0, z, 1.9, 0.9, 0.8, 13620182);
        GL(x - 0.45, 0.9, z, 0.2, 0.35, 0.2, 4259728, 1);
        B(x + 0.5, 0.9, z, 0.25, 0.4, 0.2, 2236962);
        C(x - 1, z - 0.45, x + 1, z + 0.45);
        break;
      case 'workshop':
        B(x, 0, z, 1.9, 0.95, 0.85, 7031338);
        B(x + 0.6, 0.95, z, 0.2, 0.3, 0.3, 3355443);
        B(x - 0.4, 0.95, z, 0.5, 0.15, 0.3, 8947848);
        C(x - 1, z - 0.45, x + 1, z + 0.45);
        break;
      case 'office':
        B(x, 0, z, 1.9, 0.8, 0.95, 4861984);
        GL(x - 0.6, 0.8, z, 0.15, 0.35, 0.15, 16769162, 1);
        B(x + 0.4, 0.8, z, 0.5, 0.05, 0.4, 15658734);
        C(x - 1, z - 0.5, x + 1, z + 0.5);
        break;
      case 'outdoor':
        B(x, 0, z, 1.1, 1.1, 1.1, 9071162);
        B(x + 0.9, 0, z + 0.2, 0.9, 0.9, 0.9, 8018474);
        B(x + 0.2, 1.1, z, 0.8, 0.7, 0.8, 10123850);
        C(x - 0.6, z - 0.6, x + 1.4, z + 0.7);
        break;
      case 'art':
        B(x - 0.5, 0, z, 0.07, 1.7, 0.07, 6965802);
        B(x + 0.5, 0, z, 0.07, 1.7, 0.07, 6965802);
        B(x, 0.6, z, 1.1, 1.1, 0.07, 16117984);
        B(x - 0.2, 1, z + 0.05, 0.3, 0.3, 0.02, col[0]);
        B(x + 0.2, 0.8, z + 0.05, 0.3, 0.3, 0.02, col[1]);
        C(x - 0.6, z - 0.2, x + 0.6, z + 0.2);
        break;
    }
  }
  rooms.forEach((rm, ri) => {
    if (rm.kind !== 'room') return;
    [
      [rm.x0 + 3.4, rm.z0 + 3.4],
      [rm.x1 - 3.4, rm.z1 - 3.4],
    ].forEach(([sx, sz], k) => {
      stations.push({
        id: stations.length,
        room: ri,
        tag: rm.tag,
        x: sx,
        z: sz,
        name: (D.sn && D.sn[rm.tag]) || STATION_NAMES[rm.tag],
      });
      stationObj(rm.tag, sx, sz);
    });
  });
  // ---------- props with their own shape (used by the newer maps) ----------
  function drawProp(k, x, z, c) {
    let dark = shade(c, 0.6);
    if (k === 'barrel') {
      add(parts, 'c', x, 0, z, 0.8, 1.1, 0.8, c);
      add(parts, 'c', x, 0.25, z, 0.85, 0.08, 0.85, 0x33302c);
      add(parts, 'c', x, 0.75, z, 0.85, 0.08, 0.85, 0x33302c);
    } else if (k === 'rack') {
      // clothes rail
      for (let s of [-0.85, 0.85]) B(x + s, 0, z, 0.06, 1.5, 0.06, 0x9aa0a8);
      B(x, 1.45, z, 1.8, 0.05, 0.05, 0x9aa0a8);
      for (let i = 0; i < 5; i++) B(x - 0.64 + i * 0.32, 0.55, z, 0.2, 0.88, 0.42, [0xb8433a, 0x3f6fb0, 0xd8b13c, 0x4f9a5a, 0x8a4fa0][i]);
    } else if (k === 'case') {
      // glass museum case with a glowing treasure
      B(x, 0, z, 1, 0.9, 1, c);
      B(x, 0.9, z, 0.85, 0.05, 0.85, dark);
      GL(x, 1.05, z, 0.28, 0.35, 0.28, 0xe8c050, 0);
      for (let a of [-0.42, 0.42]) for (let b of [-0.42, 0.42]) B(x + a, 0.9, z + b, 0.04, 0.8, 0.04, 0xb8c0c8);
      B(x, 1.68, z, 0.9, 0.04, 0.9, 0xb8c0c8);
    } else if (k === 'statue') {
      B(x, 0, z, 0.8, 0.4, 0.8, dark);
      add(parts, 'c', x, 0.4, z, 0.5, 1.1, 0.5, c);
      B(x, 1.2, z, 0.75, 0.2, 0.3, c);
      add(parts, 'c', x, 1.55, z, 0.32, 0.4, 0.32, c);
    } else if (k === 'seat') {
      B(x, 0, z, 1.9, 0.45, 0.8, dark);
      B(x, 0.45, z + 0.05, 1.8, 0.12, 0.66, c);
      B(x, 0.45, z - 0.33, 1.9, 0.75, 0.14, c);
    } else if (k === 'trunk') {
      B(x, 0, z, 1.2, 0.7, 0.7, c);
      for (let s of [-0.4, 0.4]) B(x + s, 0, z, 0.08, 0.72, 0.72, dark);
      B(x, 0.35, z + 0.36, 0.14, 0.16, 0.03, 0xd8b13c);
    } else return false;
    return true;
  }
  // ---------- one big eye-catching thing in the middle of a room (D.big = { 'c,r': name }) ----------
  function landmark(rm) {
    let k = D.big && D.big[rm.c + ',' + rm.r];
    if (!k) return [];
    let x = rm.cx, z = rm.cz, w = 1.6, d = 1.6;
    let cy = (dx, y, dz, dia, h, c) => add(parts, 'c', x + dx, y, z + dz, dia, h, dia, c);
    if (k === 'helm') {
      B(x, 0, z, 0.5, 1.2, 0.5, 0x5a3a20);
      for (let i = 0; i < 8; i++) B(x + Math.cos((i * Math.PI) / 4) * 0.55, 1.25 + Math.sin((i * Math.PI) / 4) * 0.55, z + 0.3, 0.18, 0.18, 0.1, 0x8a5a30);
      B(x, 1.33, z + 0.3, 1.2, 0.07, 0.07, 0x8a5a30);
      B(x, 0.8, z + 0.3, 0.07, 1.15, 0.07, 0x8a5a30);
    } else if (k === 'engine') {
      w = 3; d = 1.8;
      B(x, 0, z, 3, 1.1, 1.6, 0x4a4f58);
      cy(-0.9, 1.1, 0, 0.7, 1.5, 0x6a3a2a);
      cy(0.3, 1.1, 0, 0.9, 0.9, 0x5a6068);
      GL(x + 1, 0.4, z + 0.81, 0.6, 0.45, 0.05, 0xff7a20, 1);
    } else if (k === 'fountain') {
      w = d = 3.4;
      cy(0, 0, 0, 3.4, 0.45, 0x8a9098);
      add(glow, 'c', x, 0.42, z, 3, 0.06, 3, 0x1c5a78);
      cy(0, 0.4, 0, 0.5, 1.1, 0x9aa0a8);
      cy(0, 1.5, 0, 1.4, 0.15, 0x9aa0a8);
    } else if (k === 'screen') {
      w = 5; d = 0.5;
      B(x, 0, z, 5, 0.4, 0.5, 0x2a2024);
      B(x, 0.4, z, 5, 2.5, 0.14, 0x1a1a1e);
      for (let s of [-0.08, 0.08]) GL(x, 0.55, z + s, 4.6, 2.2, 0.02, 0x59646e, 1);
    } else if (k === 'dino') {
      // T-rex skeleton
      w = 4.6; d = 1.8;
      let bone = 0xd8ccb0;
      B(x, 0, z, 4.6, 0.2, 1.8, 0x3a2a20);
      for (let s of [-0.35, 0.35]) { B(x + 0.2, 0.2, z + s, 0.2, 1.5, 0.2, bone); B(x + 0.4, 0.2, z + s, 0.6, 0.12, 0.25, bone); }
      for (let i = 0; i < 9; i++) B(x - 2.1 + i * 0.42, 0.95 + i * 0.11, z, 0.32, 0.16 + (i > 2 ? 0.06 : 0), 0.18, bone);
      for (let i = 0; i < 5; i++) for (let s of [-0.32, 0.32]) B(x - 0.1 + i * 0.28, 1.0 + i * 0.07, z + s, 0.08, 0.6, 0.08, bone);
      B(x + 1.7, 1.95, z, 0.4, 0.5, 0.25, bone);
      B(x + 2.05, 2.35, z, 1.0, 0.35, 0.5, bone);
      B(x + 2.1, 2.1, z, 0.85, 0.12, 0.42, bone);
      for (let s of [-0.26, 0.26]) GL(x + 1.95, 2.48, z + s, 0.12, 0.1, 0.02, 0xff3020, 0);
    } else if (k === 'mummy') {
      w = 1.6; d = 2.8;
      B(x, 0, z, 1.6, 0.6, 2.8, 0xa88438);
      B(x, 0.6, z, 1.1, 0.35, 2.2, 0xd8b84a);
      B(x, 0.9, z - 0.8, 0.6, 0.18, 0.5, 0x2a5aa0);
      for (let i = 0; i < 4; i++) B(x, 0.93, z - 0.3 + i * 0.4, 1.0, 0.05, 0.12, 0x2a5aa0);
    }
    C(x - w / 2, z - d / 2, x + w / 2, z + d / 2);
    return [{ x0: x - w / 2, x1: x + w / 2, z0: z - d / 2, z1: z + d / 2 }];
  }
  let roomZones = (rm) => {
    let z = [];
    for (let [x, zz] of [
      [rm.x0, rm.cz],
      [rm.x1, rm.cz],
      [rm.cx, rm.z0],
      [rm.cx, rm.z1],
    ])
      z.push({
        x0: x - 3.2,
        x1: x + 3.2,
        z0: zz - 3.2,
        z1: zz + 3.2,
      });
    for (let st of stations)
      st.room === rooms.indexOf(rm) &&
        z.push({
          x0: st.x - 2.4,
          x1: st.x + 2.4,
          z0: st.z - 2.4,
          z1: st.z + 2.4,
        });
    for (let U of A)
      U.room === rooms.indexOf(rm) &&
        z.push({
          x0: U.x - 2.6,
          x1: U.x + 2.6,
          z0: U.z - 2.6,
          z1: U.z + 2.6,
        });
    return z;
  };
  let overlap = (a, b, m = 0) => a.x0 < b.x1 + m && a.x1 > b.x0 - m && a.z0 < b.z1 + m && a.z1 > b.z0 - m;
  for (let rm of rooms) {
    if (rm.kind === 'exit') {
      GL(rm.cx, 2.2, rm.z1 - 0.5, 4, 0.7, 0.1, 3211104, 0);
      for (let sx of [-5, 5])
        (B(rm.cx + sx, 0, rm.cz, 0.6, H, 0.6, D.trim),
          GL(rm.cx + sx, 0.2, rm.cz, 0.15, H - 0.4, 0.15, 3211104, 0),
          C(rm.cx + sx - 0.3, rm.cz - 0.3, rm.cx + sx + 0.3, rm.cz + 0.3));
      continue;
    }
    if (rm.kind === 'hub') {
      lamps.push({
        x: rm.cx,
        y: 1,
        z: rm.cz,
        c: 16724016,
        r: 3.4,
      });
      B(rm.cx, 0, rm.cz, 1.3, 0.9, 1.3, 2763310);
      GL(rm.cx, 0.9, rm.cz, 0.5, 0.12, 0.5, 16719904, 0);
      C(rm.cx - 0.65, rm.cz - 0.65, rm.cx + 0.65, rm.cz + 0.65);
      for (let [sx, sz] of [
        [-6, -6],
        [6, -6],
        [-6, 6],
        [6, 6],
      ])
        (B(rm.cx + sx, 0, rm.cz + sz, 0.8, H, 0.8, D.trim), C(rm.cx + sx - 0.4, rm.cz + sz - 0.4, rm.cx + sx + 0.4, rm.cz + sz + 0.4));
      B(rm.cx, 0, rm.cz, 7, 0.03, 7, shade(D.floor[0], 0.7));
      continue;
    }
    for (let G of A)
      if (G.room === rooms.indexOf(rm)) {
        B(G.x, 0, G.z, 2.2, 0.05, 2.2, 659220);
        for (let te of [-1, 1]) (GL(G.x + te * 1.05, 0.05, G.z, 0.1, 0.05, 2.2, 3199231, 1), GL(G.x, 0.05, G.z + te * 1.05, 2.2, 0.05, 0.1, 3199231, 1));
        GL(G.x, 0.05, G.z, 0.3, 1.7, 0.3, 3199231, 0);
      }
    let zones = roomZones(rm);
    let placed = landmark(rm);
    let n = 5 + Math.floor(R() * 3);
    for (let i = 0; i < n; i++) {
      let kn = D.props[Math.floor(R() * D.props.length)];
      let K = KIND[kn];
      for (let tries = 0; tries < 25; tries++) {
        let sx = K.w;
        let sz = K.d;
        let px;
        let pz;
        if (K.wall) {
          let side = Math.floor(R() * 4);
          side < 2
            ? ((sx = K.d), (sz = K.w), (px = rm.x0 + 2.5 + R() * 11), (pz = side === 0 ? rm.z0 + 0.4 / 2 + sz / 2 + 0.05 : rm.z1 - 0.4 / 2 - sz / 2 - 0.05))
            : ((px = side === 2 ? rm.x0 + 0.4 / 2 + sx / 2 + 0.05 : rm.x1 - 0.4 / 2 - sx / 2 - 0.05), (pz = rm.z0 + 2.5 + R() * 11));
        } else ((px = rm.x0 + 1.8 + R() * (16 - 3.6)), (pz = rm.z0 + 1.8 + R() * (16 - 3.6)));
        let box = {
          x0: px - sx / 2,
          x1: px + sx / 2,
          z0: pz - sz / 2,
          z1: pz + sz / 2,
        };
        if (zones.some((z) => overlap(box, z)) || placed.some((p) => overlap(box, p, 0.7))) continue;
        placed.push(box);
        let col = shade(D.pc[Math.floor(R() * D.pc.length)], 0.8 + 0.4 * R());
        if (kn === 'tree')
          (B(px, 0, pz, 0.5, 2.2, 0.5, 3811864),
            add(parts, 'k', px, 1.6, pz, 2.6, 3.4, 2.6, shade(D.wall, 0.7 + 0.4 * R())),
            C(box.x0, box.z0, box.x1, box.z1));
        else if (drawProp(kn, px, pz, col)) C(box.x0, box.z0, box.x1, box.z1);
        else {
          let hh = K.h < 0 ? H : K.h;
          B(px, 0, pz, sx, hh, sz, col);
          C(box.x0, box.z0, box.x1, box.z1);
          kn === 'table' && B(px, 0, pz, sx * 0.8, 0.05, sz * 0.8, shade(col, 0.6));
        }
        break;
      }
    }
    for (let i = 0; i < 2; i++) {
      let bw = 0.8 + R() * 0.8;
      let bd = 0.6 + R() * 0.8;
      B(rm.x0 + 2 + R() * 12, 0, rm.z0 + 2 + R() * 12, bw, 0.02, bd, D.blood);
    }
  }
  let hub = rooms.find((r) => r.kind === 'hub');
  let ex = rooms.find((r) => r.kind === 'exit');
  let spawn = [];
  for (let i = 0; i < 12; i++) {
    let a = (i / 12) * Math.PI * 2;
    let x = hub.cx + Math.cos(a) * 4.6;
    let z = hub.cz + Math.sin(a) * 4.6;
    spawn.push({
      x: x,
      z: z,
      yaw: Math.atan2(-(hub.cx - x), -(hub.cz - z)),
    });
  }
  // ---------- hiding spots: one per room, against a wall, never in the way ----------
  // They are added last, so the rest of every map stays exactly the same.
  let hides = [];
  const HIDE_NAME = { school: 'locker', hospital: 'cabinet', mansion: 'wardrobe', cabin: 'cupboard', asylum: 'locker', hotel: 'wardrobe', bunker: 'locker', carnival: 'costume box', graveyard: 'stone tomb', ship: 'sea cupboard', mall: 'changing room', museum: 'storage case', train: 'luggage cupboard' };
  rooms.forEach((rm, ri) => {
    if (rm.kind === 'exit') return;
    let spots = [];
    for (let t of [-6.6, 6.6, -5.8, 5.8, -5, 5, -4.2, 4.2])
      spots.push(
        { x: rm.cx + t, z: rm.z0 + 0.65, dx: 0, dz: 1, yaw: Math.PI },
        { x: rm.x1 - 0.65, z: rm.cz + t, dx: -1, dz: 0, yaw: Math.PI / 2 },
        { x: rm.cx + t, z: rm.z1 - 0.65, dx: 0, dz: -1, yaw: 0 },
        { x: rm.x0 + 0.65, z: rm.cz + t, dx: 1, dz: 0, yaw: -Math.PI / 2 },
      );
    for (let i = 0; i < spots.length; i++) {
      let o = spots[(i + ri * 5) % spots.length];
      let w = o.dx ? 0.42 : 0.6;
      let d = o.dx ? 0.6 : 0.42;
      let box = { x0: o.x - w, x1: o.x + w, z0: o.z - d, z1: o.z + d };
      let ox = o.x + o.dx * 1.3;
      let oz = o.z + o.dz * 1.3;
      let front = { x0: ox - 0.7, x1: ox + 0.7, z0: oz - 0.7, z1: oz + 0.7 };
      if (cols.some((c) => overlap(box, c) || overlap(front, c))) continue;
      let far = (list, r) => (list || []).every((q) => Math.hypot(q.x - o.x, q.z - o.z) > r);
      if (!far(stations, 2.4) || !far(panels2, 2) || !far(A, 2.6)) continue;
      if (lasers.some((l) => o.x > l.x0 && o.x < l.x1 && Math.abs(l.z - o.z) < 2)) continue;
      let c = shade(D.trim, 0.85);
      B(o.x, 0, o.z, w * 2, 2.25, d * 2, c);
      let fx = o.x + o.dx * 0.43;
      let fz = o.z + o.dz * 0.43;
      let slab = (y, h, len, col) => B(fx, y, fz, o.dx ? 0.04 : len, h, o.dx ? len : 0.04, col);
      slab(0.1, 2.05, 1.0, shade(c, 0.75));
      for (let y of [1.45, 1.58, 1.71, 1.84]) slab(y, 0.06, 0.8, 0x050505);
      GL(fx + o.dx * 0.03 + (o.dx ? 0 : 0.38), 1.0, fz + o.dz * 0.03 + (o.dx ? 0.38 : 0), 0.06, 0.24, 0.06, 0x4ad8c8, 0);
      C(box.x0, box.z0, box.x1, box.z1);
      hides.push({ id: hides.length, x: o.x, z: o.z, ox, oz, dx: o.dx, dz: o.dz, yaw: o.yaw, name: HIDE_NAME[id] || 'locker' });
      break;
    }
  });
  return {
    id: id,
    hides: hides,
    name: D.name,
    emoji: D.emoji,
    D: D,
    S: 16,
    H: H,
    indoor: D.indoor,
    hazard: D.hazard || '',
    story: D.story || '',
    hatches: A,
    gas: _,
    lasers: lasers,
    rooms: rooms,
    doors: doors,
    panels: panels2,
    stations: stations,
    parts: parts,
    glow: glow,
    lamps: lamps,
    cols: cols,
    spawn: spawn,
    button: {
      x: hub.cx,
      z: hub.cz,
    },
    exit: {
      x0: ex.x0 + 0.6,
      z0: ex.z0 + 0.6,
      x1: ex.x1 - 0.6,
      z1: ex.z1 - 0.6,
    },
    bounds: {
      x0: 0,
      z0: 0,
      x1: 48,
      z1: 64,
    },
  };
}
function roomAt(map, x, z) {
  for (let r of map.rooms) if (x >= r.x0 && x < r.x1 && z >= r.z0 && z < r.z1) return r;
  return null;
}
export { jobById, JOBS, buildMap, roomAt, MAP_LIST, HATS, EMOTES };
