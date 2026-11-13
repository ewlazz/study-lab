"""데이터통신 기말 추가 장(10주차-2·11주차·12주차) 교재 원고 공용 도우미.
각 원고 파일은 book('<장 id>')로 그 장의 S·L을 얻는다. 쪽 번호와 순서는 원문(강의 PPT/PDF를 PDF로 변환한 것)을 그대로 따른다.
형식은 데이터중심머신러닝 07(ml07_common.py)과 같은 v2: 쪽마다 core/analogy/examples/steps/trap/recap + 퀴즈 2~3개."""
BOOKS = {}


def E(title='', work='', answer='', note='', label='풀이', answer_label='답'):
    d = dict(title=title, code=work.strip('\n'), lang='', codeLabel=label, out=answer.strip('\n'), note=note, error=False)
    if answer:
        d['outLabel'] = answer_label
    return d


def Q(question, options, why, reasons=None):
    """첫 번째 선택지가 정답이다(화면에서는 순서를 섞어 보여 준다)."""
    assert 2 <= len(options) <= 4, question
    assert len(set(options)) == len(options), question
    if reasons is not None:
        assert len(reasons) == len(options), question
    return [question, list(options), why] + ([list(reasons)] if reasons else [])


def R(original, checked, label='원문 확인 필요', ask='필요하면 강의에서 확인하세요.'):
    """원문 그대로(original)와 확인한 내용(checked)을 분리해 둔다."""
    return dict(original=original, checked=checked, label=label, ask=ask)


def book(cid):
    pages = BOOKS.setdefault(cid, {})

    def S(n, title, explanation, role='안내'):
        assert n not in pages, (cid, n)
        pages[n] = dict(page=n, title=title, explanation=explanation, kind='structure', role=role)

    def L(n, title, intro, core, analogy, examples, steps, trap, recap, quizzes, review=None, role=None):
        assert n not in pages, (cid, n)
        assert 2 <= len(quizzes) <= 3, (cid, n)
        assert core and steps and trap and recap and examples, (cid, n)
        p = dict(page=n, title=title, explanation=intro, kind='lesson',
                 lesson=dict(core=list(core), analogy=analogy, examples=list(examples), steps=list(steps),
                             trap=[trap] if isinstance(trap, str) else list(trap), recap=recap, source=f'PDF {n}쪽'),
                 quizzes=quizzes)
        if review:
            p['review'] = review
        if role:
            p['role'] = role
        pages[n] = p
    return S, L
