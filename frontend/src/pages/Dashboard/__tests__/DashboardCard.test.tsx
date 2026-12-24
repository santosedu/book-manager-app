import { render, screen } from '@testing-library/react';
import { describe, it, expect } from 'vitest';
import { DashboardCard } from '../DashboardCard';

describe('DashboardCard', () => {
  it('renders correctly with given props', () => {
    render(
      <DashboardCard
        title="Livros"
        value={12}
        icon="📚"
        color="blue"
      />
    );

    expect(screen.getByText('Livros')).toBeInTheDocument();
    expect(screen.getByText('12')).toBeInTheDocument();
    expect(screen.getByText('📚')).toBeInTheDocument();
  });
});
