import { fireEvent, render, screen } from '@testing-library/react';
import App from './App';

jest.mock('./questions', () => [
  { question: '2 + 2?', options: ['3', '4'], correctAnswer: '4' },
  { question: '3 + 3?', options: ['5', '6'], correctAnswer: '6' },
]);

function choose(name) {
  fireEvent.click(screen.getByRole('button', { name }));
}

test.each([
  [[], 0],
  [['3', '5'], 0],
  [['4'], 1],
  [['3', '6'], 1],
  [['4', '6'], 2],
  [['3', '4', '6'], 2],
  [['4', '3', '6'], 1],
])('scores selections %j as %i out of two', (answers, expected) => {
  render(<App />);
  expect(screen.queryByText(/Ваш результат/)).not.toBeInTheDocument();
  answers.forEach(choose);
  choose('Узнать результат');
  expect(screen.getByText('Ваш результат: ' + expected + ' из 2')).toBeInTheDocument();
});

test('recalculates the score on resubmission', () => {
  render(<App />);
  choose('4');
  choose('Узнать результат');
  expect(screen.getByText('Ваш результат: 1 из 2')).toBeInTheDocument();
  choose('6');
  choose('Узнать результат');
  expect(screen.getByText('Ваш результат: 2 из 2')).toBeInTheDocument();
});
