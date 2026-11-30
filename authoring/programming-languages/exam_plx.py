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

# ---- pl11: Control II (Procedures and Environments)
S('pl11', 4, '프로시저의 두 구성 요소 중 이름·형식 매개변수·반환 타입을 담는 부분은?', ['명세', 'specification', '인터페이스', 'interface'], 'PL11 4쪽: Specification (or interface) + Body.')
S('pl11', 14, '본문 없이 명세만 적어 타입을 알리는 것은? (선언 / 정의)', ['선언', 'declaration'], 'PL11 14쪽.')
S('pl11', 24, 'C에서 배열 인자가 첫 원소의 주소로 바뀌어 전달되는 현상의 영어 이름은?', ['Array-to-Pointer Decay', 'array to pointer decay', 'decay', '배열-포인터 변환'], 'PL11 24쪽.')
S('pl11', 26, '형식 매개변수가 실 매개변수의 별칭(alias)이 되는 전달 방식은?', ['참조 전달', 'pass by reference', 'call by reference'], 'PL11 26쪽.')
S('pl11', 33, '"별칭 없는 참조 전달"이라 불리는 전달 방식은?', ['값-결과 전달', 'pass by value-result', 'call by value-result', '값 결과 전달'], 'PL11 33쪽.')
S('pl11', 36, '이름 전달을 사용한 언어로 원문이 든 것은?', ['Algol 60', 'Algol60', 'ALGOL 60', '알골60'], 'PL11 36쪽.')
S('pl11', 48, '안쪽 블록의 같은 이름 선언이 바깥 선언을 가리는 현상은?', ['범위 구멍', 'scope hole'], 'PL11 48쪽.')
S('pl11', 50, '스택에서 이전 활성 레코드를 가리키는 링크는? (동적 링크의 다른 이름)', ['제어 링크', 'control link'], 'PL11 50·64쪽.')
S('pl11', 62, '지역 변수의 주소를 구하는 식은? (ep 사용)', ['ep + offset', 'ep+offset'], 'PL11 62·66쪽.')
S('pl11', 64, '비지역 변수 접근을 위해 정의 환경을 가리키는 링크는? (정적 링크의 다른 이름)', ['접근 링크', 'access link'], 'PL11 64쪽.')
S('pl11', 74, '인접한 자유 블록을 합쳐 큰 연속 블록을 만드는 과정은?', ['병합', 'coalescing', '집약'], 'PL11 74쪽.')
S('pl11', 78, '공간이 바닥날 때 도달 가능한 블록을 표시하고 나머지를 회수하는 GC 방법은?', ['mark and sweep', '표시-수거', '마크 앤 스윕', '표시 수거'], 'PL11 78쪽.')
T('pl11', 13, 'C++에서 기본값이 있는 매개변수는 매개변수 목록의 어디에나 둘 수 있다.', False, '기본값 매개변수는 마지막(뒤쪽)에 있어야 합니다(PL11 13쪽).')
T('pl11', 21, 'Java에서 객체를 인자로 넘기는 것은 참조 전달이다.', False, '객체 참조값의 값 전달입니다(PL11 21·25·40쪽).')
T('pl11', 35, '값-결과 전달로 f(i, i)를 호출하면 끝날 때 i에 복사되는 순서가 정해져 있지 않아 결과가 미정일 수 있다.', True, 'PL11 35쪽: Unspecified Issues.')
T('pl11', 40, 'Ada의 in out 매개변수는 값-결과 전달로 구현된다.', True, 'PL11 40쪽.')
T('pl11', 53, '프로시저는 정의 환경을 여러 개 가질 수 있지만 호출 환경은 하나뿐이다.', False, '반대입니다. 정의 환경은 하나, 호출 환경은 여러 개(PL11 53쪽).')
T('pl11', 55, '자기 재귀가 없는 초기 FORTRAN은 프로시저마다 활성 레코드 하나를 정적으로 할당할 수 있었다.', True, 'PL11 55쪽.')
T('pl11', 64, '제어 링크는 프로그램 텍스트의 정적 형태에 따라 정해진다.', False, '제어 링크는 동적 동작(호출 관계), 접근 링크가 정적 형태에 따라 정해집니다(PL11 64쪽).')
T('pl11', 76, '참조 계수는 참조 수가 0이 되는 즉시 회수하는 eager 방법이다.', True, 'PL11 76쪽.')
T('pl11', 77, '참조 계수는 순환 참조된 블록도 항상 회수한다.', False, '순환 참조는 계수가 0이 되지 않아 회수되지 않을 수 있습니다(PL11 77쪽).')
K('pl11', 23, '다음 C 프로그램의 출력은?',
  'void f(int *p) {\n    p = (int *) malloc(sizeof(int));\n    *p = 0;\n}\nmain() {\n    int *q;\n    q = (int *) malloc(sizeof(int));\n    *q = 1;\n    f(q);\n    printf("%d\\n", q[0]);\n}',
  ['1'], '값 전달이라 p에 새 주소를 넣어도 q는 원래 칸(1)을 가리킵니다. 새 칸은 메모리 누수(PL11 23쪽).')
K('pl11', 31, '다음 C++ 프로그램의 출력은? (형식: q[0], a[0])',
  'void f(int * &p) { p = new int; *p = 0; }\nint main() {\n    int *q;\n    int a[10];\n    a[0] = 1;\n    q = a;\n    f(q);\n    printf("%d, %d\\n", q[0], a[0]);\n}',
  ['0, 1', '0,1'], 'p가 q의 별칭이라 q가 새 칸(0)을 가리키고 a[0]은 1 그대로(PL11 31쪽).')
K('pl11', 37, '이름 전달(pass by name)로 실행하면 호출 후 a[1], a[2]는? (형식: a[1], a[2])',
  'int i; int a[10];\nvoid inc(int x) { i++; x++; }\nmain() {\n    i = 1; a[1] = 1; a[2] = 2;\n    inc(a[i]);\n}',
  ['1, 3', '1,3'], 'x → a[i]: i++로 i = 2, 그다음 a[2]++ → a[2] = 3, a[1]은 그대로(PL11 37쪽).')
K('pl11', 39, '이름 전달로 실행하면 printf의 출력은? (형식: i, a[i])',
  'int a[3] = {1, 2, 3};\nint i;\nvoid swap(int x, int y) { int temp; temp = x; x = y; y = temp; }\nmain() {\n    i = 1;\n    swap(i, a[i]);\n    printf("%d, %d\\n", i, a[i]);\n}',
  ['2, 1', '2,1'], 'temp = i(1); i = a[1](2); a[2] = 1 → i = 2, a[2] = 1(PL11 39쪽).')
K('pl11', 65, '정적 범위 규칙으로 g(12)가 돌려주는 값은?',
  '{\n    int x = 1;\n    function g(z) { return x + z; }\n    function n() {\n        function f(y) { int x = y + 1; return g(x * y); };\n        f(3);\n    }\n    n();\n}',
  ['13'], 'g의 접근 링크는 전역 → x = 1, z = 12 → 13. 동적 범위라면 f의 x = 4로 16(PL11 65쪽).')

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
