"""PL 10 Control I 원고 3/3 · PDF 50~67쪽: 예외 처리(정의, 대안, 성질, 종류, 표현, 발생·전파·복귀, 설계 문제)"""
from plx_common import book, E, Q, R
S, L = book('pl10')

S(50, '구분 · 예외 처리',
  '마지막 단원 "Exception handling"의 구분 쪽입니다. 예외가 무엇인지, 예외 처리가 없으면 어떻게 하는지, 예외의 발생·전파·처리 후 흐름(재개 모델 vs 종료 모델)을 배웁니다.', role='구분 쪽')

L(51, '예외 메커니즘',
  '예외(exception)는 비정상적인 계산 상태로, 의미 제약을 어긴 것입니다(컴파일되는 코드의 구문 오류가 아님). 예외 처리의 목적은 견고한 프로그램을 만드는 것이고, 핵심은 비정상 상황을 정상 상황과 분리하는 것입니다.',
  ['예외 = 비정상적인 계산 상태(의미 제약 위반). 컴파일된 코드의 구문 오류가 아니다.',
   '예: 배열 범위 밖의 첨자, 0으로 나누기 등.',
   '목적: 견고한(robust) 프로그램 개발을 지원한다.',
   '본질: 비정상 상황을 정상 상황과 분리한다.',
   '문법적으로 필요한 것: ① 예외를 일으키는 수단(throw, raise) ② 예외를 처리하는 수단(try-catch, handler).'],
  '공연 진행표(정상 흐름)와 비상 대응 매뉴얼(예외 처리)을 따로 두는 것과 같습니다. 진행표에 "만약 정전이면…"을 줄마다 끼워 넣지 않고, 사고가 나면 매뉴얼로 넘어갑니다.',
  [E('예외인 것과 아닌 것', '''
int a[3]; a[5] = 1;      → 예외(실행 중 범위 위반) — Java: ArrayIndexOutOfBoundsException
x = 10 / 0;              → 예외(0으로 나누기)     — Java: ArithmeticException
int x = ;                → 예외 아님: 구문 오류라 애초에 컴파일되지 않음''', '', '', '예외는 "컴파일은 되었지만 실행 중 의미 규칙을 어긴 상태"입니다. (보충 예제)')],
  ['오류가 컴파일 시간에 잡히는지(구문 오류) 실행 중에 생기는지 구분한다.',
   '실행 중 의미 제약 위반이면 예외다.',
   '예외를 일으키는 문법(throw/raise)과 처리하는 문법(try-catch/handler)을 확인한다.'],
  ['구문 오류(syntax error)는 예외가 아닙니다. 원문: not a syntax error in compiled code.'],
  '예외 = 실행 중 비정상 계산 상태(의미 제약 위반, 구문 오류 아님). 목적: 견고한 프로그램. 비정상과 정상 분리. 발생(throw/raise) + 처리(try-catch/handler).',
  [Q('원문에 따르면 예외(exception)가 아닌 것은?',
     ['컴파일되지 않는 구문 오류', '배열 범위 밖의 첨자', '0으로 나누기'],
     '원문 51쪽: violation of semantic constraints; not a syntax error in compiled code.',
     ['구문 오류는 예외가 아닙니다.', '원문이 든 예외의 예입니다.', '원문이 든 예외의 예입니다.']),
   Q('예외 처리의 본질로 원문이 든 것은?',
     ['비정상 상황을 정상 상황과 분리하는 것', '모든 오류를 컴파일 시간에 잡는 것', '프로그램을 빠르게 만드는 것'],
     '원문 51쪽: Separate abnormal situation from normal situation.'),
   Q('예외를 처리하는 문법 수단의 예는?',
     ['try-catch, handler', 'throw, raise', 'goto, label'],
     'throw, raise는 예외를 일으키는 수단입니다(원문 51쪽).')])

L(52, '예외 처리 시나리오',
  '정상 흐름 중에 특이한 사건(unusual event)이 생기면 예외가 발생(raise/throw)하고, 제어가 처리기(handler)로 넘어갑니다. 처리가 끝나면 다시 흐름이 이어집니다.',
  ['정상 제어 흐름(normal control flow)이 진행된다.',
   '특이한 사건이 생기면 예외를 일으킨다(raise or throw).',
   '예외는 처리기(handler)로 전달된다.',
   '처리기가 실행된 뒤 제어가 다시 프로그램 흐름으로 돌아온다(어디로 돌아오는지는 60쪽의 재개·종료 모델).'],
  '공연 중 사고(특이한 사건)가 나면 무대 감독에게 알리고(throw), 감독(handler)이 수습한 뒤 공연이 이어집니다.',
  [E('그림의 흐름을 Java로', r'''
try {
    int x = 10 / 0;          // unusual event → throw
} catch (ArithmeticException e) {
    System.out.println("handler");   // handler
}
System.out.println("continue");      // 흐름 계속''', 'Java', '''
handler
continue''', '원문 52쪽 그림의 정상 흐름 → 사건 → 예외 → 처리기 → 다시 흐름을 코드로 옮겼습니다. (보충 예제)')],
  ['정상 흐름을 따라 실행한다.',
   '특이한 사건에서 예외가 발생한다.',
   '그 예외를 처리할 처리기로 제어가 넘어간다.',
   '처리기 실행 후 흐름이 계속된다.'],
  ['그림의 화살표가 "사건이 일어난 바로 그 자리"로 돌아가는 것처럼 보여도, Java·C++·Python은 사건 다음 줄이 아니라 처리기 다음으로 이어집니다(종료 모델, 60쪽).'],
  '예외 처리 시나리오: 정상 흐름 → 특이한 사건 → 예외 발생(raise/throw) → 처리기(handler) → 흐름 계속.',
  [Q('원문 52쪽 그림에서 특이한 사건(unusual event) 다음 단계는?',
     ['예외를 일으킨다(raise or throw)', '프로그램을 다시 컴파일한다', '처리기를 정의한다'],
     '그림: unusual event → raise or throw → exception → handler.'),
   Q('예외가 발생하면 제어가 넘어가는 곳은?',
     ['처리기(handler)', '프로그램 시작 지점', '다음 반복'],
     '원문 52쪽 그림.')])

L(53, '언어가 예외 처리를 지원하지 않으면',
  '예외 처리 기능이 없는 언어(예: C)에서는 세 가지 방법을 씁니다. 미리 검사하기, 반환 코드·상태 플래그로 알리기, 별도의 오류 처리 프로시저 호출하기입니다.',
  ['Look Before You Leap(사전 검사): 오류가 나기 전에 예외 조건을 찾아야 한다. 예: if (b == 0) printf("Error"); else result = a / b;',
   'Return Code / Status Flags(반환 코드): 프로시저에서 오류가 나면 오류 상태를 호출자에게 돌려준다. 예: fopen이 NULL을 돌려주면 호출자가 검사.',
   'Error Handler Procedure(오류 처리 프로시저): 별도의 예외 처리 프로시저를 만들어 호출한다. 예: on_error("작업 실패")가 메시지 출력 후 exit(1).'],
  '보험이 없는 사람은 ① 위험한 일을 하기 전에 미리 확인하고 ② 문제가 생기면 쪽지(반환 코드)로 알리고 ③ 정해진 수습 담당자(오류 처리 함수)를 부르는 방법으로 버팁니다.',
  [E('반환 코드 방식(원문 53쪽)', r'''
#include <stdio.h>
int main(void) {
    FILE *fp = fopen("no_such_file.txt", "r");
    if (fp == NULL) {               /* 호출자가 반환값을 검사해야 함 */
        perror("File open failed");
        return 1;
    }
    fclose(fp);
    return 0;
}''', 'C', 'File open failed: No such file or directory', 'fopen은 실패하면 예외를 던지지 않고 NULL을 돌려줍니다. 호출자가 검사를 빠뜨리면 오류가 조용히 지나갑니다. (원문 코드를 실행 가능하게 보충, gcc로 확인)')],
  ['오류가 날 수 있는 연산 앞에 검사를 둘 수 있는지 본다(사전 검사).',
   '함수가 오류를 반환값으로 알리는지 본다(반환 코드) → 호출자마다 검사가 필요하다.',
   '공통 오류 처리 함수를 두고 호출할 수 있다(오류 처리 프로시저).'],
  ['반환 코드 방식은 호출자가 검사를 잊으면 오류가 그대로 묻힙니다. 예외 메커니즘은 처리하지 않으면 전파되어 결국 드러납니다(59쪽).'],
  '예외 처리가 없으면: ① 사전 검사(Look Before You Leap) ② 반환 코드·상태 플래그 ③ 오류 처리 프로시저 호출.',
  [Q('fopen이 실패하면 NULL을 돌려주고 호출자가 검사하는 방식은?',
     ['반환 코드(Return Code / Status Flags)', '사전 검사(Look Before You Leap)', '예외 전파'],
     '원문 53쪽: Caller should check the return value.',
     ['원문 그대로입니다.', '오류 전에 조건을 검사하는 방식입니다.', '예외 메커니즘의 기능입니다.']),
   Q('if (b == 0) { 오류 출력 } else result = a / b; 는 어떤 방식인가?',
     ['사전 검사(Look Before You Leap)', '반환 코드', '오류 처리 프로시저'],
     '나누기 전에 예외 조건(b == 0)을 먼저 찾습니다.'),
   Q('원문이 예외 처리 미지원 언어의 대안으로 들지 않은 것은?',
     ['try-catch 블록', '오류 처리 프로시저', '반환 코드·상태 플래그'],
     'try-catch는 예외 처리를 지원하는 언어의 문법입니다.')])

L(54, '예외가 없을 때와 있을 때',
  '예외가 없으면 함수를 부를 때마다 반환 코드를 검사하는 if가 반복되고 중첩됩니다. 예외가 있으면 try 안에는 정상 로직만 쓰고, 오류 처리는 catch 한곳에 모읍니다.',
  ['예외 없는 C: result = do_something(); if (result == ERROR_CODE) handle_error(); else { result2 = do_next_thing(); if (result2 == ERROR_CODE) … } — 검사가 계속 반복·중첩된다.',
   '예외 있는 Java: try { do_something(); do_next_thing(); } catch (Exception e) { handle_error(); }',
   'try 블록: 정상 상황(Normal Situation)만 계속 작성 — 흐름이 끊기지 않는다.',
   'catch 블록: 비정상 상황(Abnormal Situation) — 오류 처리는 여기서만 담당.'],
  '요리 레시피 줄마다 "불이 나면…"을 끼워 넣는 것(예외 없음)과, 레시피는 깔끔하게 쓰고 맨 뒤에 "화재 시 대처법"을 한 번만 적는 것(예외 있음)의 차이입니다.',
  [E('단계가 늘어날 때 비교', r'''
/* 예외 없이 (C) */
if (step1() == ERR) handle();
else if (step2() == ERR) handle();
else if (step3() == ERR) handle();

// 예외로 (Java)
try {
    step1();
    step2();
    step3();
} catch (StepException e) {
    handle();
}''', 'C / Java', '', '단계가 늘어도 try 안은 정상 흐름만 나열되고, 처리는 catch 한곳입니다. (보충 예제)')],
  ['정상 흐름의 단계들을 나열한다.',
   '예외가 없으면 각 단계 뒤에 반환값 검사를 붙인다.',
   '예외가 있으면 단계들을 try에 넣고, 실패는 각 단계가 throw한다.',
   'catch에서 오류를 한 번에 처리한다.'],
  ['예외를 쓴다고 오류 처리가 없어지는 것은 아닙니다. 처리 코드를 정상 흐름에서 떼어 한곳에 모으는 것입니다.'],
  '예외 없음: 반환 코드 검사가 반복·중첩. 예외 있음: try에 정상 로직만, catch에 오류 처리를 모음.',
  [Q('원문 54쪽에서 예외를 쓰는 Java 코드의 try 블록에 쓰는 것은?',
     ['정상 상황의 로직만', '오류 처리 코드만', '반환 코드 검사'],
     '원문 54쪽: [Normal Situation] 정상적인 로직만 계속 작성.'),
   Q('예외 없이 반환 코드로 처리할 때의 문제로 원문이 보여 준 것은?',
     ['검사 코드가 계속 반복되고 중첩된다', '컴파일이 되지 않는다', '오류를 감지할 수 없다'],
     '원문 54쪽: // 계속 반복됨.')])

L(55, '예외의 성질: 암묵적·선점적 제어 구조',
  '예외는 두 가지 특별한 제어 구조 성질을 가집니다. 제어 이동이 설정되는 곳과 실제로 일어나는 곳이 다르고(암묵적), 정상 흐름을 중단시키고 끼어듭니다(선점적).',
  ['암묵적 제어 구조(Implicit): 제어 이동이 설정되는 지점과 실제 이동이 일어나는 지점이 다르다. 예: 처리기(catch)는 미리 위쪽에 설정되고, 이동은 나중에 throw한 곳에서 일어난다.',
   '선점적 제어 구조(Preemptive): 예외적인 경우를 처리하기 위해 정상 프로그램 흐름이 중단된다.'],
  '비상벨과 같습니다. 비상구(처리기)는 건물을 지을 때 미리 정해 두고(설정), 실제로 대피하는 일(이동)은 불이 난 순간 그 자리에서 일어납니다(암묵적). 비상벨이 울리면 하던 일을 멈추고 대피합니다(선점적).',
  [E('설정 지점과 이동 지점이 다르다', r'''
void manager() {
    try {                  // ① 처리기 설정 (여기)
        load();
    } catch (IOException e) { ... }
}
void read() throws IOException {
    throw new IOException();   // ② 실제 이동은 여기서 발생
}''', 'Java', '', 'catch는 manager에 있고, throw는 두 단계 아래 read에 있습니다. if·while처럼 이동할 곳이 바로 보이지 않아 "암묵적"입니다. (보충 예제)')],
  ['처리기가 어디서 설정되었는지(try-catch 위치) 찾는다.',
   '예외가 실제로 어디서 발생하는지(throw 위치) 찾는다.',
   '두 위치가 다르다 → 암묵적.',
   '예외가 발생하면 정상 흐름이 그 자리에서 중단된다 → 선점적.'],
  ['"암묵적"과 "선점적"을 바꿔 외우기 쉽습니다. 암묵적 = 설정 위치 ≠ 이동 위치, 선점적 = 정상 흐름을 끊고 끼어듦.'],
  '예외의 성질: 암묵적(제어 이동의 설정 지점 ≠ 실제 이동 지점), 선점적(정상 흐름을 중단하고 예외 처리).',
  [Q('"제어 이동이 설정되는 지점과 실제 이동이 일어나는 지점이 다르다"는 예외의 성질은?',
     ['암묵적 제어 구조(Implicit)', '선점적 제어 구조(Preemptive)', '비결정적 제어 구조'],
     '원문 55쪽.',
     ['원문 그대로입니다.', '정상 흐름 중단에 대한 성질입니다.', '원문에 없는 성질입니다.']),
   Q('"예외를 처리하기 위해 정상 프로그램 흐름이 중단된다"는 성질은?',
     ['선점적 제어 구조(Preemptive)', '암묵적 제어 구조(Implicit)', '재개 모델'],
     '원문 55쪽: The normal program control is interrupted.')])

L(56, '예외의 종류: 비동기·동기',
  '예외는 프로그램 밖의 문제로 생기는 비동기 예외와, 프로그램의 동작에 직접 반응해 생기는 동기 예외로 나뉩니다.',
  ['비동기 예외(Asynchronous, 외부 문제): 운영체제가 문제를 감지해 프로그램을 끝내야 할 때. 예: 하드웨어 장치 고장(디스크 읽기 오류), 통신 문제.',
   '동기 예외(Synchronous, 내부 프로그램 결함): 프로그램의 동작에 직접 반응해 발생.',
   '동기 예외의 예: 파일 열기 실패, 0으로 나누기, 범위 밖 첨자, 메모리 할당 실패(new).'],
  '비동기 예외는 "수업 중 갑자기 정전"(외부 사건, 언제 올지 모름), 동기 예외는 "내가 계산을 잘못해 틀린 답"(내 행동의 직접 결과)입니다.',
  [E('분류해 보기', '''
디스크 읽기 하드웨어 오류   → 비동기 (외부 문제)
네트워크 통신 장애         → 비동기 (외부 문제)
10 / 0                    → 동기 (프로그램 동작의 직접 결과)
a[100] (크기 10 배열)      → 동기
new로 메모리 할당 실패      → 동기 (원문 분류)''', '', '', '원문 56쪽 분류를 정리했습니다. 메모리 할당 실패는 프로그램의 new 호출에 대한 직접 반응이므로 동기 예외로 분류됩니다.')],
  ['예외의 원인이 프로그램 밖(하드웨어, OS, 통신)인지 본다 → 비동기.',
   '프로그램의 특정 연산(나누기, 첨자, 파일 열기, new)에 대한 직접 반응인지 본다 → 동기.'],
  ['파일 열기 실패는 디스크와 관련 있어도 "프로그램이 fopen을 호출한 결과"이므로 동기 예외입니다(원문 분류).'],
  '비동기 예외 = 외부 문제(하드웨어 고장, 통신 문제, OS가 감지). 동기 예외 = 프로그램 동작의 직접 결과(파일 열기 실패, 0 나누기, 범위 초과, new 실패).',
  [Q('원문에서 동기(synchronous) 예외의 예가 아닌 것은?',
     ['하드웨어 장치 고장(디스크 읽기 오류)', '0으로 나누기', '메모리 할당 실패(new)'],
     '하드웨어 고장은 비동기 예외입니다(원문 56쪽).',
     ['비동기 예외입니다.', '동기 예외입니다.', '동기 예외입니다.']),
   Q('비동기 예외를 원문은 무엇이라고 설명했나?',
     ['운영체제가 문제를 감지해 프로그램을 끝내야 하는 외부 문제', '프로그램 동작에 직접 반응해 생기는 내부 결함', '컴파일 시간 오류'],
     '원문 56쪽: Asynchronous Exceptions (external problem).'),
   Q('파일 열기 실패는 어떤 예외로 분류되는가?',
     ['동기 예외', '비동기 예외', '예외가 아님'],
     '원문 56쪽: file-open failure는 synchronous의 예입니다.')])

L(57, '언어별 예외의 표현',
  '예외는 보통 미리 정의되었거나 사용자가 정의한 데이터 객체로 표현됩니다. 함수형 언어에서는 값, 구조적·객체 지향 언어에서는 구조 타입의 변수나 객체입니다.',
  ['예외는 보통 데이터 객체로 표현된다(미리 정의 또는 사용자 정의).',
   '함수형 언어: 값(value).',
   '구조적·객체 지향 언어: 구조 타입의 변수나 객체.',
   'ML·Ada(일급 값): exception Trouble; exception Big_Trouble; — 사용자 정의 예외.',
   'C++: struct Trouble {} trouble; struct Big_Trouble {} big_trouble; — 구조체 객체를 예외로 쓴다. 필드를 넣어 정보를 담을 수 있다: struct Trouble { string error_message; int wrong_value; } trouble;'],
  '예외는 "사고 신고서"입니다. 어떤 언어는 신고서 종류의 이름만 있고(ML·Ada), 어떤 언어는 신고서에 내용 칸(메시지, 잘못된 값)까지 둡니다(C++ 구조체).',
  [E('C++: 정보를 담은 예외 객체', r'''
#include <iostream>
#include <string>
struct Trouble {
    std::string error_message;
    int wrong_value;
};
int main() {
    try {
        throw Trouble{"value too big", 120};
    } catch (Trouble t) {
        std::cout << t.error_message << " " << t.wrong_value << "\n";
    }
}''', 'C++', 'value too big 120', '원문 57쪽 struct Trouble에 실제 throw/catch를 붙였습니다. 예외 객체의 필드로 오류 정보를 전달합니다. (보충 예제, g++로 실행 확인)')],
  ['언어가 예외를 무엇으로 표현하는지 본다(값 / 객체).',
   'ML·Ada: exception 이름; 으로 선언.',
   'C++: 아무 타입이나 throw 가능 — 보통 구조체·클래스 객체.',
   '필드를 두면 처리기에 오류 정보를 넘길 수 있다.'],
  ['원문의 C++ 예 struct Trouble {} trouble;은 타입 Trouble과 그 변수 trouble을 동시에 선언한 것입니다.'],
  '예외 표현: 함수형 언어는 값, 구조적·OO 언어는 구조 타입의 변수·객체. ML·Ada: exception Trouble; C++: struct 객체(필드로 정보 전달).',
  [Q('원문에 따르면 함수형 언어에서 예외는 보통 무엇으로 표현되는가?',
     ['값(value)', '구조 타입의 객체', 'goto 레이블'],
     '원문 57쪽: In a functional language: a value.'),
   Q('ML·Ada에서 사용자 정의 예외를 선언하는 형태는?',
     ['exception Trouble;', 'struct Trouble {} trouble;', 'class Trouble extends Exception {}'],
     '원문 57쪽 Example in ML or Ada. 두 번째는 C++, 세 번째는 Java 형태입니다.',
     ['원문 그대로입니다.', 'C++ 형태입니다.', 'Java 형태입니다.'])])

L(58, '예외 제어: 발생(raise)',
  '예외는 시스템이 정의한 것과 사용자가 정의한 것이 있습니다. 시스템 정의 예외는 런타임 시스템이 자동으로 발생시키고(프로그램이 직접 발생시킬 수도 있음), 사용자 정의 예외는 프로그램이 직접 발생시켜야만 합니다.',
  ['시스템 정의 예외: 런타임 시스템이 자동으로 발생시킨다. 프로그램이 직접 발생시킬 수도 있다.',
   '예: 범위 밖 첨자, 0으로 나누기, 메모리 할당 실패.',
   '사용자 정의 예외: 직접(manually) 발생시켜야만 한다.',
   '예: if (balance < 0) throw new LowBalanceException();'],
  '화재경보기(시스템 정의)는 연기를 감지하면 저절로 울리고, 사람이 버튼을 눌러 울릴 수도 있습니다. 반면 "잔고 부족 알림"(사용자 정의)은 은행 직원이 직접 버튼을 눌러야만 울립니다.',
  [E('사용자 정의 예외 발생', r'''
class LowBalanceException extends Exception { }

void withdraw(int amount) throws LowBalanceException {
    balance -= amount;
    if (balance < 0)
        throw new LowBalanceException();   // 직접 발생시켜야 함
}''', 'Java', '', '시스템은 "잔고가 음수면 안 된다"는 규칙을 모릅니다. 그래서 사용자 정의 예외는 프로그램이 조건을 검사해 직접 throw해야 합니다. (원문 58쪽 코드 보충)')],
  ['예외가 언어·런타임이 정의한 것인지, 프로그래머가 만든 것인지 구분한다.',
   '시스템 정의 → 자동 발생(직접 발생도 가능).',
   '사용자 정의 → 조건을 검사해 throw/raise로 직접 발생.'],
  ['"시스템 정의 예외는 프로그램이 직접 발생시킬 수 없다"는 틀린 말입니다. 원문: may be manually raised by the program.'],
  '시스템 정의 예외: 런타임이 자동 발생(직접 발생도 가능). 사용자 정의 예외: 직접 발생만 가능(throw new LowBalanceException()).',
  [Q('사용자 정의 예외는 어떻게 발생하는가?',
     ['프로그램이 직접(manually) 발생시켜야만 한다', '런타임 시스템이 자동으로 발생시킨다', '컴파일러가 발생시킨다'],
     '원문 58쪽: User-defined exceptions: manually raised only.',
     ['원문 그대로입니다.', '시스템 정의 예외의 특징입니다.', '예외는 실행 중에 발생합니다.']),
   Q('시스템 정의 예외에 대한 설명으로 옳은 것은?',
     ['런타임이 자동으로 발생시키며, 프로그램이 직접 발생시킬 수도 있다', '프로그램이 직접 발생시킬 수 없다', '사용자 정의 예외만 처리기를 가질 수 있다'],
     '원문 58쪽: automatically raised by the runtime system, may be manually raised by the program.')])

L(59, '예외 제어: 전파(propagation)',
  '처리기가 없으면 둘러싼 블록의 처리기를 찾고, 가장 바깥 블록까지 없으면 메서드 호출의 동적 체인(호출한 쪽)을 따라 전파됩니다. 끝까지 없으면 스택 추적을 출력하고 비정상 종료합니다.',
  ['처리기(catch)가 없으면 둘러싼(enclosing) 블록의 처리기를 확인한다.',
   '가장 바깥 블록까지 없으면 메서드 호출의 동적 체인(dynamic chain)을 따라 전파된다 — 나를 호출한 메서드로.',
   '끝까지 처리기가 없으면 스택 추적(stack trace)을 출력하고 비정상 종료한다(기본 처리기).',
   '장점: 하나의 처리기를 여러 프로그램 단위에 재사용할 수 있다.',
   '예: readA(), readB(), readC() 안에 각각 처리기를 두는 대신, 호출자 manager()에 catch(FileError) 하나를 두어 모든 오류를 처리.'],
  '회사에서 문제가 생기면 담당자 → 팀장 → 부장 → 사장 순으로 보고가 올라갑니다(전파). 처리할 사람이 나타나면 멈추고, 사장도 처리 못 하면 회사가 문을 닫습니다(비정상 종료).',
  [E('처리기가 없으면 스택 추적 후 종료', r'''
public class P {
    static void c() { int x = 1 / 0; }
    static void b() { c(); }
    public static void main(String[] args) { b(); }
}''', 'Java', '''
Exception in thread "main" java.lang.ArithmeticException: / by zero
	at P.c(P.java:2)
	at P.b(P.java:3)
	at P.main(P.java:4)''', 'c → b → main으로 전파되었지만 어디에도 catch가 없어 기본 처리기가 스택 추적을 출력하고 종료했습니다. 스택 추적의 줄 순서가 동적 체인(호출 순서의 역순)입니다. (보충 예제, javac로 실행 확인)', error=True)],
  ['예외가 발생한 블록에 처리기가 있는지 본다.',
   '없으면 바깥 블록으로 나가며 찾는다.',
   '메서드 끝까지 없으면 그 메서드를 호출한 메서드로 간다(동적 체인).',
   'main까지 없으면 기본 처리기: 스택 추적 출력 + 비정상 종료.'],
  ['전파는 "정적(소스 코드상) 바깥 함수"가 아니라 "동적(실행 중) 호출한 함수" 방향입니다.'],
  '전파: 둘러싼 블록 → 가장 바깥 블록 → 동적 호출 체인(호출자). 끝까지 없으면 스택 추적 + 비정상 종료. 장점: 처리기 재사용.',
  [Q('메서드 안에 처리기가 없을 때 예외는 어디로 전파되는가?',
     ['메서드 호출의 동적 체인을 따라 호출한 메서드로', '소스 코드에서 바로 위에 정의된 메서드로', '프로그램 시작 지점으로 곧바로'],
     '원문 59쪽: propagated through the dynamic chain of method calls.',
     ['원문 그대로입니다.', '정적 위치가 아니라 호출 관계를 따릅니다.', '호출 체인을 차례로 거슬러 올라갑니다.']),
   Q('끝까지 처리기를 찾지 못하면?',
     ['스택 추적을 출력하고 비정상 종료한다', '예외를 무시하고 계속 실행한다', '예외가 난 줄을 다시 실행한다'],
     '원문 59쪽: print stack trace and then abnormal exit (default handler).'),
   Q('원문이 든 전파의 장점은?',
     ['하나의 처리기를 여러 프로그램 단위에 재사용할 수 있다', '예외 처리 비용이 없어진다', '예외가 발생하지 않는다'],
     '원문 59쪽: allows a single exception handler to be used for different program units (reuse).')])

L(60, '처리 후 흐름: 재개 모델과 종료 모델',
  '처리기가 끝난 뒤 제어가 어디로 가는지에 따라 두 모델이 있습니다. 재개 모델은 예외가 처음 발생한 지점으로 돌아가고, 종료 모델은 실행된 처리기 다음 코드로 갑니다. Java, C++, Python은 종료 모델입니다.',
  ['재개 모델(Resumption): 예외가 처음 발생한 지점으로 제어를 돌려준다(예외 → 처리기 → 재개 → 예외 → 처리기 → …가 반복될 수 있다).',
   '종료 모델(Termination): 실행된 처리기 다음 코드로 제어가 옮겨진다. 대부분 이것을 쓴다(Java, C++, Python).',
   '일반적인 제어 상황을 예외로 구현하지 말 것: ① 예외 처리는 상당한 실행 비용이 든다(문맥 저장, 예외·스택 추적, 스택 되감기 등). ② 예외는 그다지 구조적인 제어 대안이 아니다.',
   '대신 간단한 검사(if, 반복 조건)를 써라.'],
  '재개 모델은 "넘어지면 일으켜 세운 뒤 넘어진 자리에서 계속 달리기", 종료 모델은 "넘어지면 그 경기는 끝내고 다음 일정으로 넘어가기"입니다.',
  [E('두 모델 비교', '''
try {
   S1;
   S2;    ← 여기서 예외
   S3;
} catch (...) { H; }
S4;

재개 모델: S1 → S2(예외) → H → S2 지점으로 돌아가 계속(S3) …
종료 모델: S1 → S2(예외) → H → S4   (S3는 실행되지 않음)''', '', '', 'Java·C++·Python은 종료 모델이므로 예외 이후의 S3는 버려집니다. (보충 예제)')],
  ['예외가 발생한 지점을 표시한다.',
   '처리기를 실행한다.',
   '재개 모델: 발생 지점으로 돌아간다. 종료 모델: 처리기를 포함한 try-catch 다음으로 간다.',
   '평범한 조건이라면 예외 대신 if·반복 조건으로 처리한다.'],
  ['종료 모델의 "종료"는 프로그램 종료가 아닙니다. 예외가 발생한 블록(try)의 실행이 끝나고 처리기 다음으로 이어진다는 뜻입니다.'],
  '재개 모델: 처리 후 발생 지점으로 복귀. 종료 모델: 처리기 다음 코드로(Java, C++, Python). 예외는 비용이 크고 덜 구조적이므로 일반 제어에 쓰지 말 것.',
  [Q('Java, C++, Python이 사용하는 처리 후 흐름 모델은?',
     ['종료 모델(Termination)', '재개 모델(Resumption)', '비결정 모델'],
     '원문 60쪽: Termination Model … mostly used e.g., in Java, C++, Python.',
     ['원문 그대로입니다.', '발생 지점으로 돌아가는 모델로, 이 언어들은 쓰지 않습니다.', '원문에 없는 모델입니다.']),
   Q('재개 모델에서 처리기 실행 후 제어가 가는 곳은?',
     ['예외가 처음 발생한 지점', '처리기 다음 코드', '프로그램 시작'],
     '원문 60쪽: the control is returned back to the point where the exception was first raised.'),
   Q('원문이 일반적인 제어에 예외를 쓰지 말라고 한 이유는?',
     ['실행 비용이 크고 구조적인 제어 대안이 아니기 때문', '예외는 컴파일되지 않기 때문', '예외는 한 번만 쓸 수 있기 때문'],
     '원문 60쪽: substantial runtime overhead, not very structured control alternative.')])

L(61, 'C++에서 재개 모델 흉내 내기',
  'C++는 종료 모델이지만 반복문과 함께 쓰면 재개 모델을 흉내 낼 수 있습니다. new가 메모리 부족으로 실패하면 가비지를 정리하고 다시 할당을 시도합니다.',
  ['while (true) { try { x = new X; break; } catch (bad_alloc) { … } }',
   'try: 할당을 시도하고, 성공하면 break로 반복을 빠져나간다.',
   'catch(bad_alloc): collect_garbage()로 메모리를 정리한다 — 아직 나갈 수 없다.',
   '정리해도 메모리가 부족하면 bad_alloc을 다시 throw해 포기한다 — 무한 반복을 피하기 위해.',
   'catch 후 반복문의 처음으로 돌아가 할당을 다시 시도 → 예외 발생 지점으로 "돌아가는" 효과(재개 흉내).'],
  '자판기에 동전이 걸리면(예외) 동전을 꺼내 정리하고(처리기) 다시 넣어 보는(재시도) 것과 같습니다. 그래도 안 되면 포기합니다(다시 throw).',
  [E('원문 61쪽 코드', r'''
while (true)
  try
  { x = new X;    // try to allocate
    break;        // if we get here, success!
  }
  catch (bad_alloc)
  { collect_garbage();   // can't exit yet!
    if ( /* still not enough memory */ )
      // must give up to avoid infinite loop
      throw bad_alloc;
  }''', 'C++', '', '종료 모델이라 catch 후에는 try 다음으로 가지만, 그것이 while의 처음이라서 할당을 다시 시도하게 됩니다. 이렇게 재개 모델을 흉내 냅니다. (원문 61쪽 풀이)')],
  ['new X로 할당을 시도한다.',
   '성공하면 break로 반복을 끝낸다.',
   '실패하면 bad_alloc이 발생해 catch로 간다.',
   '가비지를 정리하고, 그래도 부족하면 다시 throw해 포기한다.',
   '아니면 while의 처음으로 돌아가 다시 시도한다.'],
  ['포기 조건(throw bad_alloc)이 없으면 메모리가 끝내 부족할 때 무한 반복이 됩니다.'],
  'C++(종료 모델)에서 while(true) + try/catch로 재개 모델 흉내: 실패 → 정리 → 재시도, 끝내 실패하면 다시 throw.',
  [Q('원문 61쪽 코드에서 할당이 성공하면?',
     ['break로 반복을 빠져나간다', 'collect_garbage()를 호출한다', 'bad_alloc을 다시 던진다'],
     '"if we get here, success!" 다음 break.'),
   Q('catch 안에서 bad_alloc을 다시 throw하는 이유는?',
     ['메모리가 끝내 부족할 때 무한 반복을 피하려고', '재개 모델로 바꾸려고', '가비지를 정리하려고'],
     '원문 61쪽: must give up to avoid infinite loop.'),
   Q('이 코드가 재개 모델을 "흉내 낸다"고 하는 이유는?',
     ['처리 후 반복문 처음으로 돌아가 같은 할당을 다시 시도하기 때문', 'C++가 재개 모델을 지원하기 때문', 'new가 예외를 던지지 않기 때문'],
     'C++는 종료 모델이지만 반복문으로 발생 지점의 연산을 다시 실행합니다.')])

L(62, '종료 모델 예제 1 (Java)',
  'try 블록에서 예외가 나면 그 뒤의 문장은 버려지고, catch 처리기가 실행된 뒤 try-catch 다음 문장으로 계속합니다.',
  ['① 10 / 0에서 ArithmeticException 발생.',
   '"B"를 출력하는 문장은 실행되지 않는다(버려짐).',
   '② catch 처리기 실행 → "C" 출력.',
   '③ try-catch 다음에서 계속 → "D" 출력.',
   '출력: A, C, D.'],
  '무대에서 2막 도중 사고가 나면 2막 남은 장면(B)은 취소되고, 수습(C) 후 3막(D)으로 넘어갑니다.',
  [E('원문 62쪽 코드', r'''
void process() {
    try {
        System.out.println("A");
        int x = 10 / 0;             // ① 예외 발생
        System.out.println("B");   //   실행 안 됨 (버려짐)
    } catch (ArithmeticException e) {
        System.out.println("C");   // ② handler 실행
    }
    System.out.println("D");       // ③ 여기서 계속
}''', 'Java', '''
A
C
D''', 'javac로 실행해 A, C, D를 확인했습니다. 재개 모델이었다면 C 다음에 B로 돌아갔을 것입니다.')],
  ['try 안을 위에서부터 실행한다("A").',
   '예외가 나면 try의 나머지("B")를 건너뛴다.',
   '맞는 catch를 실행한다("C").',
   'try-catch 다음 문장으로 계속한다("D").'],
  ['"B"는 예외 처리 후에도 실행되지 않습니다. 종료 모델에서는 예외가 난 try 블록으로 돌아가지 않습니다.'],
  '종료 모델: 예외 이후 try의 나머지는 버려짐 → catch 실행 → try-catch 다음 계속. 출력 A, C, D.',
  [Q('원문 62쪽 process()의 출력은?',
     ['A, C, D', 'A, B, C, D', 'A, C, B, D'],
     '10 / 0 이후 "B"는 버려지고 C, D가 이어집니다.',
     ['종료 모델 결과입니다.', '예외가 없을 때도 C는 출력되지 않으므로 틀립니다.', '재개 모델이었다면 가능한 순서입니다.']),
   Q('같은 코드에서 "B"가 출력되지 않는 이유는?',
     ['종료 모델이라 예외 이후 try 블록의 나머지가 버려지기 때문', 'B가 catch 안에 있기 때문', '컴파일러가 B를 지우기 때문'],
     '원문 62쪽: 실행 안 됨 (버려짐).')])

L(63, '종료 모델 예제 2: 전파 후 처리 (Java)',
  'read()에서 발생한 예외가 load()를 거쳐 manager()의 catch까지 전파됩니다. load()의 남은 문장은 실행되지 않고, manager()에서 처리한 뒤 그 다음 문장으로 계속합니다.',
  ['① read()에서 IOException 발생.',
   'read()와 load()에는 처리기가 없다 → load()의 "load end" 출력은 실행되지 않는다.',
   '② manager()의 catch에서 처리 → "handled".',
   '③ manager()의 try-catch 다음 → "next".',
   '출력: handled, next.'],
  '현장 직원(read)이 사고를 보고하자 중간 관리자(load)는 하던 일을 멈추고 그대로 위로 올리고, 매니저(manager)가 처리한 뒤 다음 업무로 넘어갑니다.',
  [E('원문 63쪽 코드(실행 가능하게)', r'''
import java.io.IOException;
public class Prop {
    static void read() throws IOException { throw new IOException(); }   // ①
    static void load() throws IOException { read(); System.out.println("load end"); }
    static void manager() {
        try { load(); }
        catch (IOException e) { System.out.println("handled"); }   // ②
        System.out.println("next");                                 // ③
    }
    public static void main(String[] args) { manager(); }
}''', 'Java', '''
handled
next''', 'Java에서는 IOException이 checked 예외라 read(), load()에 throws IOException을 붙여야 컴파일됩니다(원문은 …로 생략). javac로 실행 확인.')],
  ['예외가 발생한 메서드(read)에서 처리기를 찾는다 → 없음.',
   '호출한 메서드(load)로 전파 → 처리기 없음, 남은 문장 버려짐.',
   'manager의 catch가 처리한다.',
   'manager의 try-catch 다음 문장부터 계속한다.'],
  ['"load end"는 출력되지 않습니다. 예외가 load()를 통과해 전파되면서 load()의 나머지가 버려지기 때문입니다.'],
  'read()의 예외 → load() 통과(남은 문장 버려짐) → manager()의 catch에서 처리 → 다음 문장. 출력 handled, next.',
  [Q('원문 63쪽 manager() 실행 시 출력은?',
     ['handled, next', 'load end, handled, next', 'handled, load end, next'],
     'load()의 "load end"는 예외 전파로 버려집니다.',
     ['종료 모델 + 전파 결과입니다.', 'read()가 예외 없이 끝났을 때의 일부입니다.', '처리 후 load()로 돌아가지 않습니다.']),
   Q('read()에서 발생한 IOException이 처리되는 곳은?',
     ['manager()의 catch', 'read() 안', 'load() 안'],
     'read(), load()에는 처리기가 없어 호출 체인을 따라 manager()까지 전파됩니다.')])

L(64, '예외 vs 간단한 검사: 코드 비교',
  '배열 끝을 넘는 예외(ArrayIndexOutOfBoundsException)를 반복 종료 조건으로 쓰는 것은 나쁜 습관입니다. length라는 확실한 검사 수단이 있으면 그것을 씁니다.',
  ['나쁜 예: while (true) { sum += array[i++]; }를 try로 감싸고, 배열 끝을 넘을 때 나는 ArrayIndexOutOfBoundsException을 catch해서 반복을 끝낸다.',
   '문제: 오류가 이미 일어난 뒤에야 끝난다, 예외 비용이 크다, 의도가 드러나지 않는다.',
   '좋은 예: for (int i = 0; i < array.length; i++) sum += array[i]; — length라는 확실한 검사 수단 사용.',
   '60쪽의 원칙: 일반적인 제어 상황은 예외 대신 if·반복 조건 같은 간단한 검사로.'],
  '계단 끝을 알기 위해 일부러 넘어져 보는 것(예외)과, 계단 수를 미리 세고 내려가는 것(검사)의 차이입니다.',
  [E('두 방식 모두 결과는 같다', r'''
int[] array = {1, 2, 3};
int sum = 0;

// Bad
try {
    int i = 0;
    while (true) sum += array[i++];
} catch (ArrayIndexOutOfBoundsException e) { }

// Good
int sum2 = 0;
for (int i = 0; i < array.length; i++) sum2 += array[i];''', 'Java', 'sum = 6, sum2 = 6', '결과는 같지만 나쁜 예는 예외 객체 생성·스택 추적 준비 같은 비용을 치르고, 진짜 범위 오류가 생겨도 구별할 수 없습니다. (원문 64쪽 코드 보충)', outLabel='결과')],
  ['반복을 끝내는 조건이 무엇인지 본다.',
   '예외 발생으로 끝내고 있다면, 그 조건을 미리 검사할 수 있는지(array.length) 본다.',
   '검사할 수 있으면 반복 조건으로 옮긴다.'],
  ['나쁜 예의 catch가 비어 있어서, 다른 이유로 생긴 범위 오류까지 조용히 삼켜 버립니다.'],
  '예외를 일반 제어에 쓰지 말 것: 배열 끝 예외로 반복을 끝내는 대신 i < array.length로 검사한다.',
  [Q('원문 64쪽에서 "Good Practice"로 제시한 것은?',
     ['array.length를 반복 조건으로 검사하는 for문', '예외를 catch해 반복을 끝내는 while(true)', '배열 크기를 무한대로 늘리기'],
     '원문 64쪽: length라는 확실한 검사 수단 사용.'),
   Q('예외로 반복을 끝내는 방식이 나쁜 이유가 아닌 것은?',
     ['결과 값이 항상 틀리게 나온다', '오류가 이미 일어난 뒤에야 끝난다', '예외 처리 비용이 크다'],
     '결과는 같을 수 있습니다. 문제는 비용과 구조입니다.',
     ['결과는 같을 수 있으므로 이유가 아닙니다.', '원문 64쪽 주석의 지적입니다.', '원문 60쪽의 지적입니다.'])])

L(65, '예외 처리 설계 문제',
  '오류 처리를 쉽게 하려면 예외를 미리 선언하고 할 일을 정해 둘 수 있어야 합니다. 이를 위해 언어 설계자는 예외, 처리기, 제어의 세 측면에서 질문에 답해야 합니다.',
  ['예외: 언어에 미리 정의된 예외는? 비활성화할 수 있는가? 사용자 정의 예외를 만들 수 있는가? 범위(scope)는?',
   '처리기: 어떻게 정의하는가? 범위는? 미리 정의된 예외의 기본 처리기는? 교체할 수 있는가?',
   '제어: 제어가 처리기로 어떻게 넘어가는가? 처리 후 제어는 어디로 가는가? 처리기 실행 후 어떤 실행 환경이 남는가?'],
  '건물의 화재 대책을 설계할 때 "어떤 사고를 대비하나(예외)", "누가 대응하나(처리기)", "대응 후 어디로 대피하나(제어)"를 정하는 것과 같습니다.',
  [E('세 측면 정리', '''
예외     : 미리 정의된 것? 끌 수 있나? 사용자 정의? 범위?
처리기   : 정의 방법? 범위? 기본 처리기? 교체 가능?
제어     : 처리기로의 이동 방법? 처리 후 어디로? 남는 실행 환경?''', '', '', '다음 쪽 표가 Java, C++, Ada의 답입니다. (원문 65쪽 정리)')],
  ['언어의 예외 기능을 볼 때 세 측면으로 나눠 질문한다.',
   '예외 → 처리기 → 제어 순서로 답을 정리한다.',
   '"처리 후 어디로?"의 답이 재개·종료 모델이다(60쪽).'],
  ['"처리 후 제어는 어디로 가는가"는 처리기 측면이 아니라 제어(Control) 측면의 질문입니다.'],
  '예외 처리 설계 문제 3측면: 예외(미리 정의·비활성화·사용자 정의·범위), 처리기(정의·범위·기본 처리기·교체), 제어(이동 방법·처리 후 위치·남는 환경).',
  [Q('"처리기가 실행된 뒤 제어는 어디로 가는가?"는 어느 측면의 설계 문제인가?',
     ['제어(Control)', '예외(Exceptions)', '처리기(Exception handlers)'],
     '원문 65쪽: Control — Where does control pass after a handler is executed?'),
   Q('"미리 정의된 예외를 비활성화할 수 있는가?"는 어느 측면인가?',
     ['예외(Exceptions)', '제어(Control)', '처리기(Exception handlers)'],
     '원문 65쪽: Exceptions — Can they be disabled?')])

L(66, '설계 문제 비교: Java · C++ · Ada',
  '세 언어는 모두 종료 모델을 쓰지만, 예외 정의 방식, 비활성화 가능 여부, 리소스 정리, 검사 강제에서 차이가 납니다.',
  ['예외 정의: Java — 클래스 객체만(Throwable), C++ — 모든 타입 가능(int, 객체 등), Ada — exception 선언(타입이 아님).',
   '비활성화: Java — 불가능(항상 체크), C++ — 불가능(기본 handler 교체는 가능), Ada — pragma Suppress로 가능.',
   '처리 후 흐름: 세 언어 모두 종료 모델(Termination).',
   '리소스 정리: Java — finally 블록, C++ — 자동 소멸자 호출(RAII), Ada — Controlled type(Finalize)로 자동 정리.',
   '검사 강제: Java — Checked Exception 있음(처리하지 않으면 컴파일 오류), C++·Ada — 없음(Unchecked).'],
  '세 나라의 화재 규정 비교표입니다. 모두 "불 끄고 다음 일정으로"(종료 모델)는 같지만, 신고서 양식(예외 정의), 경보기 끄기 허용(비활성화), 뒷정리 방법(리소스 정리), 대비 의무(검사 강제)가 다릅니다.',
  [E('Java의 checked 예외 강제', r'''
import java.io.*;
public class Chk {
    static void read() { throw new IOException(); }   // throws 선언도 catch도 없음
}''', 'Java', '''
error: unreported exception IOException; must be caught or declared to be thrown''', 'Java는 checked 예외를 처리하거나 throws로 선언하지 않으면 컴파일 오류입니다. C++·Ada에는 이런 강제가 없습니다. (보충 예제, javac로 확인)', error=True, outLabel='컴파일 결과')],
  ['언어를 하나 고른다(Java / C++ / Ada).',
   '예외로 쓸 수 있는 것: Java 클래스 객체(Throwable), C++ 아무 타입, Ada exception 선언.',
   '끌 수 있는지: Ada만 pragma Suppress.',
   '정리 방법: Java finally, C++ 소멸자(RAII), Ada Finalize.',
   '검사 강제: Java만 checked 예외.'],
  ['C++는 int도 throw할 수 있습니다(throw 42;). Java는 Throwable의 하위 클래스 객체만 던질 수 있습니다.'],
  'Java: Throwable 객체, 비활성화 불가, finally, checked 예외. C++: 모든 타입, 비활성화 불가(기본 handler 교체 가능), RAII. Ada: exception 선언, pragma Suppress, Finalize. 셋 다 종료 모델.',
  [Q('원문 66쪽 표에서 예외 검사를 비활성화할 수 있는 언어는?',
     ['Ada (pragma Suppress)', 'Java', 'C++'],
     'Java는 불가능(항상 체크), C++도 불가능(기본 handler 교체만 가능).',
     ['원문 표 그대로입니다.', '항상 체크합니다.', '비활성화는 불가능합니다.']),
   Q('처리하지 않으면 컴파일 오류가 나는 checked 예외가 있는 언어는?',
     ['Java', 'C++', 'Ada'],
     '원문 66쪽: Java — Checked Exception 있음. C++·Ada는 Unchecked.'),
   Q('C++의 리소스 정리 방식은?',
     ['자동 소멸자 호출(RAII)', 'finally 블록', 'Controlled type(Finalize)'],
     '원문 66쪽. finally는 Java, Finalize는 Ada입니다.')])

S(67, '참고 문헌',
  '[1] Louden & Lambert, Programming Languages: Principles and Practice, 3rd edition, Course Technology. 이 장은 교재 9장(Control I)에 해당합니다.', role='참고 문헌')
