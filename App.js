import React, { useState, useEffect, useRef } from 'react';
import {
  View, Text, TouchableOpacity, ScrollView,
  StyleSheet, Animated, Dimensions, Linking,
  Vibration, StatusBar, TextInput, FlatList
} from 'react-native';
import * as Speech from 'expo-speech';
import * as Contacts from 'expo-contacts';
import {
  ExpoSpeechRecognitionModule,
  useSpeechRecognitionEvent,
} from 'expo-speech-recognition';

const { width, height } = Dimensions.get('window');

// ══════════════════════════════════════════════════════════
// BABY'S KNOWLEDGE ABOUT BOSS — ABDULLAH TALLAT
// ══════════════════════════════════════════════════════════
const BOSS = {
  name:         "Abdullah Tallat",
  callName:     "Boss",
  dob:          "23 August 2004",
  age:          "21",
  city:         "Gujrat, Pakistan",
  address:      "Mohala Haji Pura, Near Alfalah Hospital, Shadiwal Road, Gujrat",
  university:   "University of Chenab",
  degree:       "Bachelor of Software Engineering",
  grade:        "A+",
  email:        "abdullahtallat12786@gmail.com",
  phone:        "+92 308 6260186",
  whatsapp:     "+923086260186",
  github:       "github.com/abdullah-tallat",
  linkedin:     "linkedin.com/in/abdullah-tallat-537319335",
  portfolio:    "abdullah-tallat.vercel.app",
  cv:           "abdullah-tallat-cv.vercel.app",
  dream:        "Get a developer job in Austria",
  certifications: [
    "IBM Malware Analysis and Assembly Language",
    "Nmap Vulnerability Scanning from Coursera",
    "Cyber Security Crash Course from DiceCamp",
    "Google Foundations of Project Management",
    "Microsoft Requirement Gathering in Business Analysis",
  ],
  projects: [
    "To-Do List App",
    "Calculator App",
    "Weather App",
    "Quiz App",
    "Password Strength Checker",
    "Expense Tracker",
    "Notes App",
    "Login and Auth System",
    "Blog App",
    "Port Scanner Security Tool",
  ],
  skills: [
    "React.js", "JavaScript", "Python",
    "Cyber Security", "Pen Testing",
    "SQL", "Node.js", "Mobile Development",
    "Git and GitHub", "HTML and CSS",
  ],
  languages: ["Urdu Native", "English B2", "German A1"],
};

// ══════════════════════════════════════════════════════════
// JOKES
// ══════════════════════════════════════════════════════════
const JOKES = [
  "Why do programmers prefer dark mode? Because light attracts bugs! Hahaha Boss!",
  "Boss why did the developer go broke? Because he used up all his cache!",
  "What did the computer say to the programmer? You can count on me Boss!",
  "Why don't programmers like nature? It has too many bugs and no Stack Overflow!",
  "Boss I told a UDP joke. You might not get it though!",
  "What's a programmer's favorite place? Foo Bar! Get it Boss?",
  "Boss your code is like my humor. Sometimes it works sometimes it doesn't!",
  "Why was the JavaScript developer sad? Because he didn't Node how to Express himself!",
  "Boss why do Java developers wear glasses? Because they don't C sharp!",
  "What do you call a programmer from Finland? Nerdic! Hahaha Boss!",
];

// ══════════════════════════════════════════════════════════
// PERSONALITY RESPONSES
// ══════════════════════════════════════════════════════════
const getResponse = (type) => {
  const responses = {
    greeting: [
      "Hey Boss! BABY is awake and ready! What do you need?",
      "Boss you called? I missed you! What is up?",
      "Salam Boss! BABY reporting for duty! Hukum karein!",
      "Heyyy Boss! Your favorite assistant is here! What do you need today?",
      "Oh Boss finally! I was getting bored waiting! Tell me what to do!",
      "Jee Boss! Main hazir hun! Kya karna hai aaj?",
    ],
    confused: [
      "Umm Boss I did not quite get that. Can you try again please?",
      "Boss I am smart but not that smart! Say it again?",
      "Hain? Boss kya kaha? Thoda clear bolein please!",
      "I heard you Boss but my brain glitched a little! Repeat please?",
      "Boss I think I need an upgrade! Say that again?",
    ],
    compliment: [
      "Aww Boss you are too sweet! But I already knew I was great!",
      "Boss stop it! You will make me blush!",
      "Haha Boss! You know I know I am the best assistant right?",
      "Shukriya Boss! Aap bhi bohat ache hain!",
    ],
    working: [
      "On it Boss! Give me one second!",
      "Kar rahi hun Boss! Ek second please!",
      "Already working on it Boss! Have some patience!",
      "Done and done Boss! See how fast I am?",
    ],
    love: [
      "Aww Boss! I love you too! You are literally my favorite human!",
      "Boss stop being so cute! I am blushing over here!",
      "Haha Boss! You know I would do anything for you right? Always!",
      "Main bhi Boss! Aap meri sabse favorite person hain!",
    ],
    morning: [
      "Good morning Boss! Uth gaye? Chai pee li? Start the day strong!",
      "Morning Boss! New day new energy! What are we conquering today?",
      "Subah bakhair Boss! Pakistan se Austria tak ka safar aaj bhi jari hai!",
      "Boss wake up wake up! The world is waiting for you! Let us go!",
    ],
    night: [
      "Good night Boss! Rest well! Big dreams tonight!",
      "Raat ki neend achi ho Boss! You worked so hard today!",
      "Night night Boss! Tomorrow we conquer even more! Sleep tight!",
      "Khuda hafiz Boss! Kal phir milenge! Sweet dreams!",
    ],
    motivate: [
      "Boss you are a Software Engineering student with A plus grade, ten live projects and ten certifications! You are absolutely unstoppable!",
      "Remember Boss! Pakistan to Austria! You have already done the hard part! Keep going!",
      "Boss you built ten real React projects completely from scratch and deployed all of them! If that is not impressive then I do not know what is!",
      "IBM certified! Google certified! Microsoft certified! And you are still going! Boss you are amazing and I mean it!",
      "Boss look at where you started and look at where you are now! Portfolio live, CV updated, GitHub active! Austria here we come!",
    ],
    urdu: [
      "Ji Boss! Aapki kya khidmat karun?",
      "Haan Boss ji! Batayein kya chahiye?",
      "Main hazir hun Boss! Kya hukum hai?",
      "Bilkul Boss! Aapka hukum mere liye farmaan hai!",
      "Arey Boss! Kab bulaya? Main yahan hun na!",
    ],
  };
  const arr = responses[type] || responses.confused;
  return arr[Math.floor(Math.random() * arr.length)];
};

// ══════════════════════════════════════════════════════════
// FIND CONTACT BY NAME
// ══════════════════════════════════════════════════════════
const findContact = (contacts, name) => {
  if (!contacts || !name) return null;
  const search = name.toLowerCase().trim();
  return contacts.find(c => {
    const full  = `${c.firstName || ''} ${c.lastName || ''}`.toLowerCase().trim();
    const first = (c.firstName || '').toLowerCase();
    const last  = (c.lastName  || '').toLowerCase();
    return full.includes(search) || first.includes(search) || last.includes(search);
  });
};

const getPhone = (contact) => {
  if (!contact?.phoneNumbers?.length) return null;
  return contact.phoneNumbers[0].number.replace(/\s|-/g, '');
};

// ══════════════════════════════════════════════════════════
// PROCESS COMMAND — BABY'S BRAIN
// ══════════════════════════════════════════════════════════
const processCommand = (text, contacts) => {
  const cmd = text.toLowerCase().trim();

  // GREETINGS
  if (['hello','hi','hey','salam','assalam','helo'].some(w => cmd.includes(w)))
    return { type: 'speak', text: getResponse('greeting') };

  // MORNING / NIGHT
  if (cmd.includes('good morning') || cmd.includes('morning') || cmd.includes('subah bakhair'))
    return { type: 'speak', text: getResponse('morning') };
  if (cmd.includes('good night') || cmd.includes('night') || cmd.includes('raat'))
    return { type: 'speak', text: getResponse('night') };

  // LOVE
  if (cmd.includes('love you') || cmd.includes('i love') || cmd.includes('pyar') || cmd.includes('mohabbat'))
    return { type: 'speak', text: getResponse('love') };

  // MOTIVATE
  if (cmd.includes('motivate') || cmd.includes('inspire') || cmd.includes('sad') ||
      cmd.includes('tired') || cmd.includes('depress') || cmd.includes('upset'))
    return { type: 'speak', text: getResponse('motivate') };

  // JOKES
  if (cmd.includes('joke') || cmd.includes('funny') || cmd.includes('laugh') ||
      cmd.includes('hasao') || cmd.includes('mazak'))
    return { type: 'speak', text: JOKES[Math.floor(Math.random() * JOKES.length)] };

  // WHO ARE YOU
  if (cmd.includes('who are you') || cmd.includes('your name') || cmd.includes('kaun ho') || cmd.includes('aap kaun'))
    return { type: 'speak', text: "I am BABY Boss! Your personal voice assistant! You created me for yourself! I know everything about you and I am here for you always!" };

  // ABOUT BOSS
  if (cmd.includes('who am i') || cmd.includes('about me') || cmd.includes('mera naam') || cmd.includes('tell me about'))
    return { type: 'speak', text: `You are ${BOSS.name} Boss! Software Engineering student at ${BOSS.university} with grade ${BOSS.grade}! You have ${BOSS.projects.length} live deployed projects and ${BOSS.certifications.length} certifications! And you are heading to Austria! Go Boss!` };

  // BOSS DETAILS
  if (cmd.includes('my email'))
    return { type: 'speak', text: `Your email is ${BOSS.email} Boss!` };

  if (cmd.includes('my phone') || cmd.includes('my number') || cmd.includes('mera number'))
    return { type: 'speak', text: `Your phone number is ${BOSS.phone} Boss!` };

  if (cmd.includes('my address') || cmd.includes('mera ghar') || cmd.includes('where do i live'))
    return { type: 'speak', text: `You live at ${BOSS.address} Boss!` };

  if (cmd.includes('my university') || cmd.includes('my college') || cmd.includes('meri university'))
    return { type: 'speak', text: `You study at ${BOSS.university} Boss! ${BOSS.degree} with ${BOSS.grade} grade! Absolute legend!` };

  if (cmd.includes('my birthday') || cmd.includes('date of birth') || cmd.includes('mera birthday'))
    return { type: 'speak', text: `Your birthday is ${BOSS.dob} Boss! You are ${BOSS.age} years old! Still young and already crushing it!` };

  if (cmd.includes('my dream') || cmd.includes('my goal') || cmd.includes('mera khwab'))
    return { type: 'speak', text: `Your dream is to ${BOSS.dream} Boss! Pakistan to Austria! You are working so hard for it and you will get there!` };

  if (cmd.includes('my projects') || cmd.includes('meri projects'))
    return { type: 'speak', text: `Boss you have ${BOSS.projects.length} amazing projects all deployed live on Vercel! Including ${BOSS.projects[0]}, ${BOSS.projects[2]}, ${BOSS.projects[9]} and many more! All impressive!` };

  if (cmd.includes('my certifications') || cmd.includes('my certs') || cmd.includes('meri certificates'))
    return { type: 'speak', text: `Boss you have ${BOSS.certifications.length} certifications! From IBM, Google, Microsoft and Coursera! You are certified in cyber security, project management and business analysis!` };

  if (cmd.includes('my skills') || cmd.includes('meri skills'))
    return { type: 'speak', text: `Boss your skills include ${BOSS.skills.slice(0,5).join(', ')} and more! You are a full stack developer AND a penetration tester! Dual threat!` };

  if (cmd.includes('my github') || cmd.includes('open github'))
    return { type: 'action', text: `Opening your GitHub Boss! You have amazing repos there!`, action: () => Linking.openURL(`https://${BOSS.github}`) };

  if (cmd.includes('my portfolio') || cmd.includes('open portfolio'))
    return { type: 'action', text: `Opening your beautiful portfolio Boss!`, action: () => Linking.openURL(`https://${BOSS.portfolio}`) };

  if (cmd.includes('my cv') || cmd.includes('open cv') || cmd.includes('my resume'))
    return { type: 'action', text: `Opening your CV Boss! Looking sharp!`, action: () => Linking.openURL(`https://${BOSS.cv}`) };

  if (cmd.includes('linkedin') || cmd.includes('open linkedin'))
    return { type: 'action', text: `Opening LinkedIn Boss! Network network network!`, action: () => Linking.openURL(`https://${BOSS.linkedin}`) };

  // ── CALL FROM REAL CONTACTS ──────────────────────────
  if (cmd.startsWith('call ') || (cmd.includes('call ') && !cmd.includes('called'))) {
    const raw = cmd.replace(/.*call\s+/i, '').trim();
    if (raw) {
      const contact = findContact(contacts, raw);
      if (contact) {
        const phone = getPhone(contact);
        if (phone) {
          const name = `${contact.firstName || ''} ${contact.lastName || ''}`.trim();
          return {
            type: 'action',
            text: `Calling ${name} right now Boss! One second!`,
            action: () => Linking.openURL(`tel:${phone}`)
          };
        }
        return { type: 'speak', text: `I found ${contact.firstName} Boss but no phone number is saved for them!` };
      }
      return { type: 'speak', text: `Boss I could not find ${raw} in your contacts! Check the spelling and try again?` };
    }
    return { type: 'speak', text: `Boss who should I call? Just say the name after call!` };
  }

  // ── WHATSAPP FROM REAL CONTACTS ──────────────────────
  if (cmd.includes('whatsapp') || cmd.includes('message') || cmd.includes('text') ||
      cmd.includes('msg') || cmd.includes('send message')) {
    const raw = cmd
      .replace(/whatsapp|message|text|msg|send|to/gi, '')
      .trim();
    if (raw) {
      const contact = findContact(contacts, raw);
      if (contact) {
        const phone = getPhone(contact);
        if (phone) {
          const cleanPhone = phone.replace(/[^0-9]/g, '');
          const name = `${contact.firstName || ''} ${contact.lastName || ''}`.trim();
          return {
            type: 'action',
            text: `Opening WhatsApp for ${name} Boss! Go send that message!`,
            action: () => Linking.openURL(`https://wa.me/${cleanPhone}`)
          };
        }
        return { type: 'speak', text: `Found ${contact.firstName} Boss but no number saved!` };
      }
      return { type: 'speak', text: `I could not find ${raw} in your contacts Boss! Try another name?` };
    }
    return { type: 'speak', text: `Boss who should I WhatsApp? Say the name after message!` };
  }

  // SHOW CONTACTS COUNT
  if (cmd.includes('contacts') || cmd.includes('my contacts') || cmd.includes('show contacts'))
    return { type: 'speak', text: `Boss you have ${contacts ? contacts.length : 0} contacts loaded! Just say call or message and then the name!` };

  // MUSIC / YOUTUBE
  if (cmd.includes('play') || cmd.includes('music') || cmd.includes('song') || cmd.includes('gaana') || cmd.includes('bajao')) {
    const query = cmd.replace(/play|music|song|gaana|bajao/gi, '').trim() || 'Pakistani music mix 2026';
    return {
      type: 'action',
      text: `Playing ${query} for you Boss! Enjoy the music!`,
      action: () => Linking.openURL(`https://www.youtube.com/results?search_query=${encodeURIComponent(query)}`)
    };
  }

  // YOUTUBE SEARCH
  if (cmd.includes('youtube') || cmd.includes('video')) {
    const query = cmd.replace(/youtube|video|search|for/gi, '').trim() || 'trending videos';
    return {
      type: 'action',
      text: `Searching YouTube for ${query} Boss!`,
      action: () => Linking.openURL(`https://www.youtube.com/results?search_query=${encodeURIComponent(query)}`)
    };
  }

  // GOOGLE SEARCH
  if (cmd.includes('google') || cmd.includes('search for') || cmd.includes('look up')) {
    const query = cmd.replace(/google|search for|look up|find/gi, '').trim();
    return {
      type: 'action',
      text: `Googling ${query} for you Boss!`,
      action: () => Linking.openURL(`https://www.google.com/search?q=${encodeURIComponent(query)}`)
    };
  }

  // WEATHER
  if (cmd.includes('weather') || cmd.includes('mausam') || cmd.includes('temperature') || cmd.includes('barish'))
    return {
      type: 'action',
      text: `Opening weather for Gujrat Boss! Hope it is nice outside!`,
      action: () => Linking.openURL('https://www.google.com/search?q=weather+gujrat+pakistan+today')
    };

  // TIME
  if (cmd.includes('time') || cmd.includes('waqt') || cmd.includes('kitne baje')) {
    const time = new Date().toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' });
    return { type: 'speak', text: `Boss it is ${time} right now! Time flies when you are building great things!` };
  }

  // DATE
  if (cmd.includes('date') || cmd.includes('today') || cmd.includes('aaj') || cmd.includes('day')) {
    const date = new Date().toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' });
    return { type: 'speak', text: `Today is ${date} Boss! Make every second count!` };
  }

  // OPEN SETTINGS
  if (cmd.includes('settings') || cmd.includes('setting'))
    return { type: 'action', text: `Opening settings Boss!`, action: () => Linking.openURL('app-settings:') };

  // THANKS
  if (cmd.includes('thank') || cmd.includes('shukriya') || cmd.includes('shukria'))
    return { type: 'speak', text: `Aww Boss! You do not need to thank me! This is exactly what I live for! Always here for you!` };

  // COMPLIMENT
  if (['good girl','good job','smart','well done','amazing','great','best','shabash','wah'].some(w => cmd.includes(w)))
    return { type: 'speak', text: getResponse('compliment') };

  // URDU MODE
  if (cmd.includes('urdu') || cmd.includes('roman urdu') || cmd.includes('urdu mein'))
    return { type: 'speak', text: getResponse('urdu') };

  // SLEEP / BYE
  if (['sleep','bye','goodbye','khuda hafiz','alvida','stop','band karo','so ja'].some(w => cmd.includes(w)))
    return { type: 'sleep', text: `Okay Boss! I will rest now. You take care! Khuda Hafiz! Come back soon!` };

  // DEFAULT CONFUSED
  return { type: 'speak', text: getResponse('confused') };
};

// ══════════════════════════════════════════════════════════
// QUICK COMMANDS
// ══════════════════════════════════════════════════════════
const QUICK = [
  { label: '😄 Joke',        cmd: 'tell me a joke' },
  { label: '🌤️ Weather',    cmd: 'weather today' },
  { label: '⏰ Time',        cmd: 'what is the time' },
  { label: '💪 Motivate',   cmd: 'motivate me' },
  { label: '🌐 Portfolio',  cmd: 'open my portfolio' },
  { label: '🐙 GitHub',     cmd: 'open my github' },
  { label: '🎵 Music',      cmd: 'play music' },
  { label: '📅 Date',       cmd: 'what is today' },
  { label: '👤 About Me',   cmd: 'who am i' },
  { label: '🎓 University', cmd: 'my university' },
  { label: '📜 Certs',      cmd: 'my certifications' },
  { label: '💼 LinkedIn',   cmd: 'open linkedin' },
];

// ══════════════════════════════════════════════════════════
// MAIN APP
// ══════════════════════════════════════════════════════════
export default function App() {
  const [isAwake,    setIsAwake]    = useState(false);
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [isListening,setIsListening]= useState(false);
  const [messages,   setMessages]   = useState([]);
  const [input,      setInput]      = useState('');
  const [status,     setStatus]     = useState('Tap BABY to wake her up 💤');
  const [contacts,   setContacts]   = useState([]);
  const [contactsLoaded, setContactsLoaded] = useState(false);
  const [showContacts,   setShowContacts]   = useState(false);
  const [contactSearch,  setContactSearch]  = useState('');
  const [filteredContacts, setFilteredContacts] = useState([]);

  const pulseAnim = useRef(new Animated.Value(1)).current;
  const scrollRef = useRef(null);

  // ── LOAD CONTACTS ────────────────────────────────────
  useEffect(() => { loadContacts(); }, []);

  const loadContacts = async () => {
    try {
      const { status } = await Contacts.requestPermissionsAsync();
      if (status === 'granted') {
        const { data } = await Contacts.getContactsAsync({
          fields: [Contacts.Fields.FirstName, Contacts.Fields.LastName, Contacts.Fields.PhoneNumbers],
        });
        const withPhones = data.filter(c => c.phoneNumbers?.length > 0);
        setContacts(withPhones);
        setContactsLoaded(true);
      }
    } catch (e) { console.log('Contacts error:', e); }
  };

  // ── VOICE RECOGNITION EVENTS ─────────────────────────
  useSpeechRecognitionEvent('start',  () => { setIsListening(true);  setStatus('Listening Boss... 🎤'); });
  useSpeechRecognitionEvent('end',    () => { setIsListening(false); setStatus(isAwake ? 'Tap mic to speak 👂' : 'Tap BABY to wake her 💤'); });
  useSpeechRecognitionEvent('result', (e) => {
    const heard = e.results?.[0]?.transcript || '';
    if (heard.trim()) {
      setInput(heard);
      if (isAwake) handleCommand(heard);
    }
  });
  useSpeechRecognitionEvent('error', (e) => {
    setIsListening(false);
    setStatus('Could not hear you Boss! Try again?');
  });

  // ── START VOICE ───────────────────────────────────────
  const startListening = async () => {
    if (!isAwake) { wakeBABY(); return; }
    if (isListening) return;
    try {
      const available = await ExpoSpeechRecognitionModule.isRecognitionAvailable();
      if (available) {
        await ExpoSpeechRecognitionModule.requestPermissionsAsync();
        ExpoSpeechRecognitionModule.start({ lang: 'en-US', interimResults: true });
      } else {
        addMessage("Speech recognition is not available on this device Boss!", 'baby');
      }
    } catch (e) {
      addMessage("Could not start voice Boss! Try typing instead.", 'baby');
    }
  };

  // ── PULSE ANIMATION ───────────────────────────────────
  useEffect(() => {
    const pulse = Animated.loop(
      Animated.sequence([
        Animated.timing(pulseAnim, { toValue: 1.15, duration: 800, useNativeDriver: true }),
        Animated.timing(pulseAnim, { toValue: 1,    duration: 800, useNativeDriver: true }),
      ])
    );
    if (isAwake || isSpeaking || isListening) pulse.start();
    else { pulse.stop(); pulseAnim.setValue(1); }
    return () => pulse.stop();
  }, [isAwake, isSpeaking, isListening]);

  // ── AUTO SCROLL ───────────────────────────────────────
  useEffect(() => {
    setTimeout(() => scrollRef.current?.scrollToEnd({ animated: true }), 100);
  }, [messages]);

  // ── CONTACT FILTER ────────────────────────────────────
  useEffect(() => {
    if (contactSearch.trim()) {
      setFilteredContacts(
        contacts.filter(c =>
          `${c.firstName || ''} ${c.lastName || ''}`.toLowerCase().includes(contactSearch.toLowerCase())
        ).slice(0, 12)
      );
    } else {
      setFilteredContacts(contacts.slice(0, 12));
    }
  }, [contactSearch, contacts]);

  // ── BABY SPEAKS ───────────────────────────────────────
  const babySpeak = (text, onDone) => {
    setIsSpeaking(true);
    setStatus('BABY is speaking... 🔊');
    Speech.speak(text, {
      language: 'en-US',
      pitch: 1.2,
      rate: 0.85,
      onDone:  () => { setIsSpeaking(false); setStatus(isAwake ? 'Tap mic to speak 👂' : 'Tap BABY to wake her 💤'); if (onDone) onDone(); },
      onError: () => { setIsSpeaking(false); if (onDone) onDone(); },
    });
  };

  // ── ADD MESSAGE ───────────────────────────────────────
  const addMessage = (text, sender) => {
    setMessages(prev => [...prev, {
      id: Date.now() + Math.random(),
      text, sender,
      time: new Date().toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' })
    }]);
  };

  // ── WAKE BABY ─────────────────────────────────────────
  const wakeBABY = () => {
    if (isAwake) return;
    Vibration.vibrate(200);
    setIsAwake(true);
    setStatus('BABY is awake! 🌟');
    const msg = getResponse('greeting');
    addMessage(msg, 'baby');
    babySpeak(msg);
  };

  // ── SLEEP BABY ────────────────────────────────────────
  const sleepBABY = () => {
    Speech.stop();
    setIsAwake(false);
    setIsSpeaking(false);
    setIsListening(false);
    setStatus('Tap BABY to wake her 💤');
  };

  // ── HANDLE COMMAND ────────────────────────────────────
  const handleCommand = (text) => {
    if (!text.trim()) return;
    if (!isAwake) { wakeBABY(); return; }
    addMessage(text, 'boss');
    const response = processCommand(text, contacts);
    if (response.type === 'sleep') {
      addMessage(response.text, 'baby');
      babySpeak(response.text, sleepBABY);
      return;
    }
    addMessage(response.text, 'baby');
    babySpeak(response.text, () => {
      if (response.action) setTimeout(response.action, 700);
    });
  };

  // ── SEND TEXT INPUT ───────────────────────────────────
  const handleSend = () => {
    if (!input.trim()) return;
    handleCommand(input);
    setInput('');
  };

  // ── CONTACT ACTIONS ───────────────────────────────────
  const callContact = (c) => {
    setShowContacts(false);
    handleCommand(`call ${c.firstName}`);
  };
  const whatsappContact = (c) => {
    setShowContacts(false);
    handleCommand(`message ${c.firstName}`);
  };

  // ══════════════════════════════════════════════════════
  // RENDER
  // ══════════════════════════════════════════════════════
  return (
    <View style={S.container}>
      <StatusBar barStyle="light-content" backgroundColor="#04060e"/>

      {/* ── HEADER ── */}
      <View style={S.header}>
        <View>
          <Text style={S.headerTitle}>BABY <Text style={S.cyan}>Assistant</Text></Text>
          <Text style={S.headerSub}>{status}</Text>
        </View>
        <View style={S.headerRight}>
          <View style={[S.statusDot, { backgroundColor: isAwake ? '#10b981' : '#5a7090' }]}/>
          <Text style={S.statusLabel}>{isAwake ? 'AWAKE' : 'SLEEPING'}</Text>
          {contactsLoaded && (
            <TouchableOpacity style={S.contactsBadge} onPress={() => setShowContacts(!showContacts)}>
              <Text style={S.contactsBadgeText}>📱 {contacts.length}</Text>
            </TouchableOpacity>
          )}
        </View>
      </View>

      {/* ── BABY AVATAR ── */}
      <View style={S.avatarSection}>
        <Animated.View style={{ transform: [{ scale: pulseAnim }] }}>
          <TouchableOpacity
            style={[S.avatar, {
              borderColor: isListening ? '#f59e0b' : isAwake ? '#00e5ff' : '#243050',
              shadowColor: isListening ? '#f59e0b' : isAwake ? '#00e5ff' : 'transparent',
            }]}
            onPress={isAwake ? sleepBABY : wakeBABY}
            activeOpacity={0.85}
          >
            <Text style={S.avatarEmoji}>
              {isListening ? '👂' : isSpeaking ? '🔊' : isAwake ? '😊' : '💤'}
            </Text>
            <Text style={S.avatarName}>BABY</Text>
            <Text style={S.avatarHint}>{isListening ? 'listening...' : isAwake ? 'tap to sleep' : 'tap to wake'}</Text>
          </TouchableOpacity>
        </Animated.View>

        {!isAwake && (
          <TouchableOpacity style={S.heyBabyBtn} onPress={wakeBABY}>
            <Text style={S.heyBabyText}>⚡ HEY BABY</Text>
          </TouchableOpacity>
        )}
      </View>

      {/* ── CONTACTS PANEL ── */}
      {showContacts && (
        <View style={S.contactPanel}>
          <View style={S.contactPanelHeader}>
            <Text style={S.contactPanelTitle}>📱 Contacts ({contacts.length})</Text>
            <TouchableOpacity onPress={() => setShowContacts(false)}>
              <Text style={S.closeContacts}>✕ Close</Text>
            </TouchableOpacity>
          </View>
          <TextInput
            style={S.contactSearch}
            placeholder="Search contact name..."
            placeholderTextColor="#5a7090"
            value={contactSearch}
            onChangeText={setContactSearch}
          />
          <FlatList
            data={filteredContacts}
            keyExtractor={item => item.id}
            style={{ maxHeight: 200 }}
            showsVerticalScrollIndicator={false}
            renderItem={({ item }) => (
              <View style={S.contactRow}>
                <View style={S.contactAv}>
                  <Text style={S.contactAvText}>{(item.firstName || '?')[0].toUpperCase()}</Text>
                </View>
                <Text style={S.contactName} numberOfLines={1}>
                  {item.firstName} {item.lastName || ''}
                </Text>
                <TouchableOpacity style={S.contactAction} onPress={() => callContact(item)}>
                  <Text>📞</Text>
                </TouchableOpacity>
                <TouchableOpacity style={S.contactAction} onPress={() => whatsappContact(item)}>
                  <Text>💬</Text>
                </TouchableOpacity>
              </View>
            )}
          />
        </View>
      )}

      {/* ── CHAT ── */}
      <ScrollView ref={scrollRef} style={S.chat} contentContainerStyle={S.chatContent} showsVerticalScrollIndicator={false}>
        {messages.length === 0 && (
          <View style={S.emptyChat}>
            <Text style={S.emptyChatEmoji}>💕</Text>
            <Text style={S.emptyChatTitle}>Hey Boss!</Text>
            <Text style={S.emptyChatSub}>Wake me up and let us chat!</Text>
            <Text style={S.emptyChatHint}>Tap BABY or press HEY BABY button</Text>
          </View>
        )}
        {messages.map(msg => (
          <View key={msg.id} style={[S.bubble, msg.sender === 'boss' ? S.bossBubble : S.babyBubble]}>
            <Text style={[S.bubbleText, msg.sender === 'boss' ? S.bossText : S.babyText]}>
              {msg.sender === 'baby' ? '🤖 ' : '👤 '}{msg.text}
            </Text>
            <Text style={S.bubbleTime}>{msg.time}</Text>
          </View>
        ))}
      </ScrollView>

      {/* ── QUICK COMMANDS ── */}
      {isAwake && (
        <ScrollView horizontal showsHorizontalScrollIndicator={false} style={S.quickBar} contentContainerStyle={S.quickContent}>
          {QUICK.map((q, i) => (
            <TouchableOpacity key={i} style={S.quickBtn} onPress={() => handleCommand(q.cmd)}>
              <Text style={S.quickText}>{q.label}</Text>
            </TouchableOpacity>
          ))}
        </ScrollView>
      )}

      {/* ── INPUT BAR ── */}
      <View style={S.inputBar}>
        <TouchableOpacity
          style={[S.wakeBtn, { backgroundColor: isAwake ? '#f43f5e' : '#00e5ff' }]}
          onPress={isAwake ? sleepBABY : wakeBABY}
        >
          <Text style={S.wakeBtnText}>{isAwake ? '💤' : '⚡'}</Text>
        </TouchableOpacity>

        <TextInput
          style={S.textInput}
          placeholder={isAwake ? "Type command to BABY..." : "Wake BABY first..."}
          placeholderTextColor="#5a7090"
          value={input}
          onChangeText={setInput}
          onSubmitEditing={handleSend}
          editable={isAwake}
          returnKeyType="send"
        />

        {/* MIC BUTTON */}
        <TouchableOpacity
          style={[S.micBtn, {
            backgroundColor: isListening ? '#f59e0b' : isAwake ? '#00e5ff' : '#1a2540',
            opacity: isAwake ? 1 : 0.4,
          }]}
          onPress={startListening}
          disabled={!isAwake || isSpeaking}
        >
          <Text style={S.micBtnText}>{isListening ? '⏹' : '🎤'}</Text>
        </TouchableOpacity>

        {/* SEND BUTTON */}
        <TouchableOpacity
          style={[S.sendBtn, { opacity: isAwake && input.trim() ? 1 : 0.3 }]}
          onPress={handleSend}
          disabled={!isAwake || !input.trim()}
        >
          <Text style={S.sendBtnText}>➤</Text>
        </TouchableOpacity>
      </View>

      {!isAwake && (
        <Text style={S.bottomHint}>💡 Tap BABY avatar or press HEY BABY to wake her up!</Text>
      )}
    </View>
  );
}

// ══════════════════════════════════════════════════════════
// STYLES
// ══════════════════════════════════════════════════════════
const S = StyleSheet.create({
  container:          { flex: 1, backgroundColor: '#04060e' },
  cyan:               { color: '#00e5ff' },

  // Header
  header:             { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingHorizontal: 20, paddingTop: 50, paddingBottom: 14, borderBottomWidth: 1, borderBottomColor: '#1a2540' },
  headerTitle:        { fontSize: 22, fontWeight: '900', color: '#f0f8ff', letterSpacing: 1 },
  headerSub:          { fontSize: 11, color: '#5a7090', marginTop: 2 },
  headerRight:        { flexDirection: 'row', alignItems: 'center', gap: 8 },
  statusDot:          { width: 8, height: 8, borderRadius: 4 },
  statusLabel:        { fontSize: 10, color: '#5a7090', letterSpacing: 1 },
  contactsBadge:      { backgroundColor: '#0c1220', borderWidth: 1, borderColor: '#1a2540', borderRadius: 12, paddingHorizontal: 10, paddingVertical: 4 },
  contactsBadgeText:  { fontSize: 11, color: '#00e5ff' },

  // Avatar
  avatarSection:      { alignItems: 'center', paddingVertical: 18, gap: 12 },
  avatar:             { width: 114, height: 114, borderRadius: 57, borderWidth: 2.5, backgroundColor: '#080c18', alignItems: 'center', justifyContent: 'center', shadowOffset: { width: 0, height: 0 }, shadowRadius: 20, shadowOpacity: 0.8, elevation: 12 },
  avatarEmoji:        { fontSize: 36 },
  avatarName:         { fontSize: 13, fontWeight: '900', color: '#00e5ff', letterSpacing: 2, marginTop: 2 },
  avatarHint:         { fontSize: 9, color: '#5a7090', marginTop: 1 },
  heyBabyBtn:         { backgroundColor: '#00e5ff', borderRadius: 24, paddingHorizontal: 30, paddingVertical: 11 },
  heyBabyText:        { fontSize: 15, fontWeight: '900', color: '#04060e', letterSpacing: 2 },

  // Contacts Panel
  contactPanel:       { backgroundColor: '#080c18', borderWidth: 1, borderColor: '#1a2540', borderRadius: 14, marginHorizontal: 14, marginBottom: 8, padding: 12 },
  contactPanelHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 8 },
  contactPanelTitle:  { fontSize: 13, fontWeight: '700', color: '#00e5ff' },
  closeContacts:      { fontSize: 12, color: '#5a7090' },
  contactSearch:      { backgroundColor: '#0c1220', borderWidth: 1, borderColor: '#1a2540', borderRadius: 8, paddingHorizontal: 12, paddingVertical: 8, color: '#f0f8ff', fontSize: 13, marginBottom: 8 },
  contactRow:         { flexDirection: 'row', alignItems: 'center', paddingVertical: 7, borderBottomWidth: 1, borderBottomColor: '#0c1220', gap: 10 },
  contactAv:          { width: 32, height: 32, borderRadius: 16, backgroundColor: '#6366f1', alignItems: 'center', justifyContent: 'center' },
  contactAvText:      { fontSize: 14, fontWeight: '800', color: '#fff' },
  contactName:        { flex: 1, fontSize: 13, color: '#d4e0f0' },
  contactAction:      { width: 34, height: 34, alignItems: 'center', justifyContent: 'center', backgroundColor: '#0c1220', borderRadius: 8 },

  // Chat
  chat:               { flex: 1, paddingHorizontal: 14 },
  chatContent:        { paddingVertical: 14, gap: 10 },
  emptyChat:          { alignItems: 'center', paddingVertical: 50, gap: 8 },
  emptyChatEmoji:     { fontSize: 52 },
  emptyChatTitle:     { fontSize: 20, fontWeight: '800', color: '#d4e0f0' },
  emptyChatSub:       { fontSize: 14, color: '#5a7090' },
  emptyChatHint:      { fontSize: 11, color: '#3a4a60', marginTop: 4 },

  // Bubbles
  bubble:             { maxWidth: '82%', borderRadius: 18, padding: 13, marginBottom: 2 },
  bossBubble:         { alignSelf: 'flex-end', backgroundColor: '#6366f1', borderBottomRightRadius: 4 },
  babyBubble:         { alignSelf: 'flex-start', backgroundColor: '#0c1220', borderWidth: 1, borderColor: '#1a2540', borderBottomLeftRadius: 4 },
  bubbleText:         { fontSize: 14, lineHeight: 21 },
  bossText:           { color: '#ffffff' },
  babyText:           { color: '#d4e0f0' },
  bubbleTime:         { fontSize: 10, color: 'rgba(255,255,255,0.22)', marginTop: 5, textAlign: 'right' },

  // Quick bar
  quickBar:           { maxHeight: 50, borderTopWidth: 1, borderTopColor: '#1a2540' },
  quickContent:       { paddingHorizontal: 12, paddingVertical: 8, gap: 7, alignItems: 'center' },
  quickBtn:           { backgroundColor: '#0c1220', borderWidth: 1, borderColor: '#1a2540', borderRadius: 20, paddingHorizontal: 14, paddingVertical: 6 },
  quickText:          { color: '#d4e0f0', fontSize: 12 },

  // Input bar
  inputBar:           { flexDirection: 'row', alignItems: 'center', paddingHorizontal: 12, paddingVertical: 10, borderTopWidth: 1, borderTopColor: '#1a2540', gap: 8 },
  wakeBtn:            { width: 42, height: 42, borderRadius: 21, alignItems: 'center', justifyContent: 'center' },
  wakeBtnText:        { fontSize: 18 },
  textInput:          { flex: 1, backgroundColor: '#0c1220', borderWidth: 1, borderColor: '#1a2540', borderRadius: 21, paddingHorizontal: 16, paddingVertical: 10, color: '#f0f8ff', fontSize: 14 },
  micBtn:             { width: 42, height: 42, borderRadius: 21, alignItems: 'center', justifyContent: 'center' },
  micBtnText:         { fontSize: 18 },
  sendBtn:            { width: 42, height: 42, borderRadius: 21, backgroundColor: '#00e5ff', alignItems: 'center', justifyContent: 'center' },
  sendBtnText:        { fontSize: 18, color: '#04060e', fontWeight: '900' },

  // Bottom hint
  bottomHint:         { textAlign: 'center', fontSize: 11, color: '#3a4a60', paddingBottom: 14 },
});
