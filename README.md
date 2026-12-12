# Qwiz — React Quiz

An educational frontend project demonstrating a browser-based quiz with answer selection, scoring and answer review.

## Features

- Multiple-choice questions from a local question bank (`src/questions.js`).
- Answer selection using React state.
- Score calculation and result display.
- Optional display of correct answers.

## Tech stack

JavaScript, React 18, HTML/CSS, npm, Create React App.

## Run locally

```bash
git clone https://github.com/Gismo2000/Qwiz.git
cd Qwiz
npm ci
npm start
```

Open `http://localhost:3000`. To create a production build, run `npm run build`.

## Project structure

- `src/App.jsx` — application entry component.
- `src/Quiz.js` — quiz state, answer handling and scoring.
- `src/questions.js` — question bank.

## Testing and limitations

`npm test` invokes the Create React App test runner. The existing test is a starter template and does not validate quiz behavior. This is a learning project, not a secure assessment system: answers are available in the frontend and there is no server-side scoring, authentication or persistent database.

## Possible next steps

- Add unit tests for scoring and interaction tests for quiz completion.
- Move questions and scoring to a Node.js API.
- Add an assessment session model, database and access control.

### Manual check
Choose one answer, change it and request the result. Only the last selection should count. Request the result again after changing a selection. The score updates on submission. Avoid duplicate question text because it is used as the answer key in state.

This is a coursework example maintained by Wadim Ryl. Development was AI-assisted. Codex prepared the proposed scoring tests.

Author: Wadim Ryl. Portfolio: https://wadimryl.netlify.app/
