import React from 'react';
import { fireEvent, render, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import { ChatPanel, VideoPlayer } from './main';
import { videos } from './data';

describe('ChatPanel', () => {
  it('shows the chat and sends a visitor message', () => {
    render(<ChatPanel/>);
    const input = screen.getByRole('textbox', { name: /chat message/i });
    fireEvent.change(input, { target: { value: 'Hello from the test!' } });
    fireEvent.click(screen.getByRole('button', { name: /send message/i }));
    expect(screen.getByText('Hello from the test!')).toBeInTheDocument();
    expect(input).toHaveValue('');
  });
});

describe('VideoPlayer', () => {
  it('renders accessible custom playback controls', () => {
    render(<VideoPlayer video={videos[0]}/>);
    expect(screen.getByRole('button', { name: /start playback/i })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /play video/i })).toBeInTheDocument();
    expect(screen.getByRole('slider', { name: /video progress/i })).toBeInTheDocument();
    expect(screen.getByRole('combobox', { name: /playback quality/i })).toHaveValue('1080p');
  });

  it('offers the three simulated quality choices', () => {
    render(<VideoPlayer video={videos[0]}/>);
    const quality = screen.getByRole('combobox', { name: /playback quality/i });
    fireEvent.change(quality, { target: { value: '720p' } });
    expect(quality).toHaveValue('720p');
    expect(quality.options).toHaveLength(3);
  });
});
