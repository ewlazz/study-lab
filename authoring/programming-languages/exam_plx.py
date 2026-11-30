"""프로그래밍언어론 기말 추가 장(PL 10·11)의 단답·참거짓·실행 결과 문항 → dist/exam-bank-pl2.js. 실행: python3 exam_plx.py
모든 문항은 src 쪽 내용에 근거하고, 실행 결과 문항은 gcc·g++·javac로 직접 실행해 확인했다."""
import json, os
ITEMS = []
def S(cid, page, q, answer, why): ITEMS.append(dict(type='short', src=[cid, page], q=q, answer=answer, why=why))
def T(cid, page, q, answer, why): ITEMS.append(dict(type='tf', src=[cid, page], q=q, answer=answer, why=why))
def K(cid, page, q, code, answer, why): ITEMS.append(dict(type='code', src=[cid, page], q=q, code=code, answer=answer, why=why))

# ---- pl10: Control I
S('pl10', 6, '(3 + 4) * (5 - 6)를 후위(postfix) 표기로 쓰면? (공백으로 구분)', ['3 4 + 5 6 - *', '34+56-*', '3 4 + 5 6 − *'], 'PL10 6쪽: ((3 4) + (5 6) -) * → 3 4 + 5 6 - *.')
S('pl10', 7, '피연산자를 먼저 모두 평가한 뒤 연산자를 적용하는 평가 방식은? (영어 두 단어 또는 한글)', ['applicative order', '적용 순서', '적용 순서 평가', 'strict evaluation', '엄격한 평가'], 'PL10 7쪽: Strict Evaluation: Applicative Order.')
S('pl10', 14, 'Boolean 식을 왼쪽부터 평가하다가 전체 값이 정해지면 멈추는 평가는?', ['단락 평가', 'short-circuit evaluation', 'short-circuit', '단락평가'], 'PL10 14쪽.')
S('pl10', 15, 'Ada에서 단락 평가를 하는 "and" 연산자는? (두 단어)', ['and then'], 'PL10 15쪽: and then / or else.')
S('pl10', 23, 'Haskell의 lazy evaluation은 pass by name에 무엇을 더한 것인가?', ['memoization', '메모이제이션', '메모화'], 'PL10 23쪽: pass by name + memoization.')
S('pl10', 27, 'Guarded if에서 Bi로 쓰이는 Boolean 식을 부르는 이름은?', ['guard', '가드', 'guards'], 'PL10 27쪽.')
S('pl10', 28, 'Guarded if가 첫 번째 참인 가드를 고른다고 정하지 않아서 생기는 성질은?', ['비결정성', 'nondeterminism', '비결정적', 'non-determinism'], 'PL10 28쪽.')
S('pl10', 29, 'Ada에서 여러 end if가 쌓이는 것을 막아 주는 키워드는?', ['elsif'], 'PL10 29쪽.')
S('pl10', 44, '"GOTO statement considered harmful"(1968)을 쓴 사람은?', ['Dijkstra', 'E. W. Dijkstra', '다익스트라', 'Edsger Dijkstra'], 'PL10 44쪽.')
S('pl10', 59, '처리기가 없을 때 예외가 메서드 호출을 거슬러 올라가는 것을 무엇이라 하는가?', ['전파', 'propagation', '예외 전파', 'exception propagation'], 'PL10 59쪽.')
S('pl10', 60, 'Java, C++, Python이 쓰는, 처리기 다음 코드로 제어가 가는 모델은?', ['종료 모델', 'termination model', 'termination'], 'PL10 60쪽.')
S('pl10', 66, '예외 검사를 pragma Suppress로 비활성화할 수 있는 언어는?', ['Ada', '에이다'], 'PL10 66쪽 표.')
T('pl10', 8, 'C는 부분식을 항상 왼쪽에서 오른쪽으로 평가하도록 규정한다.', False, 'C는 평가 순서를 정하지 않았습니다(unspecified). 왼쪽→오른쪽 고정은 Java입니다(PL10 8쪽).')
T('pl10', 12, 'C의 순차(콤마) 연산자는 왼쪽에서 오른쪽으로 평가하도록 명시되어 있다.', True, 'PL10 12쪽: Left to right (this is indeed specified in C).')
T('pl10', 22, '부수 효과가 없으면 정상 순서 평가는 프로그램의 의미를 바꾸지 않는다.', True, 'PL10 22쪽.')
T('pl10', 24, 'C 매크로는 정상 순서 평가 전략의 한 구현이다.', False, '글자 치환으로 흉내만 낼 뿐 평가 전략이 아닙니다. 펼친 뒤에는 적용 순서로 평가됩니다(PL10 24쪽).')
T('pl10', 32, 'Ada의 case문은 가능한 값을 빠뜨리면 컴파일 시간 오류가 난다.', True, 'PL10 32~33쪽: exhaustive.')
T('pl10', 36, 'C와 Java 모두 while의 조건식은 반드시 Boolean이어야 한다.', False, 'Ada·Java는 Boolean 필수, C·C++은 아닙니다(PL10 36쪽).')
T('pl10', 40, 'Pascal에서 for 반복의 범위는 반복에 들어갈 때 한 번만 평가된다.', True, 'PL10 40쪽: 진입 시 딱 한 번 평가(정적).')
T('pl10', 56, '메모리 할당 실패(new)는 비동기 예외의 예이다.', False, '동기 예외의 예입니다(PL10 56쪽). 비동기는 하드웨어 고장·통신 문제 같은 외부 문제입니다.')
T('pl10', 58, '사용자 정의 예외는 런타임 시스템이 자동으로 발생시킨다.', False, '사용자 정의 예외는 직접(manually) 발생시켜야만 합니다(PL10 58쪽).')
K('pl10', 10, '다음 C 코드를 인자를 오른쪽에서 왼쪽으로 평가하는 컴파일러로 실행하면 출력은?',
  '#include <stdio.h>\nint x = 1;\nint f() { x += 1; return x; }\nint p(int a, int b) { return a + b; }\nint main() {\n    printf("%d\\n", p(x, f()));\n    return 0;\n}',
  ['4'], 'f()가 먼저: x = 2, 반환 2 → x를 읽으면 2 → 2 + 2 = 4. 왼쪽부터면 3(PL10 10쪽). gcc 13은 4, clang 18은 3을 출력했습니다.')
K('pl10', 12, '다음 C 코드의 출력은?',
  'int x = 1;\nint y = 2;\nx = (x = x + 1, y++, x + y);\nprintf("%d\\n", x);',
  ['5'], 'x = 2 → y = 3 → x + y = 5 (PL10 12쪽).')
K('pl10', 31, '다음 C 코드의 출력을 한 줄에 공백으로 구분해 쓰시오.',
  'int n = 2;\nswitch (n) {\n    case 1: printf("one ");\n    case 2: printf("two ");\n    case 3: printf("three ");\n    default: printf("other ");\n}',
  ['two three other'], 'break가 없어 case 2부터 끝까지 fall-through(PL10 31쪽).')
K('pl10', 46, '다음 Java 코드가 출력하는 줄은 모두 몇 줄인가?',
  'outer:\nfor (int i = 0; i < 3; i++) {\n    for (int j = 0; j < 3; j++) {\n        if (j == 1) continue outer;\n        System.out.println("i=" + i + ", j=" + j);\n    }\n}',
  ['3', '3줄'], '각 i에서 j = 0만 출력: i=0,j=0 / i=1,j=0 / i=2,j=0 (PL10 46쪽).')
K('pl10', 62, '다음 Java 메서드의 출력을 한 줄에 이어 쓰시오. (예: ABCD)',
  'try {\n    System.out.print("A");\n    int x = 10 / 0;\n    System.out.print("B");\n} catch (ArithmeticException e) {\n    System.out.print("C");\n}\nSystem.out.print("D");',
  ['ACD', 'A C D', 'A,C,D'], '종료 모델: 예외 이후 B는 버려지고 C, D (PL10 62쪽).')

counters = {}
out = []
for it in ITEMS:
    cid = it['src'][0]
    key = (cid, it['type'])
    counters[key] = counters.get(key, 0) + 1
    tag = {'short': 's', 'tf': 't', 'code': 'c'}[it['type']]
    out.append(dict(id=f"plx-{cid}-{tag}{counters[key]:02d}", course='programming-languages', **it))
ids = [d['id'] for d in out]
assert len(ids) == len(set(ids))
path = os.path.normpath(os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', '..', 'dist', 'exam-bank-pl2.js'))
with open(path, 'w', encoding='utf-8') as f:
    f.write('/* 프로그래밍언어론 기말 추가 장(PL 10·11) 문항: 단답·참거짓·실행 결과. 생성 파일: authoring/programming-languages/exam_plx.py\n'
            ' * 모든 문항은 src 쪽 내용에 근거하며 실행 결과 문항은 직접 실행해 확인했다. */\n')
    f.write('(window.EXAM_BANK=window.EXAM_BANK||[]).push(\n' + ',\n'.join(json.dumps(d, ensure_ascii=False, separators=(',', ':')) for d in out) + '\n);\n')
print(len(out), {k: v for k, v in counters.items()})
