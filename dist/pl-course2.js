/* 프로그래밍언어론 기말 추가 장(PL 10 Control I · PL 11 Control II) · 생성 파일: authoring/programming-languages/build_plx.py
 * 쪽 번호와 순서는 원문 강의 PDF를 따른다. 해설·예제·풀이·퀴즈는 원문 개념을 풀어 쓴 보충 설명이다. */
window.COURSE_CHAPTERS=(window.COURSE_CHAPTERS||[]).concat([
 {
  "id": "pl10",
  "course": "programming-languages",
  "title": "PL 10 · 제어 I: 식·조건문·반복문·예외",
  "url": "original/PL-10-control1.pdf",
  "startPage": 5,
  "finalRange": "전체",
  "quizVersion": "v2",
  "imageRatio": "16/9",
  "pages": [
   {
    "page": 1,
    "title": "제어 I · 표지",
    "explanation": "Programming Languages \"Control I\"(교재 Louden & Lambert 9장) 표지입니다. 파일 이름(PL-10)에 따라 이 사이트에서는 PL 10으로 분류했습니다. 표지에는 \"11. Control I\"이라고 적혀 있는데, 다음 자료(Control II) 표지도 \"11.\"이라 번호가 겹칩니다. 원문 표기는 그대로 두었습니다. 학습 내용과 퀴즈는 5쪽부터 시작합니다.",
    "kind": "structure",
    "role": "표지",
    "image": "pages/pl10-01.jpg",
    "text": "Programming Languages\n11. Control I\n(Chapter 9)\nJi Eun Kim\nFall 2026",
    "quiz": null
   },
   {
    "page": 2,
    "title": "이 장의 주제",
    "explanation": "이 장은 프로그램의 \"실행 흐름(제어)\"을 다룹니다. 순서는 다음과 같습니다.\n① 식(Expressions): 식과 문장의 차이, 표기법, 평가 순서와 부수 효과, 단락 평가, 정상 순서 평가\n② 조건문과 가드(guard): Dijkstra의 guarded if, if문, case·switch문\n③ 반복문과 while의 변형: guarded do, while, for, 반복자\n④ GOTO 논쟁과 반복문 탈출: labeled break·continue, 단일 출구 vs break\n⑤ 예외 처리: 발생(raise), 전파, 처리 후 흐름(재개·종료 모델)",
    "kind": "structure",
    "role": "목차",
    "image": "pages/pl10-02.jpg",
    "text": "Topics\nExpressions\n● Conditional statements and guards\n● Loops and variation on WHILE\n● GOTO controversy and loop exits\n● Exception handling\n●\n2",
    "quiz": null
   },
   {
    "page": 3,
    "title": "구분 · 식(Expressions)",
    "explanation": "첫 단원 \"Expressions\"의 구분 쪽입니다. 다음 쪽에 이 단원의 학습 순서(로드맵)가 나옵니다.",
    "kind": "structure",
    "role": "구분 쪽",
    "image": "pages/pl10-03.jpg",
    "text": "Expressions\n3",
    "quiz": null
   },
   {
    "page": 4,
    "title": "식 단원의 로드맵",
    "explanation": "식 단원은 다음 순서로 진행합니다.\n• 기초: 식(expression)과 문장(statement)의 차이, 중위·전위·후위 표기법\n• 엄격한 평가(strict, applicative order): 피연산자를 먼저 평가 → 평가 순서와 부수 효과 문제\n• 엄격하지 않은 평가(non-strict, 지연 평가): 단락 평가, if식, case식, 그리고 일반형인 정상 순서 평가(normal order)\n• 정상 순서 평가의 구현: Algol60의 pass by name, Haskell의 lazy evaluation\n• C 매크로: 정상 순서 평가는 아니지만 \"글자 치환\"으로 비슷하게 흉내 냄\n핵심 질문은 \"식의 어느 부분을, 언제, 몇 번 계산하는가\"입니다.",
    "kind": "structure",
    "role": "로드맵",
    "image": "pages/pl10-04.jpg",
    "text": "Expressions: Roadmap\n● Expression basics: expression vs. statement, notations\n● Strict evaluation (applicative order)\n○\nOrder of evaluation and side effects\n● Non-strict evaluation (delayed evaluation)\n○\nShort-circuit evaluation, if-expression, case-expression\n○\nNormal order evaluation\n● Implementations of normal order evaluation\n○\nPass by name (Algol60), lazy evaluation (Haskell)\n● Macros (C): not normal order, but mimic it by textual substitution\n4",
    "quiz": null
   },
   {
    "page": 5,
    "title": "식(expression)과 문장(statement)",
    "explanation": "순수한(수학적) 의미에서 식은 값을 만들어 돌려주고 부수 효과가 없습니다. 문장은 부수 효과를 위해 실행되고 값을 돌려주지 않습니다. 하지만 실제 언어에서는 이 경계가 분명하지 않습니다.",
    "kind": "lesson",
    "lesson": {
     "core": [
      "식(expression): 부수 효과가 없고(예: 2+3) 값을 돌려준다.",
      "문장(statement): 부수 효과를 위해 실행되고(예: x = 5) 돌려주는 값이 없다.",
      "함수형 언어에서는 사실상 모든 언어 구성 요소가 식이다(예: Scheme의 if도 값을 돌려준다).",
      "대부분의 언어에서는 둘의 구분이 명확하지 않다(No clear-cut). 예: C의 x = 5는 메모리를 바꾸면서(부수 효과) 값 5도 돌려준다."
     ],
     "analogy": "식은 \"계산기에 넣은 수식\"처럼 답(값)만 내놓습니다. 문장은 \"냉장고에 우유를 넣어라\" 같은 지시로, 결과는 세상(메모리·화면)이 바뀌는 것입니다. C의 대입은 우유를 넣으면서 \"넣은 우유 개수\"도 알려 주는 혼합형입니다.",
     "examples": [
      {
       "title": "C에서 대입도 값을 가진다",
       "code": "#include <stdio.h>\nint main(void) {\n    int z = 0;\n    printf(\"%d\\n\", (z = 5) + 1);  /* 대입식 z = 5의 값은 5 */\n    printf(\"%d\\n\", z);\n    return 0;\n}",
       "lang": "C",
       "out": "6\n5",
       "note": "(z = 5)는 z를 5로 바꾸는 부수 효과와 함께 값 5를 돌려줍니다. 그래서 (z = 5) + 1 = 6입니다. 순수한 정의로 보면 \"문장\"인 대입이 C에서는 \"식\"이기도 합니다. (보충 예제, gcc로 실행 확인)",
       "error": false
      }
     ],
     "steps": [
      "어떤 구성 요소가 값을 돌려주는지 본다 → 돌려주면 식의 성질이 있다.",
      "메모리·입출력을 바꾸는지 본다 → 바꾸면 부수 효과(문장의 성질)가 있다.",
      "둘 다 해당하면(C의 대입, i++) 그 언어에서는 식과 문장의 경계가 흐린 것이다.",
      "함수형 언어(Scheme 등)는 거의 모든 것이 값을 돌려주는 식이다."
     ],
     "trap": [
      "\"식 = 부수 효과 없음\"은 순수한(수학적) 정의입니다. C의 i++, x = 5처럼 실제로는 부수 효과가 있는 식이 많습니다. 시험에서 \"순수한 형태\"인지 \"실제 언어\"인지 구분하세요."
     ],
     "recap": "순수한 형태: 식은 값을 돌려주고 부수 효과가 없음, 문장은 부수 효과를 위해 실행되고 값이 없음. 실제 언어(C 등)에서는 경계가 흐리고, 함수형 언어에서는 거의 모든 것이 식이다.",
     "source": "PDF 5쪽"
    },
    "quizzes": [
     [
      "순수한(수학적) 형태에서 \"문장(statement)\"의 성질로 옳은 것은?",
      [
       "부수 효과를 위해 실행되고 값을 돌려주지 않는다",
       "부수 효과가 없고 값을 돌려준다",
       "부수 효과가 있고 반드시 값을 돌려준다"
      ],
      "원문 5쪽: Statement — execute for side effect, no return value.",
      [
       "문장의 정의입니다.",
       "식(expression)의 정의입니다.",
       "순수한 형태의 문장은 값을 돌려주지 않습니다."
      ]
     ],
     [
      "C에서 int z = 0; printf(\"%d\", (z = 5) + 1);의 출력은?",
      [
       "6",
       "1",
       "컴파일 오류"
      ],
      "C의 대입은 식이라 값 5를 돌려줍니다. 5 + 1 = 6.",
      [
       "대입식의 값 5에 1을 더했습니다.",
       "대입식의 값은 0이 아니라 대입된 값 5입니다.",
       "C에서 대입은 식이므로 다른 식 안에 쓸 수 있습니다."
      ]
     ],
     [
      "원문에 따르면 사실상 모든 언어 구성 요소가 식(expression)인 언어 부류는?",
      [
       "함수형 언어",
       "명령형 언어",
       "어셈블리 언어"
      ],
      "원문 5쪽: In functional languages, virtually all language constructs are expressions."
     ]
    ],
    "image": "pages/pl10-05.jpg",
    "text": "Expression vs. Statement\n● In pure (mathematical) form:\n○\n○\nExpression:\n■\nproduce no side effect (e.g., 2+3)\n■\nreturn a value\nStatement:\n■\nexecute for side effect (e.g., x = 5)\n■\nno return value\n● In functional languages, virtually all language constructs are\nexpressions\n● No clear-cut in most languages\n5",
    "quiz": [
     "순수한(수학적) 형태에서 \"문장(statement)\"의 성질로 옳은 것은?",
     [
      "부수 효과를 위해 실행되고 값을 돌려주지 않는다",
      "부수 효과가 없고 값을 돌려준다",
      "부수 효과가 있고 반드시 값을 돌려준다"
     ],
     "원문 5쪽: Statement — execute for side effect, no return value."
    ],
    "quizReasons": [
     "문장의 정의입니다.",
     "식(expression)의 정의입니다.",
     "순수한 형태의 문장은 값을 돌려주지 않습니다."
    ]
   },
   {
    "page": 6,
    "title": "식 표기법: 중위·전위·후위",
    "explanation": "같은 식 (3 + 4) * (5 − 6)을 연산자의 위치에 따라 세 가지로 쓸 수 있습니다. 세 표기는 모두 같은 구문 트리(syntax tree)를 다르게 읽은 것입니다.",
    "kind": "lesson",
    "lesson": {
     "core": [
      "중위(infix): 연산자가 피연산자 사이 — (3 + 4) * (5 − 6)",
      "전위(prefix): 연산자가 앞 — (* (+ 3 4) (- 5 6)) → 괄호를 지우면 * + 3 4 − 5 6",
      "후위(postfix): 연산자가 뒤 — ((3 4) + (5 6) −) * → 괄호를 지우면 3 4 + 5 6 − *",
      "원문의 변환 요령: ① 연산자 우선순위를 고려해 괄호로 묶고 ② 전위는 연산자를 괄호 앞으로, 후위는 괄호 뒤로 옮긴 뒤 ③ 괄호를 지운다.",
      "구문 트리로 보면: 전위 = 루트를 먼저 방문(전위 순회), 후위 = 자식을 먼저 방문(후위 순회)."
     ],
     "analogy": "같은 요리 레시피를 \"재료-동작-재료\"(중위), \"동작 먼저, 재료 나중\"(전위), \"재료 다 모은 뒤 동작\"(후위)으로 쓰는 것과 같습니다. 후위 표기는 계산기에 숫자를 쌓아 두었다가 연산 버튼을 누르는 방식(스택 계산기)과 똑같습니다.",
     "examples": [
      {
       "title": "2 * 3 + 4를 세 표기로",
       "code": "1단계 우선순위로 괄호:   ((2 * 3) + 4)\n전위: 연산자를 괄호 앞으로 (+ (* 2 3) 4)   → + * 2 3 4\n후위: 연산자를 괄호 뒤로  ((2 3) * 4) +    → 2 3 * 4 +",
       "lang": "",
       "out": "전위: + * 2 3 4\n후위: 2 3 * 4 +\n값:   10",
       "note": "* 가 + 보다 우선순위가 높으므로 먼저 (2 * 3)으로 묶습니다. (보충 예제)",
       "error": false,
       "outLabel": "답"
      },
      {
       "title": "후위식 3 4 + 5 6 − * 를 스택으로 계산",
       "code": "3 → [3]\n4 → [3, 4]\n+ → [7]          (3 + 4)\n5 → [7, 5]\n6 → [7, 5, 6]\n− → [7, −1]      (5 − 6)\n* → [−7]         (7 × −1)",
       "lang": "",
       "out": "−7",
       "note": "숫자는 쌓고, 연산자를 만나면 위의 두 개를 꺼내 계산한 결과를 다시 쌓습니다. 후위 표기에는 괄호가 필요 없습니다. (보충 예제)",
       "error": false,
       "outLabel": "결과"
      }
     ],
     "steps": [
      "연산자 우선순위대로 모든 연산을 괄호로 묶는다.",
      "전위: 각 괄호의 연산자를 그 괄호의 맨 앞으로 옮긴다.",
      "후위: 각 괄호의 연산자를 그 괄호의 맨 뒤로 옮긴다.",
      "괄호를 모두 지운다. 피연산자(숫자)의 순서는 세 표기 모두 그대로다."
     ],
     "trap": [
      "전위·후위로 바꿔도 피연산자 3, 4, 5, 6의 순서는 바뀌지 않습니다. 연산자 위치만 바뀝니다.",
      "후위는 \"중위를 거꾸로 쓴 것\"이 아닙니다. 3 4 + 5 6 − * 를 뒤집으면 * − 6 5 + 4 3이 되어 전위식과도 다릅니다."
     ],
     "recap": "전위 = 연산자를 앞에(* + 3 4 − 5 6), 후위 = 연산자를 뒤에(3 4 + 5 6 − *). 피연산자 순서는 그대로, 괄호로 묶고 → 옮기고 → 지운다.",
     "source": "PDF 6쪽"
    },
    "quizzes": [
     [
      "(3 + 4) * (5 − 6)의 후위(postfix) 표기는?",
      [
       "3 4 + 5 6 − *",
       "* + 3 4 − 5 6",
       "3 + 4 * 5 − 6"
      ],
      "각 괄호의 연산자를 뒤로 옮기면 ((3 4) + (5 6) −) * → 3 4 + 5 6 − *.",
      [
       "원문 6쪽의 후위식입니다.",
       "전위식입니다.",
       "괄호를 지운 중위식으로 의미가 달라집니다."
      ]
     ],
     [
      "2 * 3 + 4의 전위(prefix) 표기는?",
      [
       "+ * 2 3 4",
       "* 2 + 3 4",
       "2 3 * 4 +"
      ],
      "((2 * 3) + 4) → (+ (* 2 3) 4) → + * 2 3 4.",
      [
       "우선순위대로 묶어 연산자를 앞으로 옮겼습니다.",
       "2 * (3 + 4)의 전위식입니다.",
       "후위식입니다."
      ]
     ],
     [
      "후위식 5 1 2 + 4 * + 3 − 의 값은?",
      [
       "14",
       "18",
       "9"
      ],
      "5 [1 2 +]=3 → [3 4 *]=12 → 5+12=17 → 17−3=14."
     ]
    ],
    "image": "pages/pl10-06.jpg",
    "text": "Expression Notations\n● infix expression\n○\n*\n(3 + 4) * (5 – 6)\n● prefix expression\n○\n(* (+ 3 4) (- 5 6) ) => * + 3 4 – 5 6\n● postfix expression\n○\n-\n+\n3\n4 5\n6\n( (3 4) + (5 6) -) * => 3 4 + 5 6 - *\nSyntax tree for expression (3 + 4) * (5 -6)\nHint:\n1. operator precedence (연산자 우선순위) 를 고려해서 () 로 묶고,\n2. prefix는 operator를 ( ) 앞으로 postfix는 operator 를 () 뒤로\n3. () 삭제\n6",
    "quiz": [
     "(3 + 4) * (5 − 6)의 후위(postfix) 표기는?",
     [
      "3 4 + 5 6 − *",
      "* + 3 4 − 5 6",
      "3 + 4 * 5 − 6"
     ],
     "각 괄호의 연산자를 뒤로 옮기면 ((3 4) + (5 6) −) * → 3 4 + 5 6 − *."
    ],
    "quizReasons": [
     "원문 6쪽의 후위식입니다.",
     "전위식입니다.",
     "괄호를 지운 중위식으로 의미가 달라집니다."
    ]
   },
   {
    "page": 7,
    "title": "엄격한 평가: 적용 순서(applicative order)",
    "explanation": "엄격한 평가(strict evaluation)는 피연산자를 모두 먼저 계산한 다음 연산자를 적용합니다. 구문 트리의 아래(잎)부터 위(루트)로 계산하므로 bottom-up 평가라고도 합니다.",
    "kind": "lesson",
    "lesson": {
     "core": [
      "피연산자를 먼저 평가하고, 그다음 연산자를 적용한다(Evaluate the operands first, then apply operators).",
      "bottom-up 평가: 트리의 잎(3, 4, 5, 6) → 중간(+, −) → 루트(*) 순서.",
      "부분식은 필요한지 여부와 관계없이 모두 평가된다.",
      "함수 형태로 쓰면 mul(add(3,4), sub(5,6)) — 함수 호출 전에 인자부터 계산하는 것과 같다.",
      "남는 질문: 3+4와 5−6 중 어느 것을 먼저 계산하는가? (다음 쪽)"
     ],
     "analogy": "요리할 때 \"모든 재료를 미리 손질해 두고 시작\"하는 방식입니다. 결국 쓰지 않을 재료도 일단 다 손질합니다.",
     "examples": [
      {
       "title": "mul(add(3,4), sub(5,6))의 적용 순서 평가",
       "code": "mul(add(3,4), sub(5,6))\n= mul(7, sub(5,6))      ← 인자 add(3,4)를 먼저 계산\n= mul(7, -1)            ← 인자 sub(5,6)을 계산\n= -7                    ← 마지막에 mul 적용",
       "lang": "",
       "out": "-7",
       "note": "왼쪽 인자부터 계산한 경우입니다. 어느 인자를 먼저 계산할지는 언어마다 다를 수 있습니다(8쪽). (보충 예제)",
       "error": false,
       "outLabel": "결과"
      }
     ],
     "steps": [
      "식을 구문 트리(또는 함수 호출 형태)로 그린다.",
      "잎에 있는 값과 가장 안쪽 연산부터 계산한다.",
      "모든 피연산자 값이 준비되면 그 위의 연산자를 적용한다.",
      "루트 연산자까지 올라가면 식 전체의 값이 나온다."
     ],
     "trap": [
      "적용 순서 평가는 \"피연산자 먼저\"까지만 정합니다. 피연산자들끼리의 순서(왼쪽 먼저? 오른쪽 먼저?)는 정하지 않습니다. 이것은 다음 쪽의 주제입니다."
     ],
     "recap": "적용 순서(엄격한) 평가 = 피연산자 먼저, 연산자 나중(bottom-up). 필요 없는 부분식도 모두 평가한다.",
     "source": "PDF 7쪽"
    },
    "quizzes": [
     [
      "적용 순서(applicative order) 평가에 대한 설명으로 옳은 것은?",
      [
       "피연산자를 먼저 모두 평가한 뒤 연산자를 적용한다",
       "연산자를 먼저 적용하고 필요한 피연산자만 평가한다",
       "오른쪽 피연산자를 항상 먼저 평가한다"
      ],
      "원문 7쪽: Evaluate the operands first, then apply operators. bottom-up.",
      [
       "정의 그대로입니다.",
       "정상 순서(normal order) 평가의 설명입니다.",
       "피연산자 사이의 순서는 적용 순서 평가가 정하지 않습니다."
      ]
     ],
     [
      "엄격한 평가에서 결과에 필요 없는 부분식은?",
      [
       "그래도 평가된다",
       "평가되지 않는다",
       "컴파일 오류가 난다"
      ],
      "원문 7쪽: subexpressions evaluated, no matter whether they are needed."
     ]
    ],
    "image": "pages/pl10-07.jpg",
    "text": "Strict Evaluation: Applicative Order\n● Evaluate the operands first, then apply operators\n● bottom-up evaluation\n● subexpressions evaluated, no matter whether they are needed\nfunctional form: mul(add(3,4),sub(5,6))\n*\n-\n+\n3\nmul\n4 5\nsub\nadd\n6\n3\n4\n5\n6\n● But which of subexpressions should be evaluated first? 3+4 ? or 5-6 ?\n7",
    "quiz": [
     "적용 순서(applicative order) 평가에 대한 설명으로 옳은 것은?",
     [
      "피연산자를 먼저 모두 평가한 뒤 연산자를 적용한다",
      "연산자를 먼저 적용하고 필요한 피연산자만 평가한다",
      "오른쪽 피연산자를 항상 먼저 평가한다"
     ],
     "원문 7쪽: Evaluate the operands first, then apply operators. bottom-up."
    ],
    "quizReasons": [
     "정의 그대로입니다.",
     "정상 순서(normal order) 평가의 설명입니다.",
     "피연산자 사이의 순서는 적용 순서 평가가 정하지 않습니다."
    ]
   },
   {
    "page": 8,
    "title": "부분식의 평가 순서",
    "explanation": "(3+4)*(5−6)에서 3+4와 5−6 중 무엇을 먼저 계산할까요? 자연스러운 순서는 왼쪽부터지만, 많은 언어는 이 순서를 정해 두지 않습니다.",
    "kind": "lesson",
    "lesson": {
     "core": [
      "많은 언어가 부분식의 평가 순서를 명시하지 않는다.",
      "이유 ① 기계마다 프로시저·함수 호출 구조에 대한 요구 사항이 다르다. ② 번역기(컴파일러)가 효율을 위해 순서를 재배치할 수 있다.",
      "C: 순서가 정해져 있지 않다(unspecified).",
      "Java: 항상 왼쪽에서 오른쪽(left-to-right)이지만, 그 순서에 기대는 코드는 권장하지 않는다.",
      "부수 효과가 없으면 순서는 결과에 영향이 없다. 부수 효과가 있으면 결과가 달라질 수 있다."
     ],
     "analogy": "두 사람이 각자 장을 봐 오는 상황입니다. 서로 영향이 없으면 누가 먼저 다녀오든 저녁 메뉴는 같습니다. 그런데 한 사람이 냉장고 속 재료를 써 버린다면(부수 효과) 누가 먼저 갔는지에 따라 결과가 달라집니다.",
     "examples": [
      {
       "title": "Java는 왼쪽부터 평가한다",
       "code": "int x = 1;\nx = x++ + x;   // 왼쪽 x++ 먼저: 값 1, x는 2가 됨 → 오른쪽 x는 2\nSystem.out.println(x);",
       "lang": "Java",
       "out": "3",
       "note": "Java는 왼쪽 피연산자를 먼저 평가하도록 규정되어 있어 결과가 항상 1 + 2 = 3입니다. 그래도 원문 말처럼 이런 코드는 읽기 어려우므로 피해야 합니다. (보충 예제, javac로 실행 확인)",
       "error": false
      }
     ],
     "steps": [
      "식 안에 부수 효과(대입, ++, 전역 변수를 바꾸는 함수 호출, 입출력)가 있는지 찾는다.",
      "없으면 평가 순서와 무관하게 결과가 같다.",
      "있으면 언어 규칙을 확인한다: Java는 왼쪽부터 고정, C는 정해지지 않음.",
      "C처럼 정해지지 않은 언어에서는 순서에 기대지 않도록 부수 효과를 별도 문장으로 분리한다."
     ],
     "trap": [
      "\"C는 오른쪽부터 평가한다\"는 틀린 말입니다. C는 순서를 정하지 않았으므로(unspecified) 컴파일러마다 다를 수 있습니다.",
      "Java가 왼쪽부터라고 해서 그 순서에 기대는 코드가 좋은 코드는 아닙니다(원문: not suggested to rely on that)."
     ],
     "recap": "평가 순서: C는 정해지지 않음, Java는 왼쪽→오른쪽. 부수 효과가 없으면 순서는 상관없고, 있으면 결과가 달라질 수 있다.",
     "source": "PDF 8쪽"
    },
    "quizzes": [
     [
      "C 언어에서 부분식(피연산자)의 평가 순서는?",
      [
       "명시되지 않았다(unspecified)",
       "항상 왼쪽에서 오른쪽",
       "항상 오른쪽에서 왼쪽"
      ],
      "원문 8쪽: C: unspecified. 컴파일러가 정합니다.",
      [
       "원문 그대로입니다.",
       "Java의 규칙입니다.",
       "C 표준은 어느 방향도 정하지 않았습니다."
      ]
     ],
     [
      "원문이 많은 언어가 평가 순서를 정하지 않는 이유로 든 것은?",
      [
       "번역기가 효율을 위해 순서를 재배치할 수 있도록",
       "부수 효과를 없애기 위해",
       "구문 오류를 줄이기 위해"
      ],
      "원문 8쪽: Translators may attempt to rearrange for efficiency. 기계마다 호출 구조 요구가 다르다는 이유도 있습니다."
     ],
     [
      "Java에서 int x = 1; x = x++ + x; 이후 x의 값은?",
      [
       "3",
       "2",
       "4"
      ],
      "Java는 왼쪽부터 평가: x++의 값 1(이후 x=2), 오른쪽 x는 2 → 1 + 2 = 3."
     ]
    ],
    "image": "pages/pl10-08.jpg",
    "text": "Order of Evaluation\n● Natural order to process (3+4) and (5-6) is left to right, but many\nlanguages do not specify an order\n○\nMachines may have different requirements for the structure of calls to\nprocedures and functions\n○\nTranslators may attempt to rearrange for efficiency\n○\nC: unspecified\n○\nJava: always left-to-right, but not suggested to rely on that.\n● If there are no side effects, order of evaluation of subexpressions will\nmake no difference\n○\nIf there are side effects, there may be differences\n8",
    "quiz": [
     "C 언어에서 부분식(피연산자)의 평가 순서는?",
     [
      "명시되지 않았다(unspecified)",
      "항상 왼쪽에서 오른쪽",
      "항상 오른쪽에서 왼쪽"
     ],
     "원문 8쪽: C: unspecified. 컴파일러가 정합니다."
    ],
    "quizReasons": [
     "원문 그대로입니다.",
     "Java의 규칙입니다.",
     "C 표준은 어느 방향도 정하지 않았습니다."
    ]
   },
   {
    "page": 9,
    "title": "식과 부수 효과",
    "explanation": "부수 효과(side effect)는 식이 값을 계산하는 것 말고 메모리나 입출력을 바꾸는 것입니다. 부수 효과가 없으면 평가 순서가 상관없지만, 있으면 순서가 결과를 좌우합니다.",
    "kind": "lesson",
    "lesson": {
     "core": [
      "부수 효과 = 메모리 변경, 입출력(I/O).",
      "부수 효과는 원치 않는 결과를 낼 수 있다. 하지만 부수 효과가 전혀 없는 프로그램은 그다지 쓸모가 없다(출력도 못 하므로).",
      "부수 효과가 없는 식: 부분식의 평가 순서가 상관없다(수학적 형태).",
      "부수 효과가 있는 식: 평가 순서가 중요하다."
     ],
     "analogy": "부수 효과는 \"요리하다가 주방을 어지르는 것\"과 같습니다. 어지르지 않으면 어떤 순서로 요리해도 같은 결과지만, 어지른다면 순서에 따라 다음 요리에 쓸 그릇이 없을 수도 있습니다. 그렇다고 주방을 전혀 쓰지 않으면 요리를 할 수 없습니다.",
     "examples": [
      {
       "title": "부수 효과 유무 판단",
       "code": "a + b * 2          → 부수 효과 없음 (값만 계산)\ni++                → 있음 (i의 메모리 변경)\nprintf(\"hi\")       → 있음 (출력)\nf(x) + g(x)        → f나 g가 전역 변수를 바꾸면 있음",
       "lang": "",
       "out": "부수 효과가 있는 식: i++, printf(\"hi\"), (경우에 따라) f(x) + g(x)",
       "note": "함수 호출은 함수 본문까지 봐야 부수 효과 여부를 알 수 있습니다. (보충 예제)",
       "error": false,
       "outLabel": "정리"
      }
     ],
     "steps": [
      "식이 메모리(변수·배열·전역 변수)를 바꾸는지 확인한다.",
      "입출력을 하는지 확인한다.",
      "둘 다 없으면 순서와 무관하게 값이 같다(수학적 형태).",
      "하나라도 있으면 평가 순서를 따져야 한다."
     ],
     "trap": [
      "\"부수 효과는 나쁘므로 없애야 한다\"가 원문의 결론이 아닙니다. 원문은 부수 효과 없는 프로그램은 쓸모가 적다고도 말합니다. 핵심은 \"부수 효과가 있으면 순서가 중요하다\"입니다."
     ],
     "recap": "부수 효과 = 메모리 변경·입출력. 없으면 평가 순서 무관, 있으면 순서가 결과를 바꾼다.",
     "source": "PDF 9쪽"
    },
    "quizzes": [
     [
      "원문이 든 부수 효과의 예로 옳은 것은?",
      [
       "메모리 변경과 입출력",
       "정수 덧셈과 곱셈",
       "변수 선언과 주석"
      ],
      "원문 9쪽: Side Effects: Changes to memory, I/O."
     ],
     [
      "부수 효과가 없는 식에서 부분식의 평가 순서는?",
      [
       "결과에 영향을 주지 않는다",
       "왼쪽부터여야 결과가 맞다",
       "오른쪽부터여야 결과가 맞다"
      ],
      "원문 9쪽: No side effect: Order of evaluating subexpressions doesn’t matter."
     ]
    ],
    "image": "pages/pl10-09.jpg",
    "text": "Expression and Side Effects\n● Side Effects:\n○\nChanges to memory, I/O\n○\nSide effects can be undesirable\n○\nBut a program without side effects is not that useful..\n● Expression with:\n○\nNo side effect: Order of evaluating subexpressions doesn’t matter\n(mathematical forms)\n○\nSide effect: Order matters\n9",
    "quiz": [
     "원문이 든 부수 효과의 예로 옳은 것은?",
     [
      "메모리 변경과 입출력",
      "정수 덧셈과 곱셈",
      "변수 선언과 주석"
     ],
     "원문 9쪽: Side Effects: Changes to memory, I/O."
    ]
   },
   {
    "page": 10,
    "title": "C 예제: 평가 순서에 따라 3 또는 4",
    "explanation": "전역 변수 x를 바꾸는 함수 f()를 p(x, f())의 인자로 쓰면, 인자를 어느 순서로 평가하느냐에 따라 결과가 3 또는 4가 됩니다. C는 순서를 정하지 않으므로 둘 다 올바른 C 동작입니다.",
    "kind": "lesson",
    "lesson": {
     "core": [
      "x = 1인 전역 변수, f()는 x를 1 늘리고 새 x를 돌려준다(부수 효과).",
      "왼쪽→오른쪽: 첫 인자 x = 1을 먼저 읽고, f()가 x를 2로 바꾸고 2를 돌려준다 → p(1, 2) = 3.",
      "오른쪽→왼쪽: f()를 먼저 실행해 x = 2, 돌려준 값 2 → 그다음 x를 읽으면 2 → p(2, 2) = 4.",
      "실제로 gcc는 4, clang은 3을 출력했다(같은 소스, 이 사이트 작성 시 직접 실행)."
     ],
     "analogy": "두 사람이 은행 잔고를 동시에 보는 것과 같습니다. 한 사람이 입금(f)하기 전에 잔고를 봤는지 후에 봤는지에 따라 본 금액이 달라집니다.",
     "examples": [
      {
       "title": "원문 10쪽 코드",
       "code": "#include <stdio.h>\nint x = 1;\nint f() {          // f has a side effect\n    x += 1;\n    return x;\n}\nint p(int a, int b) { return a + b; }\nint main() {\n    printf(\"%d\\n\", p(x, f()));\n    return 0;\n}",
       "lang": "C",
       "out": "gcc 13:   4\nclang 18: 3",
       "note": "같은 코드인데 컴파일러에 따라 결과가 다릅니다. C 표준이 인자의 평가 순서를 정하지 않았기 때문입니다(unspecified). 원문의 \"left to right: 3, right to left: 4\"가 실제로 나타납니다.",
       "error": false,
       "outLabel": "실행 결과"
      }
     ],
     "steps": [
      "부수 효과가 있는 부분(f()가 전역 x를 바꿈)을 찾는다.",
      "왼쪽→오른쪽으로 가정: x 읽기(1) → f() 실행(x=2, 값 2) → 1 + 2 = 3.",
      "오른쪽→왼쪽으로 가정: f() 실행(x=2, 값 2) → x 읽기(2) → 2 + 2 = 4.",
      "안전하게 쓰려면 int t = f(); 처럼 부수 효과를 먼저 별도 문장으로 실행하고 p(x, t)를 호출한다."
     ],
     "trap": [
      "\"함수 호출 f()가 먼저 실행된다\"는 규칙은 C에 없습니다. x를 읽는 것과 f()를 호출하는 것 중 어느 것이 먼저인지 정해져 있지 않습니다."
     ],
     "recap": "p(x, f())에서 f()가 x를 바꾸면, 왼쪽부터면 3, 오른쪽부터면 4. C는 순서를 정하지 않으므로 둘 다 가능하다.",
     "source": "PDF 10쪽"
    },
    "quizzes": [
     [
      "원문 10쪽 코드(x=1, f()는 x를 1 늘리고 반환)에서 인자를 오른쪽→왼쪽으로 평가하면 p(x, f())의 값은?",
      [
       "4",
       "3",
       "2"
      ],
      "f()가 먼저: x=2, 반환 2. 그다음 x=2 → 2 + 2 = 4.",
      [
       "오른쪽부터 평가한 결과입니다.",
       "왼쪽부터 평가한 결과입니다.",
       "f()의 반환값만 본 값입니다."
      ]
     ],
     [
      "같은 코드를 왼쪽→오른쪽으로 평가하면?",
      [
       "3",
       "4",
       "1"
      ],
      "x를 먼저 읽어 1, 그다음 f()가 2 → 1 + 2 = 3."
     ],
     [
      "같은 C 코드가 gcc에서 4, clang에서 3을 출력하는 이유는?",
      [
       "C가 함수 인자의 평가 순서를 정하지 않았기 때문",
       "두 컴파일러 중 하나에 버그가 있기 때문",
       "f()가 값을 돌려주지 않기 때문"
      ],
      "unspecified 동작이므로 두 결과 모두 표준에 맞습니다."
     ]
    ],
    "image": "pages/pl10-10.jpg",
    "text": "Example of C\n#include <stdio.h>\nint x=1;\nint f() { //f has a side effect\nx += 1;\nreturn x;\np\n}\nint p(int a, int b) {\nreturn a + b;\n}\nint main(){\nprintf(\"%d\\n\", p(x, f()));\nreturn 0;\n}\nx\nf()\n• left to right evaluation order: 3\n• right to left evaluation order: 4\n10",
    "quiz": [
     "원문 10쪽 코드(x=1, f()는 x를 1 늘리고 반환)에서 인자를 오른쪽→왼쪽으로 평가하면 p(x, f())의 값은?",
     [
      "4",
      "3",
      "2"
     ],
     "f()가 먼저: x=2, 반환 2. 그다음 x=2 → 2 + 2 = 4."
    ],
    "quizReasons": [
     "오른쪽부터 평가한 결과입니다.",
     "왼쪽부터 평가한 결과입니다.",
     "f()의 반환값만 본 값입니다."
    ]
   },
   {
    "page": 11,
    "title": "기대한 부수 효과: 대입식과 연쇄 대입",
    "explanation": "C의 =는 값을 돌려주면서(주된 결과) 메모리를 바꿉니다(부수 효과). 이 덕분에 x = y = z 같은 연쇄 대입이 가능합니다. 대입이 \"문장\"인 Ada·Pascal에서는 연쇄 대입을 쓸 수 없습니다.",
    "kind": "lesson",
    "lesson": {
     "core": [
      "C의 =: 값을 돌려주고(primary result) 메모리를 바꾼다(side effect).",
      "x = (y = z): y = z가 y에 대입하면서 값을 돌려주고, 그 값이 x에 대입된다.",
      "=는 오른쪽 결합(right-associative) 연산자다. 그래서 x = y = z + w는 x = (y = (z + w))로 묶여 x, y 모두 z + w가 된다.",
      "Ada, Pascal: 대입(:=)은 값을 돌려주지 않는 문장이라 연쇄 대입이 허용되지 않는다."
     ],
     "analogy": "릴레이 바통처럼 오른쪽 끝에서 계산한 값이 왼쪽으로 차례로 전달됩니다. z + w → y에 저장하고 바통(값)을 넘김 → x에 저장.",
     "examples": [
      {
       "title": "연쇄 대입",
       "code": "int a, b, c;\na = b = c = 7;      /* a = (b = (c = 7)) */\nprintf(\"%d %d %d\\n\", a, b, c);",
       "lang": "C",
       "out": "7 7 7",
       "note": "오른쪽부터 묶입니다. c = 7이 값 7을 돌려주고, b = 7, a = 7이 차례로 실행됩니다. (보충 예제, gcc로 실행 확인)",
       "error": false
      },
      {
       "title": "Ada에서는 불가",
       "code": "X := Y := Z;   -- Ada: 문법 오류",
       "lang": "Ada",
       "out": "syntax error (대입은 문장이라 값이 없음)",
       "note": "Ada의 :=는 문장이므로 Y := Z를 다른 대입의 오른쪽에 쓸 수 없습니다.",
       "error": true,
       "outLabel": "결과"
      }
     ],
     "steps": [
      "연쇄 대입을 오른쪽부터 괄호로 묶는다: x = (y = (z + w)).",
      "가장 안쪽 z + w를 계산한다.",
      "y에 대입하고, 대입식의 값(= y의 새 값)을 돌려준다.",
      "그 값을 x에 대입한다. 결과적으로 x와 y 모두 z + w."
     ],
     "trap": [
      "=를 왼쪽 결합으로 착각해 (x = y) = z로 읽으면 안 됩니다. 대입은 오른쪽 결합입니다.",
      "Pascal·Ada에서 연쇄 대입이 안 되는 이유는 \"결합 방향\" 때문이 아니라 대입이 값이 없는 문장이기 때문입니다."
     ],
     "recap": "C의 대입은 값 + 부수 효과를 가진 식이고 오른쪽 결합이므로 x = y = z + w가 가능하다. Ada·Pascal의 :=는 문장이라 연쇄 대입 불가.",
     "source": "PDF 11쪽"
    },
    "quizzes": [
     [
      "C에서 x = y = z + w; 가 실행된 뒤의 상태는?",
      [
       "x와 y 모두 z + w가 된다",
       "x만 z + w가 되고 y는 그대로다",
       "y는 x의 이전 값이 된다"
      ],
      "오른쪽 결합: x = (y = (z + w)).",
      [
       "원문 11쪽 그대로입니다.",
       "y = z + w도 실행됩니다.",
       "값은 오른쪽에서 왼쪽으로 전달됩니다."
      ]
     ],
     [
      "Ada·Pascal에서 연쇄 대입이 허용되지 않는 이유는?",
      [
       "대입(:=)이 값을 돌려주지 않는 문장이기 때문",
       "대입이 왼쪽 결합이기 때문",
       "변수를 하나만 선언할 수 있기 때문"
      ],
      "원문 11쪽: assignment is a statement (pure side effect, returns no value), not an expression."
     ],
     [
      "C의 대입 연산자 =의 결합 방향은?",
      [
       "오른쪽 결합(right-associative)",
       "왼쪽 결합(left-associative)",
       "결합 방향이 없다"
      ],
      "원문 11쪽: right-associative operator."
     ]
    ],
    "image": "pages/pl10-11.jpg",
    "text": "Expected Side Effect\n● Assignment as an Expression with Side Effects in C:\n○\nIn C, = both returns a value (primary result) and modifies memory (side effect).\n● Chained assignment in C:\n○\nx = (y = z)\n■\n○\n(right-associative operator)\ny=z both assigns and returns a value, which is assigned to x\nx = y = z + w\n(right-associative operator)\n■\ny = z + w assigns z + w to y and returns y's value, which is\nthen assigned to x (effectively setting both x and y to z + w)\n■\nNote (Ada, Pascal): Chained assignment is not allowed because\nassignment (:=) is a statement (pure side effect, returns no value),\nnot an expression\n11",
    "quiz": [
     "C에서 x = y = z + w; 가 실행된 뒤의 상태는?",
     [
      "x와 y 모두 z + w가 된다",
      "x만 z + w가 되고 y는 그대로다",
      "y는 x의 이전 값이 된다"
     ],
     "오른쪽 결합: x = (y = (z + w))."
    ],
    "quizReasons": [
     "원문 11쪽 그대로입니다.",
     "y = z + w도 실행됩니다.",
     "값은 오른쪽에서 왼쪽으로 전달됩니다."
    ]
   },
   {
    "page": 12,
    "title": "순차 연산자(콤마 연산자)",
    "explanation": "C의 순차 연산자(콤마)는 여러 식을 하나의 식으로 묶어 왼쪽부터 차례로 평가하고, 마지막 식의 값을 돌려줍니다. 함수 인자를 구분하는 콤마와는 다릅니다.",
    "kind": "lesson",
    "lesson": {
     "core": [
      "(expr1, expr2, …, exprn): 여러 식을 하나의 식으로 묶는다.",
      "왼쪽에서 오른쪽으로 평가한다 — 이것은 C에서 명시되어 있다.",
      "전체의 값은 마지막 식 exprn의 값이다.",
      "주의: 함수 호출 f(a, b)의 콤마는 순차 연산자가 아니다. 인자의 평가 순서는 정해져 있지 않다."
     ],
     "analogy": "여러 심부름을 순서대로 한 뒤, 마지막 심부름의 결과만 보고하는 것과 같습니다. 앞의 심부름들은 \"흔적\"(부수 효과)만 남깁니다.",
     "examples": [
      {
       "title": "원문 12쪽 코드",
       "code": "int x = 1;\nint y = 2;\nx = (x = x + 1, y++, x + y);\nprintf(\"%d\\n\", x);",
       "lang": "C",
       "out": "5",
       "note": "① x = x + 1 → x = 2  ② y++ → y = 3  ③ x + y = 2 + 3 = 5가 전체 값 → x = 5. (gcc로 실행 확인: x = 5, y = 3)",
       "error": false
      },
      {
       "title": "콤마 연산자 vs 함수 인자",
       "code": "int a = (1, 2, 3);    /* 순차 연산자: a = 3 */\nprintf(\"%d %d\\n\", 1, 2);  /* 함수 인자 구분: 순서 미지정 */",
       "lang": "C",
       "out": "",
       "note": "괄호로 묶인 (1, 2, 3)은 순차 연산자라 마지막 값 3입니다. printf의 콤마는 인자를 나누는 기호일 뿐입니다. (보충 예제)",
       "error": false
      }
     ],
     "steps": [
      "괄호 안 콤마 식을 왼쪽부터 하나씩 실행한다.",
      "각 식의 부수 효과(대입, ++)를 기록한다.",
      "마지막 식의 값을 계산한다(그때까지의 부수 효과가 모두 반영된 상태).",
      "그 값이 순차 식 전체의 값이 된다."
     ],
     "trap": [
      "y++의 값(2)이 아니라 부수 효과(y = 3)가 마지막 식 x + y에 반영됩니다. 그래서 2 + 3 = 5입니다.",
      "\"C는 평가 순서가 정해져 있지 않다\"는 함수 인자·일반 연산자 이야기입니다. 순차 연산자는 왼쪽→오른쪽이 명시되어 있습니다."
     ],
     "recap": "순차 연산자 (e1, e2, …, en): 왼쪽부터 차례로 평가(C에서 명시), 값은 en. 함수 인자의 콤마는 순서 미지정.",
     "source": "PDF 12쪽"
    },
    "quizzes": [
     [
      "x = 1, y = 2일 때 x = (x = x + 1, y++, x + y); 이후 x의 값은?",
      [
       "5",
       "4",
       "3"
      ],
      "x = 2 → y = 3 → x + y = 5.",
      [
       "원문 12쪽 결과입니다.",
       "y++의 부수 효과를 빠뜨리면 2 + 2 = 4가 됩니다.",
       "x = x + 1만 반영한 값과 다릅니다."
      ]
     ],
     [
      "C 순차 연산자 식 (e1, e2, …, en)의 값은?",
      [
       "마지막 식 en의 값",
       "첫 식 e1의 값",
       "모든 식 값의 합"
      ],
      "원문 12쪽: The return value is exprn."
     ],
     [
      "C의 순차 연산자에 대한 설명으로 옳은 것은?",
      [
       "왼쪽에서 오른쪽으로 평가하도록 명시되어 있다",
       "함수 인자 f(a, b)의 콤마와 같은 규칙이다",
       "평가 순서가 정해져 있지 않다"
      ],
      "원문 12쪽: Left to right (this is indeed specified in C). 함수 인자의 순서는 미지정입니다."
     ]
    ],
    "image": "pages/pl10-12.jpg",
    "text": "Sequence Operator\n●\nSequence operator: allows several expressions to be combined\ninto a single expression and evaluated sequentially\n● (expr1, expr2, …, exprn)\n○\nLeft to right (this is indeed specified in C)\n○\nThe return value is exprn\nx=1;\nside effect\ny=2;\nx = (x=x+1, y++, x+y);\nprintf(\"%d\\n\",x); //2+3=> 5\nNote: f(a, b) : the order of\narguments evaluation is not\nspecified, not always sequential.\n12",
    "quiz": [
     "x = 1, y = 2일 때 x = (x = x + 1, y++, x + y); 이후 x의 값은?",
     [
      "5",
      "4",
      "3"
     ],
     "x = 2 → y = 3 → x + y = 5."
    ],
    "quizReasons": [
     "원문 12쪽 결과입니다.",
     "y++의 부수 효과를 빠뜨리면 2 + 2 = 4가 됩니다.",
     "x = x + 1만 반영한 값과 다릅니다."
    ]
   },
   {
    "page": 13,
    "title": "엄격하지 않은 평가(지연 평가)",
    "explanation": "엄격하지 않은 평가(non-strict, delayed evaluation)는 모든 부분식을 평가하지 않고도 식의 값을 구하는 방식입니다. 필요할 때만 계산합니다.",
    "kind": "lesson",
    "lesson": {
     "core": [
      "정의: 부분식을 반드시 모두 평가하지 않고 식을 평가하는 것.",
      "예 ① 단락(Boolean) 평가: false and x, true or x",
      "예 ② if식, case식: 선택된 가지만 평가",
      "예 ③ 정상 순서 평가(normal order): 위의 것들을 일반화한 형태"
     ],
     "analogy": "시험지에서 1번 문제의 답이 \"해당 없음\"이면 1-1, 1-2를 풀 필요가 없는 것과 같습니다. 필요할 때만 계산을 미룹니다.",
     "examples": [
      {
       "title": "엄격 vs 지연",
       "code": "엄격(strict):      f(a, b)   → a, b를 모두 계산한 뒤 f 실행\n지연(non-strict):  a && b    → a가 false면 b는 계산하지 않음\n                   c ? d : e → d와 e 중 하나만 계산",
       "lang": "",
       "out": "",
       "note": "세 경우 모두 \"부분식 일부를 계산하지 않을 수 있다\"는 공통점이 있습니다. (보충 예제)",
       "error": false
      }
     ],
     "steps": [
      "식의 값이 일부 부분식만으로 결정되는지 본다.",
      "결정되면 나머지 부분식은 평가하지 않는다.",
      "단락 평가·if식·case식은 언어가 특정 연산에 대해서만 이 규칙을 적용한 것이다.",
      "정상 순서 평가는 이 규칙을 모든 함수 호출로 일반화한 것이다."
     ],
     "trap": [
      "엄격하지 않은 평가는 \"나중에 평가\"가 아니라 \"필요할 때만(경우에 따라 아예 안) 평가\"입니다."
     ],
     "recap": "엄격하지 않은(지연) 평가 = 모든 부분식을 평가하지 않을 수도 있는 평가. 단락 평가, if·case식, 정상 순서 평가가 예.",
     "source": "PDF 13쪽"
    },
    "quizzes": [
     [
      "원문이 엄격하지 않은(지연) 평가의 예로 들지 않은 것은?",
      [
       "적용 순서(applicative order) 평가",
       "단락 평가",
       "if식·case식"
      ],
      "적용 순서 평가는 엄격한 평가입니다. 원문 13쪽은 단락 평가, if·case식, 정상 순서 평가를 듭니다.",
      [
       "엄격한 평가입니다.",
       "지연 평가의 예입니다.",
       "지연 평가의 예입니다."
      ]
     ],
     [
      "엄격하지 않은 평가의 정의로 옳은 것은?",
      [
       "부분식을 반드시 모두 평가하지 않고도 식을 평가하는 것",
       "모든 부분식을 왼쪽부터 평가하는 것",
       "식을 컴파일 시간에만 평가하는 것"
      ],
      "원문 13쪽: Evaluating an expression without necessarily evaluating all the subexpressions."
     ]
    ],
    "image": "pages/pl10-13.jpg",
    "text": "Non-strict Evaluation (Delayed Evaluation)\n● Evaluating an expression without necessarily evaluating all the\nsubexpressions.\n● Short-circuit (Boolean) expression\n● if-expression, case-expression\n● Normal order evaluation (general form)\n13",
    "quiz": [
     "원문이 엄격하지 않은(지연) 평가의 예로 들지 않은 것은?",
     [
      "적용 순서(applicative order) 평가",
      "단락 평가",
      "if식·case식"
     ],
     "적용 순서 평가는 엄격한 평가입니다. 원문 13쪽은 단락 평가, if·case식, 정상 순서 평가를 듭니다."
    ],
    "quizReasons": [
     "엄격한 평가입니다.",
     "지연 평가의 예입니다.",
     "지연 평가의 예입니다."
    ]
   },
   {
    "page": 14,
    "title": "단락 평가(short-circuit evaluation)",
    "explanation": "Boolean 식을 왼쪽부터 평가하다가 전체 결과가 확정되는 순간 평가를 멈추는 방식입니다. false and x, true or x는 x를 볼 필요가 없습니다.",
    "kind": "lesson",
    "lesson": {
     "core": [
      "Boolean 식은 왼쪽에서 오른쪽으로, 전체 참·거짓이 정해지는 지점까지만 평가된다.",
      "false and x → 항상 false, true or x → 항상 true. x가 무엇이든 평가하지 않는다.",
      "용도 ① 범위 검사를 중첩 if 없이: if (i <= lastindex and a[i] >= x)",
      "용도 ② null 포인터 검사를 같은 식에서: if (p != NULL and p->next == q)",
      "단락 평가에서는 평가 순서가 중요하다. 검사(i <= lastindex, p != NULL)가 앞에 있어야 오류를 막는다."
     ],
     "analogy": "문 앞의 경비원과 같습니다. 첫 번째 경비원(p != NULL)이 \"출입 불가\"라고 하면 두 번째 방(p->next)은 아예 들어가 보지 않습니다.",
     "examples": [
      {
       "title": "null 검사와 단락 평가",
       "code": "#include <stdio.h>\nstruct node { int v; struct node *next; };\nint main(void) {\n    struct node *p = NULL;\n    if (p != NULL && p->next == NULL)\n        printf(\"last node\\n\");\n    else\n        printf(\"no node\\n\");\n    return 0;\n}",
       "lang": "C",
       "out": "no node",
       "note": "p != NULL이 false이므로 p->next는 평가되지 않아 프로그램이 멈추지 않습니다. 두 조건의 순서를 바꾸면 NULL 포인터를 역참조해 실행 중 오류(세그멘테이션 오류)가 납니다. (보충 예제)",
       "error": false
      }
     ],
     "steps": [
      "왼쪽 피연산자를 평가한다.",
      "and에서 왼쪽이 false → 전체 false로 확정, 오른쪽은 건너뛴다.",
      "or에서 왼쪽이 true → 전체 true로 확정, 오른쪽은 건너뛴다.",
      "확정되지 않았을 때만 오른쪽을 평가한다."
     ],
     "trap": [
      "조건 순서가 바뀌면 보호 효과가 사라집니다. (a[i] >= x and i <= lastindex)는 i가 범위를 넘으면 a[i]부터 접근해 오류가 날 수 있습니다."
     ],
     "recap": "단락 평가 = 왼쪽부터 결과가 확정될 때까지만 평가. false and x, true or x에서 x는 평가 안 함. 범위·null 검사를 앞에 둬서 오류를 막는다.",
     "source": "PDF 14쪽"
    },
    "quizzes": [
     [
      "단락 평가에서 false and x의 x는?",
      [
       "평가하지 않는다",
       "항상 평가한다",
       "x가 true일 때만 평가한다"
      ],
      "왼쪽이 false면 and 전체가 false로 확정됩니다. x 값을 알 필요가 없습니다.",
      [
       "원문 14쪽 그대로입니다.",
       "단락 평가가 아닌 경우입니다.",
       "x 값을 알기 전에는 x가 true인지 알 수 없습니다."
      ]
     ],
     [
      "if (p != NULL && p->next == q)에서 단락 평가가 막아 주는 오류는?",
      [
       "NULL 포인터 역참조",
       "배열 범위 초과",
       "0으로 나누기"
      ],
      "p가 NULL이면 p->next를 평가하지 않습니다(원문 14쪽 null pointer test)."
     ],
     [
      "true or x에서 x를 평가하는가?",
      [
       "평가하지 않는다",
       "항상 평가한다",
       "컴파일러마다 다르다"
      ],
      "왼쪽이 true면 or 전체가 true로 확정됩니다."
     ]
    ],
    "image": "pages/pl10-14.jpg",
    "text": "Short-Circuit (Boolean) Evaluation (단락 평가)\n• Boolean expressions are evaluated left to right\nup to the point where the truth value of the\nentire expression becomes known, and then\nevaluation stops\n● What is it good for?\nfalse and x\ntrue or x\nNo need to evaluate x, no\nmatter x is true or false\n○\nif (i <= lastindex and a[i] >= x)…\n○\n// range test in the same expression w/o nested if\nif (p != NULL and p->next==q)…\n// null pointer test in the same expression\n● Order of evaluation is important in short-circuit evaluation\n○ e.g., Prevent an error occurring if i > lastindex or p == NULL\n○\n14",
    "quiz": [
     "단락 평가에서 false and x의 x는?",
     [
      "평가하지 않는다",
      "항상 평가한다",
      "x가 true일 때만 평가한다"
     ],
     "왼쪽이 false면 and 전체가 false로 확정됩니다. x 값을 알 필요가 없습니다."
    ],
    "quizReasons": [
     "원문 14쪽 그대로입니다.",
     "단락 평가가 아닌 경우입니다.",
     "x 값을 알기 전에는 x가 true인지 알 수 없습니다."
    ]
   },
   {
    "page": 15,
    "title": "단락 평가 주의점과 Ada의 두 가지 연산자",
    "explanation": "단락 평가를 모르면 조건 순서를 잘못 써서 예상치 못한 결과가 납니다. Ada는 단락 평가 연산자(and then, or else)와 단락 평가하지 않는 연산자(and, or)를 둘 다 제공합니다.",
    "kind": "lesson",
    "lesson": {
     "core": [
      "if (y % x == 0 and x != 0): x가 0이면 y % x를 먼저 계산해 오류가 난다. 검사 x != 0이 뒤에 있어 소용없다.",
      "Ada 단락 평가: and then, or else — if (x /= 0) and then (y/x > 2) then … (/=는 ≠)",
      "Ada 비단락 평가: and, or — 양쪽을 모두 평가한다.",
      "원문의 \"?\" 표시: if (x /= 0) and (y/x > 2)는 x = 0이면 y/x도 평가되어 0으로 나누기 오류가 날 수 있다. (ptr = null) or (ptr.x = 0)도 ptr이 null이면 ptr.x 접근에서 오류가 날 수 있다."
     ],
     "analogy": "안전 벨트(검사)는 출발(위험한 계산) 전에 매야 합니다. 출발한 다음에 매는 것(검사를 뒤에 두기)은 의미가 없습니다.",
     "examples": [
      {
       "title": "원문 15쪽 조건 비교",
       "code": "-- x = 0일 때\n(x /= 0) and then (y/x > 2)   → x /= 0이 False → y/x 평가 안 함 → False\n(x /= 0) and      (y/x > 2)   → 양쪽 모두 평가 → y/0 → 오류 (Constraint_Error)\n(ptr = null) or else (ptr.x = 0) → ptr이 null이면 True, ptr.x 접근 안 함\n(ptr = null) or      (ptr.x = 0) → ptr이 null이어도 ptr.x 평가 → 오류",
       "lang": "Ada",
       "out": "",
       "note": "Ada의 and/or는 피연산자를 모두 평가합니다. 단락 평가가 필요하면 and then/or else를 써야 합니다. (원문 \"?\" 줄의 풀이)",
       "error": false
      }
     ],
     "steps": [
      "검사(x != 0, ptr = null)와 위험한 연산(y/x, ptr.x)을 구분한다.",
      "단락 평가 언어라면 검사를 왼쪽에 둔다.",
      "Ada라면 and then / or else를 썼는지 확인한다. and / or는 양쪽을 다 평가한다.",
      "검사가 오른쪽에 있거나 비단락 연산자를 썼다면 오류 가능성이 있다."
     ],
     "trap": [
      "Ada의 and는 단락 평가가 아닙니다. Ada에서 단락 평가는 and then, or else입니다.",
      "y % x == 0 and x != 0은 단락 평가 언어에서도 안전하지 않습니다. 순서가 반대이기 때문입니다."
     ],
     "recap": "단락 평가에서는 검사를 앞에 둬야 한다. Ada: and then / or else = 단락, and / or = 양쪽 모두 평가.",
     "source": "PDF 15쪽"
    },
    "quizzes": [
     [
      "Ada에서 단락 평가를 하는 연산자 쌍은?",
      [
       "and then, or else",
       "and, or",
       "&&, ||"
      ],
      "원문 15쪽. and, or는 단락 평가를 하지 않습니다.",
      [
       "Ada의 단락 평가 연산자입니다.",
       "Ada의 비단락 연산자입니다.",
       "C·Java의 연산자입니다."
      ]
     ],
     [
      "x = 0일 때 Ada의 if (x /= 0) and (y/x > 2) then … 의 결과는?",
      [
       "y/x도 평가되어 0으로 나누기 오류가 날 수 있다",
       "y/x는 평가되지 않고 False가 된다",
       "항상 True가 된다"
      ],
      "and는 양쪽을 모두 평가하므로 y/0이 계산됩니다."
     ],
     [
      "if (y % x == 0 and x != 0)이 x = 0일 때 문제가 되는 이유는?",
      [
       "검사 x != 0이 나머지 연산보다 뒤에 있어서",
       "단락 평가가 왼쪽 피연산자를 건너뛰어서",
       "and가 오른쪽부터 평가되어서"
      ],
      "원문 15쪽: not OK if x is 0. 검사를 앞에 둬야 합니다."
     ]
    ],
    "image": "pages/pl10-15.jpg",
    "text": "Short-Circuit Evaluation (단락 평가) (cont’d)\n● If a programmer is not aware of this, it may cause unexpected results.\nif ( y % x == 0 and x !=0) // not OK if x is 0\n● Ada: allow both short-circuit and non short-circuit evaluation.\nshort-circuit evaluation:\n(x /= 0) and then (y/x > 2) then ...\n/= : ≠ ■ if\n■ if\n(ptr = null) or else (ptr.x = 0) then ...\n○ no short-circuit evaluation:\n■ if\n(x /= 0) and (y/x > 2) then ...\n?\n■ if\n(ptr = null) or (ptr.x = 0) then ...\n?\n○\n15",
    "quiz": [
     "Ada에서 단락 평가를 하는 연산자 쌍은?",
     [
      "and then, or else",
      "and, or",
      "&&, ||"
     ],
     "원문 15쪽. and, or는 단락 평가를 하지 않습니다."
    ],
    "quizReasons": [
     "Ada의 단락 평가 연산자입니다.",
     "Ada의 비단락 연산자입니다.",
     "C·Java의 연산자입니다."
    ]
   },
   {
    "page": 16,
    "title": "if식(if-then-else expression)",
    "explanation": "if식은 세 피연산자(test, then, else)를 갖는 3항 연산자입니다. 조건식은 항상 먼저 평가되고, then과 else 중 하나만 평가됩니다.",
    "kind": "lesson",
    "lesson": {
     "core": [
      "전위 형태: if (test-exp, then-exp, else-exp) — 3항 연산자(ternary operator).",
      "test-exp(보통 Boolean)는 항상 먼저 평가된다.",
      "then-exp와 else-exp 중 하나만 평가된다(둘 다는 아님). else-exp는 생략 가능할 수 있다.",
      "Scheme 예: (if (> x 0) 1 -1) — x > 0이면 1, 아니면 −1.",
      "대부분의 언어는 섞인(mix-fix) 형태를 쓴다: ML if e1 then e2 else e3, C e1 ? e2 : e3."
     ],
     "analogy": "갈림길 표지판과 같습니다. 표지판(test)을 먼저 보고, 왼쪽 길이나 오른쪽 길 중 하나로만 갑니다. 두 길을 다 가 보지 않습니다.",
     "examples": [
      {
       "title": "C의 조건 연산자는 한쪽만 평가한다",
       "code": "#include <stdio.h>\nint hit(int v) { printf(\"eval %d\\n\", v); return v; }\nint main(void) {\n    int x = 5;\n    int r = (x > 0) ? hit(1) : hit(-1);\n    printf(\"r = %d\\n\", r);\n    return 0;\n}",
       "lang": "C",
       "out": "eval 1\nr = 1",
       "note": "hit(-1)은 호출되지 않아 \"eval -1\"이 출력되지 않습니다. 함수 호출이었다면 두 인자를 모두 먼저 평가했을 것입니다(엄격한 평가). (보충 예제)",
       "error": false
      }
     ],
     "steps": [
      "test-exp를 평가한다.",
      "참이면 then-exp만 평가해 그 값을 결과로 한다.",
      "거짓이면 else-exp만 평가해 그 값을 결과로 한다.",
      "선택되지 않은 가지는 평가하지 않는다(부수 효과도 일어나지 않는다)."
     ],
     "trap": [
      "if식은 함수처럼 생겼어도 엄격하게(인자를 모두 먼저) 평가하면 안 됩니다. 그래서 if는 일반 함수로 정의할 수 없고 특별한 형태로 다룹니다(21쪽에서 다시 나옴)."
     ],
     "recap": "if식 = 3항 연산자. test는 항상 먼저, then/else 중 하나만 평가. C는 e1 ? e2 : e3, ML은 if e1 then e2 else e3.",
     "source": "PDF 16쪽"
    },
    "quizzes": [
     [
      "if식에서 then-exp와 else-exp의 평가에 대한 설명으로 옳은 것은?",
      [
       "둘 중 하나만 평가된다",
       "둘 다 평가된 뒤 하나가 선택된다",
       "항상 then-exp가 먼저 평가된다"
      ],
      "원문 16쪽: either then-exp or else-exp are evaluated, not both.",
      [
       "원문 그대로입니다.",
       "그러면 엄격한 평가가 됩니다.",
       "test 결과에 따라 하나만 평가됩니다."
      ]
     ],
     [
      "Scheme 식 (if (> x 0) 1 -1)에서 x = -3이면 값은?",
      [
       "-1",
       "1",
       "0"
      ],
      "(> -3 0)이 거짓이므로 else-exp -1."
     ],
     [
      "C에서 if식을 나타내는 연산자 형태는?",
      [
       "e1 ? e2 : e3",
       "if e1 then e2 else e3",
       "(if e1 e2 e3)"
      ],
      "원문 16쪽: e1 ? e2 : e3 (C). 두 번째는 ML, 세 번째는 Scheme 형태입니다."
     ]
    ],
    "image": "pages/pl10-16.jpg",
    "text": "if-expression (if-then-else)\n● if (test-exp, then-exp, else-exp) //prefix form\nternary operator (3항 연산자) with three operands\n○ test-exp (typically Boolean) is always evaluated first\n○ either then-exp or else-exp are evaluated, not both\n■ else-exp can be optional\n(if (> x 0)\n1\n-1)\n; test-exp\n; then-exp\n; else-exp\n● Most languages use mix-fix form\n○\n○\nif e1 then e2 else e3\ne1 ? e2 : e3\n(ML)\n(C)\n16",
    "quiz": [
     "if식에서 then-exp와 else-exp의 평가에 대한 설명으로 옳은 것은?",
     [
      "둘 중 하나만 평가된다",
      "둘 다 평가된 뒤 하나가 선택된다",
      "항상 then-exp가 먼저 평가된다"
     ],
     "원문 16쪽: either then-exp or else-exp are evaluated, not both."
    ],
    "quizReasons": [
     "원문 그대로입니다.",
     "그러면 엄격한 평가가 됩니다.",
     "test 결과에 따라 하나만 평가됩니다."
    ]
   },
   {
    "page": 17,
    "title": "case식(case expression)",
    "explanation": "case식은 중첩된 if식을 여러 개 이어 쓴 것과 비슷합니다. 맞는 가지 하나만 평가하고 식을 끝냅니다.",
    "kind": "lesson",
    "lesson": {
     "core": [
      "ML 예: case color of red => \"R\" | blue => \"B\" | green => \"G\" | _ => \"AnyColor\"",
      "대략 if e1 = a then e2 else if e1 = b then e3 … 와 같다.",
      "모든 식이 평가되지는 않는다. color가 red면 \"R\"을 돌려주고 식을 끝낸다.",
      "_는 와일드카드로, 앞의 어느 것과도 맞지 않을 때 선택된다."
     ],
     "analogy": "분류함에 편지를 넣는 것과 같습니다. 주소(값)에 맞는 칸 하나에 넣으면 끝이고, 나머지 칸은 확인하지 않습니다.",
     "examples": [
      {
       "title": "ML case식을 중첩 if로 바꾸기",
       "code": "case color of\n   red   => \"R\"\n | blue  => \"B\"\n | green => \"G\"\n | _     => \"AnyColor\";\n\n(* 거의 같은 의미 *)\nif color = red then \"R\"\nelse if color = blue then \"B\"\nelse if color = green then \"G\"\nelse \"AnyColor\";",
       "lang": "ML",
       "out": "",
       "note": "color = blue이면 \"B\"를 돌려주고 green, _ 가지는 보지 않습니다. (원문 17쪽 예제 풀이)",
       "error": false
      }
     ],
     "steps": [
      "조건값(color)을 한 번 평가한다.",
      "위에서부터 가지의 패턴과 비교한다.",
      "처음 맞는 가지의 식만 평가해 결과로 한다.",
      "아무것도 맞지 않으면 _(기본) 가지를 평가한다."
     ],
     "trap": [
      "case식도 지연 평가의 한 형태입니다. 모든 가지의 식을 미리 계산하지 않습니다."
     ],
     "recap": "case식 ≈ 중첩 if식. 맞는 가지 하나만 평가하고 끝낸다. ML의 _는 기본 가지.",
     "source": "PDF 17쪽"
    },
    "quizzes": [
     [
      "ML case식에서 color가 red일 때 평가되는 것은?",
      [
       "\"R\" 가지만",
       "모든 가지의 식",
       "\"R\"과 \"AnyColor\""
      ],
      "원문 17쪽: if color is red, return \"R\" and exit the expression."
     ],
     [
      "원문이 case식과 거의 같다고 한 형태는?",
      [
       "if e1 = a then e2 else if e1 = b then e3 …",
       "while 반복문",
       "순차 연산자 (e1, e2, …)"
      ],
      "원문 17쪽: More or less equivalent to nested if."
     ]
    ],
    "image": "pages/pl10-17.jpg",
    "text": "Case Expression\n● Case expression: similar to a series of nested-if expressions\n● ML:\ncase color of\nred => “R”\n|\nblue => “B” |\ngreen => “G” |\n_ => “AnyColor”;\n● More or less equivalent to:\nif e1 = a then e2 else if e1 = b then e3 ….\n● Not all expressions are evaluated\n○\ne.g., if color is red, return “R” and exit the expression\n17",
    "quiz": [
     "ML case식에서 color가 red일 때 평가되는 것은?",
     [
      "\"R\" 가지만",
      "모든 가지의 식",
      "\"R\"과 \"AnyColor\""
     ],
     "원문 17쪽: if color is red, return \"R\" and exit the expression."
    ]
   },
   {
    "page": 18,
    "title": "정상 순서 평가(normal order evaluation)",
    "explanation": "정상 순서 평가는 연산(함수)이 피연산자보다 먼저 평가를 시작하고, 각 피연산자는 필요할 때만 평가하는 방식입니다. 함수 본문을 호출 자리에 먼저 펼쳐 넣는 것(인라인)과 비슷합니다.",
    "kind": "lesson",
    "lesson": {
     "core": [
      "각 연산(또는 함수)은 피연산자를 평가하기 전에 자기 평가를 시작한다.",
      "각 피연산자는 필요할 때만 평가된다.",
      "일종의 코드 인라인(code inlining): 평가 전에 함수 본문을 호출 위치에 치환한다.",
      "적용 순서(applicative) 평가의 반대: \"인자 먼저\"가 아니라 \"함수 먼저\"."
     ],
     "analogy": "적용 순서는 \"모든 재료를 미리 손질\", 정상 순서는 \"레시피를 먼저 펼쳐 보고, 실제로 필요한 재료만 그때그때 손질\"하는 방식입니다.",
     "examples": [
      {
       "title": "두 평가 방식의 첫걸음 비교",
       "code": "square(x) = x * x 일 때 square(1 + 2)\n\n적용 순서: 인자 먼저 → square(3) → 3 * 3 → 9\n정상 순서: 함수 먼저 → (1 + 2) * (1 + 2) → 3 * 3 → 9",
       "lang": "",
       "out": "",
       "note": "부수 효과가 없으면 결과는 같습니다. 정상 순서는 인자식 (1 + 2)를 계산하지 않은 채로 본문에 넣습니다. (보충 예제)",
       "error": false
      }
     ],
     "steps": [
      "함수 호출을 만나면 인자를 계산하지 않는다.",
      "함수 본문의 매개변수 자리에 인자식을 그대로 치환한다.",
      "치환된 식을 평가하면서, 실제로 값이 필요해진 인자식만 계산한다.",
      "필요 없는 인자식은 끝까지 계산하지 않는다."
     ],
     "trap": [
      "정상 순서 평가는 \"오른쪽부터 평가\"와 다릅니다. 방향의 문제가 아니라 \"함수가 먼저냐, 인자가 먼저냐\"의 문제입니다."
     ],
     "recap": "정상 순서 평가 = 함수 먼저, 인자는 필요할 때만. 함수 본문을 호출 자리에 치환하는 인라인과 비슷하다.",
     "source": "PDF 18쪽"
    },
    "quizzes": [
     [
      "정상 순서(normal order) 평가의 설명으로 옳은 것은?",
      [
       "연산이 피연산자보다 먼저 평가를 시작하고 피연산자는 필요할 때만 평가한다",
       "피연산자를 모두 먼저 평가한다",
       "오른쪽 피연산자부터 평가한다"
      ],
      "원문 18쪽 정의입니다.",
      [
       "정의 그대로입니다.",
       "적용 순서 평가입니다.",
       "평가 방향과는 다른 개념입니다."
      ]
     ],
     [
      "원문은 정상 순서 평가가 어떤 것의 일종을 구현한다고 했나?",
      [
       "코드 인라인(code inlining)",
       "가비지 컬렉션",
       "예외 처리"
      ],
      "원문 18쪽: implements a kind of code inlining — 함수 본문을 호출 위치에 치환."
     ]
    ],
    "image": "pages/pl10-18.jpg",
    "text": "Normal Order Evaluation\n● Normal order evaluation\n○\nEach operation (or function) begins its evaluation before its\noperands are evaluated;\n○\nEach operand is evaluated only if needed.\n● Normal order evaluation implements a kind of code inlining\n○\nBodies of functions are substituted at their call site before\nevaluation occurs\n18",
    "quiz": [
     "정상 순서(normal order) 평가의 설명으로 옳은 것은?",
     [
      "연산이 피연산자보다 먼저 평가를 시작하고 피연산자는 필요할 때만 평가한다",
      "피연산자를 모두 먼저 평가한다",
      "오른쪽 피연산자부터 평가한다"
     ],
     "원문 18쪽 정의입니다."
    ],
    "quizReasons": [
     "정의 그대로입니다.",
     "적용 순서 평가입니다.",
     "평가 방향과는 다른 개념입니다."
    ]
   },
   {
    "page": 19,
    "title": "예제: 적용 순서 평가로 square(double(2))",
    "explanation": "double(x) = x + x, square(x) = x * x일 때 square(double(2))를 적용 순서로 계산합니다. 인자 double(2)를 먼저 4로 계산한 뒤 square에 넘깁니다. 이것이 C의 값 전달(call by value)입니다.",
    "kind": "lesson",
    "lesson": {
     "core": [
      "적용 순서 = 피연산자 먼저, bottom-up.",
      "square(double(2)) ⇒ square(2+2) ⇒ square(4) ⇒ 4*4 ⇒ 16",
      "double(2)는 딱 한 번 계산된다.",
      "값 전달(call by value): 피연산자(인자)가 먼저 평가된 뒤 함수가 실행된다."
     ],
     "analogy": "택배 상자를 미리 다 포장(인자 계산)해서 보내는 방식입니다. 받는 쪽(함수)은 완성된 값만 받습니다.",
     "examples": [
      {
       "title": "C로 실행해 보기",
       "code": "#include <stdio.h>\nint calls = 0;\nint dbl(int x) { calls++; return x + x; }\nint square(int x) { return x * x; }\nint main(void) {\n    printf(\"%d\\n\", square(dbl(2)));\n    printf(\"dbl calls = %d\\n\", calls);\n    return 0;\n}",
       "lang": "C",
       "out": "16\ndbl calls = 1",
       "note": "C는 적용 순서(값 전달)이므로 dbl(2)는 한 번만 호출됩니다. (C에서는 double이 타입 이름이라 함수 이름을 dbl로 바꿨습니다. 보충 예제)",
       "error": false
      }
     ],
     "steps": [
      "가장 안쪽 인자 double(2)를 먼저 계산한다: 2 + 2 = 4.",
      "그 값 4를 square에 넘긴다: square(4).",
      "square 본문을 실행한다: 4 * 4 = 16.",
      "double은 한 번만 호출되었다."
     ],
     "trap": [
      "원문의 \"Call by valie\"는 \"Call by value\"의 오타입니다.",
      "C에서 double은 예약어(타입 이름)라서 원문 코드는 그대로 컴파일되지 않습니다. 개념 설명용 의사 코드로 보세요."
     ],
     "recap": "적용 순서: square(double(2)) ⇒ square(4) ⇒ 16. 인자를 먼저 한 번 계산하는 값 전달(call by value).",
     "source": "PDF 19쪽"
    },
    "quizzes": [
     [
      "적용 순서 평가로 square(double(2))를 계산할 때 double은 몇 번 호출되는가?",
      [
       "1번",
       "2번",
       "0번"
      ],
      "인자를 먼저 한 번 계산해 4를 넘깁니다.",
      [
       "적용 순서 평가의 결과입니다.",
       "정상 순서 평가의 결과입니다(20쪽).",
       "인자 계산에 반드시 필요합니다."
      ]
     ],
     [
      "적용 순서 평가와 같은 방식의 매개변수 전달은?",
      [
       "값 전달(call by value)",
       "이름 전달(call by name)",
       "필요 전달(call by need)"
      ],
      "원문 19쪽: Call by value(피연산자, 인자가 먼저 evaluate됨)."
     ]
    ],
    "review": {
     "original": "원문 19쪽: \"Call by valie (피연산자, 인자가 먼저 evaluate됨)\"",
     "checked": "\"valie\"는 \"value\"의 오타로 보입니다. 같은 쪽의 설명(인자를 먼저 평가)이 call by value와 일치합니다.",
     "label": "오타",
     "ask": "필요하면 강의에서 확인하세요."
    },
    "image": "pages/pl10-19.jpg",
    "text": "Example: Applicative vs. Normal Order (1/2)\nint double (int x) { return x + x; }\nint square (int x) { return x * x; }\nsquare(double(2));\n● Applicative order evaluation (operand first 피연산자 먼저, bottom-up):\nsquare(double(2)) => square(2+2) => square(4) => 4*4 => 16\nCall by valie (피연산자, 인자가 먼저 evaluate됨)\n19",
    "quiz": [
     "적용 순서 평가로 square(double(2))를 계산할 때 double은 몇 번 호출되는가?",
     [
      "1번",
      "2번",
      "0번"
     ],
     "인자를 먼저 한 번 계산해 4를 넘깁니다."
    ],
    "quizReasons": [
     "적용 순서 평가의 결과입니다.",
     "정상 순서 평가의 결과입니다(20쪽).",
     "인자 계산에 반드시 필요합니다."
    ]
   },
   {
    "page": 20,
    "title": "예제: 정상 순서 평가로 square(double(2))",
    "explanation": "같은 식을 정상 순서로 계산하면 square를 먼저 펼쳐 double(2) * double(2)가 되고, double(2)는 두 번 계산됩니다. 부수 효과가 없으면 결과는 같은 16이지만, 있으면 달라질 수 있습니다.",
    "kind": "lesson",
    "lesson": {
     "core": [
      "square 호출을 먼저 치환: square(double(2)) ⇒ double(2) * double(2) (double(2)를 먼저 계산하지 않음)",
      "그다음 각 double(2)를 2 + 2로 치환: ⇒ (2+2) * (2+2)",
      "치환이 끝난 뒤에야 계산: ⇒ 4 * (2+2) ⇒ 16",
      "double(2)가 두 번 실행된다. 부수 효과가 있다면 적용 순서와 결과가 달라질 수 있다."
     ],
     "analogy": "포장하지 않은 재료(인자식)를 레시피에 그대로 써 넣는 방식입니다. 레시피에 재료가 두 번 나오면 손질도 두 번 합니다.",
     "examples": [
      {
       "title": "두 방식 비교표",
       "code": "            적용 순서 (call by value)        정상 순서\n1단계       square(2+2)                     double(2) * double(2)\n2단계       square(4)                       (2+2) * (2+2)\n3단계       4 * 4                           4 * (2+2)\n결과        16                              16\ndouble 호출  1번                             2번",
       "lang": "",
       "out": "",
       "note": "부수 효과가 없으므로 결과는 같습니다. 호출 횟수가 다르다는 점이 핵심입니다. (원문 19~20쪽 정리)",
       "error": false
      }
     ],
     "steps": [
      "가장 바깥 함수 square의 본문 x * x에 인자식 double(2)를 그대로 넣는다.",
      "본문에 나타난 double(2) 각각을 double의 본문 x + x로 치환한다.",
      "치환이 끝나면 산술 계산을 한다.",
      "같은 인자식이 본문에 여러 번 나오면 그만큼 여러 번 계산된다."
     ],
     "trap": [
      "정상 순서 평가는 인자를 \"덜\" 계산할 수도 있지만(필요 없으면 0번), 이 예처럼 \"더 많이\" 계산할 수도 있습니다(2번)."
     ],
     "recap": "정상 순서: square(double(2)) ⇒ double(2)*double(2) ⇒ (2+2)*(2+2) ⇒ 16. double이 2번 실행 → 부수 효과가 있으면 결과가 달라질 수 있다.",
     "source": "PDF 20쪽"
    },
    "quizzes": [
     [
      "정상 순서 평가로 square(double(2))를 계산할 때 double(2)는 몇 번 계산되는가?",
      [
       "2번",
       "1번",
       "4번"
      ],
      "square의 본문 x * x에 double(2)가 두 번 들어갑니다."
     ],
     [
      "정상 순서 평가의 첫 치환 결과는?",
      [
       "double(2) * double(2)",
       "square(4)",
       "(2+2) * 2"
      ],
      "원문 20쪽: the call to square is replaced by double(2) * double(2).",
      [
       "원문 그대로입니다.",
       "적용 순서 평가의 단계입니다.",
       "치환이 잘못되었습니다."
      ]
     ],
     [
      "부수 효과가 없을 때 적용 순서와 정상 순서의 결과는?",
      [
       "같다",
       "항상 다르다",
       "정상 순서가 항상 더 크다"
      ],
      "원문 20·22쪽: 부수 효과가 없으면 의미가 바뀌지 않습니다."
     ]
    ],
    "image": "pages/pl10-20.jpg",
    "text": "Example: Applicative vs. Normal Order (2/2)\nint double (int x) { return x + x; }\nint square (int x) { return x * x; }\nsquare(double(2));\n● Normal order evaluation :\nthe call to square is replaced by double (2) * double (2) w/o evaluating double(2)\nfirst, then double (2) is replaced by 2 + 2\nsquare(double(2)) => double(2) * double(2) => (2+2)*(2+2)\nonly after these replacement, the expression is evaluated:\n=> (2+2) * (2+2) => 4 * (2+2) => 16\n● Side-effect 가 있다면, double() 이 두 번 실행될 경우 결과 같이\napplicative order 와 다름.\n20",
    "quiz": [
     "정상 순서 평가로 square(double(2))를 계산할 때 double(2)는 몇 번 계산되는가?",
     [
      "2번",
      "1번",
      "4번"
     ],
     "square의 본문 x * x에 double(2)가 두 번 들어갑니다."
    ]
   },
   {
    "page": 21,
    "title": "정상 순서 평가는 어디에 쓸모 있나",
    "explanation": "정상 순서 평가를 쓰면 if식 같은 것을 일반 함수로 만들 수 있습니다. 필요한 인자만 평가되므로 if_exp(p != NULL, p->next, NULL)이 안전해집니다.",
    "kind": "lesson",
    "lesson": {
     "core": [
      "(p != NULL) ? p->next : NULL을 함수 if_exp(x, y, z)로 쓰고 싶다.",
      "정상 순서 평가라면 y, z는 필요할 때만 평가된다 → p가 NULL이면 p->next는 평가되지 않는다.",
      "적용 순서(C의 실제 방식)라면 if_exp 호출 전에 p->next를 먼저 평가하므로 p가 NULL이면 오류가 난다.",
      "즉 정상 순서 평가에서는 제어 구조를 일반 함수로 정의할 수 있다."
     ],
     "analogy": "\"필요하면 열어 보라\"고 봉투째 넘기는 방식입니다. 받는 사람이 봉투 y를 열지 않으면 그 안의 위험한 내용(p->next)은 꺼내지지 않습니다.",
     "examples": [
      {
       "title": "C에서 if_exp를 함수로 쓰면 위험한 이유",
       "code": "int if_exp(bool x, int y, int z) {\n    if (x) return y;\n    else   return z;\n}\n/* C는 적용 순서: 인자 세 개를 모두 먼저 계산 */\nif_exp(p != NULL, p->next, NULL);   /* p == NULL이면 p->next에서 오류 */",
       "lang": "C",
       "out": "",
       "note": "원문은 \"정상 순서라면 y, z는 필요할 때만 평가된다\"고 설명합니다. 실제 C에서는 인자를 먼저 평가하므로 이 코드는 안전하지 않습니다. 그래서 C는 ?:를 특별한 연산자로 둡니다. (원문 21쪽 풀이)",
       "error": false
      }
     ],
     "steps": [
      "함수 호출 if_exp(조건, 값1, 값2)를 본다.",
      "정상 순서라면 본문 if (x) return y; else return z;에 인자식을 그대로 넣는다.",
      "조건이 참이면 y의 인자식만, 거짓이면 z의 인자식만 계산된다.",
      "적용 순서라면 세 인자식이 호출 전에 모두 계산된다."
     ],
     "trap": [
      "원문의 if_exp 예는 \"정상 순서라면 이렇게 쓸 수 있다\"는 설명입니다. C는 적용 순서이므로 실제 C에서는 p가 NULL일 때 안전하지 않습니다. (원문 int if_exp의 p->next 타입도 실제로는 포인터라 int와 맞지 않는 개념 코드입니다.)"
     ],
     "recap": "정상 순서 평가에서는 필요한 인자만 평가되므로 if 같은 제어 구조를 일반 함수로 만들 수 있다. 적용 순서인 C에서는 불가능하다.",
     "source": "PDF 21쪽"
    },
    "quizzes": [
     [
      "정상 순서 평가에서 if_exp(p != NULL, p->next, NULL)을 p == NULL일 때 호출하면?",
      [
       "p->next는 평가되지 않아 안전하다",
       "p->next를 먼저 평가해 오류가 난다",
       "컴파일 오류가 난다"
      ],
      "원문 21쪽: y and z are only evaluated if needed in the normal order evaluation."
     ],
     [
      "같은 호출을 적용 순서(C의 실제 방식)로 평가하면?",
      [
       "호출 전에 p->next를 평가하므로 p가 NULL이면 오류가 날 수 있다",
       "p->next는 평가되지 않는다",
       "조건만 평가된다"
      ],
      "적용 순서는 인자를 모두 먼저 평가합니다."
     ]
    ],
    "image": "pages/pl10-21.jpg",
    "text": "Normal Order Evaluation: What is it good for?\n(p!=NULL) ? p->next : NULL can be written as below:\nint if_exp(bool x, int y, int z){\nif (x)\nreturn y;\nelse\nreturn z;\n}\nif_exp(p!=NULL, p->next, NULL);\n• y and z are only evaluated if needed in the normal order evaluation.\n21",
    "quiz": [
     "정상 순서 평가에서 if_exp(p != NULL, p->next, NULL)을 p == NULL일 때 호출하면?",
     [
      "p->next는 평가되지 않아 안전하다",
      "p->next를 먼저 평가해 오류가 난다",
      "컴파일 오류가 난다"
     ],
     "원문 21쪽: y and z are only evaluated if needed in the normal order evaluation."
    ]
   },
   {
    "page": 22,
    "title": "부수 효과가 있으면 정상 순서가 의미를 바꾼다",
    "explanation": "부수 효과가 없으면 정상 순서 평가는 프로그램의 의미를 바꾸지 않습니다. 하지만 부수 효과가 있으면 바꿀 수 있습니다. 입력을 읽는 get_int()로 square(get_int())를 호출하면 정상 순서에서는 정수를 두 번 읽습니다.",
    "kind": "lesson",
    "lesson": {
     "core": [
      "부수 효과 없음 → 정상 순서 평가는 의미를 바꾸지 않는다.",
      "부수 효과 있음 → 의미가 바뀔 수 있다.",
      "get_int()는 scanf로 정수를 읽는다(입출력 = 부수 효과).",
      "정상 순서: square(get_int()) ⇒ get_int() * get_int() → 정수 두 개를 읽는다.",
      "적용 순서: get_int()를 한 번만 평가 → 정수 하나를 읽어 제곱한다."
     ],
     "analogy": "\"사과를 한 번 사 와서 두 배로 써라\"와 \"사과를 사 오는 일을 두 번 해라\"의 차이입니다. 두 번째에선 가게에 두 번 가고, 두 번째 사과는 다른 사과일 수 있습니다.",
     "examples": [
      {
       "title": "입력 3, 5가 차례로 들어올 때",
       "code": "입력: 3 5\n\n적용 순서: get_int() → 3 → square(3) → 9          (5는 읽지 않음)\n정상 순서: get_int() * get_int() → 3 * 5 → 15     (두 번 읽음)",
       "lang": "",
       "out": "적용 순서: 9\n정상 순서: 15",
       "note": "같은 식이 평가 방식에 따라 9와 15로 달라집니다. 제곱이 아닌 결과(15)는 프로그래머의 의도와 다릅니다. (보충 예제)",
       "error": false,
       "outLabel": "결과"
      }
     ],
     "steps": [
      "인자식에 부수 효과(입출력, 대입)가 있는지 확인한다.",
      "정상 순서로 함수 본문에 인자식을 치환한다.",
      "치환된 본문에서 인자식이 몇 번 나타나는지 센다.",
      "두 번 이상 나타나면 부수 효과도 그만큼 반복되어 의미가 달라진다."
     ],
     "trap": [
      "\"정상 순서 평가는 결과가 항상 같다\"는 부수 효과가 없을 때만 맞습니다."
     ],
     "recap": "정상 순서: 부수 효과 없으면 의미 불변, 있으면 바뀔 수 있다. square(get_int()) ⇒ get_int()*get_int() → 정수를 두 번 읽음.",
     "source": "PDF 22쪽"
    },
    "quizzes": [
     [
      "정상 순서 평가에서 square(get_int())는 정수를 몇 개 읽는가?",
      [
       "2개",
       "1개",
       "0개"
      ],
      "원문 22쪽: Would read in two integer values instead of one."
     ],
     [
      "입력이 3, 5 순서로 들어올 때 정상 순서 평가로 square(get_int())의 값은?",
      [
       "15",
       "9",
       "25"
      ],
      "get_int() * get_int() = 3 * 5 = 15.",
      [
       "두 번 읽은 값의 곱입니다.",
       "적용 순서 결과입니다.",
       "두 번째 값만 제곱한 값입니다."
      ]
     ],
     [
      "정상 순서 평가가 프로그램의 의미를 바꾸지 않는 조건은?",
      [
       "부수 효과가 없을 때",
       "인자가 정수일 때",
       "함수가 재귀일 때"
      ],
      "원문 22쪽: With no side effects, normal order evaluation does not change the semantics."
     ]
    ],
    "image": "pages/pl10-22.jpg",
    "text": "Normal Order Evaluation w/ Side Effect\n● With no side effects, normal order evaluation does not change the\nsemantics of a program\n● With side effect, it may change the semantics of a program.\nint get_int(void) {\nint x;\nscanf(\"%d\", &x); // side effect: performing i/o\nreturn x;\n}\n● square(get_int()) => get_int() * get_int()\n○\nWould read in two integer values instead of one\n● Note: applicative order: evaluate get_int() once\n22",
    "quiz": [
     "정상 순서 평가에서 square(get_int())는 정수를 몇 개 읽는가?",
     [
      "2개",
      "1개",
      "0개"
     ],
     "원문 22쪽: Would read in two integer values instead of one."
    ]
   },
   {
    "page": 23,
    "title": "정상 순서 평가의 구현: lazy evaluation과 pass by name",
    "explanation": "정상 순서 평가는 실제 언어에서 두 가지 모습으로 나타납니다. Haskell의 lazy evaluation(call by need)은 인자를 최대 한 번만 평가하고, Algol60의 pass by name은 인자를 쓸 때마다 다시 평가합니다.",
    "kind": "lesson",
    "lesson": {
     "core": [
      "Haskell lazy evaluation(call by need) = pass by name + memoization(결과 저장).",
      "call by need: 각 인자는 최대 한 번만 평가된다. 처음 필요할 때 계산하고 결과를 저장해 재사용한다.",
      "Algol60 pass/call by name: 인자를 사용할 때마다 다시 평가한다.",
      "둘 다 \"필요할 때만\" 평가한다는 점은 같고, 재평가 여부가 다르다."
     ],
     "analogy": "pass by name은 \"필요할 때마다 마트에 가서 사 오기\", call by need는 \"처음 필요할 때 한 번 사 와서 냉장고에 넣어 두고 꺼내 쓰기\"입니다.",
     "examples": [
      {
       "title": "square(double(2))의 평가 횟수 비교",
       "code": "                     double(2) 계산 횟수\n적용 순서(call by value)    1번 (호출 전에)\npass by name (Algol60)     2번 (x * x에서 x를 쓸 때마다)\ncall by need (Haskell)     1번 (처음 필요할 때 계산, 두 번째는 저장값)",
       "lang": "",
       "out": "",
       "note": "call by need는 정상 순서의 \"필요할 때만\"과 적용 순서의 \"한 번만\"을 합친 것입니다. (보충 예제)",
       "error": false
      }
     ],
     "steps": [
      "인자를 언제 평가하는지 본다: 호출 전(값 전달) vs 필요할 때(이름·필요 전달).",
      "필요할 때 평가한다면, 같은 인자를 두 번째 쓸 때 다시 계산하는지 본다.",
      "다시 계산 → pass by name(Algol60).",
      "저장값을 씀 → call by need, lazy evaluation(Haskell)."
     ],
     "trap": [
      "lazy evaluation은 \"인자를 여러 번 평가\"하는 방식이 아닙니다. memoization 덕분에 최대 한 번만 평가합니다. 여러 번 평가하는 것은 pass by name입니다."
     ],
     "recap": "Haskell lazy evaluation(call by need) = pass by name + memoization → 인자를 최대 한 번. Algol60 pass by name → 쓸 때마다 재평가.",
     "source": "PDF 23쪽"
    },
    "quizzes": [
     [
      "Haskell의 lazy evaluation(call by need)을 원문은 무엇이라고 설명했나?",
      [
       "pass by name + memoization",
       "pass by value + 복사",
       "pass by reference + 별칭"
      ],
      "원문 23쪽: pass by name + memoization, so each argument is evaluated at most once."
     ],
     [
      "Algol60의 pass by name에서 인자는?",
      [
       "사용될 때마다 다시 평가된다",
       "최대 한 번만 평가된다",
       "호출 전에 한 번 평가된다"
      ],
      "원문 23쪽: the argument is re-evaluated each time it is used.",
      [
       "원문 그대로입니다.",
       "call by need(lazy)입니다.",
       "call by value입니다."
      ]
     ],
     [
      "call by need에서 각 인자의 평가 횟수는?",
      [
       "최대 한 번",
       "사용할 때마다",
       "항상 정확히 두 번"
      ],
      "처음 필요할 때 계산하고 저장해 재사용합니다. 필요 없으면 0번입니다."
     ]
    ],
    "image": "pages/pl10-23.jpg",
    "text": "Implementations of Normal Order Evaluation\n● Normal order evaluation:\n○\n○\nAppears as lazy evaluation (call by need) in Haskell: pass by\nname + memoization, so each argument is evaluated at most\nonce\nAppeared as pass/call by name parameter passing technique for\nfunctions in Algol60: the argument is re-evaluated each time it is\nused\n23",
    "quiz": [
     "Haskell의 lazy evaluation(call by need)을 원문은 무엇이라고 설명했나?",
     [
      "pass by name + memoization",
      "pass by value + 복사",
      "pass by reference + 별칭"
     ],
     "원문 23쪽: pass by name + memoization, so each argument is evaluated at most once."
    ]
   },
   {
    "page": 24,
    "title": "이름 전달(call by name)과 C 매크로",
    "explanation": "Algol60의 이름 전달은 인자식을 평가하지 않은 채 넘기고, 쓸 때마다 호출한 쪽(caller)의 환경에서 다시 평가합니다. C 매크로는 컴파일 시간의 글자 치환으로 정상 순서를 흉내 낼 뿐, 평가 전략이 아닙니다.",
    "kind": "lesson",
    "lesson": {
     "core": [
      "Call by Name: 인자식이 평가되지 않은 채 전달되고, 쓸 때마다 호출자의 환경에서 다시 평가된다.",
      "C 매크로: 컴파일 시간에 글자를 치환해서 정상 순서를 흉내 낸다.",
      "매크로는 평가 전략이 아니다. 펼친 뒤의 코드는 적용 순서로 평가된다.",
      "매크로에는 환경 개념이 없다 → 이름 충돌(name capture)·우선순위 문제가 생긴다(unhygienic, 비위생적).",
      "#define SQUARE(x) ((x) * (x)) — 괄호로 우선순위 문제는 막았지만 x가 두 번 나온다(다음 쪽)."
     ],
     "analogy": "이름 전달은 \"이 주소로 가서 그때그때 확인해\"라고 메모를 넘기는 것이고, 매크로는 편지 본문의 단어를 찾아 바꾸기로 기계적으로 교체하는 것입니다. 찾아 바꾸기는 문맥을 모르기 때문에 엉뚱한 곳까지 바뀔 수 있습니다.",
     "examples": [
      {
       "title": "괄호 없는 매크로의 우선순위 문제",
       "code": "#define SQ_BAD(x) x * x\n#define SQ(x)     ((x) * (x))\n\nSQ_BAD(1 + 2)   →  1 + 2 * 1 + 2   →  5\nSQ(1 + 2)       →  ((1 + 2) * (1 + 2)) → 9",
       "lang": "C",
       "out": "",
       "note": "매크로는 값을 계산해서 넘기지 않고 글자를 그대로 붙여 넣습니다. 그래서 괄호가 없으면 연산자 우선순위가 바뀝니다. 원문의 SQUARE는 괄호를 넣어 이 문제를 막았습니다. (보충 예제)",
       "error": false
      }
     ],
     "steps": [
      "매크로 호출을 찾는다.",
      "매크로 본문의 매개변수 자리에 인자의 \"글자\"를 그대로 넣는다.",
      "펼친 코드를 일반 C 코드처럼(적용 순서로) 평가한다.",
      "펼친 결과에서 우선순위 문제·인자의 중복(부수 효과 반복)이 있는지 확인한다."
     ],
     "trap": [
      "매크로는 \"정상 순서 평가\"가 아닙니다. 흉내만 낼 뿐이고, 펼친 다음에는 적용 순서로 계산됩니다(원문: Not an evaluation strategy)."
     ],
     "recap": "call by name: 평가하지 않고 넘겨 쓸 때마다 호출자 환경에서 재평가. C 매크로: 컴파일 시간 글자 치환, 환경이 없어 이름 충돌·우선순위 문제(unhygienic).",
     "source": "PDF 24쪽"
    },
    "quizzes": [
     [
      "원문에 따르면 C 매크로에 대한 설명으로 옳은 것은?",
      [
       "컴파일 시간의 글자 치환으로 정상 순서를 흉내 낼 뿐 평가 전략은 아니다",
       "Haskell과 같은 lazy evaluation이다",
       "인자를 최대 한 번만 평가한다"
      ],
      "원문 24쪽: mimics normal order by textual substitution at compile time. Not an evaluation strategy."
     ],
     [
      "#define SQ_BAD(x) x * x 일 때 SQ_BAD(1 + 2)의 값은?",
      [
       "5",
       "9",
       "6"
      ],
      "1 + 2 * 1 + 2 = 1 + 2 + 2 = 5.",
      [
       "글자 치환 후 우선순위대로 계산했습니다.",
       "괄호가 있는 매크로의 결과입니다.",
       "계산이 맞지 않습니다."
      ]
     ],
     [
      "call by name에서 인자식이 다시 평가되는 환경은?",
      [
       "호출한 쪽(caller)의 환경",
       "호출된 함수 안의 지역 환경",
       "전역 환경만"
      ],
      "원문 24쪽: re-evaluated in the caller’s environment each time it is used."
     ]
    ],
    "image": "pages/pl10-24.jpg",
    "text": "Examples: Call by Name and Macros\n● Call by Name (Algol60)\n○\nThe argument expression is passed unevaluated and re-evaluated in\nthe caller’s environment each time it is used\n● Macro (C): mimics normal order by textual substitution at compile time\n○\n○\nNot an evaluation strategy: after expansion, the code is evaluated in\napplicative order\nNo environment: name capture and precedence problems\n(unhygienic)\n#define SQUARE(x) ((x) * (x))\n○\nWhat are the problems here?\n24",
    "quiz": [
     "원문에 따르면 C 매크로에 대한 설명으로 옳은 것은?",
     [
      "컴파일 시간의 글자 치환으로 정상 순서를 흉내 낼 뿐 평가 전략은 아니다",
      "Haskell과 같은 lazy evaluation이다",
      "인자를 최대 한 번만 평가한다"
     ],
     "원문 24쪽: mimics normal order by textual substitution at compile time. Not an evaluation strategy."
    ]
   },
   {
    "page": 25,
    "title": "비위생적 매크로: SQUARE(i++)",
    "explanation": "SQUARE(i++)는 ((i++) * (i++))로 펼쳐져 i가 두 번 증가합니다. C에서 한 식 안에서 같은 변수를 두 번 수정하는 것은 정의되지 않은 동작(undefined behavior)이라 결과를 믿을 수 없습니다.",
    "kind": "lesson",
    "lesson": {
     "core": [
      "의도: 3을 제곱(9)하고 i를 1 증가(4).",
      "실제 펼친 코드: int result = ((i++) * (i++));",
      "C에서 이것은 정의되지 않은 동작(Undefined behavior)이다.",
      "원문의 한 컴파일러 결과: 3 * 4 = 12, i = 5.",
      "함수였다면(적용 순서) i++가 한 번만 평가되어 9, i = 4가 된다."
     ],
     "analogy": "찾아 바꾸기로 \"i++\"를 두 군데 붙여 넣은 셈이라 증가가 두 번 일어납니다. 게다가 C는 둘 중 어느 것을 먼저 할지조차 정하지 않았습니다.",
     "examples": [
      {
       "title": "원문 25쪽 코드",
       "code": "#include <stdio.h>\n#define SQUARE(x) ((x) * (x))\nint main() {\n    int i = 3;\n    int result = SQUARE(i++);   /* ((i++) * (i++)) */\n    printf(\"Result: %d\\n\", result);\n    printf(\"i: %d\\n\", i);\n    return 0;\n}",
       "lang": "C",
       "out": "Result: 12\ni: 5",
       "note": "gcc 13으로 실행한 결과도 원문과 같은 12, 5였습니다. 하지만 정의되지 않은 동작이므로 다른 컴파일러·옵션에서는 다른 값이 나올 수 있고, 경고(-Wall: operation on ‘i’ may be undefined)가 뜹니다.",
       "error": false,
       "outLabel": "실행 결과(gcc)"
      },
      {
       "title": "함수로 바꾸면",
       "code": "int square(int x) { return x * x; }\nint i = 3;\nint result = square(i++);   /* 인자를 한 번 평가: x = 3, i = 4 */",
       "lang": "C",
       "out": "result = 9, i = 4",
       "note": "함수는 적용 순서로 인자를 한 번만 평가하므로 의도대로 동작합니다. (보충 예제)",
       "error": false,
       "outLabel": "결과"
      }
     ],
     "steps": [
      "매크로 본문 ((x) * (x))에 인자 글자 i++를 두 번 넣는다.",
      "펼친 식 ((i++) * (i++))에서 i가 두 번 수정된다는 것을 확인한다.",
      "C 규칙상 한 식에서 같은 변수를 두 번 수정하면 정의되지 않은 동작이다.",
      "해결: 인자에 부수 효과가 있는 식을 넣지 않거나, 매크로 대신 함수(또는 inline 함수)를 쓴다."
     ],
     "trap": [
      "원문의 12와 i: 5는 \"어떤 컴파일러에서 나온 한 가지 결과\"일 뿐 정답이 아닙니다. 정의되지 않은 동작은 어떤 결과도 보장하지 않습니다.",
      "괄호를 아무리 넣어도 인자가 두 번 평가되는 문제는 해결되지 않습니다."
     ],
     "recap": "SQUARE(i++) → ((i++) * (i++)): i가 두 번 증가, C에서 정의되지 않은 동작. 한 컴파일러는 12, i = 5. 함수라면 9, i = 4.",
     "source": "PDF 25쪽"
    },
    "quizzes": [
     [
      "#define SQUARE(x) ((x) * (x))에서 SQUARE(i++)가 펼쳐진 코드는?",
      [
       "((i++) * (i++))",
       "((i) * (i))++",
       "i++ * i"
      ],
      "매크로는 인자 글자를 매개변수 자리마다 그대로 넣습니다."
     ],
     [
      "C에서 ((i++) * (i++))의 동작은?",
      [
       "정의되지 않은 동작(undefined behavior)",
       "항상 9",
       "항상 12"
      ],
      "원문 25쪽: Undefined behavior in C. 12는 한 컴파일러의 결과일 뿐입니다.",
      [
       "원문 그대로입니다.",
       "의도한 값이지만 보장되지 않습니다.",
       "한 컴파일러의 결과일 뿐 보장되지 않습니다."
      ]
     ],
     [
      "SQUARE를 함수 int square(int x)로 바꾸고 i = 3에서 square(i++)를 호출하면 결과와 i는?",
      [
       "9, i = 4",
       "12, i = 5",
       "16, i = 4"
      ],
      "적용 순서로 i++를 한 번만 평가: x = 3, i = 4 → 9."
     ]
    ],
    "image": "pages/pl10-25.jpg",
    "text": "Unhygienic Macros\n#include <stdio.h>\n// 매크로 정의: 들어온 x를 그대로 두 번 씀\n#define SQUARE(x) ((x) * (x))\nint main() {\nint i = 3;\n// 의도: 3을 제곱(9)하고, i를 1 증가(4).\nint result = SQUARE(i++);\nprintf(\"Result: %d\\n\", result);\nprintf(\"i: %d\\n\", i);\nreturn 0;\n}\nint result = ((i++) * (i++));\nUndefined behavior in C\nA compiler:\n3 * 4 = 12\ni: 5\n…\n25",
    "quiz": [
     "#define SQUARE(x) ((x) * (x))에서 SQUARE(i++)가 펼쳐진 코드는?",
     [
      "((i++) * (i++))",
      "((i) * (i))++",
      "i++ * i"
     ],
     "매크로는 인자 글자를 매개변수 자리마다 그대로 넣습니다."
    ]
   },
   {
    "page": 26,
    "title": "구분 · 조건문과 가드",
    "explanation": "두 번째 단원 \"Conditional Statements and Guards\"의 구분 쪽입니다. Dijkstra의 guarded if를 일반형으로 보고, if문과 case·switch문을 그 구현으로 배웁니다.",
    "kind": "structure",
    "role": "구분 쪽",
    "image": "pages/pl10-26.jpg",
    "text": "Conditional Statements and Guards\n26",
    "quiz": null
   },
   {
    "page": 27,
    "title": "Guarded if 문",
    "explanation": "Guarded if는 E. W. Dijkstra가 제안한 조건문의 일반형입니다. 여러 개의 \"가드(Boolean 식) → 문장들\" 쌍을 나열하고, 참인 가드 중 하나의 문장만 실행합니다.",
    "kind": "lesson",
    "lesson": {
     "core": [
      "형태: if B1 -> S1 | B2 -> S2 | … | Bn -> Sn fi",
      "Bi: Boolean 식, 가드(guard)라고 부른다.",
      "Si: 문장들의 나열(statement sequence).",
      "어떤 Bi가 참이면 그에 대응하는 Si를 실행한다.",
      "둘 이상의 Bi가 참이어도 Si는 하나만 실행된다."
     ],
     "analogy": "여러 문에 경비원(가드)이 서 있고, 통과를 허락한 문 중 아무 한 곳으로만 들어가는 것과 같습니다.",
     "examples": [
      {
       "title": "가드 하나만 참인 경우",
       "code": "x = 7\nif x > 0 -> sign := 1\n | x < 0 -> sign := -1\n | x = 0 -> sign := 0\nfi",
       "lang": "",
       "out": "sign = 1",
       "note": "참인 가드는 x > 0 하나뿐이라 sign := 1만 실행됩니다. (보충 예제)",
       "error": false,
       "outLabel": "결과"
      }
     ],
     "steps": [
      "모든 가드 B1 … Bn의 참·거짓을 판단한다.",
      "참인 가드가 하나면 그 Si를 실행한다.",
      "참인 가드가 여럿이면 그중 하나를 골라 실행한다(어느 것인지는 다음 쪽).",
      "fi로 조건문이 끝난다."
     ],
     "trap": [
      "\"여러 가드가 참이면 모두 실행\"이 아닙니다. 하나만 실행됩니다."
     ],
     "recap": "Guarded if(Dijkstra): if B1 -> S1 | … | Bn -> Sn fi. 가드 Bi는 Boolean 식, 참인 가드 중 하나의 Si만 실행.",
     "source": "PDF 27쪽"
    },
    "quizzes": [
     [
      "Guarded if에서 둘 이상의 가드가 참이면?",
      [
       "대응하는 문장 중 하나만 실행된다",
       "참인 가드의 문장이 모두 실행된다",
       "오류가 발생한다"
      ],
      "원문 27쪽: If more than one Bi is true, only one Si is executed.",
      [
       "원문 그대로입니다.",
       "하나만 실행됩니다.",
       "오류가 아닙니다."
      ]
     ],
     [
      "Guarded if를 제안한 사람은?",
      [
       "E. W. Dijkstra",
       "Alan Turing",
       "John McCarthy"
      ],
      "원문 27쪽: Introduced by E.W. Dijkstra."
     ],
     [
      "Guarded if에서 Bi를 무엇이라 부르는가?",
      [
       "가드(guard)",
       "레이블(label)",
       "반복자(iterator)"
      ],
      "원문 27쪽: Boolean expressions called guards."
     ]
    ],
    "image": "pages/pl10-27.jpg",
    "text": "Conditional Statements and Guards\n● Guarded if statement:\n○\n○\n○\n○\n○\nIntroduced by E.W. Dijkstra\nAll Bi’s are Boolean expressions\ncalled guards\nAll Si’s are statement sequences\nIf one Bi evaluates to true, the\ncorresponding Si is executed\nIf more than one Bi is true, only\none Si is executed\n27",
    "quiz": [
     "Guarded if에서 둘 이상의 가드가 참이면?",
     [
      "대응하는 문장 중 하나만 실행된다",
      "참인 가드의 문장이 모두 실행된다",
      "오류가 발생한다"
     ],
     "원문 27쪽: If more than one Bi is true, only one Si is executed."
    ],
    "quizReasons": [
     "원문 그대로입니다.",
     "하나만 실행됩니다.",
     "오류가 아닙니다."
    ]
   },
   {
    "page": 28,
    "title": "Guarded if의 비결정성",
    "explanation": "Guarded if는 \"처음으로 참인 가드를 고른다\"고 정하지 않습니다. 이 때문에 프로그램에 비결정성(nondeterminism)이 생기며, 동시성 프로그래밍에서 유용합니다.",
    "kind": "lesson",
    "lesson": {
     "core": [
      "첫 번째로 참인 Bi가 선택된다고 말하지 않는다 → 비결정성(nondeterminism)이 생긴다.",
      "모든 가드를 평가하는지도 정하지 않는다.",
      "동시성(concurrent) 프로그래밍에 유용한 성질이다.",
      "예: if x >= y -> m := x [] y >= x -> m := y fi — x = 5, y = 5면 두 가드가 모두 참이지만 어느 쪽을 골라도 m = 5.",
      "보통 구현: 가드를 차례로 평가해 처음 참인 것을 실행한다. if문과 case문이 guarded if의 주된 구현이다(if식·case식의 문장 형태)."
     ],
     "analogy": "두 계산대가 모두 비어 있으면 어느 쪽에 줄을 서도 결제 결과는 같습니다. 규칙이 \"어느 쪽이든\"이라서 상황에 따라 고르는 쪽이 달라질 수 있습니다.",
     "examples": [
      {
       "title": "최댓값 구하기(원문 28쪽)",
       "code": "if x >= y -> m := x\n[] y >= x -> m := y\nfi\n\nx = 5, y = 3 → 첫 가드만 참 → m = 5\nx = 5, y = 5 → 두 가드 모두 참 → 어느 쪽이든 m = 5",
       "lang": "",
       "out": "",
       "note": "[]는 가드 사이 구분 기호(27쪽의 |와 같은 역할)입니다. 결과가 같으므로 비결정적 선택이 문제가 되지 않는 예입니다. (원문 28쪽 풀이)",
       "error": false
      }
     ],
     "steps": [
      "참인 가드를 모두 찾는다.",
      "하나뿐이면 그것을 실행한다.",
      "여럿이면 언어 정의상 어느 것을 실행할지 정해져 있지 않다(비결정성).",
      "실제 구현(if, case)은 보통 위에서부터 차례로 검사해 첫 번째 참인 것을 실행한다."
     ],
     "trap": [
      "비결정성은 정의(의미)의 성질이고, 실제 구현은 대개 순서대로 검사합니다. 두 이야기를 섞지 마세요."
     ],
     "recap": "Guarded if는 첫 번째 참인 가드를 고른다고 정하지 않음 → 비결정성, 동시성에 유용. 보통 구현은 순서대로 검사. if문·case문이 그 구현이다.",
     "source": "PDF 28쪽"
    },
    "quizzes": [
     [
      "Guarded if가 프로그래밍에 도입하는 성질은?",
      [
       "비결정성(nondeterminism)",
       "단락 평가",
       "정적 타입 검사"
      ],
      "원문 28쪽: This introduces nondeterminism into programming."
     ],
     [
      "if x >= y -> m := x [] y >= x -> m := y fi에서 x = 5, y = 5이면 m은?",
      [
       "5",
       "선택에 따라 다르다",
       "0"
      ],
      "두 가드가 모두 참이지만 어느 쪽이든 m = 5입니다.",
      [
       "원문 28쪽 그대로입니다.",
       "이 예에서는 어느 선택이든 같습니다.",
       "m은 x 또는 y입니다."
      ]
     ],
     [
      "원문이 guarded if의 주된 구현이라고 한 것은?",
      [
       "if문과 case문",
       "while문과 for문",
       "예외 처리"
      ],
      "원문 28쪽: If-statements and case-statements are the major ways that the guarded if are implemented."
     ]
    ],
    "image": "pages/pl10-28.jpg",
    "text": "Conditional Statements and Guards\n•\nGuarded if statement (cont’d):\n• It does not say that the first true Bi is chosen\nif\nx >= y -> m := x\n[] y >= x -> m := y\nfi\nThis introduces nondeterminism into programming\nIt leaves unspecified whether all guards are evaluated\nA useful feature for concurrent programming\n• x=5, y=5: m is 5 regardless of selection\nUsual implementation is to sequentially evaluate all Bi’s until a\ntrue one is found, then execute the corresponding Si\n•\n•\n•\n•\n•\nIf-statements and case-statements are the major ways that the\nguarded if are implemented (the statement forms of if- and caseexpressions)\n28",
    "quiz": [
     "Guarded if가 프로그래밍에 도입하는 성질은?",
     [
      "비결정성(nondeterminism)",
      "단락 평가",
      "정적 타입 검사"
     ],
     "원문 28쪽: This introduces nondeterminism into programming."
    ]
   },
   {
    "page": 29,
    "title": "if문: 블록 괄호와 elsif",
    "explanation": "Ada 같은 언어의 if문은 then … else … end if; 형태라 새 문장 묶음을 열 때 중괄호가 필요 없습니다. 대안이 많을 때는 elsif를 써서 end if가 겹겹이 쌓이는 것을 막습니다.",
    "kind": "lesson",
    "lesson": {
     "core": [
      "if x > 0.0 then … else … end if; — then과 else 뒤에 여러 문장을 괄호 없이 쓸 수 있다.",
      "else if를 중첩하면: if e1 then S1 else if e2 then S2 else if e3 then S3 end if; end if; end if; — end if가 여러 번 필요하다.",
      "Ada의 elsif: if e1 then S1 elsif e2 then S2 elsif e3 then S3 end if; — end if 한 번으로 끝난다."
     ],
     "analogy": "else if는 상자 안에 상자를 넣는 것이라 상자마다 뚜껑(end if)을 닫아야 합니다. elsif는 칸막이가 있는 한 상자라 뚜껑이 하나입니다.",
     "examples": [
      {
       "title": "원문 29쪽 if문",
       "code": "if x > 0.0 then\n   y := 1.0/x;\n   done := true;\nelse\n   x := 1.0;\n   y := 1.0/z;\n   done := false;\nend if;",
       "lang": "Ada",
       "out": "",
       "note": "then 다음 두 문장, else 다음 세 문장을 { } 없이 씁니다. end if가 묶음의 끝을 알려 줍니다.",
       "error": false
      },
      {
       "title": "else if vs elsif",
       "code": "if e1 then S1                 if e1 then S1\nelse if e2 then S2            elsif e2 then S2\nelse if e3 then S3            elsif e3 then S3\nend if ; end if ; end if;     end if ;",
       "lang": "Ada",
       "out": "",
       "note": "왼쪽은 if가 세 번 중첩되어 end if도 세 번, 오른쪽은 하나의 if문이라 end if 한 번입니다.",
       "error": false
      }
     ],
     "steps": [
      "조건이 여러 개인 다중 분기인지 확인한다.",
      "else if로 쓰면 if문이 중첩되므로 if 개수만큼 end if가 필요하다.",
      "elsif로 쓰면 하나의 if문 안의 가지가 되어 end if 하나로 끝난다."
     ],
     "trap": [
      "C의 else if는 문법상 else 뒤에 if문 하나가 오는 것이라 end 키워드가 없어 이 문제가 드러나지 않습니다. end if가 있는 Ada에서 elsif가 필요한 이유입니다."
     ],
     "recap": "Ada if문은 end if로 끝나 블록 괄호가 필요 없다. else if는 end if가 겹치고, elsif는 end if 하나로 끝난다.",
     "source": "PDF 29쪽"
    },
    "quizzes": [
     [
      "Ada의 elsif가 해결하는 문제는?",
      [
       "대안이 많을 때 end if가 여러 번 쌓이는 것",
       "단락 평가가 안 되는 것",
       "switch의 fall-through"
      ],
      "원문 29쪽: elsif in Ada eliminates multiple end ifs when there are many alternatives."
     ],
     [
      "if e1 then S1 else if e2 then S2 else if e3 then S3 …를 Ada로 쓸 때 필요한 end if 개수는?",
      [
       "3개",
       "1개",
       "2개"
      ],
      "if문이 세 번 중첩되었습니다. elsif를 쓰면 1개입니다.",
      [
       "중첩된 if 세 개입니다.",
       "elsif를 썼을 때입니다.",
       "if가 세 개입니다."
      ]
     ]
    ],
    "image": "pages/pl10-29.jpg",
    "text": "if-Statements\n● No need for using brackets to\nopen a new sequence of\nstatements:\n• elsif in Ada eliminates multiple\nend ifs when there are many\nalternatives:\n29",
    "quiz": [
     "Ada의 elsif가 해결하는 문제는?",
     [
      "대안이 많을 때 end if가 여러 번 쌓이는 것",
      "단락 평가가 안 되는 것",
      "switch의 fall-through"
     ],
     "원문 29쪽: elsif in Ada eliminates multiple end ifs when there are many alternatives."
    ]
   },
   {
    "page": 30,
    "title": "case문·switch문과 C의 의미",
    "explanation": "case문(switch문)은 가드가 순서형(ordinal) 값이고, 하나의 순서형 식으로 선택하는 guarded if입니다. C에서는 제어식을 평가한 뒤 그 값이 적힌 case로 제어를 옮깁니다.",
    "kind": "lesson",
    "lesson": {
     "core": [
      "case·switch문 = 가드가 순서형 값이고 하나의 순서형 식으로 고르는 guarded if.",
      "C의 의미 ① 제어식(controlling expression)을 평가한다.",
      "② 그 값이 나열된 case 문장으로 제어를 옮긴다.",
      "③ 두 case에 같은 값을 쓸 수 없다.",
      "④ case 값은 리터럴이거나 컴파일 시간 상수식이어야 한다."
     ],
     "analogy": "엘리베이터 버튼과 같습니다. 층 번호(제어식 값)를 누르면 그 층(case)으로 바로 갑니다. 같은 번호의 버튼이 두 개일 수 없고, 버튼 번호는 미리 정해져 있어야 합니다.",
     "examples": [
      {
       "title": "원문 30쪽 switch 예제 추적",
       "code": "switch (x - 1) {\n  case 0:\n    y = 0;\n    z = 2;\n    break;\n  case 2: case 3: case 4: case 5:\n    y = 3;\n    z = 1;\n    break;\n  case 7: case 9:\n    z = 10;\n    break;\n  default:\n    /* do nothing */\n    break;\n}",
       "lang": "C",
       "out": "x = 1 → x-1 = 0 → y = 0, z = 2\nx = 4 → x-1 = 3 → y = 3, z = 1\nx = 8 → x-1 = 7 → z = 10\nx = 2 → x-1 = 1 → default (아무것도 안 함)",
       "note": "나열된 값 2, 3, 4, 5는 같은 문장을 공유합니다(case 레이블 여러 개). gcc로 실행해 확인했습니다.",
       "error": false,
       "outLabel": "추적"
      }
     ],
     "steps": [
      "제어식(x − 1)을 한 번 평가한다.",
      "그 값과 같은 case 레이블을 찾는다.",
      "찾으면 그 레이블 다음 문장부터 실행한다.",
      "break를 만나면 switch를 빠져나간다."
     ],
     "trap": [
      "case 값에 변수는 쓸 수 없습니다(리터럴 또는 컴파일 시간 상수식만)."
     ],
     "recap": "switch = 순서형 값을 가드로 쓰는 guarded if. C: 제어식 평가 → 해당 case로 이동, 같은 case 값 중복 불가, case 값은 상수.",
     "source": "PDF 30쪽"
    },
    "quizzes": [
     [
      "원문 30쪽 switch (x - 1)에서 x = 4이면 y, z는?",
      [
       "y = 3, z = 1",
       "y = 0, z = 2",
       "z = 10"
      ],
      "x − 1 = 3 → case 3 → y = 3, z = 1."
     ],
     [
      "C switch문의 case 값으로 쓸 수 있는 것은?",
      [
       "리터럴이나 컴파일 시간 상수식",
       "아무 변수",
       "부동소수점 변수"
      ],
      "원문 30쪽: Case values: literals or compile-time constant expressions."
     ],
     [
      "원문의 정의에 따르면 case·switch문의 가드는?",
      [
       "순서형(ordinal) 값",
       "Boolean 식만",
       "문자열"
      ],
      "원문 30쪽: a guarded if where the guards are ordinal values selected by an ordinal expression."
     ]
    ],
    "image": "pages/pl10-30.jpg",
    "text": "Case- and Switch-Statements\n● Case- or switch-statement: a guarded if\nwhere the guards are ordinal values\nselected by an ordinal expression\n● Semantics in C:\n○\n○\n○\n○\nEvaluate the controlling expression\nTransfer control to the case\nstatement where the value is listed\nNo two listed cases may have the\nsame value\nCase values: literals or compile-time\nconstant expressions\nExample in C\n30",
    "quiz": [
     "원문 30쪽 switch (x - 1)에서 x = 4이면 y, z는?",
     [
      "y = 3, z = 1",
      "y = 0, z = 2",
      "z = 10"
     ],
     "x − 1 = 3 → case 3 → y = 3, z = 1."
    ]
   },
   {
    "page": 31,
    "title": "switch: default와 fall-through",
    "explanation": "어떤 값과도 맞지 않으면 default로 가고, default가 없으면 switch 다음 문장으로 넘어갑니다. C의 case 레이블은 일반 레이블처럼 다뤄지므로 break가 없으면 다음 case로 실행이 이어집니다(fall-through).",
    "kind": "lesson",
    "lesson": {
     "core": [
      "맞는 값이 없으면 default로 이동한다. default가 없으면 switch 다음 문장으로 넘어간다.",
      "C의 독특한 점 ① case 레이블은 문법적으로 일반 레이블로 취급된다.",
      "② break가 없으면 다음 case로 실행이 계속 이어진다(falls through)."
     ],
     "analogy": "case 레이블은 \"문\"이 아니라 \"책갈피\"입니다. 책갈피 위치에서 읽기 시작하면 다음 책갈피를 만나도 멈추지 않고 계속 읽습니다. 멈추려면 break라는 \"책 덮기\"가 필요합니다.",
     "examples": [
      {
       "title": "break가 없으면",
       "code": "#include <stdio.h>\nint main(void) {\n    int n = 2;\n    switch (n) {\n        case 1: printf(\"one\\n\");\n        case 2: printf(\"two\\n\");\n        case 3: printf(\"three\\n\");\n        default: printf(\"other\\n\");\n    }\n    return 0;\n}",
       "lang": "C",
       "out": "two\nthree\nother",
       "note": "case 2에서 시작해 break가 없어 아래 문장을 모두 실행합니다. (보충 예제, gcc로 실행 확인)",
       "error": false
      }
     ],
     "steps": [
      "제어식 값과 같은 case 레이블을 찾는다(없으면 default, 그것도 없으면 switch 끝).",
      "그 레이블부터 아래로 문장을 실행한다.",
      "다른 case 레이블은 무시하고 지나간다(일반 레이블이므로).",
      "break나 switch의 끝을 만나야 멈춘다."
     ],
     "trap": [
      "default가 없고 맞는 값도 없으면 오류가 아니라 아무것도 하지 않고 넘어갑니다(C). Ada는 다릅니다(다음 쪽)."
     ],
     "recap": "C switch: 맞는 값 없으면 default, 없으면 switch 다음 문장. case 레이블은 일반 레이블 → break 없으면 다음 case로 fall-through.",
     "source": "PDF 31쪽"
    },
    "quizzes": [
     [
      "위 예제에서 n = 2일 때 출력되는 줄 수는?",
      [
       "3줄(two, three, other)",
       "1줄(two)",
       "4줄"
      ],
      "break가 없어 case 2부터 끝까지 실행됩니다.",
      [
       "fall-through 결과입니다.",
       "break가 있을 때입니다.",
       "case 1은 실행되지 않습니다."
      ]
     ],
     [
      "C switch에서 맞는 case도 default도 없으면?",
      [
       "switch 다음 문장으로 넘어간다",
       "컴파일 오류",
       "실행 중 예외"
      ],
      "원문 31쪽: if no default case, control falls through to the next statement after the switch."
     ],
     [
      "C에서 fall-through가 일어나는 이유로 원문이 든 것은?",
      [
       "case 레이블이 문법적으로 일반 레이블로 취급되기 때문",
       "case 값이 상수이기 때문",
       "default가 맨 뒤에 있기 때문"
      ],
      "원문 31쪽: Case labels are treated syntactically as ordinary labels."
     ]
    ],
    "image": "pages/pl10-31.jpg",
    "text": "Case- and Switch-Statements (cont’d)\nIf no value matches, transfer to the\ndefault case; if no default\ncase, control falls through to the\nnext statement after the switch\nSome novel features in C:\n○ Case labels are treated syntactically\nas ordinary labels\n○ Without a break statement,\nexecution falls through to the next\ncase\n○\n●\n31",
    "quiz": [
     "위 예제에서 n = 2일 때 출력되는 줄 수는?",
     [
      "3줄(two, three, other)",
      "1줄(two)",
      "4줄"
     ],
     "break가 없어 case 2부터 끝까지 실행됩니다."
    ],
    "quizReasons": [
     "fall-through 결과입니다.",
     "break가 있을 때입니다.",
     "case 1은 실행되지 않습니다."
    ]
   },
   {
    "page": 32,
    "title": "Ada의 case문: 묶음과 완전성",
    "explanation": "Ada는 case 값을 범위(2 .. 5)나 선택(7 | 9)으로 묶을 수 있고, 가능한 모든 값을 빠짐없이 다루도록(exhaustive) 요구합니다. 빠진 값이 있으면 컴파일 오류입니다.",
    "kind": "lesson",
    "lesson": {
     "core": [
      "Ada는 case 값을 묶을 수 있다: when 2 .. 5 =>, when 7 | 9 =>",
      "모든 값을 다뤄야 한다(exhaustive). 적법한 값이 하나라도 빠지면 컴파일 시간 오류.",
      "예: 열거형의 값을 빠뜨리면 오류.",
      "이것은 제어식이 가질 수 있는 값의 전체 집합을 컴파일 시간에 알아야 한다는 뜻이다.",
      "when others =>는 나머지 모든 값(C의 default)이고, Ada에는 fall-through가 없다."
     ],
     "analogy": "출석부의 모든 학생 이름 칸을 채워야 제출되는 서류와 같습니다. 한 명이라도 빠지면 접수(컴파일)가 거부됩니다. \"그 외 전원\"(others) 칸에 한꺼번에 적을 수도 있습니다.",
     "examples": [
      {
       "title": "원문 32쪽 Ada case문(C 예제와 같은 의미)",
       "code": "case x - 1 is\n   when 0 =>\n      y := 0;\n      z := 2;\n   when 2 .. 5 =>\n      y := 3;\n      z := 1;\n   when 7 | 9 =>\n      z := 10;\n   when others =>\n      null;\nend case;",
       "lang": "Ada",
       "out": "",
       "note": "30쪽 C switch와 같은 동작입니다. C의 case 2: case 3: case 4: case 5:를 2 .. 5 한 줄로, case 7: case 9:를 7 | 9로 씁니다. 가지마다 break가 필요 없습니다.",
       "error": false
      }
     ],
     "steps": [
      "제어식의 타입이 가질 수 있는 모든 값을 생각한다.",
      "각 when이 덮는 값(단일 값, 범위 a .. b, 선택 a | b)을 모은다.",
      "빠진 값이 있으면 when others를 두어야 한다. 없으면 컴파일 오류.",
      "실행 시 맞는 when 하나만 실행하고 case문을 끝낸다."
     ],
     "trap": [
      "Ada의 null;은 \"아무것도 하지 않는 문장\"입니다. 포인터 null과 다릅니다."
     ],
     "recap": "Ada case: 범위(..)·선택(|)으로 값을 묶음, 모든 값을 다뤄야 함(exhaustive, 빠지면 컴파일 오류), others = 나머지, fall-through 없음.",
     "source": "PDF 32쪽"
    },
    "quizzes": [
     [
      "Ada case문에서 가능한 값이 빠져 있으면?",
      [
       "컴파일 시간 오류",
       "실행 중 아무것도 하지 않음",
       "다음 when으로 fall-through"
      ],
      "원문 32쪽: Compile-time error if a legal value is not listed.",
      [
       "원문 그대로입니다.",
       "C의 동작입니다.",
       "Ada에는 fall-through가 없습니다."
      ]
     ],
     [
      "Ada에서 C의 case 7: case 9:에 해당하는 표기는?",
      [
       "when 7 | 9 =>",
       "when 7 .. 9 =>",
       "when 7, 9:"
      ],
      "| 는 선택(또는)입니다. 7 .. 9는 8도 포함합니다."
     ],
     [
      "Ada case문이 완전성을 요구한다는 것은 무엇을 뜻하나?",
      [
       "제어식의 가능한 값 전체를 컴파일 시간에 알아야 한다",
       "실행 중에 값을 검사해야 한다",
       "default를 쓸 수 없다"
      ],
      "원문 32쪽: the complete set of possible values … must be known at compile time."
     ]
    ],
    "image": "pages/pl10-32.jpg",
    "text": "Case- and Switch-Statements (cont’d)\n● Semantics in Ada:\n● Ada allows case values to be grouped\nand requires that they be exhaustive\n○ Compile-time error if a legal value is\nnot listed\n■ e.g. enumeration\n○ implies that the complete set of\npossible values for the controlling\nexpression must be known at\ncompile time\nExample in Ada\n32",
    "quiz": [
     "Ada case문에서 가능한 값이 빠져 있으면?",
     [
      "컴파일 시간 오류",
      "실행 중 아무것도 하지 않음",
      "다음 when으로 fall-through"
     ],
     "원문 32쪽: Compile-time error if a legal value is not listed."
    ],
    "quizReasons": [
     "원문 그대로입니다.",
     "C의 동작입니다.",
     "Ada에는 fall-through가 없습니다."
    ]
   },
   {
    "page": 33,
    "title": "Ada case 예제: 누락 오류, 범위, 묶음",
    "explanation": "열거형 Day의 일부 값만 다루면 컴파일 오류로 실수를 잡아 줍니다(안전성). 정수 Score처럼 값이 많을 때는 범위·묶음과 when others로 나머지를 처리합니다.",
    "kind": "lesson",
    "lesson": {
     "core": [
      "type Day is (Mon, Tue, …, Sun); case Today is when Mon => … when Tue => … end case; → Wed .. Sun 누락으로 컴파일 오류(Missing case values). 안전!",
      "when 90 .. 100 => 'A' : 범위(Range)",
      "when 70 | 75 => 'C' : 묶음(Group) — 70 또는 75만",
      "when others => 'F' : 기본(Default). 앞에서 덮지 못한 값이 있으면 반드시 써야 한다."
     ],
     "analogy": "자동 채점기가 \"이 점수 구간에 대한 처리가 없습니다\"라고 미리 경고해 주는 것과 같습니다. 실행 전에 빠진 경우를 찾아 줍니다.",
     "examples": [
      {
       "title": "Score 별 결과 추적(원문 33쪽)",
       "code": "case Score is\n  when 90 .. 100 => Grade := 'A';\n  when 80 .. 89  => Grade := 'B';\n  when 70 | 75   => Grade := 'C';\n  when others    => Grade := 'F';\nend case;\n\nScore = 95 → 'A'\nScore = 80 → 'B'\nScore = 75 → 'C'\nScore = 72 → 'F'   (70 | 75는 70과 75 두 값만)",
       "lang": "Ada",
       "out": "",
       "note": "70 | 75는 범위가 아니라 두 값의 선택입니다. 그래서 72는 others로 가 F가 됩니다. (원문 33쪽 풀이)",
       "error": false
      }
     ],
     "steps": [
      "제어식 값이 어느 when에 속하는지 위에서부터 찾는다.",
      ".. 는 양 끝 포함 범위, | 는 나열한 값만이다.",
      "어디에도 속하지 않으면 others로 간다.",
      "others가 필요한데 없으면 컴파일 오류다."
     ],
     "trap": [
      "70 | 75를 \"70부터 75까지\"로 읽으면 틀립니다. 범위는 70 .. 75입니다."
     ],
     "recap": "Ada case: 열거값 누락은 컴파일 오류(안전성). 90 .. 100 = 범위, 70 | 75 = 두 값, others = 나머지(빠진 값이 있으면 필수).",
     "source": "PDF 33쪽"
    },
    "quizzes": [
     [
      "원문 33쪽 Score 예제에서 Score = 72이면 Grade는?",
      [
       "'F'",
       "'C'",
       "'B'"
      ],
      "70 | 75는 70과 75 두 값뿐이므로 72는 others로 갑니다.",
      [
       "others 가지입니다.",
       "70 | 75를 범위로 착각한 답입니다.",
       "80 .. 89에 속하지 않습니다."
      ]
     ],
     [
      "열거형 Day에서 Mon, Tue만 다루고 others 없이 case문을 쓰면?",
      [
       "컴파일 시간 오류(Missing case values)",
       "실행 중 Wed에서 아무 일도 하지 않음",
       "경고만 나고 실행됨"
      ],
      "원문 33쪽: Compile time error (Missing case values: Wed .. Sun), Safety!"
     ]
    ],
    "image": "pages/pl10-33.jpg",
    "text": "Ada Case Examples\ntype Day is (Mon, Tue, Wed, Thu, Fri, Sat, Sun);\nToday : Day := ...; --pseudo code\ncase Today is\nwhen Mon => Work();\nwhen Tue => Work();\n-- programmer’s mistake by omitting Wed, Thu, Fri, Sat, Sun\nend case;\n-- Compile time error (Missing case values: Wed .. Sun), Safety!\ncase Score is\nwhen 90 .. 100 => Grade := 'A';\nwhen 80 .. 89 => Grade := 'B';\nwhen 70 | 75 => Grade := 'C';\nwhen others => Grade := 'F';\nend case;\n-- Range\n-- Group\n-- Default, error if not used\n33",
    "quiz": [
     "원문 33쪽 Score 예제에서 Score = 72이면 Grade는?",
     [
      "'F'",
      "'C'",
      "'B'"
     ],
     "70 | 75는 70과 75 두 값뿐이므로 72는 others로 갑니다."
    ],
    "quizReasons": [
     "others 가지입니다.",
     "70 | 75를 범위로 착각한 답입니다.",
     "80 .. 89에 속하지 않습니다."
    ]
   },
   {
    "page": 34,
    "title": "구분 · 반복문과 while의 변형",
    "explanation": "세 번째 단원 \"Loops and variation on WHILE\"의 구분 쪽입니다. guarded do를 일반형으로 보고, while·for·반복자를 배웁니다.",
    "kind": "structure",
    "role": "구분 쪽",
    "image": "pages/pl10-34.jpg",
    "text": "Loops and variation on WHILE\n34",
    "quiz": null
   },
   {
    "page": 35,
    "title": "Guarded do: 반복문의 일반형",
    "explanation": "Guarded do는 반복문의 일반형입니다. 참인 가드 중 하나를 비결정적으로 골라 그 문장을 실행하는 일을, 모든 가드가 거짓이 될 때까지 반복합니다.",
    "kind": "lesson",
    "lesson": {
     "core": [
      "형태: do B1 -> S1 | B2 -> S2 | … | Bn -> Sn od",
      "모든 Bi가 거짓이 될 때까지 반복한다.",
      "매 단계에서 참인 Bi 중 하나가 비결정적으로 선택되고, 그 Si가 실행된다.",
      "guarded if는 한 번 선택, guarded do는 반복해서 선택한다."
     ],
     "analogy": "여러 일거리 바구니가 있고, 아직 일이 남은 바구니 중 아무것이나 골라 하나씩 처리하는 것을 모든 바구니가 빌 때까지 계속하는 것과 같습니다.",
     "examples": [
      {
       "title": "유클리드 최대공약수(보충 예제)",
       "code": "x = 12, y = 18\ndo x > y -> x := x - y\n | y > x -> y := y - x\nod\n-- 끝나면 x = y = 최대공약수\n\n(12,18) → y>x → (12,6) → x>y → (6,6) → 두 가드 모두 거짓 → 종료",
       "lang": "",
       "out": "x = y = 6",
       "note": "이 예는 매 단계에 참인 가드가 하나뿐이라 결과가 정해집니다. x = y가 되면 두 가드가 모두 거짓이라 반복이 끝납니다. (보충 예제)",
       "error": false,
       "outLabel": "결과"
      }
     ],
     "steps": [
      "모든 가드를 확인한다.",
      "모두 거짓이면 반복을 끝낸다(od 다음으로).",
      "하나 이상 참이면 그중 하나를 골라 그 Si를 실행한다.",
      "다시 1단계로 돌아간다."
     ],
     "trap": [
      "guarded do는 \"참인 가드가 하나라도 있으면 계속\"입니다. \"하나라도 거짓이면 종료\"가 아닙니다."
     ],
     "recap": "Guarded do: do B1 -> S1 | … od. 모든 가드가 거짓이 될 때까지, 참인 가드 중 하나를 비결정적으로 골라 실행.",
     "source": "PDF 35쪽"
    },
    "quizzes": [
     [
      "Guarded do 반복이 끝나는 조건은?",
      [
       "모든 가드 Bi가 거짓일 때",
       "가드 하나라도 거짓일 때",
       "첫 번째 가드가 참일 때"
      ],
      "원문 35쪽: Statement is repeated until all Bi’s are false.",
      [
       "원문 그대로입니다.",
       "참인 가드가 남아 있으면 계속합니다.",
       "참이면 실행을 계속합니다."
      ]
     ],
     [
      "Guarded do에서 여러 가드가 참이면?",
      [
       "그중 하나가 비결정적으로 선택된다",
       "모두 실행된다",
       "첫 번째 것이 항상 선택된다"
      ],
      "원문 35쪽: one of the true Bi’s is selected non-deterministically."
     ],
     [
      "x = 12, y = 18에서 do x > y -> x := x - y | y > x -> y := y - x od 후 x는?",
      [
       "6",
       "12",
       "0"
      ],
      "(12,18)→(12,6)→(6,6)→종료. 최대공약수 6."
     ]
    ],
    "image": "pages/pl10-35.jpg",
    "text": "Loops: Guarded do\n● Guarded do: a general form for a loop\nconstruct\n○\nStatement is repeated until all Bi’s\nare false\n○\nAt each step, one of the true Bi’s is\nselected non-deterministically, and\nthe corresponding Si is executed\n35",
    "quiz": [
     "Guarded do 반복이 끝나는 조건은?",
     [
      "모든 가드 Bi가 거짓일 때",
      "가드 하나라도 거짓일 때",
      "첫 번째 가드가 참일 때"
     ],
     "원문 35쪽: Statement is repeated until all Bi’s are false."
    ],
    "quizReasons": [
     "원문 그대로입니다.",
     "참인 가드가 남아 있으면 계속합니다.",
     "참이면 실행을 계속합니다."
    ]
   },
   {
    "page": 36,
    "title": "while 반복문",
    "explanation": "while은 가드가 하나뿐인 guarded do입니다. 가드가 하나라 비결정성이 사라집니다. 조건식을 먼저 평가하고 참이면 본문을 실행하는 일을 반복합니다.",
    "kind": "lesson",
    "lesson": {
     "core": [
      "while = 가드가 하나인 guarded do → 비결정성이 없다.",
      "C: while ( e ) S",
      "Ada: while e loop S1 … Sn end loop;",
      "조건식 e를 먼저 평가한다(사전 검사).",
      "e는 Ada·Java에서는 Boolean이어야 하고, C·C++에서는 아니어도 된다. 참이면(C에서는 0이 아니면) S를 실행하고 반복한다."
     ],
     "analogy": "문 앞에서 매번 \"들어가도 되나?\"를 먼저 확인하는 경비원과 같습니다. 처음부터 안 되면 한 번도 들어가지 않습니다.",
     "examples": [
      {
       "title": "C는 정수 조건, Java는 Boolean만",
       "code": "/* C: 0이 아닌 값은 참 */\nint n = 3;\nwhile (n) {          /* n != 0 과 같음 */\n    printf(\"%d \", n);\n    n--;\n}\n/* 출력: 3 2 1 */\n\n// Java\nint m = 3;\nwhile (m) { }        // 컴파일 오류: int를 boolean으로 바꿀 수 없음",
       "lang": "C / Java",
       "out": "C:    3 2 1\nJava: error: incompatible types: int cannot be converted to boolean",
       "note": "C는 조건식이 Boolean이 아니어도 되지만 Java는 반드시 Boolean이어야 합니다. (보충 예제)",
       "error": false,
       "outLabel": "결과"
      }
     ],
     "steps": [
      "조건식 e를 평가한다.",
      "거짓(C에서는 0)이면 반복을 끝낸다.",
      "참(C에서는 0이 아닌 값)이면 본문 S를 실행한다.",
      "1단계로 돌아간다."
     ],
     "trap": [
      "while은 조건을 먼저 검사하므로 본문이 0번 실행될 수 있습니다(사전 검사). 본문을 먼저 한 번 실행하는 것은 do-while입니다."
     ],
     "recap": "while = 가드 하나인 guarded do(비결정성 없음). 조건 먼저 평가. 조건식은 Ada·Java에서 Boolean 필수, C·C++은 아님.",
     "source": "PDF 36쪽"
    },
    "quizzes": [
     [
      "원문에 따르면 while 반복문은 무엇인가?",
      [
       "가드가 하나뿐인 guarded do",
       "가드가 없는 guarded if",
       "예외 처리의 한 형태"
      ],
      "원문 36쪽: a guarded do with only one guard — eliminates nondeterminism."
     ],
     [
      "while 조건식이 반드시 Boolean이어야 하는 언어 쌍은?",
      [
       "Ada와 Java",
       "C와 C++",
       "C와 Java"
      ],
      "원문 36쪽: Must be Boolean in Ada and Java, but not C or C++.",
      [
       "원문 그대로입니다.",
       "C·C++는 정수도 허용합니다.",
       "C는 Boolean이 아니어도 됩니다."
      ]
     ],
     [
      "C에서 int n = 3; while (n) { printf(\"%d \", n); n--; }의 출력은?",
      [
       "3 2 1",
       "3 2 1 0",
       "아무것도 출력 안 됨"
      ],
      "n이 0이 되면 거짓이라 끝납니다."
     ]
    ],
    "image": "pages/pl10-36.jpg",
    "text": "While Loops\n•\nBasic loop construct: a guarded do with only one guard\n–\nEliminates nondeterminism\n•\nIn C:\n•\nIn Ada: while e loop S1 … Sn end loop;\n•\nThe test expression (e) is evaluated first\nwhile ( e ) S\n–\nMust be Boolean in Ada and Java, but not C or C++\n–\nIf true (or non-zero in C), then S is executed and the process\nrepeats\n36",
    "quiz": [
     "원문에 따르면 while 반복문은 무엇인가?",
     [
      "가드가 하나뿐인 guarded do",
      "가드가 없는 guarded if",
      "예외 처리의 한 형태"
     ],
     "원문 36쪽: a guarded do with only one guard — eliminates nondeterminism."
    ]
   },
   {
    "page": 37,
    "title": "for 반복문은 while과 같다",
    "explanation": "C/C++/Java의 for (e1; e2; e3) S는 C에서 e1; while (e2) { S; e3; }와 완전히 같습니다. e1은 초기화, e2는 검사, e3는 갱신입니다.",
    "kind": "lesson",
    "lesson": {
     "core": [
      "for (e1; e2; e3) S;",
      "⇔ e1; while (e2) { S; e3; }",
      "e1 = 초기화(initializer), e2 = 검사(test), e3 = 갱신(update).",
      "for는 보통 처음부터 끝까지 값의 집합을 차례로 훑을 때 쓴다: for (i = 0; i < size; i++) sum += a[i];"
     ],
     "analogy": "for는 while을 한 줄에 정리한 \"요약 양식\"입니다. 준비(e1), 계속할지 확인(e2), 다음 칸으로 이동(e3)을 한 줄에 적습니다.",
     "examples": [
      {
       "title": "for를 while로 바꾸기",
       "code": "/* for */\nint sum = 0;\nfor (int i = 0; i < 4; i++)\n    sum += i;\n\n/* 같은 의미의 while */\nint sum2 = 0;\nint i = 0;            /* e1 */\nwhile (i < 4) {       /* e2 */\n    sum2 += i;        /* S  */\n    i++;              /* e3 */\n}",
       "lang": "C",
       "out": "sum = 6, sum2 = 6",
       "note": "0 + 1 + 2 + 3 = 6. (보충 예제)",
       "error": false,
       "outLabel": "결과"
      }
     ],
     "steps": [
      "e1을 한 번 실행한다(초기화).",
      "e2를 검사한다. 거짓이면 끝.",
      "본문 S를 실행한다.",
      "e3을 실행하고(갱신) 2단계로 돌아간다."
     ],
     "trap": [
      "본문에 continue가 있으면 두 형태가 달라집니다. for의 continue는 e3(갱신)로 가지만, 위의 while 형태에서 continue는 e3를 건너뛰고 e2로 갑니다. 원문의 \"완전히 같다\"는 continue가 없을 때의 이야기로 이해하세요(보충 설명)."
     ],
     "recap": "for (e1; e2; e3) S ⇔ e1; while (e2) { S; e3; }. e1 초기화, e2 검사, e3 갱신.",
     "source": "PDF 37쪽"
    },
    "quizzes": [
     [
      "for (e1; e2; e3) S;와 같은 while 형태는?",
      [
       "e1; while (e2) { S; e3; }",
       "while (e1) { e2; S; e3; }",
       "e1; e3; while (e2) S;"
      ],
      "원문 37쪽 그대로입니다.",
      [
       "원문의 등가 형태입니다.",
       "e1은 조건이 아니라 초기화입니다.",
       "e3는 매 반복 본문 뒤에 실행됩니다."
      ]
     ],
     [
      "for (e1; e2; e3)에서 e3의 역할은?",
      [
       "갱신(update)",
       "초기화(initializer)",
       "검사(test)"
      ],
      "원문 37쪽: e3 is the update."
     ],
     [
      "for (i = 0; i < 4; i++) sum += i; 실행 후 sum(처음 0)은?",
      [
       "6",
       "10",
       "4"
      ],
      "0 + 1 + 2 + 3 = 6."
     ]
    ],
    "image": "pages/pl10-37.jpg",
    "text": "For Loops: Equivalence to While\n•\nfor-loop in C/C++ and Java:\nfor (e1; e2 ; e3) S;\n–\n•\nIs completely equivalent in C to:\n•\ne1 is the initializer\n•\ne2 is the test\n•\ne3 is the update\ne1;\nwhile (e2) {\nS;\ne3;\n}\nfor-loop is typically used to run through a set of values from first to last\nfor (i = 0; i < size ; i++)\nsum += a[i];\n37",
    "quiz": [
     "for (e1; e2; e3) S;와 같은 while 형태는?",
     [
      "e1; while (e2) { S; e3; }",
      "while (e1) { e2; S; e3; }",
      "e1; e3; while (e2) S;"
     ],
     "원문 37쪽 그대로입니다."
    ],
    "quizReasons": [
     "원문의 등가 형태입니다.",
     "e1은 조건이 아니라 초기화입니다.",
     "e3는 매 반복 본문 뒤에 실행됩니다."
    ]
   },
   {
    "page": 38,
    "title": "for 반복문: 제어 변수에 대한 제한",
    "explanation": "C++·Java는 for의 초기화 부분에서 변수를 선언할 수 있습니다. 반면 Ada·Pascal·Fortran 같은 언어는 안전을 위해 제어 변수 사용을 제한합니다.",
    "kind": "lesson",
    "lesson": {
     "core": [
      "C++·Java: for (int i = 0; i < size; i++) — 반복문 안에서 제어 변수를 선언할 수 있다.",
      "많은 언어(Ada, Pascal, Fortran)는 안전을 위해 for의 형식을 제한한다. 대부분 제어 변수 i에 대한 제한이다.",
      "① 반복 본문에서 i의 값을 바꿀 수 없다(i := i+1 불가).",
      "② 반복이 끝난 뒤 i의 값은 정의되지 않는다 → 반복 뒤에 i를 쓰지 못하게 한다.",
      "③ i는 제한된 타입(정수, 열거형, 문자 등)이어야 하고, 프로시저의 매개변수나 레코드 필드일 수 없다."
     ],
     "analogy": "마라톤 코스의 거리 표지판(i)은 주최 측만 옮길 수 있고 선수(본문)가 옮길 수 없는 것과 같습니다. 대회가 끝나면 표지판은 철거되어(값 미정의) 다시 참고할 수 없습니다.",
     "examples": [
      {
       "title": "Pascal에서 금지되는 코드",
       "code": "for i := 1 to 10 do\nbegin\n   i := i + 1;      { 오류: 제어 변수를 본문에서 바꿀 수 없음 }\nend;\nwriteln(i);         { 반복 뒤 i의 값은 정의되지 않음 }",
       "lang": "Pascal",
       "out": "",
       "note": "C에서는 for 본문에서 i를 바꾸는 것이 허용되지만, Pascal·Ada는 안전을 위해 막습니다. (보충 예제)",
       "error": true
      }
     ],
     "steps": [
      "제어 변수 i를 찾는다.",
      "본문에서 i에 대입하는지 본다 → 제한 언어에서는 오류.",
      "반복 뒤에 i를 쓰는지 본다 → 값이 정의되지 않으므로 쓰지 않는다.",
      "i의 타입과 종류(매개변수·레코드 필드가 아닌지)를 본다."
     ],
     "trap": [
      "\"반복 뒤 i의 값이 마지막 값 + 1\"은 C 계열의 이야기입니다. 제한 언어에서는 반복 뒤 i의 값이 정의되지 않습니다."
     ],
     "recap": "Ada·Pascal·Fortran: 본문에서 제어 변수 변경 불가, 반복 뒤 값 미정의, 제한된 타입이어야 하고 매개변수·레코드 필드 불가.",
     "source": "PDF 38쪽"
    },
    "quizzes": [
     [
      "원문이 든 for 제어 변수 제한이 아닌 것은?",
      [
       "제어 변수는 반드시 실수 타입이어야 한다",
       "본문에서 제어 변수 값을 바꿀 수 없다",
       "반복이 끝난 뒤 제어 변수 값은 정의되지 않는다"
      ],
      "원문 38쪽: i must be of restricted type (e.g., int, enum, char).",
      [
       "오히려 정수·열거형·문자 같은 제한된 타입이어야 합니다.",
       "원문의 제한입니다.",
       "원문의 제한입니다."
      ]
     ],
     [
      "반복이 끝난 뒤 제어 변수 값을 \"정의되지 않음\"으로 두는 목적은?",
      [
       "반복 뒤에 i를 쓰지 못하게 하려고",
       "메모리를 아끼려고",
       "반복을 빠르게 하려고"
      ],
      "원문 38쪽: force not to use i after loop."
     ]
    ],
    "image": "pages/pl10-38.jpg",
    "text": "For Loops: Restrictions on the Control Variable\n● C++ and Java allow a for-loop initializer (index) to be declared in the loop:\nfor (int i = 0; i < size ; i++)\nsum += a[i];\n● Many languages (e.g., Ada, Pascal, Fortran for safety) restrict the format of\nthe for-loop\n○ Most restrictions involve the control variable i:\n■ Value of i cannot be changed in the body of the loop\n● e.g., i := i+1 is not allowed\n■ Value of i is undefined after loop termination\n● force not to use i after loop\n■ i must be of restricted type (e.g., int, enum, char) and may not be a\nparameter to a procedure or record field\n38",
    "quiz": [
     "원문이 든 for 제어 변수 제한이 아닌 것은?",
     [
      "제어 변수는 반드시 실수 타입이어야 한다",
      "본문에서 제어 변수 값을 바꿀 수 없다",
      "반복이 끝난 뒤 제어 변수 값은 정의되지 않는다"
     ],
     "원문 38쪽: i must be of restricted type (e.g., int, enum, char)."
    ],
    "quizReasons": [
     "오히려 정수·열거형·문자 같은 제한된 타입이어야 합니다.",
     "원문의 제한입니다.",
     "원문의 제한입니다."
    ]
   },
   {
    "page": 39,
    "title": "반복문 동작에 관한 질문들",
    "explanation": "언어마다 반복문의 세부 동작이 다릅니다. 원문은 언어 설계자가 정해야 할 네 가지 질문을 제시합니다. 다음 쪽 표가 그 답입니다.",
    "kind": "lesson",
    "lesson": {
     "core": [
      "범위(bounds)는 한 번만 평가되는가? 그렇다면 실행이 시작된 뒤 범위가 바뀌지 않는다.",
      "하한이 상한보다 크면 반복문이 한 번이라도 실행되는가?",
      "exit나 break로 빠져나오면 제어 변수 값은 정의되지 않는가?",
      "번역기(컴파일러)는 반복 구조에 어떤 검사를 하는가?"
     ],
     "analogy": "같은 \"운동 10회\"라도 헬스장마다 규칙이 다를 수 있습니다. 횟수를 중간에 바꿀 수 있는지, 0회면 아예 안 하는지, 중간에 그만두면 기록이 남는지 같은 것입니다.",
     "examples": [
      {
       "title": "질문 1을 C 코드로 확인",
       "code": "int n = 5, count = 0;\nfor (int i = 1; i <= n; i++) {\n    n--;          /* 범위를 본문에서 바꿈 */\n    count++;\n}\nprintf(\"%d\\n\", count);",
       "lang": "C",
       "out": "3",
       "note": "C는 매 반복마다 i <= n을 다시 평가합니다. (i,n): (1,5)→(2,4)→(3,3)→(4,2) 검사 실패 → 3회. 범위를 한 번만 평가하는 Pascal이라면 5회입니다(40쪽). (보충 예제)",
       "error": false
      }
     ],
     "steps": [
      "범위 평가 시점: 진입 시 한 번 vs 매 반복.",
      "빈 범위: 하한 > 상한일 때 0회인가.",
      "탈출 후 제어 변수: 값이 남는가, 정의되지 않는가.",
      "컴파일러 검사: 타입만인가, 제어 변수 변경까지인가."
     ],
     "trap": [
      "이 네 질문의 답은 언어마다 다릅니다. \"반복문은 다 똑같다\"고 가정하면 안 됩니다."
     ],
     "recap": "반복문 설계 질문: 범위는 한 번만 평가? 하한 > 상한이면 실행? break 후 제어 변수 값? 컴파일러 검사 범위?",
     "source": "PDF 39쪽"
    },
    "quizzes": [
     [
      "원문 39쪽이 제시한 질문이 아닌 것은?",
      [
       "반복 본문을 몇 줄까지 쓸 수 있는가?",
       "범위는 한 번만 평가되는가?",
       "하한이 상한보다 크면 실행되는가?"
      ],
      "원문의 네 질문은 범위 평가, 빈 범위, 탈출 후 제어 변수, 번역기 검사입니다."
     ],
     [
      "위 C 예제(n = 5, 본문에서 n--)의 반복 횟수는?",
      [
       "3",
       "5",
       "4"
      ],
      "C는 매 반복 조건을 다시 평가합니다: (1,5)(2,4)(3,3) 실행 후 (4,2)에서 종료."
     ]
    ],
    "image": "pages/pl10-39.jpg",
    "text": "Other questions about loop behavior\nOther questions about loop behavior include:\n● Are bounds evaluated only once? If so, bounds may not change after\nexecution begins\n● Is the loop executed at all if the lower bound is greater than the upper\nbound?\n● Is the control variable value undefined if an exit or break statement is\nused?\n● What translator checks are performed on loop structures?\n39",
    "quiz": [
     "원문 39쪽이 제시한 질문이 아닌 것은?",
     [
      "반복 본문을 몇 줄까지 쓸 수 있는가?",
      "범위는 한 번만 평가되는가?",
      "하한이 상한보다 크면 실행되는가?"
     ],
     "원문의 네 질문은 범위 평가, 빈 범위, 탈출 후 제어 변수, 번역기 검사입니다."
    ]
   },
   {
    "page": 40,
    "title": "반복문 동작 비교: C 계열 vs Pascal/Ada",
    "explanation": "C/C++/Java는 유연하고 Pascal/Ada는 안전한 쪽을 택했습니다. 범위 평가 시점, 빈 범위, break 후 제어 변수, 컴파일러 검사의 네 항목으로 비교합니다.",
    "kind": "lesson",
    "lesson": {
     "core": [
      "범위 평가: C 계열은 매 반복마다 재평가(동적), Pascal/Ada는 진입 시 딱 한 번(정적).",
      "예: Pascal n := 5; for i := 1 to n do n := n - 1; → n을 바꿔도 반복 횟수는 5회로 고정.",
      "빈 범위: 둘 다 0회 실행(사전 검사, pre-test).",
      "break 후 제어 변수: C 계열은 유효함(마지막 값 유지), Pascal/Ada는 변수 범위가 끝나 접근 불가(보통).",
      "컴파일러 검사: C 계열은 타입 체크, Pascal/Ada는 제어 변수 변경 시도·타입 등을 엄격히 체크."
     ],
     "analogy": "C 계열은 \"중간에 목표를 바꿔도 되는 자유 운동\", Pascal/Ada는 \"시작할 때 정한 횟수를 끝까지 지키는 정해진 훈련\"입니다.",
     "examples": [
      {
       "title": "같은 반복, 다른 횟수",
       "code": "{ Pascal }                       /* C */\nn := 5;                          int n = 5, c = 0;\nfor i := 1 to n do               for (int i = 1; i <= n; i++) {\n   n := n - 1;                       n--; c++;\n                                 }\n{ 5회 실행 (범위는 진입 시 1번) }    /* 3회 실행 (매번 i <= n 재평가) */",
       "lang": "",
       "out": "Pascal: 5회, C: 3회",
       "note": "원문 40쪽 표의 \"Evaluation of bounds\" 항목을 코드로 비교했습니다. C 쪽은 gcc로 실행해 확인했습니다.",
       "error": false,
       "outLabel": "결과"
      }
     ],
     "steps": [
      "범위가 반복 도중 바뀌는 코드인지 본다.",
      "C 계열이면 매 반복 조건을 다시 계산해 횟수를 센다.",
      "Pascal/Ada면 진입 시 범위로 횟수를 고정한다.",
      "break 후 제어 변수를 쓰는 코드라면 언어별로 유효한지 확인한다."
     ],
     "trap": [
      "C 계열의 \"break 후 제어 변수 유효함\"은 변수를 반복문 밖에서 선언했을 때 이야기입니다. for (int i = 0; …)처럼 반복문 안에서 선언하면 반복문이 끝난 뒤 i는 범위 밖이라 쓸 수 없습니다(검토 메모 참고)."
     ],
     "recap": "C 계열(유연): 범위 매번 재평가, break 후 제어 변수 유효, 타입 체크. Pascal/Ada(안전): 범위 진입 시 한 번, 변수 접근 불가, 엄격한 검사. 빈 범위는 둘 다 0회.",
     "source": "PDF 40쪽"
    },
    "quizzes": [
     [
      "Pascal에서 n := 5; for i := 1 to n do n := n - 1; 의 반복 횟수는?",
      [
       "5회",
       "3회",
       "무한 반복"
      ],
      "원문 40쪽: n을 바꿔도 반복 횟수는 5회로 고정(범위는 진입 시 한 번 평가).",
      [
       "원문 그대로입니다.",
       "C처럼 매번 재평가했을 때의 답입니다.",
       "범위가 고정되어 끝납니다."
      ]
     ],
     [
      "C/C++/Java에서 for 반복 범위는 언제 평가되는가?",
      [
       "매 반복마다 재평가(동적)",
       "진입 시 한 번(정적)",
       "컴파일 시간에"
      ],
      "원문 40쪽 표."
     ],
     [
      "하한이 상한보다 클 때(빈 범위) 두 언어 계열의 반복 횟수는?",
      [
       "둘 다 0회",
       "C 계열만 1회",
       "Pascal/Ada만 1회"
      ],
      "원문 40쪽: 0회 실행 (Pre-test) — 둘 다."
     ]
    ],
    "review": {
     "original": "원문 40쪽 표: C / C++ / Java의 \"Break 후 control variable 값 — 유효함 (마지막 값 유지)\", Pascal / Ada — \"변수 스코프가 끝나서 접근 불가 (보통)\"",
     "checked": "C 계열은 제어 변수를 반복문 밖에서 선언한 경우(int i; for (i = 0; …))에만 break 후에도 값이 남습니다. C99·C++·Java처럼 for (int i = 0; …)로 반복문 안에서 선언하면 반복 뒤에는 범위 밖이라 쓸 수 없습니다. 또 Pascal은 제어 변수를 반복문 밖에서 선언하므로 \"범위가 끝난다\"기보다 반복 뒤 값이 정의되지 않는 것이고(38쪽), 반복 변수가 반복문에서 암묵적으로 선언되어 범위가 끝나는 것은 Ada입니다.",
     "label": "보충 확인",
     "ask": "시험에서는 원문 표의 표현(유효함 / 접근 불가)대로 답하고, 선언 위치에 따른 차이를 함께 알아 두세요."
    },
    "image": "pages/pl10-40.jpg",
    "text": "Loop Behavior: C-family vs. Pascal/Ada n := 5; for i := 1 to n do n := n - 1;\n{ n을 바꿔도 반복 횟수는 5회로 고정 }\nC / C++ / Java (유연함)\nPascal / Ada (안전함)\nEvaluation of bounds\n매 반복마다 재평가 (동적)\n진입 시 딱 한 번 평가 (정적)\nEmpty Range\n0회 실행 (Pre-test)\n0회 실행 (Pre-test)\nBreak 후 control\nvariable 값\n유효함 (마지막 값 유지)\n변수 스코프가 끝나서 접근 불가\n(보통)\nCompiler Check\n타입 체크\n변수 변경 시도, 타입 등 엄격히\n체크\n40",
    "quiz": [
     "Pascal에서 n := 5; for i := 1 to n do n := n - 1; 의 반복 횟수는?",
     [
      "5회",
      "3회",
      "무한 반복"
     ],
     "원문 40쪽: n을 바꿔도 반복 횟수는 5회로 고정(범위는 진입 시 한 번 평가)."
    ],
    "quizReasons": [
     "원문 그대로입니다.",
     "C처럼 매번 재평가했을 때의 답입니다.",
     "범위가 고정되어 끝납니다."
    ]
   },
   {
    "page": 41,
    "title": "반복자(iterator)",
    "explanation": "객체 지향 언어는 컬렉션의 원소를 하나씩 훑을 때 반복자(iterator) 객체를 씁니다. Java는 반복자를 직접 쓰는 방법과 향상된 for문 두 가지를 제공합니다.",
    "kind": "lesson",
    "lesson": {
     "core": [
      "객체 지향 언어는 컬렉션 원소를 반복할 때 반복자 객체를 사용한다.",
      "방법 1: Iterator<String> iter = list.iterator(); while (iter.hasNext()) System.out.println(iter.next());",
      "방법 2: for (String s : list) System.out.println(s); — 향상된 for(for-each)",
      "hasNext(): 남은 원소가 있는가, next(): 다음 원소를 돌려주고 한 칸 이동.",
      "원문 그림 Figure 9.8: Java 반복자로 리스트를 처리하는 두 방법."
     ],
     "analogy": "반복자는 책갈피입니다. \"다음 쪽 있어?\"(hasNext)를 물어보고 \"다음 쪽 줘\"(next)로 한 쪽씩 넘깁니다. for-each는 책갈피를 알아서 넘겨 주는 자동 넘김 기능입니다.",
     "examples": [
      {
       "title": "Figure 9.8 두 방법",
       "code": "import java.util.*;\npublic class It {\n    public static void main(String[] args) {\n        List<String> list = List.of(\"a\", \"b\", \"c\");\n        Iterator<String> iter = list.iterator();\n        while (iter.hasNext())\n            System.out.println(iter.next());\n        for (String s : list)\n            System.out.println(s);\n    }\n}",
       "lang": "Java",
       "out": "a\nb\nc\na\nb\nc",
       "note": "두 방법의 출력이 같습니다. for-each는 내부적으로 반복자를 사용합니다. (원문 41쪽 코드를 실행 가능하게 보충)",
       "error": false
      }
     ],
     "steps": [
      "컬렉션에서 반복자를 얻는다(list.iterator()).",
      "hasNext()로 남은 원소가 있는지 확인한다.",
      "next()로 원소를 꺼내 처리한다.",
      "남은 원소가 없으면 끝낸다. for-each는 이 과정을 자동으로 한다."
     ],
     "trap": [
      "next()는 원소를 돌려주면서 반복자를 한 칸 옮깁니다. 같은 반복에서 next()를 두 번 부르면 원소를 하나 건너뜁니다."
     ],
     "recap": "반복자 = 컬렉션 원소를 하나씩 꺼내는 객체(hasNext, next). Java: Iterator를 while로 직접 쓰거나 for (String s : list).",
     "source": "PDF 41쪽"
    },
    "quizzes": [
     [
      "Java 반복자에서 남은 원소가 있는지 확인하는 메서드는?",
      [
       "hasNext()",
       "next()",
       "size()"
      ],
      "원문 41쪽 코드: while (iter.hasNext())."
     ],
     [
      "for (String s : list) …와 같은 일을 하는 것은?",
      [
       "list.iterator()로 얻은 반복자를 hasNext/next로 순회",
       "list를 역순으로 정렬",
       "list의 첫 원소만 읽기"
      ],
      "원문 41쪽 Figure 9.8: Two ways to use a Java iterator to process a list."
     ]
    ],
    "image": "pages/pl10-41.jpg",
    "text": "Iterators\n● Object-oriented languages use an iterator object for looping over\nelements of a collection\n41",
    "quiz": [
     "Java 반복자에서 남은 원소가 있는지 확인하는 메서드는?",
     [
      "hasNext()",
      "next()",
      "size()"
     ],
     "원문 41쪽 코드: while (iter.hasNext())."
    ]
   },
   {
    "page": 42,
    "title": "구분 · GOTO 논쟁과 반복문 탈출",
    "explanation": "네 번째 단원 \"GOTO controversy and loop exits\"의 구분 쪽입니다. GOTO가 왜 문제가 되었는지, 그 대안(labeled break·continue)과 반복문 탈출 방식을 배웁니다.",
    "kind": "structure",
    "role": "구분 쪽",
    "image": "pages/pl10-42.jpg",
    "text": "GOTO controversy and loop exits\n42",
    "quiz": null
   },
   {
    "page": 43,
    "title": "GOTO와 스파게티 코드",
    "explanation": "Fortran77, BASIC 같은 초기 언어는 GOTO를 많이 썼습니다. GOTO는 흐름을 아무 곳으로나 옮길 수 있어 코드가 얽힌 스파게티 코드가 되기 쉽습니다.",
    "kind": "lesson",
    "lesson": {
     "core": [
      "초기 언어(Fortran77, BASIC)에서 GOTO를 많이 사용했다.",
      "GOTO는 레이블이 붙은 아무 문장으로나 제어를 옮긴다.",
      "GOTO를 쓰면 스파게티 코드(spaghetti code)가 되기 쉽다 — 흐름이 국수 가락처럼 얽힌다."
     ],
     "analogy": "책을 읽다가 \"37쪽으로 가시오\", 37쪽에서 \"12쪽으로 가시오\"를 반복하는 게임북과 같습니다. 몇 번만 반복해도 어떤 순서로 읽었는지 따라가기 어렵습니다.",
     "examples": [
      {
       "title": "원문 43쪽 Fortran77 코드 추적",
       "code": "      IF (X.GT.0) GOTO 10\n      IF (X.LT.0) GOTO 20\n      X = 1\n      GOTO 30\n   10 X = X + 1\n      GOTO 30\n   20 X = -X\n      GOTO 10\n   30 CONTINUE\n\nX = 3  → GOTO 10 → X = 4 → GOTO 30\nX = -2 → GOTO 20 → X = 2 → GOTO 10 → X = 3 → GOTO 30\nX = 0  → X = 1 → GOTO 30",
       "lang": "Fortran",
       "out": "X = 3 → 4,  X = -2 → 3,  X = 0 → 1",
       "note": ".GT.은 >, .LT.은 <입니다. 음수일 때는 20 → 10으로 뒤로 다시 점프해 흐름이 얽힙니다. 같은 일을 구조적으로 쓰면 if X > 0 then X := X+1 elsif X < 0 then X := -X + 1 else X := 1입니다. (원문 43쪽 풀이)",
       "error": false,
       "outLabel": "추적"
      }
     ],
     "steps": [
      "GOTO 대상 레이블을 찾는다.",
      "점프한 곳에서 다시 실행을 이어간다.",
      "각 입력 경우마다 실제 실행 순서를 적어 본다.",
      "같은 동작을 if/else로 다시 쓸 수 있는지 본다(대부분 가능)."
     ],
     "trap": [
      "CONTINUE(Fortran)는 반복을 계속하라는 뜻이 아니라 \"아무것도 하지 않는 문장\"으로, 레이블 30을 붙이는 자리입니다."
     ],
     "recap": "초기 언어(Fortran77, BASIC)는 GOTO를 많이 썼고, GOTO는 스파게티 코드를 만들기 쉽다.",
     "source": "PDF 43쪽"
    },
    "quizzes": [
     [
      "원문 43쪽 Fortran 코드에서 X = -2로 시작하면 30 CONTINUE에 도달했을 때 X는?",
      [
       "3",
       "2",
       "-1"
      ],
      "20: X = 2 → GOTO 10: X = 3 → GOTO 30.",
      [
       "20 → 10을 모두 거친 값입니다.",
       "20번 줄만 실행한 값입니다.",
       "계산이 맞지 않습니다."
      ]
     ],
     [
      "GOTO를 많이 쓸 때 생기기 쉬운 코드를 원문은 무엇이라 불렀나?",
      [
       "스파게티 코드",
       "바이트 코드",
       "데드 코드"
      ],
      "원문 43쪽: Use of GOTO can lead to spaghetti code."
     ]
    ],
    "image": "pages/pl10-43.jpg",
    "text": "The GOTO Controversy and Loop Exits\n● Gotos were used heavily in early programming languages such as\nFortran77 and BASIC\n● Example in Fortran77:\nUse of GOTO can lead to\nspaghetti code\n43",
    "quiz": [
     "원문 43쪽 Fortran 코드에서 X = -2로 시작하면 30 CONTINUE에 도달했을 때 X는?",
     [
      "3",
      "2",
      "-1"
     ],
     "20: X = 2 → GOTO 10: X = 3 → GOTO 30."
    ],
    "quizReasons": [
     "20 → 10을 모두 거친 값입니다.",
     "20번 줄만 실행한 값입니다.",
     "계산이 맞지 않습니다."
    ]
   },
   {
    "page": 44,
    "title": "GOTO 논쟁",
    "explanation": "1968년 Dijkstra가 \"GOTO 문은 해롭다\"고 주장했고, 1987년 Rubin이 \"‘GOTO는 해롭다’는 주장은 해롭다\"고 반박했습니다. 결과적으로 GOTO 사용에는 큰 제한이 생겼습니다.",
    "kind": "lesson",
    "lesson": {
     "core": [
      "\"GOTO statement considered harmful\" — Dijkstra, 1968",
      "\"‘GOTO considered harmful’ considered harmful\" — Rubin, 1987",
      "결과: GOTO 사용에 상당한 제한이 생겼다.",
      "Java는 GOTO 대신 labeled break와 labeled continue를 제공한다.",
      "Java는 goto를 예약어로 만들어(쓸 수는 없게) 두었다."
     ],
     "analogy": "\"아무 데로나 순간이동\"(GOTO)을 금지하고, 대신 \"이 건물에서 나가기\"(labeled break), \"이 층의 다음 방으로\"(labeled continue) 같은 정해진 비상구만 허용한 것과 같습니다.",
     "examples": [
      {
       "title": "Java의 goto는 예약어",
       "code": "int goto = 1;     // goto는 예약어라 변수 이름으로 쓸 수 없음",
       "lang": "Java",
       "out": "error: not a statement\nerror: ';' expected",
       "note": "goto는 예약어지만 goto 문은 없습니다. 이름으로도 못 쓰게 막아 둔 것입니다. (보충 예제, javac 21 오류 메시지)",
       "error": true,
       "outLabel": "컴파일 결과"
      }
     ],
     "steps": [
      "GOTO가 해롭다는 주장(Dijkstra 1968)과 반박(Rubin 1987)을 구분한다.",
      "결과로 GOTO에 제한이 생겼다는 점을 기억한다.",
      "Java의 대안: labeled break, labeled continue.",
      "Java에서 goto는 예약어(쓸 수 없음)."
     ],
     "trap": [
      "Java에 goto 문이 있는 것은 아닙니다. 예약어로 \"자리만 잡아 두고\" 사용은 못 하게 한 것입니다."
     ],
     "recap": "Dijkstra(1968) \"GOTO는 해롭다\", Rubin(1987) 반박. 결과: GOTO 제한. Java는 labeled break·continue로 대체하고 goto는 예약어.",
     "source": "PDF 44쪽"
    },
    "quizzes": [
     [
      "\"GOTO statement considered harmful\"을 주장한 사람과 연도는?",
      [
       "Dijkstra, 1968",
       "Rubin, 1987",
       "Knuth, 1974"
      ],
      "원문 44쪽. Rubin 1987은 반박입니다.",
      [
       "원문 그대로입니다.",
       "반박한 쪽입니다.",
       "원문에 나오지 않습니다."
      ]
     ],
     [
      "Java가 GOTO 대신 제공하는 것은?",
      [
       "labeled break와 labeled continue",
       "goto 문",
       "longjmp"
      ],
      "원문 44쪽: Java replaces GOTO with labeled break and labeled continue."
     ],
     [
      "Java에서 goto의 지위는?",
      [
       "예약어(사용할 수 없음)",
       "일반 식별자",
       "조건부로 쓸 수 있는 문장"
      ],
      "원문 44쪽: Java makes GOTO into a reserved word."
     ]
    ],
    "image": "pages/pl10-44.jpg",
    "text": "The GOTO Controversy\n● “GOTO statement considered harmful”\n— Dijkstra, 1968\n● “GOTO considered harmful’ considered harmful”\n— Rubin, 1987\n● As a result\n○\nSignificant restrictions are imposed on the use of GOTO\n○\nJava replaces GOTO with labeled break and labeled continue\n○\nJava makes GOTO into a reserved word\n44",
    "quiz": [
     "\"GOTO statement considered harmful\"을 주장한 사람과 연도는?",
     [
      "Dijkstra, 1968",
      "Rubin, 1987",
      "Knuth, 1974"
     ],
     "원문 44쪽. Rubin 1987은 반박입니다."
    ],
    "quizReasons": [
     "원문 그대로입니다.",
     "반박한 쪽입니다.",
     "원문에 나오지 않습니다."
    ]
   },
   {
    "page": 45,
    "title": "Java labeled break",
    "explanation": "labeled break는 레이블이 붙은 반복문 전체를 한 번에 빠져나옵니다. 중첩 반복문에서 값을 찾자마자 바깥 반복문까지 끝낼 때 씁니다.",
    "kind": "lesson",
    "lesson": {
     "core": [
      "반복문 앞에 레이블을 붙인다: search: for (…) { for (…) { … } }",
      "break search; → 레이블이 붙은 반복문 전체를 탈출한다.",
      "탈출하면 그 반복문 바로 다음 문장(System.out.println(\"Found it!\"))으로 간다.",
      "레이블 없는 break는 가장 안쪽 반복문만 빠져나온다."
     ],
     "analogy": "건물 안 여러 층(중첩 반복) 중 어디에 있든 \"건물 밖으로\" 비상구(break search)를 쓰면 한 번에 밖으로 나갑니다. 그냥 break는 지금 있는 방에서만 나갑니다.",
     "examples": [
      {
       "title": "5를 찾으면 즉시 종료",
       "code": "int[][] arr = new int[10][10];\narr[2][3] = 5;\nint fi = -1, fj = -1;\nsearch:\nfor (int i = 0; i < 10; i++) {\n    for (int j = 0; j < 10; j++) {\n        if (arr[i][j] == 5) {\n            fi = i; fj = j;\n            break search;\n        }\n    }\n}\nSystem.out.println(fi + \",\" + fj);",
       "lang": "Java",
       "out": "2,3",
       "note": "원문 45쪽 구조에 배열을 채우고 위치를 기록하도록 보충했습니다. (2,3)에서 찾자마자 두 반복문을 모두 끝냅니다. javac로 실행 확인.",
       "error": false
      }
     ],
     "steps": [
      "레이블(search:)이 어느 반복문에 붙어 있는지 확인한다.",
      "break search를 만나면 그 반복문 전체를 끝낸다(안쪽·바깥쪽 모두).",
      "그 반복문 다음 문장부터 실행한다."
     ],
     "trap": [
      "break search는 레이블 위치로 \"점프\"해 반복을 다시 시작하는 것이 아닙니다. 레이블이 붙은 반복문을 끝내고 그 다음으로 갑니다."
     ],
     "recap": "labeled break: break 레이블; → 레이블 붙은 반복문 전체를 탈출하고 그 다음 문장으로. 중첩 반복 탈출에 쓴다.",
     "source": "PDF 45쪽"
    },
    "quizzes": [
     [
      "break search;를 실행하면?",
      [
       "search 레이블이 붙은 반복문 전체를 빠져나간다",
       "가장 안쪽 반복문만 빠져나간다",
       "search 반복문을 처음부터 다시 시작한다"
      ],
      "원문 45쪽: label이 붙은 반복문 전체를 탈출.",
      [
       "원문 그대로입니다.",
       "레이블 없는 break입니다.",
       "재시작하지 않습니다."
      ]
     ],
     [
      "레이블 없는 break가 빠져나오는 범위는?",
      [
       "가장 안쪽 반복문(또는 switch)",
       "모든 반복문",
       "메서드 전체"
      ],
      "레이블이 없으면 자신을 둘러싼 가장 가까운 반복문(또는 switch)만 끝냅니다."
     ]
    ],
    "image": "pages/pl10-45.jpg",
    "text": "Java Labeled Break Example\n// 예: 2차원 배열에서 특정 숫자(5)를 찾으면 즉시 종료\nsearch: // Label\nfor (int i = 0; i < 10; i++) {\nfor (int j = 0; j < 10; j++) {\nif (arr[i][j] == 5) {\nbreak search; // label이 붙은 반복문 전체를 탈출\n}\n}\n}\n// break search를 만나면 바로 여기로 점프.\nSystem.out.println(\"Found it!\");\n45",
    "quiz": [
     "break search;를 실행하면?",
     [
      "search 레이블이 붙은 반복문 전체를 빠져나간다",
      "가장 안쪽 반복문만 빠져나간다",
      "search 반복문을 처음부터 다시 시작한다"
     ],
     "원문 45쪽: label이 붙은 반복문 전체를 탈출."
    ],
    "quizReasons": [
     "원문 그대로입니다.",
     "레이블 없는 break입니다.",
     "재시작하지 않습니다."
    ]
   },
   {
    "page": 46,
    "title": "Java labeled continue",
    "explanation": "labeled continue는 안쪽 반복문의 나머지를 건너뛰고, 레이블이 붙은 바깥 반복문의 다음 반복(갱신·검사)으로 갑니다.",
    "kind": "lesson",
    "lesson": {
     "core": [
      "outer: for (i …) { for (j …) { if (j == 1) continue outer; … } }",
      "continue outer: 안쪽 반복의 다음 j로 가는 것이 아니라, 바깥 반복(outer)의 다음 반복으로 간다.",
      "즉 i++(갱신) → i < 3(검사)로 이어진다.",
      "레이블 없는 continue는 가장 안쪽 반복의 다음 반복으로 간다."
     ],
     "analogy": "시험 문제지(바깥 반복)의 각 문제(i)마다 소문항(j)을 푸는데, 소문항 1에서 \"이 문제는 그만, 다음 문제로\"라고 넘어가는 것과 같습니다.",
     "examples": [
      {
       "title": "원문 46쪽 코드 실행",
       "code": "outer:\nfor (int i = 0; i < 3; i++) {\n    for (int j = 0; j < 3; j++) {\n        if (j == 1) {\n            continue outer;\n        }\n        System.out.println(\"i=\" + i + \", j=\" + j);\n    }\n}",
       "lang": "Java",
       "out": "i=0, j=0\ni=1, j=0\ni=2, j=0",
       "note": "각 i에서 j = 0만 출력되고, j = 1이 되면 바로 다음 i로 넘어갑니다. j = 2는 한 번도 실행되지 않습니다. javac로 실행 확인.",
       "error": false
      }
     ],
     "steps": [
      "continue 레이블이 어느 반복문을 가리키는지 확인한다.",
      "그 반복문의 현재 반복에서 남은 부분(안쪽 반복 포함)을 모두 건너뛴다.",
      "그 반복문의 갱신(i++)과 검사(i < 3)를 실행한다.",
      "검사가 참이면 다음 반복을 시작한다."
     ],
     "trap": [
      "continue outer를 레이블 없는 continue로 바꾸면 출력이 달라집니다: i=0,j=0 / i=0,j=2 / i=1,j=0 / i=1,j=2 / i=2,j=0 / i=2,j=2."
     ],
     "recap": "labeled continue: 레이블 붙은 바깥 반복의 다음 반복(갱신 → 검사)으로. 원문 예제 출력은 i=0~2 각각 j=0만.",
     "source": "PDF 46쪽"
    },
    "quizzes": [
     [
      "원문 46쪽 코드의 출력 줄 수는?",
      [
       "3줄",
       "6줄",
       "9줄"
      ],
      "각 i(0, 1, 2)에서 j = 0만 출력됩니다.",
      [
       "원문 코드 결과입니다.",
       "레이블 없는 continue였을 때입니다.",
       "continue가 없을 때입니다."
      ]
     ],
     [
      "continue outer;를 실행한 직후 실행되는 것은?",
      [
       "바깥 반복의 갱신(i++)과 검사",
       "안쪽 반복의 j++",
       "반복문 다음 문장"
      ],
      "원문 46쪽: 바깥쪽 루프(outer)의 다음 반복(Update/Test)으로 점프."
     ],
     [
      "continue outer를 레이블 없는 continue로 바꾸면 출력되는 줄 수는?",
      [
       "6줄",
       "3줄",
       "9줄"
      ],
      "j = 1만 건너뛰고 j = 0, 2가 출력됩니다: 3 × 2 = 6."
     ]
    ],
    "image": "pages/pl10-46.jpg",
    "text": "Java Labeled Continue Example\nouter: // 라벨\nfor (int i = 0; i < 3; i++) {\nfor (int j = 0; j < 3; j++) {\nif (j == 1) {\n// 안쪽 루프를 건너뛰는 게 아니라,\n//바깥쪽 루프(outer)의 다음 반복(Update/Test)으로 점프\ncontinue outer;\n}\nSystem.out.println(\"i=\" + i + \", j=\" + j);\n}\n}\n46",
    "quiz": [
     "원문 46쪽 코드의 출력 줄 수는?",
     [
      "3줄",
      "6줄",
      "9줄"
     ],
     "각 i(0, 1, 2)에서 j = 0만 출력됩니다."
    ],
    "quizReasons": [
     "원문 코드 결과입니다.",
     "레이블 없는 continue였을 때입니다.",
     "continue가 없을 때입니다."
    ]
   },
   {
    "page": 47,
    "title": "반복문 탈출 논쟁",
    "explanation": "반복문에서 구조화되지 않은 탈출(중간 break)이 적절한지에 대해서는 아직 논쟁이 있습니다. 출구를 하나만 두자는 쪽과, 그러면 코드가 복잡해진다는 쪽이 있습니다.",
    "kind": "lesson",
    "lesson": {
     "core": [
      "한쪽 주장: 반복문의 출구는 하나여야 한다 — 처음(while·for의 머리)이나 끝(do-while·repeat-until의 꼬리)에만.",
      "다른 쪽 주장: 그러면 어떤 상황에서는 코드가 더 복잡해진다 → break나 return으로 이른 탈출(early exit)을 지원해야 한다.",
      "현대 코딩 표준: 뒤얽힌(스파게티) 논리가 되지 않는 한 break와 return으로 일찍 빠져나오는 것을 선호한다."
     ],
     "analogy": "건물 출입구를 정문 하나로만 두면 관리가 쉽지만, 불이 났을 때는 가까운 비상구가 더 낫습니다. 비상구가 너무 많아 미로가 되지 않는 선에서 허용하자는 것이 현대의 입장입니다.",
     "examples": [
      {
       "title": "두 입장 비교",
       "code": "단일 출구     : 출구는 반복문 머리(while 조건) 또는 꼬리(do-while 조건)에만\n이른 탈출 허용 : 본문 중간에 break / return\n현대 표준     : 스파게티가 되지 않는 한 break·return 선호",
       "lang": "",
       "out": "",
       "note": "다음 두 쪽(48, 49)에서 같은 검색을 두 방식으로 비교합니다. (원문 47쪽 정리)",
       "error": false
      }
     ],
     "steps": [
      "반복문의 출구가 몇 개인지 센다.",
      "출구가 머리·꼬리에만 있으면 단일 출구다.",
      "본문 중간에 break·return이 있으면 이른 탈출이다.",
      "이른 탈출이 코드를 단순하게 하는지, 얽히게 하는지 판단한다."
     ],
     "trap": [
      "원문의 결론은 \"break는 나쁘다\"가 아닙니다. 현대 표준은 스파게티가 되지 않는 한 break·return을 선호합니다."
     ],
     "recap": "반복문 탈출 논쟁: 단일 출구(머리·꼬리) vs 이른 탈출(break·return). 현대 표준은 얽히지 않는 한 break·return 선호.",
     "source": "PDF 47쪽"
    },
    "quizzes": [
     [
      "원문에 따른 현대 코딩 표준의 입장은?",
      [
       "얽힌 논리가 되지 않는 한 break와 return으로 일찍 빠져나오는 것을 선호한다",
       "break와 return을 반복문에서 금지한다",
       "GOTO를 쓰는 것을 선호한다"
      ],
      "원문 47쪽 인용 문장입니다."
     ],
     [
      "\"단일 출구\"를 주장하는 쪽이 허용하는 출구 위치는?",
      [
       "반복문의 머리(처음) 또는 꼬리(끝)",
       "본문 어디든",
       "레이블이 붙은 곳"
      ],
      "원문 47쪽: in the beginning of the loop … or at the end of the loop."
     ]
    ],
    "image": "pages/pl10-47.jpg",
    "text": "Loop Exits\n● Still some debate on the propriety of unstructured exits from loops\n○\n○\nSome argue there should only be one exit in a loop either\n■\nin the beginning of the loop (in the head of while, for loop) or\n■\nat the end of the loop (in the footer of do-while or repeat-until\nloop)\nOthers argue that may require more complicated code for\ncertain situations\n■\nsupport early exit e.g., by using break or return\n● \"Modern coding standards favor using break and return for early exits,\nas long as this does not lead to convoluted or 'spaghetti' logic.\"\n47",
    "quiz": [
     "원문에 따른 현대 코딩 표준의 입장은?",
     [
      "얽힌 논리가 되지 않는 한 break와 return으로 일찍 빠져나오는 것을 선호한다",
      "break와 return을 반복문에서 금지한다",
      "GOTO를 쓰는 것을 선호한다"
     ],
     "원문 47쪽 인용 문장입니다."
    ]
   },
   {
    "page": 48,
    "title": "단일 출구 예제",
    "explanation": "배열에서 target을 찾는 반복을 출구 하나로만 쓰면 상태 변수(found)를 추가해야 하고, 조건식이 복잡해지며, else 블록이 강제되어 들여쓰기가 깊어집니다.",
    "kind": "lesson",
    "lesson": {
     "core": [
      "① 상태 변수(flag) found가 필요하다.",
      "② 조건식이 복잡해진다: while (i < size && !found) — 범위 검사와 \"찾았는지\" 검사.",
      "③ 찾아도 바로 나가지 못하고 상태만 바꾼다(found = true).",
      "④ else 블록이 강제된다(i++를 else에 넣어야 i가 찾은 위치에 머문다) → 들여쓰기가 깊어진다."
     ],
     "analogy": "물건을 찾았는데 바로 나가지 못하고 \"찾음\" 깃발만 올려 두고, 다음 순찰 때 문 앞에서 깃발을 확인해야 나갈 수 있는 규칙과 같습니다.",
     "examples": [
      {
       "title": "단일 출구 검색(원문 48쪽, C로 실행 가능하게)",
       "code": "#include <stdio.h>\n#include <stdbool.h>\nint main(void) {\n    int list[] = {4, 7, 9, 7};\n    int size = 4, target = 7;\n    bool found = false;\n    int i = 0;\n    while (i < size && !found) {\n        if (list[i] == target)\n            found = true;\n        else\n            i++;\n    }\n    printf(\"found=%d i=%d\\n\", found, i);\n    return 0;\n}",
       "lang": "C",
       "out": "found=1 i=1",
       "note": "원문은 boolean found를 썼지만 C에는 boolean 타입이 없어 <stdbool.h>의 bool로 바꿨습니다(검토 메모). 처음 나온 7의 위치 1에서 멈춥니다. gcc로 실행 확인.",
       "error": false
      }
     ],
     "steps": [
      "found = false, i = 0으로 시작한다.",
      "조건 i < size && !found를 검사한다.",
      "찾으면 found = true만 하고, 다음 조건 검사에서 !found가 거짓이 되어 끝난다.",
      "못 찾으면 else에서 i++."
     ],
     "trap": [
      "i++를 else 밖으로 빼면 찾은 뒤에도 i가 1 증가해 찾은 위치가 틀어집니다. 그래서 else가 \"강제\"됩니다."
     ],
     "recap": "단일 출구로 쓰면: 상태 변수 추가, 조건식 복잡, 찾아도 바로 못 나감, else 강제(들여쓰기 깊어짐).",
     "source": "PDF 48쪽"
    },
    "quizzes": [
     [
      "원문 48쪽이 지적한 단일 출구 방식의 단점이 아닌 것은?",
      [
       "반복이 무한히 계속된다",
       "상태 변수(flag)가 필요하다",
       "조건식이 복잡해진다"
      ],
      "원문의 단점: flag 추가, 조건식 복잡, 바로 못 나감, else 강제. 무한 반복은 아닙니다."
     ],
     [
      "위 예제(list = {4, 7, 9, 7}, target = 7)가 끝난 뒤 i는?",
      [
       "1",
       "3",
       "4"
      ],
      "처음 7을 찾은 위치 1에서 found = true가 되고 i는 늘지 않습니다."
     ]
    ],
    "review": {
     "original": "원문 48쪽 제목 \"Single Exit Example in C\", 코드 boolean found = false;",
     "checked": "C에는 boolean이라는 타입이 없습니다. C99부터 <stdbool.h>를 넣으면 bool, true, false를 쓸 수 있습니다(또는 int found = 0;). 원문 코드는 개념 설명용으로 보고, 실행할 때는 bool로 바꾸세요.",
     "label": "코드 확인",
     "ask": "필요하면 강의에서 확인하세요."
    },
    "image": "pages/pl10-48.jpg",
    "text": "Single Exit Example in C\n// [단점] 코드가 복잡해짐\n// 1. 상태 변수(Flag) 추가 필요\nboolean found = false;\nint i = 0;\n// 2. 조건식이 복잡해짐 (범위 체크 AND 찾았는지 체크)\nwhile (i < size && !found) {\nif (list[i] == target) {\nfound = true; // 3. 바로 못 나가고 상태만 변경\n} else {\ni++; // 4. else 블록 강제 (들여쓰기 깊어짐)\n}\n}\n48",
    "quiz": [
     "원문 48쪽이 지적한 단일 출구 방식의 단점이 아닌 것은?",
     [
      "반복이 무한히 계속된다",
      "상태 변수(flag)가 필요하다",
      "조건식이 복잡해진다"
     ],
     "원문의 단점: flag 추가, 조건식 복잡, 바로 못 나감, else 강제. 무한 반복은 아닙니다."
    ]
   },
   {
    "page": 49,
    "title": "break로 탈출하는 예제",
    "explanation": "같은 검색을 break로 쓰면 상태 변수가 필요 없고 조건식도 단순해집니다. 찾으면 바로 나갑니다.",
    "kind": "lesson",
    "lesson": {
     "core": [
      "for (int i = 0; i < size; i++) { if (list[i] == target) break; }",
      "찾으면 바로 나간다(Simple).",
      "상태 변수, 복잡한 조건식, 강제 else가 모두 사라진다.",
      "원문의 평가: 깔끔하고 직관적이다."
     ],
     "analogy": "물건을 찾으면 깃발을 올릴 필요 없이 가까운 비상구로 바로 나가는 방식입니다.",
     "examples": [
      {
       "title": "break로 쓰고 위치까지 얻기",
       "code": "int list[] = {4, 7, 9, 7};\nint size = 4, target = 7;\nint i;                          /* 반복 뒤에도 쓰려고 밖에서 선언 */\nfor (i = 0; i < size; i++) {\n    if (list[i] == target)\n        break;\n}\nif (i < size) printf(\"found at %d\\n\", i);\nelse          printf(\"not found\\n\");",
       "lang": "C",
       "out": "found at 1",
       "note": "원문 49쪽 코드는 i를 for 안에서 선언해 반복 뒤에 위치를 쓸 수 없습니다. 위치가 필요하면 i를 밖에서 선언하고, 반복 뒤 i < size로 찾았는지 판단합니다(40쪽 \"break 후 제어 변수 유효함\"). (보충 예제, gcc로 실행 확인)",
       "error": false
      }
     ],
     "steps": [
      "반복하며 조건을 검사한다.",
      "찾으면 break로 즉시 반복을 끝낸다.",
      "반복 뒤 i < size이면 찾은 것, i == size이면 끝까지 못 찾은 것이다."
     ],
     "trap": [
      "for (int i = 0; …) 안에서 선언한 i는 반복 뒤에 쓸 수 없습니다. 찾은 위치가 필요하면 밖에서 선언하세요."
     ],
     "recap": "break 방식: 찾으면 바로 탈출 → 상태 변수·복잡한 조건·강제 else가 없다. 깔끔하고 직관적.",
     "source": "PDF 49쪽"
    },
    "quizzes": [
     [
      "break로 검색을 쓰면 단일 출구 방식과 비교해 사라지는 것은?",
      [
       "상태 변수(found)",
       "반복 조건 i < size",
       "배열 접근 list[i]"
      ],
      "원문 49쪽: 찾으면 바로 나감 — flag가 필요 없습니다."
     ],
     [
      "int i; for (i = 0; i < size; i++) if (list[i] == target) break; 이후 i == size라면?",
      [
       "target을 찾지 못했다",
       "target이 마지막 원소다",
       "target이 첫 원소다"
      ],
      "break 없이 끝까지 돌면 i는 size가 됩니다."
     ]
    ],
    "image": "pages/pl10-49.jpg",
    "text": "Exit with break Example in C\n// [장점] 깔끔하고 직관적\nfor (int i = 0; i < size; i++) {\nif (list[i] == target) {\nbreak; // 찾으면 바로 나감 (Simple)\n}\n}\n49",
    "quiz": [
     "break로 검색을 쓰면 단일 출구 방식과 비교해 사라지는 것은?",
     [
      "상태 변수(found)",
      "반복 조건 i < size",
      "배열 접근 list[i]"
     ],
     "원문 49쪽: 찾으면 바로 나감 — flag가 필요 없습니다."
    ]
   },
   {
    "page": 50,
    "title": "구분 · 예외 처리",
    "explanation": "마지막 단원 \"Exception handling\"의 구분 쪽입니다. 예외가 무엇인지, 예외 처리가 없으면 어떻게 하는지, 예외의 발생·전파·처리 후 흐름(재개 모델 vs 종료 모델)을 배웁니다.",
    "kind": "structure",
    "role": "구분 쪽",
    "image": "pages/pl10-50.jpg",
    "text": "Exception handling\n50",
    "quiz": null
   },
   {
    "page": 51,
    "title": "예외 메커니즘",
    "explanation": "예외(exception)는 비정상적인 계산 상태로, 의미 제약을 어긴 것입니다(컴파일되는 코드의 구문 오류가 아님). 예외 처리의 목적은 견고한 프로그램을 만드는 것이고, 핵심은 비정상 상황을 정상 상황과 분리하는 것입니다.",
    "kind": "lesson",
    "lesson": {
     "core": [
      "예외 = 비정상적인 계산 상태(의미 제약 위반). 컴파일된 코드의 구문 오류가 아니다.",
      "예: 배열 범위 밖의 첨자, 0으로 나누기 등.",
      "목적: 견고한(robust) 프로그램 개발을 지원한다.",
      "본질: 비정상 상황을 정상 상황과 분리한다.",
      "문법적으로 필요한 것: ① 예외를 일으키는 수단(throw, raise) ② 예외를 처리하는 수단(try-catch, handler)."
     ],
     "analogy": "공연 진행표(정상 흐름)와 비상 대응 매뉴얼(예외 처리)을 따로 두는 것과 같습니다. 진행표에 \"만약 정전이면…\"을 줄마다 끼워 넣지 않고, 사고가 나면 매뉴얼로 넘어갑니다.",
     "examples": [
      {
       "title": "예외인 것과 아닌 것",
       "code": "int a[3]; a[5] = 1;      → 예외(실행 중 범위 위반) — Java: ArrayIndexOutOfBoundsException\nx = 10 / 0;              → 예외(0으로 나누기)     — Java: ArithmeticException\nint x = ;                → 예외 아님: 구문 오류라 애초에 컴파일되지 않음",
       "lang": "",
       "out": "",
       "note": "예외는 \"컴파일은 되었지만 실행 중 의미 규칙을 어긴 상태\"입니다. (보충 예제)",
       "error": false
      }
     ],
     "steps": [
      "오류가 컴파일 시간에 잡히는지(구문 오류) 실행 중에 생기는지 구분한다.",
      "실행 중 의미 제약 위반이면 예외다.",
      "예외를 일으키는 문법(throw/raise)과 처리하는 문법(try-catch/handler)을 확인한다."
     ],
     "trap": [
      "구문 오류(syntax error)는 예외가 아닙니다. 원문: not a syntax error in compiled code."
     ],
     "recap": "예외 = 실행 중 비정상 계산 상태(의미 제약 위반, 구문 오류 아님). 목적: 견고한 프로그램. 비정상과 정상 분리. 발생(throw/raise) + 처리(try-catch/handler).",
     "source": "PDF 51쪽"
    },
    "quizzes": [
     [
      "원문에 따르면 예외(exception)가 아닌 것은?",
      [
       "컴파일되지 않는 구문 오류",
       "배열 범위 밖의 첨자",
       "0으로 나누기"
      ],
      "원문 51쪽: violation of semantic constraints; not a syntax error in compiled code.",
      [
       "구문 오류는 예외가 아닙니다.",
       "원문이 든 예외의 예입니다.",
       "원문이 든 예외의 예입니다."
      ]
     ],
     [
      "예외 처리의 본질로 원문이 든 것은?",
      [
       "비정상 상황을 정상 상황과 분리하는 것",
       "모든 오류를 컴파일 시간에 잡는 것",
       "프로그램을 빠르게 만드는 것"
      ],
      "원문 51쪽: Separate abnormal situation from normal situation."
     ],
     [
      "예외를 처리하는 문법 수단의 예는?",
      [
       "try-catch, handler",
       "throw, raise",
       "goto, label"
      ],
      "throw, raise는 예외를 일으키는 수단입니다(원문 51쪽)."
     ]
    ],
    "image": "pages/pl10-51.jpg",
    "text": "Exception Mechanism\n● Exception\nabnormal computation state (violation of semantic constraints;\nnot a syntax error in compiled code)\n○ e.g., index outside the bound of an array, divide by 0, etc\n● Objective\n○ to support development of robust programs\n● Essentially,\n○ Separate abnormal situation from normal situation\n● Syntactically,\n○ Means to raise an exceptional condition (throw, raise)\n○ Means to handle an exceptional condition (try-catch, handler)\n○\n51",
    "quiz": [
     "원문에 따르면 예외(exception)가 아닌 것은?",
     [
      "컴파일되지 않는 구문 오류",
      "배열 범위 밖의 첨자",
      "0으로 나누기"
     ],
     "원문 51쪽: violation of semantic constraints; not a syntax error in compiled code."
    ],
    "quizReasons": [
     "구문 오류는 예외가 아닙니다.",
     "원문이 든 예외의 예입니다.",
     "원문이 든 예외의 예입니다."
    ]
   },
   {
    "page": 52,
    "title": "예외 처리 시나리오",
    "explanation": "정상 흐름 중에 특이한 사건(unusual event)이 생기면 예외가 발생(raise/throw)하고, 제어가 처리기(handler)로 넘어갑니다. 처리가 끝나면 다시 흐름이 이어집니다.",
    "kind": "lesson",
    "lesson": {
     "core": [
      "정상 제어 흐름(normal control flow)이 진행된다.",
      "특이한 사건이 생기면 예외를 일으킨다(raise or throw).",
      "예외는 처리기(handler)로 전달된다.",
      "처리기가 실행된 뒤 제어가 다시 프로그램 흐름으로 돌아온다(어디로 돌아오는지는 60쪽의 재개·종료 모델)."
     ],
     "analogy": "공연 중 사고(특이한 사건)가 나면 무대 감독에게 알리고(throw), 감독(handler)이 수습한 뒤 공연이 이어집니다.",
     "examples": [
      {
       "title": "그림의 흐름을 Java로",
       "code": "try {\n    int x = 10 / 0;          // unusual event → throw\n} catch (ArithmeticException e) {\n    System.out.println(\"handler\");   // handler\n}\nSystem.out.println(\"continue\");      // 흐름 계속",
       "lang": "Java",
       "out": "handler\ncontinue",
       "note": "원문 52쪽 그림의 정상 흐름 → 사건 → 예외 → 처리기 → 다시 흐름을 코드로 옮겼습니다. (보충 예제)",
       "error": false
      }
     ],
     "steps": [
      "정상 흐름을 따라 실행한다.",
      "특이한 사건에서 예외가 발생한다.",
      "그 예외를 처리할 처리기로 제어가 넘어간다.",
      "처리기 실행 후 흐름이 계속된다."
     ],
     "trap": [
      "그림의 화살표가 \"사건이 일어난 바로 그 자리\"로 돌아가는 것처럼 보여도, Java·C++·Python은 사건 다음 줄이 아니라 처리기 다음으로 이어집니다(종료 모델, 60쪽)."
     ],
     "recap": "예외 처리 시나리오: 정상 흐름 → 특이한 사건 → 예외 발생(raise/throw) → 처리기(handler) → 흐름 계속.",
     "source": "PDF 52쪽"
    },
    "quizzes": [
     [
      "원문 52쪽 그림에서 특이한 사건(unusual event) 다음 단계는?",
      [
       "예외를 일으킨다(raise or throw)",
       "프로그램을 다시 컴파일한다",
       "처리기를 정의한다"
      ],
      "그림: unusual event → raise or throw → exception → handler."
     ],
     [
      "예외가 발생하면 제어가 넘어가는 곳은?",
      [
       "처리기(handler)",
       "프로그램 시작 지점",
       "다음 반복"
      ],
      "원문 52쪽 그림."
     ]
    ],
    "image": "pages/pl10-52.jpg",
    "text": "Exception Handling Scenario\nnormal control flow\nexception\nraise or throw\nunsusal\nevent\nhandler\n52",
    "quiz": [
     "원문 52쪽 그림에서 특이한 사건(unusual event) 다음 단계는?",
     [
      "예외를 일으킨다(raise or throw)",
      "프로그램을 다시 컴파일한다",
      "처리기를 정의한다"
     ],
     "그림: unusual event → raise or throw → exception → handler."
    ]
   },
   {
    "page": 53,
    "title": "언어가 예외 처리를 지원하지 않으면",
    "explanation": "예외 처리 기능이 없는 언어(예: C)에서는 세 가지 방법을 씁니다. 미리 검사하기, 반환 코드·상태 플래그로 알리기, 별도의 오류 처리 프로시저 호출하기입니다.",
    "kind": "lesson",
    "lesson": {
     "core": [
      "Look Before You Leap(사전 검사): 오류가 나기 전에 예외 조건을 찾아야 한다. 예: if (b == 0) printf(\"Error\"); else result = a / b;",
      "Return Code / Status Flags(반환 코드): 프로시저에서 오류가 나면 오류 상태를 호출자에게 돌려준다. 예: fopen이 NULL을 돌려주면 호출자가 검사.",
      "Error Handler Procedure(오류 처리 프로시저): 별도의 예외 처리 프로시저를 만들어 호출한다. 예: on_error(\"작업 실패\")가 메시지 출력 후 exit(1)."
     ],
     "analogy": "보험이 없는 사람은 ① 위험한 일을 하기 전에 미리 확인하고 ② 문제가 생기면 쪽지(반환 코드)로 알리고 ③ 정해진 수습 담당자(오류 처리 함수)를 부르는 방법으로 버팁니다.",
     "examples": [
      {
       "title": "반환 코드 방식(원문 53쪽)",
       "code": "#include <stdio.h>\nint main(void) {\n    FILE *fp = fopen(\"no_such_file.txt\", \"r\");\n    if (fp == NULL) {               /* 호출자가 반환값을 검사해야 함 */\n        perror(\"File open failed\");\n        return 1;\n    }\n    fclose(fp);\n    return 0;\n}",
       "lang": "C",
       "out": "File open failed: No such file or directory",
       "note": "fopen은 실패하면 예외를 던지지 않고 NULL을 돌려줍니다. 호출자가 검사를 빠뜨리면 오류가 조용히 지나갑니다. (원문 코드를 실행 가능하게 보충, gcc로 확인)",
       "error": false
      }
     ],
     "steps": [
      "오류가 날 수 있는 연산 앞에 검사를 둘 수 있는지 본다(사전 검사).",
      "함수가 오류를 반환값으로 알리는지 본다(반환 코드) → 호출자마다 검사가 필요하다.",
      "공통 오류 처리 함수를 두고 호출할 수 있다(오류 처리 프로시저)."
     ],
     "trap": [
      "반환 코드 방식은 호출자가 검사를 잊으면 오류가 그대로 묻힙니다. 예외 메커니즘은 처리하지 않으면 전파되어 결국 드러납니다(59쪽)."
     ],
     "recap": "예외 처리가 없으면: ① 사전 검사(Look Before You Leap) ② 반환 코드·상태 플래그 ③ 오류 처리 프로시저 호출.",
     "source": "PDF 53쪽"
    },
    "quizzes": [
     [
      "fopen이 실패하면 NULL을 돌려주고 호출자가 검사하는 방식은?",
      [
       "반환 코드(Return Code / Status Flags)",
       "사전 검사(Look Before You Leap)",
       "예외 전파"
      ],
      "원문 53쪽: Caller should check the return value.",
      [
       "원문 그대로입니다.",
       "오류 전에 조건을 검사하는 방식입니다.",
       "예외 메커니즘의 기능입니다."
      ]
     ],
     [
      "if (b == 0) { 오류 출력 } else result = a / b; 는 어떤 방식인가?",
      [
       "사전 검사(Look Before You Leap)",
       "반환 코드",
       "오류 처리 프로시저"
      ],
      "나누기 전에 예외 조건(b == 0)을 먼저 찾습니다."
     ],
     [
      "원문이 예외 처리 미지원 언어의 대안으로 들지 않은 것은?",
      [
       "try-catch 블록",
       "오류 처리 프로시저",
       "반환 코드·상태 플래그"
      ],
      "try-catch는 예외 처리를 지원하는 언어의 문법입니다."
     ]
    ],
    "image": "pages/pl10-53.jpg",
    "text": "What if Exception Handling is not supported in language?\n● Look Before You Leap (사전검사)\n○\nException conditions have to be\nfound before an error\n● Return Code/ Status Flags\n○\nif the error occurs in a procedure,\none could pass an error condition\nback to the caller\n● Error Handler Procedure\n○\nCan also create a separate\nexception-handling procedure to\ncall\nif (b == 0) {\nprintf(\"Error: divide by 0.\\n\");\n} else {\nresult = a / b;\n}\nFILE *fp = fopen(\"data.txt\", \"r\");\n//Caller should check the return value\nif (fp == NULL) { // error handling logic\nperror(\"File open failed\");\n}\nvoid on_error(char *msg) {\nprintf(\"치명적 오류 발생: %s\\n\", msg);\nexit(1); }\nvoid do_work() {\nif (something_wrong) {\non_error(\"작업 실패\");\n// 별도 프로시저 호출 }\n}\n53",
    "quiz": [
     "fopen이 실패하면 NULL을 돌려주고 호출자가 검사하는 방식은?",
     [
      "반환 코드(Return Code / Status Flags)",
      "사전 검사(Look Before You Leap)",
      "예외 전파"
     ],
     "원문 53쪽: Caller should check the return value."
    ],
    "quizReasons": [
     "원문 그대로입니다.",
     "오류 전에 조건을 검사하는 방식입니다.",
     "예외 메커니즘의 기능입니다."
    ]
   },
   {
    "page": 54,
    "title": "예외가 없을 때와 있을 때",
    "explanation": "예외가 없으면 함수를 부를 때마다 반환 코드를 검사하는 if가 반복되고 중첩됩니다. 예외가 있으면 try 안에는 정상 로직만 쓰고, 오류 처리는 catch 한곳에 모읍니다.",
    "kind": "lesson",
    "lesson": {
     "core": [
      "예외 없는 C: result = do_something(); if (result == ERROR_CODE) handle_error(); else { result2 = do_next_thing(); if (result2 == ERROR_CODE) … } — 검사가 계속 반복·중첩된다.",
      "예외 있는 Java: try { do_something(); do_next_thing(); } catch (Exception e) { handle_error(); }",
      "try 블록: 정상 상황(Normal Situation)만 계속 작성 — 흐름이 끊기지 않는다.",
      "catch 블록: 비정상 상황(Abnormal Situation) — 오류 처리는 여기서만 담당."
     ],
     "analogy": "요리 레시피 줄마다 \"불이 나면…\"을 끼워 넣는 것(예외 없음)과, 레시피는 깔끔하게 쓰고 맨 뒤에 \"화재 시 대처법\"을 한 번만 적는 것(예외 있음)의 차이입니다.",
     "examples": [
      {
       "title": "단계가 늘어날 때 비교",
       "code": "/* 예외 없이 (C) */\nif (step1() == ERR) handle();\nelse if (step2() == ERR) handle();\nelse if (step3() == ERR) handle();\n\n// 예외로 (Java)\ntry {\n    step1();\n    step2();\n    step3();\n} catch (StepException e) {\n    handle();\n}",
       "lang": "C / Java",
       "out": "",
       "note": "단계가 늘어도 try 안은 정상 흐름만 나열되고, 처리는 catch 한곳입니다. (보충 예제)",
       "error": false
      }
     ],
     "steps": [
      "정상 흐름의 단계들을 나열한다.",
      "예외가 없으면 각 단계 뒤에 반환값 검사를 붙인다.",
      "예외가 있으면 단계들을 try에 넣고, 실패는 각 단계가 throw한다.",
      "catch에서 오류를 한 번에 처리한다."
     ],
     "trap": [
      "예외를 쓴다고 오류 처리가 없어지는 것은 아닙니다. 처리 코드를 정상 흐름에서 떼어 한곳에 모으는 것입니다."
     ],
     "recap": "예외 없음: 반환 코드 검사가 반복·중첩. 예외 있음: try에 정상 로직만, catch에 오류 처리를 모음.",
     "source": "PDF 54쪽"
    },
    "quizzes": [
     [
      "원문 54쪽에서 예외를 쓰는 Java 코드의 try 블록에 쓰는 것은?",
      [
       "정상 상황의 로직만",
       "오류 처리 코드만",
       "반환 코드 검사"
      ],
      "원문 54쪽: [Normal Situation] 정상적인 로직만 계속 작성."
     ],
     [
      "예외 없이 반환 코드로 처리할 때의 문제로 원문이 보여 준 것은?",
      [
       "검사 코드가 계속 반복되고 중첩된다",
       "컴파일이 되지 않는다",
       "오류를 감지할 수 없다"
      ],
      "원문 54쪽: // 계속 반복됨."
     ]
    ],
    "image": "pages/pl10-54.jpg",
    "text": "Without/With Exception Examples\n● Without exception in C\n● With exception in Java\nresult = do_something();\nif (result == ERROR_CODE) {\nhandle_error();\n} else {\nresult2 =\ndo_next_thing();\nif (result2 ==\nERROR_CODE) {\n...\n} // 계속 반복됨\n}\ntry {\n// [Normal Situation]\n// 정상적인 로직만 계속 작성\n(흐름이 끊기지 않음)\ndo_something();\ndo_next_thing();\n} catch (Exception e) {\n// [Abnormal Situation]\n// 에러 처리는 여기서만 담당\nhandle_error();\n}\n54",
    "quiz": [
     "원문 54쪽에서 예외를 쓰는 Java 코드의 try 블록에 쓰는 것은?",
     [
      "정상 상황의 로직만",
      "오류 처리 코드만",
      "반환 코드 검사"
     ],
     "원문 54쪽: [Normal Situation] 정상적인 로직만 계속 작성."
    ]
   },
   {
    "page": 55,
    "title": "예외의 성질: 암묵적·선점적 제어 구조",
    "explanation": "예외는 두 가지 특별한 제어 구조 성질을 가집니다. 제어 이동이 설정되는 곳과 실제로 일어나는 곳이 다르고(암묵적), 정상 흐름을 중단시키고 끼어듭니다(선점적).",
    "kind": "lesson",
    "lesson": {
     "core": [
      "암묵적 제어 구조(Implicit): 제어 이동이 설정되는 지점과 실제 이동이 일어나는 지점이 다르다. 예: 처리기(catch)는 미리 위쪽에 설정되고, 이동은 나중에 throw한 곳에서 일어난다.",
      "선점적 제어 구조(Preemptive): 예외적인 경우를 처리하기 위해 정상 프로그램 흐름이 중단된다."
     ],
     "analogy": "비상벨과 같습니다. 비상구(처리기)는 건물을 지을 때 미리 정해 두고(설정), 실제로 대피하는 일(이동)은 불이 난 순간 그 자리에서 일어납니다(암묵적). 비상벨이 울리면 하던 일을 멈추고 대피합니다(선점적).",
     "examples": [
      {
       "title": "설정 지점과 이동 지점이 다르다",
       "code": "void manager() {\n    try {                  // ① 처리기 설정 (여기)\n        load();\n    } catch (IOException e) { ... }\n}\nvoid read() throws IOException {\n    throw new IOException();   // ② 실제 이동은 여기서 발생\n}",
       "lang": "Java",
       "out": "",
       "note": "catch는 manager에 있고, throw는 두 단계 아래 read에 있습니다. if·while처럼 이동할 곳이 바로 보이지 않아 \"암묵적\"입니다. (보충 예제)",
       "error": false
      }
     ],
     "steps": [
      "처리기가 어디서 설정되었는지(try-catch 위치) 찾는다.",
      "예외가 실제로 어디서 발생하는지(throw 위치) 찾는다.",
      "두 위치가 다르다 → 암묵적.",
      "예외가 발생하면 정상 흐름이 그 자리에서 중단된다 → 선점적."
     ],
     "trap": [
      "\"암묵적\"과 \"선점적\"을 바꿔 외우기 쉽습니다. 암묵적 = 설정 위치 ≠ 이동 위치, 선점적 = 정상 흐름을 끊고 끼어듦."
     ],
     "recap": "예외의 성질: 암묵적(제어 이동의 설정 지점 ≠ 실제 이동 지점), 선점적(정상 흐름을 중단하고 예외 처리).",
     "source": "PDF 55쪽"
    },
    "quizzes": [
     [
      "\"제어 이동이 설정되는 지점과 실제 이동이 일어나는 지점이 다르다\"는 예외의 성질은?",
      [
       "암묵적 제어 구조(Implicit)",
       "선점적 제어 구조(Preemptive)",
       "비결정적 제어 구조"
      ],
      "원문 55쪽.",
      [
       "원문 그대로입니다.",
       "정상 흐름 중단에 대한 성질입니다.",
       "원문에 없는 성질입니다."
      ]
     ],
     [
      "\"예외를 처리하기 위해 정상 프로그램 흐름이 중단된다\"는 성질은?",
      [
       "선점적 제어 구조(Preemptive)",
       "암묵적 제어 구조(Implicit)",
       "재개 모델"
      ],
      "원문 55쪽: The normal program control is interrupted."
     ]
    ],
    "image": "pages/pl10-55.jpg",
    "text": "Properties of Exceptions\n● Properties of exceptions\n○\nImplicit Control Structure: The transfer is set up at a different\npoint than where the actual transfer takes place\n○\nPreemptive Control Structure: The normal program control is\ninterrupted to handle exceptional cases\n55",
    "quiz": [
     "\"제어 이동이 설정되는 지점과 실제 이동이 일어나는 지점이 다르다\"는 예외의 성질은?",
     [
      "암묵적 제어 구조(Implicit)",
      "선점적 제어 구조(Preemptive)",
      "비결정적 제어 구조"
     ],
     "원문 55쪽."
    ],
    "quizReasons": [
     "원문 그대로입니다.",
     "정상 흐름 중단에 대한 성질입니다.",
     "원문에 없는 성질입니다."
    ]
   },
   {
    "page": 56,
    "title": "예외의 종류: 비동기·동기",
    "explanation": "예외는 프로그램 밖의 문제로 생기는 비동기 예외와, 프로그램의 동작에 직접 반응해 생기는 동기 예외로 나뉩니다.",
    "kind": "lesson",
    "lesson": {
     "core": [
      "비동기 예외(Asynchronous, 외부 문제): 운영체제가 문제를 감지해 프로그램을 끝내야 할 때. 예: 하드웨어 장치 고장(디스크 읽기 오류), 통신 문제.",
      "동기 예외(Synchronous, 내부 프로그램 결함): 프로그램의 동작에 직접 반응해 발생.",
      "동기 예외의 예: 파일 열기 실패, 0으로 나누기, 범위 밖 첨자, 메모리 할당 실패(new)."
     ],
     "analogy": "비동기 예외는 \"수업 중 갑자기 정전\"(외부 사건, 언제 올지 모름), 동기 예외는 \"내가 계산을 잘못해 틀린 답\"(내 행동의 직접 결과)입니다.",
     "examples": [
      {
       "title": "분류해 보기",
       "code": "디스크 읽기 하드웨어 오류   → 비동기 (외부 문제)\n네트워크 통신 장애         → 비동기 (외부 문제)\n10 / 0                    → 동기 (프로그램 동작의 직접 결과)\na[100] (크기 10 배열)      → 동기\nnew로 메모리 할당 실패      → 동기 (원문 분류)",
       "lang": "",
       "out": "",
       "note": "원문 56쪽 분류를 정리했습니다. 메모리 할당 실패는 프로그램의 new 호출에 대한 직접 반응이므로 동기 예외로 분류됩니다.",
       "error": false
      }
     ],
     "steps": [
      "예외의 원인이 프로그램 밖(하드웨어, OS, 통신)인지 본다 → 비동기.",
      "프로그램의 특정 연산(나누기, 첨자, 파일 열기, new)에 대한 직접 반응인지 본다 → 동기."
     ],
     "trap": [
      "파일 열기 실패는 디스크와 관련 있어도 \"프로그램이 fopen을 호출한 결과\"이므로 동기 예외입니다(원문 분류)."
     ],
     "recap": "비동기 예외 = 외부 문제(하드웨어 고장, 통신 문제, OS가 감지). 동기 예외 = 프로그램 동작의 직접 결과(파일 열기 실패, 0 나누기, 범위 초과, new 실패).",
     "source": "PDF 56쪽"
    },
    "quizzes": [
     [
      "원문에서 동기(synchronous) 예외의 예가 아닌 것은?",
      [
       "하드웨어 장치 고장(디스크 읽기 오류)",
       "0으로 나누기",
       "메모리 할당 실패(new)"
      ],
      "하드웨어 고장은 비동기 예외입니다(원문 56쪽).",
      [
       "비동기 예외입니다.",
       "동기 예외입니다.",
       "동기 예외입니다."
      ]
     ],
     [
      "비동기 예외를 원문은 무엇이라고 설명했나?",
      [
       "운영체제가 문제를 감지해 프로그램을 끝내야 하는 외부 문제",
       "프로그램 동작에 직접 반응해 생기는 내부 결함",
       "컴파일 시간 오류"
      ],
      "원문 56쪽: Asynchronous Exceptions (external problem)."
     ],
     [
      "파일 열기 실패는 어떤 예외로 분류되는가?",
      [
       "동기 예외",
       "비동기 예외",
       "예외가 아님"
      ],
      "원문 56쪽: file-open failure는 synchronous의 예입니다."
     ]
    ],
    "image": "pages/pl10-56.jpg",
    "text": "Kinds of Exceptions\n● Kinds of Exceptions\n○\nAsynchronous Exceptions (external problem)\n■\nWhen the underlying operating system detects a problem and\nneeds to terminate a program\n●\n○\nPossible problems: hardware device failure (e.g., disk\nread errors), communication problem\nSynchronous Exceptions (internal program fault)\n■\nOccur in direct response to actions by the program\n■\ne.g., file-open failure, divide-by-zero, index out of bound,\nmemory allocation failure (new)\n56",
    "quiz": [
     "원문에서 동기(synchronous) 예외의 예가 아닌 것은?",
     [
      "하드웨어 장치 고장(디스크 읽기 오류)",
      "0으로 나누기",
      "메모리 할당 실패(new)"
     ],
     "하드웨어 고장은 비동기 예외입니다(원문 56쪽)."
    ],
    "quizReasons": [
     "비동기 예외입니다.",
     "동기 예외입니다.",
     "동기 예외입니다."
    ]
   },
   {
    "page": 57,
    "title": "언어별 예외의 표현",
    "explanation": "예외는 보통 미리 정의되었거나 사용자가 정의한 데이터 객체로 표현됩니다. 함수형 언어에서는 값, 구조적·객체 지향 언어에서는 구조 타입의 변수나 객체입니다.",
    "kind": "lesson",
    "lesson": {
     "core": [
      "예외는 보통 데이터 객체로 표현된다(미리 정의 또는 사용자 정의).",
      "함수형 언어: 값(value).",
      "구조적·객체 지향 언어: 구조 타입의 변수나 객체.",
      "ML·Ada(일급 값): exception Trouble; exception Big_Trouble; — 사용자 정의 예외.",
      "C++: struct Trouble {} trouble; struct Big_Trouble {} big_trouble; — 구조체 객체를 예외로 쓴다. 필드를 넣어 정보를 담을 수 있다: struct Trouble { string error_message; int wrong_value; } trouble;"
     ],
     "analogy": "예외는 \"사고 신고서\"입니다. 어떤 언어는 신고서 종류의 이름만 있고(ML·Ada), 어떤 언어는 신고서에 내용 칸(메시지, 잘못된 값)까지 둡니다(C++ 구조체).",
     "examples": [
      {
       "title": "C++: 정보를 담은 예외 객체",
       "code": "#include <iostream>\n#include <string>\nstruct Trouble {\n    std::string error_message;\n    int wrong_value;\n};\nint main() {\n    try {\n        throw Trouble{\"value too big\", 120};\n    } catch (Trouble t) {\n        std::cout << t.error_message << \" \" << t.wrong_value << \"\\n\";\n    }\n}",
       "lang": "C++",
       "out": "value too big 120",
       "note": "원문 57쪽 struct Trouble에 실제 throw/catch를 붙였습니다. 예외 객체의 필드로 오류 정보를 전달합니다. (보충 예제, g++로 실행 확인)",
       "error": false
      }
     ],
     "steps": [
      "언어가 예외를 무엇으로 표현하는지 본다(값 / 객체).",
      "ML·Ada: exception 이름; 으로 선언.",
      "C++: 아무 타입이나 throw 가능 — 보통 구조체·클래스 객체.",
      "필드를 두면 처리기에 오류 정보를 넘길 수 있다."
     ],
     "trap": [
      "원문의 C++ 예 struct Trouble {} trouble;은 타입 Trouble과 그 변수 trouble을 동시에 선언한 것입니다."
     ],
     "recap": "예외 표현: 함수형 언어는 값, 구조적·OO 언어는 구조 타입의 변수·객체. ML·Ada: exception Trouble; C++: struct 객체(필드로 정보 전달).",
     "source": "PDF 57쪽"
    },
    "quizzes": [
     [
      "원문에 따르면 함수형 언어에서 예외는 보통 무엇으로 표현되는가?",
      [
       "값(value)",
       "구조 타입의 객체",
       "goto 레이블"
      ],
      "원문 57쪽: In a functional language: a value."
     ],
     [
      "ML·Ada에서 사용자 정의 예외를 선언하는 형태는?",
      [
       "exception Trouble;",
       "struct Trouble {} trouble;",
       "class Trouble extends Exception {}"
      ],
      "원문 57쪽 Example in ML or Ada. 두 번째는 C++, 세 번째는 Java 형태입니다.",
      [
       "원문 그대로입니다.",
       "C++ 형태입니다.",
       "Java 형태입니다."
      ]
     ]
    ],
    "image": "pages/pl10-57.jpg",
    "text": "Exception Representation in Other Languages\n● Typically represented by a data object, either predefined or user-\ndefined\n○ In a functional language: a value\n○ In a structured or object-oriented language: a variable or an\nobject of some structured type\n● Example in ML or Ada (first-class value):\n● Example in C++:\n57",
    "quiz": [
     "원문에 따르면 함수형 언어에서 예외는 보통 무엇으로 표현되는가?",
     [
      "값(value)",
      "구조 타입의 객체",
      "goto 레이블"
     ],
     "원문 57쪽: In a functional language: a value."
    ]
   },
   {
    "page": 58,
    "title": "예외 제어: 발생(raise)",
    "explanation": "예외는 시스템이 정의한 것과 사용자가 정의한 것이 있습니다. 시스템 정의 예외는 런타임 시스템이 자동으로 발생시키고(프로그램이 직접 발생시킬 수도 있음), 사용자 정의 예외는 프로그램이 직접 발생시켜야만 합니다.",
    "kind": "lesson",
    "lesson": {
     "core": [
      "시스템 정의 예외: 런타임 시스템이 자동으로 발생시킨다. 프로그램이 직접 발생시킬 수도 있다.",
      "예: 범위 밖 첨자, 0으로 나누기, 메모리 할당 실패.",
      "사용자 정의 예외: 직접(manually) 발생시켜야만 한다.",
      "예: if (balance < 0) throw new LowBalanceException();"
     ],
     "analogy": "화재경보기(시스템 정의)는 연기를 감지하면 저절로 울리고, 사람이 버튼을 눌러 울릴 수도 있습니다. 반면 \"잔고 부족 알림\"(사용자 정의)은 은행 직원이 직접 버튼을 눌러야만 울립니다.",
     "examples": [
      {
       "title": "사용자 정의 예외 발생",
       "code": "class LowBalanceException extends Exception { }\n\nvoid withdraw(int amount) throws LowBalanceException {\n    balance -= amount;\n    if (balance < 0)\n        throw new LowBalanceException();   // 직접 발생시켜야 함\n}",
       "lang": "Java",
       "out": "",
       "note": "시스템은 \"잔고가 음수면 안 된다\"는 규칙을 모릅니다. 그래서 사용자 정의 예외는 프로그램이 조건을 검사해 직접 throw해야 합니다. (원문 58쪽 코드 보충)",
       "error": false
      }
     ],
     "steps": [
      "예외가 언어·런타임이 정의한 것인지, 프로그래머가 만든 것인지 구분한다.",
      "시스템 정의 → 자동 발생(직접 발생도 가능).",
      "사용자 정의 → 조건을 검사해 throw/raise로 직접 발생."
     ],
     "trap": [
      "\"시스템 정의 예외는 프로그램이 직접 발생시킬 수 없다\"는 틀린 말입니다. 원문: may be manually raised by the program."
     ],
     "recap": "시스템 정의 예외: 런타임이 자동 발생(직접 발생도 가능). 사용자 정의 예외: 직접 발생만 가능(throw new LowBalanceException()).",
     "source": "PDF 58쪽"
    },
    "quizzes": [
     [
      "사용자 정의 예외는 어떻게 발생하는가?",
      [
       "프로그램이 직접(manually) 발생시켜야만 한다",
       "런타임 시스템이 자동으로 발생시킨다",
       "컴파일러가 발생시킨다"
      ],
      "원문 58쪽: User-defined exceptions: manually raised only.",
      [
       "원문 그대로입니다.",
       "시스템 정의 예외의 특징입니다.",
       "예외는 실행 중에 발생합니다."
      ]
     ],
     [
      "시스템 정의 예외에 대한 설명으로 옳은 것은?",
      [
       "런타임이 자동으로 발생시키며, 프로그램이 직접 발생시킬 수도 있다",
       "프로그램이 직접 발생시킬 수 없다",
       "사용자 정의 예외만 처리기를 가질 수 있다"
      ],
      "원문 58쪽: automatically raised by the runtime system, may be manually raised by the program."
     ]
    ],
    "image": "pages/pl10-58.jpg",
    "text": "Exception Control: Raise\n● Exception Raise\n○\nSystem-defined exceptions: automatically raised by the runtime\nsystem, may be manually raised by the program\n■\n○\nIndex out of bound, divide by zero, failed to allocate memory..\nUser-defined exceptions: manually raised only\nif (balance < 0) throw new LowBalanceException();\n58",
    "quiz": [
     "사용자 정의 예외는 어떻게 발생하는가?",
     [
      "프로그램이 직접(manually) 발생시켜야만 한다",
      "런타임 시스템이 자동으로 발생시킨다",
      "컴파일러가 발생시킨다"
     ],
     "원문 58쪽: User-defined exceptions: manually raised only."
    ],
    "quizReasons": [
     "원문 그대로입니다.",
     "시스템 정의 예외의 특징입니다.",
     "예외는 실행 중에 발생합니다."
    ]
   },
   {
    "page": 59,
    "title": "예외 제어: 전파(propagation)",
    "explanation": "처리기가 없으면 둘러싼 블록의 처리기를 찾고, 가장 바깥 블록까지 없으면 메서드 호출의 동적 체인(호출한 쪽)을 따라 전파됩니다. 끝까지 없으면 스택 추적을 출력하고 비정상 종료합니다.",
    "kind": "lesson",
    "lesson": {
     "core": [
      "처리기(catch)가 없으면 둘러싼(enclosing) 블록의 처리기를 확인한다.",
      "가장 바깥 블록까지 없으면 메서드 호출의 동적 체인(dynamic chain)을 따라 전파된다 — 나를 호출한 메서드로.",
      "끝까지 처리기가 없으면 스택 추적(stack trace)을 출력하고 비정상 종료한다(기본 처리기).",
      "장점: 하나의 처리기를 여러 프로그램 단위에 재사용할 수 있다.",
      "예: readA(), readB(), readC() 안에 각각 처리기를 두는 대신, 호출자 manager()에 catch(FileError) 하나를 두어 모든 오류를 처리."
     ],
     "analogy": "회사에서 문제가 생기면 담당자 → 팀장 → 부장 → 사장 순으로 보고가 올라갑니다(전파). 처리할 사람이 나타나면 멈추고, 사장도 처리 못 하면 회사가 문을 닫습니다(비정상 종료).",
     "examples": [
      {
       "title": "처리기가 없으면 스택 추적 후 종료",
       "code": "public class P {\n    static void c() { int x = 1 / 0; }\n    static void b() { c(); }\n    public static void main(String[] args) { b(); }\n}",
       "lang": "Java",
       "out": "Exception in thread \"main\" java.lang.ArithmeticException: / by zero\n\tat P.c(P.java:2)\n\tat P.b(P.java:3)\n\tat P.main(P.java:4)",
       "note": "c → b → main으로 전파되었지만 어디에도 catch가 없어 기본 처리기가 스택 추적을 출력하고 종료했습니다. 스택 추적의 줄 순서가 동적 체인(호출 순서의 역순)입니다. (보충 예제, javac로 실행 확인)",
       "error": true
      }
     ],
     "steps": [
      "예외가 발생한 블록에 처리기가 있는지 본다.",
      "없으면 바깥 블록으로 나가며 찾는다.",
      "메서드 끝까지 없으면 그 메서드를 호출한 메서드로 간다(동적 체인).",
      "main까지 없으면 기본 처리기: 스택 추적 출력 + 비정상 종료."
     ],
     "trap": [
      "전파는 \"정적(소스 코드상) 바깥 함수\"가 아니라 \"동적(실행 중) 호출한 함수\" 방향입니다."
     ],
     "recap": "전파: 둘러싼 블록 → 가장 바깥 블록 → 동적 호출 체인(호출자). 끝까지 없으면 스택 추적 + 비정상 종료. 장점: 처리기 재사용.",
     "source": "PDF 59쪽"
    },
    "quizzes": [
     [
      "메서드 안에 처리기가 없을 때 예외는 어디로 전파되는가?",
      [
       "메서드 호출의 동적 체인을 따라 호출한 메서드로",
       "소스 코드에서 바로 위에 정의된 메서드로",
       "프로그램 시작 지점으로 곧바로"
      ],
      "원문 59쪽: propagated through the dynamic chain of method calls.",
      [
       "원문 그대로입니다.",
       "정적 위치가 아니라 호출 관계를 따릅니다.",
       "호출 체인을 차례로 거슬러 올라갑니다."
      ]
     ],
     [
      "끝까지 처리기를 찾지 못하면?",
      [
       "스택 추적을 출력하고 비정상 종료한다",
       "예외를 무시하고 계속 실행한다",
       "예외가 난 줄을 다시 실행한다"
      ],
      "원문 59쪽: print stack trace and then abnormal exit (default handler)."
     ],
     [
      "원문이 든 전파의 장점은?",
      [
       "하나의 처리기를 여러 프로그램 단위에 재사용할 수 있다",
       "예외 처리 비용이 없어진다",
       "예외가 발생하지 않는다"
      ],
      "원문 59쪽: allows a single exception handler to be used for different program units (reuse)."
     ]
    ],
    "image": "pages/pl10-59.jpg",
    "text": "Exception Control: Propagation\n● Exception Propagation\n○\n○\n○\nIf no handlers (e.g. catch) found, then the handler section of the\nenclosing block is consulted\nIf no handlers found until the outermost block is reached, then\nexceptions are propagated through the dynamic chain of method\ncalls\n■ if not found any handlers, print stack trace and then abnormal\nexit (default handler)\nallows a single exception handler to be used for different program\nunits (reuse)\n■ Instead of placing a handler inside readA(), readB(), and\nreadC(), their caller (manager()) can use one catch(FileError)\nblock to handle errors from any of them.\"\n59",
    "quiz": [
     "메서드 안에 처리기가 없을 때 예외는 어디로 전파되는가?",
     [
      "메서드 호출의 동적 체인을 따라 호출한 메서드로",
      "소스 코드에서 바로 위에 정의된 메서드로",
      "프로그램 시작 지점으로 곧바로"
     ],
     "원문 59쪽: propagated through the dynamic chain of method calls."
    ],
    "quizReasons": [
     "원문 그대로입니다.",
     "정적 위치가 아니라 호출 관계를 따릅니다.",
     "호출 체인을 차례로 거슬러 올라갑니다."
    ]
   },
   {
    "page": 60,
    "title": "처리 후 흐름: 재개 모델과 종료 모델",
    "explanation": "처리기가 끝난 뒤 제어가 어디로 가는지에 따라 두 모델이 있습니다. 재개 모델은 예외가 처음 발생한 지점으로 돌아가고, 종료 모델은 실행된 처리기 다음 코드로 갑니다. Java, C++, Python은 종료 모델입니다.",
    "kind": "lesson",
    "lesson": {
     "core": [
      "재개 모델(Resumption): 예외가 처음 발생한 지점으로 제어를 돌려준다(예외 → 처리기 → 재개 → 예외 → 처리기 → …가 반복될 수 있다).",
      "종료 모델(Termination): 실행된 처리기 다음 코드로 제어가 옮겨진다. 대부분 이것을 쓴다(Java, C++, Python).",
      "일반적인 제어 상황을 예외로 구현하지 말 것: ① 예외 처리는 상당한 실행 비용이 든다(문맥 저장, 예외·스택 추적, 스택 되감기 등). ② 예외는 그다지 구조적인 제어 대안이 아니다.",
      "대신 간단한 검사(if, 반복 조건)를 써라."
     ],
     "analogy": "재개 모델은 \"넘어지면 일으켜 세운 뒤 넘어진 자리에서 계속 달리기\", 종료 모델은 \"넘어지면 그 경기는 끝내고 다음 일정으로 넘어가기\"입니다.",
     "examples": [
      {
       "title": "두 모델 비교",
       "code": "try {\n   S1;\n   S2;    ← 여기서 예외\n   S3;\n} catch (...) { H; }\nS4;\n\n재개 모델: S1 → S2(예외) → H → S2 지점으로 돌아가 계속(S3) …\n종료 모델: S1 → S2(예외) → H → S4   (S3는 실행되지 않음)",
       "lang": "",
       "out": "",
       "note": "Java·C++·Python은 종료 모델이므로 예외 이후의 S3는 버려집니다. (보충 예제)",
       "error": false
      }
     ],
     "steps": [
      "예외가 발생한 지점을 표시한다.",
      "처리기를 실행한다.",
      "재개 모델: 발생 지점으로 돌아간다. 종료 모델: 처리기를 포함한 try-catch 다음으로 간다.",
      "평범한 조건이라면 예외 대신 if·반복 조건으로 처리한다."
     ],
     "trap": [
      "종료 모델의 \"종료\"는 프로그램 종료가 아닙니다. 예외가 발생한 블록(try)의 실행이 끝나고 처리기 다음으로 이어진다는 뜻입니다."
     ],
     "recap": "재개 모델: 처리 후 발생 지점으로 복귀. 종료 모델: 처리기 다음 코드로(Java, C++, Python). 예외는 비용이 크고 덜 구조적이므로 일반 제어에 쓰지 말 것.",
     "source": "PDF 60쪽"
    },
    "quizzes": [
     [
      "Java, C++, Python이 사용하는 처리 후 흐름 모델은?",
      [
       "종료 모델(Termination)",
       "재개 모델(Resumption)",
       "비결정 모델"
      ],
      "원문 60쪽: Termination Model … mostly used e.g., in Java, C++, Python.",
      [
       "원문 그대로입니다.",
       "발생 지점으로 돌아가는 모델로, 이 언어들은 쓰지 않습니다.",
       "원문에 없는 모델입니다."
      ]
     ],
     [
      "재개 모델에서 처리기 실행 후 제어가 가는 곳은?",
      [
       "예외가 처음 발생한 지점",
       "처리기 다음 코드",
       "프로그램 시작"
      ],
      "원문 60쪽: the control is returned back to the point where the exception was first raised."
     ],
     [
      "원문이 일반적인 제어에 예외를 쓰지 말라고 한 이유는?",
      [
       "실행 비용이 크고 구조적인 제어 대안이 아니기 때문",
       "예외는 컴파일되지 않기 때문",
       "예외는 한 번만 쓸 수 있기 때문"
      ],
      "원문 60쪽: substantial runtime overhead, not very structured control alternative."
     ]
    ],
    "image": "pages/pl10-60.jpg",
    "text": "Exception Control: Return from Handler\n● Return from Handler\nResumption Model: the control is returned back to the point\nwhere the exception was first raised\n■\n(exception -> handler -> resume -> exception -> handler -> ...\n○ Termination Model: the control is transferred to the code\nfollowing the executed handler. (mostly used e.g, in Java,\nC++, Python)\n● Avoid overusing exceptions to implement ordinary control situations\nbecause:\nsave the context, exception/stack trace, stack unwinding, ...\n○ Exception handling often carries substantial runtime overhead\n○ Exceptions represent a not very structured control alternative\n● Use simple tests instead (e.g., if, loop condition)\n60\n○",
    "quiz": [
     "Java, C++, Python이 사용하는 처리 후 흐름 모델은?",
     [
      "종료 모델(Termination)",
      "재개 모델(Resumption)",
      "비결정 모델"
     ],
     "원문 60쪽: Termination Model … mostly used e.g., in Java, C++, Python."
    ],
    "quizReasons": [
     "원문 그대로입니다.",
     "발생 지점으로 돌아가는 모델로, 이 언어들은 쓰지 않습니다.",
     "원문에 없는 모델입니다."
    ]
   },
   {
    "page": 61,
    "title": "C++에서 재개 모델 흉내 내기",
    "explanation": "C++는 종료 모델이지만 반복문과 함께 쓰면 재개 모델을 흉내 낼 수 있습니다. new가 메모리 부족으로 실패하면 가비지를 정리하고 다시 할당을 시도합니다.",
    "kind": "lesson",
    "lesson": {
     "core": [
      "while (true) { try { x = new X; break; } catch (bad_alloc) { … } }",
      "try: 할당을 시도하고, 성공하면 break로 반복을 빠져나간다.",
      "catch(bad_alloc): collect_garbage()로 메모리를 정리한다 — 아직 나갈 수 없다.",
      "정리해도 메모리가 부족하면 bad_alloc을 다시 throw해 포기한다 — 무한 반복을 피하기 위해.",
      "catch 후 반복문의 처음으로 돌아가 할당을 다시 시도 → 예외 발생 지점으로 \"돌아가는\" 효과(재개 흉내)."
     ],
     "analogy": "자판기에 동전이 걸리면(예외) 동전을 꺼내 정리하고(처리기) 다시 넣어 보는(재시도) 것과 같습니다. 그래도 안 되면 포기합니다(다시 throw).",
     "examples": [
      {
       "title": "원문 61쪽 코드",
       "code": "while (true)\n  try\n  { x = new X;    // try to allocate\n    break;        // if we get here, success!\n  }\n  catch (bad_alloc)\n  { collect_garbage();   // can't exit yet!\n    if ( /* still not enough memory */ )\n      // must give up to avoid infinite loop\n      throw bad_alloc;\n  }",
       "lang": "C++",
       "out": "",
       "note": "종료 모델이라 catch 후에는 try 다음으로 가지만, 그것이 while의 처음이라서 할당을 다시 시도하게 됩니다. 이렇게 재개 모델을 흉내 냅니다. (원문 61쪽 풀이)",
       "error": false
      }
     ],
     "steps": [
      "new X로 할당을 시도한다.",
      "성공하면 break로 반복을 끝낸다.",
      "실패하면 bad_alloc이 발생해 catch로 간다.",
      "가비지를 정리하고, 그래도 부족하면 다시 throw해 포기한다.",
      "아니면 while의 처음으로 돌아가 다시 시도한다."
     ],
     "trap": [
      "포기 조건(throw bad_alloc)이 없으면 메모리가 끝내 부족할 때 무한 반복이 됩니다."
     ],
     "recap": "C++(종료 모델)에서 while(true) + try/catch로 재개 모델 흉내: 실패 → 정리 → 재시도, 끝내 실패하면 다시 throw.",
     "source": "PDF 61쪽"
    },
    "quizzes": [
     [
      "원문 61쪽 코드에서 할당이 성공하면?",
      [
       "break로 반복을 빠져나간다",
       "collect_garbage()를 호출한다",
       "bad_alloc을 다시 던진다"
      ],
      "\"if we get here, success!\" 다음 break."
     ],
     [
      "catch 안에서 bad_alloc을 다시 throw하는 이유는?",
      [
       "메모리가 끝내 부족할 때 무한 반복을 피하려고",
       "재개 모델로 바꾸려고",
       "가비지를 정리하려고"
      ],
      "원문 61쪽: must give up to avoid infinite loop."
     ],
     [
      "이 코드가 재개 모델을 \"흉내 낸다\"고 하는 이유는?",
      [
       "처리 후 반복문 처음으로 돌아가 같은 할당을 다시 시도하기 때문",
       "C++가 재개 모델을 지원하기 때문",
       "new가 예외를 던지지 않기 때문"
      ],
      "C++는 종료 모델이지만 반복문으로 발생 지점의 연산을 다시 실행합니다."
     ]
    ],
    "image": "pages/pl10-61.jpg",
    "text": "Example: Simulating Resumption in C++\n● Example: In C++, simulating the resumption model when a call to new failed\ndue to insufficient memory\n61",
    "quiz": [
     "원문 61쪽 코드에서 할당이 성공하면?",
     [
      "break로 반복을 빠져나간다",
      "collect_garbage()를 호출한다",
      "bad_alloc을 다시 던진다"
     ],
     "\"if we get here, success!\" 다음 break."
    ]
   },
   {
    "page": 62,
    "title": "종료 모델 예제 1 (Java)",
    "explanation": "try 블록에서 예외가 나면 그 뒤의 문장은 버려지고, catch 처리기가 실행된 뒤 try-catch 다음 문장으로 계속합니다.",
    "kind": "lesson",
    "lesson": {
     "core": [
      "① 10 / 0에서 ArithmeticException 발생.",
      "\"B\"를 출력하는 문장은 실행되지 않는다(버려짐).",
      "② catch 처리기 실행 → \"C\" 출력.",
      "③ try-catch 다음에서 계속 → \"D\" 출력.",
      "출력: A, C, D."
     ],
     "analogy": "무대에서 2막 도중 사고가 나면 2막 남은 장면(B)은 취소되고, 수습(C) 후 3막(D)으로 넘어갑니다.",
     "examples": [
      {
       "title": "원문 62쪽 코드",
       "code": "void process() {\n    try {\n        System.out.println(\"A\");\n        int x = 10 / 0;             // ① 예외 발생\n        System.out.println(\"B\");   //   실행 안 됨 (버려짐)\n    } catch (ArithmeticException e) {\n        System.out.println(\"C\");   // ② handler 실행\n    }\n    System.out.println(\"D\");       // ③ 여기서 계속\n}",
       "lang": "Java",
       "out": "A\nC\nD",
       "note": "javac로 실행해 A, C, D를 확인했습니다. 재개 모델이었다면 C 다음에 B로 돌아갔을 것입니다.",
       "error": false
      }
     ],
     "steps": [
      "try 안을 위에서부터 실행한다(\"A\").",
      "예외가 나면 try의 나머지(\"B\")를 건너뛴다.",
      "맞는 catch를 실행한다(\"C\").",
      "try-catch 다음 문장으로 계속한다(\"D\")."
     ],
     "trap": [
      "\"B\"는 예외 처리 후에도 실행되지 않습니다. 종료 모델에서는 예외가 난 try 블록으로 돌아가지 않습니다."
     ],
     "recap": "종료 모델: 예외 이후 try의 나머지는 버려짐 → catch 실행 → try-catch 다음 계속. 출력 A, C, D.",
     "source": "PDF 62쪽"
    },
    "quizzes": [
     [
      "원문 62쪽 process()의 출력은?",
      [
       "A, C, D",
       "A, B, C, D",
       "A, C, B, D"
      ],
      "10 / 0 이후 \"B\"는 버려지고 C, D가 이어집니다.",
      [
       "종료 모델 결과입니다.",
       "예외가 없을 때도 C는 출력되지 않으므로 틀립니다.",
       "재개 모델이었다면 가능한 순서입니다."
      ]
     ],
     [
      "같은 코드에서 \"B\"가 출력되지 않는 이유는?",
      [
       "종료 모델이라 예외 이후 try 블록의 나머지가 버려지기 때문",
       "B가 catch 안에 있기 때문",
       "컴파일러가 B를 지우기 때문"
      ],
      "원문 62쪽: 실행 안 됨 (버려짐)."
     ]
    ],
    "image": "pages/pl10-62.jpg",
    "text": "Example 1: Termination Model in Java\nvoid process() {\ntry {\nSystem.out.println(\"A\");\nint x = 10 / 0;\n// ① 예외 발생\nSystem.out.println(\"B\");\n//\n실행 안 됨 (버려짐)\n} catch (ArithmeticException e) {\nSystem.out.println(\"C\");\n// ② handler 실행\n}\nSystem.out.println(\"D\");\n// ③ 여기서 계속\n}\n62",
    "quiz": [
     "원문 62쪽 process()의 출력은?",
     [
      "A, C, D",
      "A, B, C, D",
      "A, C, B, D"
     ],
     "10 / 0 이후 \"B\"는 버려지고 C, D가 이어집니다."
    ],
    "quizReasons": [
     "종료 모델 결과입니다.",
     "예외가 없을 때도 C는 출력되지 않으므로 틀립니다.",
     "재개 모델이었다면 가능한 순서입니다."
    ]
   },
   {
    "page": 63,
    "title": "종료 모델 예제 2: 전파 후 처리 (Java)",
    "explanation": "read()에서 발생한 예외가 load()를 거쳐 manager()의 catch까지 전파됩니다. load()의 남은 문장은 실행되지 않고, manager()에서 처리한 뒤 그 다음 문장으로 계속합니다.",
    "kind": "lesson",
    "lesson": {
     "core": [
      "① read()에서 IOException 발생.",
      "read()와 load()에는 처리기가 없다 → load()의 \"load end\" 출력은 실행되지 않는다.",
      "② manager()의 catch에서 처리 → \"handled\".",
      "③ manager()의 try-catch 다음 → \"next\".",
      "출력: handled, next."
     ],
     "analogy": "현장 직원(read)이 사고를 보고하자 중간 관리자(load)는 하던 일을 멈추고 그대로 위로 올리고, 매니저(manager)가 처리한 뒤 다음 업무로 넘어갑니다.",
     "examples": [
      {
       "title": "원문 63쪽 코드(실행 가능하게)",
       "code": "import java.io.IOException;\npublic class Prop {\n    static void read() throws IOException { throw new IOException(); }   // ①\n    static void load() throws IOException { read(); System.out.println(\"load end\"); }\n    static void manager() {\n        try { load(); }\n        catch (IOException e) { System.out.println(\"handled\"); }   // ②\n        System.out.println(\"next\");                                 // ③\n    }\n    public static void main(String[] args) { manager(); }\n}",
       "lang": "Java",
       "out": "handled\nnext",
       "note": "Java에서는 IOException이 checked 예외라 read(), load()에 throws IOException을 붙여야 컴파일됩니다(원문은 …로 생략). javac로 실행 확인.",
       "error": false
      }
     ],
     "steps": [
      "예외가 발생한 메서드(read)에서 처리기를 찾는다 → 없음.",
      "호출한 메서드(load)로 전파 → 처리기 없음, 남은 문장 버려짐.",
      "manager의 catch가 처리한다.",
      "manager의 try-catch 다음 문장부터 계속한다."
     ],
     "trap": [
      "\"load end\"는 출력되지 않습니다. 예외가 load()를 통과해 전파되면서 load()의 나머지가 버려지기 때문입니다."
     ],
     "recap": "read()의 예외 → load() 통과(남은 문장 버려짐) → manager()의 catch에서 처리 → 다음 문장. 출력 handled, next.",
     "source": "PDF 63쪽"
    },
    "quizzes": [
     [
      "원문 63쪽 manager() 실행 시 출력은?",
      [
       "handled, next",
       "load end, handled, next",
       "handled, load end, next"
      ],
      "load()의 \"load end\"는 예외 전파로 버려집니다.",
      [
       "종료 모델 + 전파 결과입니다.",
       "read()가 예외 없이 끝났을 때의 일부입니다.",
       "처리 후 load()로 돌아가지 않습니다."
      ]
     ],
     [
      "read()에서 발생한 IOException이 처리되는 곳은?",
      [
       "manager()의 catch",
       "read() 안",
       "load() 안"
      ],
      "read(), load()에는 처리기가 없어 호출 체인을 따라 manager()까지 전파됩니다."
     ]
    ],
    "image": "pages/pl10-63.jpg",
    "text": "Example 2: Termination Model in Java\nvoid read() { ...; throw new IOException(); ...; }\n// ① 여기서 발생\nvoid load() { read(); System.out.println(\"load end\"); } // 실행 안 됨\nvoid manager() {\ntry { load(); }\ncatch (IOException e) { System.out.println(\"handled\"); } // ②\nSystem.out.println(\"next\");\n// ③\n}\n63",
    "quiz": [
     "원문 63쪽 manager() 실행 시 출력은?",
     [
      "handled, next",
      "load end, handled, next",
      "handled, load end, next"
     ],
     "load()의 \"load end\"는 예외 전파로 버려집니다."
    ],
    "quizReasons": [
     "종료 모델 + 전파 결과입니다.",
     "read()가 예외 없이 끝났을 때의 일부입니다.",
     "처리 후 load()로 돌아가지 않습니다."
    ]
   },
   {
    "page": 64,
    "title": "예외 vs 간단한 검사: 코드 비교",
    "explanation": "배열 끝을 넘는 예외(ArrayIndexOutOfBoundsException)를 반복 종료 조건으로 쓰는 것은 나쁜 습관입니다. length라는 확실한 검사 수단이 있으면 그것을 씁니다.",
    "kind": "lesson",
    "lesson": {
     "core": [
      "나쁜 예: while (true) { sum += array[i++]; }를 try로 감싸고, 배열 끝을 넘을 때 나는 ArrayIndexOutOfBoundsException을 catch해서 반복을 끝낸다.",
      "문제: 오류가 이미 일어난 뒤에야 끝난다, 예외 비용이 크다, 의도가 드러나지 않는다.",
      "좋은 예: for (int i = 0; i < array.length; i++) sum += array[i]; — length라는 확실한 검사 수단 사용.",
      "60쪽의 원칙: 일반적인 제어 상황은 예외 대신 if·반복 조건 같은 간단한 검사로."
     ],
     "analogy": "계단 끝을 알기 위해 일부러 넘어져 보는 것(예외)과, 계단 수를 미리 세고 내려가는 것(검사)의 차이입니다.",
     "examples": [
      {
       "title": "두 방식 모두 결과는 같다",
       "code": "int[] array = {1, 2, 3};\nint sum = 0;\n\n// Bad\ntry {\n    int i = 0;\n    while (true) sum += array[i++];\n} catch (ArrayIndexOutOfBoundsException e) { }\n\n// Good\nint sum2 = 0;\nfor (int i = 0; i < array.length; i++) sum2 += array[i];",
       "lang": "Java",
       "out": "sum = 6, sum2 = 6",
       "note": "결과는 같지만 나쁜 예는 예외 객체 생성·스택 추적 준비 같은 비용을 치르고, 진짜 범위 오류가 생겨도 구별할 수 없습니다. (원문 64쪽 코드 보충)",
       "error": false,
       "outLabel": "결과"
      }
     ],
     "steps": [
      "반복을 끝내는 조건이 무엇인지 본다.",
      "예외 발생으로 끝내고 있다면, 그 조건을 미리 검사할 수 있는지(array.length) 본다.",
      "검사할 수 있으면 반복 조건으로 옮긴다."
     ],
     "trap": [
      "나쁜 예의 catch가 비어 있어서, 다른 이유로 생긴 범위 오류까지 조용히 삼켜 버립니다."
     ],
     "recap": "예외를 일반 제어에 쓰지 말 것: 배열 끝 예외로 반복을 끝내는 대신 i < array.length로 검사한다.",
     "source": "PDF 64쪽"
    },
    "quizzes": [
     [
      "원문 64쪽에서 \"Good Practice\"로 제시한 것은?",
      [
       "array.length를 반복 조건으로 검사하는 for문",
       "예외를 catch해 반복을 끝내는 while(true)",
       "배열 크기를 무한대로 늘리기"
      ],
      "원문 64쪽: length라는 확실한 검사 수단 사용."
     ],
     [
      "예외로 반복을 끝내는 방식이 나쁜 이유가 아닌 것은?",
      [
       "결과 값이 항상 틀리게 나온다",
       "오류가 이미 일어난 뒤에야 끝난다",
       "예외 처리 비용이 크다"
      ],
      "결과는 같을 수 있습니다. 문제는 비용과 구조입니다.",
      [
       "결과는 같을 수 있으므로 이유가 아닙니다.",
       "원문 64쪽 주석의 지적입니다.",
       "원문 60쪽의 지적입니다."
      ]
     ]
    ],
    "image": "pages/pl10-64.jpg",
    "text": "Code Comparison: Exceptions vs. Simple Tests\n● Bad Practice: using\n● Good Practice by using simple test\nexception for control\ntry {\nint i = 0;\nwhile (true) {\n// 배열 끝을 넘으면\nArrayIndexOutOfBoundsException 발생\nsum += array[i++];\n}\n} catch (ArrayIndexOutOfBoundsException e)\n{\n// 에러가 이미 일어난 후 프로그램 종료\n}\n//length라는 확실한 검사 수단 사용\nfor (int i = 0; i < array.length; i++) {\nsum += array[i];\n}\n64",
    "quiz": [
     "원문 64쪽에서 \"Good Practice\"로 제시한 것은?",
     [
      "array.length를 반복 조건으로 검사하는 for문",
      "예외를 catch해 반복을 끝내는 while(true)",
      "배열 크기를 무한대로 늘리기"
     ],
     "원문 64쪽: length라는 확실한 검사 수단 사용."
    ]
   },
   {
    "page": 65,
    "title": "예외 처리 설계 문제",
    "explanation": "오류 처리를 쉽게 하려면 예외를 미리 선언하고 할 일을 정해 둘 수 있어야 합니다. 이를 위해 언어 설계자는 예외, 처리기, 제어의 세 측면에서 질문에 답해야 합니다.",
    "kind": "lesson",
    "lesson": {
     "core": [
      "예외: 언어에 미리 정의된 예외는? 비활성화할 수 있는가? 사용자 정의 예외를 만들 수 있는가? 범위(scope)는?",
      "처리기: 어떻게 정의하는가? 범위는? 미리 정의된 예외의 기본 처리기는? 교체할 수 있는가?",
      "제어: 제어가 처리기로 어떻게 넘어가는가? 처리 후 제어는 어디로 가는가? 처리기 실행 후 어떤 실행 환경이 남는가?"
     ],
     "analogy": "건물의 화재 대책을 설계할 때 \"어떤 사고를 대비하나(예외)\", \"누가 대응하나(처리기)\", \"대응 후 어디로 대피하나(제어)\"를 정하는 것과 같습니다.",
     "examples": [
      {
       "title": "세 측면 정리",
       "code": "예외     : 미리 정의된 것? 끌 수 있나? 사용자 정의? 범위?\n처리기   : 정의 방법? 범위? 기본 처리기? 교체 가능?\n제어     : 처리기로의 이동 방법? 처리 후 어디로? 남는 실행 환경?",
       "lang": "",
       "out": "",
       "note": "다음 쪽 표가 Java, C++, Ada의 답입니다. (원문 65쪽 정리)",
       "error": false
      }
     ],
     "steps": [
      "언어의 예외 기능을 볼 때 세 측면으로 나눠 질문한다.",
      "예외 → 처리기 → 제어 순서로 답을 정리한다.",
      "\"처리 후 어디로?\"의 답이 재개·종료 모델이다(60쪽)."
     ],
     "trap": [
      "\"처리 후 제어는 어디로 가는가\"는 처리기 측면이 아니라 제어(Control) 측면의 질문입니다."
     ],
     "recap": "예외 처리 설계 문제 3측면: 예외(미리 정의·비활성화·사용자 정의·범위), 처리기(정의·범위·기본 처리기·교체), 제어(이동 방법·처리 후 위치·남는 환경).",
     "source": "PDF 65쪽"
    },
    "quizzes": [
     [
      "\"처리기가 실행된 뒤 제어는 어디로 가는가?\"는 어느 측면의 설계 문제인가?",
      [
       "제어(Control)",
       "예외(Exceptions)",
       "처리기(Exception handlers)"
      ],
      "원문 65쪽: Control — Where does control pass after a handler is executed?"
     ],
     [
      "\"미리 정의된 예외를 비활성화할 수 있는가?\"는 어느 측면인가?",
      [
       "예외(Exceptions)",
       "제어(Control)",
       "처리기(Exception handlers)"
      ],
      "원문 65쪽: Exceptions — Can they be disabled?"
     ]
    ],
    "image": "pages/pl10-65.jpg",
    "text": "Design Issues in Exception Handling\n● To make error handling easier, we would like to declare exceptions\nin advance of their occurrence and specify the actions to be taken\n● To do so, must consider issues related to:\n○\n○\n○\nExceptions: What exceptions are predefined in the language? Can they\nbe disabled? Can user-defined exceptions be created? What is their\nscope?\nException handlers: How are they defined? What is their scope? What\ndefault handlers are provided for the predefined exception? Can they be\nreplaced?\nControl: How is the control passed to a handler? Where does control\npass after a handler is executed? What runtime environment remains\nafter an error handler executes?\n65",
    "quiz": [
     "\"처리기가 실행된 뒤 제어는 어디로 가는가?\"는 어느 측면의 설계 문제인가?",
     [
      "제어(Control)",
      "예외(Exceptions)",
      "처리기(Exception handlers)"
     ],
     "원문 65쪽: Control — Where does control pass after a handler is executed?"
    ]
   },
   {
    "page": 66,
    "title": "설계 문제 비교: Java · C++ · Ada",
    "explanation": "세 언어는 모두 종료 모델을 쓰지만, 예외 정의 방식, 비활성화 가능 여부, 리소스 정리, 검사 강제에서 차이가 납니다.",
    "kind": "lesson",
    "lesson": {
     "core": [
      "예외 정의: Java — 클래스 객체만(Throwable), C++ — 모든 타입 가능(int, 객체 등), Ada — exception 선언(타입이 아님).",
      "비활성화: Java — 불가능(항상 체크), C++ — 불가능(기본 handler 교체는 가능), Ada — pragma Suppress로 가능.",
      "처리 후 흐름: 세 언어 모두 종료 모델(Termination).",
      "리소스 정리: Java — finally 블록, C++ — 자동 소멸자 호출(RAII), Ada — Controlled type(Finalize)로 자동 정리.",
      "검사 강제: Java — Checked Exception 있음(처리하지 않으면 컴파일 오류), C++·Ada — 없음(Unchecked)."
     ],
     "analogy": "세 나라의 화재 규정 비교표입니다. 모두 \"불 끄고 다음 일정으로\"(종료 모델)는 같지만, 신고서 양식(예외 정의), 경보기 끄기 허용(비활성화), 뒷정리 방법(리소스 정리), 대비 의무(검사 강제)가 다릅니다.",
     "examples": [
      {
       "title": "Java의 checked 예외 강제",
       "code": "import java.io.*;\npublic class Chk {\n    static void read() { throw new IOException(); }   // throws 선언도 catch도 없음\n}",
       "lang": "Java",
       "out": "error: unreported exception IOException; must be caught or declared to be thrown",
       "note": "Java는 checked 예외를 처리하거나 throws로 선언하지 않으면 컴파일 오류입니다. C++·Ada에는 이런 강제가 없습니다. (보충 예제, javac로 확인)",
       "error": true,
       "outLabel": "컴파일 결과"
      }
     ],
     "steps": [
      "언어를 하나 고른다(Java / C++ / Ada).",
      "예외로 쓸 수 있는 것: Java 클래스 객체(Throwable), C++ 아무 타입, Ada exception 선언.",
      "끌 수 있는지: Ada만 pragma Suppress.",
      "정리 방법: Java finally, C++ 소멸자(RAII), Ada Finalize.",
      "검사 강제: Java만 checked 예외."
     ],
     "trap": [
      "C++는 int도 throw할 수 있습니다(throw 42;). Java는 Throwable의 하위 클래스 객체만 던질 수 있습니다."
     ],
     "recap": "Java: Throwable 객체, 비활성화 불가, finally, checked 예외. C++: 모든 타입, 비활성화 불가(기본 handler 교체 가능), RAII. Ada: exception 선언, pragma Suppress, Finalize. 셋 다 종료 모델.",
     "source": "PDF 66쪽"
    },
    "quizzes": [
     [
      "원문 66쪽 표에서 예외 검사를 비활성화할 수 있는 언어는?",
      [
       "Ada (pragma Suppress)",
       "Java",
       "C++"
      ],
      "Java는 불가능(항상 체크), C++도 불가능(기본 handler 교체만 가능).",
      [
       "원문 표 그대로입니다.",
       "항상 체크합니다.",
       "비활성화는 불가능합니다."
      ]
     ],
     [
      "처리하지 않으면 컴파일 오류가 나는 checked 예외가 있는 언어는?",
      [
       "Java",
       "C++",
       "Ada"
      ],
      "원문 66쪽: Java — Checked Exception 있음. C++·Ada는 Unchecked."
     ],
     [
      "C++의 리소스 정리 방식은?",
      [
       "자동 소멸자 호출(RAII)",
       "finally 블록",
       "Controlled type(Finalize)"
      ],
      "원문 66쪽. finally는 Java, Finalize는 Ada입니다."
     ]
    ],
    "image": "pages/pl10-66.jpg",
    "text": "Design Issues in Exception Handling (cont’d)\n설계 이슈\nJava\nC++\nAda\n예외 정의\n클래스 객체만 가능\n(Throwable)\n모든 타입 가능 (int, 객체\n등)\nexception 선언 (타입\n아님)\n비활성화\n불가능 (항상 체크)\n불가능 (기본 handler\n교체는 가능)\npragma Suppress로 가능\n처리 후 흐름\n종료 모델 (Termination)\n종료 모델 (Termination)\n종료 모델 (Termination)\n리소스 정리\nfinally 블록 사용\n자동 소멸자 호출 (RAII)\nControlled type\n(Finalize)로 자동 정리\n검사 강제\nChecked Exception 있음 (처리\n안 하면 에러)\n없음 (Unchecked)\n없음 (Unchecked)\n66",
    "quiz": [
     "원문 66쪽 표에서 예외 검사를 비활성화할 수 있는 언어는?",
     [
      "Ada (pragma Suppress)",
      "Java",
      "C++"
     ],
     "Java는 불가능(항상 체크), C++도 불가능(기본 handler 교체만 가능)."
    ],
    "quizReasons": [
     "원문 표 그대로입니다.",
     "항상 체크합니다.",
     "비활성화는 불가능합니다."
    ]
   },
   {
    "page": 67,
    "title": "참고 문헌",
    "explanation": "[1] Louden & Lambert, Programming Languages: Principles and Practice, 3rd edition, Course Technology. 이 장은 교재 9장(Control I)에 해당합니다.",
    "kind": "structure",
    "role": "참고 문헌",
    "image": "pages/pl10-67.jpg",
    "text": "References\n[1] Programming languages principles and practice, Louden & Lambert, 3rd\nedition, Course Technology\n67",
    "quiz": null
   }
  ]
 },
 {
  "id": "pl11",
  "course": "programming-languages",
  "title": "PL 11 · 제어 II: 프로시저와 환경",
  "url": "original/PL-11-control2.pdf",
  "startPage": 4,
  "finalRange": "전체",
  "quizVersion": "v2",
  "imageRatio": "16/9",
  "pages": [
   {
    "page": 1,
    "title": "제어 II · 표지",
    "explanation": "Programming Languages \"11. Control II — Procedures and Environments\"(교재 Louden & Lambert 10장) 표지입니다. 이 사이트에서는 PL 11로 분류했습니다. 학습 내용과 퀴즈는 4쪽부터 시작합니다.",
    "kind": "structure",
    "role": "표지",
    "image": "pages/pl11-01.jpg",
    "text": "Programming Languages\n11. Control II\nProcedures and Environments\n(Chapter 10)\nJi Eun Kim\nFall 2026",
    "quiz": null
   },
   {
    "page": 2,
    "title": "이 장의 주제",
    "explanation": "이 장은 프로시저(함수)가 어떻게 정의·호출되고, 실행 중 메모리에 어떻게 자리 잡는지를 다룹니다.\n① 프로시저 정의와 활성화: 명세와 본문, 프로시저 vs 함수, 매개변수 대응(위치·키워드)\n② 매개변수 전달 방식: 값 전달, 참조 전달, 값-결과 전달, 이름 전달\n③ 프로시저 환경·활성화·할당: 블록 구조, 활성 레코드, 스택 기반 실행 환경, 제어 링크와 접근 링크\n④ 동적 메모리 관리: 자유 공간 관리, 참조 계수, 표시-수거(mark and sweep), stop and copy, 세대별 GC",
    "kind": "structure",
    "role": "목차",
    "image": "pages/pl11-02.jpg",
    "text": "Topics\n● Procedure Definition and Activation\n● Parameter Passing Mechanism\n● Procedure Environment, Activations and Allocation\n● Dynamic Memory Management\n2",
    "quiz": null
   },
   {
    "page": 3,
    "title": "구분 · 프로시저 정의와 활성화",
    "explanation": "첫 단원 \"Procedure Definition and Activation\"의 구분 쪽입니다. 프로시저가 무엇으로 이루어지는지, 함수와 무엇이 다른지, 호출할 때 인자가 매개변수에 어떻게 짝지어지는지 배웁니다.",
    "kind": "structure",
    "role": "구분 쪽",
    "image": "pages/pl11-03.jpg",
    "text": "Procedure Definition and Activation\n3",
    "quiz": null
   },
   {
    "page": 4,
    "title": "프로시저 정의: 명세와 본문",
    "explanation": "프로시저는 여러 동작이나 계산을 하나로 묶어 추상화하는 장치입니다. 프로시저는 명세(인터페이스)와 본문으로 이루어집니다.",
    "kind": "lesson",
    "lesson": {
     "core": [
      "프로시저 = 동작·계산 묶음을 추상화하는 메커니즘.",
      "구성: 명세(specification, 인터페이스) + 본문(body).",
      "명세: 프로시저 이름, 형식 매개변수의 타입과 이름, (함수라면) 반환값 타입.",
      "본문: 실제로 실행할 동작들의 묶음."
     ],
     "analogy": "명세는 가전제품 상자에 붙은 \"제품명·입력 단자·출력\"(겉모습)이고, 본문은 상자 안의 회로(실제 동작)입니다. 사용자는 명세만 보고 쓸 수 있습니다.",
     "examples": [
      {
       "title": "명세와 본문 구분",
       "code": "int max(int x, int y)        /* 명세: 이름 max, 매개변수 int x, int y, 반환 타입 int */\n{                            /* 본문 시작 */\n    return x > y ? x : y;\n}",
       "lang": "C",
       "out": "",
       "note": "첫 줄이 명세(인터페이스), 중괄호 안이 본문입니다. (보충 예제)",
       "error": false
      }
     ],
     "steps": [
      "프로시저의 이름을 찾는다.",
      "형식 매개변수의 이름과 타입을 찾는다.",
      "반환 타입이 있는지 본다(함수).",
      "나머지 { } 부분이 본문이다."
     ],
     "trap": [
      "명세에는 본문이 들어가지 않습니다. 명세만 있는 것을 \"선언\", 명세 + 본문을 \"정의\"라고 합니다(14쪽)."
     ],
     "recap": "프로시저 = 명세(이름, 형식 매개변수의 타입·이름, 반환 타입) + 본문(동작 묶음).",
     "source": "PDF 4쪽"
    },
    "quizzes": [
     [
      "원문에 따르면 프로시저의 명세(specification)에 들어가지 않는 것은?",
      [
       "실행할 동작들의 묶음",
       "프로시저 이름",
       "형식 매개변수의 타입과 이름"
      ],
      "동작 묶음은 본문(body)입니다.",
      [
       "본문에 해당합니다.",
       "명세의 요소입니다.",
       "명세의 요소입니다."
      ]
     ],
     [
      "프로시저를 이루는 두 부분은?",
      [
       "명세(인터페이스)와 본문",
       "선언과 주석",
       "매개변수와 반환값"
      ],
      "원문 4쪽: Specification (or interface) + Body."
     ]
    ],
    "image": "pages/pl11-04.jpg",
    "text": "Procedure Definition\n● Procedure: a mechanism for abstracting a group of actions or\ncomputations\n○\nSpecification (or interface) + Body\n● Specification:\n○\nthe procedure name\n○\ntypes and names of the formal parameters\n○\nthe return value type (if any, in function)\n● Body :\n○\nthe group of actions\n4",
    "quiz": [
     "원문에 따르면 프로시저의 명세(specification)에 들어가지 않는 것은?",
     [
      "실행할 동작들의 묶음",
      "프로시저 이름",
      "형식 매개변수의 타입과 이름"
     ],
     "동작 묶음은 본문(body)입니다."
    ],
    "quizReasons": [
     "본문에 해당합니다.",
     "명세의 요소입니다.",
     "명세의 요소입니다."
    ]
   },
   {
    "page": 5,
    "title": "프로시저와 함수의 차이",
    "explanation": "원문의 정의에서 함수는 부수 효과 없이 값을 돌려주고 호출이 식이 됩니다. 프로시저는 부수 효과를 위해 실행되고 값을 돌려주지 않으며 호출이 문장이 됩니다. PL 10의 식·문장 구분과 같은 구조입니다.",
    "kind": "lesson",
    "lesson": {
     "core": [
      "함수: 부수 효과 없음, 값을 돌려줌, 함수 호출은 식(expression).",
      "프로시저: 부수 효과가 있고 그것을 위해 실행됨, 반환값 없음, 프로시저 호출은 문장(statement).",
      "PL 10 5쪽의 \"식 vs 문장\"과 짝을 이룬다: 함수 ↔ 식, 프로시저 ↔ 문장."
     ],
     "analogy": "함수는 \"계산해서 답을 알려 주는 계산기\", 프로시저는 \"방을 청소해 주는 로봇\"입니다. 계산기는 결과값을, 로봇은 바뀐 방(부수 효과)을 남깁니다.",
     "examples": [
      {
       "title": "호출 위치로 구분하기",
       "code": "c = max(a, b);      /* 함수 호출: 식 — 값이 c에 들어간다 */\nswap(a, b);         /* 프로시저 호출: 문장 — 값 없이 실행만 */",
       "lang": "C",
       "out": "",
       "note": "함수 호출은 다른 식 안에 쓸 수 있고, 프로시저 호출은 단독 문장으로 씁니다. (보충 예제)",
       "error": false
      }
     ],
     "steps": [
      "값을 돌려주는지 본다 → 돌려주면 함수.",
      "부수 효과를 위해 실행되는지 본다 → 그렇다면 프로시저.",
      "호출이 식으로 쓰이는지(함수) 문장으로 쓰이는지(프로시저) 본다."
     ],
     "trap": [
      "실제 언어에서는 함수도 부수 효과를 가질 수 있습니다(9쪽). 위 구분은 원문의 \"순수한\" 정의입니다."
     ],
     "recap": "함수: 부수 효과 없음, 값 반환, 호출 = 식. 프로시저: 부수 효과를 위해 실행, 반환값 없음, 호출 = 문장.",
     "source": "PDF 5쪽"
    },
    "quizzes": [
     [
      "원문 정의에서 프로시저 호출은?",
      [
       "문장(statement)",
       "식(expression)",
       "선언(declaration)"
      ],
      "원문 5쪽: procedure call: statement.",
      [
       "원문 그대로입니다.",
       "함수 호출입니다.",
       "호출은 선언이 아닙니다."
      ]
     ],
     [
      "원문 정의에서 함수의 성질로 옳은 것은?",
      [
       "부수 효과가 없고 값을 돌려준다",
       "부수 효과를 위해 실행되고 값이 없다",
       "반드시 매개변수가 없다"
      ],
      "원문 5쪽: Function — no side effect, return a value."
     ]
    ],
    "image": "pages/pl11-05.jpg",
    "text": "Procedures vs. Functions\n● Function:\n○\n○\n○\nno side effect\nreturn a value\nfunction call: expression\n● Procedure:\n○\n○\n○\nside effect, executed for it\nno return value\nprocedure call: statement\n5",
    "quiz": [
     "원문 정의에서 프로시저 호출은?",
     [
      "문장(statement)",
      "식(expression)",
      "선언(declaration)"
     ],
     "원문 5쪽: procedure call: statement."
    ],
    "quizReasons": [
     "원문 그대로입니다.",
     "함수 호출입니다.",
     "호출은 선언이 아닙니다."
    ]
   },
   {
    "page": 6,
    "title": "언어별 프로시저와 함수",
    "explanation": "언어마다 프로시저와 함수를 다루는 방식이 다릅니다. C/C++는 모든 프로시저가 암묵적으로 함수이고, Ada·FORTRAN은 다른 키워드를 쓰며, 함수형 언어는 함수만 허용합니다.",
    "kind": "lesson",
    "lesson": {
     "core": [
      "C/C++: 모든 프로시저는 암묵적으로 함수다. 값을 돌려주지 않는 것은 void로 선언한다.",
      "Ada, FORTRAN: 프로시저와 함수에 서로 다른 키워드를 쓴다(procedure / function).",
      "함수형 언어: 함수만 허용한다 — 모든 프로시저가 반환값을 가져야 한다."
     ],
     "analogy": "같은 \"일하는 사람\"을 C는 모두 \"직원(함수)\"이라 부르고 결과 보고가 없는 사람에게 \"void\"라는 표시만 달아 줍니다. Ada는 아예 \"직원\"과 \"계산원\"을 다른 직함으로 부릅니다.",
     "examples": [
      {
       "title": "같은 swap을 세 언어로",
       "code": "/* C: 프로시저도 함수 형태, 반환 없음은 void */\nvoid swap(int *x, int *y) { ... }\n\n-- Ada: procedure 키워드\nprocedure swap (x, y: in out integer) is ...\n\n; Scheme(함수형): 모든 것이 값을 돌려주는 함수\n(define (swap-pair p) (cons (cdr p) (car p)))",
       "lang": "",
       "out": "",
       "note": "함수형 언어에서는 두 값을 \"바꿔치기\"하는 대신 바뀐 새 값을 돌려줍니다. (보충 예제)",
       "error": false
      }
     ],
     "steps": [
      "언어가 procedure/function 키워드를 따로 쓰는지 본다(Ada, FORTRAN).",
      "C/C++이면 반환 타입이 void인지로 프로시저 역할을 알아본다.",
      "함수형 언어면 모든 것이 값을 돌려준다."
     ],
     "trap": [
      "C의 void 함수도 문법상 \"함수\"입니다. 원문 표현: all procedures are implicitly functions."
     ],
     "recap": "C/C++: 모두 함수, 반환 없으면 void. Ada·FORTRAN: procedure / function 키워드 구분. 함수형 언어: 함수만(모두 반환값).",
     "source": "PDF 6쪽"
    },
    "quizzes": [
     [
      "C/C++에서 값을 돌려주지 않는 프로시저는 어떻게 선언하는가?",
      [
       "반환 타입을 void로 선언한다",
       "procedure 키워드를 쓴다",
       "선언할 수 없다"
      ],
      "원문 6쪽: Those that do not return values are declared void."
     ],
     [
      "프로시저와 함수에 서로 다른 키워드를 쓰는 언어 쌍은?",
      [
       "Ada와 FORTRAN",
       "C와 C++",
       "Scheme과 Haskell"
      ],
      "원문 6쪽.",
      [
       "원문 그대로입니다.",
       "모두 함수로 다룹니다.",
       "함수형 언어는 함수만 허용합니다."
      ]
     ]
    ],
    "image": "pages/pl11-06.jpg",
    "text": "Procedures and Functions in Languages\n● C/C++: all procedures are implicitly functions\n○\nThose that do not return values are declared void\n● Ada, FORTRAN:\n○\nDifferent keywords are used for procedures and functions\n● Functional languages allow only functions\n○\nAll procedures must have return values\n6",
    "quiz": [
     "C/C++에서 값을 돌려주지 않는 프로시저는 어떻게 선언하는가?",
     [
      "반환 타입을 void로 선언한다",
      "procedure 키워드를 쓴다",
      "선언할 수 없다"
     ],
     "원문 6쪽: Those that do not return values are declared void."
    ]
   },
   {
    "page": 7,
    "title": "Ada의 procedure와 function",
    "explanation": "Ada는 procedure와 function을 키워드로 구분합니다. 원문의 swap은 매개변수를 in out으로 선언해 입력과 출력에 모두 쓰고, 프로시저 안에서 바꾸면 밖에서도 바뀝니다. max는 function으로 값을 return합니다.",
    "kind": "lesson",
    "lesson": {
     "core": [
      "procedure swap (x, y: in out integer) is … end swap; — in out 매개변수: 입력·출력 모두로 사용, 안에서 바꾸면 함수 밖에도 반영된다.",
      "swap 안의 if (x = y) then return; end if; — 프로시저도 return으로 일찍 끝날 수 있다(값 없이).",
      "function max (x, y: integer) return integer is … — 반환 타입을 return integer로 적는다.",
      "max 본문은 return x; / return y;로 값을 돌려준다."
     ],
     "analogy": "in out 매개변수는 \"빌려 간 물건을 손봐서 돌려주는\" 방식입니다. 프로시저가 고친 결과가 원래 주인에게 돌아갑니다.",
     "examples": [
      {
       "title": "원문 7쪽 Ada 코드",
       "code": "-- Ada procedure\nprocedure swap ( x,y: in out integer) is\n  t: integer;\nbegin\n  if (x = y) then return;\n  end if;\n  t := x;\n  x := y;\n  y := t;\nend swap;\n\n-- Ada function\nfunction max ( x,y: integer ) return integer is\nbegin\n  if (x > y) then return x;\n  else return y;\n  end if;\nend max;",
       "lang": "Ada",
       "out": "a := 1; b := 2; swap(a, b);  →  a = 2, b = 1\nc := max(3, 7);              →  c = 7",
       "note": "swap은 in out이라 바꾼 값이 호출자의 a, b에 반영됩니다. in out은 값-결과 전달로 구현됩니다(40쪽).",
       "error": false,
       "outLabel": "호출 결과"
      }
     ],
     "steps": [
      "procedure / function 키워드를 확인한다.",
      "매개변수 모드(in, out, in out)를 본다.",
      "in out이면 프로시저 안의 변경이 호출자에게 반영된다.",
      "function은 return 타입과 return 문으로 값을 돌려준다."
     ],
     "trap": [
      "Ada의 procedure 안 return은 값을 돌려주지 않고 실행만 끝냅니다. 값을 돌려주는 return은 function에서만 씁니다."
     ],
     "recap": "Ada: procedure(in out 매개변수로 입출력, 변경이 밖에도 반영) / function(return 타입 명시, return 값).",
     "source": "PDF 7쪽"
    },
    "quizzes": [
     [
      "Ada swap의 매개변수 모드 in out의 의미로 원문이 적은 것은?",
      [
       "입력·출력 모두로 쓰이며 안에서 바꾸면 밖에도 반영된다",
       "입력 전용이라 바꿀 수 없다",
       "출력 전용이라 처음 값이 없다"
      ],
      "원문 7쪽 메모: 입력 출력으로도 사용, 변경하면 함수 외부에도 변경됨."
     ],
     [
      "Ada에서 함수의 반환 타입을 적는 위치는?",
      [
       "매개변수 목록 뒤 return integer",
       "함수 이름 앞",
       "begin 뒤"
      ],
      "function max (x, y: integer) return integer is."
     ],
     [
      "a = 1, b = 2에서 Ada swap(a, b) 후 a, b는?",
      [
       "a = 2, b = 1",
       "a = 1, b = 2",
       "a = 2, b = 2"
      ],
      "in out 매개변수라 교환 결과가 호출자에게 반영됩니다."
     ]
    ],
    "image": "pages/pl11-07.jpg",
    "text": "Ada\n● Procedure and\nfunction\n입력 출력으로도 사용\n변경 하면 함수 외부에도 변경됨\n7",
    "quiz": [
     "Ada swap의 매개변수 모드 in out의 의미로 원문이 적은 것은?",
     [
      "입력·출력 모두로 쓰이며 안에서 바꾸면 밖에도 반영된다",
      "입력 전용이라 바꿀 수 없다",
      "출력 전용이라 처음 값이 없다"
     ],
     "원문 7쪽 메모: 입력 출력으로도 사용, 변경하면 함수 외부에도 변경됨."
    ]
   },
   {
    "page": 8,
    "title": "프로시저 예제: 호출자와 피호출자",
    "explanation": "프로시저를 부르는 쪽이 호출자(caller), 불리는 쪽이 피호출자(callee)입니다. 명세의 x, y는 형식 매개변수, 호출에 쓴 a, b는 실 매개변수(인자)입니다.",
    "kind": "lesson",
    "lesson": {
     "core": [
      "void swap(int x, int y) — 명세. { … } — 본문.",
      "x, y: 형식 매개변수(formal parameters, parameters).",
      "a, b: 실 매개변수(actual parameters, arguments).",
      "호출 시 제어가 호출자에서 피호출자로 넘어간다.",
      "본문 끝에 도달하면 제어가 호출자에게 돌아온다. return으로 일찍 돌아올 수도 있다."
     ],
     "analogy": "형식 매개변수는 신청서의 \"이름: ____\" 빈칸이고, 실 매개변수는 실제로 적어 넣은 \"홍길동\"입니다.",
     "examples": [
      {
       "title": "용어 대응",
       "code": "/* callee (피호출자) */\nvoid swap(int x, int y)   /* x, y: 형식 매개변수 */\n{\n    int t = x;\n    x = y;\n    y = t;\n}\n/* caller (호출자) */\nswap(a, b);               /* a, b: 실 매개변수(인자) */",
       "lang": "C",
       "out": "",
       "note": "C는 값 전달이라 이 swap은 a, b를 바꾸지 못합니다(17·20쪽에서 다룸). 원문 8쪽은 용어와 제어 흐름 설명용입니다.",
       "error": false
      }
     ],
     "steps": [
      "호출 문장(swap(a, b))을 실행하면 제어가 swap으로 간다.",
      "a, b의 값이 x, y에 짝지어진다.",
      "본문을 실행한다.",
      "본문 끝(또는 return)에서 호출자의 다음 문장으로 돌아온다."
     ],
     "trap": [
      "\"인자(argument)\"는 실 매개변수, \"매개변수(parameter)\"는 형식 매개변수를 뜻하는 것이 보통입니다. 둘을 바꿔 쓰지 마세요."
     ],
     "recap": "호출자(caller) ↔ 피호출자(callee). 형식 매개변수 = 정의의 x, y / 실 매개변수(인자) = 호출의 a, b. 호출 시 제어 이동, 본문 끝이나 return에서 복귀.",
     "source": "PDF 8쪽"
    },
    "quizzes": [
     [
      "swap(a, b) 호출에서 a, b를 부르는 이름은?",
      [
       "실 매개변수(actual parameters, arguments)",
       "형식 매개변수(formal parameters)",
       "지역 변수"
      ],
      "원문 8쪽: a, b: actual parameters / arguments.",
      [
       "원문 그대로입니다.",
       "정의의 x, y입니다.",
       "호출자 쪽 값입니다."
      ]
     ],
     [
      "프로시저 본문 끝에 도달하면 제어는?",
      [
       "호출자에게 돌아간다",
       "프로그램이 끝난다",
       "본문 처음으로 돌아간다"
      ],
      "원문 8쪽: Transferred back to caller when execution reaches the end of body."
     ]
    ],
    "image": "pages/pl11-08.jpg",
    "text": "Procedure Example\n//callee\nvoid swap(int x, int y) // specification\n{\n// body\nint t = x;\nx, y: formal parameters / parameters\nx = y;\ny = t;\n}\na, b: actual parameters / arguments\n//caller\nswap (a, b);\n• Control transferred from caller to callee, at procedure call\n• Transferred back to caller when execution reaches the end of body\n• Can return early (if any in function)\n8",
    "quiz": [
     "swap(a, b) 호출에서 a, b를 부르는 이름은?",
     [
      "실 매개변수(actual parameters, arguments)",
      "형식 매개변수(formal parameters)",
      "지역 변수"
     ],
     "원문 8쪽: a, b: actual parameters / arguments."
    ],
    "quizReasons": [
     "원문 그대로입니다.",
     "정의의 x, y입니다.",
     "호출자 쪽 값입니다."
    ]
   },
   {
    "page": 9,
    "title": "함수 정의 예제",
    "explanation": "max 함수는 두 값 중 큰 값을 돌려줍니다. 함수는 호출자에게 값을 돌려주며, 매개변수나 비지역 변수를 바꿀 수도 있고 바꾸지 않을 수도 있습니다.",
    "kind": "lesson",
    "lesson": {
     "core": [
      "int max(int x, int y) — 명세, { return x > y ? x : y; } — 본문.",
      "호출: c = max(a, b); — 반환값이 c에 대입된다.",
      "함수는 매개변수와 비지역 변수를 바꿀 수도, 바꾸지 않을 수도 있다(A function may or may not change its parameters and nonlocal variables).",
      "즉 실제 언어의 함수는 5쪽의 \"순수한 함수\"와 달리 부수 효과를 가질 수 있다."
     ],
     "analogy": "자판기(함수)는 음료(반환값)를 주는 것이 목적이지만, 동전 통의 잔액(비지역 변수)을 바꾸는 부수 효과도 있을 수 있습니다.",
     "examples": [
      {
       "title": "부수 효과가 있는 함수",
       "code": "int count = 0;\nint max(int x, int y) {\n    count++;               /* 비지역 변수 변경(부수 효과) */\n    return x > y ? x : y;\n}\nint c = max(3, 7);         /* c = 7, count = 1 */",
       "lang": "C",
       "out": "c = 7, count = 1",
       "note": "값을 돌려주면서 전역 변수도 바꿉니다. 원문의 \"may or may not change … nonlocal variables\"의 예입니다. (보충 예제)",
       "error": false,
       "outLabel": "결과"
      }
     ],
     "steps": [
      "함수 호출 식을 평가한다.",
      "본문을 실행해 return 값을 얻는다.",
      "그 값이 호출 식의 값이 된다(c에 대입).",
      "본문이 비지역 변수나 매개변수를 바꿨는지 따로 확인한다."
     ],
     "trap": [
      "x > y ? x : y는 PL 10 16쪽의 if식(조건 연산자)입니다."
     ],
     "recap": "함수는 값을 돌려준다(c = max(a, b)). 실제 언어의 함수는 매개변수·비지역 변수를 바꿀 수도 있다.",
     "source": "PDF 9쪽"
    },
    "quizzes": [
     [
      "원문 9쪽에 따르면 함수는 매개변수와 비지역 변수를?",
      [
       "바꿀 수도 있고 바꾸지 않을 수도 있다",
       "절대 바꿀 수 없다",
       "반드시 바꿔야 한다"
      ],
      "원문 9쪽: A function may or may not change its parameters and nonlocal variables."
     ],
     [
      "max(3, 7)의 반환값은?",
      [
       "7",
       "3",
       "10"
      ],
      "x > y ? x : y → 3 > 7은 거짓 → y = 7."
     ]
    ],
    "image": "pages/pl11-09.jpg",
    "text": "Function Definition Example\n//callee\nint max (int x, int y)\n{\nreturn x > y ? x: y;\n}\n// specification\n//body\n//caller\nc = max (a, b);\nA function may or may not change its parameters and nonlocal variables\n9",
    "quiz": [
     "원문 9쪽에 따르면 함수는 매개변수와 비지역 변수를?",
     [
      "바꿀 수도 있고 바꾸지 않을 수도 있다",
      "절대 바꿀 수 없다",
      "반드시 바꿔야 한다"
     ],
     "원문 9쪽: A function may or may not change its parameters and nonlocal variables."
    ]
   },
   {
    "page": 10,
    "title": "실 매개변수와 형식 매개변수의 대응",
    "explanation": "호출할 때 실 매개변수를 형식 매개변수에 짝짓는 것을 매개변수 바인딩이라 합니다. 위치로 짝짓는 위치 매개변수와, 이름을 적어 짝짓는 키워드 매개변수가 있습니다.",
    "kind": "lesson",
    "lesson": {
     "core": [
      "위치 매개변수(positional): 위치로 바인딩 — 첫 번째 실 매개변수는 첫 번째 형식 매개변수에, 그다음도 차례로.",
      "위치 방식은 매개변수 목록이 비교적 짧을 때 효과적이다.",
      "키워드 매개변수(keyword): 호출할 때 실 매개변수와 함께 형식 매개변수의 이름을 적는다.",
      "키워드 매개변수는 실 매개변수 목록에서 아무 순서로 나와도 된다.",
      "목록에 키워드 매개변수가 한 번 나오면 그 뒤의 모든 매개변수는 키워드여야 한다."
     ],
     "analogy": "위치 방식은 \"줄 선 순서대로 자리에 앉기\", 키워드 방식은 \"이름표를 보고 자기 자리 찾아 앉기\"입니다. 한 사람이 이름표로 앉기 시작하면 뒷사람들도 이름표를 따라야 혼란이 없습니다.",
     "examples": [
      {
       "title": "Python으로 보는 두 방식",
       "code": "def area(width, height):\n    return width * height\n\nprint(area(3, 5))                    # 위치: width=3, height=5\nprint(area(height=5, width=3))       # 키워드: 순서 무관\nprint(area(3, height=5))             # 위치 뒤 키워드: OK\n# area(width=3, 5)                   # SyntaxError: 키워드 뒤 위치 불가",
       "lang": "Python",
       "out": "15\n15\n15",
       "note": "키워드 다음에 위치 인자를 쓰면 SyntaxError(positional argument follows keyword argument)입니다. (보충 예제, Python 3로 실행 확인)",
       "error": false
      }
     ],
     "steps": [
      "인자 목록을 왼쪽부터 읽는다.",
      "키워드가 없는 인자는 위치 순서대로 형식 매개변수에 짝짓는다.",
      "키워드가 있는 인자는 이름이 같은 형식 매개변수에 짝짓는다.",
      "키워드 인자가 나온 뒤에 위치 인자가 오면 오류다."
     ],
     "trap": [
      "\"키워드 매개변수는 순서가 자유\"라는 말은 키워드 인자들끼리의 이야기입니다. 위치 인자는 여전히 키워드 인자보다 앞에 와야 합니다."
     ],
     "recap": "매개변수 바인딩: 위치(순서대로, 목록이 짧을 때 효과적) / 키워드(이름 지정, 순서 자유). 키워드가 한 번 나오면 그 뒤는 모두 키워드.",
     "source": "PDF 10쪽"
    },
    "quizzes": [
     [
      "키워드 매개변수에 대한 설명으로 옳지 않은 것은?",
      [
       "키워드 매개변수 뒤에 위치 매개변수를 쓸 수 있다",
       "형식 매개변수의 이름을 함께 적는다",
       "실 매개변수 목록에서 순서가 자유롭다"
      ],
      "원문 10쪽: After a keyword parameter appears in the list, all remaining parameters must be keyworded.",
      [
       "그 뒤는 모두 키워드여야 합니다.",
       "원문 그대로입니다.",
       "원문 그대로입니다."
      ]
     ],
     [
      "위치 매개변수 방식이 효과적인 경우는?",
      [
       "매개변수 목록이 비교적 짧을 때",
       "매개변수가 매우 많을 때",
       "기본값이 많을 때"
      ],
      "원문 10쪽: Effective as long as the parameter lists are relatively short."
     ],
     [
      "Python area(height=5, width=3)의 값은? (area = width * height)",
      [
       "15",
       "오류",
       "8"
      ],
      "키워드로 짝지어 width = 3, height = 5."
     ]
    ],
    "image": "pages/pl11-10.jpg",
    "text": "Actual/Formal Parameter Correspondence\n(Parameter Binding)\n● Positional parameter\nBinding is done by position\n■ the first actual parameter is bound to the first formal\nparameter and so forth.\n○ Effective as long as the parameter lists are relatively short.\n● Keyword parameter\n○ The name of the formal parameter is specified with the actual\nparameter in a call\n○ Appear in any order in the actual parameter list\n○ After a keyword parameter appears in the list, all remaining\nparameters must be keyworded\n○\n10",
    "quiz": [
     "키워드 매개변수에 대한 설명으로 옳지 않은 것은?",
     [
      "키워드 매개변수 뒤에 위치 매개변수를 쓸 수 있다",
      "형식 매개변수의 이름을 함께 적는다",
      "실 매개변수 목록에서 순서가 자유롭다"
     ],
     "원문 10쪽: After a keyword parameter appears in the list, all remaining parameters must be keyworded."
    ],
    "quizReasons": [
     "그 뒤는 모두 키워드여야 합니다.",
     "원문 그대로입니다.",
     "원문 그대로입니다."
    ]
   },
   {
    "page": 11,
    "title": "Ada의 위치·키워드 호출",
    "explanation": "Ada 프로시저 TEST(A, B, C)를 다섯 가지 방식으로 호출하는 예입니다. 순수 위치, 순수 키워드(순서대로·순서 무관), 섞은 호출은 되지만, 키워드 다음에 위치 인자를 쓰면 컴파일 오류입니다.",
    "kind": "lesson",
    "lesson": {
     "core": [
      "TEST(0.1, 100.0, 50); — 순수 위치 호출.",
      "TEST(A=>0.1, B=>100.0, C=>50); — 순수 키워드 호출(순서대로).",
      "TEST(B=>100.0, C=>50, A=>0.1); — 순수 키워드 호출(순서 무관).",
      "TEST(0.1, 100.0, C=>50); — 섞은 호출(위치 뒤 키워드): 가능.",
      "TEST(0.1, B=>100.0, 50); — 컴파일 오류: 키워드 B 뒤에 위치 인자 50. C=>50으로 써야 한다."
     ],
     "analogy": "이름표(=>)를 단 사람 뒤에는 모두 이름표를 달아야 한다는 규칙입니다. 마지막 예는 이름표 없는 50이 뒤에 서 있어서 거부됩니다.",
     "examples": [
      {
       "title": "다섯 호출의 결과",
       "code": "Procedure TEST(A, B: real; C: integer);\n\nTEST(0.1, 100.0, 50);             -- OK  A=0.1, B=100.0, C=50\nTEST(A=>0.1, B=>100.0, C=>50);    -- OK  같은 결과\nTEST(B=>100.0, C=>50, A=>0.1);    -- OK  같은 결과\nTEST(0.1, 100.0, C=>50);          -- OK  같은 결과\nTEST(0.1, B=>100.0, 50);          -- 컴파일 오류 (50 → C=>50)",
       "lang": "Ada",
       "out": "",
       "note": "앞의 네 호출은 모두 A = 0.1, B = 100.0, C = 50으로 같습니다. 원문 선언의 쉼표(B: real, C: integer)는 실제 Ada 문법에서는 세미콜론(;)이고, real은 보통 Float입니다(개념 표기).",
       "error": false
      }
     ],
     "steps": [
      "인자를 왼쪽부터 확인한다.",
      "=>가 없으면 위치로 짝짓는다.",
      "=>가 있으면 그 이름의 매개변수에 짝짓는다.",
      "=>가 한 번 나온 뒤에 =>가 없는 인자가 나오면 컴파일 오류다."
     ],
     "trap": [
      "원문 주석의 // 는 C 스타일입니다. Ada의 주석은 -- 입니다."
     ],
     "recap": "Ada: 순수 위치, 순수 키워드(순서 자유), 위치 뒤 키워드는 OK. 키워드 뒤 위치(TEST(0.1, B=>100.0, 50))는 컴파일 오류.",
     "source": "PDF 11쪽"
    },
    "quizzes": [
     [
      "다음 중 컴파일 오류가 나는 Ada 호출은?",
      [
       "TEST(0.1, B=>100.0, 50);",
       "TEST(0.1, 100.0, C=>50);",
       "TEST(B=>100.0, C=>50, A=>0.1);"
      ],
      "키워드 B=>100.0 뒤에 위치 인자 50이 왔습니다(원문 11쪽).",
      [
       "원문의 오류 예입니다.",
       "위치 뒤 키워드라 가능합니다.",
       "순수 키워드 호출이라 순서가 자유입니다."
      ]
     ],
     [
      "TEST(B=>100.0, C=>50, A=>0.1);에서 A의 값은?",
      [
       "0.1",
       "100.0",
       "50"
      ],
      "키워드로 짝지으므로 순서와 상관없이 A => 0.1."
     ]
    ],
    "image": "pages/pl11-11.jpg",
    "text": "Actual/Formal Parameter Correspondence\n(Parameter Binding)\n•\nAda example\nProcedure TEST(A, B: real, C: integer);\nTEST(0.1, 100.0, 50); // pure positional call\nTEST(A=>0.1, B=>100.0, C=>50);//pure keyword call- ordered\nTEST(B=>100.0, C=>50, A=>0.1);// pure keyword –unordered\nTEST(0.1, 100.0,\nC=>50); // mixed call\nTEST(0.1, B=>100.0, 50); // Compile error in 50, C=>50\n11",
    "quiz": [
     "다음 중 컴파일 오류가 나는 Ada 호출은?",
     [
      "TEST(0.1, B=>100.0, 50);",
      "TEST(0.1, 100.0, C=>50);",
      "TEST(B=>100.0, C=>50, A=>0.1);"
     ],
     "키워드 B=>100.0 뒤에 위치 인자 50이 왔습니다(원문 11쪽)."
    ],
    "quizReasons": [
     "원문의 오류 예입니다.",
     "위치 뒤 키워드라 가능합니다.",
     "순수 키워드 호출이라 순서가 자유입니다."
    ]
   },
   {
    "page": 12,
    "title": "Python 키워드 매개변수와 기본값",
    "explanation": "Python에서는 기본값이 있는 매개변수 뒤에 기본값이 없는 매개변수를 둘 수 없습니다. Python 3의 * 표기를 쓰면 * 뒤의 매개변수는 키워드 전용이 되어 이 문제를 풀 수 있습니다.",
    "kind": "lesson",
    "lesson": {
     "core": [
      "원문 규칙: 중간 인자를 생략(기본값 사용)했다면 그 뒤의 인자는 반드시 키워드로 써야 한다.",
      "def compute_pay(income, exemptions = 1, tax_rate): → SyntaxError(기본값 없는 매개변수가 기본값 있는 매개변수 뒤에 옴).",
      "해결(Python 3): def compute_pay(income, *, exemptions = 1, tax_rate): — * 뒤는 키워드 전용 매개변수.",
      "income은 위치로, tax_rate는 키워드로: pay = compute_pay(20000.0, tax_rate = 0.15)"
     ],
     "analogy": "* 는 \"여기서부터는 이름표 필수\" 표지판입니다. 표지판 뒤에서는 이름표로 자리를 찾으니, 기본값 있는 자리와 없는 자리가 섞여 있어도 헷갈리지 않습니다.",
     "examples": [
      {
       "title": "원문 12쪽 코드 실행",
       "code": "def compute_pay(income, *, exemptions = 1, tax_rate):\n    return income * tax_rate * exemptions\n\nprint(compute_pay(20000.0, tax_rate = 0.15))\ncompute_pay(20000.0, 1, 0.15)",
       "lang": "Python",
       "out": "3000.0\nTypeError: compute_pay() takes 1 positional argument but 3 were given",
       "note": "* 뒤의 exemptions, tax_rate는 키워드로만 줄 수 있어 위치로 넘기면 TypeError입니다. 본문 return 식은 실행을 위해 보충했습니다. (Python 3.12로 실행 확인)",
       "error": false
      },
      {
       "title": "* 없이 쓰면",
       "code": "def compute_pay(income, exemptions = 1, tax_rate):\n    pass",
       "lang": "Python",
       "out": "SyntaxError: parameter without a default follows parameter with a default",
       "note": "원문의 오류 메시지 \"non-default argument follows default argument\"는 예전 Python 버전의 표현이고, Python 3.12는 위처럼 표시합니다. 뜻은 같습니다.",
       "error": true
      }
     ],
     "steps": [
      "매개변수 목록에서 기본값이 있는 것과 없는 것의 순서를 본다.",
      "기본값 있는 매개변수 뒤에 없는 것이 오면(일반 매개변수라면) SyntaxError.",
      "* 를 넣으면 그 뒤는 키워드 전용이 되어 순서 제약이 풀린다.",
      "호출할 때 * 뒤의 매개변수는 반드시 이름=값으로 준다."
     ],
     "trap": [
      "* 뒤 매개변수를 위치로 넘기면 TypeError입니다. \"키워드를 써도 되는\" 것이 아니라 \"키워드만 된다\"입니다."
     ],
     "recap": "Python: 기본값 있는 매개변수 뒤에 기본값 없는 것을 두면 SyntaxError. 해결: * 뒤는 키워드 전용 → compute_pay(20000.0, tax_rate = 0.15).",
     "source": "PDF 12쪽"
    },
    "quizzes": [
     [
      "def compute_pay(income, *, exemptions = 1, tax_rate):에서 tax_rate를 넘기는 올바른 방법은?",
      [
       "tax_rate = 0.15처럼 키워드로",
       "세 번째 위치 인자로",
       "넘길 수 없다"
      ],
      "* 뒤는 키워드 전용 매개변수입니다(원문 12쪽).",
      [
       "원문의 호출 방식입니다.",
       "위치로 넘기면 TypeError입니다.",
       "키워드로 넘길 수 있습니다."
      ]
     ],
     [
      "def compute_pay(income, exemptions = 1, tax_rate):를 정의하면?",
      [
       "SyntaxError",
       "정상 정의",
       "실행할 때만 오류"
      ],
      "기본값 없는 매개변수(tax_rate)가 기본값 있는 매개변수 뒤에 있습니다."
     ],
     [
      "compute_pay(20000.0, tax_rate = 0.15)에서 exemptions의 값은?",
      [
       "1",
       "0.15",
       "20000.0"
      ],
      "생략했으므로 기본값 1."
     ]
    ],
    "image": "pages/pl11-12.jpg",
    "text": "Keyword Parameter Examples\n● Python example with default value\nall actual parameters must be keyworded after an absent actual\nparameter (중간 인자를 생략(Default 사용)했을 때, 그 뒤에 오는\n인자들은 반드시 Keyword 사용)\ndef compute_pay(income, exemptions = 1, tax_rate)\n#syntaxError: non-default arguments follows default\nargument\npay = compute_pay(20000.0, tax_rate = 0.15)\n○\n● Solution in Python 3 Advanced: * 뒤는 keyword parameters\ndef compute_pay(income, *, exemptions = 1, tax_rate):\n# income: position, tax_rate: keyword\npay = compute_pay(20000.0, tax_rate = 0.15)\n12",
    "quiz": [
     "def compute_pay(income, *, exemptions = 1, tax_rate):에서 tax_rate를 넘기는 올바른 방법은?",
     [
      "tax_rate = 0.15처럼 키워드로",
      "세 번째 위치 인자로",
      "넘길 수 없다"
     ],
     "* 뒤는 키워드 전용 매개변수입니다(원문 12쪽)."
    ],
    "quizReasons": [
     "원문의 호출 방식입니다.",
     "위치로 넘기면 TypeError입니다.",
     "키워드로 넘길 수 있습니다."
    ]
   },
   {
    "page": 13,
    "title": "C++ 기본값 매개변수",
    "explanation": "C++에서 기본값이 있는 매개변수는 목록의 마지막에 있어야 합니다. C++에는 키워드 인자가 없으므로, 생략할 수 있는 것은 뒤쪽 인자뿐입니다.",
    "kind": "lesson",
    "lesson": {
     "core": [
      "C++: 기본값 매개변수는 마지막에 와야 한다(should be last).",
      "float compute_pay(float income, float tax_rate, int exemptions = 1);",
      "pay = compute_pay(20000.0, 0.15); — exemptions는 기본값 1.",
      "C++에는 키워드 인자가 없어서 중간 인자만 생략할 수 없다."
     ],
     "analogy": "줄 맨 끝 사람만 \"결석 시 기본 대체자\"를 둘 수 있는 규칙입니다. 이름표(키워드)가 없으니 중간 사람이 빠지면 뒷사람이 한 칸씩 밀려 엉뚱한 자리에 앉게 됩니다.",
     "examples": [
      {
       "title": "기본값 위치 오류",
       "code": "float compute_pay(float income, float tax_rate, int exemptions = 1);   // OK\nfloat compute_pay2(float income, int exemptions = 1, float tax_rate);  // 오류",
       "lang": "C++",
       "out": "error: default argument missing for parameter 3 of 'float compute_pay2(float, int, float)' ",
       "note": "기본값이 있는 매개변수 뒤의 모든 매개변수도 기본값이 있어야 합니다. (보충 예제, g++ 오류 메시지)",
       "error": true
      }
     ],
     "steps": [
      "기본값이 있는 매개변수를 찾는다.",
      "그 뒤에 기본값 없는 매개변수가 있으면 오류.",
      "호출할 때는 뒤에서부터만 인자를 생략할 수 있다."
     ],
     "trap": [
      "C++는 Python처럼 tax_rate = 0.15 같은 키워드 인자 문법이 없습니다."
     ],
     "recap": "C++: 기본값 매개변수는 마지막에. compute_pay(20000.0, 0.15) → exemptions = 1. 키워드 인자가 없어 뒤쪽만 생략 가능.",
     "source": "PDF 13쪽"
    },
    "quizzes": [
     [
      "C++에서 기본값이 있는 매개변수의 위치 규칙은?",
      [
       "매개변수 목록의 마지막(뒤쪽)에 있어야 한다",
       "첫 번째에 있어야 한다",
       "아무 곳이나 된다"
      ],
      "원문 13쪽: C++ with default value: should be last."
     ],
     [
      "compute_pay(20000.0, 0.15) 호출에서 exemptions의 값은?",
      [
       "1",
       "0.15",
       "0"
      ],
      "생략된 마지막 매개변수는 기본값 1."
     ]
    ],
    "image": "pages/pl11-13.jpg",
    "text": "Keyword Parameter Examples\n● C++ with default value: should be last\nfloat compute_pay(float income, float tax_rate, int\nexemptions = 1);\npay = compute_pay(20000.0, 0.15);\n13",
    "quiz": [
     "C++에서 기본값이 있는 매개변수의 위치 규칙은?",
     [
      "매개변수 목록의 마지막(뒤쪽)에 있어야 한다",
      "첫 번째에 있어야 한다",
      "아무 곳이나 된다"
     ],
     "원문 13쪽: C++ with default value: should be last."
    ]
   },
   {
    "page": 14,
    "title": "선언과 정의",
    "explanation": "선언(declaration)은 본문 없이 명세(인터페이스)만 적은 것으로, 타입을 알려 주는 데 쓰입니다. 정의(definition)는 명세와 본문을 모두 적은 것입니다.",
    "kind": "lesson",
    "lesson": {
     "core": [
      "선언 = 본문 없는 명세. 타입을 정하는 데 쓰인다: int f(int y);",
      "정의 = 명세 + 본문: int f(int y) { int x; x = y + 1; return x; }",
      "선언 덕분에 정의가 뒤에 있거나 다른 파일에 있어도 먼저 호출할 수 있다(컴파일러가 타입을 안다)."
     ],
     "analogy": "선언은 \"다음 주에 ○○ 강의가 열립니다(제목·시간)\"라는 공지, 정의는 실제 강의 내용입니다. 공지만 있어도 수강 신청(호출)은 할 수 있습니다.",
     "examples": [
      {
       "title": "선언으로 먼저 호출하기",
       "code": "#include <stdio.h>\nint f(int y);                 /* 선언 */\nint main(void) {\n    printf(\"%d\\n\", f(4));     /* 정의보다 앞에서 호출 가능 */\n    return 0;\n}\nint f(int y) {                /* 정의 */\n    int x;\n    x = y + 1;\n    return x;\n}",
       "lang": "C",
       "out": "5",
       "note": "선언 덕분에 컴파일러는 f가 int를 받아 int를 돌려준다는 것을 알고 호출을 검사합니다. (원문 14쪽 코드 보충, gcc로 실행 확인)",
       "error": false
      }
     ],
     "steps": [
      "본문({ })이 있는지 본다.",
      "없으면 선언(명세만), 있으면 정의(명세 + 본문).",
      "선언은 타입 정보를 미리 알려 주는 역할이다."
     ],
     "trap": [
      "선언은 여러 번 할 수 있지만 정의는 한 번만 해야 합니다(보충 설명)."
     ],
     "recap": "선언 = 명세만(타입 확립), 정의 = 명세 + 본문.",
     "source": "PDF 14쪽"
    },
    "quizzes": [
     [
      "int f(int y);는?",
      [
       "선언(declaration)",
       "정의(definition)",
       "호출(call)"
      ],
      "본문이 없는 명세입니다(원문 14쪽).",
      [
       "원문 그대로입니다.",
       "정의에는 본문이 있습니다.",
       "호출은 f(3)처럼 씁니다."
      ]
     ],
     [
      "원문에 따르면 선언의 용도는?",
      [
       "타입을 정하는(알리는) 데 쓰인다",
       "메모리를 해제하는 데 쓰인다",
       "반복문을 만드는 데 쓰인다"
      ],
      "원문 14쪽: Used to establish types."
     ]
    ],
    "image": "pages/pl11-14.jpg",
    "text": "Declaration vs. Definition\n● Declaration: Specification (interface) without body\n○\nUsed to establish types\n● Definition: Specification + Body\nint f(int y);\n//declaration\nint f(int y){\n//definition\nint x;\nx=y+1;\nreturn x;\n}\n14",
    "quiz": [
     "int f(int y);는?",
     [
      "선언(declaration)",
      "정의(definition)",
      "호출(call)"
     ],
     "본문이 없는 명세입니다(원문 14쪽)."
    ],
    "quizReasons": [
     "원문 그대로입니다.",
     "정의에는 본문이 있습니다.",
     "호출은 f(3)처럼 씁니다."
    ]
   },
   {
    "page": 15,
    "title": "구분 · 매개변수 전달 방식",
    "explanation": "두 번째 단원 \"Parameter Passing Mechanism\"의 구분 쪽입니다. 같은 swap(i, j)가 전달 방식에 따라 다른 결과를 내는 것을 네 가지 방식(값, 참조, 값-결과, 이름)으로 비교합니다. 시험에서 코드 결과를 묻기 좋은 단원입니다.",
    "kind": "structure",
    "role": "구분 쪽",
    "image": "pages/pl11-15.jpg",
    "text": "Parameter Passing Mechanism\n15",
    "quiz": null
   },
   {
    "page": 16,
    "title": "프로시저·함수 호출과 매개변수 전달의 질문",
    "explanation": "호출자의 f(a)에서 a는 실 매개변수(인자), 피호출자 int f(int a)의 a는 형식 매개변수입니다. 매개변수 전달 방식은 세 가지 질문에 대한 답입니다.",
    "kind": "lesson",
    "lesson": {
     "core": [
      "실 매개변수(actual parameter, argument, 실인자): 호출에 쓴 값·식.",
      "형식 매개변수(formal parameter, parameter): 정의에 쓴 이름.",
      "질문 ① 매개변수를 언제, 어떻게 평가하는가? — 적용 순서 f(a+b)(먼저 계산) vs 정상 순서(필요할 때).",
      "질문 ② 실 매개변수의 값이 형식 매개변수에 어떻게 전달되는가?",
      "질문 ③ 형식 매개변수의 값이 실 매개변수에 어떻게 되돌려지는가?"
     ],
     "analogy": "물건을 빌려줄 때 \"복사본을 줄까(값), 원본을 줄까(참조), 복사본을 줬다가 끝나면 덮어쓸까(값-결과), 필요할 때마다 가지러 오라고 할까(이름)\"를 정하는 것과 같습니다.",
     "examples": [
      {
       "title": "세 질문으로 네 방식 미리 보기",
       "code": "               언제 평가?        들어갈 때         나올 때\n값 전달          호출 전           값 복사           없음\n참조 전달        호출 전(주소)     주소 전달(별칭)    (이미 같은 곳)\n값-결과 전달     호출 전           값 복사           값 복사해 돌려줌\n이름 전달        쓸 때마다          식 그대로          (식이 직접 바뀜)",
       "lang": "",
       "out": "",
       "note": "다음 쪽들에서 하나씩 자세히 봅니다. (보충 정리)",
       "error": false
      }
     ],
     "steps": [
      "인자식을 언제 평가하는지 본다.",
      "들어갈 때 값이 복사되는지, 주소가 넘어가는지 본다.",
      "끝날 때 형식 매개변수의 값이 실 매개변수에 반영되는지 본다."
     ],
     "trap": [
      "PL 10에서 배운 적용 순서·정상 순서가 여기서 매개변수 전달 방식(값 전달·이름 전달)으로 다시 나옵니다."
     ],
     "recap": "매개변수 전달 방식 = ① 인자를 언제·어떻게 평가 ② 실 → 형식 전달 방법 ③ 형식 → 실 되돌림 방법.",
     "source": "PDF 16쪽"
    },
    "quizzes": [
     [
      "f(a) 호출의 a와 int f(int a)의 a를 차례로 부르면?",
      [
       "실 매개변수, 형식 매개변수",
       "형식 매개변수, 실 매개변수",
       "둘 다 지역 변수"
      ],
      "원문 16쪽: actual parameter(실 매개변수) / formal parameter(형식 매개변수)."
     ],
     [
      "원문이 든 매개변수 전달 방식의 질문이 아닌 것은?",
      [
       "매개변수 이름을 몇 글자로 할 것인가",
       "매개변수를 언제, 어떻게 평가하는가",
       "형식 매개변수 값이 실 매개변수에 어떻게 돌아가는가"
      ],
      "원문 16쪽의 세 질문은 평가 시점·방법, 실 → 형식 전달, 형식 → 실 되돌림입니다."
     ]
    ],
    "image": "pages/pl11-16.jpg",
    "text": "Procedure/Function Call\n● Caller:\nCallee:\n…\nint f(int a){\nf(a);\n… ;\n…\n… a …;formal parameter / parameter\n형식 매개변수\n…;\nactual parameter / argument\nreturn a;\n실 매개변수\n}\nParameter passing mechanisms:\n• When and how to evaluate parameters\n• applicative order f(a+b) vs. normal order\n• How actual parameter values are passed to formal parameters\n• How formal parameter values are passed back to actual parameters\n16",
    "quiz": [
     "f(a) 호출의 a와 int f(int a)의 a를 차례로 부르면?",
     [
      "실 매개변수, 형식 매개변수",
      "형식 매개변수, 실 매개변수",
      "둘 다 지역 변수"
     ],
     "원문 16쪽: actual parameter(실 매개변수) / formal parameter(형식 매개변수)."
    ]
   },
   {
    "page": 17,
    "title": "예제: swap의 결과는?",
    "explanation": "swap(i, j) 후 i, j의 값은 \"매개변수 전달 방식에 따라 다르다(It depends…)\". 이 한 예제를 네 방식으로 차례로 풀어 봅니다.",
    "kind": "lesson",
    "lesson": {
     "core": [
      "void swap(int a, int b) { int temp; temp = a; a = b; b = temp; }",
      "main에서 i = 1, j = 2로 swap(i, j) 호출 후 출력.",
      "값 전달: i = 1, j = 2 (안 바뀜) — 20쪽.",
      "참조 전달: i = 2, j = 1 (바뀜) — 27쪽.",
      "값-결과 전달: i = 2, j = 1 — 34쪽. 이름 전달: i = 2, j = 1 — 38쪽."
     ],
     "analogy": "같은 \"바꿔 줘\" 부탁이라도, 복사본을 건네면(값 전달) 원본은 그대로고, 원본을 건네면(참조 전달) 원본이 바뀝니다.",
     "examples": [
      {
       "title": "같은 코드, 방식별 결과",
       "code": "void swap(int a, int b) {\n    int temp;\n    temp = a;\n    a = b;\n    b = temp;\n}\nmain() {\n    int i = 1, j = 2;\n    swap(i, j);\n    printf(\"i=%d, j=%d\\n\", i, j);\n}",
       "lang": "C-like",
       "out": "값 전달:      i=1, j=2\n참조 전달:    i=2, j=1\n값-결과 전달: i=2, j=1\n이름 전달:    i=2, j=1",
       "note": "실제 C는 값 전달이라 i=1, j=2를 출력합니다(gcc로 확인). 나머지는 같은 코드를 각 방식으로 해석했을 때입니다.",
       "error": false,
       "outLabel": "방식별 출력"
      }
     ],
     "steps": [
      "전달 방식을 확인한다.",
      "그 방식대로 a, b가 i, j와 어떤 관계인지(복사본 / 별칭 / 식) 정한다.",
      "본문을 실행한다.",
      "끝난 뒤 i, j에 무엇이 반영되는지 본다."
     ],
     "trap": [
      "\"C에서 swap(i, j)가 안 되는 것은 버그\"가 아니라 C가 값 전달이기 때문입니다."
     ],
     "recap": "swap(i, j) 결과는 전달 방식에 따라 다르다: 값 전달 1, 2 / 참조·값-결과·이름 전달 2, 1.",
     "source": "PDF 17쪽"
    },
    "quizzes": [
     [
      "실제 C에서 원문 17쪽 swap(i, j)(i = 1, j = 2) 후 출력은?",
      [
       "i=1, j=2",
       "i=2, j=1",
       "i=2, j=2"
      ],
      "C는 값 전달이라 a, b는 복사본입니다.",
      [
       "값 전달 결과입니다.",
       "참조 전달이었을 때입니다.",
       "어느 방식의 결과도 아닙니다."
      ]
     ],
     [
      "원문이 swap 예제의 결과에 대해 한 말은?",
      [
       "상황(전달 방식)에 따라 다르다",
       "항상 i=2, j=1",
       "항상 컴파일 오류"
      ],
      "원문 17쪽: It depends…"
     ]
    ],
    "image": "pages/pl11-17.jpg",
    "text": "Example\n● What is the result?\nvoid swap(int a, int b) {\nint temp;\ntemp = a;\na = b;\nb = temp;\n}\nmain(){\nint i=1, j=2;\nswap(i,j);\nprintf(“i=%d, j=%d\\n”, i, j);\n}\n•\nIt depends…\n17",
    "quiz": [
     "실제 C에서 원문 17쪽 swap(i, j)(i = 1, j = 2) 후 출력은?",
     [
      "i=1, j=2",
      "i=2, j=1",
      "i=2, j=2"
     ],
     "C는 값 전달이라 a, b는 복사본입니다."
    ],
    "quizReasons": [
     "값 전달 결과입니다.",
     "참조 전달이었을 때입니다.",
     "어느 방식의 결과도 아닙니다."
    ]
   },
   {
    "page": 18,
    "title": "네 가지 매개변수 전달 방식",
    "explanation": "이 장에서 다루는 매개변수 전달 방식은 네 가지입니다.",
    "kind": "lesson",
    "lesson": {
     "core": [
      "값 전달(Pass/Call by Value)",
      "참조 전달(Pass/Call by Reference)",
      "값-결과 전달(Pass/Call by Value-Result)",
      "이름 전달(Pass/Call by Name)"
     ],
     "analogy": "물건을 넘기는 네 방법: 복사본 주기, 원본 주기, 복사본 줬다가 끝나면 원본에 덮어쓰기, \"필요할 때 이 주소에서 가져가\"라는 쪽지 주기.",
     "examples": [
      {
       "title": "한 줄 요약",
       "code": "값 전달       : 값을 복사해 넘김. 원본 불변.\n참조 전달     : 주소를 넘겨 별칭(alias). 원본이 바로 바뀜.\n값-결과 전달  : 값 복사 → 끝날 때 다시 복사해 돌려줌. 별칭 없는 참조 전달.\n이름 전달     : 식을 그대로 넘겨 쓸 때마다 다시 평가(Algol 60).",
       "lang": "",
       "out": "",
       "note": "(보충 정리)",
       "error": false
      }
     ],
     "steps": [
      "값을 넘기는가, 주소를 넘기는가, 식을 넘기는가를 본다.",
      "끝날 때 되돌려 주는지(값-결과) 본다."
     ],
     "trap": [
      "call by와 pass by는 같은 뜻입니다."
     ],
     "recap": "네 방식: 값 전달, 참조 전달, 값-결과 전달, 이름 전달.",
     "source": "PDF 18쪽"
    },
    "quizzes": [
     [
      "원문 18쪽의 네 가지 전달 방식에 들지 않는 것은?",
      [
       "Pass by Need",
       "Pass by Value-Result",
       "Pass by Name"
      ],
      "원문 18쪽: Value, Reference, Value-Result, Name. by need는 PL 10의 lazy evaluation에서 나왔습니다."
     ],
     [
      "\"별칭 없는 참조 전달\"이라 불리는 방식은?",
      [
       "값-결과 전달",
       "값 전달",
       "이름 전달"
      ],
      "원문 33쪽: Pass-by-Reference without aliasing."
     ]
    ],
    "image": "pages/pl11-18.jpg",
    "text": "Parameter Passing Mechanisms\n●\nPass/Call by Value\n●\nPass/Call by Reference\n●\nPass/Call by Value-Result\n●\nPass/Call by Name\n18",
    "quiz": [
     "원문 18쪽의 네 가지 전달 방식에 들지 않는 것은?",
     [
      "Pass by Need",
      "Pass by Value-Result",
      "Pass by Name"
     ],
     "원문 18쪽: Value, Reference, Value-Result, Name. by need는 PL 10의 lazy evaluation에서 나왔습니다."
    ]
   },
   {
    "page": 19,
    "title": "값 전달(Pass/Call by Value)",
    "explanation": "값 전달은 가장 흔한 방식입니다. 형식 매개변수를 실 매개변수의 값으로 바꿔 넣으므로, 형식 매개변수는 지역 변수처럼 동작하고 실 매개변수는 바뀌지 않습니다.",
    "kind": "lesson",
    "lesson": {
     "core": [
      "가장 흔한 방식(Most common one).",
      "형식 매개변수를 실 매개변수의 값으로 대체한다(값을 복사).",
      "실 매개변수: 바뀌지 않는다.",
      "형식 매개변수: 지역 변수처럼 동작한다(C, C++, Java, Pascal)."
     ],
     "analogy": "시험지 원본(실 매개변수)을 복사해 나눠 주는 것과 같습니다. 학생이 복사본에 낙서해도 원본은 깨끗합니다.",
     "examples": [
      {
       "title": "값 전달은 원본을 바꾸지 못한다",
       "code": "#include <stdio.h>\nvoid f(int a) { a = 100; }\nint main(void) {\n    int i = 1;\n    f(i);\n    printf(\"%d\\n\", i);\n    return 0;\n}",
       "lang": "C",
       "out": "1",
       "note": "f 안의 a는 i의 복사본이라 a = 100은 i에 영향이 없습니다. (보충 예제, gcc로 실행 확인)",
       "error": false
      }
     ],
     "steps": [
      "실 매개변수의 값을 계산한다.",
      "그 값을 형식 매개변수(새 지역 변수)에 복사한다.",
      "본문은 형식 매개변수만 바꾼다.",
      "끝나면 형식 매개변수는 사라지고, 실 매개변수는 그대로다."
     ],
     "trap": [
      "포인터·배열·객체를 넘길 때도 값 전달이지만, \"복사되는 값\"이 주소라서 가리키는 대상은 바뀔 수 있습니다(21~25쪽)."
     ],
     "recap": "값 전달: 실 매개변수의 값을 형식 매개변수에 복사. 실 매개변수 불변, 형식 매개변수는 지역 변수(C, C++, Java, Pascal).",
     "source": "PDF 19쪽"
    },
    "quizzes": [
     [
      "값 전달에서 실 매개변수는?",
      [
       "바뀌지 않는다",
       "형식 매개변수가 바뀌면 같이 바뀐다",
       "호출이 끝나면 0이 된다"
      ],
      "원문 19쪽: Actual parameters: no change."
     ],
     [
      "값 전달에서 형식 매개변수는 무엇처럼 동작하는가?",
      [
       "지역 변수",
       "전역 변수",
       "실 매개변수의 별칭"
      ],
      "원문 19쪽: Formal parameters: local variables.",
      [
       "원문 그대로입니다.",
       "함수 안에서만 존재합니다.",
       "별칭은 참조 전달입니다."
      ]
     ]
    ],
    "image": "pages/pl11-19.jpg",
    "text": "Pass/Call by Value\n● Caller:\n…\nf(i);\n…\nCallee:\ni\na\nint f(int a){\n...a...;\n}\n• Most common one\n• Replace formal parameters by the values of actual parameters\n• Actual parameters: no change\n• Formal parameters: local variables (C, C++, Java, Pascal)\n19",
    "quiz": [
     "값 전달에서 실 매개변수는?",
     [
      "바뀌지 않는다",
      "형식 매개변수가 바뀌면 같이 바뀐다",
      "호출이 끝나면 0이 된다"
     ],
     "원문 19쪽: Actual parameters: no change."
    ]
   },
   {
    "page": 20,
    "title": "값 전달로 swap 추적",
    "explanation": "값 전달에서는 a, b가 i, j의 값 1, 2를 복사해 받습니다. 본문에서 a와 b를 서로 바꿔도 복사본끼리 바뀔 뿐이라 i, j는 1, 2 그대로입니다.",
    "kind": "lesson",
    "lesson": {
     "core": [
      "호출 시: a = 1, b = 2 (i, j의 값 복사).",
      "temp = a → temp = 1.",
      "a = b → a = 2.  b = temp → b = 1.",
      "끝난 뒤: a = 2, b = 1은 사라지고, i = 1, j = 2 그대로.",
      "원문 그림의 상자(변수 칸)와 동그라미(값)로 i, j와 a, b가 따로 있음을 보여 준다."
     ],
     "analogy": "친구가 내 메모의 사진을 찍어 가서(복사) 사진 속 글자를 고쳐도 내 메모는 그대로입니다.",
     "examples": [
      {
       "title": "단계별 표",
       "code": "단계            i   j   a   b   temp\n호출 직후        1   2   1   2   -\ntemp = a        1   2   1   2   1\na = b           1   2   2   2   1\nb = temp        1   2   2   1   1\n반환 후          1   2   (사라짐)",
       "lang": "",
       "out": "i=1, j=2",
       "note": "원문 20쪽 그림을 표로 옮겼습니다.",
       "error": false,
       "outLabel": "출력"
      }
     ],
     "steps": [
      "i, j의 값을 a, b에 복사한다.",
      "본문을 a, b에 대해 실행한다.",
      "i, j는 한 번도 바뀌지 않는다.",
      "출력: i=1, j=2."
     ],
     "trap": [
      "값 전달 swap에서도 본문 안의 교환은 제대로 일어납니다. 다만 복사본(a, b)에서만 일어나므로 밖에 보이지 않습니다."
     ],
     "recap": "값 전달 swap: a, b(복사본)만 2, 1로 바뀌고 i, j는 1, 2 그대로.",
     "source": "PDF 20쪽"
    },
    "quizzes": [
     [
      "값 전달 swap(i, j)(i = 1, j = 2)에서 본문이 끝날 때 a, b의 값은?",
      [
       "a = 2, b = 1",
       "a = 1, b = 2",
       "a = 2, b = 2"
      ],
      "복사본끼리는 교환이 일어납니다."
     ],
     [
      "같은 호출 후 i, j는?",
      [
       "i = 1, j = 2",
       "i = 2, j = 1",
       "i = 2, j = 2"
      ],
      "a, b는 복사본이라 i, j에 반영되지 않습니다(원문 20쪽)."
     ]
    ],
    "image": "pages/pl11-20.jpg",
    "text": "Example: Pass/Call By Value\ni\n1\na\nvoid swap(int a, int b){\nint temp;\ntemp = a;\na = b;\nb = temp;\n}\nmain(){\nint i=1, j=2;\nswap(i,j);\nprintf(“i=%d, j=%d\\n”, i, j);\n}\nj\n2\nb\ni\n1\na\n1\nj\n2\nb\n2\ni\n1\na\n2\nj\n2\nb\n1\n20",
    "quiz": [
     "값 전달 swap(i, j)(i = 1, j = 2)에서 본문이 끝날 때 a, b의 값은?",
     [
      "a = 2, b = 1",
      "a = 1, b = 2",
      "a = 2, b = 2"
     ],
     "복사본끼리는 교환이 일어납니다."
    ]
   },
   {
    "page": 21,
    "title": "이것도 값 전달인가? (포인터·배열·객체)",
    "explanation": "C의 void f(int *p) { *p = 0; }, void f(int a[]) { a[0] = 0; }, Java의 void f(Vector v) { v.removeAll(); }는 모두 값 전달입니다. 다만 복사되는 값이 포인터(주소)이므로 가리키는 대상을 바꿀 수 있습니다.",
    "kind": "lesson",
    "lesson": {
     "core": [
      "C 포인터: void f(int *p) { *p = 0; }",
      "C 배열: void f(int a[]) { a[0] = 0; } — 배열은 첫 원소의 주소(포인터)로 전달된다.",
      "Java 객체: void f(Vector v) { v.removeAll(); } — 객체 참조(주소)가 전달된다.",
      "답: 예! 모두 (포인터의) 값 전달(Call by Value of Pointer)이다.",
      "주소의 복사본을 받으므로 *p, a[0], v.메서드()로 원래 대상을 바꿀 수 있다. 하지만 p, a, v 자체에 다른 주소를 대입해도 호출자의 변수는 바뀌지 않는다."
     ],
     "analogy": "집 주소가 적힌 쪽지를 복사해 주는 것입니다. 복사한 쪽지로 그 집에 가서 가구를 옮길 수는 있지만(대상 변경), 쪽지에 다른 주소를 적어도 원래 쪽지(호출자의 변수)는 그대로입니다.",
     "examples": [
      {
       "title": "대상 변경 vs 변수 변경",
       "code": "void f(int *p) {\n    *p = 0;       /* 가리키는 대상을 바꿈 → 호출자에게 보임 */\n    p = NULL;     /* p 자체를 바꿈       → 호출자의 포인터는 그대로 */\n}",
       "lang": "C",
       "out": "",
       "note": "이 차이가 22~25쪽 예제들의 핵심입니다. (보충 예제)",
       "error": false
      }
     ],
     "steps": [
      "넘기는 것이 포인터·배열·객체 참조인지 확인한다.",
      "전달 방식은 값 전달이고, 복사되는 값이 주소라는 것을 기억한다.",
      "본문이 \"가리키는 대상\"을 바꾸면 호출자에게 보인다.",
      "본문이 \"매개변수 자체\"에 새 주소를 넣으면 호출자에게 보이지 않는다."
     ],
     "trap": [
      "Java의 객체 전달을 \"참조 전달\"이라고 부르면 틀립니다. Java는 항상 값 전달이고, 그 값이 참조(주소)일 뿐입니다(40쪽)."
     ],
     "recap": "포인터·배열·Java 객체 전달도 값 전달(주소의 값 전달). 대상 변경은 보이고, 매개변수 자체 재대입은 안 보인다.",
     "source": "PDF 21쪽"
    },
    "quizzes": [
     [
      "Java의 void f(Vector v) { v.removeAll(); }의 전달 방식은?",
      [
       "값 전달(참조값의 값 전달)",
       "참조 전달",
       "이름 전달"
      ],
      "원문 21쪽: Yes! Call by Value (of Pointer).",
      [
       "원문 그대로입니다.",
       "Java에는 참조 전달이 없습니다.",
       "Algol 60의 방식입니다."
      ]
     ],
     [
      "void f(int *p)에서 호출자에게 영향을 주는 문장은?",
      [
       "*p = 0;",
       "p = NULL;",
       "int *r = p;"
      ],
      "가리키는 대상을 바꾸는 *p = 0만 호출자에게 보입니다."
     ]
    ],
    "image": "pages/pl11-21.jpg",
    "text": "Are these Pass/Call by Value?\n● C:\nvoid f(int *p) { *p = 0; }\nvoid f(int a[]) { a[0]=0; }\n● Java:\nvoid f(Vector v) { v.removeAll(); }\nYes! Call by Value (of Pointer)\n21",
    "quiz": [
     "Java의 void f(Vector v) { v.removeAll(); }의 전달 방식은?",
     [
      "값 전달(참조값의 값 전달)",
      "참조 전달",
      "이름 전달"
     ],
     "원문 21쪽: Yes! Call by Value (of Pointer)."
    ],
    "quizReasons": [
     "원문 그대로입니다.",
     "Java에는 참조 전달이 없습니다.",
     "Algol 60의 방식입니다."
    ]
   },
   {
    "page": 22,
    "title": "포인터 값 전달: *p = 0",
    "explanation": "q가 가리키는 칸의 값 1을, f가 받은 주소 복사본 p로 0으로 바꿉니다. p와 q는 같은 칸을 가리키므로 q[0]은 0이 됩니다.",
    "kind": "lesson",
    "lesson": {
     "core": [
      "q = malloc(...)으로 칸 하나를 만들고 *q = 1.",
      "f(q): q의 값(주소)이 p에 복사된다 → p와 q가 같은 칸을 가리킨다.",
      "*p = 0: 그 칸의 값을 0으로 바꾼다.",
      "printf(\"%d\\n\", q[0]); → 0",
      "원문의 상자-동그라미 그림(box and circle diagram): 상자는 변수, 화살표는 가리킴."
     ],
     "analogy": "같은 사물함 번호를 적은 쪽지 두 장(q, p)입니다. p 쪽지로 사물함 안 물건을 바꾸면 q 쪽지로 열어도 바뀐 물건이 보입니다.",
     "examples": [
      {
       "title": "원문 22쪽 코드 실행",
       "code": "void f(int *p) {\n    *p = 0;\n}\nmain() {\n    int *q;\n    q = (int *) malloc(sizeof(int));\n    *q = 1;\n    f(q);\n    printf(\"%d\\n\", q[0]);\n}",
       "lang": "C",
       "out": "0",
       "note": "q[0]은 *q와 같습니다. g++/gcc로 실행해 0을 확인했습니다.",
       "error": false
      }
     ],
     "steps": [
      "q가 가리키는 칸을 그린다(값 1).",
      "f(q) 호출: p 상자를 새로 그리고 q와 같은 칸을 가리키게 한다.",
      "*p = 0: 그 칸의 값을 0으로 고친다.",
      "q[0]을 읽으면 같은 칸이므로 0."
     ],
     "trap": [
      "p와 q는 서로 다른 변수(상자)입니다. 같은 것은 \"가리키는 칸\"뿐입니다."
     ],
     "recap": "f(q)에서 p는 q의 주소 복사본 → *p = 0이 q가 가리키는 칸을 바꿈 → q[0] = 0 출력.",
     "source": "PDF 22쪽"
    },
    "quizzes": [
     [
      "원문 22쪽 프로그램의 출력은?",
      [
       "0",
       "1",
       "쓰레기 값"
      ],
      "p와 q가 같은 칸을 가리키고 *p = 0으로 바꿨습니다.",
      [
       "원문 그림의 마지막 상태입니다.",
       "값을 바꾸기 전입니다.",
       "malloc 후 *q = 1로 초기화했습니다."
      ]
     ],
     [
      "f(q) 호출 직후 p와 q의 관계는?",
      [
       "서로 다른 변수지만 같은 칸을 가리킨다",
       "같은 변수다(별칭)",
       "p는 NULL이다"
      ],
      "값 전달로 주소가 복사됩니다."
     ]
    ],
    "image": "pages/pl11-22.jpg",
    "text": "Pass/Call by Value: Pointers\nvoid f(int *p){\n*p = 0;\n}\nmain() {\nint *q;\nq\nq = (int *)\nmalloc(sizeof(int));\n*q = 1;\nq\nf(q);\nprintf(\"%d\\n\", q[0]);\n}\n● What happens here?\nq\n?\nq\nq\n1\n?\np\nDraw Box and1Circle Diagram\nf(q);\n1\np\n0\np\n22",
    "quiz": [
     "원문 22쪽 프로그램의 출력은?",
     [
      "0",
      "1",
      "쓰레기 값"
     ],
     "p와 q가 같은 칸을 가리키고 *p = 0으로 바꿨습니다."
    ],
    "quizReasons": [
     "원문 그림의 마지막 상태입니다.",
     "값을 바꾸기 전입니다.",
     "malloc 후 *q = 1로 초기화했습니다."
    ]
   },
   {
    "page": 23,
    "title": "포인터 값 전달: p에 새 주소를 넣으면",
    "explanation": "f 안에서 p = malloc(...)으로 p에 새 칸의 주소를 넣으면, 그 뒤의 *p = 0은 새 칸을 바꿉니다. q는 여전히 원래 칸(값 1)을 가리키므로 1이 출력되고, 새 칸은 해제되지 않아 메모리 누수가 생깁니다.",
    "kind": "lesson",
    "lesson": {
     "core": [
      "f(q): p에 q의 주소가 복사된다.",
      "p = malloc(...): p만 새 칸을 가리키게 된다. q는 그대로.",
      "*p = 0: 새 칸이 0이 된다. 원래 칸은 1 그대로.",
      "printf → 1 (원문: print 1).",
      "f가 끝나면 p가 사라져 새 칸을 가리키는 포인터가 없다 → 메모리 누수(memory leak)."
     ],
     "analogy": "쪽지(p)에 적힌 사물함 번호를 지우고 새 사물함 번호를 적은 뒤 그 사물함에 물건을 넣은 것입니다. 원래 사물함(q)은 그대로고, 새 사물함은 번호를 아는 사람이 없어 영영 버려집니다.",
     "examples": [
      {
       "title": "원문 23쪽 코드 실행",
       "code": "void f(int *p) {\n    p = (int *) malloc(sizeof(int));\n    *p = 0;\n}\nmain() {\n    int *q;\n    q = (int *) malloc(sizeof(int));\n    *q = 1;\n    f(q);\n    printf(\"%d\\n\", q[0]);\n}",
       "lang": "C",
       "out": "1",
       "note": "값 전달이라 p = malloc(...)은 q에 영향이 없습니다. 실행해 1을 확인했습니다.",
       "error": false
      }
     ],
     "steps": [
      "호출 직후 p와 q는 같은 칸을 가리킨다.",
      "p에 새 주소를 대입 → p만 새 칸으로 옮겨 간다.",
      "*p = 0은 새 칸을 바꾼다.",
      "q[0]은 원래 칸 → 1. 새 칸은 누수."
     ],
     "trap": [
      "이 결과(1)가 바로 C가 \"참조 전달이 아니라 값 전달\"이라는 증거입니다. 참조 전달이었다면 q도 새 칸을 가리켜 0이 출력되었을 것입니다(31쪽 C++ 참조와 비교)."
     ],
     "recap": "f 안에서 p에 새 주소 대입 → q는 그대로 원래 칸 → 1 출력 + 새 칸은 메모리 누수.",
     "source": "PDF 23쪽"
    },
    "quizzes": [
     [
      "원문 23쪽 프로그램의 출력은?",
      [
       "1",
       "0",
       "컴파일 오류"
      ],
      "원문 23쪽: print 1, memory leak.",
      [
       "원문 그대로입니다.",
       "p가 가리키는 새 칸의 값입니다.",
       "정상적으로 컴파일됩니다."
      ]
     ],
     [
      "이 프로그램에서 메모리 누수가 생기는 이유는?",
      [
       "f 안에서 할당한 칸을 가리키는 포인터가 f가 끝나면 사라지기 때문",
       "q를 두 번 할당했기 때문",
       "printf가 메모리를 쓰기 때문"
      ],
      "p는 지역 변수라 f가 끝나면 사라지고, 새 칸은 해제되지 않습니다."
     ]
    ],
    "image": "pages/pl11-23.jpg",
    "text": "Pass/Call by Value: Pointers\n● C:\nvoid f(int *p) {\np = (int *) malloc(sizeof(int));\n*p = 0;\n}\nmain() {\nint *q;\nq = (int *) malloc(sizeof(int));\n*q = 1;\nf(q);\nprintf(\"%d\\n\", q[0]); //print 1\n}\n•\nWhat happens here? print 1, memory leak\n23",
    "quiz": [
     "원문 23쪽 프로그램의 출력은?",
     [
      "1",
      "0",
      "컴파일 오류"
     ],
     "원문 23쪽: print 1, memory leak."
    ],
    "quizReasons": [
     "원문 그대로입니다.",
     "p가 가리키는 새 칸의 값입니다.",
     "정상적으로 컴파일됩니다."
    ]
   },
   {
    "page": 24,
    "title": "배열의 값 전달: 배열→포인터 변환",
    "explanation": "C에서 배열을 인자로 넘기면 배열 전체가 복사되지 않고 첫 원소의 주소(&q[0])로 바뀌어 전달됩니다(Array-to-Pointer Decay). 그래서 p[0] = 0이 원래 배열 q를 바꿔 0이 출력됩니다.",
    "kind": "lesson",
    "lesson": {
     "core": [
      "void f(int p[]) — 배열을 매개변수로 받는다(실제로는 int *p와 같다).",
      "f(q): q는 &q[0]으로 바뀌어(Array-to-Pointer Decay) p에 복사된다.",
      "p[0] = 0은 q[0]과 같은 칸을 바꾼다.",
      "printf → 0.",
      "여전히 값 전달이다 — 복사된 값이 주소일 뿐."
     ],
     "analogy": "책 전체(배열)를 복사해 주는 대신 \"책장 몇 번째 칸\"(첫 원소 주소)만 알려 주는 것입니다. 받은 사람이 그 칸의 책을 고치면 원래 책장이 바뀝니다.",
     "examples": [
      {
       "title": "원문 24쪽 코드 실행",
       "code": "void f(int p[]) {\n    p[0] = 0;\n}\nmain() {\n    int q[10];\n    q[0] = 1;\n    f(q);\n    printf(\"%d\\n\", q[0]);\n}",
       "lang": "C",
       "out": "0",
       "note": "배열 이름 q가 첫 원소 주소로 변환되어 전달됩니다. 실행해 0을 확인했습니다.",
       "error": false
      }
     ],
     "steps": [
      "배열 인자 q를 &q[0]으로 바꾼다.",
      "그 주소를 p에 복사한다.",
      "p[0]은 *(p + 0) = q[0]과 같은 칸.",
      "그 칸을 0으로 바꾸면 q[0] = 0."
     ],
     "trap": [
      "C 함수 안에서 sizeof(p)는 배열 크기가 아니라 포인터 크기입니다. 배열이 포인터로 바뀌었기 때문입니다(보충 설명)."
     ],
     "recap": "C 배열 인자 = 첫 원소 주소(Array-to-Pointer Decay)의 값 전달 → p[0] = 0이 q[0]을 바꿈 → 0 출력.",
     "source": "PDF 24쪽"
    },
    "quizzes": [
     [
      "원문 24쪽 프로그램의 출력은?",
      [
       "0",
       "1",
       "쓰레기 값"
      ],
      "원문 24쪽: Array-to-Pointer Decay: &q[0] => p로, 0 출력."
     ],
     [
      "C에서 배열을 함수 인자로 넘길 때 실제로 전달되는 것은?",
      [
       "첫 원소의 주소",
       "배열 전체의 복사본",
       "배열의 크기"
      ],
      "배열 → 포인터 변환(Array-to-Pointer Decay).",
      [
       "원문 그대로입니다.",
       "배열은 통째로 복사되지 않습니다.",
       "크기 정보는 전달되지 않습니다."
      ]
     ]
    ],
    "image": "pages/pl11-24.jpg",
    "text": "Pass/Call by Value: Arrays\n● C:\nvoid f(int p[]) { //배열을 매개 변수\np[0] = 0;\n}\nmain() {\nint q[10];\nq[0]=1;\nf(q);\nprintf(\"%d\\n\", q[0]);\n}\n•\nWhat happens here? Array-to-Pointer Decay: &q[0] => p로, 0 출력\n24",
    "quiz": [
     "원문 24쪽 프로그램의 출력은?",
     [
      "0",
      "1",
      "쓰레기 값"
     ],
     "원문 24쪽: Array-to-Pointer Decay: &q[0] => p로, 0 출력."
    ]
   },
   {
    "page": 25,
    "title": "Java 객체의 값 전달",
    "explanation": "Java에서 객체를 넘기면 vec이 가리키는 메모리 주소가 v로 복사됩니다. vec과 v가 같은 객체를 가리키므로 v.removeAllElements()로 원소를 모두 지우면 vec.size()는 0입니다.",
    "kind": "lesson",
    "lesson": {
     "core": [
      "Vector<Integer> vec = new Vector<Integer>(); vec.addElement(1);",
      "f(vec): vec이 가리키는 주소를 v에 복사 → vec과 v가 같은 객체를 가리킨다.",
      "v.removeAllElements(): 그 객체의 원소를 모두 삭제.",
      "System.out.println(vec.size()); → 0",
      "Java는 값 전달이다. 객체 자체가 아니라 객체 참조(주소)가 복사된다."
     ],
     "analogy": "같은 쇼핑 카트를 가리키는 두 개의 카트 번호표입니다. 친구(v)가 카트를 비우면 내 번호표(vec)로 봐도 카트는 비어 있습니다.",
     "examples": [
      {
       "title": "원문 25쪽 코드와 비교 예",
       "code": "import java.util.*;\npublic class V {\n    static void f(Vector<Integer> v) { v.removeAllElements(); }\n    static void g(Vector<Integer> v) { v = new Vector<Integer>(); v.addElement(9); }\n    public static void main(String[] a) {\n        Vector<Integer> vec = new Vector<Integer>();\n        vec.addElement(1);\n        f(vec);\n        System.out.println(vec.size());\n        vec.addElement(1);\n        g(vec);\n        System.out.println(vec.size());\n    }\n}",
       "lang": "Java",
       "out": "0\n1",
       "note": "f는 같은 객체를 비워 0. g는 v에 새 객체를 대입했을 뿐이라 vec은 그대로 원소 1개 → 1. Java가 값 전달이라는 증거입니다(23쪽 C 예제와 같은 구조). g는 보충 예제입니다. javac로 실행 확인.",
       "error": false
      }
     ],
     "steps": [
      "객체 참조(주소)가 v에 복사된다.",
      "v.메서드()로 객체 내용을 바꾸면 vec으로도 보인다.",
      "v = new …로 v 자체를 바꾸면 vec은 그대로다."
     ],
     "trap": [
      "\"Java 객체는 참조로 전달된다\"는 말은 엄밀히 틀립니다. 참조값이 값으로 전달됩니다."
     ],
     "recap": "Java 객체 전달: vec의 주소가 v로 복사(값 전달) → 같은 객체 → removeAllElements 후 vec.size() = 0.",
     "source": "PDF 25쪽"
    },
    "quizzes": [
     [
      "원문 25쪽 프로그램의 출력은?",
      [
       "0",
       "1",
       "예외 발생"
      ],
      "vec과 v가 같은 객체를 가리키고 원소를 모두 지웠습니다.",
      [
       "원문 그대로입니다.",
       "객체를 공유하므로 1이 아닙니다.",
       "정상 실행됩니다."
      ]
     ],
     [
      "Java에서 메서드 안에서 v = new Vector<Integer>();를 하면 호출자의 vec은?",
      [
       "바뀌지 않는다",
       "새 객체를 가리키게 된다",
       "null이 된다"
      ],
      "값 전달이므로 v 자체의 재대입은 호출자에게 보이지 않습니다."
     ]
    ],
    "image": "pages/pl11-25.jpg",
    "text": "Pass/Call by Value: Java Objects\n● Java:\nvoid f(Vector<Integer> v) {\nv.removeAllElements();\n}\nmain() {\nVector<Integer> vec = new Vector<Integer>();\nvec.addElement(1);\nf(vec);\nSystem.out.println(vec.size());\n}\n•\nWhat happens here? vec 이 가리키는 메모리 주소를 copy 후 (vec과 v 는\n같은 주소를 가리킴) elements 모두 삭제 => vec size 는 0\n25",
    "quiz": [
     "원문 25쪽 프로그램의 출력은?",
     [
      "0",
      "1",
      "예외 발생"
     ],
     "vec과 v가 같은 객체를 가리키고 원소를 모두 지웠습니다."
    ],
    "quizReasons": [
     "원문 그대로입니다.",
     "객체를 공유하므로 1이 아닙니다.",
     "정상 실행됩니다."
    ]
   },
   {
    "page": 26,
    "title": "참조 전달(Pass/Call by Reference)",
    "explanation": "참조 전달에서는 실 매개변수의 주소가 형식 매개변수에 전달되어, 형식 매개변수가 실 매개변수의 별칭(alias)이 됩니다. 형식 매개변수를 바꾸면 실 매개변수가 바로 바뀝니다.",
    "kind": "lesson",
    "lesson": {
     "core": [
      "형식 매개변수가 실 매개변수의 별칭(alias)이 된다.",
      "실 매개변수의 주소가 형식 매개변수에 전달된다.",
      "실 매개변수: 형식 매개변수가 바뀌면 같이 바뀐다.",
      "예: Fortran(유일한 전달 방식), C++(참조 타입 &), Pascal(var)."
     ],
     "analogy": "별칭은 같은 사람의 다른 이름입니다. \"재현\"과 \"jaehyun\"이 같은 사람이듯, a와 i는 같은 칸의 두 이름이 됩니다.",
     "examples": [
      {
       "title": "C++ 참조 매개변수",
       "code": "#include <cstdio>\nvoid f(int &a) { a = 100; }\nint main() {\n    int i = 1;\n    f(i);\n    printf(\"%d\\n\", i);\n}",
       "lang": "C++",
       "out": "100",
       "note": "a는 i의 별칭이라 a = 100은 곧 i = 100입니다. 19쪽 값 전달 예제(결과 1)와 비교하세요. (보충 예제, g++로 실행 확인)",
       "error": false
      }
     ],
     "steps": [
      "실 매개변수의 주소를 넘긴다.",
      "형식 매개변수는 그 주소의 칸을 가리키는 다른 이름이 된다.",
      "본문에서 형식 매개변수를 바꾸면 그 칸(= 실 매개변수)이 바뀐다."
     ],
     "trap": [
      "C에는 참조 전달이 없습니다. int &a는 C++ 문법이고, C에서는 포인터로 흉내만 냅니다(28쪽)."
     ],
     "recap": "참조 전달: 주소를 넘겨 형식 매개변수 = 실 매개변수의 별칭. 변경이 바로 반영. Fortran(유일), C++ &, Pascal var.",
     "source": "PDF 26쪽"
    },
    "quizzes": [
     [
      "참조 전달에서 형식 매개변수는 실 매개변수의 무엇이 되는가?",
      [
       "별칭(alias)",
       "복사본",
       "식(expression)"
      ],
      "원문 26쪽: Formal parameters become alias of actual parameters."
     ],
     [
      "원문에 따르면 참조 전달만 유일한 전달 방식인 언어는?",
      [
       "Fortran",
       "Java",
       "C"
      ],
      "원문 26쪽: Fortran: the only parameter passing mechanism is this.",
      [
       "원문 그대로입니다.",
       "Java는 값 전달뿐입니다.",
       "C는 값 전달뿐입니다."
      ]
     ],
     [
      "Pascal에서 참조 전달을 나타내는 키워드는?",
      [
       "var",
       "&",
       "ref"
      ],
      "원문 26쪽: C++ (reference type, &), Pascal (var)."
     ]
    ],
    "image": "pages/pl11-26.jpg",
    "text": "Pass/Call by Reference\n● Caller:\n…\nf(i);\n…\ni\nCallee:\nint f(int &a){\n...a...;\n}\na\n● Formal parameters become alias of actual parameters\n○ actual parameters’ address is passed to formal parameters.\n● Actual parameters: changed by changes to formal parameters\n● Examples:\n○\n○\nFortran: the only parameter passing mechanism is this.\nC++ (reference type, &), Pascal (var)\n26",
    "quiz": [
     "참조 전달에서 형식 매개변수는 실 매개변수의 무엇이 되는가?",
     [
      "별칭(alias)",
      "복사본",
      "식(expression)"
     ],
     "원문 26쪽: Formal parameters become alias of actual parameters."
    ]
   },
   {
    "page": 27,
    "title": "참조 전달로 swap 추적",
    "explanation": "C++ 참조 매개변수 int &a, int &b를 쓰면 a, b가 i, j의 별칭이 되어 교환이 i, j에 그대로 일어납니다. 출력은 i=2, j=1입니다. 이 문법은 C에서는 쓸 수 없습니다.",
    "kind": "lesson",
    "lesson": {
     "core": [
      "void swap(int &a, int &b) — C++ 문법(C에서는 유효하지 않음).",
      "호출 시 a ≡ i, b ≡ j (별칭).",
      "temp = a → 1, a = b → i = 2, b = temp → j = 1.",
      "출력: i=2, j=1."
     ],
     "analogy": "같은 사물함을 두 이름으로 부르는 것이라, a 사물함과 b 사물함의 물건을 바꾸면 곧 i, j 사물함의 물건이 바뀐 것입니다.",
     "examples": [
      {
       "title": "원문 27쪽 코드 실행(C++)",
       "code": "#include <cstdio>\nvoid swap(int &a, int &b) {\n    int temp;\n    temp = a;\n    a = b;\n    b = temp;\n}\nint main() {\n    int i = 1, j = 2;\n    swap(i, j);\n    printf(\"i=%d, j=%d\\n\", i, j);\n}",
       "lang": "C++",
       "out": "i=2, j=1",
       "note": "g++로 실행해 확인했습니다. (C++ 표준 라이브러리에도 std::swap이 있어 이름이 겹칠 수 있지만, using namespace std;가 없으면 문제없습니다.)",
       "error": false
      }
     ],
     "steps": [
      "a, b를 i, j의 다른 이름으로 본다.",
      "temp = a: temp = i = 1.",
      "a = b: i = j = 2.",
      "b = temp: j = 1."
     ],
     "trap": [
      "참조 전달 swap은 호출 즉시 i, j가 바뀝니다. 값-결과 전달은 끝날 때 한꺼번에 복사됩니다(34쪽). 이 예에서는 결과가 같지만 별칭 문제가 있으면 다를 수 있습니다(35쪽)."
     ],
     "recap": "참조 전달 swap: a, b가 i, j의 별칭 → 교환이 바로 반영 → i=2, j=1. (C++ 문법, C 불가)",
     "source": "PDF 27쪽"
    },
    "quizzes": [
     [
      "원문 27쪽 C++ swap(i, j)(i = 1, j = 2) 후 출력은?",
      [
       "i=2, j=1",
       "i=1, j=2",
       "i=2, j=2"
      ],
      "참조 전달이라 교환이 i, j에 반영됩니다."
     ],
     [
      "void swap(int &a, int &b)를 C 컴파일러로 컴파일하면?",
      [
       "오류(참조 &는 C++ 문법)",
       "정상 컴파일",
       "경고만 나고 값 전달로 동작"
      ],
      "원문 27쪽: C++ syntax. Not valid in C."
     ]
    ],
    "image": "pages/pl11-27.jpg",
    "text": "Example: Pass/Call By Reference\nC++ syntax. Not valid in C\nvoid swap(int &a, int &b) {\nint temp;\ntemp = a;\na = b;\nb = temp;\n}\nmain(){\nint i=1, j=2;\nswap(i,j);\nprintf(“i=%d, j=%d\\n”, i, j);\n}\ni\n1\na\nj\n2\nb\ni\n1\na\nj\n2\nb\ni\n2\na\nj\n1\nb\n27",
    "quiz": [
     "원문 27쪽 C++ swap(i, j)(i = 1, j = 2) 후 출력은?",
     [
      "i=2, j=1",
      "i=1, j=2",
      "i=2, j=2"
     ],
     "참조 전달이라 교환이 i, j에 반영됩니다."
    ]
   },
   {
    "page": 28,
    "title": "C에서 참조 전달 흉내 내기",
    "explanation": "C에는 참조 전달이 없어서 주소(&q)를 포인터 매개변수로 넘겨 흉내 냅니다. f(&q)로 *p = 0을 하면 q가 0이 됩니다. 하지만 이것은 여전히 \"주소의 값 전달\"입니다.",
    "kind": "lesson",
    "lesson": {
     "core": [
      "void f(int *p) { *p = 0; }  …  int q = 1; f(&q);",
      "&q(q의 주소)가 p에 복사된다 → *p는 q 자체.",
      "*p = 0 → q = 0. printf → 0.",
      "원문 질문: \"It is really pass-by-value. Why?\" — 전달된 것은 주소 값의 복사본이기 때문(다음 쪽)."
     ],
     "analogy": "친구에게 내 사물함 번호(주소)를 복사해 주면 친구가 내 사물함 물건을 바꿀 수 있습니다. 그래도 친구가 받은 것은 번호의 \"복사본\"입니다.",
     "examples": [
      {
       "title": "원문 28쪽 코드 실행",
       "code": "void f(int *p) {\n    *p = 0;\n}\nmain() {\n    int q;\n    q = 1;\n    f(&q);\n    printf(\"%d\\n\", q);\n}",
       "lang": "C",
       "out": "0",
       "note": "참조 전달처럼 q가 바뀝니다. 실행해 0을 확인했습니다.",
       "error": false
      }
     ],
     "steps": [
      "호출할 때 &로 변수의 주소를 넘긴다.",
      "함수는 포인터 매개변수로 받는다.",
      "*p로 원래 변수를 읽고 쓴다.",
      "p 자체는 주소의 복사본이다(값 전달)."
     ],
     "trap": [
      "C의 scanf(\"%d\", &x)가 x를 바꿀 수 있는 이유도 같습니다. 주소를 값으로 넘겼기 때문입니다."
     ],
     "recap": "C는 f(&q) + int *p + *p로 참조 전달을 흉내 낸다 → q = 0. 하지만 주소 값을 복사한 값 전달이다.",
     "source": "PDF 28쪽"
    },
    "quizzes": [
     [
      "원문 28쪽 프로그램의 출력은?",
      [
       "0",
       "1",
       "주소 값"
      ],
      "*p = 0이 q를 바꿉니다."
     ],
     [
      "C의 f(&q)가 \"실은 값 전달\"인 이유는?",
      [
       "q의 주소 값이 p에 복사되어 전달되기 때문",
       "q가 전역 변수이기 때문",
       "C++과 같은 참조 타입이기 때문"
      ],
      "원문 28쪽 질문 \"It is really pass-by-value. Why?\"의 답입니다."
     ]
    ],
    "image": "pages/pl11-28.jpg",
    "text": "Pass/Call by Reference: How to mimic it in C?\n•\nC:\nvoid f(int *p) {\n•\nIt is really pass-by-value. Why?\n*p = 0;\n}\nmain() {\nq\n1\np\nq\n0\np\nint q;\nq = 1;\nf(&q);\nprintf(“%d\\n”, q);\n}\n28",
    "quiz": [
     "원문 28쪽 프로그램의 출력은?",
     [
      "0",
      "1",
      "주소 값"
     ],
     "*p = 0이 q를 바꿉니다."
    ]
   },
   {
    "page": 29,
    "title": "정말 값 전달이다: p에 새 주소를 넣으면",
    "explanation": "f(&q)로 받은 p에 malloc으로 새 주소를 넣으면 *p = 0은 새 칸을 바꾸고 q는 1 그대로입니다. 진짜 참조 전달이라면 이런 일이 없었을 것입니다.",
    "kind": "lesson",
    "lesson": {
     "core": [
      "f(&q): p에 q의 주소가 복사된다.",
      "p = malloc(...): p만 새 칸을 가리킨다(원문 그림의 빨간 화살표).",
      "*p = 0: 새 칸이 0.",
      "printf(\"%d\\n\", q); → 1. 새 칸은 메모리 누수.",
      "결론: C의 포인터 전달은 참조 전달이 아니라 값 전달이다."
     ],
     "analogy": "받은 사물함 번호 쪽지에 새 번호를 적으면, 이후 작업은 새 사물함에서 일어납니다. 원래 사물함(q)은 손대지 않은 그대로입니다.",
     "examples": [
      {
       "title": "원문 29쪽 코드 실행",
       "code": "void f(int *p) {\n    p = (int *) malloc(sizeof(int));\n    *p = 0;\n}\nmain() {\n    int q;\n    q = 1;\n    f(&q);\n    printf(\"%d\\n\", q);\n}",
       "lang": "C",
       "out": "1",
       "note": "23쪽과 같은 구조입니다. 실행해 1을 확인했습니다.",
       "error": false
      }
     ],
     "steps": [
      "p가 처음에는 q를 가리킨다.",
      "p에 새 주소를 대입 → p는 새 칸을 가리킨다.",
      "*p = 0은 새 칸에만 영향.",
      "q는 1 그대로."
     ],
     "trap": [
      "\"포인터를 넘기면 참조 전달\"이라고 외우면 이 문제를 틀립니다. 포인터 변수 자체를 바꾸는 것은 호출자에게 보이지 않습니다."
     ],
     "recap": "f(&q) 안에서 p에 새 주소 → q는 1 그대로(+ 누수). C 포인터 전달은 값 전달.",
     "source": "PDF 29쪽"
    },
    "quizzes": [
     [
      "원문 29쪽 프로그램의 출력은?",
      [
       "1",
       "0",
       "컴파일 오류"
      ],
      "p가 새 칸을 가리킨 뒤 *p = 0을 했으므로 q는 그대로입니다.",
      [
       "원문 그림의 결과입니다.",
       "새 칸의 값입니다.",
       "정상 컴파일됩니다."
      ]
     ],
     [
      "f 안의 p = (int *) malloc(sizeof(int));이 바꾸는 것은?",
      [
       "f의 지역 변수 p만(q는 그대로)",
       "main의 q",
       "q와 p 모두"
      ],
      "p는 &q 값의 복사본이므로 p에 새 주소를 넣어도 q에는 영향이 없습니다. 참조로 넘기는 31쪽 C++ int *&p 예제와 비교하세요.",
      [
       "값 전달이라 복사본만 바뀝니다.",
       "q는 1 그대로 출력됩니다.",
       "q는 바뀌지 않습니다."
      ]
     ]
    ],
    "image": "pages/pl11-29.jpg",
    "text": "It is really pass-by-value\n•\nC:\nvoid f(int *p) {\np = (int *) malloc(sizeof(int));\n*p = 0;\n}\nmain() {\nq\n1\nint q;\nq = 1;\nf(&q);\nprintf(“%d\\n”, q);\np\n0\n}\n•\nWhat happens here?\n29",
    "quiz": [
     "원문 29쪽 프로그램의 출력은?",
     [
      "1",
      "0",
      "컴파일 오류"
     ],
     "p가 새 칸을 가리킨 뒤 *p = 0을 했으므로 q는 그대로입니다."
    ],
    "quizReasons": [
     "원문 그림의 결과입니다.",
     "새 칸의 값입니다.",
     "정상 컴파일됩니다."
    ]
   },
   {
    "page": 30,
    "title": "C++ 포인터에 대한 참조: *p = 0",
    "explanation": "C++의 int *&p는 \"포인터에 대한 참조\"입니다. p는 q의 별칭이므로 *p = 0은 q가 가리키는 a[0]을 바꿉니다. q[0]과 a[0] 모두 0이 됩니다.",
    "kind": "lesson",
    "lesson": {
     "core": [
      "void f(int * &p) — p는 포인터 변수 q의 별칭.",
      "q = a: q가 배열 a의 첫 칸을 가리킨다(a[0] = 1).",
      "f(q): p ≡ q.",
      "*p = 0 → a[0] = 0.",
      "출력: q[0] = 0, a[0] = 0."
     ],
     "analogy": "q라는 쪽지 자체를 p라는 다른 이름으로 빌려준 것입니다. 쪽지가 가리키는 사물함(a[0])의 물건을 바꾸면 q로 봐도, a로 봐도 바뀌어 있습니다.",
     "examples": [
      {
       "title": "원문 30쪽 코드 실행",
       "code": "#include <iostream>\nusing namespace std;\nvoid f(int * &p) { *p = 0; }\nint main() {\n    int *q;\n    int a[10];\n    a[0] = 1;\n    q = a;\n    f(q);\n    cout << q[0] << endl;\n    cout << a[0] << endl;\n}",
       "lang": "C++",
       "out": "0\n0",
       "note": "이 예에서는 22쪽 C 포인터 값 전달과 결과가 같습니다. 차이는 p 자체에 새 주소를 넣을 때 드러납니다(31쪽). g++로 실행 확인.",
       "error": false
      }
     ],
     "steps": [
      "q가 a[0]을 가리키게 한다.",
      "f(q)에서 p를 q의 별칭으로 둔다.",
      "*p = 0은 q가 가리키는 a[0]을 바꾼다.",
      "q[0], a[0] 모두 0."
     ],
     "trap": [
      "int *&p는 오른쪽에서 왼쪽으로 읽습니다: p는 참조(&)인데, int 포인터(int *)에 대한 참조입니다."
     ],
     "recap": "int *&p = 포인터에 대한 참조(p ≡ q). *p = 0 → a[0] = 0 → q[0] = 0, a[0] = 0.",
     "source": "PDF 30쪽"
    },
    "quizzes": [
     [
      "원문 30쪽 프로그램의 두 출력은?",
      [
       "0, 0",
       "0, 1",
       "1, 1"
      ],
      "p ≡ q이고 q는 a[0]을 가리키므로 a[0] = 0."
     ],
     [
      "void f(int * &p)에서 p는?",
      [
       "int 포인터 변수에 대한 참조(별칭)",
       "int 값의 복사본",
       "배열 전체의 복사본"
      ],
      "원문 30쪽 제목: C++ Reference-to-Pointer."
     ]
    ],
    "image": "pages/pl11-30.jpg",
    "text": "Pass/Call by Reference: C++ Reference-to-Pointer\n● C++:\nvoid f(int * &p) { *p = 0; }\nmain(){\nint *q;\nint a[10];\na[0]=1;\nq=a;\nf(q);\ncout << q[0] << endl;\ncout << a[0] << endl;\n}\n•\nDraw box and circle diagram\nq\na\np\n1\n0\nq\n…\nq+1\nWhat happens here?\n30",
    "quiz": [
     "원문 30쪽 프로그램의 두 출력은?",
     [
      "0, 0",
      "0, 1",
      "1, 1"
     ],
     "p ≡ q이고 q는 a[0]을 가리키므로 a[0] = 0."
    ]
   },
   {
    "page": 31,
    "title": "C++ 포인터에 대한 참조: p에 새 주소를 넣으면",
    "explanation": "이번에는 f 안에서 p = new int로 p에 새 주소를 넣습니다. p가 q의 별칭이므로 q도 새 칸을 가리키게 됩니다. 그래서 q[0]은 새 칸의 0이고, a[0]은 1 그대로입니다.",
    "kind": "lesson",
    "lesson": {
     "core": [
      "void f(int * &p) { p = new int; *p = 0; }",
      "p ≡ q이므로 p = new int는 곧 q = new int (원문 그림의 X: q가 a를 가리키던 화살표가 끊김).",
      "*p = 0 → 새 칸 = 0.",
      "printf(\"%d, %d\\n\", q[0], a[0]); → 0, 1",
      "29쪽 C 예제(값 전달, q 불변)와 정반대 — 이것이 참조 전달의 효과다."
     ],
     "analogy": "이번에는 쪽지 자체(q)를 빌려줬기 때문에, 친구가 쪽지에 새 사물함 번호를 적으면 내 쪽지(q)도 새 번호가 됩니다. 원래 사물함(a)은 그대로입니다.",
     "examples": [
      {
       "title": "원문 31쪽 코드 실행",
       "code": "#include <cstdio>\nvoid f(int * &p) { p = new int; *p = 0; }\nint main() {\n    int *q;\n    int a[10];\n    a[0] = 1;\n    q = a;\n    f(q);\n    printf(\"%d, %d\\n\", q[0], a[0]);\n}",
       "lang": "C++",
       "out": "0, 1",
       "note": "g++로 실행해 0, 1을 확인했습니다. 29쪽 C 예제에서는 q가 바뀌지 않았던 것과 비교하세요.",
       "error": false
      }
     ],
     "steps": [
      "처음에 q는 a[0]을 가리킨다.",
      "f(q)에서 p ≡ q.",
      "p = new int → q도 새 칸을 가리킨다.",
      "*p = 0 → 새 칸 0. a[0]은 1 그대로."
     ],
     "trap": [
      "q[0]과 a[0]이 달라지는 이유는 q가 더 이상 a를 가리키지 않기 때문입니다."
     ],
     "recap": "int *&p에 새 주소 대입 → q도 새 칸을 가리킴 → q[0] = 0, a[0] = 1. 값 전달(29쪽)과 반대.",
     "source": "PDF 31쪽"
    },
    "quizzes": [
     [
      "원문 31쪽 프로그램의 출력은?",
      [
       "0, 1",
       "0, 0",
       "1, 1"
      ],
      "q는 새 칸(0), a[0]은 그대로 1.",
      [
       "원문 주석 그대로입니다.",
       "30쪽 예제의 결과입니다.",
       "q가 새 칸을 가리키므로 q[0]은 0입니다."
      ]
     ],
     [
      "f(q) 호출 후 q가 가리키는 곳은?",
      [
       "f 안에서 new로 만든 새 칸",
       "여전히 a[0]",
       "NULL"
      ],
      "p가 q의 별칭이라 p = new int가 q를 바꿉니다."
     ]
    ],
    "image": "pages/pl11-31.jpg",
    "text": "Pass/Call-by-Reference: C++ Reference-to-Pointer\n● C++:\nvoid f(int * &p) { p = new int; *p = 0; }\nint main(){\nq\nint *q;\nint a[10];\nX\na[0]=1;\n1\nq=a;\na\nf(q);\nprintf(\"%d, %d\\n\", q[0], a[0]); // 0, 1\n}\n•\np\n0\n…\nWhat happens here?\n31",
    "quiz": [
     "원문 31쪽 프로그램의 출력은?",
     [
      "0, 1",
      "0, 0",
      "1, 1"
     ],
     "q는 새 칸(0), a[0]은 그대로 1."
    ],
    "quizReasons": [
     "원문 주석 그대로입니다.",
     "30쪽 예제의 결과입니다.",
     "q가 새 칸을 가리키므로 q[0]은 0입니다."
    ]
   },
   {
    "page": 32,
    "title": "C++ 배열에 대한 참조",
    "explanation": "void f(int (&p)[10])는 크기 10인 int 배열에 대한 참조입니다. f(a)로 부르면 p ≡ a이므로 p[0] = 0이 a[0]을 바꿉니다. q도 a를 가리키므로 q[0], a[0] 모두 0입니다.",
    "kind": "lesson",
    "lesson": {
     "core": [
      "void f(int (&p)[10]) { p[0] = 0; } — 배열 전체에 대한 참조(크기 10이 타입에 포함).",
      "q = a: q가 a의 첫 칸을 가리킨다.",
      "f(a): p ≡ a (배열이 포인터로 바뀌지 않는다).",
      "p[0] = 0 → a[0] = 0.",
      "printf(\"%d, %d\\n\", q[0], a[0]); → 0, 0"
     ],
     "analogy": "책장(배열) 자체를 다른 이름 p로 빌려준 것입니다. p 책장의 첫 칸을 바꾸면 a 책장의 첫 칸이 바뀐 것입니다.",
     "examples": [
      {
       "title": "원문 32쪽 코드 실행",
       "code": "#include <cstdio>\nvoid f(int (&p)[10]) {\n    p[0] = 0;\n}\nint main() {\n    int *q;\n    int a[10];\n    a[0] = 1;\n    q = a;\n    f(a);\n    printf(\"%d, %d\\n\", q[0], a[0]);\n}",
       "lang": "C++",
       "out": "0, 0",
       "note": "g++로 실행해 확인했습니다. 원문 코드는 main의 닫는 중괄호 }가 빠져 있어 보충했습니다.",
       "error": false
      }
     ],
     "steps": [
      "f(a)에서 p를 배열 a의 별칭으로 둔다.",
      "p[0] = 0 → a[0] = 0.",
      "q는 a를 가리키므로 q[0]도 0."
     ],
     "trap": [
      "int (&p)[10]의 괄호가 없으면 int &p[10](참조의 배열)이 되어 C++에서 허용되지 않습니다. 또 크기가 다른 배열(int b[5])은 넘길 수 없습니다(보충 설명)."
     ],
     "recap": "int (&p)[10] = 크기 10 배열에 대한 참조. f(a)에서 p[0] = 0 → a[0] = 0 → q[0], a[0] 모두 0.",
     "source": "PDF 32쪽"
    },
    "quizzes": [
     [
      "원문 32쪽 프로그램의 출력은?",
      [
       "0, 0",
       "0, 1",
       "1, 1"
      ],
      "p ≡ a이므로 a[0] = 0이고, q도 a를 가리킵니다."
     ],
     [
      "void f(int (&p)[10])의 매개변수 p는?",
      [
       "크기 10인 int 배열에 대한 참조",
       "int 포인터 10개",
       "int 값의 복사본"
      ],
      "원문 32쪽 제목: C++ Reference-to-Array."
     ]
    ],
    "review": {
     "original": "원문 32쪽 코드: printf(\"%d, %d\\n\", q[0], a[0]); 다음에 main의 닫는 중괄호가 없음",
     "checked": "코드가 슬라이드에서 잘린 것으로 보입니다. 실행 예제에는 }를 보충했고, 결과(0, 0)에는 영향이 없습니다.",
     "label": "코드 확인",
     "ask": "필요하면 강의에서 확인하세요."
    },
    "image": "pages/pl11-32.jpg",
    "text": "Pass/Call-by-Reference: C++ Reference-to-Array\n● C++:\nvoid f(int (&p)[10]) {\np[0]=0;\n}\nq\nint main(){\nint *q;\nint a[10];\na[0]=1;\na\nq = a;\nf(a);\nprintf(\"%d, %d\\n\", q[0], a[0]);\n•\nWhat happens here?\np\n1\n0\n…\n32",
    "quiz": [
     "원문 32쪽 프로그램의 출력은?",
     [
      "0, 0",
      "0, 1",
      "1, 1"
     ],
     "p ≡ a이므로 a[0] = 0이고, q도 a를 가리킵니다."
    ]
   },
   {
    "page": 33,
    "title": "값-결과 전달(Pass by Value-Result)",
    "explanation": "값-결과 전달은 값 전달과 참조 전달을 합친 방식입니다. 호출할 때 실 매개변수의 값을 형식 매개변수에 복사하고, 끝날 때 형식 매개변수의 값을 실 매개변수에 다시 복사합니다. 별칭 없는 참조 전달이라고도 합니다.",
    "kind": "lesson",
    "lesson": {
     "core": [
      "값 전달 + 참조 전달의 결합 = 별칭(aliasing) 없는 참조 전달.",
      "들어갈 때: 형식 매개변수를 실 매개변수의 값으로 대체(복사).",
      "나올 때: 형식 매개변수의 값을 실 매개변수에 다시 복사(copy back).",
      "본문 실행 중에는 형식 매개변수가 독립된 지역 변수라 별칭 문제가 없다."
     ],
     "analogy": "문서를 복사해 가져가서(값 전달) 작업한 뒤, 퇴근할 때 고친 복사본으로 원본을 덮어쓰는 것(결과 복사)입니다. 작업 중에는 원본이 그대로라 다른 사람과 충돌하지 않습니다.",
     "examples": [
      {
       "title": "참조 전달과 값-결과 전달이 다른 경우(보충)",
       "code": "int g = 1;\nvoid f(int a) {          -- a를 바꾼 뒤 전역 g를 읽는다\n    a = 10;\n    print(g);\n}\nf(g);\n\n참조 전달:    a ≡ g → a = 10이 바로 g를 바꿈 → 10 출력\n값-결과 전달: a는 g의 복사본 → g는 아직 1 → 1 출력, 끝날 때 g = 10",
       "lang": "",
       "out": "참조 전달: 10\n값-결과 전달: 1 (호출 후 g = 10)",
       "note": "호출이 끝난 뒤 g는 둘 다 10이지만, 본문 실행 중에 보이는 값이 다릅니다. 이것이 \"별칭이 없다\"는 뜻입니다. (보충 예제)",
       "error": false,
       "outLabel": "출력"
      }
     ],
     "steps": [
      "호출 시 실 매개변수 값을 형식 매개변수에 복사한다.",
      "본문은 형식 매개변수(지역 복사본)만 바꾼다.",
      "반환 직전에 형식 매개변수 값을 실 매개변수에 복사해 넣는다."
     ],
     "trap": [
      "값-결과 전달은 호출 \"끝\"에 반영됩니다. 실행 중간에는 실 매개변수가 바뀌지 않습니다."
     ],
     "recap": "값-결과 전달 = 들어갈 때 값 복사 + 나올 때 결과 복사 = 별칭 없는 참조 전달.",
     "source": "PDF 33쪽"
    },
    "quizzes": [
     [
      "값-결과 전달에서 형식 매개변수의 값이 실 매개변수에 반영되는 시점은?",
      [
       "프로시저가 끝날 때(복사해 돌려줌)",
       "형식 매개변수가 바뀌는 즉시",
       "반영되지 않는다"
      ],
      "원문 33쪽: Value of formal parameters are copied back to actual parameters.",
      [
       "원문 그대로입니다.",
       "참조 전달의 특징입니다.",
       "값 전달의 특징입니다."
      ]
     ],
     [
      "원문이 값-결과 전달을 다르게 부른 표현은?",
      [
       "별칭 없는 참조 전달(Pass-by-Reference without aliasing)",
       "지연 평가",
       "포인터의 값 전달"
      ],
      "원문 33쪽."
     ]
    ],
    "image": "pages/pl11-33.jpg",
    "text": "Pass by Value-Result\n● Caller:\n…\nf(i);\n…\nCallee:\nint f(int a){\n...a...;\n}\ni\na\n● Combination of Pass-by-Value and Pass-by-Reference (Pass-by-\nReference without aliasing)\n● Replace formal parameters by the values of actual parameters\n● Value of formal parameters are copied back to actual parameters\n33",
    "quiz": [
     "값-결과 전달에서 형식 매개변수의 값이 실 매개변수에 반영되는 시점은?",
     [
      "프로시저가 끝날 때(복사해 돌려줌)",
      "형식 매개변수가 바뀌는 즉시",
      "반영되지 않는다"
     ],
     "원문 33쪽: Value of formal parameters are copied back to actual parameters."
    ],
    "quizReasons": [
     "원문 그대로입니다.",
     "참조 전달의 특징입니다.",
     "값 전달의 특징입니다."
    ]
   },
   {
    "page": 34,
    "title": "값-결과 전달로 swap 추적",
    "explanation": "swap(i, j)를 값-결과 전달로 실행하면 a = 1, b = 2로 복사해 들어가 a = 2, b = 1로 바뀐 뒤, 끝날 때 i = 2, j = 1로 복사되어 돌아옵니다.",
    "kind": "lesson",
    "lesson": {
     "core": [
      "들어갈 때: a = 1, b = 2.",
      "본문: temp = 1, a = 2, b = 1. (i, j는 아직 1, 2)",
      "나올 때: i ← a = 2, j ← b = 1.",
      "출력: i=2, j=1."
     ],
     "analogy": "복사본을 들고 가서 교환 작업을 마친 뒤, 원본을 교환된 복사본으로 덮어씁니다.",
     "examples": [
      {
       "title": "단계별 표",
       "code": "단계            i   j   a   b\n호출(복사 입력)   1   2   1   2\ntemp = a        1   2   1   2   (temp = 1)\na = b           1   2   2   2\nb = temp        1   2   2   1\n반환(복사 출력)   2   1   -   -",
       "lang": "",
       "out": "i=2, j=1",
       "note": "원문 34쪽 그림을 표로 옮겼습니다.",
       "error": false,
       "outLabel": "출력"
      }
     ],
     "steps": [
      "i, j 값을 a, b에 복사한다.",
      "본문을 실행한다(i, j는 그대로).",
      "끝날 때 a → i, b → j로 복사한다.",
      "출력 i=2, j=1."
     ],
     "trap": [
      "본문 실행 중 i, j는 1, 2 그대로라는 점이 참조 전달(27쪽)과 다릅니다. 최종 결과만 같습니다."
     ],
     "recap": "값-결과 swap: a, b에서 교환 → 끝날 때 i = 2, j = 1로 복사.",
     "source": "PDF 34쪽"
    },
    "quizzes": [
     [
      "값-결과 전달로 swap(i, j)(i = 1, j = 2) 후 출력은?",
      [
       "i=2, j=1",
       "i=1, j=2",
       "i=1, j=1"
      ],
      "원문 34쪽 그림의 마지막 상태입니다."
     ],
     [
      "값-결과 전달 swap 본문에서 a = b를 실행한 직후 i의 값은?",
      [
       "1",
       "2",
       "정의되지 않음"
      ],
      "본문 실행 중에는 i가 바뀌지 않습니다. 끝날 때 복사됩니다.",
      [
       "아직 복사 전입니다.",
       "참조 전달이었을 때입니다.",
       "i는 1로 정해져 있습니다."
      ]
     ]
    ],
    "image": "pages/pl11-34.jpg",
    "text": "Example: Pass By Value-Result\ni\n1\na\nj\n2\nb\ni\n1\na\n1\nj\n2\nb\n2\ni\n2\na\n2\nj\n1\nb\n1\n● C-like notation\nvoid swap(int a, int b) {\nint temp;\ntemp = a;\na = b;\nb = temp;\n}\nmain(){\nint i=1, j=2;\nswap(i,j);\nprintf(“i=%d, j=%d\\n”, i, j);\n}\n34",
    "quiz": [
     "값-결과 전달로 swap(i, j)(i = 1, j = 2) 후 출력은?",
     [
      "i=2, j=1",
      "i=1, j=2",
      "i=1, j=1"
     ],
     "원문 34쪽 그림의 마지막 상태입니다."
    ]
   },
   {
    "page": 35,
    "title": "값-결과 전달의 미정 문제: f(i, i)",
    "explanation": "같은 변수 i를 두 인자로 넘기는 f(i, i)를 값-결과 전달로 실행하면, 끝날 때 a = 1과 b = 2가 모두 i로 복사됩니다. 어느 것을 나중에 복사하느냐에 따라 i는 1 또는 2가 되며, 이 순서는 정해져 있지 않습니다.",
    "kind": "lesson",
    "lesson": {
     "core": [
      "void f(int a, int b) { a = 1; b = 2; }  …  int i = 0; f(i, i);",
      "들어갈 때: a = 0, b = 0.",
      "본문: a = 1, b = 2.",
      "나올 때: i ← a(1), i ← b(2) — 복사 순서가 정해지지 않았다(Unspecified).",
      "a를 나중에 복사하면 i = 1, b를 나중에 복사하면 i = 2. 원문 그림의 \"?\"가 이것이다."
     ],
     "analogy": "두 사람이 같은 원본 문서를 각자 복사해 고친 뒤 퇴근하면서 원본을 덮어씁니다. 누가 나중에 덮어썼는지에 따라 원본 내용이 달라집니다.",
     "examples": [
      {
       "title": "복사 순서별 결과",
       "code": "f(i, i), i = 0\n본문 후: a = 1, b = 2\n\n복사 순서 a → b :  i = 1 → i = 2   최종 i = 2\n복사 순서 b → a :  i = 2 → i = 1   최종 i = 1\n\n참조 전달이었다면:  a ≡ b ≡ i → a = 1, b = 2 차례로 → i = 2 (정해짐)",
       "lang": "",
       "out": "i = 1 또는 2 (미정)",
       "note": "참조 전달에서는 본문 순서대로 바뀌어 항상 2입니다. 값-결과 전달은 복사 순서에 따라 달라집니다. (원문 35쪽 풀이)",
       "error": false,
       "outLabel": "결과"
      }
     ],
     "steps": [
      "같은 변수가 두 실 매개변수로 들어갔는지 본다.",
      "본문 후 각 형식 매개변수 값을 구한다.",
      "복사해 돌려줄 순서가 언어에서 정해졌는지 본다.",
      "정해지지 않았다면 결과는 미정이다."
     ],
     "trap": [
      "\"값-결과 전달은 별칭이 없어 항상 안전하다\"는 것은 본문 실행 중 이야기입니다. 복사해 돌려줄 때 같은 변수로 들어가면 결과가 미정입니다."
     ],
     "recap": "값-결과 전달 f(i, i): 끝날 때 a(1), b(2)가 둘 다 i로 복사 → 복사 순서 미정 → i = 1 또는 2.",
     "source": "PDF 35쪽"
    },
    "quizzes": [
     [
      "원문 35쪽 f(i, i)를 값-결과 전달로 실행한 뒤 i는?",
      [
       "복사 순서에 따라 1 또는 2(미정)",
       "항상 0",
       "항상 3"
      ],
      "원문 35쪽 제목: Unspecified Issues.",
      [
       "원문 그림의 \"?\"입니다.",
       "복사해 돌려주므로 0은 아닙니다.",
       "값을 더하지 않습니다."
      ]
     ],
     [
      "같은 코드를 참조 전달로 실행하면 i는?",
      [
       "2",
       "1",
       "0"
      ],
      "a, b 모두 i의 별칭: a = 1 → i = 1, b = 2 → i = 2."
     ]
    ],
    "image": "pages/pl11-35.jpg",
    "text": "Unspecified Issues\nvoid f(int a, int b) {\na = 1;\nb = 2;\n}\nmain(){\nint i=0;\nf(i,i);\nprintf(“i=%d\\n”, i);\n}\ni\n0\na\nb\ni\n0\na\n?\nb\n35",
    "quiz": [
     "원문 35쪽 f(i, i)를 값-결과 전달로 실행한 뒤 i는?",
     [
      "복사 순서에 따라 1 또는 2(미정)",
      "항상 0",
      "항상 3"
     ],
     "원문 35쪽 제목: Unspecified Issues."
    ],
    "quizReasons": [
     "원문 그림의 \"?\"입니다.",
     "복사해 돌려주므로 0은 아닙니다.",
     "값을 더하지 않습니다."
    ]
   },
   {
    "page": 36,
    "title": "이름 전달과 지연 평가",
    "explanation": "이름 전달에서 실 매개변수는 필요할 때만 평가되고(지연 평가), 같은 매개변수가 여러 번 평가될 수 있으며, 호출한 쪽의 환경에서 평가됩니다. 본질적으로 정상 순서 평가와 같습니다.",
    "kind": "lesson",
    "lesson": {
     "core": [
      "실 매개변수는 필요할 때만 평가된다(lazy evaluation).",
      "같은 매개변수가 여러 번 평가될 수 있다.",
      "호출 환경(calling environment)에서 평가된다.",
      "본질적으로 정상 순서 평가와 같다 — 형식 매개변수를 실 매개변수의 \"이름(식)\"으로 치환한다.",
      "예: Algol 60. 구현이 어려워 주요 언어에는 채택되지 않았다."
     ],
     "analogy": "\"사과 한 개\"를 건네는 대신 \"냉장고 맨 위 칸에 있는 것\"이라는 설명(이름)을 건네는 것입니다. 쓸 때마다 냉장고를 다시 열어 보므로, 그사이 냉장고 내용이 바뀌면 다른 것을 꺼내게 됩니다.",
     "examples": [
      {
       "title": "이름 전달 = 글자 치환 후 실행",
       "code": "void inc(int x) { i++; x++; }\ninc(a[i]);\n\n→ 이름 전달은 본문의 x를 \"a[i]\"로 바꿔 실행:\n   i++;\n   a[i]++;      ← 이때의 i(이미 증가한 값)로 a[i]를 찾음",
       "lang": "",
       "out": "",
       "note": "다음 쪽(37쪽) 예제의 미리 보기입니다. x를 쓸 때마다 a[i]를 그 시점의 i로 다시 계산합니다. (보충 정리)",
       "error": false
      }
     ],
     "steps": [
      "본문의 형식 매개변수를 실 매개변수의 식(이름)으로 바꿔 쓴다.",
      "본문을 위에서부터 실행한다.",
      "치환된 식을 만날 때마다 그 시점의 호출자 환경 값으로 계산한다."
     ],
     "trap": [
      "이름 전달은 \"호출할 때 값을 정해 두는\" 방식이 아닙니다. 쓰는 순간마다 다시 계산합니다. PL 10의 call by need(최대 1번)와 구분하세요."
     ],
     "recap": "이름 전달: 필요할 때 평가, 여러 번 평가 가능, 호출자 환경에서 평가 ≈ 정상 순서 평가. Algol 60, 구현이 어려워 주요 언어에 미채택.",
     "source": "PDF 36쪽"
    },
    "quizzes": [
     [
      "이름 전달에서 실 매개변수가 평가되는 환경은?",
      [
       "호출한 쪽(calling environment)",
       "호출된 함수의 지역 환경",
       "전역 환경만"
      ],
      "원문 36쪽: Evaluated in calling environment."
     ],
     [
      "이름 전달이 주요 언어에 채택되지 않은 이유로 원문이 든 것은?",
      [
       "구현의 어려움",
       "속도가 너무 빨라서",
       "포인터를 쓸 수 없어서"
      ],
      "원문 36쪽: Not adopted by any major languages due to implementation difficulty."
     ],
     [
      "이름 전달과 본질적으로 같은 평가 방식은?",
      [
       "정상 순서 평가",
       "적용 순서 평가",
       "단락 평가"
      ],
      "원문 36쪽: Essentially equivalent to normal order evaluation."
     ]
    ],
    "image": "pages/pl11-36.jpg",
    "text": "Pass by Name and Lazy Evaluation\n● Caller:\n…\nf(i);\n…\nCallee:\nint f(int a){\n...a...;\n}\n● Actual parameters only evaluated when they are needed (lazy Evaluation)\n● The same parameter can be evaluated multiple times\n● Evaluated in calling environment\n● Essentially equivalent to normal order evaluation\n○\nReplace formal parameters with actual parameters’ name\n● Example:\n○\nAlgol 60\n○\nNot adopted by any major languages due to implementation difficulty\n36",
    "quiz": [
     "이름 전달에서 실 매개변수가 평가되는 환경은?",
     [
      "호출한 쪽(calling environment)",
      "호출된 함수의 지역 환경",
      "전역 환경만"
     ],
     "원문 36쪽: Evaluated in calling environment."
    ]
   },
   {
    "page": 37,
    "title": "이름 전달 예제: inc(a[i])",
    "explanation": "이름 전달로 inc(a[i])를 부르면 x는 a[i]라는 식으로 치환됩니다. 본문에서 i++로 i가 2가 된 뒤 x++를 실행하면 a[2]++가 되어 a[2]가 3이 되고, a[1]은 바뀌지 않습니다.",
    "kind": "lesson",
    "lesson": {
     "core": [
      "전역: int i; int a[10];  main: i = 1; a[1] = 1; a[2] = 2; inc(a[i]);",
      "호출 시 x → a[i]로 치환(값을 미리 계산하지 않음).",
      "i++ → i = 2.",
      "x++ → a[i]++ → 지금 i = 2이므로 a[2]++ → a[2] = 3.",
      "효과: a[2]가 3이 되고, a[1]은 1 그대로."
     ],
     "analogy": "\"지금 서 있는 줄 번호의 사람\"에게 선물을 주라는 지시입니다. 선물을 주기 직전에 줄 번호가 1에서 2로 바뀌었으니, 2번 사람이 선물을 받습니다.",
     "examples": [
      {
       "title": "값 전달·참조 전달과 비교",
       "code": "처음: i = 1, a[1] = 1, a[2] = 2\n\n이름 전달:  x ≡ \"a[i]\" → i++ (i=2) → a[i]++ = a[2]++ → a[1]=1, a[2]=3\n참조 전달:  x ≡ a[1](호출 시 주소 고정) → i++ → a[1]++ → a[1]=2, a[2]=2\n값 전달:    x = 1(복사본) → i++ → x++ (x=2, 버려짐) → a[1]=1, a[2]=2",
       "lang": "",
       "out": "",
       "note": "같은 호출이 세 방식에서 모두 다른 결과를 냅니다. i는 전역이라 세 경우 모두 2가 됩니다. (보충 비교)",
       "error": false
      }
     ],
     "steps": [
      "본문의 x를 a[i]로 바꿔 쓴다: i++; a[i]++;",
      "i++ 실행 → i = 2.",
      "a[i]++ 실행 → 지금의 i로 a[2]++.",
      "a[2] = 3, a[1] = 1."
     ],
     "trap": [
      "참조 전달이라면 호출 순간 a[1]의 주소가 고정되어 a[1]이 2가 됩니다. 이름 전달은 쓸 때마다 a[i]를 다시 계산합니다."
     ],
     "recap": "이름 전달 inc(a[i]): x → a[i] 치환 → i++ 후 a[i]++ = a[2]++ → a[2] = 3, a[1] 불변.",
     "source": "PDF 37쪽"
    },
    "quizzes": [
     [
      "원문 37쪽 이름 전달 inc(a[i]) 후 a[1], a[2]는?",
      [
       "a[1] = 1, a[2] = 3",
       "a[1] = 2, a[2] = 2",
       "a[1] = 1, a[2] = 2"
      ],
      "원문 37쪽: effect is a[2] to 3, a[1] unchanged.",
      [
       "원문 그대로입니다.",
       "참조 전달이었을 때입니다.",
       "값 전달이었을 때입니다."
      ]
     ],
     [
      "같은 호출을 참조 전달로 하면 a[1]은?",
      [
       "2",
       "1",
       "3"
      ],
      "호출 시 x가 a[1]의 별칭으로 고정 → a[1]++."
     ],
     [
      "이름 전달 inc 본문의 x++ 실행 시점에 i의 값은?",
      [
       "2",
       "1",
       "0"
      ],
      "i++가 먼저 실행되었습니다."
     ]
    ],
    "image": "pages/pl11-37.jpg",
    "text": "Pass by Name Example\nint i;\nint a[10];\n● void inc (int x) { //호출 시 x → a[i] 로 치환\ni++;\nx++;\n// i is 2\n// a[i]++ 즉, a[2]++\n}\nmain(){\ni = 1;\na[1] = 1;\na[2] = 2;\ninc (a[i]); // effect is a[2] to 3, a[1] unchanged\nreturn 0\n}\n37",
    "quiz": [
     "원문 37쪽 이름 전달 inc(a[i]) 후 a[1], a[2]는?",
     [
      "a[1] = 1, a[2] = 3",
      "a[1] = 2, a[2] = 2",
      "a[1] = 1, a[2] = 2"
     ],
     "원문 37쪽: effect is a[2] to 3, a[1] unchanged."
    ],
    "quizReasons": [
     "원문 그대로입니다.",
     "참조 전달이었을 때입니다.",
     "값 전달이었을 때입니다."
    ]
   },
   {
    "page": 38,
    "title": "이름 전달로 swap 추적",
    "explanation": "이름 전달로 swap(i, j)를 부르면 a는 i, b는 j로 치환됩니다. 본문은 temp = i; i = j; j = temp;가 되어 i=2, j=1이 출력됩니다.",
    "kind": "lesson",
    "lesson": {
     "core": [
      "호출 시 a → i, b → j로 치환.",
      "temp = a → temp = i → 1.",
      "a = b → i = j → 2.",
      "b = temp → j = temp → 1.",
      "출력: i=2, j=1."
     ],
     "analogy": "\"a 자리에 i라고 써라\"는 찾아 바꾸기와 같습니다. 단순한 변수 이름끼리면 참조 전달과 같은 결과가 나옵니다.",
     "examples": [
      {
       "title": "원문 38쪽 치환 결과",
       "code": "swap 본문             이름 전달로 치환한 실행\ntemp = a;      →      temp = i;   // 1\na = b;         →      i = j;      // 2\nb = temp;      →      j = temp;   // 1",
       "lang": "",
       "out": "i=2, j=1",
       "note": "인자가 단순 변수일 때는 참조 전달과 결과가 같습니다. 인자에 i가 들어간 식(a[i])이 있으면 달라집니다(39쪽).",
       "error": false,
       "outLabel": "출력"
      }
     ],
     "steps": [
      "형식 매개변수 a, b를 i, j로 바꿔 쓴다.",
      "치환된 문장을 차례로 실행한다.",
      "최종 i, j를 출력한다."
     ],
     "trap": [
      "이 예만 보고 \"이름 전달 = 참조 전달\"이라고 결론 내리면 안 됩니다. 다음 쪽에서 다른 결과가 나옵니다."
     ],
     "recap": "이름 전달 swap(i, j): temp = i; i = j; j = temp; → i=2, j=1.",
     "source": "PDF 38쪽"
    },
    "quizzes": [
     [
      "원문 38쪽 이름 전달 swap(i, j)(i = 1, j = 2) 후 출력은?",
      [
       "i=2, j=1",
       "i=1, j=2",
       "i=2, j=2"
      ],
      "원문 38쪽 주석: 출력: i=2, j=1."
     ],
     [
      "이름 전달 swap에서 a = b; 는 무엇으로 치환되는가?",
      [
       "i = j;",
       "a = 2;",
       "j = i;"
      ],
      "a → i, b → j."
     ]
    ],
    "image": "pages/pl11-38.jpg",
    "text": "Example: Pass By Name\n● void swap(int a, int b) { // 호출 시 a→i, b→j 로 치환\nint temp;\ntemp = a; //temp=i; 1\na = b;\n//i=j; 2\nb = temp; //j=temp; 1\n}\nmain(){\nint i=1, j=2;\nswap(i,j); //호출\nprintf(“i=%d, j=%d\\n”, i, j); // 출력: i=2, j=1\n}\n38",
    "quiz": [
     "원문 38쪽 이름 전달 swap(i, j)(i = 1, j = 2) 후 출력은?",
     [
      "i=2, j=1",
      "i=1, j=2",
      "i=2, j=2"
     ],
     "원문 38쪽 주석: 출력: i=2, j=1."
    ]
   },
   {
    "page": 39,
    "title": "이름 전달의 부수 효과: swap(i, a[i])",
    "explanation": "swap(i, a[i])를 이름 전달로 실행하면 x → i, y → a[i]로 치환됩니다. 두 번째 문장에서 i가 바뀌므로, 세 번째 문장의 a[i]는 처음과 다른 원소를 가리킵니다. 결과는 교환이 아닌 2, 1이고 a[1]은 그대로 2입니다.",
    "kind": "lesson",
    "lesson": {
     "core": [
      "전역: int a[3] = {1, 2, 3}; int i;  main: i = 1; swap(i, a[i]);",
      "temp = x → temp = i → 1.",
      "x = y → i = a[i] → i = a[1] = 2. (이제 i = 2)",
      "y = temp → a[i] = temp → a[2] = 1. (a[1]이 아니라 a[2]!)",
      "printf(\"%d, %d\\n\", i, a[i]); → i = 2, a[2] = 1 → 2, 1. 배열은 {1, 2, 1}."
     ],
     "analogy": "\"현재 줄 번호(i)의 사람과 자리 바꾸기\"를 하다가 중간에 줄 번호가 바뀌어 버려, 엉뚱한 사람(a[2])과 바꾼 꼴입니다.",
     "examples": [
      {
       "title": "단계별 표",
       "code": "                      i   a[0] a[1] a[2]  temp\n시작                   1    1    2    3     -\ntemp = i               1    1    2    3     1\ni = a[i]  (a[1]=2)     2    1    2    3     1\na[i] = temp (a[2]=1)   2    1    2    1     1\n\nprintf(i, a[i]) → i = 2, a[2] = 1",
       "lang": "",
       "out": "2, 1",
       "note": "의도한 교환이라면 i = 2, a[1] = 1이어야 하지만 실제로는 a[1]이 2 그대로이고 a[2]가 1로 바뀌었습니다. 원문 39쪽 주석과 같은 결과입니다.",
       "error": false,
       "outLabel": "출력"
      }
     ],
     "steps": [
      "x, y를 i, a[i]로 치환한다.",
      "각 문장을 실행할 때 a[i]를 \"그 시점의 i\"로 계산한다.",
      "i가 바뀐 뒤의 a[i]는 다른 원소다.",
      "최종 상태를 출력한다."
     ],
     "trap": [
      "출력 \"2, 1\"만 보면 교환된 것처럼 보이지만, 출력의 a[i]는 a[2]입니다. a[1]은 2 그대로라 교환은 실패했습니다."
     ],
     "recap": "이름 전달 swap(i, a[i]): temp = i(1); i = a[1](2); a[2] = 1 → 출력 2, 1, 배열 {1, 2, 1}. 인자 식이 재평가되어 의도와 다른 결과.",
     "source": "PDF 39쪽"
    },
    "quizzes": [
     [
      "원문 39쪽 이름 전달 swap(i, a[i]) 실행 후 배열 a는?",
      [
       "{1, 2, 1}",
       "{1, 1, 3}",
       "{1, 2, 3}"
      ],
      "a[2] = 1로 바뀌고 a[1]은 2 그대로입니다.",
      [
       "이름 전달의 결과입니다.",
       "정상 교환이었다면 a[1] = 1입니다.",
       "a[2]가 바뀌었습니다."
      ]
     ],
     [
      "세 번째 문장 y = temp가 실제로 바꾸는 원소는?",
      [
       "a[2]",
       "a[1]",
       "a[0]"
      ],
      "두 번째 문장에서 i가 2가 되었으므로 a[i] = a[2]."
     ],
     [
      "같은 swap(i, a[i])를 참조 전달로 하면 a[1]은?",
      [
       "1",
       "2",
       "3"
      ],
      "호출 시 y ≡ a[1]로 고정: temp = 1, i = 2, a[1] = 1. 정상 교환."
     ]
    ],
    "image": "pages/pl11-39.jpg",
    "text": "Pass-by-Name: Side Effects\nint a[3]={1,2,3};\nint i;\n● void swap(int x, int y) { // 호출 시 x→i, y→a[i] 로 치환\nint temp;\ntemp = x;\nx = y;\ny = temp;\n// temp = i, 1 , i는 1\n// i = a[i], 2 = a[1], i는 2\n// a[i] = temp, a[2] = 1, i는 2\n}\nmain(){\ni = 1;\nswap(i, a[i]);\nprintf(“%d, %d\\n”, i, a[i]); // 2, 1\n}\n•\nWhat happens here?\n39",
    "quiz": [
     "원문 39쪽 이름 전달 swap(i, a[i]) 실행 후 배열 a는?",
     [
      "{1, 2, 1}",
      "{1, 1, 3}",
      "{1, 2, 3}"
     ],
     "a[2] = 1로 바뀌고 a[1]은 2 그대로입니다."
    ],
    "quizReasons": [
     "이름 전달의 결과입니다.",
     "정상 교환이었다면 a[1] = 1입니다.",
     "a[2]가 바뀌었습니다."
    ]
   },
   {
    "page": 40,
    "title": "언어별 매개변수 전달 방식",
    "explanation": "언어마다 채택한 매개변수 전달 방식이 다릅니다. 대부분 값 전달을 기본으로 하고, 참조 전달이나 값-결과 전달을 추가로 제공합니다.",
    "kind": "lesson",
    "lesson": {
     "core": [
      "Ada: in 매개변수 = 값 전달, in out 매개변수 = 값-결과 전달.",
      "C: 값 전달만. 포인터로 참조 전달을 흉내 낸다.",
      "C++, Pascal, Modula-2: 값 전달 + 참조 전달.",
      "Java: 값 전달만.",
      "Fortran: 참조 전달."
     ],
     "analogy": "나라마다 택배 방식이 다른 것과 같습니다. 대부분 \"복사본 배송\"(값 전달)이 기본이고, 어떤 나라는 \"원본 배송\"(참조)도, 어떤 나라는 \"복사본 배송 후 회수\"(값-결과)도 제공합니다.",
     "examples": [
      {
       "title": "같은 swap을 언어별로",
       "code": "C        void swap(int *a, int *b)        -- 포인터로 흉내 (값 전달)\nC++      void swap(int &a, int &b)        -- 참조 전달\nPascal   procedure swap(var a, b: integer) -- 참조 전달\nAda      procedure swap(a, b: in out integer) -- 값-결과 전달\nJava     int 두 개를 바꾸는 swap은 만들 수 없음 (값 전달만)",
       "lang": "",
       "out": "",
       "note": "Java는 기본 타입 변수를 바꾸는 swap 메서드를 만들 수 없습니다. 배열이나 객체에 담아야 합니다. (보충 정리)",
       "error": false
      }
     ],
     "steps": [
      "언어 이름을 보고 기본 전달 방식을 떠올린다.",
      "참조 전달 문법(&, var)이 있는지 본다.",
      "Ada는 매개변수 모드(in / in out)로 구분한다."
     ],
     "trap": [
      "\"Java 객체는 참조 전달\"은 틀린 표현입니다. 원문 표: Java — Pass by Value."
     ],
     "recap": "Ada: in = 값, in out = 값-결과. C: 값(포인터로 흉내). C++·Pascal·Modula-2: 값 + 참조. Java: 값. Fortran: 참조.",
     "source": "PDF 40쪽"
    },
    "quizzes": [
     [
      "원문 40쪽에 따르면 Ada의 in out 매개변수 전달 방식은?",
      [
       "값-결과 전달",
       "참조 전달",
       "이름 전달"
      ],
      "원문 40쪽: in out parameters: Pass by Value-Result.",
      [
       "원문 그대로입니다.",
       "원문 표에서는 값-결과 전달입니다.",
       "Algol 60의 방식입니다."
      ]
     ],
     [
      "값 전달과 참조 전달을 모두 제공하는 언어 묶음은?",
      [
       "C++, Pascal, Modula-2",
       "C, Java",
       "Fortran, Ada"
      ],
      "원문 40쪽."
     ],
     [
      "Java의 매개변수 전달 방식은?",
      [
       "값 전달만",
       "참조 전달만",
       "값 전달과 이름 전달"
      ],
      "원문 40쪽: Java — Pass by Value."
     ]
    ],
    "image": "pages/pl11-40.jpg",
    "text": "Adoption in Languages\n● Ada\nin parameter: Pass by Value\n○ in out parameters: Pass by Value-Result\nC\n○ Pass by Value\n○ Use pointer to mimic pass by reference\nC++, Pascal, Modula-2\n○ Pass by Value\n○ Pass by Reference\nJava\n○ Pass by Value\nFortran\n○ Pass by Reference\n○\n●\n●\n●\n●\n40",
    "quiz": [
     "원문 40쪽에 따르면 Ada의 in out 매개변수 전달 방식은?",
     [
      "값-결과 전달",
      "참조 전달",
      "이름 전달"
     ],
     "원문 40쪽: in out parameters: Pass by Value-Result."
    ],
    "quizReasons": [
     "원문 그대로입니다.",
     "원문 표에서는 값-결과 전달입니다.",
     "Algol 60의 방식입니다."
    ]
   },
   {
    "page": 41,
    "title": "구분 · 프로시저 환경, 활성화, 할당",
    "explanation": "세 번째 단원 \"Procedure Environment, Activations and Allocation\"의 구분 쪽입니다. 블록과 프로시저가 실행될 때 런타임 스택에 활성 레코드가 어떻게 쌓이고 사라지는지, 지역·비지역 변수에 어떻게 접근하는지 배웁니다.",
    "kind": "structure",
    "role": "구분 쪽",
    "image": "pages/pl11-41.jpg",
    "text": "Procedure Environment, Activations and\nAllocation\n41",
    "quiz": null
   },
   {
    "page": 42,
    "title": "프로시저 환경과 스택",
    "explanation": "정적(어휘적) 범위를 쓰는 블록 구조 언어의 환경은 스택(후입선출) 방식으로 관리할 수 있습니다. 블록에 들어가면 활성 레코드(스택 프레임)를 스택에 만들고, 나오면 해제합니다.",
    "kind": "lesson",
    "lesson": {
     "core": [
      "정적(lexical) 범위의 블록 구조 언어 → 환경을 스택 기반(LIFO, 후입선출)으로 유지할 수 있다.",
      "활성 레코드(Activation Record, Stack Frame): 블록에 들어갈 때 환경 스택에 생성, 나올 때 해제.",
      "같은 구조를 프로시저 활성화로 확장할 수 있다. 단, 프로시저는 정의 환경과 호출 환경이 다르다.",
      "그래서 비지역 변수 접근(Non-Local Variable Access)이 문제가 된다(52쪽 이후)."
     ],
     "analogy": "접시 쌓기와 같습니다. 새 블록(접시)에 들어가면 위에 올리고, 블록이 끝나면 맨 위 접시부터 치웁니다. 가장 나중에 들어간 블록이 가장 먼저 끝납니다.",
     "examples": [
      {
       "title": "블록 진입·탈출과 스택",
       "code": "{ int x;           push [x]\n   { int y;        push [y]      스택: [x] [y]\n   }               pop  [y]      스택: [x]\n}                  pop  [x]      스택: (빔)",
       "lang": "",
       "out": "",
       "note": "안쪽 블록이 먼저 끝나므로 스택(후입선출)으로 관리하기 알맞습니다. (보충 예제)",
       "error": false
      }
     ],
     "steps": [
      "블록(또는 프로시저)에 들어간다 → 활성 레코드를 스택에 push.",
      "그 안에서 지역 변수는 맨 위 활성 레코드에 있다.",
      "블록을 나온다 → 맨 위 활성 레코드를 pop."
     ],
     "trap": [
      "블록은 정의된 곳에서 바로 실행되지만, 프로시저는 정의된 곳(정의 환경)과 호출된 곳(호출 환경)이 다릅니다. 이 차이가 이후 내용의 핵심입니다."
     ],
     "recap": "정적 범위 블록 구조 언어: 환경을 스택(LIFO)으로 관리. 블록 진입 시 활성 레코드 push, 탈출 시 pop. 프로시저는 정의·호출 환경이 달라 비지역 변수 접근이 문제.",
     "source": "PDF 42쪽"
    },
    "quizzes": [
     [
      "블록 구조 언어의 환경을 관리하는 자료 구조로 원문이 든 것은?",
      [
       "스택(LIFO, 후입선출)",
       "큐(FIFO)",
       "해시 테이블"
      ],
      "원문 42쪽: stack-based fashion (LIFO, 후입선출)."
     ],
     [
      "활성 레코드(스택 프레임)가 만들어지고 해제되는 시점은?",
      [
       "블록에 들어갈 때 생성, 나올 때 해제",
       "프로그램 시작 때 생성, 끝날 때 해제",
       "컴파일 시간에 생성"
      ],
      "원문 42쪽: created … when a block is entered, and released when the block is exited."
     ],
     [
      "프로시저 활성화에서 블록과 다른 점으로 원문이 든 것은?",
      [
       "정의 환경과 호출 환경이 다르다",
       "활성 레코드가 없다",
       "지역 변수가 없다"
      ],
      "원문 42쪽: procedure activations in which the defining and calling environments differ."
     ]
    ],
    "image": "pages/pl11-42.jpg",
    "text": "Procedure Environment\n● The environment for a block-structured language with lexical\nscope can be maintained in a stack-based fashion (LIFO, 후입선출)\n○\nActivation Record (Stack Frame) is created on the environment\nstack when a block is entered, and released when the block is\nexited\n● Same structure can be extended to procedure activations in which\nthe defining and calling environments differ\n○\nNon-Local Variable Access\n42",
    "quiz": [
     "블록 구조 언어의 환경을 관리하는 자료 구조로 원문이 든 것은?",
     [
      "스택(LIFO, 후입선출)",
      "큐(FIFO)",
      "해시 테이블"
     ],
     "원문 42쪽: stack-based fashion (LIFO, 후입선출)."
    ]
   },
   {
    "page": 43,
    "title": "블록 구조 언어",
    "explanation": "블록 구조 언어는 블록 안에 블록을 중첩할 수 있고, 각 블록이 지역 변수를 가집니다. 블록에 들어가면 변수 공간을 할당하고, 나오면 일부 또는 전부를 해제합니다.",
    "kind": "lesson",
    "lesson": {
     "core": [
      "중첩 블록과 지역 변수: 바깥 블록 { int x = 2; 안쪽 블록 { int y = 3; x = y + 2; } }",
      "안쪽 블록은 새 변수(y)를 선언하고, 바깥 변수(x)도 쓸 수 있다.",
      "저장 공간 관리: 블록에 들어갈 때 변수 공간 할당.",
      "블록에서 나올 때 일부(예: static 변수는 남음) 또는 전부(auto 변수)가 해제될 수 있다."
     ],
     "analogy": "방 안에 작은 방이 있는 집입니다. 작은 방에 들어가면 그 방 가구(y)를 새로 놓고, 큰 방 가구(x)도 쓸 수 있습니다. 작은 방에서 나오면 그 방 가구는 치웁니다.",
     "examples": [
      {
       "title": "원문 43쪽 코드 추적",
       "code": "{   int x = 2;              /* outer block */\n    {   int y = 3;          /* inner block */\n        x = y + 2;          /* 바깥 x를 5로 */\n    }\n    /* 여기서 y는 이미 해제됨, x = 5 */\n}",
       "lang": "C",
       "out": "x = 5",
       "note": "안쪽 블록에서 바깥 변수 x를 바꿀 수 있습니다. 안쪽 블록을 나오면 y의 공간은 해제됩니다. (원문 43쪽 풀이)",
       "error": false,
       "outLabel": "결과"
      }
     ],
     "steps": [
      "블록에 들어가면 그 블록의 지역 변수 공간을 만든다.",
      "안쪽 블록에서는 자기 변수와 바깥 블록 변수를 모두 쓸 수 있다.",
      "블록을 나오면 auto 변수 공간은 해제된다(static 변수는 남는다)."
     ],
     "trap": [
      "static 지역 변수는 블록을 나와도 값이 유지됩니다. 스택이 아니라 정적 영역에 있기 때문입니다(46쪽)."
     ],
     "recap": "블록 구조: 중첩 블록과 지역 변수. 진입 시 할당, 탈출 시 일부(static은 남음) 또는 전부(auto) 해제.",
     "source": "PDF 43쪽"
    },
    "quizzes": [
     [
      "원문 43쪽 코드에서 안쪽 블록 실행 후 x의 값은?",
      [
       "5",
       "2",
       "3"
      ],
      "x = y + 2 = 3 + 2 = 5."
     ],
     [
      "블록에서 나올 때 해제되지 않을 수 있는 변수의 예로 원문이 든 것은?",
      [
       "static 변수",
       "auto 변수",
       "매개변수"
      ],
      "원문 43쪽: some (e.g., static variable) or all space (auto) may be deallocated.",
      [
       "원문 그대로입니다.",
       "auto 변수는 해제됩니다.",
       "매개변수는 활성 레코드와 함께 해제됩니다."
      ]
     ]
    ],
    "image": "pages/pl11-43.jpg",
    "text": "Block-Structure Languages\n● Nested blocks, local variables\n{\nouter\nblock\nint x = 2;\n{ int y = 3 ;\nx = y + 2\nnew variables declared in nested block\ninner\nblock\n}\n}\n● Storage Management\n○ Enter block: allocate space for variables\n○ Exit block: some ( e.g., static variable) or all space (auto) may be\ndeallocated\n43",
    "quiz": [
     "원문 43쪽 코드에서 안쪽 블록 실행 후 x의 값은?",
     [
      "5",
      "2",
      "3"
     ],
     "x = y + 2 = 3 + 2 = 5."
    ]
   },
   {
    "page": 44,
    "title": "여러 언어의 블록",
    "explanation": "언어마다 블록 표기가 다릅니다. 블록은 if·for 안의 인라인 블록과, 함수·프로시저에 딸린 블록 두 종류가 있습니다.",
    "kind": "lesson",
    "lesson": {
     "core": [
      "C: { … }  예: { int x = 1; x = x + 1; }",
      "Algol: begin … end  예: begin integer x; x := 1 end",
      "ML: let … in … end  예: let val x = 1 in x + 1 end",
      "블록의 두 형태: ① 인라인 블록(앞 쪽 예, for { }, if { }) ② 함수·프로시저에 딸린 블록.",
      "이어서 다룰 주제: 블록 기반 메모리 관리, 지역 변수·매개변수·전역 변수 접근."
     ],
     "analogy": "블록은 \"괄호로 묶인 작업 구역\"입니다. 언어마다 구역 표시(중괄호, begin/end, let/in/end)만 다릅니다.",
     "examples": [
      {
       "title": "ML let 블록의 값",
       "code": "let val x = 1 in x + 1 end",
       "lang": "ML",
       "out": "2",
       "note": "ML의 let 블록은 식이라 값을 돌려줍니다(x + 1 = 2). (원문 44쪽 예제 풀이)",
       "error": false,
       "outLabel": "값"
      }
     ],
     "steps": [
      "블록 시작·끝 표시를 찾는다.",
      "그 안에서 선언된 변수가 블록의 지역 변수다.",
      "블록이 if·for 안에 있는지(인라인) 함수 본문인지(프로시저 블록) 구분한다."
     ],
     "trap": [
      "C의 { }와 ML의 let … in … end는 둘 다 블록이지만, ML의 let은 값을 갖는 식입니다."
     ],
     "recap": "블록 표기: C { }, Algol begin end, ML let in end. 두 형태: 인라인 블록 / 함수·프로시저 블록.",
     "source": "PDF 44쪽"
    },
    "quizzes": [
     [
      "Algol의 블록 표기는?",
      [
       "begin … end",
       "{ … }",
       "let … in … end"
      ],
      "원문 44쪽.",
      [
       "원문 그대로입니다.",
       "C의 표기입니다.",
       "ML의 표기입니다."
      ]
     ],
     [
      "원문이 든 블록의 두 형태는?",
      [
       "인라인 블록과 함수·프로시저에 딸린 블록",
       "정적 블록과 동적 블록",
       "전역 블록과 지역 블록"
      ],
      "원문 44쪽: in-line blocks / Blocks associated with functions or procedures."
     ]
    ],
    "image": "pages/pl11-44.jpg",
    "text": "Block Examples\n● Blocks in common languages\n{ int x = 1; x = x + 1; }\nC\n{ …. }\nbegin integer x; x := 1 end\n○ Algol\nbegin …. end\n○ ML\nlet … in … end\nlet val x = 1 in x + 1 end\n● Two forms of blocks\n○ in-line blocks\n■ examples: previous slide, for {}, if {},\n○ Blocks associated with functions or procedures\n● Topic:\n○ block-based memory management\n○ access to local variables, parameters, global variables\n○\n44",
    "quiz": [
     "Algol의 블록 표기는?",
     [
      "begin … end",
      "{ … }",
      "let … in … end"
     ],
     "원문 44쪽."
    ],
    "quizReasons": [
     "원문 그대로입니다.",
     "C의 표기입니다.",
     "ML의 표기입니다."
    ]
   },
   {
    "page": 45,
    "title": "단순화한 기계 모델",
    "explanation": "실행 중인 프로그램의 메모리를 단순화하면 레지스터, 코드(텍스트), 정적(전역) 영역, 스택, 힙으로 나뉩니다. 스택은 런타임 시스템이, 힙은 프로그래머가 관리합니다.",
    "kind": "lesson",
    "lesson": {
     "core": [
      "레지스터: 프로그램 카운터(pc)는 코드의 현재 위치, 환경 포인터(ep)는 스택의 현재 위치를 가리킨다.",
      "코드(text): 기계 명령어.",
      "정적(전역) 영역: 전역·정적 변수.",
      "스택: 자동 할당되는 공간(지역 변수, 프로시저 활성 레코드). 런타임 시스템이 관리.",
      "힙: 수동 할당되는 공간. 프로그래머가 관리. 스택과 힙 사이는 할당되지 않은 영역이고, 서로를 향해 자란다."
     ],
     "analogy": "건물에 비유하면 코드 영역은 \"업무 매뉴얼 보관실\", 정적 영역은 \"상설 사무실\", 스택은 \"회의가 열릴 때마다 쌓았다 치우는 임시 회의실\", 힙은 \"필요할 때 직접 빌리고 반납하는 창고\"입니다.",
     "examples": [
      {
       "title": "변수별 위치",
       "code": "int g = 1;                 /* 정적(전역) 영역 */\nint main(void) {           /* main의 명령어: 코드 영역 */\n    int local = 2;         /* 스택 */\n    int *h = malloc(4);    /* h는 스택, h가 가리키는 칸은 힙 */\n    free(h);\n    return 0;\n}",
       "lang": "C",
       "out": "",
       "note": "포인터 변수 h 자체는 지역 변수라 스택에 있고, malloc으로 얻은 칸은 힙에 있습니다. (보충 예제)",
       "error": false
      }
     ],
     "steps": [
      "전역·정적 변수 → 정적 영역.",
      "지역 변수·매개변수·반환 주소 → 스택(활성 레코드).",
      "malloc/new로 만든 것 → 힙.",
      "명령어 → 코드 영역. pc는 다음 명령어, ep는 현재 활성 레코드를 가리킨다."
     ],
     "trap": [
      "포인터 변수가 힙에 있는 것이 아닙니다. 포인터가 \"가리키는 대상\"이 힙에 있습니다."
     ],
     "recap": "기계 모델: 레지스터(pc, ep), 코드, 정적(전역) 영역, 스택(자동 할당, 런타임 관리), 힙(수동 할당, 프로그래머 관리).",
     "source": "PDF 45쪽"
    },
    "quizzes": [
     [
      "원문 45쪽에서 \"자동 할당 공간, 런타임 시스템이 관리\"하는 영역은?",
      [
       "스택",
       "힙",
       "코드"
      ],
      "원문 45쪽: stack: automatically-allocated spaces … under the control of runtime system.",
      [
       "원문 그대로입니다.",
       "힙은 수동 할당, 프로그래머 관리입니다.",
       "코드는 명령어 영역입니다."
      ]
     ],
     [
      "환경 포인터(ep)가 가리키는 것은?",
      [
       "스택의 현재 위치(현재 활성 레코드)",
       "다음에 실행할 명령어",
       "힙의 시작"
      ],
      "원문 45~46쪽: Environment pointer (ep) — Points to the current stack position. 다음 명령어는 pc입니다."
     ],
     [
      "int *h = malloc(4);에서 malloc이 돌려준 칸이 있는 영역은?",
      [
       "힙",
       "스택",
       "정적 영역"
      ],
      "malloc은 힙에서 할당합니다(원문 47쪽)."
     ]
    ],
    "image": "pages/pl11-45.jpg",
    "text": "Simplified Machine Model\nregisters\ncode (text)\nstatic(global) area\nstack\nprogram\ncounter\npc\nenvironment\npointer\nep\nstack: automaticallyallocated spaces (e.g.,\nlocal variables,\nprocedures) under the\ncontrol of runtime system\n(unallocated)\nheap\nheap: manually-allocated\nspaces\nunder the control of\nprogrammer\n45",
    "quiz": [
     "원문 45쪽에서 \"자동 할당 공간, 런타임 시스템이 관리\"하는 영역은?",
     [
      "스택",
      "힙",
      "코드"
     ],
     "원문 45쪽: stack: automatically-allocated spaces … under the control of runtime system."
    ],
    "quizReasons": [
     "원문 그대로입니다.",
     "힙은 수동 할당, 프로그래머 관리입니다.",
     "코드는 명령어 영역입니다."
    ]
   },
   {
    "page": 46,
    "title": "기계 모델: 레지스터, 코드, 데이터 영역",
    "explanation": "기계 모델의 각 부분을 자세히 봅니다. 코드 영역은 읽기 전용이고 공유할 수 있으며, 데이터 영역은 초기화된 부분과 초기화되지 않은 부분으로 나뉩니다.",
    "kind": "lesson",
    "lesson": {
     "core": [
      "레지스터, 프로그램 카운터(pc).",
      "코드(텍스트) 영역: 기계 명령어 — 읽기 전용, 공유 가능.",
      "환경 포인터(ep): 현재 스택 위치를 가리킨다.",
      "데이터 영역: 정적·전역 변수.",
      "초기화된 데이터 영역(예: int max_count = 99;)과 초기화되지 않은 데이터 영역(예: long sum[1000];)."
     ],
     "analogy": "코드 영역은 \"모두가 돌려 보는 읽기 전용 매뉴얼\"이라 여러 사람(프로세스)이 한 권을 같이 봐도 됩니다.",
     "examples": [
      {
       "title": "데이터 영역 구분",
       "code": "int  max_count = 99;    /* 초기화된 데이터 영역 */\nlong sum[1000];         /* 초기화되지 않은 데이터 영역 (0으로 시작) */\nint main(void) { return 0; }",
       "lang": "C",
       "out": "",
       "note": "초기화되지 않은 전역 변수는 실행 시작 때 0으로 채워집니다(흔히 BSS 영역이라 부름, 보충 설명).",
       "error": false
      }
     ],
     "steps": [
      "명령어 → 코드 영역(읽기 전용).",
      "초기값이 있는 전역·정적 변수 → 초기화된 데이터 영역.",
      "초기값이 없는 전역·정적 변수 → 초기화되지 않은 데이터 영역."
     ],
     "trap": [
      "지역 변수는 데이터 영역이 아니라 스택에 있습니다(47쪽)."
     ],
     "recap": "코드 영역: 명령어, 읽기 전용·공유 가능. 데이터 영역: 정적·전역 변수 — 초기화됨(int max_count = 99;) / 초기화 안 됨(long sum[1000];).",
     "source": "PDF 46쪽"
    },
    "quizzes": [
     [
      "long sum[1000];(전역)은 어느 영역에 있는가?",
      [
       "초기화되지 않은 데이터 영역",
       "초기화된 데이터 영역",
       "스택"
      ],
      "원문 46쪽 예."
     ],
     [
      "원문이 코드(텍스트) 영역에 대해 말한 성질은?",
      [
       "읽기 전용이고 공유할 수 있다",
       "실행 중에 계속 커진다",
       "프로그래머가 직접 해제한다"
      ],
      "원문 46쪽: read-only, sharable."
     ]
    ],
    "image": "pages/pl11-46.jpg",
    "text": "Simplified Machine Model (cont’d)\n● Registers, Program Counter (pc)\n● Code(Text) segment\nMachine instructions (read-only, sharable)\n● Environment pointer (ep)\n○ Points to the current stack position\n● Data segment\n○ Static & Global variables\n○ Initialized data segment\n■ e.g., int max_count = 99; (initialized)\n○ Uninitialized data segment\n■ e.g., long sum[1000];\n○\n46",
    "quiz": [
     "long sum[1000];(전역)은 어느 영역에 있는가?",
     [
      "초기화되지 않은 데이터 영역",
      "초기화된 데이터 영역",
      "스택"
     ],
     "원문 46쪽 예."
    ]
   },
   {
    "page": 47,
    "title": "기계 모델: 스택과 힙",
    "explanation": "스택에는 지역(자동) 변수, 임시 변수, 반환 주소, 호출자의 환경 정보가 들어갑니다. 힙은 동적 메모리 할당 영역으로, C의 malloc(), Java·C++·Pascal의 new가 사용합니다.",
    "kind": "lesson",
    "lesson": {
     "core": [
      "스택: 지역(자동) 변수, 임시 변수.",
      "스택: 반환 주소, 호출자의 환경(caller’s environment).",
      "힙: 동적 메모리 할당.",
      "힙 할당 예: C의 malloc(), Java·C++·Pascal의 new."
     ],
     "analogy": "스택은 \"회의마다 쓰고 치우는 메모지와 돌아갈 자리 표시\", 힙은 \"직접 빌려서 쓰다가 반납해야 하는 창고\"입니다.",
     "examples": [
      {
       "title": "스택에 생기고 사라지는 지역 변수",
       "code": "#include <stdio.h>\nint *bad(void) {\n    int local = 7;      /* 스택 */\n    return &local;      /* 함수가 끝나면 사라질 칸의 주소! */\n}\nint main(void) {\n    int *p = bad();     /* p는 이미 해제된 칸을 가리킴(댕글링 포인터) */\n    return 0;\n}",
       "lang": "C",
       "out": "warning: function returns address of local variable",
       "note": "bad가 끝나면 그 활성 레코드가 스택에서 pop되어 local의 칸이 사라집니다. 이 주소를 쓰면 정의되지 않은 동작입니다. 오래 남겨야 하는 값은 힙(malloc)에 둬야 합니다. (보충 예제, gcc 경고)",
       "error": true,
       "outLabel": "컴파일 경고"
      }
     ],
     "steps": [
      "지역 변수·임시 값·반환 주소·호출자 정보 → 스택.",
      "malloc / new로 만든 것 → 힙.",
      "스택 공간은 함수가 끝나면 자동으로 사라진다.",
      "힙 공간은 해제할 때까지(또는 GC가 회수할 때까지) 남는다."
     ],
     "trap": [
      "Java의 new도 힙 할당입니다. Java는 해제를 가비지 컬렉터가 대신합니다(69쪽)."
     ],
     "recap": "스택: 지역(자동) 변수, 임시 변수, 반환 주소, 호출자 환경. 힙: 동적 할당 — C malloc(), Java·C++·Pascal new.",
     "source": "PDF 47쪽"
    },
    "quizzes": [
     [
      "원문 47쪽에서 스택에 들어간다고 한 것이 아닌 것은?",
      [
       "malloc으로 할당한 공간",
       "반환 주소",
       "지역(자동) 변수"
      ],
      "malloc 공간은 힙입니다.",
      [
       "힙 영역입니다.",
       "스택에 들어갑니다.",
       "스택에 들어갑니다."
      ]
     ],
     [
      "Java에서 new로 만든 객체가 있는 영역은?",
      [
       "힙",
       "스택",
       "코드"
      ],
      "원문 47쪽: Heap — new in Java, C++, Pascal."
     ]
    ],
    "image": "pages/pl11-47.jpg",
    "text": "Simplified Machine Model (cont’d)\n● Stack\nlocal (automatic) variables, temporary variables\n○ return address, caller’s environment\n● Heap\n○ dynamic memory allocation\n○ malloc()in C, new in Java, C++, Pascal\n○\n47",
    "quiz": [
     "원문 47쪽에서 스택에 들어간다고 한 것이 아닌 것은?",
     [
      "malloc으로 할당한 공간",
      "반환 주소",
      "지역(자동) 변수"
     ],
     "malloc 공간은 힙입니다."
    ],
    "quizReasons": [
     "힙 영역입니다.",
     "스택에 들어갑니다.",
     "스택에 들어갑니다."
    ]
   },
   {
    "page": 48,
    "title": "복습: 범위(scope)와 수명(lifetime)",
    "explanation": "범위는 선언이 보이는 프로그램 텍스트의 영역이고, 수명은 실행 중 저장 장소가 할당되어 있는 시간입니다. 안쪽에 같은 이름을 선언하면 바깥 것이 가려지는 범위 구멍이 생기지만, 바깥 변수의 수명은 계속됩니다.",
    "kind": "lesson",
    "lesson": {
     "core": [
      "범위(scope): 선언이 보이는 프로그램 텍스트의 영역.",
      "수명(lifetime): 저장 장소(location)가 프로그램에 할당되어 있는 기간.",
      "범위 구멍(scope hole): 안쪽 블록의 x 선언이 바깥 x를 가린다.",
      "바깥 x의 수명은 안쪽 블록이 실행되는 동안에도 계속된다.",
      "그래서 수명 ≠ 범위."
     ],
     "analogy": "바깥 x는 \"옆방에 있지만 문이 닫혀 안 보이는 사람\"입니다. 안쪽 방(블록)에 같은 이름(x)의 사람이 있으면 바깥 x는 보이지 않지만(범위 구멍), 사라진 것은 아닙니다(수명 계속).",
     "examples": [
      {
       "title": "범위 구멍과 수명",
       "code": "#include <stdio.h>\nint main(void) {\n    int x = 1;\n    {\n        int x = 2;               /* 바깥 x를 가림(범위 구멍) */\n        printf(\"%d\\n\", x);       /* 안쪽 x */\n    }\n    printf(\"%d\\n\", x);           /* 바깥 x는 살아 있었다(수명) */\n    return 0;\n}",
       "lang": "C",
       "out": "2\n1",
       "note": "안쪽 블록 동안 바깥 x는 보이지 않았지만 값 1을 유지하고 있었습니다. (보충 예제, gcc로 실행 확인)",
       "error": false
      }
     ],
     "steps": [
      "이름이 보이는가? → 범위의 문제(텍스트 영역).",
      "저장 공간이 아직 있는가? → 수명의 문제(실행 시간).",
      "안쪽에 같은 이름이 있으면 바깥 것은 범위 구멍에 들어간다.",
      "범위 구멍 안에서도 바깥 변수의 수명은 끝나지 않는다."
     ],
     "trap": [
      "static 지역 변수는 범위는 블록 안뿐이지만 수명은 프로그램 전체입니다. 범위와 수명이 다른 또 하나의 예입니다(보충)."
     ],
     "recap": "범위 = 선언이 보이는 텍스트 영역, 수명 = 저장 장소가 할당된 기간. 범위 구멍: 안쪽 선언이 바깥을 가림. 수명 ≠ 범위.",
     "source": "PDF 48쪽"
    },
    "quizzes": [
     [
      "\"저장 장소가 프로그램에 할당되어 있는 기간\"은?",
      [
       "수명(lifetime)",
       "범위(scope)",
       "범위 구멍(scope hole)"
      ],
      "원문 48쪽: Lifetime — Period of time when location is allocated to program.",
      [
       "원문 그대로입니다.",
       "범위는 텍스트 영역입니다.",
       "가려지는 현상입니다."
      ]
     ],
     [
      "안쪽 블록의 x 선언이 바깥 x를 가리는 현상은?",
      [
       "범위 구멍(scope hole)",
       "메모리 누수",
       "댕글링 참조"
      ],
      "원문 48쪽: Scope hole: Inner declaration of x hides outer one."
     ],
     [
      "위 예제의 두 번째 printf 출력은?",
      [
       "1",
       "2",
       "쓰레기 값"
      ],
      "바깥 x는 안쪽 블록 동안에도 살아 있었고 값 1을 유지합니다."
     ]
    ],
    "image": "pages/pl11-48.jpg",
    "text": "RECAP: Scope and Lifetime\n● Scope\nRegion of program text where declaration is visible\n● Lifetime\n○ Period of time when location is allocated to program\n○\n•\n•\n•\nScope hole: Inner declaration of x hides\nouter one\nLifetime of outer x includes time when\ninner block is executed\nLifetime ≠ scope\n48",
    "quiz": [
     "\"저장 장소가 프로그램에 할당되어 있는 기간\"은?",
     [
      "수명(lifetime)",
      "범위(scope)",
      "범위 구멍(scope hole)"
     ],
     "원문 48쪽: Lifetime — Period of time when location is allocated to program."
    ],
    "quizReasons": [
     "원문 그대로입니다.",
     "범위는 텍스트 영역입니다.",
     "가려지는 현상입니다."
    ]
   },
   {
    "page": 49,
    "title": "인라인 블록과 활성 레코드",
    "explanation": "활성 레코드는 런타임 스택에 저장되는 자료 구조로, 지역 변수 공간을 담습니다. 인라인 블록에 들어가면 레코드를 push하고 값을 넣으며, 나오면 pop합니다. (x+y), (x−y) 같은 중간 결과 공간도 필요할 수 있습니다.",
    "kind": "lesson",
    "lesson": {
     "core": [
      "활성 레코드(Activation Record): 런타임 스택에 저장되는 자료 구조, 지역 변수 공간을 가진다.",
      "바깥 블록 진입: x, y 공간이 있는 레코드 push → x, y 값 설정.",
      "안쪽 블록 진입: 레코드 push → z 값 설정.",
      "안쪽 블록 탈출: 안쪽 레코드 pop. 바깥 블록 탈출: 바깥 레코드 pop.",
      "변수 외에 (x+y), (x−y) 같은 중간 결과 공간이 필요할 수 있다."
     ],
     "analogy": "블록마다 메모 한 장(활성 레코드)을 쌓습니다. 계산 중간 값도 그 메모의 여백(중간 결과 칸)에 적습니다.",
     "examples": [
      {
       "title": "원문 49쪽 순서",
       "code": "{ int x = 0;                    Push record with space for x, y\n  int y = x+1;                  Set values of x, y\n    { int z = (x+y)*(x-y);      Push record for inner block\n                                Set value of z\n    };                          Pop record for inner block\n};                              Pop record for outer block",
       "lang": "C",
       "out": "",
       "note": "오른쪽 열이 각 줄에서 스택에 일어나는 일입니다. (원문 49쪽)",
       "error": false
      }
     ],
     "steps": [
      "블록에 들어가면 그 블록 변수 공간을 가진 레코드를 push.",
      "선언의 초기값을 계산해 칸에 넣는다(필요하면 중간 결과 칸 사용).",
      "블록이 끝나면 그 레코드를 pop."
     ],
     "trap": [
      "블록이 끝나는 순서는 들어간 순서의 반대입니다(안쪽 먼저 pop)."
     ],
     "recap": "활성 레코드 = 런타임 스택의 자료 구조(지역 변수 + 중간 결과). 블록 진입 시 push, 탈출 시 pop.",
     "source": "PDF 49쪽"
    },
    "quizzes": [
     [
      "원문 49쪽 코드에서 가장 먼저 pop되는 레코드는?",
      [
       "안쪽 블록(z)의 레코드",
       "바깥 블록(x, y)의 레코드",
       "둘이 동시에"
      ],
      "후입선출: 안쪽 블록이 먼저 끝납니다."
     ],
     [
      "활성 레코드에 변수 외에 필요할 수 있다고 원문이 든 것은?",
      [
       "(x+y), (x−y) 같은 중간 결과",
       "소스 코드",
       "컴파일러 정보"
      ],
      "원문 49쪽: intermediate results like (x+y), (x-y)."
     ]
    ],
    "image": "pages/pl11-49.jpg",
    "text": "In-line Blocks\n● Activation Record\nData structure stored on run-time stack\n○ Contains space for local variables\n● Example\n○\n{ int x = 0;\nint y = x+1;\n{ int z = (x+y)*(x–y);\n};\n};\n•\nPush record with space for x, y\nSet values of x, y\nPush record for inner block\nSet value of z\nPop record for inner block\nPop record for outer block\nMay need space for variables and intermediate results like (x+y), (x-y)\n49",
    "quiz": [
     "원문 49쪽 코드에서 가장 먼저 pop되는 레코드는?",
     [
      "안쪽 블록(z)의 레코드",
      "바깥 블록(x, y)의 레코드",
      "둘이 동시에"
     ],
     "후입선출: 안쪽 블록이 먼저 끝납니다."
    ]
   },
   {
    "page": 50,
    "title": "인라인 블록의 활성 레코드: 제어 링크",
    "explanation": "인라인 블록의 활성 레코드는 제어 링크(control link, 동적 링크)를 가집니다. 제어 링크는 스택에서 바로 이전 레코드를 가리켜, 블록이 끝날 때 환경 포인터를 되돌릴 수 있게 합니다.",
    "kind": "lesson",
    "lesson": {
     "core": [
      "활성 레코드 구성: 제어 링크, 지역 변수, 중간 결과.",
      "제어 링크(동적 링크): 스택의 이전 레코드를 가리키는 포인터.",
      "push: 새 레코드의 제어 링크를 기존 환경 포인터(EP) 값으로 설정 → EP를 새 레코드로 설정.",
      "pop: 현재 레코드의 제어 링크를 따라가 EP를 되돌린다.",
      "환경 포인터(EP)는 프레임 포인터(Frame Pointer)라고도 한다."
     ],
     "analogy": "새 메모를 쌓을 때 \"아래 메모 위치\"를 적어 두고(제어 링크), 메모를 치울 때 그 적힌 위치로 손가락(EP)을 옮깁니다.",
     "examples": [
      {
       "title": "push와 pop의 포인터 변화",
       "code": "처음        EP → [바깥 레코드]\n\npush 안쪽:  새 레코드.제어링크 = EP(바깥)\n            EP → [안쪽 레코드] → (제어 링크) → [바깥 레코드]\n\npop 안쪽:   EP = 안쪽 레코드.제어링크\n            EP → [바깥 레코드]",
       "lang": "",
       "out": "",
       "note": "제어 링크 덕분에 pop할 때 이전 레코드로 정확히 돌아갑니다. (원문 50쪽 설명 정리)",
       "error": false
      }
     ],
     "steps": [
      "push: 새 레코드를 만든다.",
      "새 레코드의 제어 링크 ← 현재 EP.",
      "EP ← 새 레코드.",
      "pop: EP ← 현재 레코드의 제어 링크."
     ],
     "trap": [
      "제어 링크는 \"정의된 곳\"이 아니라 \"스택에서 바로 아래(이전) 레코드\"를 가리킵니다. 정의 환경을 가리키는 것은 접근 링크입니다(64쪽)."
     ],
     "recap": "제어 링크(동적 링크) = 스택의 이전 레코드 포인터. push: 제어 링크 ← EP, EP ← 새 레코드. pop: EP ← 제어 링크. EP = 프레임 포인터.",
     "source": "PDF 50쪽"
    },
    "quizzes": [
     [
      "활성 레코드의 제어 링크가 가리키는 것은?",
      [
       "스택의 이전 활성 레코드",
       "정의 환경의 레코드",
       "힙의 시작"
      ],
      "원문 50쪽: Pointer to previous record on stack.",
      [
       "원문 그대로입니다.",
       "그것은 접근 링크입니다.",
       "힙과 무관합니다."
      ]
     ],
     [
      "레코드를 pop할 때 환경 포인터를 되돌리는 방법은?",
      [
       "현재 레코드의 제어 링크를 따라간다",
       "EP를 0으로 만든다",
       "접근 링크를 따라간다"
      ],
      "원문 50쪽: Follow control link of current record to reset environment pointer."
     ],
     [
      "환경 포인터(EP)의 다른 이름은?",
      [
       "프레임 포인터(Frame Pointer)",
       "프로그램 카운터",
       "힙 포인터"
      ],
      "원문 50쪽: Environment Pointer (EP, a.k.a Frame Pointer)."
     ]
    ],
    "image": "pages/pl11-50.jpg",
    "text": "Activation Record for In-Line Block\n● Control link (dynamic link)\nPointer to previous record on stack\n● Push record on stack\n○ Set new control link to point to old\nenvironment pointer\n○ Set environment pointer to new\nrecord\n● Pop record off stack\n○ Follow control link of current record\nto reset environment pointer\n○\nControl link\nLocal variables\nIntermediate results\nControl link\nLocal variables\nIntermediate results\nEnvironment Pointer (EP,\na.k.a Frame Pointer)\n50",
    "quiz": [
     "활성 레코드의 제어 링크가 가리키는 것은?",
     [
      "스택의 이전 활성 레코드",
      "정의 환경의 레코드",
      "힙의 시작"
     ],
     "원문 50쪽: Pointer to previous record on stack."
    ],
    "quizReasons": [
     "원문 그대로입니다.",
     "그것은 접근 링크입니다.",
     "힙과 무관합니다."
    ]
   },
   {
    "page": 51,
    "title": "예제: 인라인 블록의 활성 레코드 값",
    "explanation": "원문 49쪽 코드를 활성 레코드 그림으로 봅니다. 바깥 레코드에 x = 0, y = 1이 들어가고, 안쪽 레코드에 x+y = 1, x−y = −1의 중간 결과와 z = −1이 들어갑니다.",
    "kind": "lesson",
    "lesson": {
     "core": [
      "바깥 레코드: 제어 링크, x = 0, y = 1.",
      "안쪽 레코드: 제어 링크(바깥 레코드를 가리킴), z, 중간 결과 x+y, x−y.",
      "x + y = 0 + 1 = 1, x − y = 0 − 1 = −1.",
      "z = (x+y) * (x−y) = 1 × (−1) = −1.",
      "안쪽 블록이 끝나면 안쪽 레코드 pop, 바깥 블록이 끝나면 바깥 레코드 pop."
     ],
     "analogy": "바깥 메모에는 x, y를, 그 위 안쪽 메모에는 계산 과정(1, −1)과 답(z = −1)을 적은 그림입니다.",
     "examples": [
      {
       "title": "원문 51쪽 레코드 그림",
       "code": "[바깥 레코드]\n  Control link\n  x      0\n  y      1\n[안쪽 레코드]  ← EP\n  Control link → 바깥 레코드\n  z      -1\n  x+y     1\n  x-y    -1",
       "lang": "",
       "out": "",
       "note": "원문 51쪽 그림을 글로 옮겼습니다.",
       "error": false
      }
     ],
     "steps": [
      "x = 0, y = x + 1 = 1을 바깥 레코드에 넣는다.",
      "안쪽 레코드를 push한다.",
      "중간 결과 x+y = 1, x−y = −1을 계산해 안쪽 레코드에 둔다.",
      "z = 1 × (−1) = −1."
     ],
     "trap": [
      "z의 값은 0이 아니라 −1입니다. y = x + 1 = 1이기 때문입니다."
     ],
     "recap": "x = 0, y = 1 → x+y = 1, x−y = −1 → z = −1. 바깥 레코드(x, y), 안쪽 레코드(z, 중간 결과).",
     "source": "PDF 51쪽"
    },
    "quizzes": [
     [
      "원문 51쪽 코드에서 z의 값은?",
      [
       "-1",
       "0",
       "1"
      ],
      "(0 + 1) × (0 − 1) = −1.",
      [
       "원문 그림 그대로입니다.",
       "y를 0으로 잘못 계산한 값입니다.",
       "중간 결과 x+y의 값입니다."
      ]
     ],
     [
      "중간 결과 x+y, x−y가 저장되는 레코드는?",
      [
       "안쪽 블록의 레코드",
       "바깥 블록의 레코드",
       "힙"
      ],
      "원문 51쪽 그림: 안쪽 레코드에 z, x+y, x−y."
     ]
    ],
    "image": "pages/pl11-51.jpg",
    "text": "Example\n{ int x = 0;\nint y = x+1;\n{ int z = (x+y)*(x–y);\n};\n};\nPush activation record with space for x, y\nSet values of x, y\nPush activation record for inner block\nSet value of z\nPop activation record for inner block\nPop activation record for outer block\nControl link\nx\n0\ny\n1\nControl link\nz\n-1\nx+y\n1\nx-y\n-1\nEnvironment Pointer\n51",
    "quiz": [
     "원문 51쪽 코드에서 z의 값은?",
     [
      "-1",
      "0",
      "1"
     ],
     "(0 + 1) × (0 − 1) = −1."
    ],
    "quizReasons": [
     "원문 그림 그대로입니다.",
     "y를 0으로 잘못 계산한 값입니다.",
     "중간 결과 x+y의 값입니다."
    ]
   },
   {
    "page": 52,
    "title": "프로시저의 활성 레코드",
    "explanation": "프로시저 B는 전역 변수 x를 쓰고, 지역 변수 i를 가집니다. B를 부르는 A에도 지역 변수 x, y가 있지만, 정적 범위에서 B가 볼 수 있는 x는 정의 환경(전역)의 x뿐입니다. A의 지역 변수에는 직접 접근할 수 없습니다.",
    "kind": "lesson",
    "lesson": {
     "core": [
      "int x; (전역) void B(void) { int i; i = x/2; }  void A(void) { int x, y; x = y*10; B(); }  main() { A(); }",
      "스택: 전역 환경(x) → A의 활성 레코드(x, y) → B의 활성 레코드(i).",
      "B의 i = x/2에서 x는 B를 정의한 환경(defining environment)의 전역 x다.",
      "호출 환경(calling environment, A)의 정보도 스택에 유지해야 한다(돌아갈 곳).",
      "B는 정의 환경의 전역 변수만 접근할 수 있고, 호출 환경(A)의 지역 변수에 직접 접근할 수 없다 → 매개변수로 주고받아야 한다."
     ],
     "analogy": "B는 \"본사(전역)에서 만든 직원\"이라 본사 서류(전역 x)는 볼 수 있지만, 자기를 불러낸 A 팀의 서랍(A의 x, y)은 열 수 없습니다. 필요하면 A가 매개변수로 건네줘야 합니다.",
     "examples": [
      {
       "title": "정적 범위로 x 찾기",
       "code": "#include <stdio.h>\nint x = 8;                   /* 전역 */\nvoid B(void) {\n    int i;\n    i = x / 2;               /* 전역 x = 8 → i = 4 */\n    printf(\"%d\\n\", i);\n}\nvoid A(void) {\n    int x = 100, y = 1;      /* A의 지역 x (B에서는 안 보임) */\n    B();\n}\nint main(void) { A(); return 0; }",
       "lang": "C",
       "out": "4",
       "note": "B가 A 안에서 호출되었어도 B의 x는 전역 x(8)입니다. 원문 코드는 y를 초기화하지 않고 x = y*10을 하므로 값 예시를 위해 초기값을 보충했습니다. (gcc로 실행 확인)",
       "error": false
      }
     ],
     "steps": [
      "B 안에서 쓰인 이름 x를 찾는다.",
      "B 안(지역)에 x가 없으면, B가 정의된 곳(전역)에서 찾는다 — 정적 범위.",
      "A의 지역 x는 B의 정의 환경에 없으므로 보이지 않는다.",
      "스택에는 A의 레코드가 B 아래에 있다(돌아갈 곳을 위해)."
     ],
     "trap": [
      "스택에서 B 바로 아래에 A의 x가 있어도 정적 범위에서는 쓰이지 않습니다. 동적 범위라면 A의 x를 썼을 것입니다(보충)."
     ],
     "recap": "프로시저 B: 정의 환경(전역)의 x만 접근, 호출 환경(A)의 지역 변수는 직접 접근 불가(매개변수로 전달). 호출 환경 정보는 스택에 유지.",
     "source": "PDF 52쪽"
    },
    "quizzes": [
     [
      "원문 52쪽에서 B의 i = x/2에 쓰이는 x는?",
      [
       "전역 변수 x(정의 환경)",
       "A의 지역 변수 x(호출 환경)",
       "B의 지역 변수 x"
      ],
      "원문 52쪽: x: global variable in defining environment.",
      [
       "원문 그대로입니다.",
       "정적 범위에서는 호출 환경의 지역 변수가 보이지 않습니다.",
       "B에는 지역 x가 없습니다."
      ]
     ],
     [
      "B가 A의 지역 변수를 쓰려면?",
      [
       "매개변수로 전달받아야 한다",
       "그냥 이름으로 쓸 수 있다",
       "전역 변수로 바꿀 수밖에 없다"
      ],
      "원문 52쪽: Need to communicate through parameters."
     ],
     [
      "위 보충 예제의 출력은?",
      [
       "4",
       "50",
       "0"
      ],
      "전역 x = 8 → 8 / 2 = 4."
     ]
    ],
    "image": "pages/pl11-52.jpg",
    "text": "Activation Record for Procedures\nint x; //global\nx: global variable in\nGlobal\nvoid B(void) {\nx\ndefining environment\nenvironment\nint i;\ni = x/2;\nx\nNeed to retain\nActivation\n}\nrecord of A\ninformation in\nvoid A(void) {\ny\ncalling environment\nint x,y;\nx = y*10;\nActivation\nB();\ni\ni: local variable in\nrecord of B\n}\ncalled environment\nmain() {\nA();\n• Can only access global variables in defining environment\nreturn 0;\n• No direct access to the local variables in the calling environment\n}\n(Need to communicate through parameters.)\n52",
    "quiz": [
     "원문 52쪽에서 B의 i = x/2에 쓰이는 x는?",
     [
      "전역 변수 x(정의 환경)",
      "A의 지역 변수 x(호출 환경)",
      "B의 지역 변수 x"
     ],
     "원문 52쪽: x: global variable in defining environment."
    ],
    "quizReasons": [
     "원문 그대로입니다.",
     "정적 범위에서는 호출 환경의 지역 변수가 보이지 않습니다.",
     "B에는 지역 x가 없습니다."
    ]
   },
   {
    "page": 53,
    "title": "프로시저 호출의 의미: 정의 환경과 호출 환경",
    "explanation": "B의 정의 환경(정적 환경)은 전역 환경이고, 호출 환경(동적 환경)은 A의 활성 레코드입니다. 프로시저가 아닌 블록은 두 환경이 항상 같습니다. 프로시저는 여러 곳에서 불릴 수 있어 호출 환경이 여러 개일 수 있습니다.",
    "kind": "lesson",
    "lesson": {
     "core": [
      "정의 환경(defining, static environment): 프로시저가 정의된 곳. B의 경우 전역 환경.",
      "호출 환경(calling, dynamic environment): 프로시저를 부른 곳. B의 경우 A의 활성 레코드.",
      "프로시저가 아닌 블록은 정의 환경과 호출 환경이 항상 같다(정의된 자리에서 바로 실행되므로).",
      "프로시저의 호출 환경은 몇 개일 수 있나? — 여러 개(얼마든지). 정의 환경은 하나."
     ],
     "analogy": "정의 환경은 \"출생지\"(하나뿐), 호출 환경은 \"지금 일하러 간 곳\"(그때그때 다름)입니다. 인라인 블록은 태어난 곳에서만 일하므로 둘이 같습니다.",
     "examples": [
      {
       "title": "B를 두 곳에서 부르면",
       "code": "int x;\nvoid B(void) { ... x ... }\nvoid A(void) { B(); }        /* 호출 환경 1: A */\nvoid C(void) { B(); }        /* 호출 환경 2: C */\nint main(void) { A(); C(); B(); return 0; }   /* 호출 환경 3: main */",
       "lang": "C",
       "out": "",
       "note": "B의 정의 환경은 언제나 전역 하나지만, 호출 환경은 A, C, main 세 가지입니다. (보충 예제)",
       "error": false
      }
     ],
     "steps": [
      "프로시저가 소스 코드에서 어디에 정의되었는지 본다 → 정의 환경(하나).",
      "실행 중 누가 불렀는지 본다 → 호출 환경(호출마다 다름).",
      "인라인 블록이면 둘이 같다."
     ],
     "trap": [
      "정적 범위 언어에서 비지역 변수는 정의 환경에서 찾습니다. 호출 환경은 \"끝나면 돌아갈 곳\"을 위해 기억합니다."
     ],
     "recap": "정의 환경(정적) = 정의된 곳, 하나. 호출 환경(동적) = 부른 곳, 여러 개 가능. 블록은 둘이 항상 같다.",
     "source": "PDF 53쪽"
    },
    "quizzes": [
     [
      "원문 52~53쪽 예제에서 B의 호출 환경(동적 환경)은?",
      [
       "A의 활성 레코드",
       "전역 환경",
       "B 자신의 활성 레코드"
      ],
      "원문 53쪽: Calling environment (or dynamic environment) of B is the activation record of A."
     ],
     [
      "프로시저 하나가 가질 수 있는 호출 환경의 수는?",
      [
       "여러 개(얼마든지)",
       "정확히 하나",
       "0개"
      ],
      "원문 53쪽: many (any number of calling environments).",
      [
       "원문 그대로입니다.",
       "정의 환경이 하나입니다.",
       "호출되면 호출 환경이 있습니다."
      ]
     ],
     [
      "정의 환경과 호출 환경이 항상 같은 것은?",
      [
       "프로시저가 아닌(인라인) 블록",
       "재귀 함수",
       "전역 함수"
      ],
      "원문 53쪽: For blocks that are not procedures, the defining and calling environments are always the same."
     ]
    ],
    "image": "pages/pl11-53.jpg",
    "text": "Procedure Call Semantics\n● Defining environment (or static environment)\nof B is the global environment\n● Calling environment (or dynamic\nenvironment) of B is the activation record of A\n● For blocks that are not procedures, the defining\nand calling environments are always the same\n● How many calling environments can a\nprocedure have?\n○ many(any number of calling environments)\nx\nGlobal\nenvironment\nx\ny\ni\nActivation\nrecord of A\nActivation\nrecord of B\n53",
    "quiz": [
     "원문 52~53쪽 예제에서 B의 호출 환경(동적 환경)은?",
     [
      "A의 활성 레코드",
      "전역 환경",
      "B 자신의 활성 레코드"
     ],
     "원문 53쪽: Calling environment (or dynamic environment) of B is the activation record of A."
    ]
   },
   {
    "page": 54,
    "title": "스택 기반 실행 환경과 활성 레코드의 내용",
    "explanation": "의미상 프로시저는 선언과 실행이 분리된 블록입니다. 프로시저 호출과 반환에 필요한 실행 정보를 담는 자료 구조가 활성 레코드(스택 프레임)입니다.",
    "kind": "lesson",
    "lesson": {
     "core": [
      "프로시저 = 선언이 실행과 분리된 블록.",
      "활성 레코드 = 프로시저 호출·반환에 필요한 실행 정보를 런타임 스택에 저장하는 자료 구조(스택 프레임).",
      "내용: 매개변수, 지역 변수, 호출자의 실행 상태, 반환 주소(코드), 반환값.",
      "제어 링크: 호출자의 활성 레코드를 가리킨다.",
      "그림의 순서: 제어 링크 / 반환 주소 / 반환 결과 주소 / 매개변수 / 지역 변수 / 중간 결과."
     ],
     "analogy": "활성 레코드는 출장 갈 때 챙기는 \"출장 서류 봉투\"입니다. 받은 지시(매개변수), 작업 메모(지역 변수), 돌아갈 사무실 주소(반환 주소), 결과를 둘 곳(반환 결과 주소), 상사 연락처(제어 링크)가 들어 있습니다.",
     "examples": [
      {
       "title": "활성 레코드 칸",
       "code": "+---------------------+\n| Control link        |  → 호출자의 활성 레코드\n| Return address      |  → 돌아갈 명령어(코드 영역)\n| Return-result addr  |  → 반환값을 둘 곳\n| Parameters          |\n| Local variables     |\n| Intermediate results|\n+---------------------+   ← Environment Pointer",
       "lang": "",
       "out": "",
       "note": "원문 54쪽 그림입니다. 인라인 블록 레코드(50쪽)에 반환 주소·반환 결과 주소·매개변수가 더해졌습니다.",
       "error": false
      }
     ],
     "steps": [
      "호출할 때 새 활성 레코드를 만든다.",
      "매개변수, 제어 링크(호출자), 반환 주소, 반환 결과 주소를 채운다.",
      "본문 실행 중 지역 변수·중간 결과를 쓴다.",
      "반환할 때 결과를 반환 결과 주소에 넣고, 반환 주소로 돌아가며 레코드를 pop한다."
     ],
     "trap": [
      "반환 주소는 데이터가 아니라 \"코드 영역의 위치\"를 가리킵니다(60쪽)."
     ],
     "recap": "활성 레코드(스택 프레임): 매개변수, 지역 변수, 호출자 실행 상태, 반환 주소, 반환값(반환 결과 주소), 제어 링크(호출자 레코드).",
     "source": "PDF 54쪽"
    },
    "quizzes": [
     [
      "원문 54쪽에서 활성 레코드의 내용으로 들지 않은 것은?",
      [
       "프로그램의 소스 코드",
       "반환 주소",
       "매개변수"
      ],
      "원문 54쪽: Parameters, Local variables, Callers’ execution status, Return address, Return value, Control link."
     ],
     [
      "활성 레코드의 제어 링크가 가리키는 것은?",
      [
       "호출자의 활성 레코드",
       "프로시저가 정의된 곳의 레코드",
       "반환할 명령어"
      ],
      "원문 54쪽: Control link: Caller’s activation record.",
      [
       "원문 그대로입니다.",
       "그것은 접근 링크입니다(64쪽).",
       "그것은 반환 주소입니다."
      ]
     ]
    ],
    "image": "pages/pl11-54.jpg",
    "text": "Stack-Based Runtime Environments\n● Semantically, a procedure is a block whose\ndeclaration is separated from its execution\n● Activation Record\n○ Data structure to store run-time stack\nneeded for procedure call and return\n○ Stack frame\n● Activation Record Content\n○ Parameters\n○ Local variables\n○ Callers’ execution status\n○ Return address (Code)\n○ Return value\n○ Control link: Caller’s activation record\nControl link\nReturn address\nReturn-result addr\nParameters\nLocal variables\nIntermediate results\nEnvironment Pointer\n54",
    "quiz": [
     "원문 54쪽에서 활성 레코드의 내용으로 들지 않은 것은?",
     [
      "프로그램의 소스 코드",
      "반환 주소",
      "매개변수"
     ],
     "원문 54쪽: Parameters, Local variables, Callers’ execution status, Return address, Return value, Control link."
    ]
   },
   {
    "page": 55,
    "title": "활성 레코드 할당 시점: 정적 vs 동적",
    "explanation": "초기 FORTRAN처럼 재귀가 없는 언어는 프로시저마다 활성 레코드를 하나씩 정적으로 할당할 수 있습니다. 재귀를 허용하는 현대 언어는 호출할 때마다 동적으로 할당해야 합니다.",
    "kind": "lesson",
    "lesson": {
     "core": [
      "정적 할당: 초기 FORTRAN(자기 재귀 없음) — 프로시저마다 활성 레코드 하나.",
      "동적 할당: 자기 재귀 프로시저가 있는 대부분의 현대 언어.",
      "재귀가 없으면 한 프로시저가 동시에 두 번 활성화될 일이 없어 레코드 하나로 충분하다."
     ],
     "analogy": "정적 할당은 \"직원마다 책상 하나 고정 배정\", 동적 할당은 \"일이 생길 때마다 임시 책상을 새로 놓기\"입니다. 같은 직원이 동시에 여러 일(재귀)을 하려면 책상이 여러 개 필요합니다.",
     "examples": [
      {
       "title": "재귀에는 레코드가 여러 개 필요하다",
       "code": "fact(3) 실행 중 동시에 살아 있는 활성화:\nfact(3) → fact(2) → fact(1)\n  n=3       n=2       n=1      ← 세 개의 n이 동시에 필요\n\n정적 할당(레코드 하나)이면 n 칸이 하나뿐 → 3, 2, 1을 동시에 보관할 수 없음",
       "lang": "",
       "out": "",
       "note": "그래서 재귀가 있는 언어는 활성 레코드를 호출마다 동적으로 만듭니다. (보충 예제)",
       "error": false
      }
     ],
     "steps": [
      "언어가 재귀를 허용하는지 본다.",
      "허용하지 않으면 프로시저마다 레코드 하나를 고정(정적)할 수 있다.",
      "허용하면 호출마다 새 레코드를 스택에 만든다(동적)."
     ],
     "trap": [
      "\"정적 할당\"은 레코드를 컴파일 시간에 자리 잡아 둔다는 뜻이고, \"정적 범위\"와는 다른 개념입니다."
     ],
     "recap": "정적 할당: 초기 FORTRAN(재귀 없음), 프로시저당 레코드 1개. 동적 할당: 재귀가 있는 현대 언어, 호출마다 새 레코드.",
     "source": "PDF 55쪽"
    },
    "quizzes": [
     [
      "활성 레코드를 정적으로 할당한 언어의 예로 원문이 든 것은?",
      [
       "초기 FORTRAN",
       "Java",
       "C++"
      ],
      "원문 55쪽: Early FORTRAN (with no self-recursion)."
     ],
     [
      "대부분의 현대 언어가 활성 레코드를 동적으로 할당하는 이유는?",
      [
       "자기 재귀 프로시저를 지원하기 때문",
       "메모리를 아끼기 위해",
       "전역 변수를 없애기 위해"
      ],
      "원문 55쪽: Most modern programming languages with self-recursive procedure."
     ]
    ],
    "image": "pages/pl11-55.jpg",
    "text": "Activation Record Allocation Time\n● Static Allocation of Activation Record\n○\nEarly FORTRAN (with no self-recursion)\n○\nOne activation record for each procedure\n● Dynamic Allocation of Activation Record\n○\nMost modern programming languages with self-recursive\nprocedure\n55",
    "quiz": [
     "활성 레코드를 정적으로 할당한 언어의 예로 원문이 든 것은?",
     [
      "초기 FORTRAN",
      "Java",
      "C++"
     ],
     "원문 55쪽: Early FORTRAN (with no self-recursion)."
    ]
   },
   {
    "page": 56,
    "title": "블록 구조 언어의 특징: 재귀, 지역 변수, 비지역 변수",
    "explanation": "블록 구조 언어는 재귀를 지원하고, 지역 변수를 호출할 때 동적으로 할당하며, 정적 범위로 비지역 변수에 접근합니다. 각각 새 활성 레코드 push, 독립 저장 공간, 정적 링크로 구현됩니다.",
    "kind": "lesson",
    "lesson": {
     "core": [
      "재귀: 프로시저가 여러 번 활성화(호출)될 수 있다 → 호출마다 새 활성 레코드를 push.",
      "지역 변수: 프로시저가 호출될 때 메모리를 동적으로 할당 → 재귀 단계마다 독립된 저장 공간.",
      "비지역 변수: 정적 범위로 접근 → 정의 환경을 가리키는 정적 링크(Static Link)로 구현."
     ],
     "analogy": "같은 요리사(프로시저)가 동시에 여러 주문(재귀)을 받으면 주문마다 새 도마(활성 레코드)를 꺼내고, 도마 위 재료(지역 변수)는 서로 섞이지 않습니다. 공용 양념(비지역 변수)은 주방 위치표(정적 링크)를 보고 찾아갑니다.",
     "examples": [
      {
       "title": "재귀 단계마다 독립된 지역 변수",
       "code": "#include <stdio.h>\nvoid r(int n) {\n    int local = n * 10;          /* 호출마다 새 칸 */\n    if (n > 0) r(n - 1);\n    printf(\"%d \", local);        /* 각 단계의 local이 그대로 남아 있음 */\n}\nint main(void) { r(2); printf(\"\\n\"); return 0; }",
       "lang": "C",
       "out": "0 10 20",
       "note": "안쪽 호출이 끝나고 돌아와도 바깥 호출의 local(10, 20)은 그대로입니다. 단계마다 다른 활성 레코드에 있기 때문입니다. (보충 예제, gcc로 실행 확인)",
       "error": false
      }
     ],
     "steps": [
      "호출 → 새 활성 레코드 push.",
      "그 레코드에 이 호출만의 지역 변수 공간을 둔다.",
      "비지역 변수는 정적 링크를 따라 정의 환경에서 찾는다.",
      "반환 → 레코드 pop."
     ],
     "trap": [
      "비지역 변수 접근에 쓰는 것은 제어 링크(동적)가 아니라 정적 링크(접근 링크)입니다."
     ],
     "recap": "재귀 → 호출마다 새 레코드 push. 지역 변수 → 호출 시 동적 할당, 단계마다 독립. 비지역 변수 → 정적 범위, 정적 링크로 구현.",
     "source": "PDF 56쪽"
    },
    "quizzes": [
     [
      "블록 구조 언어에서 비지역 변수 접근을 구현하는 방법은?",
      [
       "정의 환경을 가리키는 정적 링크",
       "호출자를 가리키는 제어 링크",
       "힙 포인터"
      ],
      "원문 56쪽: Implementation: Uses Static Links to defining environment.",
      [
       "원문 그대로입니다.",
       "제어 링크는 동적 링크입니다.",
       "힙과 무관합니다."
      ]
     ],
     [
      "위 보충 예제 r(2)의 출력은?",
      [
       "0 10 20",
       "20 10 0",
       "0 0 0"
      ],
      "가장 안쪽 r(0)이 먼저 출력하고, 돌아오며 10, 20이 출력됩니다."
     ]
    ],
    "image": "pages/pl11-56.jpg",
    "text": "Characteristics of Block Structured Languages\n● Recursion\n○\n○\nA procedure can be activated/called many times\nMechanism: New Activation Record pushed for each call.\n● Local variables\n○\n○\nMemory is dynamically allocated when a procedure is called\nBenefit: Independent storage for each recursive step.\n● Nonlocal variables\n○\n○\nStatic scope to access nonlocal variables\nImplementation: Uses Static Links to defining environment.\n56",
    "quiz": [
     "블록 구조 언어에서 비지역 변수 접근을 구현하는 방법은?",
     [
      "정의 환경을 가리키는 정적 링크",
      "호출자를 가리키는 제어 링크",
      "힙 포인터"
     ],
     "원문 56쪽: Implementation: Uses Static Links to defining environment."
    ],
    "quizReasons": [
     "원문 그대로입니다.",
     "제어 링크는 동적 링크입니다.",
     "힙과 무관합니다."
    ]
   },
   {
    "page": 57,
    "title": "스택 기반 실행 환경 정리",
    "explanation": "런타임 스택은 블록 구조 언어의 기본 실행 환경입니다. 프로시저를 호출하면 새 활성 레코드가 동적으로 만들어져 push되고, 반환하면 현재 레코드가 pop되어 이전 상태로 돌아갑니다.",
    "kind": "lesson",
    "lesson": {
     "core": [
      "런타임 스택: 블록 구조 언어의 기본 실행 환경.",
      "프로시저 호출: 새 활성 레코드(AR)를 동적으로 만들어 스택에 push.",
      "프로시저 반환: 현재 활성 레코드를 pop해 제거하고 이전 상태를 복원."
     ],
     "analogy": "책상 위 서류철 쌓기입니다. 새 일을 시작하면 새 서류철을 위에 올리고, 끝나면 내려놓아 아래 서류철 작업으로 돌아갑니다.",
     "examples": [
      {
       "title": "호출·반환과 스택",
       "code": "main() → A() → B()\n\n호출 A:  [main] [A]\n호출 B:  [main] [A] [B]\n반환 B:  [main] [A]\n반환 A:  [main]",
       "lang": "",
       "out": "",
       "note": "(보충 예제)",
       "error": false
      }
     ],
     "steps": [
      "호출할 때 push.",
      "실행 중에는 맨 위 레코드가 현재 프로시저.",
      "반환할 때 pop하고 이전 레코드로 돌아간다."
     ],
     "trap": [
      "반환할 때 레코드를 pop하면 그 안의 지역 변수도 함께 사라집니다(47쪽 댕글링 포인터 예)."
     ],
     "recap": "런타임 스택: 호출 = 새 AR 생성·push, 반환 = AR pop·이전 상태 복원.",
     "source": "PDF 57쪽"
    },
    "quizzes": [
     [
      "프로시저가 반환될 때 런타임 스택에서 일어나는 일은?",
      [
       "현재 활성 레코드를 pop하고 이전 상태를 복원한다",
       "새 활성 레코드를 push한다",
       "스택 전체를 비운다"
      ],
      "원문 57쪽: Procedure Return."
     ],
     [
      "main → A → B 호출 중 B 실행 시 스택 맨 위 레코드는?",
      [
       "B의 활성 레코드",
       "main의 활성 레코드",
       "A의 활성 레코드"
      ],
      "가장 나중에 호출된 B가 맨 위입니다."
     ]
    ],
    "image": "pages/pl11-57.jpg",
    "text": "The Stack-Based Runtime Environment\n● Runtime Stack: The fundamental execution environment for block-\nstructured languages.\n● Procedure Call: A new Activation Record (AR) is dynamically created\nand pushed onto the stack.\n● Procedure Return: The current Activation Record is popped and\nremoved from the stack, restoring the previous state.\n57",
    "quiz": [
     "프로시저가 반환될 때 런타임 스택에서 일어나는 일은?",
     [
      "현재 활성 레코드를 pop하고 이전 상태를 복원한다",
      "새 활성 레코드를 push한다",
      "스택 전체를 비운다"
     ],
     "원문 57쪽: Procedure Return."
    ]
   },
   {
    "page": 58,
    "title": "왜 스택을 쓰는가?",
    "explanation": "활성 레코드를 정적으로 할당할 수 없는 이유는 실행 전에는 활성화될 프로시저의 수를 모르기 때문입니다. 재귀를 지원하고, 프로시저가 시작될 때마다 독립된 레코드를 만들어야 하므로 스택을 씁니다.",
    "kind": "lesson",
    "lesson": {
     "core": [
      "정적 할당 불가: 활성 프로시저의 수를 실행 전에는 알 수 없다.",
      "재귀 지원: 프로시저가 끝나기 전에 다시 호출될 수 있다 → 이전 문맥을 보존하면서 새 문맥이 필요하다.",
      "고유한 인스턴스: 프로시저가 시작될 때마다 별도의 활성 레코드를 만들어 지역 변수를 독립적으로 유지해야 한다."
     ],
     "analogy": "손님이 몇 명 올지 모르는 식당이라 테이블을 미리 고정 배치하지 않고, 손님이 올 때마다 테이블을 놓고 떠나면 치우는 방식입니다.",
     "examples": [
      {
       "title": "호출 수는 입력에 따라 달라진다",
       "code": "int fact(int n) { return n <= 1 ? 1 : n * fact(n - 1); }\n/* fact(3) → 레코드 3개, fact(1000) → 레코드 1000개 */",
       "lang": "C",
       "out": "",
       "note": "입력 n을 알기 전에는 레코드가 몇 개 필요한지 알 수 없습니다. 그래서 정적 할당이 불가능합니다. (보충 예제)",
       "error": false
      }
     ],
     "steps": [
      "필요한 활성 레코드 수가 실행 전에 정해지는지 본다 → 재귀가 있으면 정해지지 않는다.",
      "호출마다 새 레코드를 만들고, 끝나면 버리는 구조가 필요하다.",
      "이 순서(나중 호출이 먼저 끝남)에 스택이 딱 맞다."
     ],
     "trap": [
      "재귀가 너무 깊으면 스택 공간이 부족해집니다(스택 오버플로, 보충 설명)."
     ],
     "recap": "스택을 쓰는 이유: ① 활성 프로시저 수를 실행 전에 모름(정적 할당 불가) ② 재귀(이전 문맥 보존 + 새 문맥) ③ 호출마다 고유한 레코드(독립된 지역 변수).",
     "source": "PDF 58쪽"
    },
    "quizzes": [
     [
      "활성 레코드를 정적으로 할당할 수 없는 이유로 원문이 든 것은?",
      [
       "활성 프로시저의 수를 실행 전에는 알 수 없기 때문",
       "지역 변수가 없기 때문",
       "전역 변수가 너무 많기 때문"
      ],
      "원문 58쪽: the number of active procedures is unknown until runtime."
     ],
     [
      "원문이 든 \"고유한 인스턴스(Unique Instances)\"의 의미는?",
      [
       "프로시저가 시작될 때마다 별도의 활성 레코드를 만들어 지역 변수를 독립적으로 유지한다",
       "프로시저마다 레코드를 하나만 만든다",
       "전역 변수를 복사한다"
      ],
      "원문 58쪽."
     ]
    ],
    "image": "pages/pl11-58.jpg",
    "text": "Why Use a Stack?\n● No Static Allocation\nActivation records cannot be statically allocated because the\nnumber of active procedures is unknown until runtime.\n● Recursion Support\n○ Procedures can be re-invoked before they finish. A procedure\nneeds to call itself, requiring a new context while preserving the\nold one.\n● Unique Instances\n○ A distinct Activation Record must be generated for every single\nprocedure start to maintain independent local variables.\n○\n58",
    "quiz": [
     "활성 레코드를 정적으로 할당할 수 없는 이유로 원문이 든 것은?",
     [
      "활성 프로시저의 수를 실행 전에는 알 수 없기 때문",
      "지역 변수가 없기 때문",
      "전역 변수가 너무 많기 때문"
     ],
     "원문 58쪽: the number of active procedures is unknown until runtime."
    ]
   },
   {
    "page": 59,
    "title": "예제: fact의 활성 레코드",
    "explanation": "fact(n) = if n <= 1 then 1 else n * fact(n−1)의 활성 레코드를 봅니다. 반환 결과 주소에는 fact(n)의 값을 넣을 위치가, 매개변수 칸에는 n이, 중간 결과 칸에는 fact(n−1)의 값이 들어갑니다.",
    "kind": "lesson",
    "lesson": {
     "core": [
      "함수: fact(n) = if n <= 1 then 1 else n * fact(n−1)",
      "반환 결과 주소(Return-result address): fact(n)의 값을 넣을 위치.",
      "매개변수: 호출 과정(calling sequence)에서 n의 값으로 설정된다.",
      "중간 결과(Intermediate result): fact(n−1)의 값을 담을 위치."
     ],
     "analogy": "각 단계의 서류 봉투에 \"내 n\", \"아래 단계에서 받아 올 답(fact(n−1)) 칸\", \"내 답을 넣어 줄 위 단계 칸의 위치\"를 적어 둡니다.",
     "examples": [
      {
       "title": "fact(3)의 값 흐름",
       "code": "fact(3): n = 3, fact(n-1) = fact(2)의 값을 기다림\n  fact(2): n = 2, fact(n-1) = fact(1)의 값을 기다림\n    fact(1): n = 1 → 1을 돌려줌 (반환 결과 주소 = fact(2) 레코드의 fact(n-1) 칸)\n  fact(2): fact(n-1) = 1 → 2 * 1 = 2를 돌려줌\nfact(3): fact(n-1) = 2 → 3 * 2 = 6",
       "lang": "",
       "out": "6",
       "note": "아래 단계의 반환값이 위 단계 레코드의 중간 결과 칸(fact(n−1))에 채워집니다. (보충 예제)",
       "error": false,
       "outLabel": "fact(3)"
      }
     ],
     "steps": [
      "호출 과정에서 매개변수 n을 설정한다.",
      "n <= 1이면 1을 반환 결과 주소에 넣는다.",
      "아니면 fact(n−1)을 호출하고, 그 값을 중간 결과 칸에 받는다.",
      "n * (중간 결과)를 반환 결과 주소에 넣는다."
     ],
     "trap": [
      "반환 결과 주소는 \"내 결과를 넣을 곳\", 중간 결과 fact(n−1)은 \"아래 호출의 결과를 받을 곳\"입니다."
     ],
     "recap": "fact 활성 레코드: 반환 결과 주소(fact(n)을 넣을 곳), 매개변수 n, 중간 결과 fact(n−1).",
     "source": "PDF 59쪽"
    },
    "quizzes": [
     [
      "fact의 활성 레코드에서 중간 결과 칸에 들어가는 것은?",
      [
       "fact(n−1)의 값",
       "n의 값",
       "반환 주소"
      ],
      "원문 59쪽: Intermediate result — locations to contain value of fact(n-1)."
     ],
     [
      "반환 결과 주소(Return-result address)의 의미는?",
      [
       "fact(n)의 값을 넣을 위치",
       "돌아갈 명령어의 위치",
       "호출자의 활성 레코드"
      ],
      "원문 59쪽: location to put fact(n).",
      [
       "원문 그대로입니다.",
       "그것은 반환 주소입니다.",
       "그것은 제어 링크입니다."
      ]
     ]
    ],
    "image": "pages/pl11-59.jpg",
    "text": "Example\n● Function\nfact(n) = if n <= 1 then 1\nelse n * fact (n-1)\n● Return-result address\n○ location to put fact(n)\n● Parameters\n○ set to value of n by calling\nsequence\n● Intermediate result\n○ locations to contain value of\nfact(n-1)\nControl link\nReturn address\nReturn-result addr\nParameters\nLocal variables\nIntermediate results\nEnvironment Pointer\n59",
    "quiz": [
     "fact의 활성 레코드에서 중간 결과 칸에 들어가는 것은?",
     [
      "fact(n−1)의 값",
      "n의 값",
      "반환 주소"
     ],
     "원문 59쪽: Intermediate result — locations to contain value of fact(n-1)."
    ]
   },
   {
    "page": 60,
    "title": "함수 호출: fact(k)의 활성 레코드",
    "explanation": "fact(k)를 호출하면 제어 링크, 반환 주소, 반환 결과 주소, 매개변수 n = k, 중간 결과 fact(n−1) 칸을 가진 활성 레코드가 만들어지고, 환경 포인터가 이 레코드를 가리킵니다. 반환 주소는 코드 영역을 가리키는 포인터입니다.",
    "kind": "lesson",
    "lesson": {
     "core": [
      "fact(k) 호출 → 새 레코드: Control link, Return address, Return-result addr., n = k, fact(n−1).",
      "제어 링크와 반환 결과 주소는 호출자의 레코드 쪽을 가리킨다.",
      "환경 포인터(EP)는 새 레코드를 가리킨다.",
      "반환 주소: 코드 영역을 가리키는 포인터(돌아가서 실행할 명령어)."
     ],
     "analogy": "반환 주소는 \"읽던 책의 페이지 번호(코드 위치)\"이고, 반환 결과 주소는 \"답을 적어 줄 상대방 노트의 칸(데이터 위치)\"입니다.",
     "examples": [
      {
       "title": "두 주소의 차이",
       "code": "Return address       → 코드 영역: 호출 다음에 실행할 명령어 (예: \"n * □\" 계산 계속)\nReturn-result addr.  → 스택(데이터): 호출자 레코드의 fact(n-1) 칸",
       "lang": "",
       "out": "",
       "note": "이름이 비슷하지만 하나는 코드, 하나는 데이터를 가리킵니다. (원문 60쪽 설명 정리)",
       "error": false
      }
     ],
     "steps": [
      "호출자가 새 레코드를 만들고 n = k를 넣는다.",
      "제어 링크 ← 호출자 레코드, 반환 주소 ← 호출 다음 명령어, 반환 결과 주소 ← 결과 받을 칸.",
      "EP를 새 레코드로 옮긴다.",
      "본문 실행 후 결과를 반환 결과 주소에 쓰고 반환 주소로 돌아간다."
     ],
     "trap": [
      "반환 주소는 데이터 칸이 아니라 코드 영역을 가리킵니다(원문: pointer into code segment)."
     ],
     "recap": "fact(k) 레코드: 제어 링크, 반환 주소(코드 영역 포인터), 반환 결과 주소, n = k, fact(n−1). EP가 이 레코드를 가리킴.",
     "source": "PDF 60쪽"
    },
    "quizzes": [
     [
      "원문 60쪽에서 반환 주소(Return address)가 가리키는 곳은?",
      [
       "코드 영역",
       "힙",
       "전역 변수 영역"
      ],
      "원문 60쪽: Return address: pointer into code segment."
     ],
     [
      "fact(k) 호출 직후 환경 포인터가 가리키는 것은?",
      [
       "fact(k)의 새 활성 레코드",
       "호출자의 활성 레코드",
       "코드 영역"
      ],
      "원문 60쪽 그림: Environment Pointer → 새 레코드."
     ]
    ],
    "image": "pages/pl11-60.jpg",
    "text": "Function Call\nfact(k)\nfact(n) = if n <= 1 then 1\nelse n * fact (n-1)\nControl link\nReturn address\nReturn-result addr.\nn\nk\nfact(n-1)\nReturn address: pointer into code segment\nEnvironment Pointer\n60",
    "quiz": [
     "원문 60쪽에서 반환 주소(Return address)가 가리키는 곳은?",
     [
      "코드 영역",
      "힙",
      "전역 변수 영역"
     ],
     "원문 60쪽: Return address: pointer into code segment."
    ]
   },
   {
    "page": 61,
    "title": "함수 호출과 반환: fact(3)의 스택",
    "explanation": "fact(3)을 부르면 fact(3), fact(2), fact(1)의 레코드가 차례로 쌓입니다. fact(1)이 1을 돌려주면 fact(2)의 fact(n−1) 칸이 1, fact(2)가 2를 돌려주면 fact(3)의 fact(n−1) 칸이 2가 됩니다.",
    "kind": "lesson",
    "lesson": {
     "core": [
      "fact(3) 레코드: n = 3, fact(n−1) = 2 (fact(2)가 돌려준 값).",
      "fact(2) 레코드: n = 2, fact(n−1) = 1 (fact(1)이 돌려준 값).",
      "fact(1) 레코드: n = 1 — 기저 사례라 1을 바로 돌려준다.",
      "각 레코드의 제어 링크는 호출자 레코드를, 반환 결과 주소는 호출자의 fact(n−1) 칸을 가리킨다.",
      "최종: fact(3) = 3 × 2 = 6."
     ],
     "analogy": "세 층으로 쌓인 서류철입니다. 맨 위(fact(1))가 답 1을 아래 서류철의 빈칸에 적고 치워지면, 그 아래(fact(2))가 2를 계산해 다시 아래 빈칸에 적고 치워집니다.",
     "examples": [
      {
       "title": "반환 순서",
       "code": "push fact(3)  n=3\npush fact(2)  n=2\npush fact(1)  n=1 → return 1   → fact(2).fact(n-1) = 1, pop fact(1)\nfact(2): 2*1 = 2 → return 2   → fact(3).fact(n-1) = 2, pop fact(2)\nfact(3): 3*2 = 6 → return 6   → pop fact(3)",
       "lang": "",
       "out": "6",
       "note": "원문 61쪽 그림의 값(2, 1)이 어떻게 채워지는지 보여 줍니다.",
       "error": false,
       "outLabel": "fact(3)"
      }
     ],
     "steps": [
      "fact(3) → fact(2) → fact(1) 순서로 레코드를 push한다.",
      "fact(1)이 1을 fact(2)의 fact(n−1) 칸에 넣고 pop.",
      "fact(2)가 2 × 1 = 2를 fact(3)의 fact(n−1) 칸에 넣고 pop.",
      "fact(3)이 3 × 2 = 6을 돌려준다."
     ],
     "trap": [
      "원문 그림은 fact(1) 레코드의 fact(n−1) 칸에도 1이 적혀 있지만, fact(1)은 n <= 1이라 fact(0)을 부르지 않으므로 이 칸은 쓰이지 않습니다(검토 메모)."
     ],
     "recap": "fact(3): 레코드 3개(n = 3, 2, 1) push → fact(1)이 1 반환 → fact(2)의 fact(n−1) = 1 → fact(3)의 fact(n−1) = 2 → 6.",
     "source": "PDF 61쪽"
    },
    "quizzes": [
     [
      "원문 61쪽 그림에서 fact(3) 레코드의 fact(n−1) 칸 값은?",
      [
       "2",
       "1",
       "6"
      ],
      "fact(2)가 돌려준 값 2입니다.",
      [
       "원문 그림 그대로입니다.",
       "fact(2) 레코드의 값입니다.",
       "fact(3)의 최종값입니다."
      ]
     ],
     [
      "fact(3) 실행 중 스택에 동시에 쌓이는 fact 레코드의 최대 개수는?",
      [
       "3",
       "1",
       "6"
      ],
      "fact(3), fact(2), fact(1)이 동시에 쌓입니다."
     ],
     [
      "가장 먼저 pop되는 레코드는?",
      [
       "fact(1)",
       "fact(3)",
       "fact(2)"
      ],
      "가장 나중에 push된 fact(1)이 먼저 반환합니다."
     ]
    ],
    "review": {
     "original": "원문 61쪽 그림: fact(1) 레코드의 fact(n-1) 칸에 1이 적혀 있음",
     "checked": "fact(1)은 n <= 1이라 바로 1을 돌려주고 fact(0)을 호출하지 않으므로, fact(1) 레코드의 fact(n-1) 칸은 쓰이지 않습니다. 그림의 1은 fact(1)이 돌려주는 값(반환 결과)을 나타낸 것으로 보입니다. fact(3)의 2, fact(2)의 1은 맞습니다.",
     "label": "그림 확인",
     "ask": "필요하면 강의에서 확인하세요."
    },
    "image": "pages/pl11-61.jpg",
    "text": "Function Call and Return\nfact(3)\nControl link\nReturn-result addr.\nfact(n) = if n <= 1 then 1\nelse n * fact (n-1)\nfact(2)\nn\n3\nfact(n-1)\n2\nControl link\nReturn-result addr.\nfact(1)\nn\n2\nfact(n-1)\n1\nControl link\nReturn-result addr.\nn\n1\nfact(n-1)\n1\n61",
    "quiz": [
     "원문 61쪽 그림에서 fact(3) 레코드의 fact(n−1) 칸 값은?",
     [
      "2",
      "1",
      "6"
     ],
     "fact(2)가 돌려준 값 2입니다."
    ],
    "quizReasons": [
     "원문 그림 그대로입니다.",
     "fact(2) 레코드의 값입니다.",
     "fact(3)의 최종값입니다."
    ]
   },
   {
    "page": 62,
    "title": "지역 변수의 오프셋: ep + offset",
    "explanation": "지역 변수는 정적으로(컴파일 시간에) 정해진 크기와 순서가 있으므로, 활성 레코드의 시작을 기준으로 항상 같은 위치(오프셋)에 놓입니다. 그래서 지역 변수의 주소는 ep + offset으로 구할 수 있습니다.",
    "kind": "lesson",
    "lesson": {
     "core": [
      "지역 변수의 오프셋: 활성 레코드 시작에서 항상 같은 위치에 할당된다.",
      "이유: 지역 변수 선언은 정적이기 때문(컴파일 시간에 크기·순서를 안다).",
      "지역 변수의 주소 = ep + offset.",
      "Figure 10.12: p의 활성 레코드 — 제어 링크, 반환 주소, int 매개변수 y, int 변수 i, char 변수 c. y, i, c의 오프셋이 표시되어 있다."
     ],
     "analogy": "사물함 줄 번호(ep)는 호출마다 달라도, \"그 줄에서 세 번째 칸에 i\"라는 위치(offset)는 항상 같습니다. 그래서 줄 번호 + 칸 번호로 바로 찾습니다.",
     "examples": [
      {
       "title": "p의 활성 레코드 오프셋(그림 10.12 정리)",
       "code": "void p(int y) { int i = x; char c; ... }\n\noffset 0  : control link\noffset 1  : return address\noffset 2  : y   (int 매개변수)   ← offset of y\noffset 3  : i   (int 변수)       ← offset of i\noffset 4  : c   (char 변수)      ← offset of c\n\ni의 주소 = ep + offset(i)",
       "lang": "",
       "out": "",
       "note": "칸 번호는 설명을 위한 예시이고, 실제 오프셋은 각 칸의 바이트 크기에 따라 정해집니다. 핵심은 \"호출마다 ep는 달라도 offset은 같다\"입니다. (원문 62쪽 그림 정리)",
       "error": false
      }
     ],
     "steps": [
      "컴파일러가 활성 레코드 안 각 지역 변수의 오프셋을 정한다.",
      "실행 중 ep는 현재 활성 레코드를 가리킨다.",
      "지역 변수 접근 = ep + 그 변수의 오프셋."
     ],
     "trap": [
      "재귀로 p가 여러 번 활성화되어도 오프셋은 같고 ep만 다릅니다."
     ],
     "recap": "지역 변수 오프셋은 정적으로 정해져 활성 레코드 시작 기준 항상 같은 위치 → 주소 = ep + offset.",
     "source": "PDF 62쪽"
    },
    "quizzes": [
     [
      "지역 변수의 주소를 구하는 식은?",
      [
       "ep + offset",
       "pc + offset",
       "heap + offset"
      ],
      "원문 62쪽: local variable’s address: ep + offset.",
      [
       "원문 그대로입니다.",
       "pc는 명령어 위치입니다.",
       "지역 변수는 힙이 아닙니다."
      ]
     ],
     [
      "지역 변수의 오프셋이 활성 레코드마다 같은 이유는?",
      [
       "지역 변수 선언이 정적(컴파일 시간에 결정)이기 때문",
       "모든 변수가 전역이기 때문",
       "힙에 저장되기 때문"
      ],
      "원문 62쪽: (because they are static)."
     ]
    ],
    "image": "pages/pl11-62.jpg",
    "text": "Stack-Based Runtime\nEnvironments\n● The offset of the local variable\nallocated the same position\nin the activation record\nrelative to the beginning\nof the record\n○ (because they are static)\n● local variable’s address:\n○ ep + offset\n○\n62",
    "quiz": [
     "지역 변수의 주소를 구하는 식은?",
     [
      "ep + offset",
      "pc + offset",
      "heap + offset"
     ],
     "원문 62쪽: local variable’s address: ep + offset."
    ],
    "quizReasons": [
     "원문 그대로입니다.",
     "pc는 명령어 위치입니다.",
     "지역 변수는 힙이 아닙니다."
    ]
   },
   {
    "page": 63,
    "title": "오프셋 예제 코드: p, q, main",
    "explanation": "62쪽 그림 10.12의 활성 레코드가 나온 코드입니다. main이 q(2)를 부르고, q가 p(1)을 부릅니다. p의 매개변수 y와 지역 변수 i, c가 p의 활성 레코드에 오프셋 순서로 놓입니다.",
    "kind": "lesson",
    "lesson": {
     "core": [
      "int x; (전역)",
      "void p(int y) { int i = x; char c; … }",
      "void q(int a) { int x; … p(1); }",
      "main() { q(2); return 0; }",
      "p의 i = x에서 x는 정적 범위로 전역 x다(q의 지역 x가 아니다)."
     ],
     "analogy": "62쪽은 서류 봉투(활성 레코드)의 칸 배치도, 63쪽은 그 봉투가 쓰이는 실제 업무 흐름입니다.",
     "examples": [
      {
       "title": "호출 시 스택",
       "code": "main() 호출 → [main]\nq(2)         → [main] [q: a=2, x]\np(1)         → [main] [q: a=2, x] [p: y=1, i, c]   ← ep\n\np의 i = x: 정적 범위 → 전역 x (q의 x 아님)",
       "lang": "",
       "out": "",
       "note": "스택에서 p 바로 아래 q의 x가 있어도, p가 정의된 곳(전역)의 x를 씁니다. 52쪽 B·A 예제와 같은 구조입니다. (원문 63쪽 코드 풀이)",
       "error": false
      }
     ],
     "steps": [
      "main → q(2) → p(1) 순서로 레코드를 push한다.",
      "p의 레코드에 y = 1, i, c 칸이 오프셋 순서로 있다.",
      "i = x의 x는 p의 정의 환경(전역)에서 찾는다."
     ],
     "trap": [
      "q의 지역 변수 x와 전역 x는 이름만 같은 다른 변수입니다."
     ],
     "recap": "main → q(2) → p(1). p의 레코드: y, i, c(그림 10.12의 오프셋). p의 x는 전역 x(정적 범위).",
     "source": "PDF 63쪽"
    },
    "quizzes": [
     [
      "원문 63쪽 코드에서 p가 호출될 때 스택 순서(아래 → 위)는?",
      [
       "main → q → p",
       "p → q → main",
       "q → main → p"
      ],
      "main이 q(2)를, q가 p(1)을 부릅니다."
     ],
     [
      "p의 int i = x;에서 x는? (정적 범위)",
      [
       "전역 x",
       "q의 지역 x",
       "p의 매개변수"
      ],
      "p는 전역에 정의되어 있으므로 전역 x를 봅니다."
     ]
    ],
    "image": "pages/pl11-63.jpg",
    "text": "63",
    "quiz": [
     "원문 63쪽 코드에서 p가 호출될 때 스택 순서(아래 → 위)는?",
     [
      "main → q → p",
      "p → q → main",
      "q → main → p"
     ],
     "main이 q(2)를, q가 p(1)을 부릅니다."
    ]
   },
   {
    "page": 64,
    "title": "동적 링크(제어 링크)와 정적 링크(접근 링크)",
    "explanation": "활성 레코드에는 두 링크가 있습니다. 제어 링크(동적 링크)는 호출자의 레코드를, 접근 링크(정적 링크)는 프로시저가 정의된 곳(어휘적 환경)의 레코드를 가리킵니다.",
    "kind": "lesson",
    "lesson": {
     "core": [
      "제어 링크 = 동적 링크: 이전 활성 레코드(호출자의 레코드)를 가리킨다.",
      "접근 링크 = 정적 링크: 비지역 변수에 접근하기 위한 링크.",
      "어휘적(정적) 범위를 구현하려면 프로시저가 자신의 어휘적·정의 환경에 대한 링크를 유지해야 한다.",
      "차이: 제어 링크는 프로그램의 동적 동작(누가 불렀나)에 따라, 접근 링크는 프로그램 텍스트의 정적 형태(어디에 정의되었나)에 따라 정해진다.",
      "레코드 구성: 제어 링크, 접근 링크, 반환 주소, 반환 결과 주소, 매개변수, 지역 변수, 중간 결과."
     ],
     "analogy": "제어 링크는 \"나를 부른 사람의 연락처\"(돌아갈 곳), 접근 링크는 \"내가 태어난 집 주소\"(공용 물건을 찾으러 갈 곳)입니다.",
     "examples": [
      {
       "title": "두 링크 비교",
       "code": "              제어 링크 (control, dynamic)     접근 링크 (access, static)\n가리키는 곳     호출자의 활성 레코드               정의 환경의 활성 레코드\n결정 기준       실행 중 호출 관계(동적)            소스 코드 중첩 구조(정적)\n용도           반환 시 EP 복원                    비지역 변수 찾기",
       "lang": "",
       "out": "",
       "note": "(원문 64쪽 정리)",
       "error": false
      }
     ],
     "steps": [
      "함수가 호출되면 제어 링크 ← 호출자의 레코드.",
      "접근 링크 ← 그 함수를 감싸 정의한 함수의 (가장 최근) 레코드.",
      "반환할 때는 제어 링크를 따라간다.",
      "비지역 변수를 찾을 때는 접근 링크를 따라간다."
     ],
     "trap": [
      "호출자와 정의 환경이 같으면 두 링크가 같은 레코드를 가리킬 수도 있습니다. 다른 경우가 65쪽 예제입니다."
     ],
     "recap": "제어 링크(동적 링크) = 호출자 레코드, 동적 동작에 의존. 접근 링크(정적 링크) = 정의 환경 레코드, 정적 텍스트에 의존, 비지역 변수 접근용.",
     "source": "PDF 64쪽"
    },
    "quizzes": [
     [
      "접근 링크(정적 링크)가 결정되는 기준은?",
      [
       "프로그램 텍스트의 정적 형태(어디에 정의되었나)",
       "실행 중 호출 관계(누가 불렀나)",
       "힙의 크기"
      ],
      "원문 64쪽: Access link depends on static form of program text.",
      [
       "원문 그대로입니다.",
       "그것은 제어 링크의 기준입니다.",
       "무관합니다."
      ]
     ],
     [
      "제어 링크의 다른 이름은?",
      [
       "동적 링크(dynamic link)",
       "정적 링크(static link)",
       "접근 링크(access link)"
      ],
      "원문 64쪽: Control link — Dynamic link."
     ],
     [
      "비지역 변수에 접근할 때 따라가는 링크는?",
      [
       "접근 링크(정적 링크)",
       "제어 링크(동적 링크)",
       "반환 주소"
      ],
      "원문 64쪽: Access link — point to access non-local variables."
     ]
    ],
    "image": "pages/pl11-64.jpg",
    "text": "Dynamic Link and Static Link\n● Control link\n○ Dynamic link\n○ Point to the previous activation record\n(caller’s activation record)\n● Access link\n○ Static link\n○ point to access non-local variables\n○ To achieve lexical scope, a procedure\nmust maintain a link to its lexical or\ndefining environment\n● Differences\n○ Control link depends on dynamic\nbehavior of program\n○ Access link depends on static form of\nprogram text\nControl link\nAccess link\nReturn address\nReturn-result addr\nParameters\nLocal variables\nIntermediate results\nEnvironment Pointer\n64",
    "quiz": [
     "접근 링크(정적 링크)가 결정되는 기준은?",
     [
      "프로그램 텍스트의 정적 형태(어디에 정의되었나)",
      "실행 중 호출 관계(누가 불렀나)",
      "힙의 크기"
     ],
     "원문 64쪽: Access link depends on static form of program text."
    ],
    "quizReasons": [
     "원문 그대로입니다.",
     "그것은 제어 링크의 기준입니다.",
     "무관합니다."
    ]
   },
   {
    "page": 65,
    "title": "접근 링크로 정적 범위 구현하기",
    "explanation": "n()이 f(3)을, f가 g(12)를 호출합니다. g의 제어 링크는 호출자 f를 가리키지만, g는 전역에 정의되었으므로 접근 링크는 전역 레코드를 가리킵니다. 그래서 g의 x + z에서 x는 전역 x = 1이고 결과는 13입니다.",
    "kind": "lesson",
    "lesson": {
     "core": [
      "전역: int x = 1; function g(z) { return x + z; }  function n() { function f(y) { int x = y + 1; return g(x * y); }; f(3); }  n();",
      "f(3): y = 3, x = y + 1 = 4 (f의 지역 x), g(x * y) = g(12).",
      "g(12): z = 12. 제어 링크 → f(3) 레코드(호출자), 접근 링크 → 전역 레코드(g가 정의된 곳).",
      "f의 접근 링크 → n() 레코드(f는 n 안에 정의), n의 접근 링크 → 전역.",
      "g의 x + z: 접근 링크를 따라 전역 x = 1 → 1 + 12 = 13. (동적 범위였다면 f의 x = 4로 16.)"
     ],
     "analogy": "g는 \"전역에서 태어난 직원\"이라 f가 불러서 일하고 있어도 공용 물건(x)은 자기 고향(전역)에서 가져옵니다. f 팀의 x(4)를 쓰지 않습니다.",
     "examples": [
      {
       "title": "링크와 결과",
       "code": "레코드        제어 링크(호출자)    접근 링크(정의 환경)   변수\n전역          -                   -                    x = 1\nn()           전역                전역                  f\nf(3)          n()                 n()                  y = 3, x = 4\ng(12)         f(3)                전역                  z = 12\n\ng의 x → 접근 링크 → 전역 x = 1 → return 1 + 12 = 13",
       "lang": "",
       "out": "13",
       "note": "원문 65쪽 그림의 링크를 표로 옮겼습니다. 결과 13은 정적 범위 규칙으로 계산한 값입니다(보충). 동적 범위라면 제어 링크를 따라 f의 x = 4를 찾아 16이 됩니다.",
       "error": false,
       "outLabel": "g(12)의 값"
      }
     ],
     "steps": [
      "각 함수가 소스에서 어디 안에 정의되었는지 본다(접근 링크).",
      "실행 중 누가 불렀는지 본다(제어 링크).",
      "비지역 변수 x를 찾을 때는 접근 링크를 따라간다.",
      "g → 전역 x = 1 → 13."
     ],
     "trap": [
      "g의 접근 링크가 f를 가리킨다고 착각하기 쉽습니다. g는 f 안이 아니라 전역에 정의되어 있습니다."
     ],
     "recap": "g(12)의 제어 링크 = f(3)(호출자), 접근 링크 = 전역(정의 환경). 정적 범위: g의 x는 전역 x = 1 → 13.",
     "source": "PDF 65쪽"
    },
    "quizzes": [
     [
      "원문 65쪽에서 g(12)의 접근 링크가 가리키는 레코드는?",
      [
       "전역 레코드",
       "f(3)의 레코드",
       "n()의 레코드"
      ],
      "g는 전역에 정의되었습니다.",
      [
       "원문 그림 그대로입니다.",
       "그것은 g의 제어 링크입니다.",
       "f의 접근 링크가 가리키는 곳입니다."
      ]
     ],
     [
      "정적 범위에서 g(12)가 돌려주는 값은?",
      [
       "13",
       "16",
       "12"
      ],
      "전역 x = 1 + z = 12 → 13."
     ],
     [
      "f(3)의 접근 링크가 가리키는 레코드는?",
      [
       "n()의 레코드",
       "전역 레코드",
       "g(12)의 레코드"
      ],
      "f는 n 안에 정의되어 있습니다."
     ]
    ],
    "image": "pages/pl11-65.jpg",
    "text": "Static Scope with Access Link Example\nx\n1\n{\nint x = 1;\nfunction g(z){\nreturn x+z;\n}\nfunction n(){\nfunction f(y){\nint x = y+1;\nreturn g(x*y);\n};\nf(3);\n}\nn();\n}\nn()\nControl link\nAccess link\nf\n…\nControl link\nf(3)\nAccess link\ny\n3\nx\n4\nControl link\ng(12)\nAccess link\nz\n12\n65",
    "quiz": [
     "원문 65쪽에서 g(12)의 접근 링크가 가리키는 레코드는?",
     [
      "전역 레코드",
      "f(3)의 레코드",
      "n()의 레코드"
     ],
     "g는 전역에 정의되었습니다."
    ],
    "quizReasons": [
     "원문 그림 그대로입니다.",
     "그것은 g의 제어 링크입니다.",
     "f의 접근 링크가 가리키는 곳입니다."
    ]
   },
   {
    "page": 66,
    "title": "지역 변수 접근",
    "explanation": "현재 실행 중인 프로시저는 호출되어 활성 상태이고, ep가 그 활성 레코드를 가리킵니다. 그래서 지역 변수의 주소는 ep + offset, 즉 프레임 포인터 주소 + 상대 주소입니다.",
    "kind": "lesson",
    "lesson": {
     "core": [
      "프로시저가 호출되어 활성 상태 → ep가 현재 활성 레코드를 가리킨다.",
      "지역 변수 주소 = ep + offset.",
      "= 프레임 포인터의 주소 + 상대 주소(relative address)."
     ],
     "analogy": "지금 앉아 있는 책상(ep)에서 \"오른쪽 두 번째 서랍(offset)\"을 열면 됩니다. 다른 책상을 찾아갈 필요가 없습니다.",
     "examples": [
      {
       "title": "ep가 바뀌어도 offset은 같다",
       "code": "fact(3) 실행 중: ep = 1000, n의 offset = 12 → n의 주소 1012\nfact(2) 실행 중: ep = 1040, n의 offset = 12 → n의 주소 1052",
       "lang": "",
       "out": "",
       "note": "주소 값은 설명용 예시입니다. 같은 함수의 서로 다른 활성화에서 offset은 같고 ep만 다릅니다. (보충 예제)",
       "error": false
      }
     ],
     "steps": [
      "현재 활성 레코드의 시작(ep)을 안다.",
      "컴파일러가 정한 변수의 offset을 더한다.",
      "그 주소의 값을 읽거나 쓴다."
     ],
     "trap": [
      "지역 변수 접근에는 링크를 따라갈 필요가 없습니다. 링크는 비지역 변수에 필요합니다(67쪽)."
     ],
     "recap": "지역 변수 접근: ep(현재 활성 레코드) + offset = 프레임 포인터 주소 + 상대 주소.",
     "source": "PDF 66쪽"
    },
    "quizzes": [
     [
      "지역 변수에 접근할 때 기준이 되는 포인터는?",
      [
       "ep(환경 포인터, 프레임 포인터)",
       "pc(프로그램 카운터)",
       "접근 링크"
      ],
      "원문 66쪽: ep points to the current active record."
     ],
     [
      "원문이 지역 변수 주소를 다르게 표현한 것은?",
      [
       "프레임 포인터의 주소 + 상대 주소",
       "힙 시작 주소 + 크기",
       "전역 변수 주소 + 1"
      ],
      "원문 66쪽: address of frame pointer + relative address."
     ]
    ],
    "image": "pages/pl11-66.jpg",
    "text": "Accessing Local Variables\n● Accessing local variables\n○\nsince the procedure is called and active; ep points to the current\nactive record\n● Address of local variable\n○\n○\nep + offset\naddress of frame pointer + relative address\n66",
    "quiz": [
     "지역 변수에 접근할 때 기준이 되는 포인터는?",
     [
      "ep(환경 포인터, 프레임 포인터)",
      "pc(프로그램 카운터)",
      "접근 링크"
     ],
     "원문 66쪽: ep points to the current active record."
    ]
   },
   {
    "page": 67,
    "title": "비지역 변수 접근: 접근 체인",
    "explanation": "비지역 변수는 정적 링크(접근 링크)를 따라 찾습니다. 정적 링크는 현재 프로시저를 선언한 프로시저(바로 감싸는 범위)를 가리키고, 링크를 차례로 따라가는 것을 접근 체인이라 합니다.",
    "kind": "lesson",
    "lesson": {
     "core": [
      "정적 링크(접근 링크) 사용: 정의 환경 = 현재 호출된 프로시저를 선언한 프로시저(바로 감싸는 범위)를 가리킨다.",
      "접근 체인(Access Chain): 정적 링크를 차례로 따라가 비지역 변수를 찾는다.",
      "비지역 변수 x의 주소 = (체인을 따라 도달한 활성 레코드의 주소) + (x의 오프셋)."
     ],
     "analogy": "내 책상에 없는 물건은 \"내 부서 → 상위 부서 → 본사\" 순서로 조직도(정적 링크)를 따라 올라가며 찾습니다. 찾은 사무실에서는 서랍 위치(offset)로 바로 꺼냅니다.",
     "examples": [
      {
       "title": "65쪽 예제에서 체인 따라가기",
       "code": "f(3) 안에서 n의 지역 변수를 쓴다면:\n  f의 접근 링크 1번 → n()의 레코드 → + offset\n\ng(12) 안에서 x를 쓰면:\n  g의 접근 링크 1번 → 전역 레코드 → x의 offset → x = 1",
       "lang": "",
       "out": "",
       "note": "몇 번 따라갈지(중첩 깊이 차이)도 컴파일 시간에 정해집니다(보충 설명).",
       "error": false
      }
     ],
     "steps": [
      "현재 레코드에 그 변수가 없으면 접근 링크를 한 번 따라간다.",
      "도달한 레코드(바로 감싸는 범위)에 있는지 본다.",
      "없으면 또 따라간다(접근 체인).",
      "찾은 레코드 주소 + 변수 offset이 주소다."
     ],
     "trap": [
      "비지역 변수를 찾을 때 제어 링크(호출자)를 따라가면 동적 범위가 되어 버립니다. 정적 범위는 접근 링크를 따라갑니다."
     ],
     "recap": "비지역 변수: 정적 링크(바로 감싸는 범위 = 정의 환경)를 따라가는 접근 체인. 주소 = 도달한 레코드 주소 + 변수 오프셋.",
     "source": "PDF 67쪽"
    },
    "quizzes": [
     [
      "비지역 변수 x의 주소를 구하는 식은?",
      [
       "접근 체인으로 도달한 활성 레코드 주소 + x의 오프셋",
       "ep + x의 오프셋",
       "호출자 레코드 주소 + x의 오프셋"
      ],
      "원문 67쪽: addr(x) = (Address of Activation Record reached via chain) + (Offset of variable x).",
      [
       "원문 그대로입니다.",
       "지역 변수의 주소입니다.",
       "정적 범위에서는 호출자가 아니라 정의 환경을 따라갑니다."
      ]
     ],
     [
      "정적 링크가 가리키는 것은?",
      [
       "현재 프로시저를 선언한 프로시저(바로 감싸는 범위)",
       "현재 프로시저를 호출한 프로시저",
       "프로그램의 첫 명령어"
      ],
      "원문 67쪽: the procedure that declared the currently called procedure (the immediately enclosing scope)."
     ]
    ],
    "image": "pages/pl11-67.jpg",
    "text": "Accessing Nonlocal Variables\n● Use Static Links (Access Links).\n○\nThey point to the defining environment: the procedure that declared the currently\ncalled procedure (the immediately enclosing scope).\n● Access Chain:\nFollow the static links to locate non-local variables.\n● Address of Non-Local Variable x:\n○ addr(x) = (Address of Activation Record reached via chain) +\n(Offset of variable x)\n○\n67",
    "quiz": [
     "비지역 변수 x의 주소를 구하는 식은?",
     [
      "접근 체인으로 도달한 활성 레코드 주소 + x의 오프셋",
      "ep + x의 오프셋",
      "호출자 레코드 주소 + x의 오프셋"
     ],
     "원문 67쪽: addr(x) = (Address of Activation Record reached via chain) + (Offset of variable x)."
    ],
    "quizReasons": [
     "원문 그대로입니다.",
     "지역 변수의 주소입니다.",
     "정적 범위에서는 호출자가 아니라 정의 환경을 따라갑니다."
    ]
   },
   {
    "page": 68,
    "title": "구분 · 동적 메모리 관리",
    "explanation": "마지막 단원 \"Dynamic Memory Management\"의 구분 쪽입니다. 힙의 빈 공간을 어떻게 관리하는지(자유 리스트, 병합, 압축), 더 이상 쓰지 않는 공간을 어떻게 회수하는지(참조 계수, 표시-수거, stop and copy, 세대별 GC) 배웁니다.",
    "kind": "structure",
    "role": "구분 쪽",
    "image": "pages/pl11-68.jpg",
    "text": "Dynamic Memory Management\n68",
    "quiz": null
   },
   {
    "page": 69,
    "title": "동적 메모리 관리: 스택과 힙",
    "explanation": "C 같은 명령형 언어에서 자동 할당·해제는 스택의 활성 레코드에만 일어납니다. 힙은 프로그래머가 직접 할당하므로 가비지와 댕글링 참조 같은 문제가 생길 수 있어, Java·Python처럼 자동 가비지 컬렉션이 바람직합니다.",
    "kind": "lesson",
    "lesson": {
     "core": [
      "C 같은 전형적인 명령형 언어: 자동 할당·해제는 스택의 활성 레코드에만 일어난다.",
      "힙: 프로그래머가 명시적으로 동적 메모리를 할당한다.",
      "힙의 문제: 가비지(garbage) 생성, 댕글링 참조(dangling references).",
      "힙에는 자동 가비지 컬렉션이 바람직하다 — Java, Python."
     ],
     "analogy": "스택은 \"회의가 끝나면 자동으로 치워지는 회의실\", 힙은 \"직접 빌리고 직접 반납해야 하는 창고\"입니다. 반납을 잊으면 창고가 차고(가비지), 반납한 칸을 계속 쓰면 남의 물건을 건드립니다(댕글링 참조).",
     "examples": [
      {
       "title": "가비지와 댕글링 참조",
       "code": "int *p = malloc(sizeof(int));\np = malloc(sizeof(int));   /* 첫 칸을 가리키는 포인터가 없어짐 → 가비지 */\n\nint *q = malloc(sizeof(int));\nfree(q);\n*q = 5;                    /* 해제된 칸을 사용 → 댕글링 참조(정의되지 않은 동작) */",
       "lang": "C",
       "out": "",
       "note": "가비지는 \"아무도 가리키지 않지만 해제되지 않은 칸\", 댕글링 참조는 \"해제된 칸을 아직 가리키는 포인터\"입니다. 자동 GC는 가비지를 회수하고, 프로그래머가 free를 하지 않으므로 댕글링 참조도 막습니다. (보충 예제)",
       "error": false
      }
     ],
     "steps": [
      "메모리가 스택(자동)인지 힙(수동)인지 구분한다.",
      "힙 칸을 가리키는 포인터가 모두 사라졌는지 본다 → 가비지.",
      "해제된 칸을 여전히 쓰는지 본다 → 댕글링 참조.",
      "자동 GC 언어(Java, Python)는 회수를 런타임이 맡는다."
     ],
     "trap": [
      "가비지와 댕글링 참조는 반대 방향의 문제입니다. 가비지는 \"해제를 너무 안 함\", 댕글링은 \"너무 일찍 해제함\"입니다."
     ],
     "recap": "C: 자동 관리는 스택 활성 레코드뿐. 힙은 프로그래머가 할당 → 가비지·댕글링 참조 문제 → 자동 GC가 바람직(Java, Python).",
     "source": "PDF 69쪽"
    },
    "quizzes": [
     [
      "원문이 든 힙의 잠재적 문제는?",
      [
       "가비지 생성과 댕글링 참조",
       "스택 오버플로와 재귀",
       "구문 오류와 타입 오류"
      ],
      "원문 69쪽: creation of garbage and dangling references."
     ],
     [
      "C에서 자동 할당·해제가 일어나는 곳은?",
      [
       "스택의 활성 레코드",
       "힙",
       "코드 영역"
      ],
      "원문 69쪽: automatic allocation and deallocation of storage occurs only for activation records on a stack.",
      [
       "원문 그대로입니다.",
       "힙은 프로그래머가 관리합니다.",
       "코드 영역은 할당 대상이 아닙니다."
      ]
     ],
     [
      "자동 가비지 컬렉션을 쓰는 언어로 원문이 든 것은?",
      [
       "Java, Python",
       "C, C++",
       "Fortran, Ada"
      ],
      "원문 69쪽."
     ]
    ],
    "image": "pages/pl11-69.jpg",
    "text": "Dynamic Memory Management\n●\nIn a typical imperative language such as C, automatic\nallocation and deallocation of storage occurs only for\nactivation records on a stack\n●\nHeap: Explicit dynamic memory allocation by programmer\n○\n○\nSuffers from a number of potential problems including the\ncreation of garbage and dangling references.\nAutomatic garbage collection is desirable for the heap\n■\nJava, Python\n69",
    "quiz": [
     "원문이 든 힙의 잠재적 문제는?",
     [
      "가비지 생성과 댕글링 참조",
      "스택 오버플로와 재귀",
      "구문 오류와 타입 오류"
     ],
     "원문 69쪽: creation of garbage and dangling references."
    ]
   },
   {
    "page": 70,
    "title": "자동 메모리 관리의 두 범주",
    "explanation": "자동 메모리 관리는 두 가지 일로 나뉩니다. 할당할 수 있는 빈 공간을 관리하는 일과, 더 이상 쓰지 않는 공간을 회수하는 일(가비지 컬렉션)입니다.",
    "kind": "lesson",
    "lesson": {
     "core": [
      "① 할당 가능한 자유 공간(free space)의 유지·관리.",
      "② 더 이상 쓰이지 않는 저장 공간의 회수(reclamation) — 예전에는 가비지 컬렉션이라 불렀다."
     ],
     "analogy": "주차장 관리에 비유하면 ① \"빈자리 안내판 관리\"와 ② \"오래 방치된 차 견인\"입니다.",
     "examples": [
      {
       "title": "두 범주와 다음 쪽들",
       "code": "① 자유 공간 관리 → 71~74쪽: 자유 리스트, 할당, 반환, 병합(coalescing), 압축(compaction)\n② 저장 공간 회수 → 75~80쪽: 참조 계수, 표시-수거, stop and copy, 세대별 GC",
       "lang": "",
       "out": "",
       "note": "(보충 정리)",
       "error": false
      }
     ],
     "steps": [
      "새 할당 요청이 오면 → 자유 공간 관리(어디에 줄까).",
      "쓰지 않는 공간이 생기면 → 회수(언제, 어떻게 돌려받을까)."
     ],
     "trap": [
      "자유 공간 관리는 malloc/free만 쓰는 C에도 필요합니다. 회수(GC)는 자동 관리 언어의 일입니다."
     ],
     "recap": "자동 메모리 관리 = ① 자유 공간 유지·관리 ② 더 이상 쓰지 않는 공간 회수(가비지 컬렉션).",
     "source": "PDF 70쪽"
    },
    "quizzes": [
     [
      "원문 70쪽의 자동 메모리 관리 두 범주는?",
      [
       "자유 공간 관리와 쓰지 않는 공간 회수",
       "스택 관리와 레지스터 관리",
       "컴파일과 링크"
      ],
      "원문 70쪽."
     ],
     [
      "\"더 이상 쓰이지 않는 저장 공간의 회수\"를 예전에 부르던 이름은?",
      [
       "가비지 컬렉션",
       "메모리 누수",
       "스택 되감기"
      ],
      "원문 70쪽: previously called garbage collection."
     ]
    ],
    "image": "pages/pl11-70.jpg",
    "text": "Dynamic Memory Management\n●\nTwo categories of automatic memory management:\n○\n○\nMaintenance of free space available for allocation\nReclamation of storage no longer used (previously called\ngarbage collection)\n70",
    "quiz": [
     "원문 70쪽의 자동 메모리 관리 두 범주는?",
     [
      "자유 공간 관리와 쓰지 않는 공간 회수",
      "스택 관리와 레지스터 관리",
      "컴파일과 링크"
     ],
     "원문 70쪽."
    ]
   },
   {
    "page": 71,
    "title": "자유 공간 유지: 자유 리스트",
    "explanation": "실행 중인 프로그램에 주어진 연속된 메모리 블록의 빈 공간은 자유 블록 리스트로 관리하며, 연결 리스트로 구현할 수 있습니다. 자유 공간 포인터가 리스트의 시작을 가리킵니다.",
    "kind": "lesson",
    "lesson": {
     "core": [
      "자유 공간은 자유 블록의 리스트(list of free blocks)로 관리한다.",
      "연결 리스트(linked list)로 구현할 수 있다.",
      "Figure 10.18: 회색 = 사용 중인 블록, 흰색 = 자유 블록. 자유 블록끼리 화살표로 연결되고, free space pointer가 리스트를 가리킨다."
     ],
     "analogy": "빈 주차 칸마다 \"다음 빈 칸은 저기\" 화살표를 붙여 두고, 입구 안내판(자유 공간 포인터)에는 첫 빈 칸만 적어 둔 것입니다.",
     "examples": [
      {
       "title": "자유 리스트 그림(Figure 10.18 정리)",
       "code": "메모리: [사용][자유][사용][자유][사용][자유]\n                ↑          ↑          ↑\nfree space pointer → 자유1 → 자유2 → 자유3",
       "lang": "",
       "out": "",
       "note": "자유 블록들이 서로 떨어져 있어도 연결 리스트로 이어집니다. (원문 71쪽 그림 정리)",
       "error": false
      }
     ],
     "steps": [
      "free space pointer에서 시작한다.",
      "각 자유 블록의 다음 링크를 따라간다.",
      "리스트에 있는 블록이 현재 할당 가능한 공간이다."
     ],
     "trap": [
      "자유 리스트는 사용 중인 블록이 아니라 비어 있는 블록만 연결합니다."
     ],
     "recap": "자유 공간 = 자유 블록의 리스트(연결 리스트), free space pointer가 시작을 가리킴.",
     "source": "PDF 71쪽"
    },
    "quizzes": [
     [
      "원문 71쪽에서 자유 공간을 관리하는 방법은?",
      [
       "자유 블록의 리스트(연결 리스트)",
       "스택",
       "해시 테이블"
      ],
      "원문 71쪽: a list of free blocks — Can be done via a linked list."
     ],
     [
      "Figure 10.18에서 free space pointer가 가리키는 것은?",
      [
       "자유 블록 리스트",
       "사용 중인 첫 블록",
       "스택의 맨 위"
      ],
      "원문 71쪽 그림."
     ]
    ],
    "image": "pages/pl11-71.jpg",
    "text": "Maintaining Free Space\n● The free space in a contiguous block of memory provided to an\nexecuting program is maintained by using a list of free blocks\n○ Can be done via a linked list\n71",
    "quiz": [
     "원문 71쪽에서 자유 공간을 관리하는 방법은?",
     [
      "자유 블록의 리스트(연결 리스트)",
      "스택",
      "해시 테이블"
     ],
     "원문 71쪽: a list of free blocks — Can be done via a linked list."
    ]
   },
   {
    "page": 72,
    "title": "자유 공간에서 할당하기",
    "explanation": "일정 크기의 블록을 할당해야 하면 메모리 관리자는 자유 리스트에서 충분히 큰 자유 블록을 찾고, 할당한 공간을 리스트에서 빼도록 리스트를 조정합니다.",
    "kind": "lesson",
    "lesson": {
     "core": [
      "할당 요청: 정해진 크기의 블록.",
      "메모리 관리자가 자유 리스트를 검색해 충분히 큰 자유 블록을 찾는다.",
      "찾은 블록에서 할당하고, 할당한 공간을 제거하도록 자유 리스트를 조정한다.",
      "Figure 10.19: 새로 할당된 블록(newly allocated block)이 자유 블록 하나에서 잘려 나가고, 남은 부분이 자유 리스트에 남는다."
     ],
     "analogy": "주차 요청이 오면 안내판에서 차 크기에 맞는 빈 칸을 찾아 배정하고, 그 칸을 빈 칸 목록에서 지웁니다(남은 공간이 있으면 그만큼만 목록에 남김).",
     "examples": [
      {
       "title": "할당 과정 예",
       "code": "자유 리스트: [8칸] → [3칸] → [20칸]\n요청: 10칸\n\n1) 8칸: 부족  2) 3칸: 부족  3) 20칸: 충분 → 앞 10칸 할당\n자유 리스트: [8칸] → [3칸] → [10칸(남은 부분)]",
       "lang": "",
       "out": "",
       "note": "처음 맞는 블록을 고르는 방식(first fit)으로 예를 들었습니다. 어떤 블록을 고를지는 구현마다 다릅니다(보충 설명).",
       "error": false
      }
     ],
     "steps": [
      "요청 크기를 확인한다.",
      "자유 리스트를 따라가며 충분히 큰 블록을 찾는다.",
      "그 블록에서 요청 크기만큼 떼어 준다.",
      "남은 부분만 자유 리스트에 남긴다."
     ],
     "trap": [
      "원문의 \"allocated pace\"는 \"allocated space\"의 오타입니다."
     ],
     "recap": "할당: 자유 리스트에서 충분히 큰 블록을 찾아 할당하고, 그만큼을 리스트에서 뺀다.",
     "source": "PDF 72쪽"
    },
    "quizzes": [
     [
      "메모리 관리자가 할당 요청을 처리할 때 먼저 하는 일은?",
      [
       "자유 리스트에서 충분히 큰 자유 블록을 찾는다",
       "가비지 컬렉션을 실행한다",
       "스택에 push한다"
      ],
      "원문 72쪽: searches the list for a free block with enough space."
     ],
     [
      "할당 후 자유 리스트는?",
      [
       "할당한 공간을 빼도록 조정된다",
       "그대로 둔다",
       "모두 비운다"
      ],
      "원문 72쪽: adjust the free list to remove the allocated space."
     ]
    ],
    "image": "pages/pl11-72.jpg",
    "text": "Maintaining Free Space\nWhen a block of a certain size needs to be allocated, the memory manager\nsearches the list for a free block with enough space, and then adjust the free list\nto remove the allocated pace\nnewly allocated block\n72",
    "quiz": [
     "메모리 관리자가 할당 요청을 처리할 때 먼저 하는 일은?",
     [
      "자유 리스트에서 충분히 큰 자유 블록을 찾는다",
      "가비지 컬렉션을 실행한다",
      "스택에 push한다"
     ],
     "원문 72쪽: searches the list for a free block with enough space."
    ]
   },
   {
    "page": 73,
    "title": "자유 리스트로 반환하기",
    "explanation": "회수된 블록은 자유 리스트로 돌아갑니다(Figure 10.20). 반환 후 자유 리스트에는 새로 돌아온 블록들이 연결됩니다(Figure 10.21).",
    "kind": "lesson",
    "lesson": {
     "core": [
      "회수된 블록(reclaimed blocks)은 자유 리스트로 돌아간다.",
      "Figure 10.20: 사용하던 블록 일부를 자유 리스트로 반환.",
      "Figure 10.21: 반환 후의 자유 리스트 — 자유 블록 수가 늘어났다.",
      "반환된 블록이 기존 자유 블록과 바로 붙어 있어도 그림 10.21처럼 따로 연결될 수 있다 → 병합이 필요(74쪽)."
     ],
     "analogy": "차가 빠진 칸을 빈 칸 목록에 다시 올립니다. 바로 옆 칸도 비어 있으면 두 칸을 합쳐 큰 칸으로 만들 수 있습니다(병합).",
     "examples": [
      {
       "title": "반환 예",
       "code": "반환 전: [사용A][자유][사용B][사용C][자유]\nB, C 반환\n반환 후: [사용A][자유][자유B][자유C][자유]\n\n자유 리스트: 자유 → 자유B → 자유C → 자유   (B, C, 마지막이 붙어 있어도 따로따로)",
       "lang": "",
       "out": "",
       "note": "붙어 있는 자유 블록을 합치지 않으면 작은 조각이 많아집니다. (보충 예제)",
       "error": false
      }
     ],
     "steps": [
      "더 이상 쓰지 않는 블록을 찾는다.",
      "그 블록을 자유 리스트에 연결한다.",
      "인접한 자유 블록이 있으면 합칠 수 있다(병합)."
     ],
     "trap": [
      "원문의 \"fee list\"는 \"free list\"의 오타입니다."
     ],
     "recap": "회수된 블록은 자유 리스트로 반환된다(Figure 10.20, 10.21).",
     "source": "PDF 73쪽"
    },
    "quizzes": [
     [
      "회수된 블록은 어디로 돌아가는가?",
      [
       "자유 리스트",
       "스택",
       "코드 영역"
      ],
      "원문 73쪽: reclaimed blocks: return to the free list."
     ],
     [
      "반환된 블록 바로 옆이 자유 블록일 때 할 수 있는 일은?",
      [
       "두 블록을 하나로 합친다(병합)",
       "두 블록을 모두 지운다",
       "스택으로 옮긴다"
      ],
      "다음 쪽(74쪽)의 병합(coalescing)입니다."
     ]
    ],
    "review": {
     "original": "원문 73쪽 주석: \"reclaimed blocks: return to the fee list\"",
     "checked": "\"fee list\"는 \"free list(자유 리스트)\"의 오타로 보입니다. 72쪽의 \"allocated pace\"도 \"allocated space\"의 오타입니다.",
     "label": "오타",
     "ask": "필요하면 강의에서 확인하세요."
    },
    "image": "pages/pl11-73.jpg",
    "text": "Maintaining Free Space\nreclaimed blocks: return to the fee list\n73",
    "quiz": [
     "회수된 블록은 어디로 돌아가는가?",
     [
      "자유 리스트",
      "스택",
      "코드 영역"
     ],
     "원문 73쪽: reclaimed blocks: return to the free list."
    ]
   },
   {
    "page": 74,
    "title": "병합(coalescing)과 압축(compaction)",
    "explanation": "바로 인접한 자유 블록들을 합쳐 가장 큰 연속 자유 블록을 만드는 것이 병합(집약)입니다. 그래도 자유 리스트가 조각나 큰 블록 할당이 실패할 수 있어, 가끔 모든 자유 블록을 한쪽으로 모아 하나로 만드는 압축이 필요합니다. 압축은 비용이 큽니다.",
    "kind": "lesson",
    "lesson": {
     "core": [
      "병합(Coalescing, 집약): 바로 인접한 자유 블록을 합쳐 가장 큰 연속 자유 블록을 만드는 과정.",
      "자유 리스트는 조각날(fragmented) 수 있다 → 큰 블록 할당이 실패할 수 있다.",
      "그래서 가끔 압축(Compaction)이 필요하다: 모든 자유 블록을 한쪽으로 옮겨 모으고 하나로 병합한다.",
      "저장 공간 압축은 상당한 오버헤드가 있다(사용 중인 블록을 옮기고 포인터를 고쳐야 하므로)."
     ],
     "analogy": "병합은 \"붙어 있는 빈 주차 칸 두 개를 합쳐 버스 칸으로 만들기\", 압축은 \"주차된 차들을 모두 한쪽으로 밀어 넣어 반대편에 큰 빈 공간을 만들기\"입니다. 압축은 차를 다 옮겨야 해서 오래 걸립니다.",
     "examples": [
      {
       "title": "조각화와 압축",
       "code": "메모리(10칸): [사용][자유][사용][자유][자유][사용][자유][사용][자유][자유]\n자유 칸 합계 6칸, 그러나 가장 큰 연속 자유 칸은 2칸\n→ 3칸 요청은 실패 (조각화)\n\n병합:  [자유][자유] → [자유 2칸]  (인접한 것만 합칠 수 있음)\n압축:  [사용][사용][사용][사용][자유 6칸]  → 3칸 요청 성공",
       "lang": "",
       "out": "",
       "note": "병합은 인접한 자유 블록만 합칠 수 있어 조각화를 다 해결하지 못합니다. 압축은 사용 중인 블록을 옮겨 해결하지만 비용이 큽니다. (보충 예제)",
       "error": false
      }
     ],
     "steps": [
      "인접한 자유 블록이 있으면 병합한다.",
      "자유 공간 총량은 충분한데 큰 할당이 실패하면 조각화다.",
      "압축: 사용 중인 블록을 한쪽으로 옮기고, 자유 공간을 한 덩어리로 모은다.",
      "옮긴 블록을 가리키던 포인터를 모두 고쳐야 하므로 비용이 크다."
     ],
     "trap": [
      "병합(coalescing)과 압축(compaction)을 헷갈리기 쉽습니다. 병합은 \"인접 자유 블록 합치기\", 압축은 \"사용 중 블록을 옮겨 자유 공간 모으기\"입니다."
     ],
     "recap": "병합(집약) = 인접 자유 블록 합치기. 조각화 → 큰 할당 실패 → 압축(자유 블록을 한데 모아 하나로) 필요, 오버헤드 큼.",
     "source": "PDF 74쪽"
    },
    "quizzes": [
     [
      "바로 인접한 자유 블록을 합쳐 큰 연속 블록을 만드는 과정은?",
      [
       "병합(coalescing, 집약)",
       "압축(compaction)",
       "참조 계수"
      ],
      "원문 74쪽.",
      [
       "원문 그대로입니다.",
       "압축은 자유 블록을 옮겨 모으는 것입니다.",
       "회수 방법입니다."
      ]
     ],
     [
      "자유 리스트가 조각나면 생길 수 있는 문제는?",
      [
       "큰 블록 할당이 실패할 수 있다",
       "스택이 넘친다",
       "컴파일 오류가 난다"
      ],
      "원문 74쪽: This may cause the allocation of a large block to fail."
     ],
     [
      "원문이 압축(compaction)에 대해 지적한 단점은?",
      [
       "상당한 오버헤드가 있다",
       "조각화를 늘린다",
       "자유 블록을 없앤다"
      ],
      "원문 74쪽: Storage compaction involves considerable overhead."
     ]
    ],
    "image": "pages/pl11-74.jpg",
    "text": "Maintaining Free Space\n● Coalescing (집약): process of joining immediately adjacent blocks of\nfree memory to form the largest contiguous block of free memory\n● A free list can become fragmented\n○ This may cause the allocation of a large block to fail\n● Memory must occasionally be compacted by moving all free blocks\ntogether and coalescing them into one block\n● Storage compaction (압축) involves considerable overhead\n74",
    "quiz": [
     "바로 인접한 자유 블록을 합쳐 큰 연속 블록을 만드는 과정은?",
     [
      "병합(coalescing, 집약)",
      "압축(compaction)",
      "참조 계수"
     ],
     "원문 74쪽."
    ],
    "quizReasons": [
     "원문 그대로입니다.",
     "압축은 자유 블록을 옮겨 모으는 것입니다.",
     "회수 방법입니다."
    ]
   },
   {
    "page": 75,
    "title": "저장 공간 회수(가비지 컬렉션)의 두 방법",
    "explanation": "저장 블록이 더 이상 참조되지 않는다는 것을 알아내는 주요 방법은 참조 계수(reference counting)와 표시-수거(mark and sweep) 두 가지입니다.",
    "kind": "lesson",
    "lesson": {
     "core": [
      "주요 방법 ① 참조 계수(Reference counting).",
      "주요 방법 ② 표시-수거(Mark and sweep).",
      "변형으로 stop and copy(79쪽), 세대별 GC(80쪽)가 있다."
     ],
     "analogy": "방치된 차를 찾는 두 방법: ① 차마다 \"주인 수\"를 세어 0이 되면 바로 견인(참조 계수) ② 주차장이 꽉 차면 주인 있는 차에 모두 스티커를 붙인 뒤 스티커 없는 차를 한꺼번에 견인(표시-수거).",
     "examples": [
      {
       "title": "두 방법 한눈에",
       "code": "참조 계수     : 블록마다 참조 수를 셈, 0이 되면 즉시 회수 (eager, 부지런함)\n표시-수거     : 공간이 부족할 때 도달 가능한 것을 표시, 나머지를 회수 (lazy, 게으름)",
       "lang": "",
       "out": "",
       "note": "(보충 정리, 76~78쪽에서 자세히)",
       "error": false
      }
     ],
     "steps": [
      "참조 수를 직접 세는지(참조 계수) 본다.",
      "가끔 전체를 훑어 도달 가능성을 보는지(표시-수거) 본다."
     ],
     "trap": [
      "두 방법은 \"언제\" 회수하는지가 다릅니다. 참조 계수는 즉시, 표시-수거는 공간이 바닥났을 때."
     ],
     "recap": "회수의 두 주요 방법: 참조 계수, 표시-수거.",
     "source": "PDF 75쪽"
    },
    "quizzes": [
     [
      "원문 75쪽이 든 저장 공간 회수의 두 주요 방법은?",
      [
       "참조 계수와 표시-수거",
       "병합과 압축",
       "값 전달과 참조 전달"
      ],
      "원문 75쪽."
     ],
     [
      "공간이 부족해질 때까지 회수를 미루는 방법은?",
      [
       "표시-수거(mark and sweep)",
       "참조 계수(reference counting)",
       "병합(coalescing)"
      ],
      "원문 78쪽: a lazy method."
     ]
    ],
    "image": "pages/pl11-75.jpg",
    "text": "Reclamation of Storage (Garbage Collection)\n●\nTwo main methods for recognizing when a block of storage is\nno longer referenced:\n○ Reference counting\n○ Mark and sweep\n75",
    "quiz": [
     "원문 75쪽이 든 저장 공간 회수의 두 주요 방법은?",
     [
      "참조 계수와 표시-수거",
      "병합과 압축",
      "값 전달과 참조 전달"
     ],
     "원문 75쪽."
    ]
   },
   {
    "page": 76,
    "title": "참조 계수(1/2)",
    "explanation": "참조 계수는 즉시(eager) 회수 방법입니다. 할당된 블록마다 다른 블록에서 그 블록을 가리키는 참조 수를 저장하는 필드가 있고, 그 수가 0이 되면 블록을 자유 리스트로 돌려보냅니다. Python, Swift, C++가 이 개념을 씁니다.",
    "kind": "lesson",
    "lesson": {
     "core": [
      "참조 계수: 즉시(eager) 회수 방법.",
      "할당된 각 블록에는 다른 블록에서의 참조 수를 저장하는 필드가 있다.",
      "참조 수가 0으로 떨어지면 블록을 자유 리스트로 반환할 수 있다.",
      "이 개념을 쓰는 언어: Python, Swift, C++(예: 스마트 포인터 shared_ptr)."
     ],
     "analogy": "도서관 책마다 \"빌려 간 사람 수\"를 적어 두고, 0명이 되는 순간 바로 서가에 돌려놓는 방식입니다.",
     "examples": [
      {
       "title": "Python에서 참조 수 보기",
       "code": "import sys\na = []\nb = a                      # 같은 리스트를 두 이름이 참조\nprint(sys.getrefcount(a))  # getrefcount 자신의 인자 참조 1개가 더해짐\ndel b\nprint(sys.getrefcount(a))",
       "lang": "Python",
       "out": "3\n2",
       "note": "a, b 두 참조 + getrefcount 호출 인자 1 = 3, b를 지우면 2. 마지막 참조까지 사라지면 즉시 회수됩니다. (보충 예제, Python 3.12로 실행 확인)",
       "error": false
      },
      {
       "title": "C++ shared_ptr",
       "code": "#include <memory>\n#include <cstdio>\nint main() {\n    auto p = std::make_shared<int>(5);\n    printf(\"%ld\\n\", p.use_count());\n    {\n        auto q = p;                       /* 참조 +1 */\n        printf(\"%ld\\n\", p.use_count());\n    }                                     /* q 소멸: 참조 -1 */\n    printf(\"%ld\\n\", p.use_count());\n}",
       "lang": "C++",
       "out": "1\n2\n1",
       "note": "p까지 사라져 계수가 0이 되면 int가 즉시 해제됩니다. (보충 예제, g++로 실행 확인)",
       "error": false
      }
     ],
     "steps": [
      "새 참조가 생기면 블록의 계수 +1.",
      "참조가 사라지면 계수 −1.",
      "계수가 0이 되면 즉시 자유 리스트로 반환한다."
     ],
     "trap": [
      "참조 계수는 \"즉시\" 회수하므로 쓰레기가 쌓이지 않는 장점이 있지만, 순환 참조는 회수하지 못합니다(77쪽)."
     ],
     "recap": "참조 계수: 즉시(eager) 방법. 블록마다 참조 수 필드, 0이 되면 자유 리스트로 반환. Python, Swift, C++.",
     "source": "PDF 76쪽"
    },
    "quizzes": [
     [
      "참조 계수에서 블록을 회수하는 조건은?",
      [
       "참조 수가 0이 될 때",
       "메모리가 부족할 때",
       "프로그램이 끝날 때"
      ],
      "원문 76쪽: When count drops to 0, the block can be returned to the free list.",
      [
       "원문 그대로입니다.",
       "표시-수거의 시점입니다.",
       "그보다 훨씬 일찍 회수합니다."
      ]
     ],
     [
      "원문이 참조 계수 개념을 쓴다고 든 언어가 아닌 것은?",
      [
       "Fortran",
       "Python",
       "Swift"
      ],
      "원문 76쪽: Python, Swift, C++."
     ],
     [
      "참조 계수는 eager와 lazy 중 어느 방법인가?",
      [
       "eager(즉시)",
       "lazy(지연)",
       "둘 다 아님"
      ],
      "원문 76쪽: an eager method of reclamation."
     ]
    ],
    "image": "pages/pl11-76.jpg",
    "text": "Reclamation of Storage: Reference counting (1/2)\n● Reference counting: an eager method of reclamation\n○\nEach block of allocated storage contains a field that stores the\ncount of references to that block from other blocks\n○\nWhen count drops to 0, the block can be returned to the free list\n● Python, Swift, C++ use this concept\n76",
    "quiz": [
     "참조 계수에서 블록을 회수하는 조건은?",
     [
      "참조 수가 0이 될 때",
      "메모리가 부족할 때",
      "프로그램이 끝날 때"
     ],
     "원문 76쪽: When count drops to 0, the block can be returned to the free list."
    ],
    "quizReasons": [
     "원문 그대로입니다.",
     "표시-수거의 시점입니다.",
     "그보다 훨씬 일찍 회수합니다."
    ]
   },
   {
    "page": 77,
    "title": "참조 계수(2/2): 단점과 순환 참조",
    "explanation": "참조 계수의 단점은 ① 계수를 저장할 추가 메모리 ② 계수를 재귀적으로 줄여야 해서 유지 비용이 큼 ③ 순환 참조가 있으면 참조되지 않는 메모리가 영원히 해제되지 않음입니다.",
    "kind": "lesson",
    "lesson": {
     "core": [
      "단점 ① 계수를 저장할 추가 메모리가 필요하다.",
      "단점 ② 계수 유지 노력이 크다 — 참조 계수를 재귀적으로 감소시켜야 하기 때문(블록 하나가 해제되면 그 블록이 가리키던 블록들의 계수도 줄여야 함).",
      "단점 ③ 순환 참조(circular references)는 참조되지 않는 메모리를 영원히 해제하지 못하게 할 수 있다.",
      "Figure 10.23 원형 연결 리스트: p가 머리 노드를 가리키고, 마지막 노드도 머리 노드를 가리킨다 → 머리 노드 계수 2.",
      "p = NULL로 바꾸면 머리 노드 계수 1 → 0이 되지 않아 해제되지 않음. 프로그램에서 이 세 노드에 접근할 방법이 없는데도!"
     ],
     "analogy": "세 친구가 서로의 연락처만 갖고 있고 바깥세상(p)과의 연락이 끊겼습니다. 서로 \"누군가 나를 안다\"(계수 ≥ 1)고 생각하니 아무도 정리되지 않습니다.",
     "examples": [
      {
       "title": "순환 참조 계수 추적",
       "code": "p → [A] → [B] → [C] → (다시 A)\n\n계수: A = 2 (p, C),  B = 1 (A),  C = 1 (B)\np = NULL\n계수: A = 1 (C),     B = 1,       C = 1\n→ 어느 계수도 0이 아님 → 셋 다 해제되지 않음, 하지만 프로그램은 접근 불가",
       "lang": "",
       "out": "",
       "note": "원문 77쪽 그림의 상황입니다. 표시-수거는 p에서 도달할 수 없는 A, B, C를 회수할 수 있습니다(78쪽).",
       "error": false
      }
     ],
     "steps": [
      "외부 참조(p)와 내부 참조(노드끼리)를 구분해 계수를 센다.",
      "외부 참조를 끊는다(p = NULL).",
      "내부 순환 때문에 계수가 0이 되지 않는지 확인한다.",
      "0이 안 되면 참조 계수만으로는 회수 불가."
     ],
     "trap": [
      "\"참조 계수가 0이 아니다 = 아직 쓰는 중\"이 항상 맞지는 않습니다. 순환 참조에서는 쓸 수 없는데도 0이 아닙니다."
     ],
     "recap": "참조 계수의 단점: 계수용 추가 메모리, 재귀적 감소로 유지 비용 큼, 순환 참조는 해제 불가(원형 리스트: p = NULL 후에도 머리 계수 1).",
     "source": "PDF 77쪽"
    },
    "quizzes": [
     [
      "원문 77쪽 원형 연결 리스트에서 p = NULL 후 머리 노드의 참조 계수는?",
      [
       "1",
       "0",
       "2"
      ],
      "원문 77쪽: reference counter: 2 => deallocation of p (p=NULL) => reference counter: 1.",
      [
       "원문 그대로입니다.",
       "마지막 노드가 아직 머리를 가리킵니다.",
       "p = NULL 전의 값입니다."
      ]
     ],
     [
      "참조 계수가 회수하지 못하는 경우는?",
      [
       "순환 참조",
       "참조가 하나뿐인 블록",
       "배열"
      ],
      "원문 77쪽: Circular references can cause unreferenced memory to never be deallocated."
     ],
     [
      "참조 계수 유지 비용이 큰 이유로 원문이 든 것은?",
      [
       "참조 계수를 재귀적으로 감소시켜야 하기 때문",
       "계수를 정렬해야 하기 때문",
       "스택을 복사해야 하기 때문"
      ],
      "원문 77쪽: reference counts must be decremented recursively."
     ]
    ],
    "image": "pages/pl11-77.jpg",
    "text": "Reclamation of Storage: Reference counting (2/2)\n● Drawbacks of reference counting:\n○\n○\n○\nExtra memory required to keep the counts\nEffort to maintain the counts is fairly large, because reference\ncounts must be decremented recursively\nCircular references can cause unreferenced memory to never be\ndeallocated\nHead Node\nreference counter: 2 => deallocation of p (p=NULL) => reference counter: 1\nNever be deallocated! No way to access this three nodes from program.\n77",
    "quiz": [
     "원문 77쪽 원형 연결 리스트에서 p = NULL 후 머리 노드의 참조 계수는?",
     [
      "1",
      "0",
      "2"
     ],
     "원문 77쪽: reference counter: 2 => deallocation of p (p=NULL) => reference counter: 1."
    ],
    "quizReasons": [
     "원문 그대로입니다.",
     "마지막 노드가 아직 머리를 가리킵니다.",
     "p = NULL 전의 값입니다."
    ]
   },
   {
    "page": 78,
    "title": "표시-수거(mark and sweep)",
    "explanation": "표시-수거는 할당할 공간이 바닥날 때까지 회수를 미루는 게으른(lazy) 방법입니다. 첫 번째 단계에서 모든 포인터를 재귀적으로 따라가 도달한 블록을 표시하고, 두 번째 단계에서 메모리를 선형으로 훑어 표시되지 않은 블록을 자유 리스트로 돌려보냅니다.",
    "kind": "lesson",
    "lesson": {
     "core": [
      "표시-수거: 할당기가 공간이 바닥날 때까지 회수를 미루는 lazy 방법.",
      "참조될 수 있는 모든 저장 공간을 찾고, 참조되지 않는 저장 공간을 모두 자유 리스트로 옮긴다.",
      "1단계(mark): 모든 포인터를 재귀적으로 따라가며 도달한 블록을 표시한다.",
      "2단계(sweep): 메모리를 선형으로 훑으며 표시되지 않은 블록을 자유 리스트로 반환한다.",
      "단점: 메모리를 두 번 훑어 처리에 상당한 지연이 생기며, 이것이 몇 분마다 일어날 수 있다."
     ],
     "analogy": "창고가 꽉 차면 한 번에 정리합니다. 1단계: 출입문(루트)에서 시작해 \"누군가 쓰는 물건\"에 스티커를 붙입니다. 2단계: 창고를 끝에서 끝까지 걸으며 스티커 없는 물건을 버립니다. 정리하는 동안 창고 업무가 멈춥니다.",
     "examples": [
      {
       "title": "77쪽 순환 리스트에 적용",
       "code": "루트(변수들) → … (p = NULL이라 A에 도달하는 경로 없음)\n\nmark:  루트에서 도달 가능한 블록만 표시 → A, B, C는 표시 안 됨\nsweep: 메모리를 훑으며 표시 없는 A, B, C를 자유 리스트로 반환",
       "lang": "",
       "out": "",
       "note": "참조 계수와 달리 \"도달할 수 있는가\"로 판단하므로 순환 참조도 회수합니다. (보충 예제)",
       "error": false
      }
     ],
     "steps": [
      "할당 요청이 실패할 만큼 공간이 부족해지면 시작한다.",
      "mark: 루트(변수 등)에서 포인터를 재귀적으로 따라가며 표시.",
      "sweep: 메모리 전체를 선형으로 훑어 표시 안 된 블록 회수.",
      "표시를 지우고 정상 실행으로 돌아간다."
     ],
     "trap": [
      "mark 단계는 \"포인터를 따라가는\" 것이고, sweep 단계는 \"메모리 처음부터 끝까지 순서대로\" 훑는 것입니다."
     ],
     "recap": "표시-수거: lazy(공간 부족 시). 1단계 포인터를 재귀적으로 따라가며 표시, 2단계 선형으로 훑어 미표시 블록 회수. 단점: 두 번 훑어 큰 지연.",
     "source": "PDF 78쪽"
    },
    "quizzes": [
     [
      "표시-수거의 두 번째 단계(sweep)가 하는 일은?",
      [
       "메모리를 선형으로 훑어 표시되지 않은 블록을 자유 리스트로 반환",
       "포인터를 재귀적으로 따라가며 표시",
       "참조 수를 센다"
      ],
      "원문 78쪽: Second pass sweeps linearly through memory, returning unmarked blocks to the free list.",
      [
       "원문 그대로입니다.",
       "첫 번째 단계(mark)입니다.",
       "참조 계수 방법입니다."
      ]
     ],
     [
      "원문이 든 표시-수거의 단점은?",
      [
       "메모리를 두 번 훑어 처리 지연이 크다",
       "순환 참조를 회수하지 못한다",
       "계수 필드가 필요하다"
      ],
      "원문 78쪽: Double pass through memory causes a significant delay."
     ],
     [
      "표시-수거가 회수를 시작하는 시점은?",
      [
       "할당기가 공간이 바닥났을 때",
       "참조 수가 0이 될 때마다",
       "함수가 반환될 때마다"
      ],
      "원문 78쪽: puts off reclaiming any storage until the allocator runs out of space."
     ]
    ],
    "image": "pages/pl11-78.jpg",
    "text": "Reclamation of Storage: Mark and Sweep\n● Mark and sweep: a lazy method that puts off reclaiming any storage until\nthe allocator runs out of space\n○ It looks for all storage that can be referenced\n○ Moves all unreferenced storage back to the free list\n● Mark and sweep occurs in two passes:\nFirst pass follows all pointers recursively and marks each block of\nstorage reached\n○ Second pass sweeps linearly through memory, returning unmarked\nblocks to the free list\n● Drawback:\n○ Double pass through memory causes a significant delay in\nprocessing, which can occur every few minutes\n○\n78",
    "quiz": [
     "표시-수거의 두 번째 단계(sweep)가 하는 일은?",
     [
      "메모리를 선형으로 훑어 표시되지 않은 블록을 자유 리스트로 반환",
      "포인터를 재귀적으로 따라가며 표시",
      "참조 수를 센다"
     ],
     "원문 78쪽: Second pass sweeps linearly through memory, returning unmarked blocks to the free list."
    ],
    "quizReasons": [
     "원문 그대로입니다.",
     "첫 번째 단계(mark)입니다.",
     "참조 계수 방법입니다."
    ]
   },
   {
    "page": 79,
    "title": "Stop and Copy",
    "explanation": "Stop and copy는 메모리를 두 반쪽으로 나눠 한 번에 한쪽에서만 할당하는 방법입니다. 표시 단계에서 도달한 블록을 다른 반쪽으로 복사합니다. 그래도 처리 지연은 크게 줄지 않습니다.",
    "kind": "lesson",
    "lesson": {
     "core": [
      "사용 가능한 메모리를 두 반쪽으로 나누고, 한 번에 한쪽에서만 할당한다.",
      "표시(marking) 단계에서 도달한 블록을 다른 반쪽으로 복사한다.",
      "이것을 stop and copy라고 부른다.",
      "처리 지연을 개선하는 데는 별 도움이 되지 않는다.",
      "(보충) 복사하면서 살아 있는 블록이 한쪽에 빈틈없이 모이므로 자동으로 압축되는 효과가 있다. 대신 메모리의 절반만 쓸 수 있다."
     ],
     "analogy": "방 두 개 중 하나만 쓰다가, 정리할 때가 되면 필요한 물건만 다른 방으로 옮기고 원래 방은 통째로 비웁니다. 옮긴 방은 물건이 빈틈없이 정리되어 있지만, 방 하나는 늘 비워 둬야 합니다.",
     "examples": [
      {
       "title": "두 반쪽의 역할 교대",
       "code": "[ 반쪽 A: 사용 중 (살아 있는 것 + 가비지) ] [ 반쪽 B: 비어 있음 ]\n         ↓ stop and copy: 살아 있는 블록만 B로 복사\n[ 반쪽 A: 통째로 비움 ]                      [ 반쪽 B: 살아 있는 것만, 빈틈없이 ]\n         ↓ 이제 B에서 할당, 다음엔 반대로",
       "lang": "",
       "out": "",
       "note": "(보충 예제)",
       "error": false
      }
     ],
     "steps": [
      "메모리를 두 반쪽으로 나눈다.",
      "한쪽에서만 할당한다.",
      "공간이 부족하면 프로그램을 멈추고(stop), 도달한 블록을 다른 반쪽으로 복사(copy)한다.",
      "역할을 바꿔 계속한다."
     ],
     "trap": [
      "원문은 stop and copy가 \"처리 지연 개선에는 별 도움이 안 된다\"고 말합니다. 지연 문제를 줄인 것은 세대별 GC입니다(80쪽)."
     ],
     "recap": "Stop and copy: 메모리를 반으로 나눠 한쪽에서만 할당, 표시 단계에서 도달한 블록을 다른 쪽으로 복사. 처리 지연 개선은 미미.",
     "source": "PDF 79쪽"
    },
    "quizzes": [
     [
      "Stop and copy에서 메모리를 나누는 방법은?",
      [
       "두 반쪽으로 나눠 한 번에 한쪽에서만 할당",
       "세 세대로 나눔",
       "스택과 힙으로 나눔"
      ],
      "원문 79쪽: split available memory into two halves and allocate storage only from one half at a time."
     ],
     [
      "원문이 stop and copy의 효과에 대해 한 말은?",
      [
       "처리 지연 개선에는 별 도움이 되지 않는다",
       "처리 지연을 완전히 없앤다",
       "순환 참조를 만든다"
      ],
      "원문 79쪽: Does little to improve processing delays."
     ]
    ],
    "image": "pages/pl11-79.jpg",
    "text": "Reclamation of Storage: Stop and Copy\n● Stop and Copy\n○\n○\n○\n○\nAn alternative is to split available memory into two halves and\nallocate storage only from one half at a time\nDuring marking pass, reached blocks are copied to the other half\nCalled stop and copy\nDoes little to improve processing delays\n79",
    "quiz": [
     "Stop and copy에서 메모리를 나누는 방법은?",
     [
      "두 반쪽으로 나눠 한 번에 한쪽에서만 할당",
      "세 세대로 나눔",
      "스택과 힙으로 나눔"
     ],
     "원문 79쪽: split available memory into two halves and allocate storage only from one half at a time."
    ]
   },
   {
    "page": 80,
    "title": "세대별 가비지 컬렉션",
    "explanation": "세대별 가비지 컬렉션(1980년대)은 이전 방식에 영구 저장 영역을 더합니다. 충분히 오래 살아남은 객체는 영구 공간(오래된 세대)으로 복사되어 이후 회수에서 다시 검사하지 않습니다. 검색할 메모리 양이 줄어들고, 가상 메모리 시스템에서 특히 잘 동작합니다.",
    "kind": "lesson",
    "lesson": {
     "core": [
      "1980년대에 발명되었다.",
      "이전 방식(stop and copy 등)에 영구 저장 영역(permanent storage area)을 추가한다.",
      "충분히 오래 살아남은 객체는 영구 공간(old generation)으로 복사되고, 이후 회수 때 해제되지 않는다(검사 대상에서 빠짐).",
      "효과: 검색해야 할 메모리 양이 줄어든다.",
      "가상 메모리 시스템에서 특히 잘 동작한다."
     ],
     "analogy": "오래 쓰고 있는 가구(오래 살아남은 객체)는 \"고정 가구\" 방으로 옮겨 두고, 대청소 때는 새로 들어온 물건이 있는 방만 정리합니다. 청소할 곳이 줄어 빨라집니다.",
     "examples": [
      {
       "title": "세대 구분",
       "code": "새 객체 → [젊은 세대]  ← 자주 회수 (대부분의 객체는 금방 죽음)\n           ↓ 여러 번 살아남으면 복사\n          [오래된 세대(영구 공간)] ← 이후 회수에서 검사하지 않음\n\n→ 매번 훑는 메모리가 젊은 세대뿐이라 작아진다",
       "lang": "",
       "out": "",
       "note": "\"대부분의 객체는 금방 죽는다\"는 관찰이 세대별 GC의 바탕입니다(보충 설명). Java·.NET 등의 GC가 이 방식을 씁니다.",
       "error": false
      }
     ],
     "steps": [
      "새 객체는 일반 영역에 할당한다.",
      "회수할 때 살아남은 횟수를 센다.",
      "충분히 오래 살아남은 객체는 영구 공간으로 복사한다.",
      "이후 회수는 영구 공간을 제외하고 진행한다."
     ],
     "trap": [
      "원문 표현상 영구 공간의 객체는 \"이후 회수에서 해제되지 않는다\"입니다. 그래서 검색 범위가 줄어드는 것입니다."
     ],
     "recap": "세대별 GC(1980년대): 영구 저장 영역 추가, 오래 살아남은 객체는 영구 공간으로 복사되어 이후 회수 대상에서 제외 → 검색 메모리 감소, 가상 메모리에서 특히 효과적.",
     "source": "PDF 80쪽"
    },
    "quizzes": [
     [
      "세대별 GC에서 충분히 오래 살아남은 객체는?",
      [
       "영구 공간(오래된 세대)으로 복사되어 이후 회수에서 해제되지 않는다",
       "즉시 해제된다",
       "스택으로 옮겨진다"
      ],
      "원문 80쪽.",
      [
       "원문 그대로입니다.",
       "오래 산 객체는 계속 쓰일 가능성이 큽니다.",
       "스택과 무관합니다."
      ]
     ],
     [
      "세대별 GC의 효과로 원문이 든 것은?",
      [
       "검색해야 할 메모리 양이 줄어든다",
       "순환 참조를 만든다",
       "메모리를 반으로 나눠 낭비한다"
      ],
      "원문 80쪽: Reduces the amount of memory to be searched."
     ],
     [
      "세대별 GC가 특히 잘 동작하는 환경은?",
      [
       "가상 메모리 시스템",
       "재귀가 없는 시스템",
       "스택만 있는 시스템"
      ],
      "원문 80쪽: works very well, especially with a virtual memory system."
     ]
    ],
    "image": "pages/pl11-80.jpg",
    "text": "Reclamation of Storage: Generational Garbage Collection\n● Generational garbage collection: invented in 1980s\n○\nAdds a permanent storage area to the prior scheme\n○\nAllocated objects that survive long enough are copied into\npermanent space (for old generation) and never deallocated\nduring subsequent reclamations\n○\nReduces the amount of memory to be searched\n● This method works very well, especially with a virtual memory system\n80",
    "quiz": [
     "세대별 GC에서 충분히 오래 살아남은 객체는?",
     [
      "영구 공간(오래된 세대)으로 복사되어 이후 회수에서 해제되지 않는다",
      "즉시 해제된다",
      "스택으로 옮겨진다"
     ],
     "원문 80쪽."
    ],
    "quizReasons": [
     "원문 그대로입니다.",
     "오래 산 객체는 계속 쓰일 가능성이 큽니다.",
     "스택과 무관합니다."
    ]
   },
   {
    "page": 81,
    "title": "참고 문헌",
    "explanation": "[1] Louden & Lambert, Programming Languages: Principles and Practice, 3rd edition, Course Technology. 이 장은 교재 10장(Control II: Procedures and Environments)에 해당합니다.",
    "kind": "structure",
    "role": "참고 문헌",
    "image": "pages/pl11-81.jpg",
    "text": "References\n[1] Programming languages principles and practice, Louden & Lambert, 3rd\nedition, Course Technology\n81",
    "quiz": null
   }
  ]
 }
]);
