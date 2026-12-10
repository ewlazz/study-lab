(() => {
  'use strict';
  const KEY = 'study-dc-final-v1';
  const decks = {
    dc12: ['Chapter 2', 'DC-12-application-layer.pdf'],
    dc09: ['Chapter 6', 'DC-09-link-layer.pdf'],
    dc11: ['Mobile Network', 'DC-11-wireless-manet.pdf']
  };
  const supplements = [
    ['dc09', 9, '송신·수신 NIC에서 프레임을 어떻게 처리하는가?', '송신 NIC는 데이터그램을 프레임에 넣고 오류 검출 정보를 추가한다. 수신 NIC는 오류를 검사하고 데이터그램을 꺼내 상위 계층에 전달한다.'],
    ['dc09', 92, '새 네트워크에 접속한 노트북이 HTTP/1.x 웹 페이지를 처음 여는 흐름은?', 'DHCP로 IP·게이트웨이·DNS 설정을 얻고, ARP로 다음 홉 MAC을 알아낸 뒤 DNS로 웹 서버 IP를 조회한다. 웹 서버와 TCP를 연결하고 HTTP 요청·응답을 교환한다.'],
    ['dc09', 92, '웹 서버가 다른 LAN에 있을 때, IP 목적지와 첫 프레임의 MAC 목적지는 각각 무엇인가?', 'IP 목적지는 웹 서버, 첫 프레임의 MAC 목적지는 기본 게이트웨이 인터페이스다. DNS 질의 프레임도 DNS 서버가 다른 LAN에 있다면 같은 원리로 보낸다.'],
    ['dc11', 4, '기존 통신 인프라가 없는 현장에서 MANET이 유용한 이유는?', '노드들이 직접 연결하거나 중계해 임시 통신망을 구성할 수 있다.'],
    ['dc11', 5, '민간 환경에서 MANET을 어떤 연결에 활용할 수 있는가?', '고정 인프라가 없거나 부족한 지역에서 이동 노드 간 연결을 만들고, 게이트웨이가 있다면 외부망에 연결할 수 있다.'],
    ['dc11', 19, 'ZigBee의 대표 응용 세 가지는?', '빌딩 자동화, 조명·보안 제어, 센서 측정이나 원격 검침 등 저전력 감시·제어.'],
    ['dc11', 30, '노출 노드 문제를 줄이기 위해 강의가 소개한 MACA-P의 아이디어는?', 'RTS/CTS로 제어 정보를 주고받고 DATA와 ACK의 시점을 조정해 서로 간섭하지 않는 링크의 병렬 전송을 허용한다.'],
    ['dc11', 33, 'ZRP는 구역 내부·외부에 어떤 라우팅을 쓰는가?', '내부는 proactive, 외부는 reactive. 가까운 경로는 미리 유지하고 먼 경로는 필요할 때 찾는다.'],
    ['dc11', 35, 'MANET에서 단절된 경로를 우회하기 어려운 이유는?', '고정 인프라와 여유 대역폭이 부족하며, 환경이 이질적이고 토폴로지가 자주 바뀐다.'],
    ['dc12', 43, 'Conditional GET의 If-Modified-Since 조건에 대해 객체가 그대로라면?', '서버는 304 Not Modified를 반환한다. 캐시는 객체 본문을 다시 받지 않고 저장본을 재사용한다.'],
    ['dc12', 51, 'HTTP는 비지속 연결만 쓰고 SMTP는 지속 연결만 쓴다는 말이 맞는가?', 'HTTP/1.x는 지속·비지속 모두 가능하다. HTTP/1.1은 기본적으로 지속 연결이다. SMTP도 한 TCP 연결을 유지해 여러 메일을 전송할 수 있다.']
  ].map(([chapter, page, q, answer], index) => ({
    id: 'dc-final-extra-' + (index + 1), src: [chapter, page], q, answers: [answer], supplement: true
  }));
  const cards = [...(window.RECALL_CARDS || []).filter(({src:[chapter, page]}) =>
    chapter === 'dc12' || chapter === 'dc11' || (chapter === 'dc09' && (page <= 74 || (page >= 89 && page <= 94)))
  ), ...supplements].sort((a, b) =>
    Object.keys(decks).indexOf(a.src[0]) - Object.keys(decks).indexOf(b.src[0]) || a.src[1] - b.src[1]
  );
  const byId = new Map(cards.map(card => [card.id, card]));
  const $ = id => document.getElementById(id);
  const esc = text => String(text).replace(/[&<>"']/g, ch => ({'&':'&amp;', '<':'&lt;', '>':'&gt;', '"':'&quot;', "'":'&#39;'})[ch]);
  const clone = value => JSON.parse(JSON.stringify(value));
  function read(key) {
    try { return JSON.parse(localStorage.getItem(key)); }
    catch { return null; }
  }

  const legacy = read('study-recall-v1')?.records || {};
  const saved = read(KEY);
  const state = saved?.version === 1 ? saved : {
    version: 1, deck: 'all', order: 'lecture', priority: true, results: {}, rounds: {}, weakOnly: false, undo: null
  };
  const ratings = [
    {label:'다시', gap:3}, {label:'어려움', gap:7}, {label:'Good', gap:15}, {label:'쉬움', gap:null}
  ];
  const inDeck = () => cards.filter(card => state.deck === 'all' || card.src[0] === state.deck);
  function weakness(id) {
    const result = state.results[id];
    if (result) return result.last <= 2 ? 2 + result.wrongs : 0;
    const previous = legacy[id];
    if (!previous) return 0;
    if (previous.lastCorrect === false || previous.lastRating === 1) return 3 + (previous.lapses || 0);
    return previous.lastRating === 2 ? 2 : 0;
  }
  const roundKey = () => state.deck + (state.weakOnly ? ':weak' : '');
  function ordered(chosen) {
    if (state.order === 'random') {
      for (let i = chosen.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [chosen[i], chosen[j]] = [chosen[j], chosen[i]];
      }
    }
    if (state.priority) chosen.sort((a, b) => weakness(b.id) - weakness(a.id));
    return chosen.map(card => card.id);
  }
  function freshRound() {
    const queue = ordered(inDeck().filter(card => !state.weakOnly || weakness(card.id)));
    return {queue, repeat: [], step: 0, current: null, shown: false};
  }
  const round = () => state.rounds[roundKey()] ||= freshRound();
  function next(session) {
    session.repeat.sort((a, b) => a.due - b.due);
    const repeatDue = session.repeat[0]?.due <= session.step;
    if (repeatDue || (!session.queue.length && session.repeat.length)) return session.repeat.shift().id;
    return session.queue.shift() || null;
  }
  let lastStored;
  try { lastStored = localStorage.getItem(KEY); } catch {}
  let conflict = false;
  function save() {
    try {
      if (conflict || localStorage.getItem(KEY) !== lastStored) {
        conflict = true;
        $('save').textContent = '다른 탭에서 기록이 변경됐어요. 새로고침해 주세요.';
        return;
      }
      lastStored = JSON.stringify(state);
      localStorage.setItem(KEY, lastStored);
      $('save').textContent = '이 브라우저에 저장됨';
    } catch { $('save').textContent = '이 브라우저에 저장할 수 없어요'; }
  }
  function render(focus = false) {
    const session = round();
    if (!session.current) session.current = next(session);
    const card = byId.get(session.current);
    const all = inDeck();
    const results = all.map(item => state.results[item.id]).filter(Boolean);
    const total = results.reduce((sum, item) => sum + item.count, 0);
    const remembered = results.reduce((sum, item) => sum + item.good, 0);
    const weak = all.filter(item => weakness(item.id)).length;
    const remaining = session.queue.length + session.repeat.length + Number(Boolean(card));
    $('deck').value = state.deck;
    $('order').value = state.order;
    $('priority').checked = state.priority;
    $('undo').disabled = !state.undo;
    $('weak').disabled = !state.weakOnly && !weak;
    $('weak').textContent = state.weakOnly ? '전체 카드로 돌아가기' : '취약 카드 재복습';
    $('stats').innerHTML = [[`${results.length}/${all.length}`, '본 카드'], [total, '평가 횟수'], [total ? Math.round(100 * remembered / total) + '%' : '—', 'Good 이상'], [weak, '취약 카드']]
      .map(([value, label]) => `<div><b>${value}</b><span>${label}</span></div>`).join('');
    if (!card) {
      $('card').innerHTML = '<h2>이번 라운드를 마쳤어요</h2><p>새 라운드를 시작하거나 취약 카드만 다시 볼 수 있어요.</p>';
      $('actions').replaceChildren();
    } else {
      const [chapter, page] = card.src;
      const [label, pdf] = decks[chapter];
      $('card').innerHTML = `<div class="card-meta"><span>${label}</span><span>남은 카드 ${remaining}장</span>${state.weakOnly ? '<span class="badge">취약 카드</span>' : ''}${card.supplement ? '<span class="badge">보충</span>' : ''}</div>
        <h2>${esc(card.q)}</h2>${session.shown ? `<div class="answer"><strong>정답</strong><p>${esc(card.answers.join(' / '))}</p>${card.why ? `<p>${esc(card.why)}</p>` : ''}<a href="original/${pdf}#page=${page}" target="_blank" rel="noopener">강의 PDF · ${page}쪽</a></div>` : ''}`;
      $('actions').innerHTML = session.shown ? ratings.map(({label, gap}, i) =>
        `<button type="button" data-rating="${i + 1}" ${i === 2 ? 'class="primary"' : ''}>${label}<kbd>${i + 1}</kbd><small>${gap ? gap + '장 뒤' : '완료'}</small></button>`
      ).join('') : '<button type="button" class="primary" id="reveal">정답 보기 <kbd>Space</kbd></button>';
    }
    save();
    if (focus) $('card').focus({preventScroll:true});
  }

  function reveal() {
    if (!round().current || round().shown) return;
    round().shown = true;
    render(true);
  }
  function grade(rating) {
    const session = round();
    const id = session.current;
    if (!id) return;
    state.undo = {key:roundKey(), session:clone(session), id, result:state.results[id] || null};
    const old = state.results[id] || {count:0, wrongs:0, good:0};
    state.results[id] = {count:old.count + 1, wrongs:old.wrongs + Number(rating === 1), good:old.good + Number(rating >= 3), last:rating};
    session.step++;
    const gap = ratings[rating - 1].gap;
    if (gap) session.repeat.push({id, due:session.step + gap});
    session.shown = false;
    session.current = next(session);
    render(true);
  }
  function undo() {
    if (!state.undo) return;
    const {key, session, id, result} = state.undo;
    const [deck, mode] = key.split(':');
    state.deck = deck;
    state.weakOnly = mode === 'weak';
    state.rounds[key] = session;
    if (result) state.results[id] = result;
    else delete state.results[id];
    state.undo = null;
    render(true);
  }
  function reorder() {
    for (const session of Object.values(state.rounds)) {
      const pending = new Set(session.queue);
      session.queue = ordered(cards.filter(card => pending.has(card.id)));
    }
    state.undo = null;
    render(true);
  }

  $('deck').onchange = event => {
    state.deck = event.target.value;
    state.weakOnly = false;
    render(true);
  };
  $('order').onchange = event => { state.order = event.target.value; reorder(); };
  $('priority').onchange = event => { state.priority = event.target.checked; reorder(); };
  $('undo').onclick = undo;
  $('weak').onclick = () => {
    state.weakOnly = !state.weakOnly;
    if (state.weakOnly && !state.rounds[roundKey()]?.current) delete state.rounds[roundKey()];
    render(true);
  };
  $('restart').onclick = () => {
    state.undo = null;
    delete state.rounds[roundKey()];
    render(true);
  };
  $('actions').onclick = event => {
    const button = event.target.closest('button');
    if (button?.id === 'reveal') reveal();
    if (button?.dataset.rating) grade(Number(button.dataset.rating));
  };
  window.addEventListener('keydown', event => {
    if (event.defaultPrevented || event.repeat || event.isComposing || event.ctrlKey || event.metaKey || event.altKey ||
        event.target.closest('input, textarea, select, [contenteditable], summary, a')) return;
    const ratingKey = /^[1-4]$/.test(event.key) ? event.key :
      /^Digit([1-4])$/.exec(event.code)?.[1];
    if (ratingKey && !event.shiftKey && round().current) {
      event.preventDefault();
      grade(Number(ratingKey));
    } else if (event.code === 'Space' || event.key === ' ') {
      if (event.target.closest('button')) return;
      event.preventDefault();
      if (round().shown) grade(3);
      else reveal();
    } else if (event.key.toLowerCase() === 'z' || event.code === 'KeyZ') {
      event.preventDefault();
      undo();
    }
  });
  window.addEventListener('storage', event => {
    if (event.key === KEY && event.newValue !== lastStored) {
      conflict = true;
      $('save').textContent = '다른 탭에서 기록이 변경됐어요. 새로고침해 주세요.';
    }
  });
  render();
})();
