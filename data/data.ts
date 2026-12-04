export interface Post {
  id: number;
  name: string;
  photo: string;
  title: string;
  subtitle: string;
  content: string;
}

const posts: Post[] = [
  {
    id: 1,
    name: "John Smith",
    photo:
      "https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=1200&q=85",
    title: "Building a Better Future with Technology",
    subtitle: "How thoughtful innovation can improve everyday life.",
    content:
      "Technology is most valuable when it solves real problems and makes everyday life better. From tools that help people stay connected to discoveries that improve health and education, thoughtful innovation can open doors that once seemed out of reach. The challenge is to build with care, keep people at the center, and make progress useful to everyone.",
  },
  {
    id: 2,
    name: "Emma Wilson",
    photo:
      "https://images.unsplash.com/photo-1456513080510-7bf3a84b82f8?auto=format&fit=crop&w=1200&q=85",
    title: "Make Room for Daily Learning",
    subtitle: "Small, consistent steps can lead to meaningful growth.",
    content:
      "Learning does not have to happen all at once. A few pages, a new question, or a short conversation can turn an ordinary day into an opportunity to grow. When curiosity becomes a habit, mistakes feel less like setbacks and more like useful clues. Progress comes from staying open, practicing regularly, and giving new ideas time to take root.",
  },
  {
    id: 3,
    name: "Michael Brown",
    photo:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS4n4Bu5raltzZm5hmiqP6He8jP0A2Rsx6n4aXtDioy9zjMXmfLapzHiVQaAcCEFBE&s=10&ec=122332363",
    title: "The Quiet Work Behind Success",
    subtitle: "Consistency and patience matter more than quick wins.",
    content:
      "Lasting success is rarely the result of one dramatic moment. It is built through steady effort, honest reflection, and the patience to keep going when progress is difficult to see. A clear goal helps, but so does adjusting the plan when circumstances change. Each small step creates experience and confidence for the next one.",
  },
  {
    id: 4,
    name: "Sophia Davis",
    photo:
      "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=1200&q=85",
    title: "What Travel Teaches Us",
    subtitle: "New places invite us to see the familiar differently.",
    content:
      "Travel offers lessons that are difficult to learn from a map alone. A conversation with a local, a meal shared at a small table, or a wrong turn through an unfamiliar street can change how a place feels. Moving beyond familiar routines encourages patience and curiosity, while the memories we bring home often stay with us long after the journey ends.",
  },
  {
    id: 5,
    name: "David Miller",
    photo:
      "https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=1200&q=85",
    title: "Code Is a Tool for Solving Problems",
    subtitle: "Good programming starts with understanding people’s needs.",
    content:
      "Programming is more than writing instructions for a computer. The important work begins by understanding who has a problem, what makes it difficult, and what a useful solution would look like. Clear code helps a team maintain that solution over time, but careful listening and testing are what make it relevant in the first place.",
  },
  {
    id: 6,
    name: "Olivia Taylor",
    photo:
      "https://images.unsplash.com/photo-1470252649378-9c29740c9fa8?auto=format&fit=crop&w=1200&q=85",
    title: "Keep Moving Toward Your Goals",
    subtitle: "Focus grows when goals are broken into manageable steps.",
    content:
      "Big goals can feel distant until they are translated into actions for today. Choosing one manageable step makes it easier to begin, and repeating that effort builds momentum. There will be days when plans need to change, but a pause or adjustment does not erase the work already done. Trust is built by showing up and learning as you go.",
  },
  {
    id: 7,
    name: "James Anderson",
    photo:
      "https://images.unsplash.com/photo-1505751172876-fa1923c5c528?auto=format&fit=crop&w=1200&q=85",
    title: "A Healthier Life, One Habit at a Time",
    subtitle: "Simple routines can support long-term wellbeing.",
    content:
      "A healthy lifestyle is easier to sustain when it is built from small, realistic habits. Regular movement, nourishing meals, enough rest, and time to recover all contribute to wellbeing. There is no single routine that works for everyone, so it helps to notice what gives you energy and make changes gradually. Consistency matters more than perfection.",
  },
  {
    id: 8,
    name: "Isabella Thomas",
    photo:
      "https://images.unsplash.com/photo-1494438639946-1ebd1d20bf85?auto=format&fit=crop&w=1200&q=85",
    title: "Creativity Begins with Experimenting",
    subtitle: "Trying an unfinished idea can reveal unexpected possibilities.",
    content:
      "Creative work often starts before the answer is clear. Sketching a rough idea, testing an unusual combination, or making a small prototype gives imagination something to respond to. Not every experiment will work, but each one can reveal a new direction. Making space for play and revision helps good ideas become stronger without demanding perfection from the start.",
  },
  {
    id: 9,
    name: "William Garcia",
    photo:
      "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=1200&q=85",
    title: "Investing in What You Learn",
    subtitle: "Knowledge compounds when it is practiced and shared.",
    content:
      "Knowledge becomes valuable when it changes how we understand or approach the world. Reading, asking questions, and learning from other people all build a wider perspective. Applying what you learn makes it easier to remember, while sharing it can help someone else move forward too. The best investment in learning is one that stays connected to real experience.",
  },
  {
    id: 10,
    name: "Ava Martinez",
    photo:
      "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=1200&q=85",
    title: "Every Expert Starts Somewhere",
    subtitle: "Ambition becomes achievable through practice and patience.",
    content:
      "A new skill can feel intimidating when we compare our first attempts with someone else’s finished work. Every expert once had to ask basic questions, make mistakes, and practice the fundamentals. Choosing a challenge that stretches you without overwhelming you is a useful place to begin. With time and feedback, early uncertainty can become genuine capability.",
  },
];

export default posts;
