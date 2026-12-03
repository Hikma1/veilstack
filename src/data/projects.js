export const projects = [
  {
    slug: 'email-spam-classifier',
    title: 'Email Spam Classifier',
    hook: 'TODO: one sentence on the problem this solves',
    role: 'TODO: your role',
    stack: ['TODO'],
    result: 'TODO: what happened, with a number if you have one',
    repo: '',
    demo: '',
    layers: {
      surface: 'TODO: what it does and who it is for',
      mechanism: 'TODO: how it works under the hood',
      core: 'TODO: what went wrong and what you learned',
    },
  },

{
  slug: 'tarteeb',
  title: 'Tarteeb',
  hook: 'A personal life-management app that puts tasks, habits and study time on one screen, and catches class announcements through a Telegram bot.',
  role: 'TODO: your role, see question 2',
  stack: ['React', 'Vite', 'Node.js', 'Express', 'PostgreSQL', 'JWT', 'Telegram Bot API'],
  result: 'Deployed and live: frontend on Vercel, API, bot and database on Render.',
  repo: 'https://github.com/Hikma1/Tarteeb',
  demo: 'https://tarteeb-tau.vercel.app/',
  layers: {
    surface:
      'Tarteeb combines tasks, to-dos, habits with streaks and timed study sessions in one Today screen. Class announcements forwarded to its Telegram bot are scanned for words like exam or deadline and saved in the app.',
    mechanism:
      'A React frontend talks to an Express API. Passwords are hashed with bcrypt, sessions use JWT, and every query is scoped by user_id so each person only sees their own data. The Telegram bot runs as a webhook service: Telegram posts each forwarded message to it, it matches keywords, and it saves a hit to PostgreSQL.',
    core: 'TODO: in your own words, see question 3',
  },
},
  {
    slug: 'Tiny-Gpt model',
    title: 'Tiny-Gpt model',
    hook: 'TODO: one sentence on the problem this solves',
    role: 'TODO: your role',
    stack: ['TODO'],
    result: 'TODO: what happened, with a number if you have one',
    repo: '',
    demo: '',
    layers: {
      surface: 'TODO: what it does and who it is for',
      mechanism: 'TODO: how it works under the hood',
      core: 'TODO: what went wrong and what you learned',
    },
  },
]