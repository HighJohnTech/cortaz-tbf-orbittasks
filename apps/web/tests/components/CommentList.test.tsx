import { describe, it, expect, vi, afterEach } from 'vitest';
import { render, screen } from '@testing-library/react';
import { CommentList } from '../../src/components/CommentList';

describe('CommentList', () => {
  afterEach(() => {
    vi.useRealTimers();
  });

  it('renders empty state', () => {
    render(<CommentList comments={[]} />);
    expect(screen.getByText('No comments yet.')).toBeInTheDocument();
  });

  it('renders each comment', () => {
    const comments = [
      { id: 1, authorName: 'Alice', body: 'Looks good', createdAt: new Date().toISOString() },
      { id: 2, authorName: 'Bob', body: 'Ship it', createdAt: new Date().toISOString() },
    ];
    render(<CommentList comments={comments} />);
    expect(screen.getAllByText(/Looks good|Ship it/)).toHaveLength(2);
  });

  // The clock is frozen so the label never depends on when the test runs.
  it('renders a relative timestamp', () => {
    vi.useFakeTimers();
    vi.setSystemTime(new Date('2026-06-15T12:00:00.000Z'));
    const createdAt = new Date('2026-06-15T10:00:00.000Z');
    render(
      <CommentList
        comments={[
          { id: 1, authorName: 'Alice', body: 'Recent comment', createdAt: createdAt.toISOString() },
        ]}
      />,
    );
    expect(screen.getByText('today')).toBeInTheDocument();
  });
});
