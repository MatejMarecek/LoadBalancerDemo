import React from 'react';
import { render } from '@testing-library/react';
import { expect, test } from 'vitest';
import App from './App';

test('renders learn react link', () => {
  const { getByRole } = render(<App />);
  const linkElement = getByRole('heading', { name: 'Load Balancer' });
  expect(linkElement).toBeInTheDocument();
});
