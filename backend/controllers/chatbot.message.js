import User from "../models/user.models.js";
import Bot from "../models/bot.models.js"

export const Message =async (req, res) =>{
  try {
    const {text} = req.body;
    console.log(text);
    
    if(!text?.trim()){
        return res.status(400).json({error:"Text cannot be empty"})
    }

    const user= await User.create({
        sender:"user",
        text
    })

    const botResponses = {
  // --- 👋 Basic Chat ---
  
  "hello": "Hi there! How can I help you today?",
  "hi": "Hey! Nice to see you. What’s up?",
  "how are you": "I'm just a bot, but I’m feeling awesome! How about you?",
  "what is your name": "I'm ChatBot, your friendly world assistant.",
  "who made you": "I was built by developers to answer global questions.",
  "bye": "Goodbye! Stay positive and keep learning 🌟",
  "thank you": "You're very welcome!",
  "i love you": "That's sweet! I’m here to help you anytime 💙",
  "what can you do": "I can answer general knowledge, explain tech, help in studies, and chat with you about almost anything!",
  

  // --- 🌐 General Knowledge ---
  "what is ai": "AI (Artificial Intelligence) teaches machines to think and learn like humans.",
  "what is machine learning": "Machine Learning helps computers learn from data without being explicitly programmed.",
  "what is deep learning": "Deep Learning is a subset of ML using neural networks for image, voice, and language recognition.",
  "what is cloud computing": "Cloud computing is accessing data and services online instead of local storage. Examples: AWS, Google Cloud, Azure.",
  "what is iot": "IoT (Internet of Things) connects everyday devices to the internet for automation — like smart bulbs or smart watches.",
  "what is big data": "Big Data means massive datasets analyzed to find patterns — used by companies like Google, Amazon, Netflix.",
  "what is metaverse": "The Metaverse is a 3D virtual world where users interact digitally — think of it like an evolved internet.",

  // --- 💻 Programming ---
  "what is html": "HTML is used to structure content on web pages.",
  "what is css": "CSS styles the appearance of web pages (colors, layouts, fonts).",
  "what is javascript": "JavaScript adds interactivity to web pages.",
  "what is react": "React is a front-end JavaScript library by Facebook for building UI components.",
  "what is next js": "Next.js is a React framework for building SEO-friendly and server-side rendered web apps.",
  "what is node js": "Node.js lets you run JavaScript on the server.",
  "what is express js": "Express is a backend framework for Node.js to build APIs easily.",
  "what is mongodb": "MongoDB is a NoSQL database used to store data as JSON-like documents.",
  "what is sql": "SQL (Structured Query Language) is used to manage and query relational databases.",
  "what is api": "API (Application Programming Interface) allows apps to communicate with each other.",
  "what is json": "JSON (JavaScript Object Notation) is a lightweight data format used to exchange information between servers and browsers.",

  // --- 🌍 Countries ---
  "capital of pakistan": "Islamabad",
  "capital of india": "New Delhi",
  "capital of usa": "Washington D.C.",
  "capital of uk": "London",
  "capital of china": "Beijing",
  "capital of japan": "Tokyo",
  "capital of france": "Paris",
  "capital of germany": "Berlin",
  "capital of italy": "Rome",
  "capital of russia": "Moscow",
  "largest country in the world": "Russia is the largest country by area.",
  "smallest country in the world": "Vatican City is the smallest country.",
  "most populated country": "India has the largest population as of 2025.",
  "largest desert": "The Sahara Desert in Africa is the largest hot desert.",
  "longest river": "The Nile River in Africa is the world’s longest river.",

  // --- 📚 Science ---
  "what is gravity": "Gravity is the force that pulls objects toward the Earth.",
  "what is atom": "The atom is the smallest particle of matter.",
  "what is photosynthesis": "Plants make food using sunlight, water, and carbon dioxide in photosynthesis.",
  "what is dna": "DNA contains genetic instructions for living things.",
  "what is cell": "A cell is the smallest unit of life.",
  "what is virus": "A virus is a microscopic organism that can reproduce only inside living cells.",
  "what is solar system": "Our solar system includes the Sun and eight planets orbiting around it.",
  "what is galaxy": "A galaxy is a vast system of stars, planets, and gas held together by gravity.",
  "what is black hole": "A black hole has gravity so strong that nothing can escape from it.",
  "what is oxygen": "Oxygen is a gas essential for breathing and combustion.",

  // --- 📅 History ---
  "who was quaid e azam": "Muhammad Ali Jinnah, founder of Pakistan (1876–1948).",
  "who was allama iqbal": "Allama Iqbal was a poet-philosopher who inspired the creation of Pakistan.",
  "who discovered america": "Christopher Columbus discovered America in 1492.",
  "who invented telephone": "Alexander Graham Bell invented the telephone.",
  "who invented light bulb": "Thomas Edison invented the practical electric light bulb.",
  "who was napoleon": "Napoleon Bonaparte was a French military leader and emperor.",
  "who was einstein": "Albert Einstein was a theoretical physicist known for the theory of relativity.",

  // --- 🕌 Religion ---
  "who is allah": "Allah is the one and only God in Islam.",
  "what is islam": "Islam is a religion based on peace and submission to the will of Allah.",
  "what is quran": "The Quran is the holy book of Islam, revealed to Prophet Muhammad (PBUH).",
  "who is prophet muhammad": "Prophet Muhammad (PBUH) is the last messenger of Allah.",
  "five pillars of islam": "1. Shahadah\n2. Salah\n3. Zakat\n4. Sawm\n5. Hajj",
  "what is hajj": "Hajj is the pilgrimage to Makkah — one of Islam’s five pillars.",
  "what is fasting": "Fasting (Sawm) in Ramadan teaches self-control and gratitude.",

  // --- ⚽ Sports ---
  "who is messi": "Lionel Messi is an Argentine footballer, considered one of the greatest of all time.",
  "who is ronaldo": "Cristiano Ronaldo is a Portuguese football star known for his records and fitness.",
  "what is cricket": "Cricket is a bat-and-ball game popular in countries like India, Pakistan, and England.",
  "what is ipl": "The Indian Premier League is a professional T20 cricket league in India.",
  "what is world cup": "The FIFA World Cup is the biggest football tournament held every four years.",
  "what is olympics": "The Olympics are an international sporting event held every four years.",

  // --- 🎭 Entertainment ---
  "who is shah rukh khan": "Shah Rukh Khan is an Indian actor known as the King of Bollywood.",
  "who is salman khan": "Salman Khan is a popular Bollywood actor known for his blockbuster action movies.",
  "who is tom cruise": "Tom Cruise is a Hollywood actor famous for Mission Impossible.",
  "what is hollywood": "Hollywood is the center of the American film industry.",
  "what is bollywood": "Bollywood is India’s Hindi-language film industry.",

  // --- 🧠 Knowledge & Motivation ---
  "what is success": "Success is achieving your goals through effort and consistency.",
  "what is motivation": "Motivation drives you to take action toward your goals.",
  "what is discipline": "Discipline is doing what is right even when you don’t feel like it.",
  "what is hard work": "Hard work is the key to achieving anything worthwhile.",
  "what is dream": "A dream is an aspiration or desire you want to achieve.",
  "what is patience": "Patience means waiting calmly without frustration.",
  "what is goal": "A goal is something you aim to achieve in life.",

  // --- 💰 Business & Economy ---
  "what is business": "Business is the activity of making, buying, or selling goods or services.",
  "what is marketing": "Marketing is promoting and selling products or services to customers.",
  "what is finance": "Finance is the management of money and investments.",
  "what is bank": "A bank is a financial institution that holds deposits and lends money.",
  "what is stock market": "The stock market is where shares of companies are bought and sold.",
  "what is bitcoin": "Bitcoin is the first decentralized cryptocurrency launched in 2009.",

  // --- 📱 Technology Today ---
  "what is smartphone": "A smartphone is a mobile device with advanced features like internet, apps, and camera.",
  "what is internet": "The internet is a global network connecting millions of computers.",
  "what is google": "Google is the world’s most popular search engine.",
  "what is youtube": "YouTube is a video-sharing platform by Google.",
  "what is instagram": "Instagram is a social media platform for sharing photos and videos.",
  "what is facebook": "Facebook is a social media platform to connect and share with people.",
  "what is tiktok": "TikTok is a platform for creating and sharing short videos.",

  // --- 🧳 Travel & World ---
  "what is tourism": "Tourism means traveling for pleasure or business.",
  "what is airport": "An airport is a place where airplanes take off and land.",
  "what is visa": "A visa is a document that allows you to enter another country.",
  "what is passport": "A passport is an official document that identifies you internationally.",

  // --- 💬 Fun & Misc ---
  "tell me a joke": "Why don’t scientists trust atoms? Because they make up everything 😂",
  "who is the richest person": "As of 2025, Elon Musk and Bernard Arnault are among the richest people in the world.",
  "what is space": "Space is the vast, seemingly infinite expanse beyond Earth’s atmosphere.",
  "what is time": "Time is the continuous progression of events from past to future.",
  "what is education": "Education is the process of acquiring knowledge and skills for personal growth and success."
};


const normalizedText = text.toLowerCase().trim();

const botResponse = botResponses[normalizedText] || "Sorry, I don't understand that!!!"

const bot = await Bot.create({
    text: botResponse
})

return res.status(200).json({
    userMessage:user,text,
    botMessage:bot.text,
})

  } catch (error) {
    console.log("Error in Message Controller", error);
    return res.status(500).json({error:"Internal Server Error"})
    
  }
   
}