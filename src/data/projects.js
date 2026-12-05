export const projects = [
 {
  slug: 'email-spam-classifier',
  title: 'Email Spam Classifier',
  hook: 'A machine learning app that reads a message and tells you whether it is spam.',
  role: 'TODO: your role, see question 5',
  stack: ['Python', 'scikit-learn', 'NLTK', 'Pandas', 'Streamlit'],
  result: 'TODO: accuracy, see question 3',
  repo: 'https://github.com/Hikma1/Email-Spam',
  demo: '',
  layers: {
    surface:
      'You type or paste a message and the app labels it SPAM or NOT SPAM. It was trained on a labelled dataset of messages and has a simple Streamlit page for trying it live.',
    mechanism:
      'In a Jupyter notebook the text is cleaned and turned into numbers with a vectorizer, then a classifier learns which patterns go with spam. The trained model and the vectorizer are saved with Pickle. The Streamlit app loads both, transforms whatever you type with the same vectorizer, and shows the prediction. It also checks for empty input first.',
    core: 'TODO: in your own words, see question 4',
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
  slug: 'tiny-gpt',
  title: 'Tiny GPT',
  hook: 'A small GPT-style language model built from scratch in PyTorch, to understand how transformers actually work.',
  role: 'TODO: your role, see question 2',
  stack: ['Python', 'PyTorch', 'tiktoken', 'Streamlit'],
  result:
    'Trained from random weights for 100 steps: training loss fell from 11.07 to 9.99 and validation loss ended at 10.04. The text it generates is still incoherent, which is the honest limit of such a small run.',
  repo: 'https://github.com/Hikma1/TinyGpt',
  demo: '',
  layers: {
    surface:
      'Tiny GPT is a decoder-only Transformer with about 3.3 million parameters, trained from scratch on Tiny Shakespeare to predict the next token. A Streamlit page lets you type a prompt and see what the model generates.',
    mechanism:
      'Text is tokenized with the GPT-2 tokenizer. Each token gets a token embedding and a position embedding, then goes through causal self-attention, where every token can only look at the ones before it, followed by a feed-forward network with layer normalization and residual connections. A final layer scores every possible next token, and the model is trained with cross-entropy loss and the Adam optimizer. It uses a 64-token context, 4 attention heads and a 32-dimension embedding.',
    core: 'TODO: in your own words, see questions 3 to 6',
  },
},
]