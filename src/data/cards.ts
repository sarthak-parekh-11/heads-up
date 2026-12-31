import type { GameCard } from '../types';
import imageManifest from './imageManifest.json';

const manifest = imageManifest as Record<string, string>;

export function getCardImageSrc(card: GameCard): string | undefined {
  if (card.imageUrl) return card.imageUrl;
  return manifest[card.id];
}

export const BUILTIN_CARDS: GameCard[] = [
  // =========================================================
  // CATEGORY 1: BOLLYWOOD ACTORS & ACTRESSES (26)
  // =========================================================
  // Actors (14)
  {
    id: 'srk', categoryId: 'actors', label: 'Shah Rukh Khan', sublabel: 'Actor',
    eras: ['90s', '2000s', 'new'], difficulty: 'easy', emoji: '👑',
    hints: ['King Khan / Badshah of Bollywood', 'Signature open-arms pose', 'DDLJ, Pathaan, Jawan'],
  },
  {
    id: 'salman', categoryId: 'actors', label: 'Salman Khan', sublabel: 'Actor',
    eras: ['90s', '2000s', 'new'], difficulty: 'easy', emoji: '😎',
    hints: ['Bhaijaan with the turquoise bracelet', 'Dabangg sunglasses & belt dance', 'Hosts Bigg Boss'],
  },
  {
    id: 'aamir', categoryId: 'actors', label: 'Aamir Khan', sublabel: 'Actor',
    eras: ['90s', '2000s'], difficulty: 'easy', emoji: '🧠',
    hints: ['Mr. Perfectionist', '3 Idiots, Dangal, Lagaan', 'All Is Well!'],
  },
  {
    id: 'akshay', categoryId: 'actors', label: 'Akshay Kumar', sublabel: 'Actor',
    eras: ['90s', '2000s', 'new'], difficulty: 'easy', emoji: '🥋',
    hints: ['Khiladi Kumar', 'Famous for 4 AM workouts & martial arts', 'Hera Pheri & Bhool Bhulaiyaa'],
  },
  {
    id: 'hrithik', categoryId: 'actors', label: 'Hrithik Roshan', sublabel: 'Actor',
    eras: ['2000s', 'new'], difficulty: 'easy', emoji: '🕺',
    hints: ['Greek God of Bollywood', 'Krrish & Dhoom 2', 'Iconic Ek Pal Ka Jeena dance step'],
  },
  {
    id: 'ranbir', categoryId: 'actors', label: 'Ranbir Kapoor', sublabel: 'Actor',
    eras: ['2000s', 'new'], difficulty: 'easy', emoji: '🎸',
    hints: ['Rockstar, Barfi, Sanju', 'Yeh Jawaani Hai Deewani heartthrob', 'Married to Alia Bhatt'],
  },
  {
    id: 'ranveer', categoryId: 'actors', label: 'Ranveer Singh', sublabel: 'Actor',
    eras: ['new'], difficulty: 'easy', emoji: '🦚',
    hints: ['Bold, flamboyant fashion icon', 'Gully Boy: Apna Time Aayega', 'Bajirao Mastani & Simmba'],
  },
  {
    id: 'amitabh', categoryId: 'actors', label: 'Amitabh Bachchan', sublabel: 'Actor',
    eras: ['90s', '2000s'], difficulty: 'easy', emoji: '🎙️',
    hints: ['Big B / Shahenshah', 'Hosts Kaun Banega Crorepati', 'Deep baritone voice'],
  },
  {
    id: 'ajay', categoryId: 'actors', label: 'Ajay Devgn', sublabel: 'Actor',
    eras: ['90s', '2000s', 'new'], difficulty: 'medium', emoji: '🦁',
    hints: ['Singham: Aata Majhi Satakli!', 'Famous two-bike entry stunt', 'Drishyam & Golmaal series'],
  },
  {
    id: 'varun', categoryId: 'actors', label: 'Varun Dhawan', sublabel: 'Actor',
    eras: ['new'], difficulty: 'medium', emoji: '🔥',
    hints: ['Student of the Year debut', 'Badrinath Ki Dulhania & Bhediya', 'Energetic comedy dancer'],
  },
  {
    id: 'shahid', categoryId: 'actors', label: 'Shahid Kapoor', sublabel: 'Actor',
    eras: ['2000s', 'new'], difficulty: 'medium', emoji: '💃',
    hints: ['Jab We Met & Kabir Singh', 'Started as a chocolate boy dancer', 'Haider & Vivah'],
  },
  {
    id: 'kartik', categoryId: 'actors', label: 'Kartik Aaryan', sublabel: 'Actor',
    eras: ['new'], difficulty: 'medium', emoji: '👻',
    hints: ['Famous fast-talking monologue', 'Rooh Baba in Bhool Bhulaiyaa 2', 'Sonu Ke Titu Ki Sweety'],
  },
  {
    id: 'allu-arjun', categoryId: 'actors', label: 'Allu Arjun', sublabel: 'Actor',
    eras: ['new'], difficulty: 'medium', emoji: '🪓',
    hints: ['Stylish Star / Icon Star', 'Pushpa: Jhukega Nahi Saala!', 'Oo Antava & Srivalli step'],
  },
  {
    id: 'prabhas', categoryId: 'actors', label: 'Prabhas', sublabel: 'Actor',
    eras: ['new'], difficulty: 'medium', emoji: '⚔️',
    hints: ['Baahubali: The Beginning & Conclusion', 'Carried a giant Shiva Lingam', 'Salaar & Kalki 2898 AD'],
  },

  // Actresses (12)
  {
    id: 'deepika', categoryId: 'actors', label: 'Deepika Padukone', sublabel: 'Actress',
    eras: ['2000s', 'new'], difficulty: 'easy', emoji: '✨',
    hints: ['Om Shanti Om waving entry', 'Chennai Express, Piku, Padmaavat', 'Iconic dimples & tall grace'],
  },
  {
    id: 'alia', categoryId: 'actors', label: 'Alia Bhatt', sublabel: 'Actress',
    eras: ['new'], difficulty: 'easy', emoji: '🌸',
    hints: ['Gangubai Kathiawadi & Raazi', 'Gully Boy & Rocky Aur Rani', 'National Award winner'],
  },
  {
    id: 'katrina', categoryId: 'actors', label: 'Katrina Kaif', sublabel: 'Actress',
    eras: ['2000s', 'new'], difficulty: 'easy', emoji: '💃',
    hints: ['Sheila Ki Jawani & Chikni Chameli', 'Zindagi Na Milegi Dobara', 'Tiger franchise co-star'],
  },
  {
    id: 'priyanka', categoryId: 'actors', label: 'Priyanka Chopra', sublabel: 'Actress',
    eras: ['2000s', 'new'], difficulty: 'easy', emoji: '👑',
    hints: ['Desi Girl & Miss World 2000', 'Barfi, Bajirao Mastani, Mary Kom', 'Global star married to Nick Jonas'],
  },
  {
    id: 'kareena', categoryId: 'actors', label: 'Kareena Kapoor', sublabel: 'Actress',
    eras: ['2000s', 'new'], difficulty: 'easy', emoji: '💋',
    hints: ['Bebo — Poo & Geet!', 'Main Apni Favourite Hoon', 'Jab We Met & K3G'],
  },
  {
    id: 'madhuri', categoryId: 'actors', label: 'Madhuri Dixit', sublabel: 'Actress',
    eras: ['90s'], difficulty: 'easy', emoji: '🌺',
    hints: ['Dhak Dhak Girl with the million-dollar smile', 'Ek Do Teen & Hum Aapke Hain Koun', 'Classical Kathak queen'],
  },
  {
    id: 'kajol', categoryId: 'actors', label: 'Kajol', sublabel: 'Actress',
    eras: ['90s', '2000s'], difficulty: 'easy', emoji: '🚂',
    hints: ['Simran running to catch the train', 'Iconic pairing with SRK', 'DDLJ & Kuch Kuch Hota Hai'],
  },
  {
    id: 'anushka', categoryId: 'actors', label: 'Anushka Sharma', sublabel: 'Actress',
    eras: ['2000s', 'new'], difficulty: 'medium', emoji: '🏏',
    hints: ['Rab Ne Bana Di Jodi debut', 'Band Baaja Baaraat, PK, Sultan', 'Married to Virat Kohli'],
  },
  {
    id: 'kiara', categoryId: 'actors', label: 'Kiara Advani', sublabel: 'Actress',
    eras: ['new'], difficulty: 'medium', emoji: '💖',
    hints: ['Kabir Singh & Shershaah', 'Bhool Bhulaiyaa 2 & Satyaprem Ki Katha', 'Married to Sidharth Malhotra'],
  },
  {
    id: 'shraddha', categoryId: 'actors', label: 'Shraddha Kapoor', sublabel: 'Actress',
    eras: ['new'], difficulty: 'medium', emoji: '🌧️',
    hints: ['Aashiqui 2 rain jacket scene', 'Stree & Tu Jhoothi Main Makkaar', 'Daughter of Shakti Kapoor'],
  },
  {
    id: 'aishwarya', categoryId: 'actors', label: 'Aishwarya Rai', sublabel: 'Actress',
    eras: ['90s', '2000s'], difficulty: 'easy', emoji: '💎',
    hints: ['Miss World 1994 with green-blue eyes', 'Devdas & Hum Dil De Chuke Sanam', 'Dhoom 2 & Jodhaa Akbar'],
  },
  {
    id: 'kriti', categoryId: 'actors', label: 'Kriti Sanon', sublabel: 'Actress',
    eras: ['new'], difficulty: 'medium', emoji: '⭐',
    hints: ['Param Sundari from Mimi', 'National Award winner', 'Heropanti & Bareilly Ki Barfi'],
  },

  // Extra Actors (+12)
  {
    id: 'govinda', categoryId: 'actors', label: 'Govinda', sublabel: 'Actor',
    eras: ['90s'], difficulty: 'easy', emoji: '🕺',
    hints: ['90s comedy & dance king', 'Bright colourful outfits & expressions', 'Coolie No. 1, Hero No. 1 & Partner'],
  },
  {
    id: 'dharmendra', categoryId: 'actors', label: 'Dharmendra', sublabel: 'Actor',
    eras: ['90s'], difficulty: 'easy', emoji: '💪',
    hints: ['Bollywood’s original He-Man', 'Played Veeru in Sholay', 'Yamla Pagla Deewana legend'],
  },
  {
    id: 'anil-kapoor', categoryId: 'actors', label: 'Anil Kapoor', sublabel: 'Actor',
    eras: ['90s', '2000s', 'new'], difficulty: 'easy', emoji: '✨',
    hints: ['"Jhakaas!" — never seems to age!', 'Mr. India, Nayak & Welcome', 'Slumdog Millionaire host'],
  },
  {
    id: 'sunny-deol', categoryId: 'actors', label: 'Sunny Deol', sublabel: 'Actor',
    eras: ['90s', '2000s', 'new'], difficulty: 'easy', emoji: '✋',
    hints: ['"Dhai kilo ka haath!"', 'Gadar hand-pump scene legend', 'Damini: "Tareekh pe tareekh!"'],
  },
  {
    id: 'sanjay-dutt', categoryId: 'actors', label: 'Sanjay Dutt', sublabel: 'Actor',
    eras: ['90s', '2000s', 'new'], difficulty: 'easy', emoji: '🤗',
    hints: ['Sanju Baba — Munna Bhai M.B.B.S.', 'Jadoo Ki Jhappi icon', 'Khalnayak, Vaastav & KGF 2'],
  },
  {
    id: 'saif-ali-khan', categoryId: 'actors', label: 'Saif Ali Khan', sublabel: 'Actor',
    eras: ['90s', '2000s', 'new'], difficulty: 'medium', emoji: '🕶️',
    hints: ['Chote Nawab of Pataudi', 'Dil Chahta Hai, Hum Tum & Omkara', 'Sacred Games & Race'],
  },
  {
    id: 'john-abraham', categoryId: 'actors', label: 'John Abraham', sublabel: 'Actor',
    eras: ['2000s', 'new'], difficulty: 'medium', emoji: '🏍️',
    hints: ['Long-haired biker villain in Dhoom', 'Dostana, Force & Pathaan', 'Action hero & fitness icon'],
  },
  {
    id: 'vicky-kaushal', categoryId: 'actors', label: 'Vicky Kaushal', sublabel: 'Actor',
    eras: ['new'], difficulty: 'easy', emoji: '🫡',
    hints: ['"How’s the Josh? High Sir!"', 'Uri, Sardar Udham & Sam Bahadur', 'Tauba Tauba viral hook step'],
  },
  {
    id: 'ayushmann', categoryId: 'actors', label: 'Ayushmann Khurrana', sublabel: 'Actor',
    eras: ['new'], difficulty: 'medium', emoji: '🎹',
    hints: ['Andhadhun blind pianist', 'Vicky Donor, Badhaai Ho & Dream Girl', 'Also sings Pani Da Rang'],
  },
  {
    id: 'rajkummar-rao', categoryId: 'actors', label: 'Rajkummar Rao', sublabel: 'Actor',
    eras: ['new'], difficulty: 'medium', emoji: '👻',
    hints: ['"O Stree Kal Aana!"', 'Stree, Newton & Bareilly Ki Barfi', 'Powerhouse National Award actor'],
  },
  {
    id: 'nawazuddin', categoryId: 'actors', label: 'Nawazuddin Siddiqui', sublabel: 'Actor',
    eras: ['new'], difficulty: 'hard', emoji: '🔫',
    hints: ['"Kabhi kabhi lagta hai apun ich Bhagwan hai"', 'Gangs of Wasseypur & Sacred Games', 'Iconic intense method actor'],
  },
  {
    id: 'pankaj-tripathi', categoryId: 'actors', label: 'Pankaj Tripathi', sublabel: 'Actor',
    eras: ['new'], difficulty: 'medium', emoji: '☕',
    hints: ['Kaleen Bhaiya calm swag', 'Stree, Mimi & Ludo scene-stealer', 'Unmatched deadpan comic timing'],
  },

  // Extra Actresses (+8)
  {
    id: 'rani-mukerji', categoryId: 'actors', label: 'Rani Mukerji', sublabel: 'Actress',
    eras: ['90s', '2000s', 'new'], difficulty: 'easy', emoji: '🎭',
    hints: ['Iconic husky voice', 'Black, Hum Tum, Mardaani & KKHH', 'Khandala queen'],
  },
  {
    id: 'vidya-balan', categoryId: 'actors', label: 'Vidya Balan', sublabel: 'Actress',
    eras: ['2000s', 'new'], difficulty: 'easy', emoji: '💃',
    hints: ['"Entertainment, Entertainment, Entertainment!"', 'Manjulika in Bhool Bhulaiyaa', 'Kahaani & Tumhari Sulu'],
  },
  {
    id: 'preity-zinta', categoryId: 'actors', label: 'Preity Zinta', sublabel: 'Actress',
    eras: ['90s', '2000s'], difficulty: 'easy', emoji: '😊',
    hints: ['Bubbly dimple queen', 'Kal Ho Naa Ho, Veer-Zaara & Dil Chahta Hai', 'Punjab Kings IPL co-owner'],
  },
  {
    id: 'sridevi', categoryId: 'actors', label: 'Sridevi', sublabel: 'Actress',
    eras: ['90s'], difficulty: 'easy', emoji: '🌟',
    hints: ['"Hawa Hawai!" — India’s first female superstar', 'Mr. India, Chandni & English Vinglish', 'Unforgettable comic timing & grace'],
  },
  {
    id: 'rekha', categoryId: 'actors', label: 'Rekha', sublabel: 'Actress',
    eras: ['90s'], difficulty: 'easy', emoji: '👑',
    hints: ['Timeless Kanjeevaram saree icon', 'Umrao Jaan & Silsila legend', 'Mystery, elegance & red carpet royalty'],
  },
  {
    id: 'juhi-chawla', categoryId: 'actors', label: 'Juhi Chawla', sublabel: 'Actress',
    eras: ['90s'], difficulty: 'medium', emoji: '😄',
    hints: ['Infectious giggle & 90s charm', 'Darr, Hum Hain Rahi Pyar Ke & Ishq', 'Qayamat Se Qayamat Tak debut'],
  },
  {
    id: 'tabu', categoryId: 'actors', label: 'Tabu', sublabel: 'Actress',
    eras: ['90s', '2000s', 'new'], difficulty: 'medium', emoji: '🔥',
    hints: ['Andhadhun, Drishyam & Haider', 'Bhool Bhulaiyaa 2 twin twist', 'Versatile powerhouse across eras'],
  },
  {
    id: 'rashmika', categoryId: 'actors', label: 'Rashmika Mandanna', sublabel: 'Actress',
    eras: ['new'], difficulty: 'medium', emoji: '🌸',
    hints: ['Srivalli in Pushpa', 'Animal, Goodbye & Chhaava', 'Saami Saami dance sensation'],
  },

  // =========================================================
  // CATEGORY 2: BOLLYWOOD MOVIES & FAMOUS CHARACTERS (53)
  // =========================================================
  // Classic (10)
  {
    id: 'gabbar', categoryId: 'characters', label: 'Gabbar Singh', movie: 'Sholay', actor: 'Amjad Khan',
    sublabel: 'Classic', eras: ['90s'], difficulty: 'easy', emoji: '🤠',
    hints: ['"Kitne aadmi the?"', 'Iconic desert dacoit villain', 'Jo dar gaya samjho mar gaya!'],
  },
  {
    id: 'jai', categoryId: 'characters', label: 'Jai', movie: 'Sholay', actor: 'Amitabh Bachchan',
    sublabel: 'Classic', eras: ['90s'], difficulty: 'medium', emoji: '🪙',
    hints: ['Plays the mouth organ softly', 'Flips a coin with both sides heads', 'Best friend of Veeru'],
  },
  {
    id: 'veeru', categoryId: 'characters', label: 'Veeru', movie: 'Sholay', actor: 'Dharmendra',
    sublabel: 'Classic', eras: ['90s'], difficulty: 'medium', emoji: '💧',
    hints: ['Climbed the water tank for love', '"Basanti, in kutton ke saamne mat naachna!"', 'Lively half of Jai-Veeru'],
  },
  {
    id: 'basanti', categoryId: 'characters', label: 'Basanti', movie: 'Sholay', actor: 'Hema Malini',
    sublabel: 'Classic', eras: ['90s'], difficulty: 'easy', emoji: '🐎',
    hints: ['Talkative tanga driver with Dhanno', 'Saves Veeru with her dance', 'Classic 1975 heroine'],
  },
  {
    id: 'mogambo', categoryId: 'characters', label: 'Mogambo', movie: 'Mr. India', actor: 'Amrish Puri',
    sublabel: 'Classic', eras: ['90s'], difficulty: 'easy', emoji: '😈',
    hints: ['"Mogambo khush hua!"', 'Golden-armored supervillain', 'Battles an invisible hero'],
  },
  {
    id: 'prem-mpk', categoryId: 'characters', label: 'Prem', movie: 'Maine Pyar Kiya', actor: 'Salman Khan',
    sublabel: 'Classic', eras: ['90s'], difficulty: 'medium', emoji: '🕊️',
    hints: ['"Dosti ka ek usool hai, madam: no sorry, no thank you"', 'White pigeon messenger', 'Iconic "Friend" cap'],
  },
  {
    id: 'rahul-ddlj', categoryId: 'characters', label: 'Rahul', movie: 'Dilwale Dulhania Le Jayenge', actor: 'Shah Rukh Khan',
    sublabel: 'Classic', eras: ['90s'], difficulty: 'medium', emoji: '💛',
    hints: ['Romantic hero name made legendary by SRK', 'Classic mustard-field romance vibes', 'Played with infectious charm & music'],
  },
  {
    id: 'raj-ddlj', categoryId: 'characters', label: 'Raj', movie: 'Dilwale Dulhania Le Jayenge', actor: 'Shah Rukh Khan',
    sublabel: 'Classic', eras: ['90s'], difficulty: 'easy', emoji: '🎸',
    hints: ['"Bade bade deshon mein..."', 'Mandolin & mustard fields in Punjab', 'Tells Simran: "Palat!"'],
  },
  {
    id: 'anjali-kkhh', categoryId: 'characters', label: 'Anjali', movie: 'Kuch Kuch Hota Hai', actor: 'Kajol',
    sublabel: 'Classic', eras: ['90s'], difficulty: 'easy', emoji: '🏀',
    hints: ['Tomboy best friend who plays basketball', 'Headband & red tracksuit', 'Secretly loves Rahul'],
  },
  {
    id: 'munna-bhai', categoryId: 'characters', label: 'Munna Bhai', movie: 'Munna Bhai M.B.B.S.', actor: 'Sanjay Dutt',
    sublabel: 'Classic', eras: ['2000s'], difficulty: 'easy', emoji: '🤗',
    hints: ['Famous for "Jadoo Ki Jhappi"', 'Kind-hearted gangster-turned-doctor', 'Best buddy is Circuit'],
  },

  // Popular (15)
  {
    id: 'geet', categoryId: 'characters', label: 'Geet', movie: 'Jab We Met', actor: 'Kareena Kapoor',
    sublabel: 'Popular', eras: ['2000s'], difficulty: 'easy', emoji: '🚂',
    hints: ['"Main apni favourite hoon!"', 'Bubbly Punjabi girl who misses the train', 'Bhatinda ki Sikhni'],
  },
  {
    id: 'aditya-jwm', categoryId: 'characters', label: 'Aditya', movie: 'Jab We Met', actor: 'Shahid Kapoor',
    sublabel: 'Popular', eras: ['2000s'], difficulty: 'medium', emoji: '👓',
    hints: ['Quiet businessman wearing glasses', 'Boards a train randomly and meets Geet', 'Life transforms on a road trip'],
  },
  {
    id: 'rancho', categoryId: 'characters', label: 'Rancho', movie: '3 Idiots', actor: 'Aamir Khan',
    sublabel: 'Popular', eras: ['2000s'], difficulty: 'easy', emoji: '💡',
    hints: ['"All Izz Well!"', 'Genius engineering student who loves learning', 'Real name: Phunsukh Wangdu'],
  },
  {
    id: 'chatur', categoryId: 'characters', label: 'Chatur', movie: '3 Idiots', actor: 'Omi Vaidya',
    sublabel: 'Popular', eras: ['2000s'], difficulty: 'medium', emoji: '📜',
    hints: ['Nickname: Silencer', 'Hilarious Hindi speech prank!', 'Rote-learns every textbook'],
  },
  {
    id: 'bunny-yjhd', categoryId: 'characters', label: 'Bunny', movie: 'Yeh Jawaani Hai Deewani', actor: 'Ranbir Kapoor',
    sublabel: 'Popular', eras: ['new'], difficulty: 'easy', emoji: '🏔️',
    hints: ['"Main udna chahta hoon, daudna chahta hoon..."', 'Travel photographer dreaming of the world', 'Manali trek & Udaipur wedding'],
  },
  {
    id: 'naina-yjhd', categoryId: 'characters', label: 'Naina', movie: 'Yeh Jawaani Hai Deewani', actor: 'Deepika Padukone',
    sublabel: 'Popular', eras: ['new'], difficulty: 'medium', emoji: '📚',
    hints: ['Scholarly girl wearing glasses on the Manali trip', 'Transforms into a confident doctor', 'Falls for Bunny'],
  },
  {
    id: 'poo-k3g', categoryId: 'characters', label: 'Poo', movie: 'Kabhi Khushi Kabhie Gham', actor: 'Kareena Kapoor',
    sublabel: 'Popular', eras: ['2000s'], difficulty: 'easy', emoji: '💅',
    hints: ['"Kaun hai yeh jisne dobara mud ke mujhe nahi dekha?"', 'Ultimate stylish London diva', 'Rates guys "Minus!"'],
  },
  {
    id: 'babu-rao', categoryId: 'characters', label: 'Babu Rao', movie: 'Hera Pheri', actor: 'Paresh Rawal',
    sublabel: 'Popular', eras: ['2000s'], difficulty: 'easy', emoji: '👓',
    hints: ['"Yeh Baburao ka style hai!"', 'Thick glasses, white dhoti & wrong numbers', 'Star Garage owner'],
  },
  {
    id: 'raju-hp', categoryId: 'characters', label: 'Raju', movie: 'Hera Pheri', actor: 'Akshay Kumar',
    sublabel: 'Popular', eras: ['2000s'], difficulty: 'easy', emoji: '💰',
    hints: ['"25 din mein paisa double!"', 'Clever schemer living with Babu Rao', 'Signature grin & pose'],
  },
  {
    id: 'shyam-hp', categoryId: 'characters', label: 'Shyam', movie: 'Hera Pheri', actor: 'Suniel Shetty',
    sublabel: 'Popular', eras: ['2000s'], difficulty: 'medium', emoji: '📞',
    hints: ['Honest, innocent tenant in the trio', 'Gets dragged into Raju’s crazy plans', 'Wears simple shirts & stays calm'],
  },
  {
    id: 'chulbul', categoryId: 'characters', label: 'Chulbul Pandey', movie: 'Dabangg', actor: 'Salman Khan',
    sublabel: 'Popular', eras: ['new'], difficulty: 'easy', emoji: '🕶️',
    hints: ['Shades tucked on the back of his collar', 'Quirky fearless cop: Robinhood Pandey', 'Dances with his belt'],
  },
  {
    id: 'rohit-kmg', categoryId: 'characters', label: 'Rohit', movie: 'Koi... Mil Gaya', actor: 'Hrithik Roshan',
    sublabel: 'Popular', eras: ['2000s'], difficulty: 'medium', emoji: '👽',
    hints: ['Befriends a blue alien named Jadoo', 'Gets superpowers from sunlight', '"Om Om Om Om!"'],
  },
  {
    id: 'krish', categoryId: 'characters', label: 'Krish', movie: 'Krrish', actor: 'Hrithik Roshan',
    sublabel: 'Popular', eras: ['2000s'], difficulty: 'easy', emoji: '🦸',
    hints: ['India’s iconic masked superhero', 'Long black coat & leaping over rooftops', 'Son of Rohit Mehra'],
  },
  {
    id: 'bajirao', categoryId: 'characters', label: 'Bajirao', movie: 'Bajirao Mastani', actor: 'Ranveer Singh',
    sublabel: 'Popular', eras: ['new'], difficulty: 'medium', emoji: '⚔️',
    hints: ['Shaved head & blazing Malhari victory dance', 'Legendary Maratha Peshwa warrior', '"Bajirao ne Mastani se mohabbat ki hai..."'],
  },
  {
    id: 'mastani', categoryId: 'characters', label: 'Mastani', movie: 'Bajirao Mastani', actor: 'Deepika Padukone',
    sublabel: 'Popular', eras: ['new'], difficulty: 'medium', emoji: '🏹',
    hints: ['Graceful warrior princess', 'Iconic golden "Deewani Mastani" mirror palace dance', 'Paired with Peshwa Bajirao'],
  },

  // Comedy & Fun (8)
  {
    id: 'circuit', categoryId: 'characters', label: 'Circuit', movie: 'Munna Bhai M.B.B.S.', actor: 'Arshad Warsi',
    sublabel: 'Comedy', eras: ['2000s'], difficulty: 'easy', emoji: '🤙',
    hints: ['"Bhai bole toh..."', 'Most loyal sidekick ever', 'Wears black kurta & shiny chains'],
  },
  {
    id: 'uday-shetty', categoryId: 'characters', label: 'Uday Shetty', movie: 'Welcome', actor: 'Nana Patekar',
    sublabel: 'Comedy', eras: ['2000s'], difficulty: 'easy', emoji: '🥔',
    hints: ['"Control Uday, control!"', '"Aaloo lelo, kaanda lelo!"', 'Gangster who wants to be an actor'],
  },
  {
    id: 'majnu-bhai', categoryId: 'characters', label: 'Majnu Bhai', movie: 'Welcome', actor: 'Anil Kapoor',
    sublabel: 'Comedy', eras: ['2000s'], difficulty: 'easy', emoji: '🎨',
    hints: ['Famous painter of a donkey standing on a horse!', 'Best buddy of Uday Shetty', 'Hilarious loud fashion'],
  },
  {
    id: 'lucky-welcome', categoryId: 'characters', label: 'Lucky', movie: 'Welcome', actor: 'Feroz Khan',
    sublabel: 'Comedy', eras: ['2000s'], difficulty: 'hard', emoji: '🕶️',
    hints: ['Boss RDX’s unforgettable stylish character', '"Abhi hum zinda hain!"', 'Iconic Welcome comedy legend'],
  },
  {
    id: 'manjulika', categoryId: 'characters', label: 'Manjulika', movie: 'Bhool Bhulaiyaa', actor: 'Vidya Balan',
    sublabel: 'Comedy', eras: ['2000s'], difficulty: 'easy', emoji: '👻',
    hints: ['"Ami Je Tomar!"', 'Haunts the locked third-floor room', 'Ghunghroo sound & creepy eyes'],
  },
  {
    id: 'virus', categoryId: 'characters', label: 'Virus', movie: '3 Idiots', actor: 'Boman Irani',
    sublabel: 'Comedy', eras: ['2000s'], difficulty: 'easy', emoji: '⏱️',
    hints: ['Strict director Viru Sahastrabuddhe', 'Writes with both hands & uses a 7.5-min power nap', 'Owns the space pen'],
  },
  {
    id: 'aakash-dch', categoryId: 'characters', label: 'Aakash', movie: 'Dil Chahta Hai', actor: 'Aamir Khan',
    sublabel: 'Comedy', eras: ['2000s'], difficulty: 'medium', emoji: '🚗',
    hints: ['Playful friend who hates romance until Sydney', 'Iconic goatee & Goa road trip', 'Calls himself a non-believer in love'],
  },
  {
    id: 'sid-dch', categoryId: 'characters', label: 'Sid', movie: 'Dil Chahta Hai', actor: 'Akshaye Khanna',
    sublabel: 'Comedy', eras: ['2000s'], difficulty: 'hard', emoji: '🎨',
    hints: ['Sensitive artist & painter of the trio', 'Deepest thinker among the three Goa friends', 'Woh Ladki Hai Kahan'],
  },

  // Extra Classic, Modern & Comedy Characters (+20)
  {
    id: 'vijay-deewaar', categoryId: 'characters', label: 'Vijay', movie: 'Deewaar', actor: 'Amitabh Bachchan',
    sublabel: 'Classic', eras: ['90s'], difficulty: 'easy', emoji: '🏗️',
    hints: ['"Mere paas maa hai!"', 'Angry young man dockyard legend', 'Badge number 786'],
  },
  {
    id: 'simran-ddlj', categoryId: 'characters', label: 'Simran', movie: 'Dilwale Dulhania Le Jayenge', actor: 'Kajol',
    sublabel: 'Classic', eras: ['90s'], difficulty: 'easy', emoji: '🚂',
    hints: ['"Jaa Simran jaa, jee le apni zindagi!"', 'Runs along the platform to grab Raj’s hand', 'White salwar in the mustard fields'],
  },
  {
    id: 'tina-kkhh', categoryId: 'characters', label: 'Tina', movie: 'Kuch Kuch Hota Hai', actor: 'Rani Mukerji',
    sublabel: 'Classic', eras: ['90s'], difficulty: 'medium', emoji: '💌',
    hints: ['Leaves 8 birthday letters for her daughter', 'Glamorous new student from London', 'Sings Om Jai Jagdish Hare'],
  },
  {
    id: 'nisha-hahk', categoryId: 'characters', label: 'Nisha', movie: 'Hum Aapke Hain Koun..!', actor: 'Madhuri Dixit',
    sublabel: 'Classic', eras: ['90s'], difficulty: 'medium', emoji: '👟',
    hints: ['Iconic purple saree in "Didi Tera Devar Deewana"', 'Steals the groom’s shoes in joota chhupai', 'Best buddy of a dog named Tuffy'],
  },
  {
    id: 'devdas', categoryId: 'characters', label: 'Devdas', movie: 'Devdas', actor: 'Shah Rukh Khan',
    sublabel: 'Classic', eras: ['2000s'], difficulty: 'easy', emoji: '💔',
    hints: ['Heartbroken tragic lover in a grand mansion', 'Torn between Paro & Chandramukhi', '"Babuji ne kaha gaon chhod do..."'],
  },
  {
    id: 'paro-devdas', categoryId: 'characters', label: 'Paro', movie: 'Devdas', actor: 'Aishwarya Rai',
    sublabel: 'Classic', eras: ['2000s'], difficulty: 'medium', emoji: '🪔',
    hints: ['Waits with a lit diya every evening', 'Wears iconic red-white Bengali sarees', 'Childhood love of Devdas'],
  },
  {
    id: 'singham', categoryId: 'characters', label: 'Bajirao Singham', movie: 'Singham', actor: 'Ajay Devgn',
    sublabel: 'Popular', eras: ['new'], difficulty: 'easy', emoji: '🦁',
    hints: ['"Aata Majhi Satakli!"', 'Honest fearless cop from Shivgarh', 'Claw-swipe lion pose & roaring entry'],
  },
  {
    id: 'kabir-singh', categoryId: 'characters', label: 'Kabir', movie: 'Kabir Singh', actor: 'Shahid Kapoor',
    sublabel: 'Popular', eras: ['new'], difficulty: 'easy', emoji: '🏍️',
    hints: ['Short-tempered genius surgeon with a beard', 'Famous Bullets bike entry', 'Obsessed with Preeti'],
  },
  {
    id: 'rani-queen', categoryId: 'characters', label: 'Rani', movie: 'Queen', actor: 'Kangana Ranaut',
    sublabel: 'Popular', eras: ['new'], difficulty: 'easy', emoji: '🗼',
    hints: ['Goes on her honeymoon to Paris & Amsterdam SOLO!', 'Discovers confidence, friends & golgappas', 'London Thumakda dance queen'],
  },
  {
    id: 'jordan-rockstar', categoryId: 'characters', label: 'Jordan', movie: 'Rockstar', actor: 'Ranbir Kapoor',
    sublabel: 'Popular', eras: ['new'], difficulty: 'medium', emoji: '🎸',
    hints: ['Janardhan Jakhar turns heartbroken rock legend', '"Sadda Haq" concert anthem', 'Seeks heartbreak for great music'],
  },
  {
    id: 'murad-gullyboy', categoryId: 'characters', label: 'Murad', movie: 'Gully Boy', actor: 'Ranveer Singh',
    sublabel: 'Popular', eras: ['new'], difficulty: 'easy', emoji: '🎤',
    hints: ['"Apna Time Aayega!"', 'Underground Mumbai street rapper', 'Writes lyrics on buses & notebooks'],
  },
  {
    id: 'pushpa-raj', categoryId: 'characters', label: 'Pushpa Raj', movie: 'Pushpa: The Rise', actor: 'Allu Arjun',
    sublabel: 'Popular', eras: ['new'], difficulty: 'easy', emoji: '🔥',
    hints: ['"Pushpa naam sunkar flower samjhe kya? Fire hai main!"', 'Signature hand sweep under the chin', 'Jhukega nahi saala!'],
  },
  {
    id: 'baahubali', categoryId: 'characters', label: 'Baahubali', movie: 'Baahubali', actor: 'Prabhas',
    sublabel: 'Popular', eras: ['new'], difficulty: 'easy', emoji: '🛡️',
    hints: ['Lifts a massive stone Shiva Lingam to the waterfall', 'Hero of Mahishmati kingdom', 'Answers "Why did Kattappa kill him?"'],
  },
  {
    id: 'gangubai', categoryId: 'characters', label: 'Gangubai', movie: 'Gangubai Kathiawadi', actor: 'Alia Bhatt',
    sublabel: 'Popular', eras: ['new'], difficulty: 'medium', emoji: '🤍',
    hints: ['Iconic white saree, dark sunglasses & red bindi', 'Fearless voice of Kamathipura', 'Dholida & iconic namaste pose'],
  },
  {
    id: 'pathaan', categoryId: 'characters', label: 'Pathaan', movie: 'Pathaan', actor: 'Shah Rukh Khan',
    sublabel: 'Popular', eras: ['new'], difficulty: 'easy', emoji: '🕶️',
    hints: ['"Kursi ki peti baandh lijiye, mausam bigadne wala hai"', 'Long-haired RAW spy on a jetpack', 'Jhoome Jo Pathaan!'],
  },
  {
    id: 'gogo', categoryId: 'characters', label: 'Crime Master Gogo', movie: 'Andaz Apna Apna', actor: 'Shakti Kapoor',
    sublabel: 'Comedy', eras: ['90s'], difficulty: 'easy', emoji: '🦹',
    hints: ['"Aankhen nikaal ke gotiyan khelunga!"', 'Dramatic flowing black cape & curly hair', 'Mogambo’s goofy nephew'],
  },
  {
    id: 'amar-aaa', categoryId: 'characters', label: 'Amar', movie: 'Andaz Apna Apna', actor: 'Aamir Khan',
    sublabel: 'Comedy', eras: ['90s'], difficulty: 'medium', emoji: '🤪',
    hints: ['"Do mastane chale zindagi banane!"', 'Rivals with Prem to win an heiress', 'Classic 90s slapstick icon'],
  },
  {
    id: 'prem-aaa', categoryId: 'characters', label: 'Prem (Andaz Apna Apna)', movie: 'Andaz Apna Apna', actor: 'Salman Khan',
    sublabel: 'Comedy', eras: ['90s'], difficulty: 'medium', emoji: '😎',
    hints: ['"Aila!" / "Ui maa!" catchphrases', 'Goofy dreamer beside Amar', '"Teja main hoon, mark idhar hai!"'],
  },
  {
    id: 'dr-asthana', categoryId: 'characters', label: 'Dr. Asthana', movie: 'Munna Bhai M.B.B.S.', actor: 'Boman Irani',
    sublabel: 'Comedy', eras: ['2000s'], difficulty: 'medium', emoji: '😂',
    hints: ['Does laughter therapy whenever furious!', 'Strict medical college dean vs Munna Bhai', '"Ha ha ha ha!" stress laugh'],
  },
  {
    id: 'vasooli-bhai', categoryId: 'characters', label: 'Vasooli Bhai', movie: 'Golmaal', actor: 'Mukesh Tiwari',
    sublabel: 'Comedy', eras: ['2000s'], difficulty: 'hard', emoji: '⏰',
    hints: ['"Jaldi bol, kal subah Panvel nikalna hai!"', 'Loud funny goon with golden chains', 'Meme legend from Golmaal'],
  },

  // =========================================================
  // CATEGORY 3: OBJECTS & EVERYDAY THINGS (25)
  // =========================================================
  { id: 'knife', categoryId: 'objects', label: 'Knife', difficulty: 'easy', emoji: '🔪', hints: ['Sharp kitchen blade', 'Used for chopping veggies & fruits'] },
  { id: 'spoon', categoryId: 'objects', label: 'Spoon', difficulty: 'easy', emoji: '🥄', hints: ['Round bowl on a handle', 'Used for eating dal, soup & cereal'] },
  { id: 'fork', categoryId: 'objects', label: 'Fork', difficulty: 'easy', emoji: '🍴', hints: ['Has prongs or tines', 'Twirls noodles & picks up salad'] },
  { id: 'chair', categoryId: 'objects', label: 'Chair', difficulty: 'easy', emoji: '🪑', hints: ['Four legs and a backrest', 'You sit on it at a desk or dining table'] },
  { id: 'table', categoryId: 'objects', label: 'Table', difficulty: 'easy', emoji: '🪵', hints: ['Flat top surface on legs', 'Holds dinner plates or laptops'] },
  { id: 'mobile-phone', categoryId: 'objects', label: 'Mobile Phone', difficulty: 'easy', emoji: '📱', hints: ['Right on your forehead right now!', 'Calls, texts, reels & selfies'] },
  { id: 'laptop', categoryId: 'objects', label: 'Laptop', difficulty: 'easy', emoji: '💻', hints: ['Folding portable computer', 'Has a keyboard, trackpad & screen'] },
  { id: 'sunglasses', categoryId: 'objects', label: 'Sunglasses', difficulty: 'easy', emoji: '🕶️', hints: ['Shades for bright sunny days', 'Bollywood hero swag accessory'] },
  { id: 'watch', categoryId: 'objects', label: 'Watch', difficulty: 'easy', emoji: '⌚', hints: ['Worn on your wrist', 'Tells time — tick-tock or smart!'] },
  { id: 'umbrella', categoryId: 'objects', label: 'Umbrella', difficulty: 'easy', emoji: '☂️', hints: ['Protects you from monsoon rain or sun', 'Opens wide like a canopy'] },
  { id: 'toothbrush', categoryId: 'objects', label: 'Toothbrush', difficulty: 'easy', emoji: '🪥', hints: ['Tiny bristles on a stick', 'Used twice a day with paste'] },
  { id: 'mirror', categoryId: 'objects', label: 'Mirror', difficulty: 'easy', emoji: '🪞', hints: ['Shows your reflection', 'Check your hair before stepping out'] },
  { id: 'water-bottle', categoryId: 'objects', label: 'Water Bottle', difficulty: 'easy', emoji: '🧴', hints: ['Carries hydration everywhere', 'Unscrew the cap & take a sip'] },
  { id: 'scissors', categoryId: 'objects', label: 'Scissors', difficulty: 'easy', emoji: '✂️', hints: ['Two crossing blades with finger loops', 'Snip-snip paper or gift ribbons'] },
  { id: 'camera', categoryId: 'objects', label: 'Camera', difficulty: 'easy', emoji: '📷', hints: ['Click & flash!', 'Captures photos and memories'] },
  { id: 'pressure-cooker', categoryId: 'objects', label: 'Pressure Cooker', difficulty: 'medium', emoji: '🍲', hints: ['Every Indian mom’s kitchen MVP', 'Goes "Seeti!" — whistle whistle!'] },
  { id: 'television', categoryId: 'objects', label: 'Television', difficulty: 'easy', emoji: '📺', hints: ['Big living-room screen', 'Binge cricket matches & movies'] },
  { id: 'headphones', categoryId: 'objects', label: 'Headphones', difficulty: 'easy', emoji: '🎧', hints: ['Sit over your ears', 'Blast Bollywood beats privately'] },
  { id: 'pillow', categoryId: 'objects', label: 'Pillow', difficulty: 'easy', emoji: '🛏️', hints: ['Soft cushion under your head', 'Great for sleep & pillow fights'] },
  { id: 'shoes', categoryId: 'objects', label: 'Shoes', difficulty: 'easy', emoji: '👟', hints: ['Worn in pairs on your feet', 'Tie the laces before running'] },
  { id: 'handbag', categoryId: 'objects', label: 'Handbag', difficulty: 'easy', emoji: '👜', hints: ['Carry wallet, phone & lipstick', 'Has a shoulder strap or handles'] },
  { id: 'keys', categoryId: 'objects', label: 'Keys', difficulty: 'easy', emoji: '🔑', hints: ['Jingle on a ring', 'Unlock your front door or scooter'] },
  { id: 'remote-control', categoryId: 'objects', label: 'Remote Control', difficulty: 'medium', emoji: '🎮', hints: ['Always lost in the sofa cushions', 'Changes TV channels & volume'] },
  { id: 'iron', categoryId: 'objects', label: 'Iron', difficulty: 'medium', emoji: '🧺', hints: ['Gets super hot with steam', 'Presses wrinkles out of clothes'] },
  { id: 'fan', categoryId: 'objects', label: 'Fan', difficulty: 'easy', emoji: '🌀', hints: ['Spins on the ceiling or table', 'Lifesaver in Indian summers!'] },

  // =========================================================
  // CATEGORY 4: FRUITS (20)
  // =========================================================
  { id: 'mango', categoryId: 'fruits', label: 'Mango', difficulty: 'easy', emoji: '🥭', hints: ['King of Fruits in India', 'Alphonso, Kesar & Dasheri'] },
  { id: 'apple', categoryId: 'fruits', label: 'Apple', difficulty: 'easy', emoji: '🍎', hints: ['One a day keeps the doctor away', 'Crisp red or green crunch'] },
  { id: 'banana', categoryId: 'fruits', label: 'Banana', difficulty: 'easy', emoji: '🍌', hints: ['Yellow curved peel', 'Monkeys’ absolute favourite snack'] },
  { id: 'orange', categoryId: 'fruits', label: 'Orange', difficulty: 'easy', emoji: '🍊', hints: ['Juicy citrus named after its colour', 'Packed with Vitamin C'] },
  { id: 'watermelon', categoryId: 'fruits', label: 'Watermelon', difficulty: 'easy', emoji: '🍉', hints: ['Green outside, juicy red inside', 'Ultimate summer picnic fruit'] },
  { id: 'grapes', categoryId: 'fruits', label: 'Grapes', difficulty: 'easy', emoji: '🍇', hints: ['Grow in cute little bunches', 'Green or purple — also make raisins'] },
  { id: 'pineapple', categoryId: 'fruits', label: 'Pineapple', difficulty: 'easy', emoji: '🍍', hints: ['Spiky crown on top', 'Sweet & tangy golden rings'] },
  { id: 'papaya', categoryId: 'fruits', label: 'Papaya', difficulty: 'easy', emoji: '🍈', hints: ['Soft orange flesh', 'Dozens of tiny black seeds inside'] },
  { id: 'strawberry', categoryId: 'fruits', label: 'Strawberry', difficulty: 'easy', emoji: '🍓', hints: ['Bright red heart shape', 'Seeds on the outside, leafy green hat'] },
  { id: 'guava', categoryId: 'fruits', label: 'Guava', difficulty: 'medium', emoji: '🍐', hints: ['Amrood — yum with chaat masala!', 'Green skin, white or pink crunch'] },
  { id: 'pomegranate', categoryId: 'fruits', label: 'Pomegranate', difficulty: 'easy', emoji: '❤️', hints: ['Anaar — hundreds of ruby jewels', 'Takes patience to peel'] },
  { id: 'kiwi', categoryId: 'fruits', label: 'Kiwi', difficulty: 'medium', emoji: '🥝', hints: ['Fuzzy brown peel outside', 'Bright emerald green with black specks'] },
  { id: 'coconut', categoryId: 'fruits', label: 'Coconut', difficulty: 'easy', emoji: '🥥', hints: ['Nariyal — sip cool water with a straw', 'Hard shell, white flesh inside'] },
  { id: 'dragon-fruit', categoryId: 'fruits', label: 'Dragon Fruit', difficulty: 'hard', emoji: '🐉', hints: ['Bright magenta scaly skin', 'White or pink speckled flesh'] },
  { id: 'chikoo', categoryId: 'fruits', label: 'Chikoo', difficulty: 'medium', emoji: '🥔', hints: ['Brown sweet Indian favourite', 'Super famous in milkshakes!'] },
  { id: 'lychee', categoryId: 'fruits', label: 'Lychee', difficulty: 'medium', emoji: '🍒', hints: ['Bumpy pink shell', 'Sweet translucent white juicy orb'] },
  { id: 'jackfruit', categoryId: 'fruits', label: 'Jackfruit', difficulty: 'hard', emoji: '🍈', hints: ['Kathal — world’s largest tree fruit', 'Spiky green giant with sticky pods'] },
  { id: 'peach', categoryId: 'fruits', label: 'Peach', difficulty: 'medium', emoji: '🍑', hints: ['Soft velvety blush skin', 'Sweet juicy summer stone fruit'] },
  { id: 'pear', categoryId: 'fruits', label: 'Pear', difficulty: 'medium', emoji: '🍐', hints: ['Bell-shaped sweet green fruit', 'Nashpati in Hindi'] },
  { id: 'muskmelon', categoryId: 'fruits', label: 'Muskmelon', difficulty: 'medium', emoji: '🍈', hints: ['Kharbuja — netted skin', 'Sweet fragrant summer melon'] },

  // =========================================================
  // CATEGORY 5: DRY FRUITS & NUTS (14)
  // =========================================================
  { id: 'almond', categoryId: 'dryfruits', label: 'Almond', difficulty: 'easy', emoji: '🌰', hints: ['Badam — soaked overnight for memory', 'Teardrop brown nut'] },
  { id: 'cashew', categoryId: 'dryfruits', label: 'Cashew', difficulty: 'easy', emoji: '🥜', hints: ['Kaju — star of Kaju Katli!', 'Creamy C-shaped crescent nut'] },
  { id: 'pistachio', categoryId: 'dryfruits', label: 'Pistachio', difficulty: 'easy', emoji: '💚', hints: ['Pista — green inside a split shell', 'Famous kulfi & mithai topping'] },
  { id: 'walnut', categoryId: 'dryfruits', label: 'Walnut', difficulty: 'easy', emoji: '🧠', hints: ['Akhrot — looks just like a tiny brain!', 'Hard round wrinkled shell'] },
  { id: 'raisins', categoryId: 'dryfruits', label: 'Raisins', difficulty: 'easy', emoji: '🍇', hints: ['Kishmish — sweet dried grapes', 'Always hiding inside kheer & halwa'] },
  { id: 'dates', categoryId: 'dryfruits', label: 'Dates', difficulty: 'easy', emoji: '🌴', hints: ['Khajoor — chewy caramel sweetness', 'Grows on desert palm trees'] },
  { id: 'fig', categoryId: 'dryfruits', label: 'Fig', difficulty: 'medium', emoji: '🟤', hints: ['Anjeer — tiny crunchy seeds inside', 'Often strung in dry-fruit rings'] },
  { id: 'apricot', categoryId: 'dryfruits', label: 'Apricot', difficulty: 'medium', emoji: '🟠', hints: ['Khubani — sweet chewy orange jewel', 'Famous Hyderabadi dessert fruit'] },
  { id: 'makhana', categoryId: 'dryfruits', label: 'Makhana', difficulty: 'medium', emoji: '🍿', hints: ['Fox nuts / lotus seeds', 'Crunchy roasted healthy Indian snack'] },
  { id: 'peanuts', categoryId: 'dryfruits', label: 'Peanuts', difficulty: 'easy', emoji: '🥜', hints: ['Moongfali — time-pass winter snack!', 'Also makes peanut butter & chikki'] },
  { id: 'hazelnuts', categoryId: 'dryfruits', label: 'Hazelnuts', difficulty: 'hard', emoji: '🍫', hints: ['Paired with chocolate in Nutella', 'Smooth round brown nut'] },
  { id: 'dry-coconut', categoryId: 'dryfruits', label: 'Dry Coconut', difficulty: 'medium', emoji: '🥥', hints: ['Kopra / sukha nariyal', 'Grated in modaks, laddoos & chutneys'] },
  { id: 'brazil-nuts', categoryId: 'dryfruits', label: 'Brazil Nuts', difficulty: 'hard', emoji: '🌰', hints: ['Giant creamy crescent-shaped nut', 'Named after a South American country'] },
  { id: 'pine-nuts', categoryId: 'dryfruits', label: 'Pine Nuts', difficulty: 'hard', emoji: '🌲', hints: ['Chilgoza — tiny buttery seeds', 'Used in classic green pesto sauce'] },

  // =========================================================
  // CATEGORY 6: BEAUTY & MAKEUP PRODUCTS (20)
  // =========================================================
  { id: 'lipstick', categoryId: 'beauty', label: 'Lipstick', difficulty: 'easy', emoji: '💄', hints: ['Twist-up tube of bold colour', 'Red, nude or pink pout'] },
  { id: 'foundation', categoryId: 'beauty', label: 'Foundation', difficulty: 'medium', emoji: '🧴', hints: ['Liquid or cream base layer', 'Evens out skin tone before makeup'] },
  { id: 'kajal', categoryId: 'beauty', label: 'Kajal', difficulty: 'easy', emoji: '👁️', hints: ['Smudge-proof dark eye pencil', 'Desi everyday staple — "nazar na lage"'] },
  { id: 'mascara', categoryId: 'beauty', label: 'Mascara', difficulty: 'easy', emoji: '✨', hints: ['Tiny spiky wand inside a tube', 'Lifts & thickens your eyelashes'] },
  { id: 'nail-polish', categoryId: 'beauty', label: 'Nail Polish', difficulty: 'easy', emoji: '💅', hints: ['Tiny brush in a glass bottle', 'Paints fingertips glossy or glittery'] },
  { id: 'face-cream', categoryId: 'beauty', label: 'Face Cream', difficulty: 'easy', emoji: '🫙', hints: ['Scoop gently & rub on cheeks', 'Keeps skin soft and glowing'] },
  { id: 'perfume', categoryId: 'beauty', label: 'Perfume', difficulty: 'easy', emoji: '🌸', hints: ['Spritz on neck & wrists', 'Fancy glass bottle that smells amazing'] },
  { id: 'hair-dryer', categoryId: 'beauty', label: 'Hair Dryer', difficulty: 'easy', emoji: '💨', hints: ['Noisy blow-dryer gun', 'Turns wet hair dry & bouncy'] },
  { id: 'makeup-brush', categoryId: 'beauty', label: 'Makeup Brush', difficulty: 'easy', emoji: '🖌️', hints: ['Fluffy soft bristles on a handle', 'Blends blush, powder or eyeshadow'] },
  { id: 'compact-powder', categoryId: 'beauty', label: 'Compact Powder', difficulty: 'medium', emoji: '🪞', hints: ['Pocket case with mirror & puff', 'Dabs away shiny oily skin'] },
  { id: 'face-mask', categoryId: 'beauty', label: 'Face Mask', difficulty: 'easy', emoji: '🧖', hints: ['Relaxing sheet or clay treatment', 'Spa night selfie classic!'] },
  { id: 'sunscreen', categoryId: 'beauty', label: 'Sunscreen', difficulty: 'easy', emoji: '☀️', hints: ['SPF 50 sun shield!', 'Wear daily outdoors to prevent tanning'] },
  { id: 'eyeliner', categoryId: 'beauty', label: 'Eyeliner', difficulty: 'medium', emoji: '🦅', hints: ['Creates the iconic sharp wing', 'Steady hand required!'] },
  { id: 'blush', categoryId: 'beauty', label: 'Blush', difficulty: 'medium', emoji: '🌸', hints: ['Rosy pink or peach cheek tint', 'Gives an instant healthy glow'] },
  { id: 'highlighter', categoryId: 'beauty', label: 'Highlighter', difficulty: 'hard', emoji: '🌟', hints: ['Shimmery sparkle on cheekbones', 'Catches the camera flash!'] },
  { id: 'shampoo', categoryId: 'beauty', label: 'Shampoo', difficulty: 'easy', emoji: '🧴', hints: ['Foamy lather in the shower', 'Washes dirt & oil from hair'] },
  { id: 'hair-straightener', categoryId: 'beauty', label: 'Hair Straightener', difficulty: 'medium', emoji: '🔥', hints: ['Heated flat clamping plates', 'Turns curls sleek and silky'] },
  { id: 'moisturiser', categoryId: 'beauty', label: 'Moisturiser', difficulty: 'medium', emoji: '💧', hints: ['Hydrating daily lotion', 'Saves dry winter skin'] },
  { id: 'lip-balm', categoryId: 'beauty', label: 'Lip Balm', difficulty: 'easy', emoji: '💋', hints: ['Tinted or minty pocket essential', 'Heals dry chapped lips'] },
  { id: 'face-wash', categoryId: 'beauty', label: 'Face Wash', difficulty: 'easy', emoji: '🫧', hints: ['Foaming tube by the bathroom sink', 'Splash, scrub & rinse morning and night'] },
];
