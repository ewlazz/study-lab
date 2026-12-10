const { test } = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');

function open(storage = new Map()) {
  const elements = new Map();
  const element = id => {
    if (!elements.has(id)) elements.set(id, {classList:{toggle(){}},focus(){}});
    return elements.get(id);
  };
  const events = {};
  const window = {addEventListener(type, callback) { events[type] = callback; }};
  const context = vm.createContext({
    window, document:{getElementById:element}, structuredClone, URLSearchParams, location:{search:''},
    localStorage:{getItem:key => storage.get(key) ?? null,setItem:(key,value) => storage.set(key,value)}
  });
  for (const script of ['recall-cards-extra.js','dc-final-cards.js','dc-final.js']) {
    vm.runInContext(fs.readFileSync(path.join(__dirname,'../dist',script),'utf8'),context);
  }
  function key(key, options = {}) {
    let prevented = false;
    const {type = 'keydown',...event} = options;
    events[type]({key, target:{closest:() => null}, preventDefault(){prevented=true;}, ...event});
    return prevented;
  }
  function start(deck,order = 'lecture') {
    element('deck').value = deck;
    element('order').value = order;
    element('start').onclick();
  }
  const state = () => JSON.parse(storage.get('study-dc-final-v2'));
  return {storage,element,key,start,state,cards:window.DCFinalCards};
}

test('numeric grades require a visible answer, Space never scrolls, and held keys do not grade', () => {
  const app = open();
  const original = app.state();
  app.key('1');
  assert.deepEqual(app.state(),original);
  assert.equal(app.key(' ',{code:'Space',repeat:true}),true);
  assert.deepEqual(app.state(),original);
  assert.equal(app.key(' ',{code:'Space'}),true);
  assert.equal(app.state().round.shown,true);
  app.key('4',{repeat:true});
  app.key('4',{target:{closest:() => true}});
  assert.deepEqual(app.state().round.counts,[0,0,0,0]);
  app.key(' ',{code:'Space'});
  assert.deepEqual(app.state().round.counts,[0,0,1,0]);
  assert.equal(app.state().round.shown,false);
});

test('physical digit and keypad codes work after reveal when the key label differs', () => {
  const app = open();
  app.key(' ');
  app.key('ArrowDown',{code:'Numpad2'});
  app.key(' ');
  app.key('Process',{code:'Digit4',isComposing:true});
  assert.deepEqual(app.state().round.counts,[0,1,0,1]);
});

test('Chrome keyup-only grades work and paired key events cannot grade twice', () => {
  const app = open();
  for (const [index,digit] of ['1','2','3','4'].entries()) {
    app.key(digit,{type:'keyup',code:'Digit'+digit});
    assert.equal(app.state().round.counts[index],0);
    app.key(' ');
    app.key(digit,{type:'keyup',code:'Digit'+digit,target:{closest:() => true}});
    assert.equal(app.state().round.counts[index],0);
    app.key(digit,{type:'keyup',code:'Digit'+digit});
    assert.equal(app.state().round.counts[index],1);
  }
  app.key(' ');
  app.key('1',{code:'Digit1'});
  app.key(' ');
  app.key('1',{type:'keyup',code:'Digit1'});
  assert.deepEqual(app.state().round.counts,[2,1,1,1]);
  assert.equal(app.state().round.shown,true);
});

test('digit fallback accepts legacy key code and deduplicates mismatched codes on release', () => {
  const app = open();
  app.key(' ');
  app.key('Unidentified',{keyCode:50,defaultPrevented:true});
  assert.deepEqual(app.state().round.counts,[0,1,0,0]);
  app.key(' ');
  app.key('2',{type:'keyup',code:'Digit2'});
  assert.deepEqual(app.state().round.counts,[0,1,0,0]);
  app.key('Unidentified',{type:'keyup',keyCode:100});
  assert.deepEqual(app.state().round.counts,[0,1,0,1]);
});

test('ratings insert after 3, 7 or 15 queued cards and a later Good completes', () => {
  for (const [rating,delay] of [['1',3],['2',7],['3',15]]) {
    const app = open();
    const before = app.state().round.queue;
    app.key(' ');
    app.key(rating);
    let round = app.state().round;
    assert.equal(round.queue.indexOf(before[0]),delay);
    assert.equal(round.shown,false);
    assert.deepEqual(app.state().weak,rating === '3' ? [] : [before[0]]);
    assert.equal(app.element('repeat-count').textContent,1);
    for (let i = 0; i < delay; i++) { app.key(' '); app.key('4'); }
    round = app.state().round;
    assert.equal(round.queue[0],before[0]);
    app.key(' ');
    app.key('3');
    assert.ok(app.state().round.done.includes(before[0]));
    assert.equal(app.state().round.queue.includes(before[0]),false);
  }
});

test('undo restores queue, answer, completed cards, counters and weak status, including after reload', () => {
  let app = open();
  for (const rating of ['4','1']) {
    app.element('card').onclick();
    const before = app.state();
    app.key(rating);
    app = open(app.storage);
    app.key('z');
    assert.deepEqual(app.state().round,before.round);
    assert.deepEqual(app.state().weak,before.weak);
    assert.deepEqual(app.state().evaluated,before.evaluated);
  }
  const before = app.state().round;
  app.element('skip').onclick();
  assert.deepEqual(app.state().round.queue,[...before.queue.slice(1),before.queue[0]]);
  assert.deepEqual(app.state().round.counts,before.counts);
  app.key('z');
  assert.deepEqual(app.state().round,before);
});

test('deck selection restricts cards, clamps short repeats, and offers weak review on completion', () => {
  const app = open();
  app.start('dc11');
  const mobile = app.cards.filter(card => card.src[0] === 'dc11').map(card => card.id);
  assert.deepEqual(app.state().round.queue,[...mobile]);
  app.key(' ');
  app.key('2');
  app.start('weak','priority');
  assert.deepEqual(app.state().round.queue,[mobile[0]]);
  assert.equal(app.element('new-count').textContent,0);
  assert.equal(app.element('repeat-count').textContent,1);
  app.key(' ');
  app.key('3');
  assert.deepEqual(app.state().round.queue,[mobile[0]]);
  app.key(' ');
  app.key('3');
  assert.match(app.element('card').innerHTML,/복습 완료/);
  assert.match(app.element('actions').innerHTML,/취약 카드 다시 복습/);
  app.start('wrong');
  assert.deepEqual(app.state().round.queue,[...app.cards.filter(card => card.focus).map(card => card.id)]);
});
