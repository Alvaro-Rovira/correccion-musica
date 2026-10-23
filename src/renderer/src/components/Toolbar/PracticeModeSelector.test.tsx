import { describe, it, expect, beforeEach, afterEach } from 'vitest';
import { render, screen } from '@testing-library/react';
import React from 'react';
import { PracticeModeSelector } from './PracticeModeSelector';
import { usePracticeStore } from '../../store';
import { KEY_COLORS } from '../PianoKeyboard/key-layout';

describe('PracticeModeSelector labels and tooltips', () => {
  beforeEach(() => {
    usePracticeStore.setState({ practiceMode: 'both' });
  });

  afterEach(() => {
    usePracticeStore.setState({ practiceMode: 'both' });
  });

  // TASK-075: 「練習対象:」の可視グループラベルはコンテナのtitle属性
  // （ツールチップ）へ移した（design/components/header.md）。
  it('shows a tooltip on the group container distinguishing this control from fingering target selection', () => {
    render(<PracticeModeSelector />);
    const group = screen.getByTestId('practice-mode-group');
    expect(group.getAttribute('title')).toMatch(/練習対象/);
  });

  it('shows Japanese labels with keyboard shortcut hints for each mode button', () => {
    render(<PracticeModeSelector />);

    const left = screen.getByTestId('mode-left');
    const right = screen.getByTestId('mode-right');
    const both = screen.getByTestId('mode-both');

    expect(left.textContent).toMatch(/左手/);
    expect(right.textContent).toMatch(/右手/);
    expect(both.textContent).toMatch(/両手/);

    expect(left.getAttribute('title')).toMatch(/L/);
    expect(right.getAttribute('title')).toMatch(/R/);
    expect(both.getAttribute('title')).toMatch(/B/);
  });
});

// 2026-10-23 利用者要望: 両手モードで鍵盤の色がどちらの手か分からなかったため、
// 左手/右手ボタンに鍵盤上の色（ガイド色）の見本を付け、凡例として機能させる。
describe('PracticeModeSelector hand colour legend', () => {
  beforeEach(() => {
    usePracticeStore.setState({ practiceMode: 'both', language: 'ja' });
  });

  afterEach(() => {
    usePracticeStore.setState({ practiceMode: 'both' });
  });

  it('shows a colour swatch matching the keyboard colour of each hand on the left/right buttons', () => {
    render(<PracticeModeSelector />);

    const leftSwatch = screen.getByTestId('mode-left-swatch');
    const rightSwatch = screen.getByTestId('mode-right-swatch');

    expect(screen.getByTestId('mode-left')).toContainElement(leftSwatch);
    expect(screen.getByTestId('mode-right')).toContainElement(rightSwatch);
    expect(leftSwatch).toHaveStyle({ backgroundColor: KEY_COLORS.white.guidLeft });
    expect(rightSwatch).toHaveStyle({ backgroundColor: KEY_COLORS.white.guidRight });
    // 見本は装飾であり、読み上げ対象はボタンのラベル（と色を説明するtitle）とする。
    expect(leftSwatch).toHaveAttribute('aria-hidden', 'true');
    expect(rightSwatch).toHaveAttribute('aria-hidden', 'true');
  });

  it('does not add a swatch to the both-hands button', () => {
    render(<PracticeModeSelector />);

    expect(screen.getByTestId('mode-both').querySelector('[data-testid$="-swatch"]')).toBeNull();
  });

  it('names the keyboard colour of each hand in the button tooltips (Japanese)', () => {
    render(<PracticeModeSelector />);

    expect(screen.getByTestId('mode-left').getAttribute('title')).toMatch(/緑/);
    expect(screen.getByTestId('mode-right').getAttribute('title')).toMatch(/青/);
  });

  it('names the keyboard colour of each hand in the button tooltips (English)', () => {
    usePracticeStore.setState({ language: 'en' });
    render(<PracticeModeSelector />);

    expect(screen.getByTestId('mode-left').getAttribute('title')).toMatch(/green/i);
    expect(screen.getByTestId('mode-right').getAttribute('title')).toMatch(/blue/i);
  });
});
