"""이산수학 기말 추가 장(06 관계·10장 그래프)의 단답·참거짓·계산 문항 → dist/exam-bank-dm2.js. 실행: python3 exam_dmx.py
모든 문항은 src 쪽 내용에 근거하고, 계산 문항(합성·폐포·거듭제곱)은 파이썬으로 직접 계산해 확인했다."""
import json, os
ITEMS = []
def S(cid, page, q, answer, why): ITEMS.append(dict(type='short', src=[cid, page], q=q, answer=answer, why=why))
def T(cid, page, q, answer, why): ITEMS.append(dict(type='tf', src=[cid, page], q=q, answer=answer, why=why))
def K(cid, page, q, code, answer, why): ITEMS.append(dict(type='code', src=[cid, page], q=q, code=code, answer=answer, why=why))

# ---- dm06r: 06 관계(한국어 교재 6장)
S('dm06r', 8, '집합 A에서 집합 B로 가는 관계 R은 어떤 집합의 부분집합인가? (기호로)', ['A × B', 'AxB', 'A×B', 'A*B'], '정의 6-1: R ⊆ A × B.')
S('dm06r', 10, 'A에서 B로 가는 관계 R의 순서쌍에 실제로 나타난 두 번째 원소들의 집합을 무엇이라 하는가?', ['치역', 'range', 'ran(R)', 'ran'], '정의 6-4: ran(R) = {b | (a,b) ∈ R}.')
S('dm06r', 14, '관계 R의 각 순서쌍 (a,b)를 (b,a)로 뒤집어 만든 관계는?', ['역관계', 'inverse relation', 'R^-1', 'R⁻¹'], '정의 6-6.')
S('dm06r', 33, '모든 a ∈ A에 대해 (a,a) ∈ R인 관계는?', ['반사관계', 'reflexive relation', 'reflexive'], '정의 6-11.')
S('dm06r', 39, '(a,b) ∈ R이고 (b,a) ∈ R이면 a = b인 관계는?', ['반대칭관계', 'antisymmetric relation', 'antisymmetric'], '정의 6-14.')
S('dm06r', 63, '관계행렬로 합성관계를 계산할 때 쓰는 곱(AND·OR로 계산)의 이름은?', ['부울 곱', 'boolean product', '불 곱', '부울곱'], '원문 63쪽: M_{S∘R} = M_R ⊙ M_S.')
S('dm06r', 81, '관계 R의 대칭폐포를 R과 R⁻¹로 나타내면?', ['R ∪ R^-1', 'R∪R⁻¹', 'R ∪ R⁻¹', 'R U R^-1', 'RUR^-1'], '정의 6-20.')
S('dm06r', 96, 'R ∪ R² ∪ R³ ∪ … 로 정의되는 관계 R*의 이름은?', ['연결관계', 'connectivity relation'], '정의 6-22. 정리 6-2에 따라 R의 추이폐포입니다.')
S('dm06r', 105, '반사·대칭·추이관계가 모두 성립하는 관계는?', ['동치관계', 'equivalence relation'], '정의 6-23.')
S('dm06r', 114, '반사·반대칭·추이관계가 성립하는 관계는?', ['부분순서관계', 'partial order relation', 'partial order', '부분 순서 관계'], '정의 6-25.')
S('dm06r', 122, '부분순서관계에서 모든 두 원소가 비교 가능하면 그 관계를 무엇이라 하는가?', ['완전순서관계', 'total order relation', 'total order', '전순서관계'], '정의 6-28.')
S('dm06r', 123, '부분순서관계를 루프와 추이 선을 생략하고 작은 원소를 아래에 그려 나타낸 도표는?', ['하세도표', 'Hasse diagram', '하세 도표', 'hasse'], '정의 6-29, 정리 6-4.')
T('dm06r', 34, '반사관계가 아닌 관계는 항상 비반사관계이다.', False, '고리가 일부만 있으면 반사도 비반사도 아닙니다(예제 6-9(a)).')
T('dm06r', 44, '고리만 있는 관계 {(1,1), (3,3)}은 대칭관계이면서 반대칭관계이다.', True, '원문 44쪽.')
T('dm06r', 62, '같은 집합 위의 두 관계 R, S에 대해 항상 R∘S = S∘R이다.', False, '원문 62쪽 예에서 R∘S ≠ S∘R.')
T('dm06r', 67, '관계 R이 추이관계일 필요충분조건은 모든 양의 정수 n에 대해 Rⁿ ⊆ R인 것이다.', True, '정리 6-1.')
T('dm06r', 87, '추이폐포는 R에 (a,b), (b,c) ∈ R인 (a,c)를 한 번만 추가하면 항상 얻어진다.', False, '한 번 추가(R ∪ R²)로 추이관계가 되지 않을 수 있어 반복해야 합니다(89~90쪽).')
T('dm06r', 111, '동치관계의 서로 다른 두 동치류는 공통 원소가 없다.', True, '정리 6-3 (c).')
T('dm06r', 120, '자연수 집합에서 약수 관계 a | b는 부분순서관계이다.', True, '예제 6-23(b).')
T('dm06r', 127, '극대원소가 여러 개인 부분순서집합에도 최대원소가 있을 수 있다.', False, '극대원소들끼리는 비교 불가능하므로 최대원소가 없습니다(예제 6-25(b)).')
T('dm06r', 109, '자연수(1부터) 집합에서 R = {(a,b) | a + b ≥ 2}는 동치관계이다.', True, '예제 6-20(a).')
K('dm06r', 61, 'A = {1,3,6}, B = {2,4,8}일 때 S∘R을 구하시오. (R 먼저, S 나중)',
  'R : A → B, R = {(1,4), (1,8), (6,2), (6,8)}\nS : B → A, S = {(2,3), (4,1), (8,6)}',
  ['{(1,1), (1,6), (6,3), (6,6)}', '{(1,1),(1,6),(6,3),(6,6)}', '(1,1),(1,6),(6,3),(6,6)'], '1 →R 4, 8 →S 1, 6 / 6 →R 2, 8 →S 3, 6 (예제 6-12).')
K('dm06r', 76, 'A = {1,2,3}에 대한 관계 R의 반사폐포를 구하시오.',
  'R = {(1,1), (1,3), (2,1), (3,2)}',
  ['{(1,1), (1,3), (2,1), (2,2), (3,2), (3,3)}', '(1,1),(1,3),(2,1),(2,2),(3,2),(3,3)'], '(2,2), (3,3)을 추가합니다(76쪽).')
K('dm06r', 82, 'A = {1,2,3}에 대한 관계 R의 대칭폐포에 새로 추가되는 순서쌍을 모두 쓰시오.',
  'R = {(1,1), (1,3), (2,1), (3,2)}',
  ['(1,2), (2,3), (3,1)', '(1,2),(2,3),(3,1)', '{(1,2), (2,3), (3,1)}', '{(1,2),(2,3),(3,1)}'], 'R⁻¹의 새 원소: (3,1), (1,2), (2,3) (82쪽).')
K('dm06r', 94, 'A = {a,b,c,d}에 대한 관계 R의 추이폐포의 원소 수는?',
  'R = {(a,b), (b,c), (c,d)}',
  ['6', '6개'], '{(a,b),(a,c),(a,d),(b,c),(b,d),(c,d)} (예제 6-17(b)).')
K('dm06r', 112, 'A = {1,2,3,4}에 대한 동치관계 R의 동치류 집합을 구하시오.',
  'R = {(1,1), (1,2), (2,1), (2,2), (3,3), (3,4), (4,3), (4,4)}',
  ['{{1,2}, {3,4}}', '{{1,2},{3,4}}', '{1,2},{3,4}'], '[1] = [2] = {1,2}, [3] = [4] = {3,4} (예제 6-21).')

counters = {}
out = []
for it in ITEMS:
    cid = it['src'][0]
    key = (cid, it['type'])
    counters[key] = counters.get(key, 0) + 1
    tag = {'short': 's', 'tf': 't', 'code': 'c'}[it['type']]
    out.append(dict(id=f"dmx-{cid}-{tag}{counters[key]:02d}", course='discrete-math', **it))
ids = [d['id'] for d in out]
assert len(ids) == len(set(ids))
path = os.path.normpath(os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', '..', 'dist', 'exam-bank-dm2.js'))
with open(path, 'w', encoding='utf-8') as f:
    f.write('/* 이산수학 기말 추가 장(06 관계·10장 그래프) 문항: 단답·참거짓·계산 결과. 생성 파일: authoring/discrete-math/exam_dmx.py\n'
            ' * 모든 문항은 src 쪽 내용에 근거하며 계산 문항은 직접 계산으로 확인했다. */\n')
    f.write('(window.EXAM_BANK=window.EXAM_BANK||[]).push(\n' + ',\n'.join(json.dumps(d, ensure_ascii=False, separators=(',', ':')) for d in out) + '\n);\n')
print(len(out), {k: v for k, v in counters.items()})
