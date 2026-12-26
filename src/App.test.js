// src/App.test.js
import { render, screen } from '@testing-library/react';
import App from './App';

test('renders CucumberChutney title', () => {
    render(<App />);
    const titleElement = screen.getByText(/CucumberChutney/i);
    expect(titleElement).toBeInTheDocument();
});
