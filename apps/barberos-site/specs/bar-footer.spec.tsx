import React from 'react';
import { render, screen } from '@testing-library/react';

import BarFooter from '@/components/bar-footer';

jest.mock('@tanstack/react-router', () => ({
  Link: ({ to, children }: { to: string; children: React.ReactNode }) => <a href={to}>{children}</a>,
}));

describe('BarFooter', () => {
  beforeEach(() => {
    jest.useFakeTimers().setSystemTime(new Date('2031-06-15'));
  });

  afterEach(() => {
    jest.useRealTimers();
  });

  it('should show the current year in the copyright notice', () => {
    render(<BarFooter />);

    expect(screen.getByText('Copyright © 2021-2031 – Tous droits réservés')).toBeTruthy();
  });
});
