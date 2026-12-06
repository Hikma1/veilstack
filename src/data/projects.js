export const projects = [
  {
    slug: 'tarteeb',
    title: 'Tarteeb',
    hook: 'A personal life-management app that puts tasks, habits and study time on one screen, and catches class announcements through a Telegram bot.',
    stack: ['React', 'Vite', 'Node.js', 'Express', 'PostgreSQL', 'JWT', 'Telegram Bot API'],
    repo: 'https://github.com/Hikma1/Tarteeb',
    demo: 'https://tarteeb-tau.vercel.app/',
    story: [
      {
        title: 'What it does',
        text: 'Tasks, to-dos, habits with streaks and timed study sessions come together in one Today screen. Class announcements forwarded to a Telegram bot are scanned for words like exam or deadline and saved in the app.',
      },
      {
        title: 'How it works',
        text: 'A React frontend talks to an Express API. Passwords are hashed with bcrypt, sessions use JWT, and every query is scoped to the signed-in user, so each person only sees their own data. The bot runs as a webhook service: Telegram sends it each forwarded message, it matches keywords, and it saves hits to PostgreSQL.',
      },
      {
        title: 'Where it stands',
        text: 'Live on the web. The frontend runs on Vercel, and the API, the bot and the database run on Render.',
      },
    ],
  },
  {
    slug: 'tiny-gpt',
    title: 'Tiny GPT',
    hook: 'A small GPT-style language model built from scratch in PyTorch, to understand how transformers actually work.',
    stack: ['Python', 'PyTorch', 'tiktoken', 'Streamlit'],
    repo: 'https://github.com/Hikma1/TinyGpt',
    story: [
      {
        title: 'What it does',
        text: 'Tiny GPT is a decoder-only Transformer with about 3.3 million parameters, trained from scratch on Tiny Shakespeare to predict the next token. A Streamlit page lets you type a prompt and see what the model writes.',
      },
      {
        title: 'How it works',
        text: 'Text is tokenized with the GPT-2 tokenizer. Each token gets a token embedding and a position embedding, then passes through causal self-attention, where every token can only look at the ones before it, followed by a feed-forward network with layer normalization and residual connections. A final layer scores every possible next token, and the model trains with cross-entropy loss and the Adam optimizer. It uses a 64-token context, 4 attention heads and a 32-dimension embedding.',
      },
      {
        title: 'Where it stands',
        text: 'After 100 training steps from random weights, training loss fell from 11.07 to 9.99 and validation loss ended at 10.04, so it clearly learned something. The text it writes is still incoherent, which is the honest limit of a model this small with this little training.',
      },
    ],
  },
  {
    slug: 'email-spam-classifier',
    title: 'Email Spam Classifier',
    hook: 'A machine learning app that reads a message and tells you whether it is spam.',
    stack: ['Python', 'scikit-learn', 'NLTK', 'Pandas', 'Streamlit'],
    repo: 'https://github.com/Hikma1/Email-Spam',
    story: [
      {
        title: 'What it does',
        text: 'You type or paste a message and the app labels it spam or not spam. It learned from a labelled dataset of messages, and a simple Streamlit page lets anyone try it.',
      },
      {
        title: 'How it works',
        text: 'In a Jupyter notebook the text is cleaned and turned into numbers with a vectorizer, then a classifier learns which patterns go with spam. The trained model and the vectorizer are saved with Pickle. The app loads both, transforms whatever you type in the same way, and shows the prediction. It checks for empty input first.',
      },
    ],
  },
]