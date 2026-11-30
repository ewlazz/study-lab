"""PL 10 Control I 원고 2/3 · PDF 26~49쪽: 가드 조건문, if·case·switch, guarded do, while·for, 반복자, GOTO와 반복문 탈출"""
from plx_common import book, E, Q, R
S, L = book('pl10')

S(26, '구분 · 조건문과 가드',
  '두 번째 단원 "Conditional Statements and Guards"의 구분 쪽입니다. Dijkstra의 guarded if를 일반형으로 보고, if문과 case·switch문을 그 구현으로 배웁니다.', role='구분 쪽')

L(27, 'Guarded if 문',
  'Guarded if는 E. W. Dijkstra가 제안한 조건문의 일반형입니다. 여러 개의 "가드(Boolean 식) → 문장들" 쌍을 나열하고, 참인 가드 중 하나의 문장만 실행합니다.',
  ['형태: if B1 -> S1 | B2 -> S2 | … | Bn -> Sn fi',
   'Bi: Boolean 식, 가드(guard)라고 부른다.',
   'Si: 문장들의 나열(statement sequence).',
   '어떤 Bi가 참이면 그에 대응하는 Si를 실행한다.',
   '둘 이상의 Bi가 참이어도 Si는 하나만 실행된다.'],
  '여러 문에 경비원(가드)이 서 있고, 통과를 허락한 문 중 아무 한 곳으로만 들어가는 것과 같습니다.',
  [E('가드 하나만 참인 경우', '''
x = 7
if x > 0 -> sign := 1
 | x < 0 -> sign := -1
 | x = 0 -> sign := 0
fi''', '', 'sign = 1', '참인 가드는 x > 0 하나뿐이라 sign := 1만 실행됩니다. (보충 예제)', outLabel='결과')],
  ['모든 가드 B1 … Bn의 참·거짓을 판단한다.',
   '참인 가드가 하나면 그 Si를 실행한다.',
   '참인 가드가 여럿이면 그중 하나를 골라 실행한다(어느 것인지는 다음 쪽).',
   'fi로 조건문이 끝난다.'],
  ['"여러 가드가 참이면 모두 실행"이 아닙니다. 하나만 실행됩니다.'],
  'Guarded if(Dijkstra): if B1 -> S1 | … | Bn -> Sn fi. 가드 Bi는 Boolean 식, 참인 가드 중 하나의 Si만 실행.',
  [Q('Guarded if에서 둘 이상의 가드가 참이면?',
     ['대응하는 문장 중 하나만 실행된다', '참인 가드의 문장이 모두 실행된다', '오류가 발생한다'],
     '원문 27쪽: If more than one Bi is true, only one Si is executed.',
     ['원문 그대로입니다.', '하나만 실행됩니다.', '오류가 아닙니다.']),
   Q('Guarded if를 제안한 사람은?',
     ['E. W. Dijkstra', 'Alan Turing', 'John McCarthy'],
     '원문 27쪽: Introduced by E.W. Dijkstra.'),
   Q('Guarded if에서 Bi를 무엇이라 부르는가?',
     ['가드(guard)', '레이블(label)', '반복자(iterator)'],
     '원문 27쪽: Boolean expressions called guards.')])

L(28, 'Guarded if의 비결정성',
  'Guarded if는 "처음으로 참인 가드를 고른다"고 정하지 않습니다. 이 때문에 프로그램에 비결정성(nondeterminism)이 생기며, 동시성 프로그래밍에서 유용합니다.',
  ['첫 번째로 참인 Bi가 선택된다고 말하지 않는다 → 비결정성(nondeterminism)이 생긴다.',
   '모든 가드를 평가하는지도 정하지 않는다.',
   '동시성(concurrent) 프로그래밍에 유용한 성질이다.',
   '예: if x >= y -> m := x [] y >= x -> m := y fi — x = 5, y = 5면 두 가드가 모두 참이지만 어느 쪽을 골라도 m = 5.',
   '보통 구현: 가드를 차례로 평가해 처음 참인 것을 실행한다. if문과 case문이 guarded if의 주된 구현이다(if식·case식의 문장 형태).'],
  '두 계산대가 모두 비어 있으면 어느 쪽에 줄을 서도 결제 결과는 같습니다. 규칙이 "어느 쪽이든"이라서 상황에 따라 고르는 쪽이 달라질 수 있습니다.',
  [E('최댓값 구하기(원문 28쪽)', '''
if x >= y -> m := x
[] y >= x -> m := y
fi

x = 5, y = 3 → 첫 가드만 참 → m = 5
x = 5, y = 5 → 두 가드 모두 참 → 어느 쪽이든 m = 5''', '', '', '[]는 가드 사이 구분 기호(27쪽의 |와 같은 역할)입니다. 결과가 같으므로 비결정적 선택이 문제가 되지 않는 예입니다. (원문 28쪽 풀이)')],
  ['참인 가드를 모두 찾는다.',
   '하나뿐이면 그것을 실행한다.',
   '여럿이면 언어 정의상 어느 것을 실행할지 정해져 있지 않다(비결정성).',
   '실제 구현(if, case)은 보통 위에서부터 차례로 검사해 첫 번째 참인 것을 실행한다.'],
  ['비결정성은 정의(의미)의 성질이고, 실제 구현은 대개 순서대로 검사합니다. 두 이야기를 섞지 마세요.'],
  'Guarded if는 첫 번째 참인 가드를 고른다고 정하지 않음 → 비결정성, 동시성에 유용. 보통 구현은 순서대로 검사. if문·case문이 그 구현이다.',
  [Q('Guarded if가 프로그래밍에 도입하는 성질은?',
     ['비결정성(nondeterminism)', '단락 평가', '정적 타입 검사'],
     '원문 28쪽: This introduces nondeterminism into programming.'),
   Q('if x >= y -> m := x [] y >= x -> m := y fi에서 x = 5, y = 5이면 m은?',
     ['5', '선택에 따라 다르다', '0'],
     '두 가드가 모두 참이지만 어느 쪽이든 m = 5입니다.',
     ['원문 28쪽 그대로입니다.', '이 예에서는 어느 선택이든 같습니다.', 'm은 x 또는 y입니다.']),
   Q('원문이 guarded if의 주된 구현이라고 한 것은?',
     ['if문과 case문', 'while문과 for문', '예외 처리'],
     '원문 28쪽: If-statements and case-statements are the major ways that the guarded if are implemented.')])

L(29, 'if문: 블록 괄호와 elsif',
  'Ada 같은 언어의 if문은 then … else … end if; 형태라 새 문장 묶음을 열 때 중괄호가 필요 없습니다. 대안이 많을 때는 elsif를 써서 end if가 겹겹이 쌓이는 것을 막습니다.',
  ['if x > 0.0 then … else … end if; — then과 else 뒤에 여러 문장을 괄호 없이 쓸 수 있다.',
   'else if를 중첩하면: if e1 then S1 else if e2 then S2 else if e3 then S3 end if; end if; end if; — end if가 여러 번 필요하다.',
   'Ada의 elsif: if e1 then S1 elsif e2 then S2 elsif e3 then S3 end if; — end if 한 번으로 끝난다.'],
  'else if는 상자 안에 상자를 넣는 것이라 상자마다 뚜껑(end if)을 닫아야 합니다. elsif는 칸막이가 있는 한 상자라 뚜껑이 하나입니다.',
  [E('원문 29쪽 if문', '''
if x > 0.0 then
   y := 1.0/x;
   done := true;
else
   x := 1.0;
   y := 1.0/z;
   done := false;
end if;''', 'Ada', '', 'then 다음 두 문장, else 다음 세 문장을 { } 없이 씁니다. end if가 묶음의 끝을 알려 줍니다.'),
   E('else if vs elsif', '''
if e1 then S1                 if e1 then S1
else if e2 then S2            elsif e2 then S2
else if e3 then S3            elsif e3 then S3
end if ; end if ; end if;     end if ;''', 'Ada', '', '왼쪽은 if가 세 번 중첩되어 end if도 세 번, 오른쪽은 하나의 if문이라 end if 한 번입니다.')],
  ['조건이 여러 개인 다중 분기인지 확인한다.',
   'else if로 쓰면 if문이 중첩되므로 if 개수만큼 end if가 필요하다.',
   'elsif로 쓰면 하나의 if문 안의 가지가 되어 end if 하나로 끝난다.'],
  ['C의 else if는 문법상 else 뒤에 if문 하나가 오는 것이라 end 키워드가 없어 이 문제가 드러나지 않습니다. end if가 있는 Ada에서 elsif가 필요한 이유입니다.'],
  'Ada if문은 end if로 끝나 블록 괄호가 필요 없다. else if는 end if가 겹치고, elsif는 end if 하나로 끝난다.',
  [Q('Ada의 elsif가 해결하는 문제는?',
     ['대안이 많을 때 end if가 여러 번 쌓이는 것', '단락 평가가 안 되는 것', 'switch의 fall-through'],
     '원문 29쪽: elsif in Ada eliminates multiple end ifs when there are many alternatives.'),
   Q('if e1 then S1 else if e2 then S2 else if e3 then S3 …를 Ada로 쓸 때 필요한 end if 개수는?',
     ['3개', '1개', '2개'],
     'if문이 세 번 중첩되었습니다. elsif를 쓰면 1개입니다.',
     ['중첩된 if 세 개입니다.', 'elsif를 썼을 때입니다.', 'if가 세 개입니다.'])])

L(30, 'case문·switch문과 C의 의미',
  'case문(switch문)은 가드가 순서형(ordinal) 값이고, 하나의 순서형 식으로 선택하는 guarded if입니다. C에서는 제어식을 평가한 뒤 그 값이 적힌 case로 제어를 옮깁니다.',
  ['case·switch문 = 가드가 순서형 값이고 하나의 순서형 식으로 고르는 guarded if.',
   'C의 의미 ① 제어식(controlling expression)을 평가한다.',
   '② 그 값이 나열된 case 문장으로 제어를 옮긴다.',
   '③ 두 case에 같은 값을 쓸 수 없다.',
   '④ case 값은 리터럴이거나 컴파일 시간 상수식이어야 한다.'],
  '엘리베이터 버튼과 같습니다. 층 번호(제어식 값)를 누르면 그 층(case)으로 바로 갑니다. 같은 번호의 버튼이 두 개일 수 없고, 버튼 번호는 미리 정해져 있어야 합니다.',
  [E('원문 30쪽 switch 예제 추적', r'''
switch (x - 1) {
  case 0:
    y = 0;
    z = 2;
    break;
  case 2: case 3: case 4: case 5:
    y = 3;
    z = 1;
    break;
  case 7: case 9:
    z = 10;
    break;
  default:
    /* do nothing */
    break;
}''', 'C', '''
x = 1 → x-1 = 0 → y = 0, z = 2
x = 4 → x-1 = 3 → y = 3, z = 1
x = 8 → x-1 = 7 → z = 10
x = 2 → x-1 = 1 → default (아무것도 안 함)''', '나열된 값 2, 3, 4, 5는 같은 문장을 공유합니다(case 레이블 여러 개). gcc로 실행해 확인했습니다.', outLabel='추적')],
  ['제어식(x − 1)을 한 번 평가한다.',
   '그 값과 같은 case 레이블을 찾는다.',
   '찾으면 그 레이블 다음 문장부터 실행한다.',
   'break를 만나면 switch를 빠져나간다.'],
  ['case 값에 변수는 쓸 수 없습니다(리터럴 또는 컴파일 시간 상수식만).'],
  'switch = 순서형 값을 가드로 쓰는 guarded if. C: 제어식 평가 → 해당 case로 이동, 같은 case 값 중복 불가, case 값은 상수.',
  [Q('원문 30쪽 switch (x - 1)에서 x = 4이면 y, z는?',
     ['y = 3, z = 1', 'y = 0, z = 2', 'z = 10'],
     'x − 1 = 3 → case 3 → y = 3, z = 1.'),
   Q('C switch문의 case 값으로 쓸 수 있는 것은?',
     ['리터럴이나 컴파일 시간 상수식', '아무 변수', '부동소수점 변수'],
     '원문 30쪽: Case values: literals or compile-time constant expressions.'),
   Q('원문의 정의에 따르면 case·switch문의 가드는?',
     ['순서형(ordinal) 값', 'Boolean 식만', '문자열'],
     '원문 30쪽: a guarded if where the guards are ordinal values selected by an ordinal expression.')])

L(31, 'switch: default와 fall-through',
  '어떤 값과도 맞지 않으면 default로 가고, default가 없으면 switch 다음 문장으로 넘어갑니다. C의 case 레이블은 일반 레이블처럼 다뤄지므로 break가 없으면 다음 case로 실행이 이어집니다(fall-through).',
  ['맞는 값이 없으면 default로 이동한다. default가 없으면 switch 다음 문장으로 넘어간다.',
   'C의 독특한 점 ① case 레이블은 문법적으로 일반 레이블로 취급된다.',
   '② break가 없으면 다음 case로 실행이 계속 이어진다(falls through).'],
  'case 레이블은 "문"이 아니라 "책갈피"입니다. 책갈피 위치에서 읽기 시작하면 다음 책갈피를 만나도 멈추지 않고 계속 읽습니다. 멈추려면 break라는 "책 덮기"가 필요합니다.',
  [E('break가 없으면', r'''
#include <stdio.h>
int main(void) {
    int n = 2;
    switch (n) {
        case 1: printf("one\n");
        case 2: printf("two\n");
        case 3: printf("three\n");
        default: printf("other\n");
    }
    return 0;
}''', 'C', '''
two
three
other''', 'case 2에서 시작해 break가 없어 아래 문장을 모두 실행합니다. (보충 예제, gcc로 실행 확인)')],
  ['제어식 값과 같은 case 레이블을 찾는다(없으면 default, 그것도 없으면 switch 끝).',
   '그 레이블부터 아래로 문장을 실행한다.',
   '다른 case 레이블은 무시하고 지나간다(일반 레이블이므로).',
   'break나 switch의 끝을 만나야 멈춘다.'],
  ['default가 없고 맞는 값도 없으면 오류가 아니라 아무것도 하지 않고 넘어갑니다(C). Ada는 다릅니다(다음 쪽).'],
  'C switch: 맞는 값 없으면 default, 없으면 switch 다음 문장. case 레이블은 일반 레이블 → break 없으면 다음 case로 fall-through.',
  [Q('위 예제에서 n = 2일 때 출력되는 줄 수는?',
     ['3줄(two, three, other)', '1줄(two)', '4줄'],
     'break가 없어 case 2부터 끝까지 실행됩니다.',
     ['fall-through 결과입니다.', 'break가 있을 때입니다.', 'case 1은 실행되지 않습니다.']),
   Q('C switch에서 맞는 case도 default도 없으면?',
     ['switch 다음 문장으로 넘어간다', '컴파일 오류', '실행 중 예외'],
     '원문 31쪽: if no default case, control falls through to the next statement after the switch.'),
   Q('C에서 fall-through가 일어나는 이유로 원문이 든 것은?',
     ['case 레이블이 문법적으로 일반 레이블로 취급되기 때문', 'case 값이 상수이기 때문', 'default가 맨 뒤에 있기 때문'],
     '원문 31쪽: Case labels are treated syntactically as ordinary labels.')])

L(32, 'Ada의 case문: 묶음과 완전성',
  'Ada는 case 값을 범위(2 .. 5)나 선택(7 | 9)으로 묶을 수 있고, 가능한 모든 값을 빠짐없이 다루도록(exhaustive) 요구합니다. 빠진 값이 있으면 컴파일 오류입니다.',
  ['Ada는 case 값을 묶을 수 있다: when 2 .. 5 =>, when 7 | 9 =>',
   '모든 값을 다뤄야 한다(exhaustive). 적법한 값이 하나라도 빠지면 컴파일 시간 오류.',
   '예: 열거형의 값을 빠뜨리면 오류.',
   '이것은 제어식이 가질 수 있는 값의 전체 집합을 컴파일 시간에 알아야 한다는 뜻이다.',
   'when others =>는 나머지 모든 값(C의 default)이고, Ada에는 fall-through가 없다.'],
  '출석부의 모든 학생 이름 칸을 채워야 제출되는 서류와 같습니다. 한 명이라도 빠지면 접수(컴파일)가 거부됩니다. "그 외 전원"(others) 칸에 한꺼번에 적을 수도 있습니다.',
  [E('원문 32쪽 Ada case문(C 예제와 같은 의미)', '''
case x - 1 is
   when 0 =>
      y := 0;
      z := 2;
   when 2 .. 5 =>
      y := 3;
      z := 1;
   when 7 | 9 =>
      z := 10;
   when others =>
      null;
end case;''', 'Ada', '', '30쪽 C switch와 같은 동작입니다. C의 case 2: case 3: case 4: case 5:를 2 .. 5 한 줄로, case 7: case 9:를 7 | 9로 씁니다. 가지마다 break가 필요 없습니다.')],
  ['제어식의 타입이 가질 수 있는 모든 값을 생각한다.',
   '각 when이 덮는 값(단일 값, 범위 a .. b, 선택 a | b)을 모은다.',
   '빠진 값이 있으면 when others를 두어야 한다. 없으면 컴파일 오류.',
   '실행 시 맞는 when 하나만 실행하고 case문을 끝낸다.'],
  ['Ada의 null;은 "아무것도 하지 않는 문장"입니다. 포인터 null과 다릅니다.'],
  'Ada case: 범위(..)·선택(|)으로 값을 묶음, 모든 값을 다뤄야 함(exhaustive, 빠지면 컴파일 오류), others = 나머지, fall-through 없음.',
  [Q('Ada case문에서 가능한 값이 빠져 있으면?',
     ['컴파일 시간 오류', '실행 중 아무것도 하지 않음', '다음 when으로 fall-through'],
     '원문 32쪽: Compile-time error if a legal value is not listed.',
     ['원문 그대로입니다.', 'C의 동작입니다.', 'Ada에는 fall-through가 없습니다.']),
   Q('Ada에서 C의 case 7: case 9:에 해당하는 표기는?',
     ['when 7 | 9 =>', 'when 7 .. 9 =>', 'when 7, 9:'],
     '| 는 선택(또는)입니다. 7 .. 9는 8도 포함합니다.'),
   Q('Ada case문이 완전성을 요구한다는 것은 무엇을 뜻하나?',
     ['제어식의 가능한 값 전체를 컴파일 시간에 알아야 한다', '실행 중에 값을 검사해야 한다', 'default를 쓸 수 없다'],
     '원문 32쪽: the complete set of possible values … must be known at compile time.')])

L(33, 'Ada case 예제: 누락 오류, 범위, 묶음',
  '열거형 Day의 일부 값만 다루면 컴파일 오류로 실수를 잡아 줍니다(안전성). 정수 Score처럼 값이 많을 때는 범위·묶음과 when others로 나머지를 처리합니다.',
  ['type Day is (Mon, Tue, …, Sun); case Today is when Mon => … when Tue => … end case; → Wed .. Sun 누락으로 컴파일 오류(Missing case values). 안전!',
   'when 90 .. 100 => \'A\' : 범위(Range)',
   'when 70 | 75 => \'C\' : 묶음(Group) — 70 또는 75만',
   'when others => \'F\' : 기본(Default). 앞에서 덮지 못한 값이 있으면 반드시 써야 한다.'],
  '자동 채점기가 "이 점수 구간에 대한 처리가 없습니다"라고 미리 경고해 주는 것과 같습니다. 실행 전에 빠진 경우를 찾아 줍니다.',
  [E('Score 별 결과 추적(원문 33쪽)', '''
case Score is
  when 90 .. 100 => Grade := 'A';
  when 80 .. 89  => Grade := 'B';
  when 70 | 75   => Grade := 'C';
  when others    => Grade := 'F';
end case;

Score = 95 → 'A'
Score = 80 → 'B'
Score = 75 → 'C'
Score = 72 → 'F'   (70 | 75는 70과 75 두 값만)''', 'Ada', '', '70 | 75는 범위가 아니라 두 값의 선택입니다. 그래서 72는 others로 가 F가 됩니다. (원문 33쪽 풀이)')],
  ['제어식 값이 어느 when에 속하는지 위에서부터 찾는다.',
   '.. 는 양 끝 포함 범위, | 는 나열한 값만이다.',
   '어디에도 속하지 않으면 others로 간다.',
   'others가 필요한데 없으면 컴파일 오류다.'],
  ['70 | 75를 "70부터 75까지"로 읽으면 틀립니다. 범위는 70 .. 75입니다.'],
  'Ada case: 열거값 누락은 컴파일 오류(안전성). 90 .. 100 = 범위, 70 | 75 = 두 값, others = 나머지(빠진 값이 있으면 필수).',
  [Q('원문 33쪽 Score 예제에서 Score = 72이면 Grade는?',
     ["'F'", "'C'", "'B'"],
     '70 | 75는 70과 75 두 값뿐이므로 72는 others로 갑니다.',
     ['others 가지입니다.', '70 | 75를 범위로 착각한 답입니다.', '80 .. 89에 속하지 않습니다.']),
   Q('열거형 Day에서 Mon, Tue만 다루고 others 없이 case문을 쓰면?',
     ['컴파일 시간 오류(Missing case values)', '실행 중 Wed에서 아무 일도 하지 않음', '경고만 나고 실행됨'],
     '원문 33쪽: Compile time error (Missing case values: Wed .. Sun), Safety!')])

S(34, '구분 · 반복문과 while의 변형',
  '세 번째 단원 "Loops and variation on WHILE"의 구분 쪽입니다. guarded do를 일반형으로 보고, while·for·반복자를 배웁니다.', role='구분 쪽')

L(35, 'Guarded do: 반복문의 일반형',
  'Guarded do는 반복문의 일반형입니다. 참인 가드 중 하나를 비결정적으로 골라 그 문장을 실행하는 일을, 모든 가드가 거짓이 될 때까지 반복합니다.',
  ['형태: do B1 -> S1 | B2 -> S2 | … | Bn -> Sn od',
   '모든 Bi가 거짓이 될 때까지 반복한다.',
   '매 단계에서 참인 Bi 중 하나가 비결정적으로 선택되고, 그 Si가 실행된다.',
   'guarded if는 한 번 선택, guarded do는 반복해서 선택한다.'],
  '여러 일거리 바구니가 있고, 아직 일이 남은 바구니 중 아무것이나 골라 하나씩 처리하는 것을 모든 바구니가 빌 때까지 계속하는 것과 같습니다.',
  [E('유클리드 최대공약수(보충 예제)', '''
x = 12, y = 18
do x > y -> x := x - y
 | y > x -> y := y - x
od
-- 끝나면 x = y = 최대공약수

(12,18) → y>x → (12,6) → x>y → (6,6) → 두 가드 모두 거짓 → 종료''', '', 'x = y = 6', '이 예는 매 단계에 참인 가드가 하나뿐이라 결과가 정해집니다. x = y가 되면 두 가드가 모두 거짓이라 반복이 끝납니다. (보충 예제)', outLabel='결과')],
  ['모든 가드를 확인한다.',
   '모두 거짓이면 반복을 끝낸다(od 다음으로).',
   '하나 이상 참이면 그중 하나를 골라 그 Si를 실행한다.',
   '다시 1단계로 돌아간다.'],
  ['guarded do는 "참인 가드가 하나라도 있으면 계속"입니다. "하나라도 거짓이면 종료"가 아닙니다.'],
  'Guarded do: do B1 -> S1 | … od. 모든 가드가 거짓이 될 때까지, 참인 가드 중 하나를 비결정적으로 골라 실행.',
  [Q('Guarded do 반복이 끝나는 조건은?',
     ['모든 가드 Bi가 거짓일 때', '가드 하나라도 거짓일 때', '첫 번째 가드가 참일 때'],
     '원문 35쪽: Statement is repeated until all Bi’s are false.',
     ['원문 그대로입니다.', '참인 가드가 남아 있으면 계속합니다.', '참이면 실행을 계속합니다.']),
   Q('Guarded do에서 여러 가드가 참이면?',
     ['그중 하나가 비결정적으로 선택된다', '모두 실행된다', '첫 번째 것이 항상 선택된다'],
     '원문 35쪽: one of the true Bi’s is selected non-deterministically.'),
   Q('x = 12, y = 18에서 do x > y -> x := x - y | y > x -> y := y - x od 후 x는?',
     ['6', '12', '0'],
     '(12,18)→(12,6)→(6,6)→종료. 최대공약수 6.')])

L(36, 'while 반복문',
  'while은 가드가 하나뿐인 guarded do입니다. 가드가 하나라 비결정성이 사라집니다. 조건식을 먼저 평가하고 참이면 본문을 실행하는 일을 반복합니다.',
  ['while = 가드가 하나인 guarded do → 비결정성이 없다.',
   'C: while ( e ) S',
   'Ada: while e loop S1 … Sn end loop;',
   '조건식 e를 먼저 평가한다(사전 검사).',
   'e는 Ada·Java에서는 Boolean이어야 하고, C·C++에서는 아니어도 된다. 참이면(C에서는 0이 아니면) S를 실행하고 반복한다.'],
  '문 앞에서 매번 "들어가도 되나?"를 먼저 확인하는 경비원과 같습니다. 처음부터 안 되면 한 번도 들어가지 않습니다.',
  [E('C는 정수 조건, Java는 Boolean만', r'''
/* C: 0이 아닌 값은 참 */
int n = 3;
while (n) {          /* n != 0 과 같음 */
    printf("%d ", n);
    n--;
}
/* 출력: 3 2 1 */

// Java
int m = 3;
while (m) { }        // 컴파일 오류: int를 boolean으로 바꿀 수 없음''', 'C / Java', '''
C:    3 2 1
Java: error: incompatible types: int cannot be converted to boolean''', 'C는 조건식이 Boolean이 아니어도 되지만 Java는 반드시 Boolean이어야 합니다. (보충 예제)', outLabel='결과')],
  ['조건식 e를 평가한다.',
   '거짓(C에서는 0)이면 반복을 끝낸다.',
   '참(C에서는 0이 아닌 값)이면 본문 S를 실행한다.',
   '1단계로 돌아간다.'],
  ['while은 조건을 먼저 검사하므로 본문이 0번 실행될 수 있습니다(사전 검사). 본문을 먼저 한 번 실행하는 것은 do-while입니다.'],
  'while = 가드 하나인 guarded do(비결정성 없음). 조건 먼저 평가. 조건식은 Ada·Java에서 Boolean 필수, C·C++은 아님.',
  [Q('원문에 따르면 while 반복문은 무엇인가?',
     ['가드가 하나뿐인 guarded do', '가드가 없는 guarded if', '예외 처리의 한 형태'],
     '원문 36쪽: a guarded do with only one guard — eliminates nondeterminism.'),
   Q('while 조건식이 반드시 Boolean이어야 하는 언어 쌍은?',
     ['Ada와 Java', 'C와 C++', 'C와 Java'],
     '원문 36쪽: Must be Boolean in Ada and Java, but not C or C++.',
     ['원문 그대로입니다.', 'C·C++는 정수도 허용합니다.', 'C는 Boolean이 아니어도 됩니다.']),
   Q('C에서 int n = 3; while (n) { printf("%d ", n); n--; }의 출력은?',
     ['3 2 1', '3 2 1 0', '아무것도 출력 안 됨'],
     'n이 0이 되면 거짓이라 끝납니다.')])

L(37, 'for 반복문은 while과 같다',
  'C/C++/Java의 for (e1; e2; e3) S는 C에서 e1; while (e2) { S; e3; }와 완전히 같습니다. e1은 초기화, e2는 검사, e3는 갱신입니다.',
  ['for (e1; e2; e3) S;',
   '⇔ e1; while (e2) { S; e3; }',
   'e1 = 초기화(initializer), e2 = 검사(test), e3 = 갱신(update).',
   'for는 보통 처음부터 끝까지 값의 집합을 차례로 훑을 때 쓴다: for (i = 0; i < size; i++) sum += a[i];'],
  'for는 while을 한 줄에 정리한 "요약 양식"입니다. 준비(e1), 계속할지 확인(e2), 다음 칸으로 이동(e3)을 한 줄에 적습니다.',
  [E('for를 while로 바꾸기', r'''
/* for */
int sum = 0;
for (int i = 0; i < 4; i++)
    sum += i;

/* 같은 의미의 while */
int sum2 = 0;
int i = 0;            /* e1 */
while (i < 4) {       /* e2 */
    sum2 += i;        /* S  */
    i++;              /* e3 */
}''', 'C', 'sum = 6, sum2 = 6', '0 + 1 + 2 + 3 = 6. (보충 예제)', outLabel='결과')],
  ['e1을 한 번 실행한다(초기화).',
   'e2를 검사한다. 거짓이면 끝.',
   '본문 S를 실행한다.',
   'e3을 실행하고(갱신) 2단계로 돌아간다.'],
  ['본문에 continue가 있으면 두 형태가 달라집니다. for의 continue는 e3(갱신)로 가지만, 위의 while 형태에서 continue는 e3를 건너뛰고 e2로 갑니다. 원문의 "완전히 같다"는 continue가 없을 때의 이야기로 이해하세요(보충 설명).'],
  'for (e1; e2; e3) S ⇔ e1; while (e2) { S; e3; }. e1 초기화, e2 검사, e3 갱신.',
  [Q('for (e1; e2; e3) S;와 같은 while 형태는?',
     ['e1; while (e2) { S; e3; }', 'while (e1) { e2; S; e3; }', 'e1; e3; while (e2) S;'],
     '원문 37쪽 그대로입니다.',
     ['원문의 등가 형태입니다.', 'e1은 조건이 아니라 초기화입니다.', 'e3는 매 반복 본문 뒤에 실행됩니다.']),
   Q('for (e1; e2; e3)에서 e3의 역할은?',
     ['갱신(update)', '초기화(initializer)', '검사(test)'],
     '원문 37쪽: e3 is the update.'),
   Q('for (i = 0; i < 4; i++) sum += i; 실행 후 sum(처음 0)은?',
     ['6', '10', '4'],
     '0 + 1 + 2 + 3 = 6.')])

L(38, 'for 반복문: 제어 변수에 대한 제한',
  'C++·Java는 for의 초기화 부분에서 변수를 선언할 수 있습니다. 반면 Ada·Pascal·Fortran 같은 언어는 안전을 위해 제어 변수 사용을 제한합니다.',
  ['C++·Java: for (int i = 0; i < size; i++) — 반복문 안에서 제어 변수를 선언할 수 있다.',
   '많은 언어(Ada, Pascal, Fortran)는 안전을 위해 for의 형식을 제한한다. 대부분 제어 변수 i에 대한 제한이다.',
   '① 반복 본문에서 i의 값을 바꿀 수 없다(i := i+1 불가).',
   '② 반복이 끝난 뒤 i의 값은 정의되지 않는다 → 반복 뒤에 i를 쓰지 못하게 한다.',
   '③ i는 제한된 타입(정수, 열거형, 문자 등)이어야 하고, 프로시저의 매개변수나 레코드 필드일 수 없다.'],
  '마라톤 코스의 거리 표지판(i)은 주최 측만 옮길 수 있고 선수(본문)가 옮길 수 없는 것과 같습니다. 대회가 끝나면 표지판은 철거되어(값 미정의) 다시 참고할 수 없습니다.',
  [E('Pascal에서 금지되는 코드', '''
for i := 1 to 10 do
begin
   i := i + 1;      { 오류: 제어 변수를 본문에서 바꿀 수 없음 }
end;
writeln(i);         { 반복 뒤 i의 값은 정의되지 않음 }''', 'Pascal', '', 'C에서는 for 본문에서 i를 바꾸는 것이 허용되지만, Pascal·Ada는 안전을 위해 막습니다. (보충 예제)', error=True)],
  ['제어 변수 i를 찾는다.',
   '본문에서 i에 대입하는지 본다 → 제한 언어에서는 오류.',
   '반복 뒤에 i를 쓰는지 본다 → 값이 정의되지 않으므로 쓰지 않는다.',
   'i의 타입과 종류(매개변수·레코드 필드가 아닌지)를 본다.'],
  ['"반복 뒤 i의 값이 마지막 값 + 1"은 C 계열의 이야기입니다. 제한 언어에서는 반복 뒤 i의 값이 정의되지 않습니다.'],
  'Ada·Pascal·Fortran: 본문에서 제어 변수 변경 불가, 반복 뒤 값 미정의, 제한된 타입이어야 하고 매개변수·레코드 필드 불가.',
  [Q('원문이 든 for 제어 변수 제한이 아닌 것은?',
     ['제어 변수는 반드시 실수 타입이어야 한다', '본문에서 제어 변수 값을 바꿀 수 없다', '반복이 끝난 뒤 제어 변수 값은 정의되지 않는다'],
     '원문 38쪽: i must be of restricted type (e.g., int, enum, char).',
     ['오히려 정수·열거형·문자 같은 제한된 타입이어야 합니다.', '원문의 제한입니다.', '원문의 제한입니다.']),
   Q('반복이 끝난 뒤 제어 변수 값을 "정의되지 않음"으로 두는 목적은?',
     ['반복 뒤에 i를 쓰지 못하게 하려고', '메모리를 아끼려고', '반복을 빠르게 하려고'],
     '원문 38쪽: force not to use i after loop.')])

L(39, '반복문 동작에 관한 질문들',
  '언어마다 반복문의 세부 동작이 다릅니다. 원문은 언어 설계자가 정해야 할 네 가지 질문을 제시합니다. 다음 쪽 표가 그 답입니다.',
  ['범위(bounds)는 한 번만 평가되는가? 그렇다면 실행이 시작된 뒤 범위가 바뀌지 않는다.',
   '하한이 상한보다 크면 반복문이 한 번이라도 실행되는가?',
   'exit나 break로 빠져나오면 제어 변수 값은 정의되지 않는가?',
   '번역기(컴파일러)는 반복 구조에 어떤 검사를 하는가?'],
  '같은 "운동 10회"라도 헬스장마다 규칙이 다를 수 있습니다. 횟수를 중간에 바꿀 수 있는지, 0회면 아예 안 하는지, 중간에 그만두면 기록이 남는지 같은 것입니다.',
  [E('질문 1을 C 코드로 확인', r'''
int n = 5, count = 0;
for (int i = 1; i <= n; i++) {
    n--;          /* 범위를 본문에서 바꿈 */
    count++;
}
printf("%d\n", count);''', 'C', '3', 'C는 매 반복마다 i <= n을 다시 평가합니다. (i,n): (1,5)→(2,4)→(3,3)→(4,2) 검사 실패 → 3회. 범위를 한 번만 평가하는 Pascal이라면 5회입니다(40쪽). (보충 예제)')],
  ['범위 평가 시점: 진입 시 한 번 vs 매 반복.',
   '빈 범위: 하한 > 상한일 때 0회인가.',
   '탈출 후 제어 변수: 값이 남는가, 정의되지 않는가.',
   '컴파일러 검사: 타입만인가, 제어 변수 변경까지인가.'],
  ['이 네 질문의 답은 언어마다 다릅니다. "반복문은 다 똑같다"고 가정하면 안 됩니다.'],
  '반복문 설계 질문: 범위는 한 번만 평가? 하한 > 상한이면 실행? break 후 제어 변수 값? 컴파일러 검사 범위?',
  [Q('원문 39쪽이 제시한 질문이 아닌 것은?',
     ['반복 본문을 몇 줄까지 쓸 수 있는가?', '범위는 한 번만 평가되는가?', '하한이 상한보다 크면 실행되는가?'],
     '원문의 네 질문은 범위 평가, 빈 범위, 탈출 후 제어 변수, 번역기 검사입니다.'),
   Q('위 C 예제(n = 5, 본문에서 n--)의 반복 횟수는?',
     ['3', '5', '4'],
     'C는 매 반복 조건을 다시 평가합니다: (1,5)(2,4)(3,3) 실행 후 (4,2)에서 종료.')])

L(40, '반복문 동작 비교: C 계열 vs Pascal/Ada',
  'C/C++/Java는 유연하고 Pascal/Ada는 안전한 쪽을 택했습니다. 범위 평가 시점, 빈 범위, break 후 제어 변수, 컴파일러 검사의 네 항목으로 비교합니다.',
  ['범위 평가: C 계열은 매 반복마다 재평가(동적), Pascal/Ada는 진입 시 딱 한 번(정적).',
   '예: Pascal n := 5; for i := 1 to n do n := n - 1; → n을 바꿔도 반복 횟수는 5회로 고정.',
   '빈 범위: 둘 다 0회 실행(사전 검사, pre-test).',
   'break 후 제어 변수: C 계열은 유효함(마지막 값 유지), Pascal/Ada는 변수 범위가 끝나 접근 불가(보통).',
   '컴파일러 검사: C 계열은 타입 체크, Pascal/Ada는 제어 변수 변경 시도·타입 등을 엄격히 체크.'],
  'C 계열은 "중간에 목표를 바꿔도 되는 자유 운동", Pascal/Ada는 "시작할 때 정한 횟수를 끝까지 지키는 정해진 훈련"입니다.',
  [E('같은 반복, 다른 횟수', '''
{ Pascal }                       /* C */
n := 5;                          int n = 5, c = 0;
for i := 1 to n do               for (int i = 1; i <= n; i++) {
   n := n - 1;                       n--; c++;
                                 }
{ 5회 실행 (범위는 진입 시 1번) }    /* 3회 실행 (매번 i <= n 재평가) */''', '', '''
Pascal: 5회, C: 3회''', '원문 40쪽 표의 "Evaluation of bounds" 항목을 코드로 비교했습니다. C 쪽은 gcc로 실행해 확인했습니다.', outLabel='결과')],
  ['범위가 반복 도중 바뀌는 코드인지 본다.',
   'C 계열이면 매 반복 조건을 다시 계산해 횟수를 센다.',
   'Pascal/Ada면 진입 시 범위로 횟수를 고정한다.',
   'break 후 제어 변수를 쓰는 코드라면 언어별로 유효한지 확인한다.'],
  ['C 계열의 "break 후 제어 변수 유효함"은 변수를 반복문 밖에서 선언했을 때 이야기입니다. for (int i = 0; …)처럼 반복문 안에서 선언하면 반복문이 끝난 뒤 i는 범위 밖이라 쓸 수 없습니다(검토 메모 참고).'],
  'C 계열(유연): 범위 매번 재평가, break 후 제어 변수 유효, 타입 체크. Pascal/Ada(안전): 범위 진입 시 한 번, 변수 접근 불가, 엄격한 검사. 빈 범위는 둘 다 0회.',
  [Q('Pascal에서 n := 5; for i := 1 to n do n := n - 1; 의 반복 횟수는?',
     ['5회', '3회', '무한 반복'],
     '원문 40쪽: n을 바꿔도 반복 횟수는 5회로 고정(범위는 진입 시 한 번 평가).',
     ['원문 그대로입니다.', 'C처럼 매번 재평가했을 때의 답입니다.', '범위가 고정되어 끝납니다.']),
   Q('C/C++/Java에서 for 반복 범위는 언제 평가되는가?',
     ['매 반복마다 재평가(동적)', '진입 시 한 번(정적)', '컴파일 시간에'],
     '원문 40쪽 표.'),
   Q('하한이 상한보다 클 때(빈 범위) 두 언어 계열의 반복 횟수는?',
     ['둘 다 0회', 'C 계열만 1회', 'Pascal/Ada만 1회'],
     '원문 40쪽: 0회 실행 (Pre-test) — 둘 다.')],
  review=R('원문 40쪽 표: C / C++ / Java의 "Break 후 control variable 값 — 유효함 (마지막 값 유지)", Pascal / Ada — "변수 스코프가 끝나서 접근 불가 (보통)"',
           'C 계열은 제어 변수를 반복문 밖에서 선언한 경우(int i; for (i = 0; …))에만 break 후에도 값이 남습니다. C99·C++·Java처럼 for (int i = 0; …)로 반복문 안에서 선언하면 반복 뒤에는 범위 밖이라 쓸 수 없습니다. 또 Pascal은 제어 변수를 반복문 밖에서 선언하므로 "범위가 끝난다"기보다 반복 뒤 값이 정의되지 않는 것이고(38쪽), 반복 변수가 반복문에서 암묵적으로 선언되어 범위가 끝나는 것은 Ada입니다.',
           label='보충 확인', ask='시험에서는 원문 표의 표현(유효함 / 접근 불가)대로 답하고, 선언 위치에 따른 차이를 함께 알아 두세요.'))

L(41, '반복자(iterator)',
  '객체 지향 언어는 컬렉션의 원소를 하나씩 훑을 때 반복자(iterator) 객체를 씁니다. Java는 반복자를 직접 쓰는 방법과 향상된 for문 두 가지를 제공합니다.',
  ['객체 지향 언어는 컬렉션 원소를 반복할 때 반복자 객체를 사용한다.',
   '방법 1: Iterator<String> iter = list.iterator(); while (iter.hasNext()) System.out.println(iter.next());',
   '방법 2: for (String s : list) System.out.println(s); — 향상된 for(for-each)',
   'hasNext(): 남은 원소가 있는가, next(): 다음 원소를 돌려주고 한 칸 이동.',
   '원문 그림 Figure 9.8: Java 반복자로 리스트를 처리하는 두 방법.'],
  '반복자는 책갈피입니다. "다음 쪽 있어?"(hasNext)를 물어보고 "다음 쪽 줘"(next)로 한 쪽씩 넘깁니다. for-each는 책갈피를 알아서 넘겨 주는 자동 넘김 기능입니다.',
  [E('Figure 9.8 두 방법', r'''
import java.util.*;
public class It {
    public static void main(String[] args) {
        List<String> list = List.of("a", "b", "c");
        Iterator<String> iter = list.iterator();
        while (iter.hasNext())
            System.out.println(iter.next());
        for (String s : list)
            System.out.println(s);
    }
}''', 'Java', '''
a
b
c
a
b
c''', '두 방법의 출력이 같습니다. for-each는 내부적으로 반복자를 사용합니다. (원문 41쪽 코드를 실행 가능하게 보충)')],
  ['컬렉션에서 반복자를 얻는다(list.iterator()).',
   'hasNext()로 남은 원소가 있는지 확인한다.',
   'next()로 원소를 꺼내 처리한다.',
   '남은 원소가 없으면 끝낸다. for-each는 이 과정을 자동으로 한다.'],
  ['next()는 원소를 돌려주면서 반복자를 한 칸 옮깁니다. 같은 반복에서 next()를 두 번 부르면 원소를 하나 건너뜁니다.'],
  '반복자 = 컬렉션 원소를 하나씩 꺼내는 객체(hasNext, next). Java: Iterator를 while로 직접 쓰거나 for (String s : list).',
  [Q('Java 반복자에서 남은 원소가 있는지 확인하는 메서드는?',
     ['hasNext()', 'next()', 'size()'],
     '원문 41쪽 코드: while (iter.hasNext()).'),
   Q('for (String s : list) …와 같은 일을 하는 것은?',
     ['list.iterator()로 얻은 반복자를 hasNext/next로 순회', 'list를 역순으로 정렬', 'list의 첫 원소만 읽기'],
     '원문 41쪽 Figure 9.8: Two ways to use a Java iterator to process a list.')])

S(42, '구분 · GOTO 논쟁과 반복문 탈출',
  '네 번째 단원 "GOTO controversy and loop exits"의 구분 쪽입니다. GOTO가 왜 문제가 되었는지, 그 대안(labeled break·continue)과 반복문 탈출 방식을 배웁니다.', role='구분 쪽')

L(43, 'GOTO와 스파게티 코드',
  'Fortran77, BASIC 같은 초기 언어는 GOTO를 많이 썼습니다. GOTO는 흐름을 아무 곳으로나 옮길 수 있어 코드가 얽힌 스파게티 코드가 되기 쉽습니다.',
  ['초기 언어(Fortran77, BASIC)에서 GOTO를 많이 사용했다.',
   'GOTO는 레이블이 붙은 아무 문장으로나 제어를 옮긴다.',
   'GOTO를 쓰면 스파게티 코드(spaghetti code)가 되기 쉽다 — 흐름이 국수 가락처럼 얽힌다.'],
  '책을 읽다가 "37쪽으로 가시오", 37쪽에서 "12쪽으로 가시오"를 반복하는 게임북과 같습니다. 몇 번만 반복해도 어떤 순서로 읽었는지 따라가기 어렵습니다.',
  [E('원문 43쪽 Fortran77 코드 추적', '''
      IF (X.GT.0) GOTO 10
      IF (X.LT.0) GOTO 20
      X = 1
      GOTO 30
   10 X = X + 1
      GOTO 30
   20 X = -X
      GOTO 10
   30 CONTINUE

X = 3  → GOTO 10 → X = 4 → GOTO 30
X = -2 → GOTO 20 → X = 2 → GOTO 10 → X = 3 → GOTO 30
X = 0  → X = 1 → GOTO 30''', 'Fortran', '''
X = 3 → 4,  X = -2 → 3,  X = 0 → 1''', '.GT.은 >, .LT.은 <입니다. 음수일 때는 20 → 10으로 뒤로 다시 점프해 흐름이 얽힙니다. 같은 일을 구조적으로 쓰면 if X > 0 then X := X+1 elsif X < 0 then X := -X + 1 else X := 1입니다. (원문 43쪽 풀이)', outLabel='추적')],
  ['GOTO 대상 레이블을 찾는다.',
   '점프한 곳에서 다시 실행을 이어간다.',
   '각 입력 경우마다 실제 실행 순서를 적어 본다.',
   '같은 동작을 if/else로 다시 쓸 수 있는지 본다(대부분 가능).'],
  ['CONTINUE(Fortran)는 반복을 계속하라는 뜻이 아니라 "아무것도 하지 않는 문장"으로, 레이블 30을 붙이는 자리입니다.'],
  '초기 언어(Fortran77, BASIC)는 GOTO를 많이 썼고, GOTO는 스파게티 코드를 만들기 쉽다.',
  [Q('원문 43쪽 Fortran 코드에서 X = -2로 시작하면 30 CONTINUE에 도달했을 때 X는?',
     ['3', '2', '-1'],
     '20: X = 2 → GOTO 10: X = 3 → GOTO 30.',
     ['20 → 10을 모두 거친 값입니다.', '20번 줄만 실행한 값입니다.', '계산이 맞지 않습니다.']),
   Q('GOTO를 많이 쓸 때 생기기 쉬운 코드를 원문은 무엇이라 불렀나?',
     ['스파게티 코드', '바이트 코드', '데드 코드'],
     '원문 43쪽: Use of GOTO can lead to spaghetti code.')])

L(44, 'GOTO 논쟁',
  '1968년 Dijkstra가 "GOTO 문은 해롭다"고 주장했고, 1987년 Rubin이 "‘GOTO는 해롭다’는 주장은 해롭다"고 반박했습니다. 결과적으로 GOTO 사용에는 큰 제한이 생겼습니다.',
  ['"GOTO statement considered harmful" — Dijkstra, 1968',
   '"‘GOTO considered harmful’ considered harmful" — Rubin, 1987',
   '결과: GOTO 사용에 상당한 제한이 생겼다.',
   'Java는 GOTO 대신 labeled break와 labeled continue를 제공한다.',
   'Java는 goto를 예약어로 만들어(쓸 수는 없게) 두었다.'],
  '"아무 데로나 순간이동"(GOTO)을 금지하고, 대신 "이 건물에서 나가기"(labeled break), "이 층의 다음 방으로"(labeled continue) 같은 정해진 비상구만 허용한 것과 같습니다.',
  [E('Java의 goto는 예약어', '''
int goto = 1;     // goto는 예약어라 변수 이름으로 쓸 수 없음''', 'Java', '''
error: not a statement
error: ';' expected''', 'goto는 예약어지만 goto 문은 없습니다. 이름으로도 못 쓰게 막아 둔 것입니다. (보충 예제, javac 21 오류 메시지)', error=True, outLabel='컴파일 결과')],
  ['GOTO가 해롭다는 주장(Dijkstra 1968)과 반박(Rubin 1987)을 구분한다.',
   '결과로 GOTO에 제한이 생겼다는 점을 기억한다.',
   'Java의 대안: labeled break, labeled continue.',
   'Java에서 goto는 예약어(쓸 수 없음).'],
  ['Java에 goto 문이 있는 것은 아닙니다. 예약어로 "자리만 잡아 두고" 사용은 못 하게 한 것입니다.'],
  'Dijkstra(1968) "GOTO는 해롭다", Rubin(1987) 반박. 결과: GOTO 제한. Java는 labeled break·continue로 대체하고 goto는 예약어.',
  [Q('"GOTO statement considered harmful"을 주장한 사람과 연도는?',
     ['Dijkstra, 1968', 'Rubin, 1987', 'Knuth, 1974'],
     '원문 44쪽. Rubin 1987은 반박입니다.',
     ['원문 그대로입니다.', '반박한 쪽입니다.', '원문에 나오지 않습니다.']),
   Q('Java가 GOTO 대신 제공하는 것은?',
     ['labeled break와 labeled continue', 'goto 문', 'longjmp'],
     '원문 44쪽: Java replaces GOTO with labeled break and labeled continue.'),
   Q('Java에서 goto의 지위는?',
     ['예약어(사용할 수 없음)', '일반 식별자', '조건부로 쓸 수 있는 문장'],
     '원문 44쪽: Java makes GOTO into a reserved word.')])

L(45, 'Java labeled break',
  'labeled break는 레이블이 붙은 반복문 전체를 한 번에 빠져나옵니다. 중첩 반복문에서 값을 찾자마자 바깥 반복문까지 끝낼 때 씁니다.',
  ['반복문 앞에 레이블을 붙인다: search: for (…) { for (…) { … } }',
   'break search; → 레이블이 붙은 반복문 전체를 탈출한다.',
   '탈출하면 그 반복문 바로 다음 문장(System.out.println("Found it!"))으로 간다.',
   '레이블 없는 break는 가장 안쪽 반복문만 빠져나온다.'],
  '건물 안 여러 층(중첩 반복) 중 어디에 있든 "건물 밖으로" 비상구(break search)를 쓰면 한 번에 밖으로 나갑니다. 그냥 break는 지금 있는 방에서만 나갑니다.',
  [E('5를 찾으면 즉시 종료', r'''
int[][] arr = new int[10][10];
arr[2][3] = 5;
int fi = -1, fj = -1;
search:
for (int i = 0; i < 10; i++) {
    for (int j = 0; j < 10; j++) {
        if (arr[i][j] == 5) {
            fi = i; fj = j;
            break search;
        }
    }
}
System.out.println(fi + "," + fj);''', 'Java', '2,3', '원문 45쪽 구조에 배열을 채우고 위치를 기록하도록 보충했습니다. (2,3)에서 찾자마자 두 반복문을 모두 끝냅니다. javac로 실행 확인.')],
  ['레이블(search:)이 어느 반복문에 붙어 있는지 확인한다.',
   'break search를 만나면 그 반복문 전체를 끝낸다(안쪽·바깥쪽 모두).',
   '그 반복문 다음 문장부터 실행한다.'],
  ['break search는 레이블 위치로 "점프"해 반복을 다시 시작하는 것이 아닙니다. 레이블이 붙은 반복문을 끝내고 그 다음으로 갑니다.'],
  'labeled break: break 레이블; → 레이블 붙은 반복문 전체를 탈출하고 그 다음 문장으로. 중첩 반복 탈출에 쓴다.',
  [Q('break search;를 실행하면?',
     ['search 레이블이 붙은 반복문 전체를 빠져나간다', '가장 안쪽 반복문만 빠져나간다', 'search 반복문을 처음부터 다시 시작한다'],
     '원문 45쪽: label이 붙은 반복문 전체를 탈출.',
     ['원문 그대로입니다.', '레이블 없는 break입니다.', '재시작하지 않습니다.']),
   Q('레이블 없는 break가 빠져나오는 범위는?',
     ['가장 안쪽 반복문(또는 switch)', '모든 반복문', '메서드 전체'],
     '레이블이 없으면 자신을 둘러싼 가장 가까운 반복문(또는 switch)만 끝냅니다.')])

L(46, 'Java labeled continue',
  'labeled continue는 안쪽 반복문의 나머지를 건너뛰고, 레이블이 붙은 바깥 반복문의 다음 반복(갱신·검사)으로 갑니다.',
  ['outer: for (i …) { for (j …) { if (j == 1) continue outer; … } }',
   'continue outer: 안쪽 반복의 다음 j로 가는 것이 아니라, 바깥 반복(outer)의 다음 반복으로 간다.',
   '즉 i++(갱신) → i < 3(검사)로 이어진다.',
   '레이블 없는 continue는 가장 안쪽 반복의 다음 반복으로 간다.'],
  '시험 문제지(바깥 반복)의 각 문제(i)마다 소문항(j)을 푸는데, 소문항 1에서 "이 문제는 그만, 다음 문제로"라고 넘어가는 것과 같습니다.',
  [E('원문 46쪽 코드 실행', r'''
outer:
for (int i = 0; i < 3; i++) {
    for (int j = 0; j < 3; j++) {
        if (j == 1) {
            continue outer;
        }
        System.out.println("i=" + i + ", j=" + j);
    }
}''', 'Java', '''
i=0, j=0
i=1, j=0
i=2, j=0''', '각 i에서 j = 0만 출력되고, j = 1이 되면 바로 다음 i로 넘어갑니다. j = 2는 한 번도 실행되지 않습니다. javac로 실행 확인.')],
  ['continue 레이블이 어느 반복문을 가리키는지 확인한다.',
   '그 반복문의 현재 반복에서 남은 부분(안쪽 반복 포함)을 모두 건너뛴다.',
   '그 반복문의 갱신(i++)과 검사(i < 3)를 실행한다.',
   '검사가 참이면 다음 반복을 시작한다.'],
  ['continue outer를 레이블 없는 continue로 바꾸면 출력이 달라집니다: i=0,j=0 / i=0,j=2 / i=1,j=0 / i=1,j=2 / i=2,j=0 / i=2,j=2.'],
  'labeled continue: 레이블 붙은 바깥 반복의 다음 반복(갱신 → 검사)으로. 원문 예제 출력은 i=0~2 각각 j=0만.',
  [Q('원문 46쪽 코드의 출력 줄 수는?',
     ['3줄', '6줄', '9줄'],
     '각 i(0, 1, 2)에서 j = 0만 출력됩니다.',
     ['원문 코드 결과입니다.', '레이블 없는 continue였을 때입니다.', 'continue가 없을 때입니다.']),
   Q('continue outer;를 실행한 직후 실행되는 것은?',
     ['바깥 반복의 갱신(i++)과 검사', '안쪽 반복의 j++', '반복문 다음 문장'],
     '원문 46쪽: 바깥쪽 루프(outer)의 다음 반복(Update/Test)으로 점프.'),
   Q('continue outer를 레이블 없는 continue로 바꾸면 출력되는 줄 수는?',
     ['6줄', '3줄', '9줄'],
     'j = 1만 건너뛰고 j = 0, 2가 출력됩니다: 3 × 2 = 6.')])

L(47, '반복문 탈출 논쟁',
  '반복문에서 구조화되지 않은 탈출(중간 break)이 적절한지에 대해서는 아직 논쟁이 있습니다. 출구를 하나만 두자는 쪽과, 그러면 코드가 복잡해진다는 쪽이 있습니다.',
  ['한쪽 주장: 반복문의 출구는 하나여야 한다 — 처음(while·for의 머리)이나 끝(do-while·repeat-until의 꼬리)에만.',
   '다른 쪽 주장: 그러면 어떤 상황에서는 코드가 더 복잡해진다 → break나 return으로 이른 탈출(early exit)을 지원해야 한다.',
   '현대 코딩 표준: 뒤얽힌(스파게티) 논리가 되지 않는 한 break와 return으로 일찍 빠져나오는 것을 선호한다.'],
  '건물 출입구를 정문 하나로만 두면 관리가 쉽지만, 불이 났을 때는 가까운 비상구가 더 낫습니다. 비상구가 너무 많아 미로가 되지 않는 선에서 허용하자는 것이 현대의 입장입니다.',
  [E('두 입장 비교', '''
단일 출구     : 출구는 반복문 머리(while 조건) 또는 꼬리(do-while 조건)에만
이른 탈출 허용 : 본문 중간에 break / return
현대 표준     : 스파게티가 되지 않는 한 break·return 선호''', '', '', '다음 두 쪽(48, 49)에서 같은 검색을 두 방식으로 비교합니다. (원문 47쪽 정리)')],
  ['반복문의 출구가 몇 개인지 센다.',
   '출구가 머리·꼬리에만 있으면 단일 출구다.',
   '본문 중간에 break·return이 있으면 이른 탈출이다.',
   '이른 탈출이 코드를 단순하게 하는지, 얽히게 하는지 판단한다.'],
  ['원문의 결론은 "break는 나쁘다"가 아닙니다. 현대 표준은 스파게티가 되지 않는 한 break·return을 선호합니다.'],
  '반복문 탈출 논쟁: 단일 출구(머리·꼬리) vs 이른 탈출(break·return). 현대 표준은 얽히지 않는 한 break·return 선호.',
  [Q('원문에 따른 현대 코딩 표준의 입장은?',
     ['얽힌 논리가 되지 않는 한 break와 return으로 일찍 빠져나오는 것을 선호한다', 'break와 return을 반복문에서 금지한다', 'GOTO를 쓰는 것을 선호한다'],
     '원문 47쪽 인용 문장입니다.'),
   Q('"단일 출구"를 주장하는 쪽이 허용하는 출구 위치는?',
     ['반복문의 머리(처음) 또는 꼬리(끝)', '본문 어디든', '레이블이 붙은 곳'],
     '원문 47쪽: in the beginning of the loop … or at the end of the loop.')])

L(48, '단일 출구 예제',
  '배열에서 target을 찾는 반복을 출구 하나로만 쓰면 상태 변수(found)를 추가해야 하고, 조건식이 복잡해지며, else 블록이 강제되어 들여쓰기가 깊어집니다.',
  ['① 상태 변수(flag) found가 필요하다.',
   '② 조건식이 복잡해진다: while (i < size && !found) — 범위 검사와 "찾았는지" 검사.',
   '③ 찾아도 바로 나가지 못하고 상태만 바꾼다(found = true).',
   '④ else 블록이 강제된다(i++를 else에 넣어야 i가 찾은 위치에 머문다) → 들여쓰기가 깊어진다.'],
  '물건을 찾았는데 바로 나가지 못하고 "찾음" 깃발만 올려 두고, 다음 순찰 때 문 앞에서 깃발을 확인해야 나갈 수 있는 규칙과 같습니다.',
  [E('단일 출구 검색(원문 48쪽, C로 실행 가능하게)', r'''
#include <stdio.h>
#include <stdbool.h>
int main(void) {
    int list[] = {4, 7, 9, 7};
    int size = 4, target = 7;
    bool found = false;
    int i = 0;
    while (i < size && !found) {
        if (list[i] == target)
            found = true;
        else
            i++;
    }
    printf("found=%d i=%d\n", found, i);
    return 0;
}''', 'C', 'found=1 i=1', '원문은 boolean found를 썼지만 C에는 boolean 타입이 없어 <stdbool.h>의 bool로 바꿨습니다(검토 메모). 처음 나온 7의 위치 1에서 멈춥니다. gcc로 실행 확인.')],
  ['found = false, i = 0으로 시작한다.',
   '조건 i < size && !found를 검사한다.',
   '찾으면 found = true만 하고, 다음 조건 검사에서 !found가 거짓이 되어 끝난다.',
   '못 찾으면 else에서 i++.'],
  ['i++를 else 밖으로 빼면 찾은 뒤에도 i가 1 증가해 찾은 위치가 틀어집니다. 그래서 else가 "강제"됩니다.'],
  '단일 출구로 쓰면: 상태 변수 추가, 조건식 복잡, 찾아도 바로 못 나감, else 강제(들여쓰기 깊어짐).',
  [Q('원문 48쪽이 지적한 단일 출구 방식의 단점이 아닌 것은?',
     ['반복이 무한히 계속된다', '상태 변수(flag)가 필요하다', '조건식이 복잡해진다'],
     '원문의 단점: flag 추가, 조건식 복잡, 바로 못 나감, else 강제. 무한 반복은 아닙니다.'),
   Q('위 예제(list = {4, 7, 9, 7}, target = 7)가 끝난 뒤 i는?',
     ['1', '3', '4'],
     '처음 7을 찾은 위치 1에서 found = true가 되고 i는 늘지 않습니다.')],
  review=R('원문 48쪽 제목 "Single Exit Example in C", 코드 boolean found = false;',
           'C에는 boolean이라는 타입이 없습니다. C99부터 <stdbool.h>를 넣으면 bool, true, false를 쓸 수 있습니다(또는 int found = 0;). 원문 코드는 개념 설명용으로 보고, 실행할 때는 bool로 바꾸세요.',
           label='코드 확인'))

L(49, 'break로 탈출하는 예제',
  '같은 검색을 break로 쓰면 상태 변수가 필요 없고 조건식도 단순해집니다. 찾으면 바로 나갑니다.',
  ['for (int i = 0; i < size; i++) { if (list[i] == target) break; }',
   '찾으면 바로 나간다(Simple).',
   '상태 변수, 복잡한 조건식, 강제 else가 모두 사라진다.',
   '원문의 평가: 깔끔하고 직관적이다.'],
  '물건을 찾으면 깃발을 올릴 필요 없이 가까운 비상구로 바로 나가는 방식입니다.',
  [E('break로 쓰고 위치까지 얻기', r'''
int list[] = {4, 7, 9, 7};
int size = 4, target = 7;
int i;                          /* 반복 뒤에도 쓰려고 밖에서 선언 */
for (i = 0; i < size; i++) {
    if (list[i] == target)
        break;
}
if (i < size) printf("found at %d\n", i);
else          printf("not found\n");''', 'C', 'found at 1', '원문 49쪽 코드는 i를 for 안에서 선언해 반복 뒤에 위치를 쓸 수 없습니다. 위치가 필요하면 i를 밖에서 선언하고, 반복 뒤 i < size로 찾았는지 판단합니다(40쪽 "break 후 제어 변수 유효함"). (보충 예제, gcc로 실행 확인)')],
  ['반복하며 조건을 검사한다.',
   '찾으면 break로 즉시 반복을 끝낸다.',
   '반복 뒤 i < size이면 찾은 것, i == size이면 끝까지 못 찾은 것이다.'],
  ['for (int i = 0; …) 안에서 선언한 i는 반복 뒤에 쓸 수 없습니다. 찾은 위치가 필요하면 밖에서 선언하세요.'],
  'break 방식: 찾으면 바로 탈출 → 상태 변수·복잡한 조건·강제 else가 없다. 깔끔하고 직관적.',
  [Q('break로 검색을 쓰면 단일 출구 방식과 비교해 사라지는 것은?',
     ['상태 변수(found)', '반복 조건 i < size', '배열 접근 list[i]'],
     '원문 49쪽: 찾으면 바로 나감 — flag가 필요 없습니다.'),
   Q('int i; for (i = 0; i < size; i++) if (list[i] == target) break; 이후 i == size라면?',
     ['target을 찾지 못했다', 'target이 마지막 원소다', 'target이 첫 원소다'],
     'break 없이 끝까지 돌면 i는 size가 됩니다.')])
