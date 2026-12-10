(() => {
  'use strict';
  const KEY = 'study-dc-final-v2';
  const cards = window.DCFinalCards;
  const byId = new Map(cards.map(card => [card.id, card]));
  const $ = id => document.getElementById(id);
  const ratings = [
    {label:'다시', style:'again', delay:3}, {label:'어려움', style:'hard', delay:7},
    {label:'보통', style:'good', delay:15}, {label:'쉬움', style:'easy', delay:null}
  ];
  const esc = text => String(text).replace(/[&<>"']/g, ch => ({'&':'&amp;', '<':'&lt;', '>':'&gt;', '"':'&quot;', "'":'&#39;'})[ch]);
  function read(key) {
    try { return JSON.parse(localStorage.getItem(key)); }
    catch { return null; }
  }

  const previous = read('study-dc-final-v1')?.results || {};
  const written = read('study-recall-v1')?.records || {};
  const wrong = read('study-mock-exam-v1')?.wrong?.['data-communication'] || {};
  const wrongIds = new Set(Object.keys(wrong));
  const wrongPages = new Set((window.EXAM_BANK || []).filter(item => wrongIds.has(item.id)).map(item => item.src.join(':')));
  for (const id of wrongIds) {
    const match = /^dc-mc-(dc\d+)-(\d+)(?:-q\d+)?$/.exec(id);
    if (match) wrongPages.add(match.slice(1).join(':'));
  }
  function priority(card) {
    const old = previous[card.id], record = written[card.id];
    if (old?.last <= 2 || record?.lastCorrect === false || record?.lastRating === 1 ||
        record?.lastRating === 2 || wrongPages.has(card.src.join(':'))) return 2;
    return card.focus ? 1 : 0;
  }

  const stored = read(KEY);
  const state = stored?.version === 2 ? stored : {version:2, round:null, weak:[], undo:null};
  state.evaluated ||= [...new Set([
    ...Object.keys(previous).filter(id => byId.has(id) && previous[id].count > 0),
    ...(state.round?.seen || [])
  ])];
  function begin(deck, order, focus = true) {
    const weak = new Set(state.weak);
    let selected = cards.filter(card => {
      if (deck === 'all') return true;
      if (deck === 'wrong') return priority(card) > 0;
      if (deck === 'weak') return weak.has(card.id);
      return card.src[0] === deck;
    });
    if (order === 'priority') selected.sort((a,b) => priority(b) - priority(a));
    if (order === 'random') {
      for (let i = selected.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [selected[i],selected[j]] = [selected[j],selected[i]];
      }
    }
    state.round = {deck, order, queue:selected.map(card => card.id), done:[], seen:[], counts:[0,0,0,0], shown:false};
    state.undo = null;
    $('deck').value = deck;
    $('order').value = order;
    update(focus);
  }
  function snapshot() {
    state.undo = {round:structuredClone(state.round), weak:[...state.weak], evaluated:[...state.evaluated]};
  }
  function grade(rating) {
    const round = state.round;
    if (!round.shown || !round.queue.length) return;
    snapshot();
    const id = round.queue.shift();
    const first = !round.seen.includes(id);
    if (first) round.seen.push(id);
    if (!state.evaluated.includes(id)) state.evaluated.push(id);
    round.counts[rating - 1]++;
    if (rating <= 2 && !state.weak.includes(id)) state.weak.push(id);
    const delay = ratings[rating - 1].delay;
    if (rating === 4 || (rating === 3 && !first)) round.done.push(id);
    else round.queue.splice(Math.min(delay, round.queue.length), 0, id);
    round.shown = false;
    update(true);
  }
  function skip() {
    const round = state.round;
    if (!round.queue.length) return;
    snapshot();
    round.queue.push(round.queue.shift());
    round.shown = false;
    update(true);
  }
  function undo() {
    if (!state.undo) return;
    state.round = state.undo.round;
    state.weak = state.undo.weak;
    state.evaluated = state.undo.evaluated || state.undo.round.seen;
    state.undo = null;
    update(true);
  }
  function reveal() {
    if (!state.round.queue.length || state.round.shown) return;
    state.round.shown = true;
    update(true);
  }
  function reviewWeak() { begin('weak',state.round.order); }

  let lastSaved;
  try { lastSaved = localStorage.getItem(KEY); } catch {}
  function save() {
    const status = $('storage-status');
    try {
      if (localStorage.getItem(KEY) !== lastSaved) {
        status.textContent = '다른 탭에서 기록이 변경됐어요. 저장된 기록을 보려면 새로고침하세요.';
      } else {
        const next = JSON.stringify(state);
        localStorage.setItem(KEY,next);
        lastSaved = next;
        status.hidden = true;
        return;
      }
    } catch {
      status.textContent = '이 브라우저에서 복습 기록을 저장할 수 없어요.';
    }
    status.hidden = false;
  }
  function update(focus = false) {
    const round = state.round;
    const card = byId.get(round.queue[0]);
    const seen = new Set(round.seen);
    const evaluated = new Set(state.evaluated);
    const waiting = round.queue.filter(id => evaluated.has(id)).length;
    const total = round.queue.length + round.done.length;
    const reviewed = round.counts.reduce((sum,n) => sum + n,0);
    const percent = total ? Math.round(100 * round.done.length / total) : 0;
    $('new-count').textContent = round.queue.length - waiting;
    $('repeat-count').textContent = waiting;
    $('done-count').textContent = round.done.length;
    $('done-rate').textContent = percent + '%';
    $('progress').max = total || 1;
    $('progress').value = round.done.length;
    $('review-count').textContent = `총 ${reviewed}회 복습`;
    $('undo').disabled = !state.undo;
    $('skip').disabled = !card;
    $('ratings-count').innerHTML = ratings.map(({label,style},i) =>
      `<span class="${style}">${label} ${round.counts[i]}</span>`).join('');
    $('ratings-bar').innerHTML = reviewed ? ratings.map(({style},i) =>
      `<span style="flex:${round.counts[i]};background:var(--${style})"></span>`).join('') : '';
    $('card').classList.toggle('unrevealed',Boolean(card && !round.shown));
    if (!card) {
      $('card').innerHTML = total ? `<h1>복습 완료</h1><p>${total}장 완료</p>` : '<h1>이 덱에는 카드가 없어요</h1>';
      $('actions').innerHTML = total ?
        `<button type="button" id="review-weak" ${state.weak.length ? '' : 'disabled'}>취약 카드 다시 복습 (${state.weak.length}장)</button>` : '';
    } else {
      const meta = [card.label,card.topic,priority(card) ? '기존 취약 개념' : '',card.supplement ? '보충' : ''].filter(Boolean);
      $('card').innerHTML = `<p class="card-meta">${meta.map(esc).join(' · ')}</p><h1>${esc(card.q)}</h1>
        <div class="answer" aria-hidden="${!round.shown}"><p>${esc(card.answers[0])}</p>${card.why ? `<p class="reason">${esc(card.why)}</p>` : ''}</div>`;
      const first = !seen.has(card.id);
      $('actions').innerHTML = round.shown ? ratings.map(({label,style,delay},i) => {
        const timing = delay && (i !== 2 || first) ? `${delay}장 뒤` : '완료';
        return `<button type="button" class="${style}" data-rating="${i+1}">${label}<small>${i+1} · ${timing}</small></button>`;
      }).join('') : '<button type="button" id="reveal">정답 보기</button>';
    }
    save();
    if (focus) $('card').focus({preventScroll:true});
  }

  $('start').onclick = () => begin($('deck').value,$('order').value);
  $('undo').onclick = undo;
  $('skip').onclick = skip;
  $('card').onclick = reveal;
  $('actions').onclick = event => {
    const button = event.target.closest('button');
    if (button?.id === 'reveal') reveal();
    else if (button?.id === 'review-weak') reviewWeak();
    else if (button?.dataset.rating) grade(Number(button.dataset.rating));
  };
  const pressedDigits = new Set();
  const trace = $('keyboard-trace');
  const showTrace = trace && new URLSearchParams(location.search).get('keycheck') === '1';
  const messages = [];
  if (showTrace) trace.hidden = false;
  function traceKey(event, digit, outcome) {
    if (!showTrace) return;
    const key = digit ? `숫자 ${digit}` : event.code === 'Space' ? 'Space' : '기타 키';
    messages.push(`${key} ${event.type} · ${outcome}`);
    trace.textContent = messages.slice(-6).join(' / ');
    if (messages.length > 6) messages.shift();
  }
  function ratingDigit(event) {
    if (/^[1-4]$/.test(event.key)) return event.key;
    if (event.shiftKey) return null;
    const physical = /^(?:Digit|Numpad)([1-4])$/.exec(event.code)?.[1];
    if (physical) return physical;
    if (event.keyCode >= 49 && event.keyCode <= 52) return String(event.keyCode - 48);
    if (event.keyCode >= 97 && event.keyCode <= 100) return String(event.keyCode - 96);
    return null;
  }
  function shortcutBlocked(event) {
    return event.ctrlKey || event.metaKey || event.altKey ||
      event.target.closest?.('input, textarea, select, [contenteditable]');
  }
  function gradeDigit(event, digit) {
    if (shortcutBlocked(event)) return traceKey(event,digit,'입력창 또는 조합 키');
    if (!state.round.shown) return traceKey(event,digit,'정답이 닫혀 있음');
    event.preventDefault();
    if (!event.repeat) {
      grade(Number(digit));
      traceKey(event,digit,'평가됨');
    }
  }

  window.addEventListener('keydown', event => {
    const digit = ratingDigit(event);
    if (digit) {
      pressedDigits.add(digit);
      gradeDigit(event,digit);
      return;
    }
    traceKey(event,null,'입력 도착');
    if (event.defaultPrevented || shortcutBlocked(event)) return;
    if (event.isComposing) return;
    const space = event.code === 'Space' || event.key === ' ';
    if (space) event.preventDefault();
    if (event.repeat) return;
    if (space) {
      if (state.round.shown) grade(3);
      else reveal();
      return;
    }
    if (event.code === 'KeyZ' || event.key.toLowerCase() === 'z') {
      event.preventDefault();
      undo();
      return;
    }
  }, true);
  // Listen during capture so embedded controls cannot swallow a bare rating key.
  window.addEventListener('keyup', event => {
    const digit = ratingDigit(event);
    if (!digit) return traceKey(event,null,'입력 도착');
    if (pressedDigits.delete(digit)) return traceKey(event,digit,'이미 눌림 처리');
    gradeDigit(event,digit);
  }, true);
  window.addEventListener('blur', () => pressedDigits.clear());

  if (state.round) {
    $('deck').value = state.round.deck;
    $('order').value = state.round.order;
    update();
  } else {
    begin('all','priority',false);
  }
})();
