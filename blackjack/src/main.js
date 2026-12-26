/**
 * SALON 21 — game controller.
 *
 * Rules live in rules.js, the 3D stage in world.js / environment.js, canvas
 * artwork in art.js and synth audio in audio.js. This file joins them to the
 * DOM: wagers, asynchronous dealing, player decisions, persistence and a11y.
 */

import './styles.css';
import * as Art from './art.js';
import * as Rules from './rules.js';
import { SalonAudio } from './audio.js';
import { SalonWorld } from './world.js';

const {
  DECKS,
  STARTING_BANKROLL,
  MIN_BET,
  MAX_BET,
  RESHUFFLE_AT,
  createShoe,
  handValue,
  isNatural,
  isDealerNatural,
  shouldDealerHit,
  canHitHand,
  canDoubleHand,
  canSplitHand,
  splitHandInto,
  settleHand,
  settleInsurance,
  isValidBet,
  handLabel,
} = Rules;

const SAVE_KEY = 'salon21_save_v1';
const SOUND_KEY = 'salon21_sound_v1';
const reduceMotion = Boolean(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);

const byId = (id) => document.getElementById(id);
const sleep = (ms) => new Promise((resolve) => window.setTimeout(resolve, ms));
const round2 = (value) => Math.round((Number(value) + Number.EPSILON) * 100) / 100;
const floorToChip = (value) => Math.floor(Math.max(0, value) / 5) * 5;
const clamp = (value, min, max) => Math.max(min, Math.min(max, value));
const SUIT_FROM_CODE = { S: 'spades', H: 'hearts', D: 'diamonds', C: 'clubs' };
const RANKS = ['A', '2', '3', '4', '5', '6', '7', '8', '9', '10', 'J', 'Q', 'K'];
const SUITS = ['spades', 'hearts', 'diamonds', 'clubs'];

const defaultStats = () => ({
  handsPlayed: 0,
  wins: 0,
  losses: 0,
  pushes: 0,
  blackjacks: 0,
  biggestWin: 0,
  net: 0,
  wagered: 0,
});

function secureRandom() {
  try {
    const buf = new Uint32Array(1);
    window.crypto.getRandomValues(buf);
    return buf[0] / 4294967296;
  } catch {
    return Math.random();
  }
}

function loadSave() {
  const fallback = { bankroll: STARTING_BANKROLL, lastBet: 25, stats: defaultStats() };
  try {
    const raw = JSON.parse(localStorage.getItem(SAVE_KEY) || 'null');
    if (!raw || typeof raw !== 'object') return fallback;
    const bankroll = Number(raw.bankroll);
    const lastBet = Number(raw.lastBet);
    const stats = { ...fallback.stats };
    if (raw.stats && typeof raw.stats === 'object') {
      for (const key of Object.keys(stats)) {
        const value = Number(raw.stats[key]);
        if (Number.isFinite(value) && (key === 'net' ? value > -1e9 && value < 1e9 : value >= 0)) stats[key] = key === 'net' ? round2(value) : value;
      }
    }
    return {
      bankroll: Number.isFinite(bankroll) && bankroll >= 0 && bankroll < 1e9 ? round2(bankroll) : fallback.bankroll,
      lastBet: Number.isInteger(lastBet) && lastBet >= MIN_BET && lastBet <= MAX_BET ? lastBet : fallback.lastBet,
      stats,
    };
  } catch {
    return fallback;
  }
}

function loadSoundEnabled() {
  try {
    return localStorage.getItem(SOUND_KEY) !== 'off';
  } catch {
    return true;
  }
}

function formatMoney(value, signed = false) {
  const centsTotal = Math.round((Number(value) || 0) * 100);
  const negative = centsTotal < 0;
  const abs = Math.abs(centsTotal);
  const whole = Math.floor(abs / 100);
  const cents = abs % 100;
  const body = `$${new Intl.NumberFormat('en-CA').format(whole)}${cents ? `.${String(cents).padStart(2, '0')}` : ''}`;
  if (signed) {
    if (negative) return `−${body}`;
    if (centsTotal > 0) return `+${body}`;
    return body;
  }
  return negative ? `−${body}` : body;
}

const saved = loadSave();
const state = {
  phase: 'loading',
  bankroll: saved.bankroll,
  bet: 0,
  lastBet: saved.lastBet,
  shoe: [],
  hands: [],
  active: 0,
  dealer: { cards: [], holeRevealed: false },
  insurance: { offered: false, bet: 0, resolved: false, result: 'none', returnAmount: 0, net: 0 },
  stats: saved.stats,
  roundNet: 0,
  busy: false,
  roundToken: 0,
  lastRenderedBankroll: undefined,
  lastBustSound: false,
};

let world = null;
let audio = null;
let soundEnabled = loadSoundEnabled();
let loadingDone = false;
let modalOpen = null;
let lastFocused = null;
let anchors = null;
let debugSeq = 0;
let toastTimer = 0;
let srSeq = 0;
let resetArmed = false;
let resetTimer = 0;
let audioPrimed = false;
let lastLobbyFocus = false;
const els = {};

/* ------------------------------------------------------------------------- */
/* DOM plumbing                                                               */
/* ------------------------------------------------------------------------- */

function cacheElements() {
  const ids = [
    'app', 'stage', 'loadingScreen', 'webglFallback', 'hud', 'lobby', 'lobbyReturn', 'lobbyRulesBtn', 'enterBtn',
    'rulesBtn', 'ledgerBtn', 'soundBtn', 'soundLabel', 'bankrollValue', 'bankrollMain', 'bankrollCents', 'sessionPnl',
    'shoeFill', 'shoePct', 'shoeTrack', 'tableStatus', 'statusText', 'anchors', 'toast', 'resultPanel', 'resultKicker',
    'resultTitle', 'resultDetail', 'resultNet', 'resultNetSign', 'resultNetAmount', 'resultNetLabel', 'insuranceControls',
    'insuranceCost', 'insuranceText', 'insuranceTakeLabel', 'declineInsuranceBtn', 'takeInsuranceBtn', 'bettingControls',
    'dealBtn', 'dealBtnTotal', 'betReadout', 'clearBetBtn', 'repeatBetBtn', 'playControls', 'playHandLabel', 'hitBtn',
    'standBtn', 'doubleBtn', 'splitBtn', 'settledControls', 'changeBetBtn', 'againBtn', 'againBtnLabel', 'againBtnTotal',
    'modalBackdrop', 'rulesModal', 'ledgerModal', 'resetSessionBtn', 'screenReaderStatus', 'ledgerBankroll', 'ledgerNet',
    'ledgerHands', 'ledgerWagered', 'ledgerWinRate', 'ledgerRecord', 'ledgerBlackjacks', 'ledgerBiggest', 'ledgerShoe',
  ];
  for (const id of ids) els[id] = byId(id);
  els.topbar = document.querySelector('.topbar');
  els.chipRail = els.bettingControls.querySelector('.chip-rail');
  els.chipButtons = Array.from(els.bettingControls.querySelectorAll('.chip-btn'));
}

function createAnchor(kind) {
  const node = document.createElement('div');
  node.className = `anchor anchor--${kind}`;
  node.dataset.visible = 'false';
  if (kind === 'dealer') {
    const tag = document.createElement('span');
    tag.className = 'anchor-tag';
    tag.textContent = 'DEALER';
    const text = document.createElement('span');
    text.className = 'anchor-text';
    node.append(tag, text);
  } else {
    const text = document.createElement('span');
    text.className = 'anchor-text';
    node.append(text);
  }
  els.anchors.appendChild(node);
  return { el: node, text: node.querySelector('.anchor-text'), lastText: '', lastClass: '', visible: null };
}

function initAnchors() {
  anchors = {
    dealer: createAnchor('dealer'),
    hands: Array.from({ length: 4 }, () => createAnchor('hand')),
  };
}

function placeAnchor(anchor, point, visible, text, className) {
  const onScreen =
    visible &&
    point.visible &&
    point.x > 14 &&
    point.x < world.width - 14 &&
    point.y > 64 &&
    point.y < world.height - 56;
  const nextVisible = onScreen ? 'true' : 'false';
  if (anchor.visible !== nextVisible) {
    anchor.el.dataset.visible = nextVisible;
    anchor.visible = nextVisible;
  }
  if (!onScreen) return;
  if (anchor.lastText !== text) {
    anchor.text.textContent = text;
    anchor.lastText = text;
  }
  const finalClass = className + (anchor === anchors.dealer ? ' anchor--dealer' : ' anchor--hand');
  if (anchor.lastClass !== finalClass) {
    anchor.el.className = finalClass;
    anchor.lastClass = finalClass;
  }
  anchor.el.style.transform = `translate3d(${point.x.toFixed(1)}px, ${point.y.toFixed(1)}px, 0) translate(-50%, -50%)`;
}

function updateAnchors() {
  if (!world || !anchors) return;
  const inRound = !['lobby', 'loading', 'betting', 'resetting'].includes(state.phase) && state.hands.length > 0;
  if (!inRound) {
    for (const anchor of [anchors.dealer, ...anchors.hands]) {
      if (anchor.visible !== 'false') {
        anchor.el.dataset.visible = 'false';
        anchor.visible = 'false';
      }
    }
    return;
  }

  // Dealer badge.
  if (state.dealer.cards.length) {
    const dv = handValue(state.dealer.cards);
    let dText;
    if (state.dealer.holeRevealed) {
      dText = handLabel(state.dealer.cards);
    } else if (state.dealer.cards.length >= 2) {
      dText = `${handValue([state.dealer.cards[0]]).total} + ?`;
    } else {
      dText = `${handValue([state.dealer.cards[0]]).total}`;
    }
    let dClass = 'anchor';
    if (state.dealer.holeRevealed && (dv.busted || isDealerNatural(state.dealer.cards))) dClass += ' is-win';
    if (state.dealer.holeRevealed && dv.busted) dText = `BUST · ${dv.total}`;
    const da = world.getDealerAnchor();
    const dp = world.projectPoint(da.x, da.y, da.z);
    placeAnchor(anchors.dealer, dp, true, dText, dClass);
  } else {
    placeAnchor(anchors.dealer, { x: 0, y: 0, visible: false }, false, '', 'anchor');
  }

  // Up to four player hands.
  for (let i = 0; i < 4; i += 1) {
    const anchor = anchors.hands[i];
    const hand = state.hands[i];
    if (!hand || hand.cards.length === 0 || state.phase === 'dealing' && state.insurance.resolved && i > 0) {
      placeAnchor(anchor, { x: 0, y: 0, visible: false }, false, '', 'anchor');
      continue;
    }
    const v = handValue(hand.cards);
    const isActive = state.phase === 'player' && state.active === i && hand.status === 'active';
    let text = handLabel(hand.cards);
    if (hand.result === 'blackjack') text = 'BLACKJACK';
    else if (hand.result === 'win') text = `${v.total} · WIN`;
    else if (hand.result === 'push') text = `${v.total} · PUSH`;
    else if (hand.result === 'lose') text = v.busted ? `BUST · ${v.total}` : `${v.total} · LOSE`;
    else if (hand.fromSplit && hand.cards.length === 2 && v.total === 21 && hand.status !== 'active') text = '21';
    let cls = 'anchor';
    if (isActive) cls += ' is-active';
    if (hand.result === 'win' || hand.result === 'blackjack') cls += ' is-win';
    if (hand.result === 'lose' || hand.status === 'bust') cls += ' is-lose';
    const hp = world.getHandAnchor(i);
    const projected = world.projectPoint(hp.x, hp.y, hp.z);
    placeAnchor(anchor, projected, true, text, cls);
  }
}

function announce(message) {
  if (!els.screenReaderStatus) return;
  const seq = ++srSeq;
  els.screenReaderStatus.textContent = '';
  window.setTimeout(() => {
    if (seq === srSeq) els.screenReaderStatus.textContent = message;
  }, 45);
}

function showToast(message, duration = 2300) {
  if (!els.toast) return;
  window.clearTimeout(toastTimer);
  els.toast.textContent = message;
  els.toast.classList.add('is-visible');
  toastTimer = window.setTimeout(() => els.toast.classList.remove('is-visible'), duration);
}

/* ------------------------------------------------------------------------- */
/* Persistence, audio                                                         */
/* ------------------------------------------------------------------------- */

function saveGame() {
  try {
    localStorage.setItem(
      SAVE_KEY,
      JSON.stringify({ bankroll: round2(state.bankroll), lastBet: state.lastBet, stats: state.stats }),
    );
  } catch {
    /* Private browsing can deny storage; the table still plays fine. */
  }
}

function saveSound() {
  try {
    localStorage.setItem(SOUND_KEY, soundEnabled ? 'on' : 'off');
  } catch {
    /* ignore */
  }
}

function primeAudio() {
  if (!audio || !soundEnabled) return;
  audio.unlock();
  audioPrimed = true;
}

function primeAudioOnce() {
  if (audioPrimed) return;
  primeAudio();
}

function updateSoundUI() {
  if (!els.soundBtn) return;
  els.soundBtn.setAttribute('aria-pressed', String(soundEnabled));
  els.soundBtn.setAttribute('aria-label', soundEnabled ? 'Mute sound' : 'Turn sound on');
  els.soundBtn.title = soundEnabled ? 'Mute sound' : 'Turn sound on';
  els.soundLabel.textContent = soundEnabled ? 'Sound on' : 'Muted';
}

function toggleSound() {
  soundEnabled = !soundEnabled;
  saveSound();
  if (audio) {
    audio.setEnabled(soundEnabled);
    if (soundEnabled) audio.ui();
  }
  audioPrimed = true;
  updateSoundUI();
  showToast(soundEnabled ? 'Sound on' : 'Sound off', 1400);
}

/* ------------------------------------------------------------------------- */
/* Bankroll, shoe and round helpers                                           */
/* ------------------------------------------------------------------------- */

function drawCard() {
  if (!state.shoe.length) state.shoe = createShoe(DECKS, secureRandom);
  return state.shoe.shift();
}

function renderBankroll() {
  const centsTotal = Math.round(Math.max(0, state.bankroll) * 100);
  const whole = Math.floor(centsTotal / 100);
  const cents = centsTotal % 100;
  els.bankrollMain.textContent = new Intl.NumberFormat('en-CA').format(whole);
  if (cents) {
    els.bankrollCents.hidden = false;
    els.bankrollCents.textContent = `.${String(cents).padStart(2, '0')}`;
  } else {
    els.bankrollCents.hidden = true;
    els.bankrollCents.textContent = '';
  }
  const net = round2(state.stats.net);
  els.sessionPnl.textContent = formatMoney(net, true);
  els.sessionPnl.classList.toggle('is-up', net > 0);
  els.sessionPnl.classList.toggle('is-down', net < 0);
  els.sessionPnl.classList.toggle('is-flat', net === 0);
  if (state.lastRenderedBankroll !== undefined && state.lastRenderedBankroll !== state.bankroll) {
    els.bankrollValue.classList.remove('is-bumping');
    void els.bankrollValue.offsetWidth;
    els.bankrollValue.classList.add('is-bumping');
  }
  state.lastRenderedBankroll = state.bankroll;
}

function updateShoeUI() {
  const total = DECKS * 52;
  const remaining = state.shoe.length || total;
  const percent = clamp((remaining / total) * 100, 0, 100);
  const rounded = Math.round(percent);
  els.shoeFill.style.width = `${percent.toFixed(1)}%`;
  els.shoePct.textContent = `${rounded}%`;
  els.shoeTrack.setAttribute('aria-valuenow', String(rounded));
}

function syncBets() {
  if (!world) return;
  if (state.phase === 'betting') {
    world.setBets(state.bet > 0 ? [{ amount: state.bet, active: false, result: null }] : []);
    return;
  }
  if (['lobby', 'loading', 'resetting'].includes(state.phase)) return;
  const stacks = state.hands.map((hand, index) => ({
    amount: hand.bet,
    active: state.phase === 'player' && state.active === index && hand.status === 'active',
    result: hand.result || (hand.status === 'bust' ? 'lose' : null),
  }));
  world.setBets(stacks);
}

function updateFocus() {
  if (!world) return;
  if (state.phase === 'player' && state.hands[state.active]) {
    const x = world.getHandAnchor(state.active).x;
    world.setFocus(clamp(x * 0.11, -0.3, 0.3));
  } else {
    world.setFocus(0);
  }
}

function applyHouseCredit(amount = 1000) {
  state.bankroll = round2(state.bankroll + amount);
  saveGame();
  renderBankroll();
  showToast(`House credit added · ${formatMoney(amount, true)}`);
  announce(`House credit of ${formatMoney(amount)} added.`);
}

function updateLobbyReturn() {
  if (!els.lobbyReturn) return;
  const hasHistory = state.stats.handsPlayed > 0 || state.bankroll !== STARTING_BANKROLL;
  if (hasHistory) {
    els.lobbyReturn.hidden = false;
    els.lobbyReturn.textContent = `Welcome back · ${formatMoney(state.bankroll)} balance · ${state.stats.handsPlayed} hands on your ledger`;
  } else {
    els.lobbyReturn.hidden = true;
    els.lobbyReturn.textContent = '';
  }
}

/* ------------------------------------------------------------------------- */
/* UI rendering                                                               */
/* ------------------------------------------------------------------------- */

const PHASE_CLASSES = ['loading', 'lobby', 'betting', 'dealing', 'player', 'insurance', 'dealer', 'settled', 'resetting'];

function updateUI() {
  const phase = state.phase;
  for (const name of PHASE_CLASSES) els.app.classList.toggle(`phase-${name}`, phase === name);
  els.app.classList.toggle('is-lobby', phase === 'lobby');
  els.app.dataset.phase = phase;
  els.app.classList.toggle('has-result', phase === 'settled');
  els.resultPanel.hidden = phase !== 'settled';
  els.hud.inert = phase === 'lobby' || phase === 'loading' || Boolean(modalOpen);
  els.lobby.inert = Boolean(modalOpen);
  els.topbar.inert = Boolean(modalOpen);

  els.bettingControls.hidden = phase !== 'betting';
  els.playControls.hidden = phase !== 'player';
  els.insuranceControls.hidden = phase !== 'insurance';
  els.settledControls.hidden = phase !== 'settled';

  let status = '';
  if (phase === 'betting') status = state.busy ? 'Shuffling a fresh shoe' : 'Place your bet';
  else if (phase === 'dealing') status = state.insurance.resolved ? 'Checking the dealer’s card' : 'Dealing';
  else if (phase === 'player') status = state.busy ? 'Drawing a card' : state.hands.length > 1 ? `Your move · hand ${state.active + 1} of ${state.hands.length}` : 'Your move';
  else if (phase === 'insurance') status = 'Your call · insurance';
  else if (phase === 'dealer') status = state.dealer.holeRevealed ? 'The dealer’s turn' : 'The dealer reveals';
  else if (phase === 'resetting') status = 'Shuffling up';
  els.statusText.textContent = status;

  renderBankroll();
  updateShoeUI();

  // Betting dock.
  if (phase === 'betting') {
    els.betReadout.textContent = formatMoney(state.bet);
    els.dealBtnTotal.textContent = state.bet >= MIN_BET ? formatMoney(state.bet) : '';
    const maxWager = Math.min(MAX_BET, state.bankroll);
    for (const button of els.chipButtons) {
      const value = Number(button.dataset.chip);
      button.disabled = state.busy || state.bet + value > maxWager + 1e-9;
    }
    els.clearBetBtn.disabled = state.busy || state.bet === 0;
    els.repeatBetBtn.disabled = state.busy || !isValidBet(state.lastBet, state.bankroll);
    els.clearBetBtn.title = 'Remove all chips from the table';
    els.repeatBetBtn.title = isValidBet(state.lastBet, state.bankroll)
      ? `Repeat your last wager, ${formatMoney(state.lastBet)}`
      : 'Your last wager is above your current balance';
    const valid = isValidBet(state.bet, state.bankroll);
    els.dealBtn.disabled = state.busy || !valid;
    els.dealBtn.title = valid
      ? 'Deal the cards'
      : state.bankroll < MIN_BET
        ? 'House credit required — finish this hand first'
        : state.bet < MIN_BET
          ? `Add at least ${formatMoney(MIN_BET)} to play`
          : 'Lower your wager to your available credits';
    els.repeatBetBtn.setAttribute('aria-disabled', String(els.repeatBetBtn.disabled));
  }

  // Player action dock.
  if (phase === 'player') {
    const hand = state.hands[state.active];
    if (hand) {
      els.playHandLabel.textContent = state.hands.length > 1 ? `Hand ${state.active + 1} of ${state.hands.length}` : 'Hand 1 of 1';
      const canHit = canHitHand(hand) && !state.busy;
      els.hitBtn.disabled = !canHit;
      els.standBtn.disabled = state.busy || hand.status !== 'active';
      els.doubleBtn.disabled = state.busy || !canDoubleHand(hand, state.bankroll);
      els.splitBtn.disabled = state.busy || !canSplitHand(hand, state.hands.length, state.bankroll);
      els.doubleBtn.title = canDoubleHand(hand, state.bankroll)
        ? `Double to ${formatMoney(hand.bet * 2)}, take one card and stand`
        : hand.cards.length !== 2
          ? 'Double is only available on your first two cards'
          : `Double needs another ${formatMoney(hand.bet)} in credits`;
      els.splitBtn.title = canSplitHand(hand, state.hands.length, state.bankroll)
        ? `Split into two hands for another ${formatMoney(hand.bet)}`
        : hand.cards.length !== 2
          ? 'Split is only available on your first two cards'
          : state.hands.length >= Rules.MAX_HANDS
            ? 'The table allows four hands at most'
            : 'Split needs a matching pair and enough credits';
    }
  }

  // Insurance dock.
  if (phase === 'insurance' && state.hands[0]) {
    const cost = round2(state.hands[0].bet / 2);
    els.insuranceCost.textContent = formatMoney(cost);
    els.insuranceTakeLabel.textContent = `Insure · ${formatMoney(cost)}`;
    const affordable = state.bankroll >= cost;
    els.takeInsuranceBtn.disabled = state.busy || !affordable;
    els.takeInsuranceBtn.title = affordable ? `Pay ${formatMoney(cost)} for insurance` : 'Not enough credits for insurance';
    els.declineInsuranceBtn.disabled = state.busy;
  }

  // Settled dock.
  if (phase === 'settled') {
    let label = 'Deal again';
    let total = '';
    if (state.bankroll < MIN_BET) {
      label = 'House credit';
      total = '+$1,000';
    } else if (!isValidBet(state.lastBet, state.bankroll)) {
      label = 'Adjust wager';
    } else {
      total = formatMoney(state.lastBet);
    }
    els.againBtnLabel.textContent = label;
    els.againBtnTotal.textContent = total;
    els.againBtn.disabled = state.busy;
    els.changeBetBtn.disabled = state.busy;
  }
}

function fillLedger() {
  const s = state.stats;
  els.ledgerBankroll.textContent = formatMoney(state.bankroll);
  els.ledgerNet.textContent = `${formatMoney(s.net, true)} all-time P/L`;
  els.ledgerNet.classList.toggle('is-up', s.net > 0);
  els.ledgerNet.classList.toggle('is-down', s.net < 0);
  els.ledgerHands.textContent = String(s.handsPlayed);
  els.ledgerWagered.textContent = `${formatMoney(s.wagered)} wagered`;
  els.ledgerWinRate.textContent = s.handsPlayed > 0 ? `${Math.round((s.wins / s.handsPlayed) * 100)}%` : '—';
  els.ledgerRecord.textContent = `${s.wins}W · ${s.losses}L · ${s.pushes}P`;
  els.ledgerBlackjacks.textContent = String(s.blackjacks);
  els.ledgerBiggest.textContent = formatMoney(s.biggestWin);
  const pct = Math.round(((state.shoe.length || DECKS * 52) / (DECKS * 52)) * 100);
  els.ledgerShoe.textContent = `Six decks · ${pct}% remaining`;
  const resetAllowed = ['lobby', 'betting', 'settled'].includes(state.phase);
  els.resetSessionBtn.disabled = !resetAllowed;
  els.resetSessionBtn.title = resetAllowed
    ? 'Reset your bankroll and ledger to a fresh $2,500 session'
    : 'Finish the current hand before resetting your session';
}

function showResult() {
  const hands = state.hands;
  const net = state.roundNet;
  const dv = handValue(state.dealer.cards);
  const dealerNatural = isDealerNatural(state.dealer.cards);
  const insNote =
    state.insurance.bet > 0
      ? state.insurance.result === 'win'
        ? ' Insurance paid 2 to 1.'
        : ' Insurance lost.'
      : '';
  let tone;
  let title;
  let detail;
  let kicker = hands.length > 1 ? `ROUND COMPLETE · ${hands.length} HANDS` : 'ROUND COMPLETE';

  if (hands.length === 1) {
    const hand = hands[0];
    const pv = handValue(hand.cards);
    if (hand.result === 'blackjack') {
      tone = 'blackjack';
      title = 'Blackjack';
      detail = `A natural 21 — paid 3 to 2.${insNote}`;
    } else if (hand.result === 'win') {
      tone = 'win';
      title = 'You win';
      detail = dv.busted
        ? `Dealer busts with ${dv.total}. You stand on ${pv.total}.${insNote}`
        : `Your ${pv.total} beats the dealer’s ${dv.total}.${insNote}`;
    } else if (hand.result === 'push') {
      tone = 'push';
      title = 'Push';
      detail = `Both hands stand on ${pv.total}. Your wager is returned.${insNote}`;
    } else {
      tone = 'lose';
      if (pv.busted) {
        title = 'Bust';
        detail = `Your hand went over with ${pv.total}.${insNote}`;
      } else if (dealerNatural) {
        title = 'Dealer blackjack';
        detail = `The house turns over a natural 21.${insNote}`;
      } else {
        title = 'Dealer wins';
        detail = `The dealer’s ${dv.total} beats your ${pv.total}.${insNote}`;
      }
    }
  } else {
    tone = net > 0 ? 'win' : net < 0 ? 'lose' : 'push';
    const allWon = hands.every((hand) => hand.result === 'win' || hand.result === 'blackjack');
    title = net > 0 ? (allWon ? 'Clean sweep' : 'You win') : net < 0 ? 'The house wins' : 'Push';
    const parts = hands.map((hand, index) => {
      const pv = handValue(hand.cards);
      const label =
        hand.result === 'blackjack'
          ? 'blackjack'
          : hand.result === 'win'
            ? `win (${pv.total})`
            : hand.result === 'push'
              ? `push (${pv.total})`
              : pv.busted
                ? 'bust'
                : `loss (${pv.total})`;
      return `Hand ${index + 1}: ${label}`;
    });
    detail = `${parts.join(' · ')}.${insNote}`;
    if (dealerNatural) detail = `Dealer blackjack. ${detail}`;
    else if (dv.busted) detail = `Dealer busts with ${dv.total}. ${detail}`;
  }

  els.resultPanel.dataset.tone = tone;
  els.resultKicker.textContent = kicker;
  els.resultTitle.textContent = title;
  els.resultDetail.textContent = detail;
  els.resultNet.classList.toggle('is-negative', net < 0);
  els.resultNet.classList.toggle('is-flat', net === 0);
  els.resultNetSign.textContent = net > 0 ? '+' : net < 0 ? '−' : '';
  els.resultNetAmount.textContent = formatMoney(Math.abs(net));
  els.resultNetLabel.textContent = net === 0 ? 'even' : 'net';
  return { title, detail, tone };
}

/* ------------------------------------------------------------------------- */
/* Modal plumbing                                                             */
/* ------------------------------------------------------------------------- */

function disarmReset() {
  resetArmed = false;
  window.clearTimeout(resetTimer);
  if (els.resetSessionBtn) {
    els.resetSessionBtn.classList.remove('is-confirming');
    els.resetSessionBtn.textContent = 'Reset session';
  }
}

function activeModal() {
  if (modalOpen === 'rules') return els.rulesModal;
  if (modalOpen === 'ledger') return els.ledgerModal;
  return null;
}

function openModal(name) {
  if (modalOpen || !['rules', 'ledger'].includes(name)) return;
  lastFocused = document.activeElement;
  modalOpen = name;
  if (name === 'ledger') fillLedger();
  disarmReset();
  els.rulesModal.hidden = name !== 'rules';
  els.ledgerModal.hidden = name !== 'ledger';
  els.modalBackdrop.hidden = false;
  els.hud.inert = true;
  els.lobby.inert = true;
  els.topbar.inert = true;
  const modal = activeModal();
  if (modal) {
    modal.scrollTop = 0;
    const closeButton = modal.querySelector('.modal-close');
    if (closeButton) closeButton.focus({ preventScroll: true });
  }
}

function closeModal() {
  if (!modalOpen) return;
  modalOpen = null;
  els.modalBackdrop.hidden = true;
  els.rulesModal.hidden = true;
  els.ledgerModal.hidden = true;
  disarmReset();
  const phase = state.phase;
  els.hud.inert = phase === 'lobby' || phase === 'loading';
  els.lobby.inert = false;
  els.topbar.inert = false;
  const restore = lastFocused;
  lastFocused = null;
  if (restore && typeof restore.focus === 'function' && restore.isConnected) {
    try {
      restore.focus({ preventScroll: true });
    } catch {
      /* noop */
    }
  }
  updateUI();
}

function trapFocus(event) {
  const modal = activeModal();
  if (!modal) return;
  const focusables = Array.from(
    modal.querySelectorAll('button:not([disabled]), a[href], input:not([disabled]), [tabindex]:not([tabindex="-1"])'),
  ).filter((node) => node.offsetParent !== null);
  if (!focusables.length) {
    event.preventDefault();
    modal.focus();
    return;
  }
  const first = focusables[0];
  const last = focusables[focusables.length - 1];
  if (event.shiftKey && (document.activeElement === first || document.activeElement === modal)) {
    event.preventDefault();
    last.focus();
  } else if (!event.shiftKey && document.activeElement === last) {
    event.preventDefault();
    first.focus();
  }
}

/* ------------------------------------------------------------------------- */
/* Game flow                                                                  */
/* ------------------------------------------------------------------------- */

function finishLoading() {
  if (loadingDone) return;
  loadingDone = true;
  state.phase = 'lobby';
  els.app.classList.remove('is-loading');
  els.app.classList.add('is-lobby');
  document.body.dataset.ready = 'true';
  updateLobbyReturn();
  updateUI();
}

function buildInitialTable() {
  state.shoe = createShoe(DECKS, secureRandom);
  state.bet = 0;
  state.phase = 'lobby';
  updateShoeUI();
  updateUI();
}

async function enterGame() {
  if (state.phase !== 'lobby' || !world || !loadingDone) return;
  primeAudio();
  audio?.ui();
  state.phase = 'betting';
  els.app.classList.remove('is-lobby');
  els.hud.inert = false;
  if (state.bankroll < MIN_BET) applyHouseCredit(1000);
  let initialBet = isValidBet(state.lastBet, state.bankroll)
    ? state.lastBet
    : clamp(floorToChip(state.bankroll), MIN_BET, MAX_BET);
  if (initialBet < MIN_BET) initialBet = MIN_BET;
  state.bet = initialBet;
  state.hands = [];
  state.dealer = { cards: [], holeRevealed: false };
  state.insurance = { offered: false, bet: 0, resolved: false, result: 'none', returnAmount: 0, net: 0 };
  state.roundNet = 0;
  state.busy = false;
  world.setCameraMode('table');
  updateFocus();
  world.setTableLayout([1], { animate: false });
  syncBets();
  updateUI();
  announce('Welcome to Salon 21. Choose your wager, then deal when ready.');
  window.setTimeout(() => {
    if (state.phase === 'betting' && !modalOpen && els.dealBtn && !els.dealBtn.disabled) {
      els.dealBtn.focus({ preventScroll: true });
    }
  }, 900);
}

function removeLastBetSound() {
  if (!audio) return;
  const amount = state.lastBet || 25;
  const denom = [1000, 500, 100, 25, 5].find((value) => amount >= value) || 25;
  audio.chip(denom);
}

function addChip(value, button) {
  if (state.phase !== 'betting' || state.busy) return;
  if (state.bet + value > MAX_BET) {
    showToast(`Table maximum · ${formatMoney(MAX_BET)}`);
    return;
  }
  if (state.bet + value > state.bankroll + 1e-9) {
    showToast('Not enough credits for that chip');
    return;
  }
  state.bet = round2(state.bet + value);
  audio?.chip(value);
  syncBets();
  updateUI();
  if (button) {
    button.classList.remove('is-just-added');
    void button.offsetWidth;
    button.classList.add('is-just-added');
  }
}

async function startRound() {
  if (!world || state.phase !== 'betting' || state.busy) return;
  const wager = Math.round(Number(state.bet));
  if (!isValidBet(wager, state.bankroll)) {
    showToast(state.bankroll < MIN_BET ? 'House credit required' : 'Choose a valid wager first');
    return;
  }
  primeAudio();
  const token = ++state.roundToken;
  state.busy = true;
  state.bet = wager;
  updateUI();

  // Shuffle at the start of a round, never mid-hand.
  if (state.shoe.length < RESHUFFLE_AT) {
    audio?.shuffle();
    showToast('Fresh shoe · six decks shuffled');
    announce('Shuffling a fresh six-deck shoe.');
    await sleep(310);
    if (token !== state.roundToken) return;
    state.shoe = createShoe(DECKS, secureRandom);
    updateShoeUI();
    await sleep(310);
    if (token !== state.roundToken) return;
  }

  state.bankroll = round2(state.bankroll - wager);
  state.lastBet = wager;
  saveGame();
  state.hands = [
    {
      id: `hand-${token}-0`,
      cards: [],
      bet: wager,
      status: 'active',
      result: null,
      returnAmount: 0,
      net: 0,
      doubled: false,
      fromSplit: false,
      splitAces: false,
    },
  ];
  state.active = 0;
  state.dealer = { cards: [], holeRevealed: false };
  state.insurance = { offered: false, bet: 0, resolved: false, result: 'none', returnAmount: 0, net: 0 };
  state.roundNet = 0;
  state.lastBustSound = false;
  state.phase = 'dealing';
  state.busy = true;
  world.setCameraMode('table');
  updateFocus();
  await world.setTableLayout([2], { animate: false });
  syncBets();
  updateUI();
  updateAnchors();
  announce(`Deal. Your wager is ${formatMoney(wager)}.`);

  const steps = [
    { zone: 'hand', handIndex: 0, cardIndex: 0, faceUp: true },
    { zone: 'dealer', faceUp: true },
    { zone: 'hand', handIndex: 0, cardIndex: 1, faceUp: true },
    { zone: 'dealer', faceUp: false },
  ];
  let dealerCounter = 0;

  for (const step of steps) {
    if (token !== state.roundToken) return;
    const card = drawCard();
    if (step.zone === 'hand') {
      state.hands[0].cards.push(card);
      audio?.card();
      updateUI();
      await world.dealCard({
        zone: 'hand',
        handIndex: 0,
        cardIndex: step.cardIndex,
        card,
        faceUp: step.faceUp,
        duration: 540,
        arc: 0.5,
      });
    } else {
      const dealerIndex = dealerCounter;
      dealerCounter += 1;
      state.dealer.cards.push(card);
      audio?.card();
      updateUI();
      await world.dealCard({
        zone: 'dealer',
        card,
        faceUp: step.faceUp,
        duration: dealerIndex === 3 ? 610 : 540,
        arc: dealerIndex === 3 ? 0.44 : 0.5,
      });
    }
    if (token !== state.roundToken) return;
    updateShoeUI();
    updateAnchors();
    await sleep(55);
  }
  if (token !== state.roundToken) return;
  updateShoeUI();
  await offerInsuranceIfNeeded(token);
}

async function offerInsuranceIfNeeded(token) {
  if (token !== state.roundToken) return;
  const up = state.dealer.cards[0];
  if (up && up.rank === 'A' && !state.insurance.offered && !state.insurance.resolved) {
    state.insurance.offered = true;
    state.phase = 'insurance';
    state.busy = false;
    syncBets();
    updateUI();
    const cost = round2(state.hands[0].bet / 2);
    announce(`The dealer shows an ace. Insurance costs ${formatMoney(cost)}. Would you like to take it?`);
    window.setTimeout(() => {
      if (state.phase === 'insurance' && !modalOpen) {
        const target = !els.takeInsuranceBtn.disabled ? els.takeInsuranceBtn : els.declineInsuranceBtn;
        target.focus({ preventScroll: true });
      }
    }, 350);
    return;
  }
  await continueAfterPeek(token);
}

async function continueAfterPeek(token) {
  if (token !== state.roundToken) return;
  const dealerNatural = isDealerNatural(state.dealer.cards);
  if (dealerNatural || isNatural(state.hands[0])) {
    await dealerTurn(token);
    return;
  }
  state.phase = 'player';
  state.active = 0;
  state.busy = false;
  syncBets();
  updateFocus();
  updateUI();
  const value = handValue(state.hands[0].cards);
  announce(`Your move. Your hand is ${value.soft ? 'soft ' : ''}${value.total}.`);
}

async function takeInsurance(take) {
  if (state.phase !== 'insurance' || state.busy || !world) return;
  primeAudio();
  const token = state.roundToken;
  const hand = state.hands[0];
  if (take) {
    const cost = round2(hand.bet / 2);
    if (state.bankroll + 1e-9 < cost) {
      showToast('Not enough credits for insurance');
      return;
    }
    state.bankroll = round2(state.bankroll - cost);
    state.insurance.bet = cost;
    state.insurance.offered = true;
    state.insurance.resolved = true;
    audio?.insurance();
    saveGame();
    announce(`Insurance taken for ${formatMoney(cost)}.`);
  } else {
    state.insurance.offered = true;
    state.insurance.resolved = true;
    state.insurance.bet = 0;
    audio?.ui();
    announce('No insurance.');
  }
  state.busy = true;
  state.phase = 'dealing';
  updateUI();
  await sleep(360);
  if (token !== state.roundToken) return;
  await continueAfterPeek(token);
}

function findNextActive(current) {
  for (let i = current + 1; i < state.hands.length; i += 1) {
    if (state.hands[i].status === 'active') return i;
  }
  for (let i = 0; i < current; i += 1) {
    if (state.hands[i].status === 'active') return i;
  }
  return -1;
}

async function advanceAfterHand(token) {
  if (token !== state.roundToken) return;
  const next = findNextActive(state.active);
  if (next !== -1) {
    state.active = next;
    state.phase = 'player';
    state.busy = false;
    syncBets();
    updateFocus();
    updateUI();
    const hand = state.hands[next];
    const v = handValue(hand.cards);
    announce(`Hand ${next + 1} of ${state.hands.length}. Your hand is ${v.soft ? 'soft ' : ''}${v.total}.`);
    return;
  }
  state.phase = 'dealer';
  state.busy = true;
  syncBets();
  updateFocus();
  updateUI();
  announce('Your turn is complete. The dealer plays.');
  await dealerTurn(token);
}

async function playerHit() {
  if (state.phase !== 'player' || state.busy || !world) return;
  primeAudio();
  const hand = state.hands[state.active];
  if (!hand || !canHitHand(hand)) return;
  const token = state.roundToken;
  state.busy = true;
  updateUI();
  const card = drawCard();
  hand.cards.push(card);
  world.setTableLayout(state.hands.map((item) => item.cards.length), { animate: true });
  audio?.card();
  updateUI();
  await world.dealCard({
    zone: 'hand',
    handIndex: state.active,
    cardIndex: hand.cards.length - 1,
    card,
    faceUp: true,
    duration: 520,
    arc: 0.36,
  });
  if (token !== state.roundToken) return;
  updateShoeUI();
  const value = handValue(hand.cards);
  if (value.busted) {
    hand.status = 'bust';
    state.lastBustSound = true;
    audio?.bust();
    syncBets();
    updateUI();
    announce(`Bust with ${value.total}.`);
    await sleep(430);
    if (token !== state.roundToken) return;
    await advanceAfterHand(token);
    return;
  }
  if (value.total === 21) {
    hand.status = 'stand';
    syncBets();
    updateUI();
    announce('Twenty-one. The hand stands.');
    await sleep(260);
    if (token !== state.roundToken) return;
    await advanceAfterHand(token);
    return;
  }
  state.busy = false;
  syncBets();
  updateUI();
  announce(`Your hand is now ${value.soft ? 'soft ' : ''}${value.total}.`);
}

async function playerStand() {
  if (state.phase !== 'player' || state.busy || !world) return;
  primeAudio();
  const hand = state.hands[state.active];
  if (!hand || hand.status !== 'active') return;
  const token = state.roundToken;
  state.busy = true;
  hand.status = 'stand';
  audio?.ui();
  syncBets();
  updateUI();
  announce(`Stand on ${handValue(hand.cards).total}.`);
  await sleep(180);
  if (token !== state.roundToken) return;
  state.busy = false;
  await advanceAfterHand(token);
}

async function playerDouble() {
  if (state.phase !== 'player' || state.busy || !world) return;
  primeAudio();
  const hand = state.hands[state.active];
  if (!hand || !canDoubleHand(hand, state.bankroll)) return;
  const token = state.roundToken;
  state.busy = true;
  const extra = hand.bet;
  state.bankroll = round2(state.bankroll - extra);
  hand.bet = round2(hand.bet * 2);
  hand.doubled = true;
  saveGame();
  audio?.doubleChip(extra >= 500 ? 500 : extra >= 100 ? 100 : 25);
  syncBets();
  updateUI();
  const card = drawCard();
  hand.cards.push(card);
  world.setTableLayout(state.hands.map((item) => item.cards.length), { animate: true });
  audio?.card();
  updateUI();
  await world.dealCard({
    zone: 'hand',
    handIndex: state.active,
    cardIndex: hand.cards.length - 1,
    card,
    faceUp: true,
    duration: 520,
    arc: 0.36,
  });
  if (token !== state.roundToken) return;
  updateShoeUI();
  const value = handValue(hand.cards);
  if (value.busted) {
    hand.status = 'bust';
    state.lastBustSound = true;
    audio?.bust();
    announce(`Double. Bust with ${value.total}.`);
  } else {
    hand.status = 'stand';
    announce(`Double. ${value.soft ? 'Soft ' : ''}${value.total}.`);
  }
  syncBets();
  updateUI();
  await sleep(400);
  if (token !== state.roundToken) return;
  await advanceAfterHand(token);
}

async function playerSplit() {
  if (state.phase !== 'player' || state.busy || !world) return;
  primeAudio();
  const activeIndex = state.active;
  const hand = state.hands[activeIndex];
  if (!hand || !canSplitHand(hand, state.hands.length, state.bankroll)) return;
  const token = state.roundToken;
  state.busy = true;
  const cost = hand.bet;
  const newIndex = state.hands.length;
  state.bankroll = round2(state.bankroll - cost);
  const newHand = splitHandInto(hand, `hand-${token}-${newIndex}`);
  state.hands.push(newHand);
  saveGame();
  audio?.doubleChip(cost >= 500 ? 500 : cost >= 100 ? 100 : 25);
  // Only the two hands being dealt to should reserve an extra card slot;
  // hands waiting later in the queue keep their true count so their cards
  // stay centred until their own turn to split.
  const expectedCounts = state.hands.map(
    (item, index) => item.cards.length + (index === activeIndex || index === newIndex ? 1 : 0),
  );
  world.prepareSplit(activeIndex, newIndex, expectedCounts);
  syncBets();
  updateUI();
  announce(`Split. Two hands in play. Hand ${activeIndex + 1} of ${state.hands.length}.`);

  for (const handIndex of [activeIndex, newIndex]) {
    if (token !== state.roundToken) return;
    const targetHand = state.hands[handIndex];
    const card = drawCard();
    targetHand.cards.push(card);
    audio?.card();
    updateUI();
    await world.dealCard({
      zone: 'hand',
      handIndex,
      cardIndex: targetHand.cards.length - 1,
      card,
      faceUp: true,
      duration: 520,
      arc: 0.36,
    });
    if (token !== state.roundToken) return;
    updateShoeUI();
    await sleep(45);
  }
  if (token !== state.roundToken) return;

  for (const handIndex of [activeIndex, newIndex]) {
    const item = state.hands[handIndex];
    if (item.status === 'active' && handValue(item.cards).total === 21) item.status = 'stand';
  }
  const current = state.hands[state.active];
  if (current.status !== 'active') {
    syncBets();
    updateUI();
    await sleep(280);
    if (token !== state.roundToken) return;
    await advanceAfterHand(token);
  } else {
    state.busy = false;
    syncBets();
    updateUI();
    const value = handValue(current.cards);
    announce(`Hand ${state.active + 1} of ${state.hands.length}. ${value.soft ? 'Soft ' : ''}${value.total}.`);
  }
}

async function dealerTurn(token) {
  if (token !== state.roundToken) return;
  state.phase = 'dealer';
  state.busy = true;
  syncBets();
  updateFocus();
  updateUI();

  if (!state.dealer.holeRevealed) {
    await sleep(200);
    if (token !== state.roundToken) return;
    announce('The dealer reveals the hole card.');
    audio?.flip();
    await world.revealHole(world.dealerCards[1], { duration: 580 });
    if (token !== state.roundToken) return;
    state.dealer.holeRevealed = true;
    updateUI();
    await sleep(260);
  }
  if (token !== state.roundToken) return;

  const natural = isDealerNatural(state.dealer.cards);
  const shouldDraw =
    !natural &&
    state.hands.some(
      (hand) =>
        !hand.result &&
        hand.status !== 'bust' &&
        !isNatural(hand) &&
        handValue(hand.cards).total <= 21,
    );

  if (shouldDraw) {
    while (shouldDealerHit(state.dealer.cards)) {
      if (token !== state.roundToken) return;
      await sleep(250);
      if (token !== state.roundToken) return;
      const card = drawCard();
      state.dealer.cards.push(card);
      audio?.card();
      updateUI();
      await world.dealCard({ zone: 'dealer', card, faceUp: true, duration: 500, arc: 0.4 });
      if (token !== state.roundToken) return;
      updateShoeUI();
      updateAnchors();
      await sleep(180);
    }
  }
  if (token !== state.roundToken) return;
  state.dealer.holeRevealed = true;
  await settleRound(token);
}

function settleRound(token) {
  if (token !== state.roundToken || state.phase === 'settled') return;
  state.busy = false;
  let totalReturn = 0;
  let sumNet = 0;
  for (const hand of state.hands) {
    const outcome = settleHand(hand, state.dealer.cards);
    hand.result = outcome.result;
    hand.returnAmount = outcome.returnAmount;
    hand.net = outcome.net;
    totalReturn += outcome.returnAmount;
    sumNet += outcome.net;
    state.stats.handsPlayed += 1;
    state.stats.wagered = round2(state.stats.wagered + hand.bet);
    if (outcome.result === 'blackjack') {
      state.stats.wins += 1;
      state.stats.blackjacks += 1;
    } else if (outcome.result === 'win') {
      state.stats.wins += 1;
    } else if (outcome.result === 'push') {
      state.stats.pushes += 1;
    } else {
      state.stats.losses += 1;
    }
  }
  const ins = settleInsurance(state.insurance.bet, state.dealer.cards);
  state.insurance.result = ins.result;
  state.insurance.returnAmount = ins.returnAmount;
  state.insurance.net = ins.net;
  totalReturn += ins.returnAmount;
  sumNet += ins.net;
  state.bankroll = round2(state.bankroll + totalReturn);
  state.roundNet = round2(sumNet);
  state.stats.net = round2(state.stats.net + sumNet);
  if (sumNet > state.stats.biggestWin) state.stats.biggestWin = round2(sumNet);
  saveGame();
  state.phase = 'settled';
  state.busy = false;
  updateFocus();
  syncBets();
  const description = showResult();

  for (let i = 0; i < state.hands.length; i += 1) {
    const hand = state.hands[i];
    const x = world.getHandAnchor(i).x;
    if (hand.result === 'blackjack') world.celebrate(x, 'blackjack');
    else if (hand.result === 'win') world.celebrate(x, 'win');
    else if (hand.result === 'push') world.celebrate(x, 'push');
  }

  const anyBlackjack = state.hands.some((hand) => hand.result === 'blackjack');
  const allBusted = state.hands.every((hand) => handValue(hand.cards).busted);
  if (anyBlackjack) audio?.win(true);
  else if (sumNet > 0) audio?.win(false);
  else if (sumNet === 0) audio?.push();
  else if (!allBusted) audio?.lose();

  updateUI();
  updateAnchors();
  announce(`${description.title}. ${description.detail} Net ${formatMoney(sumNet, true)}.`);
  window.setTimeout(() => {
    if (state.phase === 'settled' && !modalOpen) {
      els.againBtn.focus({ preventScroll: true });
    }
  }, 550);
}

async function clearForNextBetting() {
  state.hands = [];
  state.active = 0;
  state.dealer = { cards: [], holeRevealed: false };
  state.insurance = { offered: false, bet: 0, resolved: false, result: 'none', returnAmount: 0, net: 0 };
  state.roundNet = 0;
}

async function changeBet() {
  if (state.phase !== 'settled' || state.busy || !world) return;
  primeAudio();
  audio?.ui();
  const token = ++state.roundToken;
  state.busy = true;
  state.phase = 'resetting';
  updateUI();
  await world.clearTable();
  if (token !== state.roundToken) return;
  await clearForNextBetting();
  if (state.bankroll < MIN_BET) applyHouseCredit(1000);
  let bet = isValidBet(state.lastBet, state.bankroll)
    ? state.lastBet
    : clamp(floorToChip(state.bankroll), MIN_BET, MAX_BET);
  if (bet < MIN_BET) bet = 0;
  state.bet = bet;
  state.phase = 'betting';
  state.busy = false;
  await world.setTableLayout([1], { animate: false });
  syncBets();
  world.setFocus(0);
  updateUI();
  announce('Place your next wager.');
  els.dealBtn.focus({ preventScroll: true });
}

async function playAgain() {
  if (state.phase !== 'settled' || state.busy || !world) return;
  primeAudio();
  audio?.ui();
  const token = ++state.roundToken;
  state.busy = true;
  state.phase = 'resetting';
  updateUI();
  await world.clearTable();
  if (token !== state.roundToken) return;
  await clearForNextBetting();
  if (state.bankroll < MIN_BET) {
    applyHouseCredit(1000);
    state.bet = isValidBet(state.lastBet, state.bankroll)
      ? state.lastBet
      : clamp(floorToChip(state.bankroll), MIN_BET, MAX_BET);
    state.phase = 'betting';
    state.busy = false;
    await world.setTableLayout([1], { animate: false });
    syncBets();
    updateUI();
    return;
  }
  if (!isValidBet(state.lastBet, state.bankroll)) {
    state.bet = clamp(floorToChip(state.bankroll), MIN_BET, MAX_BET);
    if (state.bet < MIN_BET) state.bet = 0;
    state.phase = 'betting';
    state.busy = false;
    await world.setTableLayout([1], { animate: false });
    syncBets();
    world.setFocus(0);
    updateUI();
    showToast('Wager adjusted to your balance — place your bet');
    return;
  }
  state.bet = state.lastBet;
  state.phase = 'betting';
  state.busy = false;
  await world.setTableLayout([1], { animate: false });
  syncBets();
  updateUI();
  await startRound();
}

async function resetSession() {
  if (!['lobby', 'betting', 'settled'].includes(state.phase) || !world) return;
  closeModal();
  const token = ++state.roundToken;
  const wasSettled = state.phase === 'settled';
  state.busy = true;
  if (wasSettled) {
    state.phase = 'resetting';
    updateUI();
    await world.clearTable();
    if (token !== state.roundToken) return;
  }
  await clearForNextBetting();
  state.bankroll = STARTING_BANKROLL;
  state.lastBet = 25;
  state.bet = wasSettled || state.phase === 'betting' ? 25 : 0;
  state.stats = defaultStats();
  state.shoe = createShoe(DECKS, secureRandom);
  state.busy = false;
  if (wasSettled || state.phase === 'betting') {
    state.phase = 'betting';
    await world.setTableLayout([1], { animate: false });
    syncBets();
    world.setFocus(0);
  }
  saveGame();
  updateLobbyReturn();
  updateUI();
  fillLedger();
  showToast('Fresh ledger · $2,500 in play');
  announce('Session reset. Bankroll restored to two thousand five hundred credits.');
}

function onResetClick() {
  if (els.resetSessionBtn.disabled) return;
  if (!resetArmed) {
    resetArmed = true;
    els.resetSessionBtn.classList.add('is-confirming');
    els.resetSessionBtn.textContent = 'Click again to reset';
    window.clearTimeout(resetTimer);
    resetTimer = window.setTimeout(disarmReset, 3300);
    return;
  }
  disarmReset();
  resetSession();
}

/* ------------------------------------------------------------------------- */
/* Events                                                                     */
/* ------------------------------------------------------------------------- */

function onKeyDown(event) {
  const key = event.key;
  if (modalOpen) {
    if (key === 'Escape') {
      event.preventDefault();
      closeModal();
    } else if (key === 'Tab') {
      trapFocus(event);
    }
    return;
  }
  if (event.altKey || event.ctrlKey || event.metaKey) return;
  primeAudioOnce();
  const target = event.target;
  const interactive = target && target.closest && target.closest('button, a, input, select, textarea, [contenteditable="true"]');
  const typing = target && target.closest && target.closest('input, select, textarea, [contenteditable="true"]');

  if (key === 'Escape') {
    if (document.activeElement && document.activeElement !== document.body) document.activeElement.blur?.();
    return;
  }
  if (key === '?') {
    event.preventDefault();
    openModal('rules');
    return;
  }
  if (key === 'm' || key === 'M') {
    if (!typing) toggleSound();
    return;
  }
  if (state.phase === 'lobby') {
    if ((key === ' ' || key === 'Enter') && !interactive) {
      event.preventDefault();
      enterGame();
    }
    return;
  }
  if ((key === ' ' || key === 'Enter') && (state.phase === 'betting' || state.phase === 'settled')) {
    if (interactive) return;
    event.preventDefault();
    if (state.phase === 'betting') startRound();
    else playAgain();
    return;
  }
  if (state.phase === 'player' && !state.busy && !typing) {
    if (key === 'h' || key === 'H') {
      event.preventDefault();
      playerHit();
    } else if (key === 's' || key === 'S') {
      event.preventDefault();
      playerStand();
    } else if (key === 'd' || key === 'D') {
      if (!els.doubleBtn.disabled) {
        event.preventDefault();
        playerDouble();
      }
    } else if (key === 'p' || key === 'P') {
      if (!els.splitBtn.disabled) {
        event.preventDefault();
        playerSplit();
      }
    }
  }
  if (state.phase === 'insurance' && !state.busy && !typing) {
    if (key === 'i' || key === 'I') {
      if (!els.takeInsuranceBtn.disabled) takeInsurance(true);
    } else if (key === 'n' || key === 'N') {
      takeInsurance(false);
    }
  }
}

function bindEvents() {
  els.enterBtn.addEventListener('click', enterGame);
  els.lobbyRulesBtn.addEventListener('click', () => openModal('rules'));
  els.rulesBtn.addEventListener('click', () => openModal('rules'));
  els.ledgerBtn.addEventListener('click', () => openModal('ledger'));
  els.soundBtn.addEventListener('click', toggleSound);
  els.dealBtn.addEventListener('click', () => {
    primeAudio();
    startRound();
  });
  els.againBtn.addEventListener('click', playAgain);
  els.changeBetBtn.addEventListener('click', changeBet);
  els.hitBtn.addEventListener('click', playerHit);
  els.standBtn.addEventListener('click', playerStand);
  els.doubleBtn.addEventListener('click', playerDouble);
  els.splitBtn.addEventListener('click', playerSplit);
  els.takeInsuranceBtn.addEventListener('click', () => takeInsurance(true));
  els.declineInsuranceBtn.addEventListener('click', () => takeInsurance(false));
  els.clearBetBtn.addEventListener('click', () => {
    if (state.phase !== 'betting' || state.busy) return;
    state.bet = 0;
    audio?.ui();
    syncBets();
    updateUI();
  });
  els.repeatBetBtn.addEventListener('click', () => {
    if (state.phase !== 'betting' || state.busy) return;
    if (!isValidBet(state.lastBet, state.bankroll)) {
      showToast('Your last wager is above your balance');
      return;
    }
    state.bet = state.lastBet;
    removeLastBetSound();
    syncBets();
    updateUI();
  });
  els.chipRail.addEventListener('click', (event) => {
    const button = event.target.closest('.chip-btn');
    if (!button || button.disabled) return;
    addChip(Number(button.dataset.chip), button);
  });
  els.resetSessionBtn.addEventListener('click', onResetClick);
  els.modalBackdrop.addEventListener('click', (event) => {
    if (event.target === els.modalBackdrop) closeModal();
  });
  els.modalBackdrop.querySelectorAll('[data-close-modal]').forEach((button) => {
    button.addEventListener('click', closeModal);
  });
  document.addEventListener('keydown', onKeyDown);
  document.addEventListener('pointerdown', primeAudioOnce, { capture: true, once: true });
  document.addEventListener('keydown', primeAudioOnce, { capture: true, once: true });
  window.addEventListener('pagehide', saveGame);
  document.addEventListener('visibilitychange', () => {
    if (document.hidden) saveGame();
  });
}

/* ------------------------------------------------------------------------- */
/* Debug / self-test surface                                                  */
/* ------------------------------------------------------------------------- */

function simpleCard(card) {
  return { rank: card.rank, suit: card.suit, value: card.value };
}

function makeDebugCard(code) {
  const match = String(code).trim().toUpperCase().match(/^(10|[2-9AJQKT])([SHDC])$/);
  if (!match) throw new Error(`Invalid card code: ${code}`);
  const rank = match[1] === 'T' ? '10' : match[1];
  const suit = SUIT_FROM_CODE[match[2]];
  debugSeq += 1;
  return { id: `debug-${debugSeq}`, uid: 800000 + debugSeq, rank, suit, value: Rules.rankValue(rank) };
}

function debugSetShoe(codes) {
  if (!Array.isArray(codes)) throw new Error('debugSetShoe expects an array of card codes such as "AS".');
  const cards = codes.map(makeDebugCard);
  state.shoe = [...cards, ...state.shoe];
  updateShoeUI();
  return state.shoe.length;
}

function waitForIdle(timeout = 20000) {
  const started = performance.now();
  return new Promise((resolve, reject) => {
    const check = () => {
      const settledPhase = ['betting', 'player', 'insurance', 'settled', 'lobby'].includes(state.phase);
      if (settledPhase && !state.busy) {
        resolve(getStateSnapshot());
        return;
      }
      if (performance.now() - started > timeout) {
        reject(new Error(`Timed out waiting for idle (phase=${state.phase}, busy=${state.busy})`));
        return;
      }
      window.setTimeout(check, 40);
    };
    check();
  });
}

function getStateSnapshot() {
  return {
    phase: state.phase,
    bankroll: round2(state.bankroll),
    bet: state.bet,
    lastBet: state.lastBet,
    activeHand: state.active,
    busy: state.busy,
    roundNet: state.roundNet,
    dealerHoleRevealed: state.dealer.holeRevealed,
    dealerCards: state.dealer.cards.map(simpleCard),
    hands: state.hands.map((hand) => ({
      id: hand.id,
      cards: hand.cards.map(simpleCard),
      bet: hand.bet,
      status: hand.status,
      result: hand.result,
      net: hand.net,
      fromSplit: hand.fromSplit,
      splitAces: hand.splitAces,
    })),
    insurance: { ...state.insurance },
    shoeRemaining: state.shoe.length,
    stats: { ...state.stats },
    soundEnabled,
    modalOpen,
  };
}

function sendAction(name, payload) {
  switch (name) {
    case 'enter':
      return enterGame();
    case 'deal':
      return startRound();
    case 'hit':
      return playerHit();
    case 'stand':
      return playerStand();
    case 'double':
      return playerDouble();
    case 'split':
      return playerSplit();
    case 'insurance':
      return takeInsurance(Boolean(payload));
    case 'again':
      return playAgain();
    case 'change-bet':
      return changeBet();
    case 'clear-bet':
      state.bet = 0;
      syncBets();
      updateUI();
      return undefined;
    case 'repeat-bet':
      if (isValidBet(state.lastBet, state.bankroll)) state.bet = state.lastBet;
      syncBets();
      updateUI();
      return undefined;
    case 'add-chip':
      addChip(Number(payload), null);
      return undefined;
    default:
      throw new Error(`Unknown action: ${name}`);
  }
}

function runSelfTests() {
  const results = [];
  const check = (name, pass) => results.push({ name, pass: Boolean(pass) });
  const card = (rank, suit = 'spades') => ({ rank, suit, value: Rules.rankValue(rank) });
  const hand = (cards, bet = 25, extra = {}) => ({
    cards,
    bet,
    status: 'active',
    result: null,
    fromSplit: false,
    splitAces: false,
    ...extra,
  });
  const shoe = createShoe(DECKS, secureRandom);
  check('six-deck shoe has 312 unique cards', shoe.length === 312 && new Set(shoe.map((item) => item.id)).size === 312);
  check('aces are flexible (soft 17 / hard 17)', handValue([card('A'), card('6')]).total === 17 && handValue([card('A'), card('6')]).soft === true && handValue([card('A'), card('6'), card('10')]).soft === false);
  check('dealer stands on every 17', shouldDealerHit([card('A'), card('6')]) === false && shouldDealerHit([card('10'), card('6')]) === true);
  check('blackjack pays 3:2', settleHand(hand([card('A'), card('K')], 25), [card('K'), card('8')]).returnAmount === 62.5);
  check('a winning hand pays 1:1', settleHand(hand([card('10'), card('9')], 25), [card('K'), card('8')]).returnAmount === 50);
  check('a push returns the stake', settleHand(hand([card('10'), card('Q')], 25), [card('K'), card('Q')]).returnAmount === 25);
  check('dealer natural beats a non-natural 21', settleHand(hand([card('7'), card('7'), card('7')], 25), [card('A'), card('K')]).result === 'lose');
  check('player natural beats a three-card 21', settleHand(hand([card('A'), card('K')], 25), [card('5'), card('6'), card('10')]).result === 'blackjack');
  check('split aces are locked after one card', (() => {
    const original = hand([card('A'), card('A')]);
    const second = splitHandInto(original, 'test');
    return original.status === 'stand' && second.status === 'stand' && second.splitAces === true;
  })());
  check('insurance pays 2:1 on a dealer natural', settleInsurance(12.5, [card('A'), card('K')]).net === 25);
  check('chips decompose into table denominations', JSON.stringify(Rules.chipsForAmount(125)) === JSON.stringify([100, 25]));
  check('bankroll and wagers are internally consistent', Number.isFinite(state.bankroll) && state.bankroll >= 0 && (!state.hands.length || state.hands.every((item) => item.bet >= 5)));
  const failed = results.filter((item) => !item.pass).length;
  return { passed: results.length - failed, failed, results };
}

function exposeApi() {
  const api = {
    getState: getStateSnapshot,
    getStats: () => ({ ...state.stats }),
    sendAction,
    waitForIdle,
    runSelfTests,
    debugSetShoe,
    openModal,
    closeModal,
    getCardCodes: () => {
      const codes = [];
      for (const rank of RANKS) for (const suit of SUITS) codes.push(`${rank === '10' ? '10' : rank}${suit[0].toUpperCase()}`);
      return codes;
    },
  };
  window.__salon21 = api;
  window.__omGame = api;
  window.__salon21Debug = { Art, getWorld: () => world };
}

/* ------------------------------------------------------------------------- */
/* Boot                                                                       */
/* ------------------------------------------------------------------------- */

async function boot() {
  cacheElements();
  initAnchors();
  audio = new SalonAudio();
  audio.enabled = soundEnabled;
  updateSoundUI();
  bindEvents();
  state.shoe = createShoe(DECKS, secureRandom);
  updateShoeUI();
  updateLobbyReturn();
  fillLedger();

  await Art.ensureFontsLoaded();
  if (loadingDone) return;

  try {
    world = new SalonWorld(els.stage, {
      reducedMotion: reduceMotion,
      onFirstFrame: () => {
        window.requestAnimationFrame(() => finishLoading());
      },
    });
  } catch (error) {
    console.error('[SALON 21] WebGL init failed', error);
    els.app.classList.remove('is-loading');
    els.loadingScreen.hidden = true;
    els.webglFallback.hidden = false;
    document.body.dataset.ready = 'error';
    return;
  }

  world.frameCallback = () => updateAnchors();
  world.setCameraMode('lobby');
  state.phase = 'lobby';
  state.bet = 0;
  updateUI();
  exposeApi();
  // A safety net in case a background tab pauses the first frame.
  window.setTimeout(() => finishLoading(), 7000);
}

boot().catch((error) => {
  console.error('[SALON 21] boot error', error);
  try {
    els.app?.classList.remove('is-loading');
    if (els.loadingScreen) els.loadingScreen.hidden = true;
    if (els.webglFallback) els.webglFallback.hidden = false;
    document.body.dataset.ready = 'error';
  } catch {
    /* noop */
  }
});
