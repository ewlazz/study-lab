/* 데이터통신 기말 추가 장(10주차-2·11주차·12주차) · 생성 파일: authoring/data-communication/build_dcx.py
 * 쪽 번호와 순서는 원문 강의자료(PPT/PDF의 PDF 변환본)를 따른다. 해설·예제·풀이·퀴즈는 원문 개념을 풀어 쓴 보충 설명이다. */
window.COURSE_CHAPTERS=(window.COURSE_CHAPTERS||[]).concat([
 {
  "id": "dc10b",
  "course": "data-communication",
  "title": "10주차(2) · 4장 네트워크 계층: 데이터 평면",
  "url": "original/DC-10b-network-layer.pdf",
  "startPage": 4,
  "finalRange": "전체",
  "quizVersion": "v2",
  "imageRatio": "4/3",
  "pages": [
   {
    "page": 1,
    "title": "4장 · 표지",
    "explanation": "4장 네트워크 계층(데이터 평면) 표지입니다. Kurose·Ross 「Computer Networking: A Top-Down Approach」 7판 슬라이드를 한국어로 옮긴 자료이며, 슬라이드 사용 안내 문구가 함께 있습니다. 퀴즈는 없습니다.",
    "kind": "structure",
    "role": "표지",
    "image": "pages/dc10b-01.jpg",
    "text": "Chapter 4\n네트워크 계층\nA note on the use of these Powerpoint slides:\nWe’re making these slides freely available to all (faculty, students, readers).\nThey’re in PowerPoint form so you see the animations; and can add, modify,\nand delete slides (including this one) and slide content to suit your needs.\nThey obviously represent a lot of work on our part. In return for use, we only\nask the following:\nComputer\n If you use these slides (e.g., in a class) that you mention their source\nNetworking: A Top\n(after all, we’d like people to use our book!)\n If you post any slides on a www site, that you note that they are adapted\nDown Approach\nfrom (or perhaps identical to) our slides, and note our copyright of this\nmaterial.\nThanks and enjoy! JFK/KWR\nAll material copyright 1996-2016\nJ.F Kurose and K.W. Ross, All Rights Reserved\n7th Edition, Global Edition\nJim Kurose, Keith Ross\nPearson\nApril 2016",
    "quiz": null
   },
   {
    "page": 2,
    "title": "4장 개요",
    "explanation": "4장의 차례입니다. 4.1 네트워크 계층 개요(데이터 평면·제어 평면), 4.2 라우터의 내부, 4.3 IP(datagram 형식, 단편화, IPv4 주소 체계, NAT, IPv6), 4.4 일반화된 포워딩과 SDN(match, action, OpenFlow 예)을 순서대로 다룹니다.",
    "kind": "structure",
    "role": "목차",
    "image": "pages/dc10b-02.jpg",
    "text": "Chapter 4: 개요\n4.1 네트워크 계층 개요\n4.4 Generalized Forward\nand SDN\n• 데이터 평면\n• match\n• 제어 평면\n• action\n4.2 What’s inside a router\n• OpenFlow\n4.3 IP: Internet Protocol\nexamples of match• datagram format\nplus-action in action\n• fragmentation\n• IPv4 addressing\n• network address\ntranslation\n• IPv6",
    "quiz": null
   },
   {
    "page": 3,
    "title": "4장의 목표",
    "explanation": "이 장의 목표는 네트워크 계층 서비스의 원리를 \"데이터 평면\" 중심으로 이해하는 것입니다. 서비스 모델, forwarding과 routing의 차이, 라우터의 동작 원리, 일반화된 포워딩을 배우고, 이것이 인터넷에서 어떻게 구현되는지 봅니다. 라우팅 알고리즘(제어 평면)은 다음 장 내용입니다.",
    "kind": "structure",
    "role": "학습 목표",
    "image": "pages/dc10b-03.jpg",
    "text": "Chapter 4: 네트워크 계층\nchapter goals:\n 네트워크 계층 서비스의 원리를 데이터 평면에\n초점을 맞추어 이해한다 :\n• 네트워크 계층 서비스 모델\n• forwarding 과 routing\n• 라우터의 동작 원리\n• 일반적인 포워딩 (generalized forwarding)\n 인터넷에서의 구현",
    "quiz": null
   },
   {
    "page": 4,
    "title": "네트워크 계층이 하는 일",
    "explanation": "네트워크 계층은 송신 호스트의 트랜스포트 계층 segment를 수신 호스트까지 옮깁니다. 송신측은 segment를 datagram으로 캡슐화하고, 수신측은 datagram에서 segment를 꺼내 트랜스포트 계층에 넘깁니다. 그 사이의 라우터들도 네트워크 계층을 갖고 있어서 지나가는 모든 IP datagram의 헤더를 검사합니다.",
    "kind": "lesson",
    "lesson": {
     "core": [
      "역할: 송신 호스트 → 수신 호스트로 segment 전달.",
      "송신측: segment를 datagram으로 캡슐화. 수신측: segment를 트랜스포트 계층에 전달.",
      "네트워크 계층 프로토콜은 모든 호스트와 라우터에 있다.",
      "라우터는 지나가는 모든 IP datagram의 헤더를 검사한다.",
      "그림: 호스트는 5계층(application~physical), 중간 라우터는 network·data link·physical 3계층만 가진다."
     ],
     "analogy": "택배를 상자(datagram)에 넣어 보내면 중간 물류센터(라우터)는 상자를 열지 않고 송장(헤더)만 보고 다음 센터로 보냅니다. 상자를 열어 내용물(segment)을 꺼내는 것은 받는 사람(수신 호스트)입니다.",
     "examples": [
      {
       "title": "계층별로 붙는 이름",
       "code": "응용 메시지 M\n→ 트랜스포트:  [Ht | M]            = segment\n→ 네트워크:    [Hn | Ht | M]       = datagram\n→ 링크:        [Hl | Hn | Ht | M]  = frame\n\n중간 라우터: frame을 풀어 datagram 헤더(Hn)를 보고 다시 frame으로 싸서 보냄",
       "lang": "",
       "codeLabel": "풀이",
       "out": "라우터는 트랜스포트 헤더(Ht)까지 올라가지 않는다",
       "note": "",
       "error": false,
       "outLabel": "답"
      }
     ],
     "steps": [
      "송신 호스트의 트랜스포트 계층이 segment를 내려보냅니다.",
      "네트워크 계층이 IP 헤더를 붙여 datagram을 만듭니다.",
      "경로상의 각 라우터가 datagram 헤더를 검사해 다음 링크로 보냅니다.",
      "수신 호스트의 네트워크 계층이 헤더를 떼고 segment를 트랜스포트 계층에 넘깁니다."
     ],
     "trap": [
      "라우터에는 application·transport 계층이 없습니다(그림 기준). 그래서 라우터는 TCP/UDP 내용을 처리하지 않습니다.",
      "네트워크 계층은 호스트에만 있는 것이 아니라 모든 라우터에도 있습니다."
     ],
     "recap": "네트워크 계층 = 호스트에서 호스트까지 datagram 운반. 라우터는 모든 datagram의 헤더를 본다.",
     "source": "PDF 4쪽"
    },
    "quizzes": [
     [
      "송신측 네트워크 계층이 트랜스포트 계층의 segment를 담아 만드는 단위는?",
      [
       "datagram",
       "frame",
       "message"
      ],
      "네트워크 계층의 데이터 단위는 datagram입니다.",
      [
       "맞습니다.",
       "frame은 링크 계층 단위입니다.",
       "message는 응용 계층 단위입니다."
      ]
     ],
     [
      "그림에서 중간 라우터가 갖고 있지 않은 계층은?",
      [
       "트랜스포트 계층",
       "네트워크 계층",
       "물리 계층"
      ],
      "라우터는 network, data link, physical 계층만 가집니다.",
      [
       "맞습니다.",
       "라우터는 네트워크 계층을 갖고 헤더를 검사합니다.",
       "물리 계층은 있습니다."
      ]
     ]
    ],
    "image": "pages/dc10b-04.jpg",
    "text": "네트워크 계층\n 송신 호스트에서 수신\n호스트로 segment 전달\n 송신측에서는 segment\n를 datagram 으로\n캡슐화함\n 수신측은 트랜스포트\n계층에 segment 전달\n 네트워크 계층 프로토콜은\n모든 호스트 , 라우터에\n존재\n 라우터는 지나가는 모든 IP\ndatagram 의 헤더를\n검사한다\napplication\ntransport\nnetwork\ndata link\nphysical\nnetwork\ndata link\nphysical\nnetwork\ndata link\nphysical\nnetwork\ndata link\nphysical\nnetwork\ndata link\nphysical\nnetwork\ndata link\nphysical\nnetwork\nnetwork\ndata link\ndata link\nphysical\nphysical\nnetwork\ndata link\nphysical\nnetwork\ndata link\nphysical\nnetwork\ndata link\nphysical\nnetwork\ndata link\nphysical\napplication\ntransport\nnetwork\ndata link\nphysical",
    "quiz": [
     "송신측 네트워크 계층이 트랜스포트 계층의 segment를 담아 만드는 단위는?",
     [
      "datagram",
      "frame",
      "message"
     ],
     "네트워크 계층의 데이터 단위는 datagram입니다."
    ],
    "quizReasons": [
     "맞습니다.",
     "frame은 링크 계층 단위입니다.",
     "message는 응용 계층 단위입니다."
    ]
   },
   {
    "page": 5,
    "title": "두 가지 핵심 기능: 포워딩과 라우팅",
    "explanation": "네트워크 계층의 두 기능은 포워딩(forwarding)과 라우팅(routing)입니다. 포워딩은 라우터 입력으로 들어온 패킷을 알맞은 출력으로 내보내는 것이고, 라우팅은 출발지부터 목적지까지 패킷이 거칠 경로를 정하는 것입니다. 원문은 여행에 비유해 포워딩을 \"교차로 하나를 지나는 과정\", 라우팅을 \"여행 전체를 계획하는 과정\"이라 설명합니다.",
    "kind": "lesson",
    "lesson": {
     "core": [
      "포워딩: 라우터의 입력 → 적절한 출력으로 패킷을 옮김 (라우터 하나 안의 일).",
      "라우팅: 출발지 → 목적지 경로 결정 (여러 라우터에 걸친 일), routing algorithms 사용.",
      "비유: 포워딩 = 교차로 하나를 지나기, 라우팅 = 출발부터 도착까지 여행 계획."
     ],
     "analogy": "내비게이션이 서울→부산 전체 경로를 짜는 것이 라우팅, 각 교차로에서 실제로 좌회전·직진을 하는 것이 포워딩입니다.",
     "examples": [
      {
       "title": "같은 패킷, 두 기능",
       "code": "라우팅(미리 계산): \"목적지 B로 가는 패킷은 R1 → R3 → R4 경로\"\n   → 각 라우터의 forwarding table에 반영\n포워딩(패킷마다): R3에 패킷 도착 → 헤더의 목적지 B 확인 → 테이블 조회 → 출력 링크 2로 내보냄",
       "lang": "",
       "codeLabel": "풀이",
       "out": "라우팅은 표를 만들고, 포워딩은 표를 쓴다",
       "note": "",
       "error": false,
       "outLabel": "답"
      }
     ],
     "steps": [
      "라우팅 알고리즘이 출발지–목적지 경로를 계산합니다.",
      "그 결과가 각 라우터의 forwarding table이 됩니다.",
      "패킷이 도착할 때마다 라우터는 테이블을 보고 출력 링크를 고릅니다(포워딩)."
     ],
     "trap": [
      "포워딩은 라우터 한 대 안에서 일어나는 지역적 동작이고, 라우팅은 네트워크 전체 경로에 대한 결정입니다.",
      "두 용어를 바꿔 쓰지 않도록 주의하세요. \"입력 → 출력\"이면 포워딩입니다."
     ],
     "recap": "포워딩 = 라우터 하나에서 입력→출력, 라우팅 = 출발지→목적지 경로 계획.",
     "source": "PDF 5쪽"
    },
    "quizzes": [
     [
      "라우터 입력으로 들어온 패킷을 적절한 출력으로 보내는 기능은?",
      [
       "포워딩",
       "라우팅",
       "단편화"
      ],
      "원문: 포워딩은 라우터의 입력으로 들어오는 패킷을 적절한 출력으로 보냄."
     ],
     [
      "원문의 여행 비유에서 \"출발지에서 목적지까지 여행을 계획하는 과정\"에 해당하는 것은?",
      [
       "라우팅",
       "포워딩",
       "캡슐화"
      ],
      "라우팅은 경로 전체를 정하는 일입니다."
     ]
    ],
    "image": "pages/dc10b-05.jpg",
    "text": "네트워크 계층의 두 가지 주요기능\n네트워크 계층 기능 :\n포워딩 (forwarding):\n비유 : 여행\n forwarding: 한\n교차로를 지나는 과정\n라우터의 입력으로 들어오는\n패킷을 적절한 출력으로\n보냄\n라우팅 (routing): 패킷이  routing: 출발지에서\n출발지에서 목적지까지 거칠 목적지까지의 여행을\n경로를 결정\n계획하는 과정\n• routing algorithms",
    "quiz": [
     "라우터 입력으로 들어온 패킷을 적절한 출력으로 보내는 기능은?",
     [
      "포워딩",
      "라우팅",
      "단편화"
     ],
     "원문: 포워딩은 라우터의 입력으로 들어오는 패킷을 적절한 출력으로 보냄."
    ]
   },
   {
    "page": 6,
    "title": "데이터 평면과 제어 평면",
    "explanation": "네트워크 계층은 데이터 평면(데이터 영역)과 제어 평면(제어 영역)으로 나눠 볼 수 있습니다. 데이터 평면은 라우터마다의 지역적 기능으로, 입력 포트에 도착한 datagram을 어느 출력 포트로 보낼지 결정하는 포워딩입니다. 제어 평면은 네트워크 전체에 걸친 논리로, 종단간 경로를 결정합니다. 제어 평면의 구현에는 전통적 라우팅 알고리즘(라우터 내부)과 SDN((원격) 서버) 두 방식이 있습니다.",
    "kind": "lesson",
    "lesson": {
     "core": [
      "데이터 평면: 개별 라우터의 지역적 기능, forwarding — 도착 패킷 헤더 값(예: 0111)으로 출력 포트(1, 2, 3)를 정함.",
      "제어 평면: network-wide logic — 출발 호스트에서 목적 호스트까지 라우터들이 어떤 경로를 거칠지 결정.",
      "제어 평면 접근법 ① 전통적 라우팅 알고리즘: 라우터 내부에 구현.",
      "제어 평면 접근법 ② SDN(software-defined networking): (원격) 서버에 구현."
     ],
     "analogy": "데이터 평면은 매장 계산대 직원(손님마다 빠르게 처리), 제어 평면은 본사 기획팀(전체 운영 규칙을 정함)입니다. 기획팀이 각 매장 안에 있으면 전통 방식, 본사 한곳에 모여 있으면 SDN입니다.",
     "examples": [
      {
       "title": "그림 읽기",
       "code": "도착 패킷 헤더 값: 0111\n데이터 평면: 테이블에서 0111 → 출력 포트 2 (예)\n제어 평면: 그 테이블 내용을 누가 어떻게 정했는가?\n  전통: 각 라우터의 라우팅 알고리즘들이 서로 정보 교환\n  SDN: 원격 제어기가 계산해서 내려 줌",
       "lang": "",
       "codeLabel": "풀이",
       "out": "평면은 \"무엇을 결정하는가\"로 나눈다",
       "note": "",
       "error": false,
       "outLabel": "답"
      }
     ],
     "steps": [
      "패킷 하나를 출력 포트로 보내는 결정 → 데이터 평면.",
      "어떤 경로를 쓸지, 테이블을 어떻게 채울지 결정 → 제어 평면.",
      "제어 평면이 라우터 안에 있으면 전통적 방식, 원격 서버에 있으면 SDN."
     ],
     "trap": [
      "SDN도 제어 평면의 한 구현 방식입니다. 데이터 평면이 없어지는 것이 아닙니다.",
      "데이터 평면 = forwarding, 제어 평면 = routing으로 짝지으면 기억하기 쉽습니다."
     ],
     "recap": "데이터 평면 = 라우터별 포워딩, 제어 평면 = 네트워크 전체 경로 결정(전통 또는 SDN).",
     "source": "PDF 6쪽"
    },
    "quizzes": [
     [
      "입력 포트에 도착한 datagram을 어떤 출력 포트로 보낼지 결정하는 라우터별 지역 기능은?",
      [
       "데이터 평면",
       "제어 평면",
       "응용 계층"
      ],
      "원문: 데이터 영역 = 개개의 라우터마다의 지역적 기능, forwarding 기능."
     ],
     [
      "제어 평면을 (원격) 서버에 구현하는 접근법은?",
      [
       "SDN",
       "전통적 라우팅 알고리즘",
       "NAT"
      ],
      "SDN(software-defined networking)은 제어 기능을 원격 서버에 둡니다."
     ]
    ],
    "image": "pages/dc10b-06.jpg",
    "text": "네트워크 계층 : 데이터 영역 , 제어 영역\n데이터 영역\n개개의 라우터마다의\n지역적 기능\n라우터의 입력 포트에\n도착한 datagram 이 출력\n포트에 전달될 방법을 결정\nforwarding 기능\n도착하는 packet\n헤더의 값\n1\n0111\n3\n2\n제어 영역\nnetwork-wide logic\n출발 호스트에서 목적\n호스트까지 종단간 경로상의\n라우터들에서 datagram 이 어떤\n경로를 거칠지 결정\n두 접근법 :\n• 전통적 라우팅 알고리즘 :\n라우터 내부에 구현\n• 소프트웨어 정의 네트워크\n(software-defined\nnetworking, SDN): ( 원\n격 ) 서버에 구현",
    "quiz": [
     "입력 포트에 도착한 datagram을 어떤 출력 포트로 보낼지 결정하는 라우터별 지역 기능은?",
     [
      "데이터 평면",
      "제어 평면",
      "응용 계층"
     ],
     "원문: 데이터 영역 = 개개의 라우터마다의 지역적 기능, forwarding 기능."
    ]
   },
   {
    "page": 7,
    "title": "라우터마다 있는 제어 평면",
    "explanation": "전통적 방식에서는 모든 라우터 안에 라우팅 알고리즘 요소가 있고, 이 요소들이 제어 평면에서 서로 상호작용합니다. 각 라우터는 계산한 결과로 자기 데이터 평면의 포워딩 테이블을 채웁니다.",
    "kind": "lesson",
    "lesson": {
     "core": [
      "각 라우터마다 Routing Algorithm 요소가 있다.",
      "라우터들의 라우팅 알고리즘 요소가 제어 평면에서 서로 메시지를 주고받는다.",
      "결과: 각 라우터의 데이터 평면(포워딩 테이블)이 채워진다 → 도착 패킷 헤더 값으로 출력 포트 결정."
     ],
     "analogy": "마을마다 이장이 있어서 이웃 마을 이장들과 길 정보를 주고받으며 각자 자기 마을 안내판을 고치는 방식입니다.",
     "examples": [
      {
       "title": "분산 방식의 흐름",
       "code": "R1의 라우팅 알고리즘 ⇄ R2의 라우팅 알고리즘 ⇄ R3 ...\n각자 계산 → 각자 포워딩 테이블 갱신\n패킷 도착(헤더 0111) → 테이블 조회 → 출력 포트",
       "lang": "",
       "codeLabel": "풀이",
       "out": "중앙 제어기 없음",
       "note": "",
       "error": false,
       "outLabel": "답"
      }
     ],
     "steps": [
      "각 라우터가 라우팅 알고리즘을 실행합니다.",
      "이웃 라우터와 라우팅 정보를 교환합니다.",
      "계산 결과로 자기 포워딩 테이블을 채웁니다."
     ],
     "trap": [
      "이 방식에는 별도의 원격 제어기가 없습니다. 다음 쪽(논리적 중앙집중형)과 구분하세요."
     ],
     "recap": "전통 방식: 모든 라우터의 라우팅 알고리즘 요소가 서로 상호작용해 각자 테이블을 만든다.",
     "source": "PDF 7쪽"
    },
    "quizzes": [
     [
      "개별 라우터 제어 평면 방식에서 라우팅 알고리즘이 있는 곳은?",
      [
       "각각의 모든 라우터",
       "원격 제어기 한 대",
       "수신 호스트"
      ],
      "원문: 각각의 모든 라우터들에 위치한 라우팅 알고리즘 요소들이 제어 영역에서 상호작용."
     ],
     [
      "이 방식의 결과로 각 라우터에 채워지는 것은?",
      [
       "포워딩 테이블",
       "DNS 레코드",
       "ARP 캐시"
      ],
      "라우팅 결과가 데이터 평면의 포워딩 테이블이 됩니다."
     ]
    ],
    "image": "pages/dc10b-07.jpg",
    "text": "개별 라우터의 제어 영역\n각각의 모든 라우터들에 위치한 라우팅 알고리즘 요소들이 제어\n영역에서 상호작용함\nRouting\nAlgorithm\n제어\n영역\n데이터\n영역\n도착하는 패킷\n헤더의 값\n1\n0111\n3\n2",
    "quiz": [
     "개별 라우터 제어 평면 방식에서 라우팅 알고리즘이 있는 곳은?",
     [
      "각각의 모든 라우터",
      "원격 제어기 한 대",
      "수신 호스트"
     ],
     "원문: 각각의 모든 라우터들에 위치한 라우팅 알고리즘 요소들이 제어 영역에서 상호작용."
    ]
   },
   {
    "page": 8,
    "title": "논리적으로 중앙집중형인 제어 평면(SDN)",
    "explanation": "이 방식에서는 별개의(주로 원격인) 제어기가 각 라우터의 지역 제어 에이전트(CA, control agent)와 상호작용합니다. 제어기가 경로를 계산해 각 라우터의 포워딩 테이블을 내려 주고, 라우터의 데이터 평면은 그 테이블로 패킷을 처리합니다.",
    "kind": "lesson",
    "lesson": {
     "core": [
      "원격 제어기(remote controller)가 제어 평면 역할을 한다.",
      "각 라우터에는 지역 제어 에이전트(CA)가 있어 제어기와 통신한다.",
      "라우터의 데이터 평면은 받은 테이블로 도착 패킷의 출력 포트를 결정한다.",
      "4.4절의 일반화된 포워딩·OpenFlow와 이어지는 구조."
     ],
     "analogy": "각 지점(라우터)에 본사 연락 담당자(CA)만 두고, 운영 규칙은 본사(원격 제어기)가 정해서 내려보내는 방식입니다.",
     "examples": [
      {
       "title": "두 방식 비교",
       "code": "            경로 계산 위치        라우터 안에 있는 것\n전통 방식   각 라우터             라우팅 알고리즘 + 데이터 평면\nSDN 방식    원격 제어기           CA(제어 에이전트) + 데이터 평면",
       "lang": "",
       "codeLabel": "풀이",
       "out": "\"논리적으로\" 중앙집중: 실제 제어기는 여러 대일 수 있다(교재 보충)",
       "note": "",
       "error": false,
       "outLabel": "답"
      }
     ],
     "steps": [
      "원격 제어기가 네트워크 전체 정보를 모읍니다.",
      "경로를 계산해 각 라우터의 CA에게 테이블을 보냅니다.",
      "CA가 라우터의 포워딩 테이블을 설정합니다.",
      "데이터 평면이 그 테이블로 패킷을 포워딩합니다."
     ],
     "trap": [
      "CA는 라우팅 알고리즘을 직접 계산하는 요소가 아니라 제어기와 상호작용하는 지역 에이전트입니다."
     ],
     "recap": "SDN: 원격 제어기 ↔ 라우터마다의 CA. 제어기가 계산, 라우터는 포워딩.",
     "source": "PDF 8쪽"
    },
    "quizzes": [
     [
      "논리적 중앙집중형 제어 평면에서 원격 제어기와 상호작용하는 라우터 쪽 요소는?",
      [
       "지역 제어 에이전트(CA)",
       "라우팅 알고리즘",
       "DHCP 서버"
      ],
      "원문: 별개의 (주로 원격인) 제어기가 지역 제어 에이전트(CA)와 상호작용."
     ],
     [
      "SDN 방식에서 경로 계산을 주로 맡는 곳은?",
      [
       "원격 제어기",
       "각 호스트",
       "스위치 구조"
      ],
      "제어 평면 기능이 원격 제어기에 모여 있습니다."
     ]
    ],
    "image": "pages/dc10b-08.jpg",
    "text": "논리적으로 중앙집중형인 제어 영역\n별개의 ( 주로 원격인 ) 제어기가 지역 제어 에이전트 (CA) 와\n상호작용함\n원격 제어기\n제어\n영역\n데이터\n영역\nCA\nCA\n도착하는 패킷\n헤더의 값\nCA\nCA\nCA\n1\n0111\n3\n2",
    "quiz": [
     "논리적 중앙집중형 제어 평면에서 원격 제어기와 상호작용하는 라우터 쪽 요소는?",
     [
      "지역 제어 에이전트(CA)",
      "라우팅 알고리즘",
      "DHCP 서버"
     ],
     "원문: 별개의 (주로 원격인) 제어기가 지역 제어 에이전트(CA)와 상호작용."
    ]
   },
   {
    "page": 9,
    "title": "네트워크 서비스 모델",
    "explanation": "송신측에서 수신측으로 datagram을 전송하는 \"채널\"이 어떤 서비스를 보장해야 할지가 서비스 모델의 질문입니다. 원문은 개별 datagram에 대한 서비스(전달 보장, 40msec 이하 지연 보장)와 datagram 흐름에 대한 서비스(순서 보장, 최소 대역폭 보장, 패킷 간 간격 변화 제한)의 예를 듭니다.",
    "kind": "lesson",
    "lesson": {
     "core": [
      "질문: datagram을 운반하는 \"채널\"에 어떤 서비스 모델을 적용할까?",
      "개별 datagram 서비스 예: 전달 보장, 40msec 이하 지연시간 보장.",
      "datagram 흐름(flow) 서비스 예: 순서 보장, 최소 대역폭 보장, 패킷 간 간격 변화(jitter)의 제한."
     ],
     "analogy": "택배 회사의 상품 등급과 같습니다. 건별 서비스는 \"이 상자는 반드시 도착/하루 안에 도착\", 흐름 서비스는 \"정기 배송 상자들은 순서대로, 일정 간격으로\"입니다.",
     "examples": [
      {
       "title": "어느 쪽 서비스인가?",
       "code": "\"이 패킷은 반드시 도착해야 한다\"          → 개별 datagram (전달 보장)\n\"패킷 1, 2, 3이 보낸 순서대로 와야 한다\"   → 흐름 (순서 보장)\n\"영상 패킷 간격이 들쭉날쭉하지 않아야 한다\" → 흐름 (간격 변화 제한)",
       "lang": "",
       "codeLabel": "풀이",
       "out": "여러 패킷 사이의 관계를 말하면 흐름 서비스",
       "note": "",
       "error": false,
       "outLabel": "답"
      }
     ],
     "steps": [
      "보장 대상이 패킷 하나의 성질인지 확인합니다(도착 여부, 지연).",
      "여러 패킷 사이의 관계라면 흐름 서비스입니다(순서, 대역폭, 간격)."
     ],
     "trap": [
      "이 쪽은 \"가능한 서비스의 예\"입니다. 인터넷이 이것들을 모두 보장한다는 뜻이 아닙니다(다음 쪽: 인터넷은 best effort)."
     ],
     "recap": "서비스 모델 = 채널이 무엇을 보장하나. 개별 datagram(전달·지연) vs 흐름(순서·대역폭·간격).",
     "source": "PDF 9쪽"
    },
    "quizzes": [
     [
      "원문에서 \"datagram 흐름에 대한 서비스\" 예가 아닌 것은?",
      [
       "40msec 이하의 지연시간 보장",
       "datagram 순서 보장",
       "최소 대역폭 보장"
      ],
      "40msec 지연 보장은 개별 datagram에 대한 서비스 예입니다."
     ],
     [
      "패킷 간 간격 변화를 제한하는 서비스는 어느 종류인가?",
      [
       "datagram 흐름에 대한 서비스",
       "개별 datagram에 대한 서비스",
       "링크 계층 서비스"
      ],
      "여러 패킷 사이의 관계이므로 흐름 서비스입니다."
     ]
    ],
    "image": "pages/dc10b-09.jpg",
    "text": "네트워크 서비스 모델\nQ: 송신측에서 수신측으로 datagram 을\n전송하는 “채널”에 어떤 서비스 모델을 적용할\n것인가 ?\ndatagram 흐름에 대한\n개별 datagram 에\n서비스 예 :\n대한 서비스 예 :\n 전달 보장\n 40msec 이하의\n지연시간 보장\n datagram 순서 보장\n 최소 대역폭 보장\n packet 간 간격 변화의\n제한",
    "quiz": [
     "원문에서 \"datagram 흐름에 대한 서비스\" 예가 아닌 것은?",
     [
      "40msec 이하의 지연시간 보장",
      "datagram 순서 보장",
      "최소 대역폭 보장"
     ],
     "40msec 지연 보장은 개별 datagram에 대한 서비스 예입니다."
    ]
   },
   {
    "page": 10,
    "title": "서비스 모델 비교: 인터넷 vs ATM",
    "explanation": "원문 표는 네트워크 구조별 서비스 모델이 대역폭·손실·순서·시간을 보장하는지, 혼잡 피드백을 주는지를 비교합니다. 인터넷은 best effort로 아무것도 보장하지 않고, ATM CBR·VBR은 대역폭·손실·순서·시간을 모두 보장합니다.",
    "kind": "lesson",
    "lesson": {
     "core": [
      "인터넷 best effort: 대역폭 none, 손실 no, 순서 no, 시간 no, 혼잡 피드백 no(손실을 통해 추정).",
      "ATM CBR: constant rate, 손실·순서·시간 yes, no congestion.",
      "ATM VBR: guaranteed rate, 손실·순서·시간 yes, no congestion.",
      "ATM ABR: guaranteed minimum, 손실 no, 순서 yes, 시간 no, 혼잡 피드백 yes.",
      "ATM UBR: 대역폭 none, 손실 no, 순서 yes, 시간 no, 혼잡 피드백 no."
     ],
     "analogy": "best effort는 \"최선을 다하지만 약속은 없음\" 일반 우편, CBR·VBR은 도착·순서·시간을 계약한 전용 특송입니다.",
     "examples": [
      {
       "title": "표 한 줄 읽기",
       "code": "인터넷 | best effort | 대역폭 none | 손실 no | 순서 no | 시간 no | 혼잡 feedback no\n→ 패킷이 잃어버려지거나 순서가 바뀌거나 늦어도 네트워크는 책임지지 않음\n→ 혼잡은 손실을 보고 송신측(TCP)이 추정",
       "lang": "",
       "codeLabel": "풀이",
       "out": "그래서 신뢰성은 TCP가 위 계층에서 만든다",
       "note": "",
       "error": false,
       "outLabel": "답"
      }
     ],
     "steps": [
      "구조와 서비스 모델 열에서 행을 찾습니다.",
      "보장 열(대역폭·손실·순서·시간)의 yes/no를 읽습니다.",
      "마지막 열에서 혼잡 피드백 여부를 봅니다."
     ],
     "trap": [
      "인터넷 행은 혼잡 피드백도 no입니다(손실로 추정할 뿐).",
      "ABR은 손실은 보장하지 않지만 순서는 보장하고 혼잡 피드백을 줍니다."
     ],
     "recap": "인터넷 = best effort: 대역폭·손실·순서·시간 아무것도 보장 안 함.",
     "source": "PDF 10쪽"
    },
    "quizzes": [
     [
      "원문 표에서 인터넷의 서비스 모델은?",
      [
       "best effort",
       "CBR",
       "ABR"
      ],
      "인터넷은 best effort 서비스 모델입니다."
     ],
     [
      "원문 표에서 혼잡 feedback을 yes로 주는 서비스 모델은?",
      [
       "ATM ABR",
       "ATM CBR",
       "인터넷 best effort"
      ],
      "ABR만 혼잡 feedback이 yes입니다."
     ],
     [
      "인터넷 best effort가 보장하는 항목은?",
      [
       "아무것도 보장하지 않는다",
       "순서만 보장한다",
       "손실 없음만 보장한다"
      ],
      "대역폭 none, 손실·순서·시간 모두 no."
     ]
    ],
    "image": "pages/dc10b-10.jpg",
    "text": "네트워크 계층 서비스 모델들 :\n네트워크\n구조\n서비스\n모델\n보장 ?\n대역폭\n혼잡\nfeedback\n손실\n순서\n시간\nno\nno\nno\nconstant\nyes\nrate\nguaranteed yes\nrate\nguaranteed no\nminimum\nnone\nno\nyes\nyes\nyes\nyes\nyes\nno\nno ( 손실을\n통해 추정 )\nno\ncongestion\nno\ncongestion\nyes\nyes\nno\nno\n인터넷\nbest effort none\nATM\nCBR\nATM\nVBR\nATM\nABR\nATM\nUBR",
    "quiz": [
     "원문 표에서 인터넷의 서비스 모델은?",
     [
      "best effort",
      "CBR",
      "ABR"
     ],
     "인터넷은 best effort 서비스 모델입니다."
    ]
   },
   {
    "page": 11,
    "title": "4장 개요 · 4.2 라우터의 내부",
    "explanation": "차례 쪽입니다. 이제 4.2 라우터의 내부(입력 포트, 스위치 구조, 출력 포트, 큐잉, 스케줄링)를 봅니다.",
    "kind": "structure",
    "role": "목차",
    "image": "pages/dc10b-11.jpg",
    "text": "Chapter 4: 개요\n4.1 Overview of Network\nlayer\n• data plane\n• control plane\n4.2 라우터의 내부\n4.3 IP: Internet Protocol\n• datagram format\n• fragmentation\n• IPv4 addressing\n• network address\ntranslation\n• IPv6\n4.4 Generalized Forward\nand SDN\n• match\n• action\n• OpenFlow\nexamples of matchplus-action in action",
    "quiz": null
   },
   {
    "page": 12,
    "title": "라우터 구조 개요",
    "explanation": "일반적인 라우터는 라우팅 프로세서(제어 평면, 소프트웨어)와 고속 스위칭 구조를 가운데 둔 입력 포트·출력 포트(데이터 평면, 하드웨어)로 이루어집니다. 제어 평면은 msec 단위로, 데이터 평면 포워딩은 nsec 단위로 동작합니다. 여기서 \"포트\"는 TCP/UDP의 포트 번호가 아니라 라우터의 물리적 입출력 인터페이스입니다.",
    "kind": "lesson",
    "lesson": {
     "core": [
      "라우팅 프로세서: 라우팅·관리, 제어 평면, 소프트웨어, msec 수준.",
      "포워딩(데이터 평면): 입력 포트 → 고속 스위칭 구조 → 출력 포트, 하드웨어, nsec 수준.",
      "주의: 라우터의 입력/출력 포트는 TCP/UDP의 포트가 아니다."
     ],
     "analogy": "공항에 비유하면 관제탑(라우팅 프로세서)은 비행 계획을 천천히 세우고, 수하물 컨베이어(스위칭 구조)는 짐 하나하나를 아주 빠르게 해당 출구로 보냅니다.",
     "examples": [
      {
       "title": "시간 수준 비교",
       "code": "제어 평면: 경로 계산, 관리 → msec (10^-3 s) 단위\n데이터 평면: 패킷 하나 포워딩 → nsec (10^-9 s) 단위\n\n10 Gbps 링크에서 1,000바이트 패킷 하나의 전송 시간 = 8,000 / 10^10 s = 800 ns\n→ 포워딩 결정도 이만큼 빨라야 함",
       "lang": "",
       "codeLabel": "풀이",
       "out": "그래서 데이터 평면은 하드웨어로 구현",
       "note": "",
       "error": false,
       "outLabel": "답"
      }
     ],
     "steps": [
      "패킷이 입력 포트로 들어옵니다.",
      "스위칭 구조를 통해 정해진 출력 포트로 이동합니다.",
      "라우팅 프로세서는 그와 별도로 테이블을 계산·관리합니다."
     ],
     "trap": [
      "라우터의 \"포트\"를 TCP 80번 같은 포트 번호와 혼동하지 마세요(원문 주의 문구)."
     ],
     "recap": "라우터 = 라우팅 프로세서(제어, SW, msec) + 입력 포트·스위칭 구조·출력 포트(데이터, HW, nsec).",
     "source": "PDF 12쪽"
    },
    "quizzes": [
     [
      "라우터에서 nsec 시간 수준으로 동작하며 하드웨어로 구현되는 부분은?",
      [
       "포워딩 데이터 평면(고속 스위칭 구조)",
       "라우팅 프로세서",
       "라우팅 알고리즘"
      ],
      "원문: 포워딩 데이터 영역은 하드웨어, nsec 시간 수준."
     ],
     [
      "원문이 \"TCP/UDP에서 말한 포트가 아님\"이라고 주의를 준 것은?",
      [
       "라우터의 입력·출력 포트",
       "DNS 서버 포트",
       "소켓 번호"
      ],
      "라우터의 포트는 물리적 인터페이스입니다."
     ]
    ],
    "image": "pages/dc10b-12.jpg",
    "text": "라우터 구조 개요\n 상위 레벨 관점의 일반적 라우터 구조 :\n라우팅\n프로세서\n라우팅 , 관리\n제어영역\n( 소프트웨어 )\nmsec 시간 수준에서 동작\n포워딩\n데이터 영역\n고속\n스위칭\n구조\n( 하드웨어 )\nnsec 시간 수준에서 동작\n입력 포트들\n출력 포트들\n( 주의 : TCP/UDP 에서 말한 포트가 아님 )",
    "quiz": [
     "라우터에서 nsec 시간 수준으로 동작하며 하드웨어로 구현되는 부분은?",
     [
      "포워딩 데이터 평면(고속 스위칭 구조)",
      "라우팅 프로세서",
      "라우팅 알고리즘"
     ],
     "원문: 포워딩 데이터 영역은 하드웨어, nsec 시간 수준."
    ]
   },
   {
    "page": 13,
    "title": "입력 포트의 기능",
    "explanation": "입력 포트는 라인 종단(물리 계층: 비트 수신) → 링크 계층 프로토콜(수신, 예: Ethernet) → 검색·포워딩·큐잉을 차례로 수행합니다. 헤더 값으로 입력 포트 메모리의 forwarding table에서 출력 포트를 검색하는데(match plus action), 이를 decentralized switching이라 합니다. 목표는 회선 속도(line speed)로 입력 포트 처리를 끝내는 것이며, 스위치 구조로 넘기는 속도보다 datagram이 빨리 도착하면 큐잉이 생깁니다.",
    "kind": "lesson",
    "lesson": {
     "core": [
      "입력 포트 3단계: 라인 종단(물리 계층) → 링크 계층 프로토콜 수신 → 검색·포워딩·큐잉.",
      "decentralized switching: 입력 포트가 자기 메모리의 forwarding table로 직접 출력 포트를 찾음(\"match plus action\").",
      "목표: 회선 속도로 입력 포트 처리 완료.",
      "큐잉: 스위치 구조로의 전달 속도보다 datagram 도착이 빠르면 발생."
     ],
     "analogy": "톨게이트마다 자기 안내표를 갖고 있어 중앙에 묻지 않고 바로 차로를 정해 주는 것과 같습니다. 차가 처리 속도보다 빨리 오면 줄이 생깁니다.",
     "examples": [
      {
       "title": "decentralized의 의미",
       "code": "중앙 집중: 모든 입력 포트 → 라우팅 프로세서에 \"어디로?\" 질문 → 병목\n분산(decentralized): 각 입력 포트가 forwarding table 사본 보유 → 각자 즉시 결정",
       "lang": "",
       "codeLabel": "풀이",
       "out": "테이블 사본은 라우팅 프로세서가 계산해 내려 준다(교재 보충)",
       "note": "",
       "error": false,
       "outLabel": "답"
      }
     ],
     "steps": [
      "물리 계층에서 비트를 받습니다.",
      "링크 계층 프로토콜로 프레임을 처리해 datagram을 꺼냅니다.",
      "헤더 값으로 forwarding table을 검색해 출력 포트를 정합니다.",
      "스위치 구조가 바쁘면 입력 큐에서 기다립니다."
     ],
     "trap": [
      "큐잉은 입력 포트에서도 생길 수 있습니다(22쪽 입력 포트 큐잉). 출력 포트에서만 생긴다고 생각하지 마세요."
     ],
     "recap": "입력 포트: 비트 수신 → 링크 처리 → 테이블 검색(match plus action) → 필요하면 큐잉.",
     "source": "PDF 13쪽"
    },
    "quizzes": [
     [
      "입력 포트가 자기 메모리의 forwarding table로 출력 포트를 검색하는 방식을 원문은 무엇이라 부르는가?",
      [
       "decentralized switching",
       "route aggregation",
       "tunneling"
      ],
      "원문: decentralized switching — 헤더 값을 이용해 입력 포트 메모리의 forwarding table에서 출력 포트 검색."
     ],
     [
      "입력 포트에서 큐잉이 발생하는 조건은?",
      [
       "스위치 구조로의 전달 속도보다 datagram이 빨리 도착할 때",
       "출력 링크가 비어 있을 때",
       "TTL이 0이 될 때"
      ],
      "원문: 큐잉은 스위치 구조로의 전달 속도보다 datagram이 빨리 도착하면 발생."
     ]
    ],
    "image": "pages/dc10b-13.jpg",
    "text": "입력 포트의 기능\n라인 종단\n물리 계층 :\nbit 레벨의 수신\n링크 계층 :\n예 ) Ethernet\n(5 장 참조 )\n링크 계층\n프로토콜\n( 수신 )\n검색 ,\n포워딩\n스위치\n구조\n큐잉\ndecentralized switching:\n 헤더의 값을 이용해 , 입력 포트 메모리의\nforwarding table 에서 출력 포트를 검색\n(“match plus action”)\n 목표 : 회선속도로 입력포트 처리를 완료\n 큐잉 : 스위치 구조로의 전달 속도보다\ndatagram 이 빨리 도착하면 발생",
    "quiz": [
     "입력 포트가 자기 메모리의 forwarding table로 출력 포트를 검색하는 방식을 원문은 무엇이라 부르는가?",
     [
      "decentralized switching",
      "route aggregation",
      "tunneling"
     ],
     "원문: decentralized switching — 헤더 값을 이용해 입력 포트 메모리의 forwarding table에서 출력 포트 검색."
    ]
   },
   {
    "page": 14,
    "title": "목적지 기반 전송과 일반화된 전송",
    "explanation": "같은 입력 포트 그림에서 검색 방식 두 가지를 구분합니다. 목적지 기반 전송(전통적)은 목적지 IP 주소만으로 출력을 정하고, 일반화된 전송은 헤더 필드 값들의 여러 조합으로 출력을 정합니다.",
    "kind": "lesson",
    "lesson": {
     "core": [
      "목적지 기반 전송(destination-based forwarding): 목적지 IP 주소에만 기반 — 전통적 방식.",
      "일반화된 전송(generalized forwarding): 여러 헤더 필드 값의 조합에 기반 — 4.4절(OpenFlow).",
      "둘 다 \"match plus action\" 형태: 헤더 값이 맞으면(match) 정해진 동작(action)."
     ],
     "analogy": "목적지 기반은 주소만 보고 분류하는 우체국, 일반화된 전송은 주소·보낸 사람·상자 종류까지 보고 처리 방법을 정하는 보안 검색대입니다.",
     "examples": [
      {
       "title": "같은 패킷, 다른 기준",
       "code": "패킷: 출발지 10.1.0.1, 목적지 51.6.0.8, TCP 목적지 포트 22\n목적지 기반: 51.6.0.8 → 출력 6\n일반화: \"TCP 포트 22면 drop\" 같은 규칙도 가능 (77쪽 방화벽 예)",
       "lang": "",
       "codeLabel": "풀이",
       "out": "일반화된 전송은 목적지 외 필드도 본다",
       "note": "",
       "error": false,
       "outLabel": "답"
      }
     ],
     "steps": [
      "출력 결정에 목적지 IP 주소만 쓰면 목적지 기반입니다.",
      "출발지 주소, 포트 번호 등 다른 필드 조합도 쓰면 일반화된 전송입니다."
     ],
     "trap": [
      "목적지 기반 전송도 match plus action의 특수한 경우입니다. 두 방식이 완전히 다른 원리라고 생각하지 마세요."
     ],
     "recap": "목적지 기반 = 목적지 IP만, 일반화된 전송 = 헤더 필드 여러 개의 조합.",
     "source": "PDF 14쪽"
    },
    "quizzes": [
     [
      "목적지 IP 주소에만 기반해 출력 포트를 정하는 전통적 방식은?",
      [
       "목적지 기반 전송",
       "일반화된 전송",
       "NAT 변환"
      ],
      "원문: 목적지 기반 전송 — 목적지 IP 주소에만 기반하여 전송(전통적)."
     ],
     [
      "헤더 필드 값들의 여러 조합으로 전송을 결정하는 방식은?",
      [
       "일반화된 전송",
       "목적지 기반 전송",
       "최장 프리픽스 대응"
      ],
      "원문: 일반적인 전송 — 헤더 필드 값들의 여러 조합에 기반하여 전송."
     ]
    ],
    "image": "pages/dc10b-14.jpg",
    "text": "입력 포트의 기능\n라인 종단\n물리 계층 :\nbit 레벨의 수신\n링크 계층 :\n예 ) Ethernet\n(5 장 참조 )\n링크 계층\n프로토콜\n( 수신 )\n검색 ,\n포워딩\n스위치\n구조\n큐잉\ndecentralized switching:\n 헤더의 값을 이용해 , 입력 포트 메모리의\nforwarding table 에서 출력 포트를 검색\n(“match plus action”)\n 목적지 기반 전송 : 목적지 IP 주소에만\n기반하여 전송 ( 전통적 )\n 일반적인 전송 : 헤더 필드 값들의 여러\n조합에 기반하여 전송",
    "quiz": [
     "목적지 IP 주소에만 기반해 출력 포트를 정하는 전통적 방식은?",
     [
      "목적지 기반 전송",
      "일반화된 전송",
      "NAT 변환"
     ],
     "원문: 목적지 기반 전송 — 목적지 IP 주소에만 기반하여 전송(전통적)."
    ]
   },
   {
    "page": 15,
    "title": "목적지 주소 범위로 만든 포워딩 테이블",
    "explanation": "목적지 기반 포워딩 테이블의 예입니다. 32비트 목적지 주소의 범위마다 링크 인터페이스를 정합니다. 11001000 00010111 00010000 00000000부터 …00010111 11111111까지는 0번, …00011000 00000000~…00011000 11111111은 1번, …00011001 00000000~…00011111 11111111은 2번, 그 외는 3번입니다.",
    "kind": "lesson",
    "lesson": {
     "core": [
      "테이블 항목: (목적지 주소 범위, 링크 인터페이스).",
      "범위 1: 11001000 00010111 00010000 00000000 ~ 11001000 00010111 00010111 11111111 → 0",
      "범위 2: 11001000 00010111 00011000 00000000 ~ 11001000 00010111 00011000 11111111 → 1",
      "범위 3: 11001000 00010111 00011001 00000000 ~ 11001000 00010111 00011111 11111111 → 2",
      "그 외 → 3. 주소 범위가 깔끔하게 나뉘지 않으면 범위 표현이 번거로워짐 → 다음 쪽 프리픽스 방식."
     ],
     "analogy": "우편번호 \"12000~12999는 1번 창구\"처럼 범위로 나눈 안내표입니다.",
     "examples": [
      {
       "title": "주소가 어느 범위인가?",
       "code": "목적지: 11001000 00010111 00011000 10101010\n세 번째 바이트 00011000 → 범위 2(00011000)에 속함 → 인터페이스 1\n\n목적지: 11001000 00010111 00010110 10100001\n세 번째 바이트 00010110 → 00010000~00010111 사이 → 인터페이스 0",
       "lang": "",
       "codeLabel": "풀이",
       "out": "앞 두 바이트(11001000 00010111)는 모든 범위에 공통",
       "note": "",
       "error": false,
       "outLabel": "답"
      }
     ],
     "steps": [
      "앞 두 바이트가 11001000 00010111인지 확인합니다(아니면 그 외 → 3).",
      "세 번째 바이트가 어느 범위에 드는지 봅니다.",
      "해당 링크 인터페이스로 보냅니다."
     ],
     "trap": [
      "범위 3은 00011001부터 시작합니다. 00011000은 범위 2입니다."
     ],
     "recap": "포워딩 테이블 = 목적지 주소 범위 → 링크 인터페이스. 범위 밖은 \"그 외\".",
     "source": "PDF 15쪽"
    },
    "quizzes": [
     [
      "원문 테이블에서 목적지 11001000 00010111 00011000 10101010이 나가는 인터페이스는?",
      [
       "1",
       "0",
       "2",
       "3"
      ],
      "세 번째 바이트 00011000은 두 번째 범위 → 인터페이스 1."
     ],
     [
      "원문 테이블에서 앞 두 바이트가 11001000 00010111이 아닌 주소는 어디로 가는가?",
      [
       "3",
       "0",
       "1"
      ],
      "어느 범위에도 속하지 않으면 \"그 외\" → 3."
     ]
    ],
    "image": "pages/dc10b-15.jpg",
    "text": "목적지 기반 전송 (Destination-based\nforwarding)\nforwarding table\n목적지 주소 범위\n링크 인터페이스\n11001000 00010111 00010000 00000000\n부터\n11001000 00010111 00010111 11111111\n0\n11001000 00010111 00011000 00000000\n부터\n1\n11001000 00010111 00011000 11111111\n11001000 00010111 00011001 00000000\n부터\n2\n11001000 00010111 00011111 11111111\n그외\n3",
    "quiz": [
     "원문 테이블에서 목적지 11001000 00010111 00011000 10101010이 나가는 인터페이스는?",
     [
      "1",
      "0",
      "2",
      "3"
     ],
     "세 번째 바이트 00011000은 두 번째 범위 → 인터페이스 1."
    ]
   },
   {
    "page": 16,
    "title": "최장 프리픽스 대응(longest prefix matching)",
    "explanation": "주어진 목적지 주소로 forwarding table을 검색할 때, 목적지 주소와 들어맞는 가장 긴 주소 프리픽스(앞부분)를 가진 항목을 사용합니다. 원문 예의 테이블은 00010*** → 0, 00011000 → 1, 00011*** → 2, 그 외 → 3이며, 두 목적지 주소가 어느 인터페이스로 가는지 묻습니다.",
    "kind": "lesson",
    "lesson": {
     "core": [
      "규칙: 목적지 주소에 들어맞는 항목 중 프리픽스가 가장 긴 것을 선택.",
      "테이블(앞 16비트 11001000 00010111 공통): 00010*** → 0 / 00011000 → 1 / 00011*** → 2 / 그 외 → 3.",
      "예 1: DA 11001000 00010111 00010110 10100001 → 00010*** 만 맞음 → 0.",
      "예 2: DA 11001000 00010111 00011000 10101010 → 00011000(24비트)과 00011***(21비트) 둘 다 맞음 → 더 긴 00011000 → 1."
     ],
     "analogy": "주소록에서 \"서울시\"보다 \"서울시 강남구 역삼동\"처럼 더 구체적으로 맞는 항목을 우선하는 것과 같습니다.",
     "examples": [
      {
       "title": "예 2 풀이",
       "code": "DA: 11001000 00010111 00011000 10101010\n항목 00010*** (21비트): 셋째 바이트 앞 5비트 00011 ≠ 00010 → 불일치\n항목 00011000 (24비트): 셋째 바이트 00011000 일치 → 후보\n항목 00011*** (21비트): 앞 5비트 00011 일치 → 후보\n최장: 24비트 > 21비트 → 인터페이스 1",
       "lang": "",
       "codeLabel": "풀이",
       "out": "1",
       "note": "",
       "error": false,
       "outLabel": "답"
      },
      {
       "title": "예 1 풀이",
       "code": "DA: 11001000 00010111 00010110 10100001\n00010*** : 셋째 바이트 앞 5비트 00010 일치 → 후보\n00011000, 00011*** : 앞 5비트가 00010이라 불일치\n→ 인터페이스 0",
       "lang": "",
       "codeLabel": "풀이",
       "out": "0",
       "note": "",
       "error": false,
       "outLabel": "답"
      }
     ],
     "steps": [
      "목적지 주소를 각 항목의 프리픽스와 비교합니다(*는 아무 비트나 가능).",
      "들어맞는 항목을 모두 찾습니다.",
      "그중 고정 비트 수가 가장 많은(가장 긴) 항목의 인터페이스를 고릅니다.",
      "하나도 없으면 \"그 외\"를 씁니다."
     ],
     "trap": [
      "처음 맞는 항목을 고르는 것이 아니라 가장 긴 것을 고릅니다. 예 2에서 00011***도 맞지만 답은 1입니다.",
      "왜 최장 프리픽스를 쓰는지는 주소 체계 부분(57쪽 더 구체적인 경로)에서 설명됩니다."
     ],
     "recap": "여러 항목이 맞으면 가장 긴 프리픽스(가장 구체적인 항목)를 쓴다.",
     "source": "PDF 16쪽"
    },
    "quizzes": [
     [
      "원문 테이블에서 DA 11001000 00010111 00011000 10101010이 나가는 인터페이스는?",
      [
       "1",
       "2",
       "0",
       "3"
      ],
      "00011000(24비트)과 00011***(21비트)가 모두 맞지만 더 긴 00011000 → 1."
     ],
     [
      "원문 테이블에서 DA 11001000 00010111 00010110 10100001이 나가는 인터페이스는?",
      [
       "0",
       "1",
       "2",
       "3"
      ],
      "00010***만 들어맞습니다."
     ],
     [
      "최장 프리픽스 대응의 규칙은?",
      [
       "들어맞는 항목 중 가장 긴 프리픽스를 사용",
       "테이블에서 처음 들어맞는 항목을 사용",
       "가장 짧은 프리픽스를 사용"
      ],
      "원문: 목적지 주소에 들어맞는 최장의 주소 프리픽스를 사용."
     ]
    ],
    "image": "pages/dc10b-16.jpg",
    "text": "최장 프리픽스 대응\n최장 프리픽스 대응 (longest prefix matching)\n주어진 목적지 주소에 대해서 forwarding table 을\n검색할 때 , 목적지주소에 들어맞는 최장의 주소\n프리픽스를 사용한다 .\n예:\n목적지 주소 범위\n링크 인터페이스\n11001000 00010111 00010*** *********\n0\n11001000 00010111 00011000 *********\n1\n11001000 00010111 00011*** *********\n2\n그외\n3\nDA: 11001000 00010111 00010110 10100001\nDA: 11001000 00010111 00011000 10101010\n어느 인터페이스 ?\n어느 인터페이스 ?",
    "quiz": [
     "원문 테이블에서 DA 11001000 00010111 00011000 10101010이 나가는 인터페이스는?",
     [
      "1",
      "2",
      "0",
      "3"
     ],
     "00011000(24비트)과 00011***(21비트)가 모두 맞지만 더 긴 00011000 → 1."
    ]
   },
   {
    "page": 17,
    "title": "최장 프리픽스 대응과 TCAM",
    "explanation": "최장 프리픽스 대응을 쓰는 이유는 주소 체계 부분에서 설명됩니다. 실제 라우터는 최장 프리픽스 검색을 ternary content addressable memory(TCAM)로 합니다. 주소를 TCAM에 주면 테이블 크기와 관계없이 한 클럭 사이클에 검색할 수 있고, Cisco Catalyst는 TCAM에 최대 백만 개의 routing table 엔트리를 담을 수 있습니다.",
    "kind": "lesson",
    "lesson": {
     "core": [
      "이유: 주소 체계(경로 집약, 더 구체적인 경로) 부분에서 설명.",
      "TCAM(ternary content addressable memories): 0, 1, *(무관) 세 값을 저장하는 내용 주소 메모리.",
      "content addressable: 주소를 주면 테이블 크기에 관계없이 한 클럭 사이클에 검색.",
      "예: Cisco Catalyst — TCAM에 최대 백만 개의 routing table 엔트리."
     ],
     "analogy": "책장을 한 권씩 넘기며 찾는 대신, 질문을 외치면 모든 책이 동시에 \"나요!\" 하고 손을 드는 도서관입니다.",
     "examples": [
      {
       "title": "ternary(3값)의 뜻",
       "code": "일반 메모리 칸: 0 또는 1\nTCAM 칸: 0, 1, * (don't care)\n프리픽스 00011*** → 00011 뒤 3비트를 *로 저장\n→ 프리픽스 항목을 그대로 표현 가능",
       "lang": "",
       "codeLabel": "풀이",
       "out": "\"ternary\" = 3값 (교재 보충)",
       "note": "",
       "error": false,
       "outLabel": "답"
      }
     ],
     "steps": [
      "목적지 주소를 TCAM에 입력합니다.",
      "모든 엔트리가 동시에 비교됩니다.",
      "한 클럭 사이클 안에 일치하는 (최장) 항목을 얻습니다."
     ],
     "trap": [
      "TCAM 검색 시간은 테이블 크기에 따라 늘지 않는다는 점이 핵심입니다(원문: 테이블 크기에 관계없이 한 클럭 사이클)."
     ],
     "recap": "최장 프리픽스 검색은 TCAM으로 한 클럭 사이클에, 테이블 크기와 무관하게.",
     "source": "PDF 17쪽"
    },
    "quizzes": [
     [
      "최장 프리픽스 대응을 테이블 크기에 관계없이 한 클럭 사이클에 검색하게 해 주는 메모리는?",
      [
       "TCAM",
       "DRAM",
       "입력 큐"
      ],
      "원문: ternary content addressable memories (TCAMs)."
     ],
     [
      "원문에 따르면 Cisco Catalyst TCAM에 담을 수 있는 routing table 엔트리 수는 최대 약 몇 개인가?",
      [
       "백만 개",
       "천 개",
       "십억 개"
      ],
      "원문: 최대 백만 개의 routing table 엔트리."
     ]
    ],
    "image": "pages/dc10b-17.jpg",
    "text": "최장 프리픽스 대응\n 최장 프리픽스 대응을 사용하는 이유에 대해서는\n주소 체계 부분에서 설명될 것임\n 최장 프리픽스 대응 : ternary content\naddressable memories (TCAMs) 사용\n• content addressable: 주소를 TCAM 에 주면\n테이블 크기에 관계없이 한 클럭사이클에 검색 가능\n• Cisco Catalyst: TCAM 에 최대 백만 개의 routing\ntable 엔트리 가능",
    "quiz": [
     "최장 프리픽스 대응을 테이블 크기에 관계없이 한 클럭 사이클에 검색하게 해 주는 메모리는?",
     [
      "TCAM",
      "DRAM",
      "입력 큐"
     ],
     "원문: ternary content addressable memories (TCAMs)."
    ]
   },
   {
    "page": 18,
    "title": "스위치 구조(switching fabric)",
    "explanation": "스위치 구조는 입력 버퍼의 패킷을 알맞은 출력 버퍼로 옮기는 라우터의 핵심입니다. 스위칭 속도는 입력에서 출력으로 패킷을 옮길 수 있는 속도로, 주로 입출력 라인 속도의 배수로 표시합니다. 입력이 N개라면 라인 속도의 N배가 이상적입니다. 종류는 메모리, 버스, 크로스바(interconnection network) 세 가지입니다.",
    "kind": "lesson",
    "lesson": {
     "core": [
      "역할: 입력 버퍼의 패킷 → 적절한 출력 버퍼.",
      "스위칭 속도: 입력→출력 전달 가능 속도, 라인 속도의 배수로 표시.",
      "이상적인 값: 입력 N개면 라인 속도의 N배(모든 입력이 동시에 꽉 차도 처리).",
      "세 종류: memory, bus, crossbar(interconnection network)."
     ],
     "analogy": "고속도로 나들목에 진입로가 N개 있다면, 합류 구간이 진입로 하나 속도의 N배를 처리해야 정체가 없습니다.",
     "examples": [
      {
       "title": "필요한 스위칭 속도",
       "code": "입력 포트 8개, 각 라인 속도 10 Gbps\n이상적인 스위칭 속도 = 8 × 10 Gbps = 80 Gbps\n이보다 느리면 입력 포트에 큐가 쌓일 수 있음(22쪽)",
       "lang": "",
       "codeLabel": "풀이",
       "out": "80 Gbps",
       "note": "",
       "error": false,
       "outLabel": "답"
      }
     ],
     "steps": [
      "입력 포트 수 N과 라인 속도 R을 확인합니다.",
      "이상적인 스위칭 속도는 N × R입니다.",
      "스위칭 구조가 이보다 느리면 입력 큐잉 가능성이 있습니다."
     ],
     "trap": [
      "스위칭 속도는 라인 속도 하나가 아니라 \"배수\"로 표시합니다. N배가 이상적이라는 점을 기억하세요."
     ],
     "recap": "스위치 구조 = 입력→출력 전달. 이상적 속도 = 라인 속도 × N. 종류: 메모리·버스·크로스바.",
     "source": "PDF 18쪽"
    },
    "quizzes": [
     [
      "입력 포트가 N개일 때 이상적인 스위칭 속도는?",
      [
       "라인 속도의 N배",
       "라인 속도와 같음",
       "라인 속도의 1/N"
      ],
      "원문: N개의 입력이면 라인 속도의 N배가 이상적."
     ],
     [
      "원문이 든 스위치 구조의 세 종류가 아닌 것은?",
      [
       "TCAM",
       "memory",
       "bus",
       "crossbar"
      ],
      "TCAM은 검색용 메모리이고 스위치 구조 종류가 아닙니다."
     ]
    ],
    "image": "pages/dc10b-18.jpg",
    "text": "스위치 구조 (Switching fabrics)\n 입력 버퍼의 패킷을 적절한 출력 버퍼로 전달\n 스위칭 속도 : 패킷을 입력에서 출력으로 전달\n가능한 속도\n• 주로 입출력 라인 속도의 배수로 표시\n• N 개의 입력이면 : 라인 속도의 N 배가 이상적이다\n 세 종류가 있다\nmemory\nmemory\nbus\ncrossbar",
    "quiz": [
     "입력 포트가 N개일 때 이상적인 스위칭 속도는?",
     [
      "라인 속도의 N배",
      "라인 속도와 같음",
      "라인 속도의 1/N"
     ],
     "원문: N개의 입력이면 라인 속도의 N배가 이상적."
    ]
   },
   {
    "page": 19,
    "title": "메모리를 통한 스위칭",
    "explanation": "초창기 라우터는 CPU가 직접 제어하는 전통적 컴퓨터였습니다. 패킷이 입력 포트에서 시스템 메모리로 복사되고, CPU가 출력 포트를 정한 뒤 다시 메모리에서 출력 포트로 복사됩니다. 그래서 속도가 메모리 대역폭에 묶이고, datagram마다 시스템 버스를 두 번 지납니다.",
    "kind": "lesson",
    "lesson": {
     "core": [
      "초창기 라우터: CPU의 직접 제어로 스위칭하는 전통적 컴퓨터.",
      "패킷이 시스템 메모리에 복사된다.",
      "속도 제약: 메모리 대역폭 — datagram당 버스를 두 번 통과(입력→메모리, 메모리→출력)."
     ],
     "analogy": "모든 짐을 일단 중앙 창고에 넣었다가 다시 꺼내 출구로 보내는 방식이라 창고 출입구가 병목이 됩니다.",
     "examples": [
      {
       "title": "버스 두 번 통과의 영향",
       "code": "메모리(버스) 대역폭 B, datagram마다 2번 통과\n→ 최대 포워딩 처리량 ≤ B / 2\n예: B = 10 Gbps면 최대 약 5 Gbps",
       "lang": "",
       "codeLabel": "풀이",
       "out": "B / 2",
       "note": "교재 원리를 수치로 풀어 쓴 보충 예",
       "error": false,
       "outLabel": "답"
      }
     ],
     "steps": [
      "입력 포트가 패킷을 받습니다.",
      "CPU 제어로 시스템 메모리에 복사합니다(버스 1회).",
      "CPU가 출력 포트를 정합니다.",
      "메모리에서 출력 포트로 복사합니다(버스 2회)."
     ],
     "trap": [
      "\"메모리를 통한 스위칭\"의 병목은 CPU 속도가 아니라 원문이 말한 메모리 대역폭(버스 두 번 통과)입니다."
     ],
     "recap": "메모리 스위칭: CPU 제어, 메모리에 복사, datagram당 버스 2회 → 메모리 대역폭에 제약.",
     "source": "PDF 19쪽"
    },
    "quizzes": [
     [
      "메모리를 통한 스위칭에서 datagram 하나가 시스템 버스를 통과하는 횟수는?",
      [
       "2번",
       "1번",
       "0번"
      ],
      "원문: datagram당 버스 두 번 통과."
     ],
     [
      "메모리를 통한 스위칭의 속도를 제약하는 것은?",
      [
       "메모리 대역폭",
       "TCAM 크기",
       "출력 링크의 MTU"
      ],
      "원문: 속도가 메모리 대역폭에 의해 제약받는다."
     ]
    ],
    "image": "pages/dc10b-19.jpg",
    "text": "메모리를 통한 스위칭\n초창기 라우터들 :\n CPU 의 직접 제어에 의한 스위칭을 하는 전통적 컴퓨터\n Packet 이 시스템 메모리에 복사된다\n 속도가 메모리 대역폭에 의해 제약받는다 (datagram 당 버스 두 번 통과 )\n입력 포트\n(예:\nEthernet)\n메모리\n출력 포트\n(예:\nEthernet)\n시스템 버스",
    "quiz": [
     "메모리를 통한 스위칭에서 datagram 하나가 시스템 버스를 통과하는 횟수는?",
     [
      "2번",
      "1번",
      "0번"
     ],
     "원문: datagram당 버스 두 번 통과."
    ]
   },
   {
    "page": 20,
    "title": "버스를 통한 스위칭",
    "explanation": "버스 방식은 datagram을 공유 버스를 통해 입력 포트 메모리에서 출력 포트 메모리로 직접 옮깁니다. 한 번에 한 패킷만 버스를 쓸 수 있으므로(bus contention) 스위칭 속도는 버스 대역폭에 제약을 받습니다. 원문 예: Cisco 5600은 32 Gbps 버스로, 접속망이나 기업용 라우터에는 충분한 속도입니다.",
    "kind": "lesson",
    "lesson": {
     "core": [
      "입력 포트 메모리 → 공유 버스 → 출력 포트 메모리 (CPU·시스템 메모리를 거치지 않음).",
      "bus contention: 버스를 한 번에 하나만 사용 → 스위칭 속도 ≤ 버스 대역폭.",
      "예: Cisco 5600, 32 Gbps 버스 — 접속망·기업용 라우터로 충분."
     ],
     "analogy": "한 차선짜리 다리를 모든 차가 함께 쓰는 것과 같습니다. 다리 폭(버스 대역폭)이 전체 처리량의 한계입니다.",
     "examples": [
      {
       "title": "버스 한계 계산",
       "code": "버스 32 Gbps, 입력 포트 4개 × 10 Gbps\n입력 합계 40 Gbps > 버스 32 Gbps → 모두 꽉 차면 버스가 병목\n입력 포트 3개 × 10 Gbps = 30 Gbps면 버스로 처리 가능",
       "lang": "",
       "codeLabel": "풀이",
       "out": "버스 대역폭이 상한",
       "note": "수치 예는 교재 보충",
       "error": false,
       "outLabel": "답"
      }
     ],
     "steps": [
      "입력 포트가 출력 포트를 결정합니다.",
      "버스가 비어 있으면 datagram을 버스로 출력 포트에 보냅니다.",
      "다른 패킷이 버스를 쓰는 중이면 기다립니다(bus contention)."
     ],
     "trap": [
      "버스 방식은 메모리 방식과 달리 버스를 한 번만 지나지만, 공유 버스라서 동시 전송은 안 됩니다."
     ],
     "recap": "버스 스위칭: 공유 버스 하나, 한 번에 하나 → 버스 대역폭이 상한(예: Cisco 5600, 32 Gbps).",
     "source": "PDF 20쪽"
    },
    "quizzes": [
     [
      "버스를 통한 스위칭에서 스위칭 속도를 제약하는 것은?",
      [
       "버스의 대역폭",
       "메모리 복사 횟수",
       "크로스바 교차점 수"
      ],
      "원문: bus contention — 스위칭 속도는 버스의 대역폭에 의해 제약."
     ],
     [
      "원문에서 32 Gbps 버스를 쓰는 예로 든 라우터는?",
      [
       "Cisco 5600",
       "Cisco 12000",
       "Cisco Catalyst"
      ],
      "Cisco 12000은 interconnection network(60 Gbps) 예입니다."
     ]
    ],
    "image": "pages/dc10b-20.jpg",
    "text": "버스를 통한 스위칭\n datagram 을 공유 버스를 통해\n입력 포트 메모리에서 출력 포트\n메모리로 전달\n bus contention: 스위칭 속도는\n버스의 대역폭에 의해 제약을 받음\n 32 Gbps bus, Cisco 5600:\n접속망이나 기업용 라우터로는\n충분한 속도\nbus",
    "quiz": [
     "버스를 통한 스위칭에서 스위칭 속도를 제약하는 것은?",
     [
      "버스의 대역폭",
      "메모리 복사 횟수",
      "크로스바 교차점 수"
     ],
     "원문: bus contention — 스위칭 속도는 버스의 대역폭에 의해 제약."
    ]
   },
   {
    "page": 21,
    "title": "Interconnection network를 통한 스위칭",
    "explanation": "버스 대역폭 한계를 넘기 위해 원래 멀티프로세서 분야에서 개발된 banyan network, crossbar 같은 interconnection network를 씁니다. 발전된 설계는 datagram을 고정 길이 cell로 나눠 스위칭합니다. 원문 예: Cisco 12000은 interconnection network로 60 Gbps를 처리합니다.",
    "kind": "lesson",
    "lesson": {
     "core": [
      "목적: 버스 대역폭 제한 극복.",
      "기원: 멀티프로세서 분야의 interconnection network(banyan networks, crossbar 등).",
      "발전된 설계: datagram을 고정 길이 cell로 단편화하여 스위칭.",
      "예: Cisco 12000 — 60 Gbps 처리."
     ],
     "analogy": "크로스바는 바둑판 모양 도로망입니다. 서로 다른 출구로 가는 차들은 각자 다른 교차점을 써서 동시에 지나갈 수 있습니다.",
     "examples": [
      {
       "title": "크로스바에서 동시 전송",
       "code": "입력 A → 출력 X, 입력 B → 출력 Y : 서로 다른 출력 → 동시에 전달 가능\n입력 A → 출력 X, 입력 C → 출력 X : 같은 출력 → 하나는 기다림(출력 포트 경쟁, 22쪽)",
       "lang": "",
       "codeLabel": "풀이",
       "out": "버스와 달리 여러 패킷이 동시에 이동 가능(교재 보충)",
       "note": "",
       "error": false,
       "outLabel": "답"
      }
     ],
     "steps": [
      "입력 포트가 출력 포트를 정합니다.",
      "interconnection network에서 해당 경로를 연결합니다.",
      "(발전된 설계) datagram을 고정 길이 cell로 나눠 보내고 출력에서 다시 합칩니다."
     ],
     "trap": [
      "크로스바도 같은 출력 포트로 가는 패킷이 둘이면 동시에 보낼 수 없습니다. 그래서 HOL 차단이 생깁니다(다음 쪽)."
     ],
     "recap": "interconnection network(크로스바, banyan): 버스 한계 극복, cell 단위 스위칭, 예 Cisco 12000 60 Gbps.",
     "source": "PDF 21쪽"
    },
    "quizzes": [
     [
      "Interconnection network 스위칭의 발전된 설계에서 datagram을 나누는 단위는?",
      [
       "고정 길이의 cell",
       "가변 길이의 frame",
       "바이트 하나"
      ],
      "원문: datagram을 고정 길이의 cell로 단편화하여 스위칭."
     ],
     [
      "interconnection network를 도입한 주된 이유는?",
      [
       "버스 대역폭 제한 극복",
       "IP 주소 부족 해결",
       "DNS 검색 속도 향상"
      ],
      "원문: 버스 대역폭 제한을 극복."
     ]
    ],
    "image": "pages/dc10b-21.jpg",
    "text": "Interconnection network 을 통한\n스위칭\n 버스 대역폭 제한을 극복\n 원래 멀티프로세서 분야에서\nbanyan networks, crossbar 등의\ninterconnection network 가\n개발되었음\n 발전된 설계 : datagram 을 고정\n길이의 cell 로 단편화하여 스위칭함 crossbar\n Cisco 12000: interconnection\nnetwork 을 이용해 60 Gbps 처리",
    "quiz": [
     "Interconnection network 스위칭의 발전된 설계에서 datagram을 나누는 단위는?",
     [
      "고정 길이의 cell",
      "가변 길이의 frame",
      "바이트 하나"
     ],
     "원문: datagram을 고정 길이의 cell로 단편화하여 스위칭."
    ]
   },
   {
    "page": 22,
    "title": "입력 포트 큐잉과 HOL 차단",
    "explanation": "스위치 구조가 입력 포트보다 느리면 입력 큐에 큐잉이 생길 수 있고, 입력 버퍼가 넘치면 손실이 발생합니다. 또 Head-of-the-Line(HOL) 차단이 생깁니다: 큐 맨 앞 datagram이 막혀서 그 뒤의 다른 datagram이 (갈 수 있는 출력이 비어 있어도) 전달되지 못하는 현상입니다.",
    "kind": "lesson",
    "lesson": {
     "core": [
      "스위치 구조가 입력 포트보다 느리면 입력 큐잉 발생 가능.",
      "입력 버퍼가 넘치면 손실 발생!",
      "HOL 차단: 큐 앞쪽 datagram 때문에 같은 큐의 다른 datagram이 전달되지 못함.",
      "그림: 빨간 datagram 둘이 같은 출력 포트를 두고 경쟁 → 하나만 전송, 아래쪽 큐의 빨간 것이 막힘 → 그 뒤의 녹색 패킷은 목적지 출력이 비어 있어도 다음 packet time에 HOL 차단을 겪음."
     ],
     "analogy": "편의점 줄 맨 앞 손님이 계산 문제로 멈추면, 뒤 손님은 다른 계산대가 비어 있어도 줄을 벗어나지 못하는 것과 같습니다.",
     "examples": [
      {
       "title": "그림 따라가기",
       "code": "입력 1 큐: [빨강(→출력 R)]\n입력 3 큐: [빨강(→출력 R)] [녹색(→출력 G)]\n이번 packet time: 출력 R은 하나만 받음 → 입력 1의 빨강 전송, 입력 3의 빨강 대기\n입력 3의 녹색: 출력 G는 비어 있지만 앞의 빨강 때문에 못 감 → HOL 차단",
       "lang": "",
       "codeLabel": "풀이",
       "out": "막힌 원인은 녹색의 목적지가 아니라 앞 패킷",
       "note": "",
       "error": false,
       "outLabel": "답"
      }
     ],
     "steps": [
      "같은 출력 포트로 가는 패킷이 여러 입력에 있는지 봅니다(출력 포트 경쟁).",
      "이번 시간에 하나만 전송되고 나머지는 큐에서 기다립니다.",
      "기다리는 패킷 뒤에 있는 패킷은 자기 출력이 비어 있어도 못 갑니다 → HOL 차단."
     ],
     "trap": [
      "HOL 차단에서 손해를 보는 패킷은 경쟁에서 진 패킷 자체가 아니라 그 뒤에 있는 패킷입니다."
     ],
     "recap": "입력 큐잉: 스위치 구조가 느리면 발생, 버퍼 넘치면 손실, 앞 패킷 때문에 뒤 패킷이 막히는 HOL 차단.",
     "source": "PDF 22쪽"
    },
    "quizzes": [
     [
      "큐 앞쪽의 datagram 때문에 같은 큐의 다른 datagram이 전달되지 못하는 현상은?",
      [
       "HOL(Head-of-the-Line) 차단",
       "단편화",
       "경로 집약"
      ],
      "원문: Head-of-the-Line (HOL) 차단."
     ],
     [
      "원문 그림에서 HOL 차단을 겪는 패킷은?",
      [
       "아래쪽 큐에서 빨간 패킷 뒤에 있는 녹색 패킷",
       "먼저 전송된 빨간 패킷",
       "출력 포트에 이미 도착한 패킷"
      ],
      "원문: 다음 packet time — 녹색 패킷이 HOL 차단을 겪는다."
     ]
    ],
    "image": "pages/dc10b-22.jpg",
    "text": "입력 포트 큐잉\n 스위치 구조가 입력 포트보다 느리면 -> 입력 큐에 큐이\n발생 가능\n• 입력 버퍼가 넘치면 손실 발생 !\n Head-of-the-Line (HOL) 차단 : 큐 앞쪽의 datagram\n때문에 그 큐의 다른 datagram 이 전달되지 못하는 것\n스위치\n구조\n스위치\n구조\n출력 포트 경쟁 :\n빨간 datagram 은 하나만 전송\n가능하므로 아래쪽의 것이 차단됨\n다음 packet time:\n녹색 패킷이 HOL\n차단을 겪는다",
    "quiz": [
     "큐 앞쪽의 datagram 때문에 같은 큐의 다른 datagram이 전달되지 못하는 현상은?",
     [
      "HOL(Head-of-the-Line) 차단",
      "단편화",
      "경로 집약"
     ],
     "원문: Head-of-the-Line (HOL) 차단."
    ]
   },
   {
    "page": 23,
    "title": "출력 포트",
    "explanation": "출력 포트는 스위치 구조에서 받은 datagram을 버퍼(큐잉)에 두고, 링크 계층 프로토콜(송신)과 라인 종단을 거쳐 링크로 내보냅니다. 스위치 구조에서 datagram이 전송 속도 이상으로 도착하면 버퍼링이 필요하고, 버퍼가 부족하면 혼잡으로 손실이 생길 수 있습니다. 큐에서 다음에 보낼 datagram은 스케줄링 정책으로 고릅니다.",
    "kind": "lesson",
    "lesson": {
     "core": [
      "출력 포트 흐름: 스위치 구조 → datagram 버퍼(큐잉) → 링크 계층 프로토콜(송신) → 라인 종단.",
      "버퍼링 필요: 스위치 구조에서의 도착이 링크 전송 속도보다 빠를 때.",
      "버퍼 부족 → 혼잡으로 datagram 손실 가능.",
      "스케줄링 정책(scheduling discipline): 큐에서 전송할 datagram 선택. 원문: 우선순위 scheduling — \"최고의 성능\"(원문 표현)."
     ],
     "analogy": "공항 탑승구에서 승객(datagram)이 비행기(링크)보다 빨리 모이면 대기실(버퍼)이 필요하고, 누구를 먼저 태울지 정하는 규칙(스케줄링)이 필요합니다.",
     "examples": [
      {
       "title": "입력 포트와 대칭",
       "code": "입력 포트: 라인 종단 → 링크 계층(수신) → 검색·포워딩·큐잉 → 스위치 구조\n출력 포트: 스위치 구조 → 큐잉(버퍼) → 링크 계층(송신) → 라인 종단",
       "lang": "",
       "codeLabel": "풀이",
       "out": "방향만 반대",
       "note": "",
       "error": false,
       "outLabel": "답"
      }
     ],
     "steps": [
      "스위치 구조에서 datagram이 도착합니다.",
      "링크가 바쁘면 버퍼에 넣습니다(넘치면 손실).",
      "스케줄링 정책으로 다음 datagram을 고릅니다.",
      "링크 계층 프레임으로 만들어 링크로 보냅니다."
     ],
     "trap": [
      "원문의 \"우선순위 scheduling – 최고의 성능\"은 강의 슬라이드 표현입니다. 어떤 기준의 성능인지는 슬라이드에 나와 있지 않습니다.",
      "출력 포트 손실의 원인은 버퍼 부족(혼잡)입니다."
     ],
     "recap": "출력 포트: 버퍼링 + 스케줄링 + 링크 송신. 도착이 전송보다 빠르면 큐, 버퍼 넘치면 손실.",
     "source": "PDF 23쪽"
    },
    "quizzes": [
     [
      "출력 포트에서 큐에서 전송할 다음 datagram을 고르는 것은?",
      [
       "스케줄링 정책",
       "최장 프리픽스 대응",
       "DHCP"
      ],
      "원문: 스케줄링 정책으로 전송할 datagram을 큐에서 선택."
     ],
     [
      "출력 포트에서 버퍼링이 필요한 경우는?",
      [
       "스위치 구조에서 datagram이 전송 속도 이상으로 도착할 때",
       "입력 링크가 끊겼을 때",
       "TTL이 남아 있을 때"
      ],
      "원문: 스위치 구조에서 데이터그램이 전송 속도 이상으로 도착하면 buffering 필요."
     ]
    ],
    "image": "pages/dc10b-23.jpg",
    "text": "출력 포트\n스위치\n구조\ndatagram\n버퍼\n큐잉\n\n\n링크 계층\n프로토콜\n( 송신 )\n라인 종단\n버퍼가 부족하면 datagram 이\n혼잡으로 인해 손실될 수 있다\n스위치 구조에서 데이터그램이 전송 속도 이상으로 도착하면 buffering\n필요\n스케줄링 정책 (scheduling discipline) 으로 전송할 datagram 을 큐에서\n선택한다\n우선순위 scheduling – 최고의 성능",
    "quiz": [
     "출력 포트에서 큐에서 전송할 다음 datagram을 고르는 것은?",
     [
      "스케줄링 정책",
      "최장 프리픽스 대응",
      "DHCP"
     ],
     "원문: 스케줄링 정책으로 전송할 datagram을 큐에서 선택."
    ]
   },
   {
    "page": 24,
    "title": "출력 포트 큐잉",
    "explanation": "여러 입력 포트의 패킷이 같은 출력 포트로 동시에 전달되면, 스위치에서의 도착 속도가 출력 링크 속도를 넘게 됩니다. 이때 출력 포트가 버퍼링하고, 출력 포트 버퍼가 넘치면 큐잉 지연과 손실이 발생합니다. 원문 그림은 세 패킷이 한 출력에 몰리고, 다음 패킷 타임에 하나만 링크로 나간 모습입니다.",
    "kind": "lesson",
    "lesson": {
     "core": [
      "원인: 여러 입력 포트의 패킷이 동일한 출력으로 전달.",
      "스위치로부터의 도착 속도 > 출력 링크 속도 → 버퍼링.",
      "출력 포트 버퍼가 넘치면 큐잉(지연)과 손실 발생!"
     ],
     "analogy": "세 진입로의 차가 한 출구 차선으로 몰리면 출구 앞에 줄이 생기고, 줄이 너무 길면 일부는 돌려보내지는 것과 같습니다.",
     "examples": [
      {
       "title": "그림 수치화",
       "code": "한 packet time에 출력 포트로 3개 도착, 링크는 1개씩 전송\n시간 1: 도착 3, 전송 1 → 큐 2\n시간 2: 도착 0, 전송 1 → 큐 1\n시간 3: 전송 1 → 큐 0\n버퍼가 1칸뿐이었다면 시간 1에 1개 손실",
       "lang": "",
       "codeLabel": "풀이",
       "out": "큐 길이 2",
       "note": "교재 그림을 시간 순으로 풀어 쓴 보충 예",
       "error": false,
       "outLabel": "답"
      }
     ],
     "steps": [
      "같은 출력 포트로 동시에 오는 패킷 수를 셉니다.",
      "출력 링크가 한 번에 보낼 수 있는 수와 비교합니다.",
      "남는 패킷은 버퍼에, 버퍼를 넘는 패킷은 손실입니다."
     ],
     "trap": [
      "스위치 구조가 아무리 빨라도(N배) 같은 출력으로 몰리면 출력 포트 큐잉은 생깁니다."
     ],
     "recap": "출력 포트 큐잉: 여러 입력이 한 출력에 몰려 도착 > 링크 속도 → 지연, 버퍼 넘치면 손실.",
     "source": "PDF 24쪽"
    },
    "quizzes": [
     [
      "출력 포트 큐잉이 생기는 원인은?",
      [
       "스위치로부터의 도착 속도가 출력 링크 속도를 넘을 때",
       "입력 포트가 TCAM을 쓸 때",
       "DHCP 임대가 끝날 때"
      ],
      "원문: 스위치로부터의 도착 속도가 출력 링크 속도를 넘으면 버퍼링."
     ],
     [
      "출력 포트 버퍼가 넘치면 생기는 일은?",
      [
       "큐잉 지연과 손실",
       "단편화",
       "HOL 차단 해소"
      ],
      "원문: 출력포트버퍼가 넘치면 큐잉(지연)과 손실 발생."
     ]
    ],
    "image": "pages/dc10b-24.jpg",
    "text": "출력 포트 큐잉\n스위치\n구조\n여러 입력 포트의 패킷이\n동일한 출력으로 전달\n스위치\n구조\n다음 패킷 타임\n 스위치로부터의 도착 속도가 출력 링크 속도를 넘으면\n버퍼링함\n 출력포트버퍼가 넘치면 큐잉 ( 지연 ) 과 손실발생 !",
    "quiz": [
     "출력 포트 큐잉이 생기는 원인은?",
     [
      "스위치로부터의 도착 속도가 출력 링크 속도를 넘을 때",
      "입력 포트가 TCAM을 쓸 때",
      "DHCP 임대가 끝날 때"
     ],
     "원문: 스위치로부터의 도착 속도가 출력 링크 속도를 넘으면 버퍼링."
    ]
   },
   {
    "page": 25,
    "title": "버퍼는 얼마나 필요한가?",
    "explanation": "RFC 3439의 경험적 규칙은 평균 RTT(250 msec)에 링크 용량 C를 곱한 만큼의 버퍼가 필요하다는 것입니다. 예를 들어 C = 10 Gbps 링크면 2.5 Gbit 버퍼가 필요합니다. 최근 연구는 N개의 flow가 있을 때 RTT·C / √N이면 충분하다고 봅니다.",
    "kind": "lesson",
    "lesson": {
     "core": [
      "RFC 3439 경험 규칙: 버퍼 = 평균 RTT(250 msec) × 링크 용량 C.",
      "예: C = 10 Gbps → 0.25 s × 10 Gbps = 2.5 Gbit.",
      "최근 연구: flow가 N개면 필요한 버퍼 = RTT·C / √N."
     ],
     "analogy": "물탱크 크기를 \"한 번 왕복하는 동안 흘러드는 물의 양\"으로 정하는 것입니다. 수도꼭지(flow)가 많으면 서로 들쭉날쭉한 게 상쇄되어 더 작은 탱크로도 됩니다.",
     "examples": [
      {
       "title": "경험 규칙 계산",
       "code": "RTT = 250 ms = 0.25 s, C = 10 Gbps\n버퍼 = 0.25 × 10 Gbit = 2.5 Gbit",
       "lang": "",
       "codeLabel": "풀이",
       "out": "2.5 Gbit",
       "note": "",
       "error": false,
       "outLabel": "답"
      },
      {
       "title": "flow가 많을 때",
       "code": "RTT·C = 2.5 Gbit, N = 10,000 flow\n√N = 100\n버퍼 = 2.5 Gbit / 100 = 25 Mbit",
       "lang": "",
       "codeLabel": "풀이",
       "out": "25 Mbit",
       "note": "N 값은 계산 연습용 보충 예",
       "error": false,
       "outLabel": "답"
      }
     ],
     "steps": [
      "RTT를 초 단위로 바꿉니다(250 ms = 0.25 s).",
      "링크 용량 C(bps)를 곱합니다.",
      "flow 수 N이 주어지면 √N으로 나눕니다."
     ],
     "trap": [
      "나누는 값은 N이 아니라 √N입니다.",
      "원문 예의 \"Gpbs\"는 Gbps의 오타입니다."
     ],
     "recap": "버퍼 ≈ RTT × C (예: 10 Gbps → 2.5 Gbit). flow N개면 RTT·C / √N.",
     "source": "PDF 25쪽"
    },
    "quizzes": [
     [
      "RFC 3439 규칙으로 RTT 250 msec, C = 10 Gbps 링크에 필요한 버퍼는?",
      [
       "2.5 Gbit",
       "25 Gbit",
       "250 Mbit"
      ],
      "0.25 s × 10 Gbps = 2.5 Gbit."
     ],
     [
      "최근 연구에 따른, flow가 N개일 때 필요한 버퍼 크기는?",
      [
       "RTT·C / √N",
       "RTT·C / N",
       "RTT·C × N"
      ],
      "원문 식: RTT·C를 √N으로 나눈 값."
     ],
     [
      "RTT 200 ms, C = 1 Gbps, N = 100 flow일 때 RTT·C/√N은?",
      [
       "20 Mbit",
       "2 Mbit",
       "200 Mbit"
      ],
      "0.2 × 1 Gbit = 200 Mbit, √100 = 10 → 20 Mbit."
     ]
    ],
    "review": {
     "original": "예 : C = 10 Gpbs 링크라면 , 2.5 Gbit 버퍼 필요",
     "checked": "Gpbs는 Gbps(gigabits per second)의 오타로 보입니다. 계산 0.25 s × 10 Gbps = 2.5 Gbit은 맞습니다.",
     "label": "원문 오타 의심",
     "ask": "필요하면 강의에서 확인하세요."
    },
    "image": "pages/dc10b-25.jpg",
    "text": "어느 정도의 버퍼가 필요 ?\n RFC 3439 에서 제시한 경험상 규칙 : 평균 RTT\n(250 msec) 곱하기 링크 용량 (C) 만큼의\n버퍼가 필요하다 .\n• 예 : C = 10 Gpbs 링크라면 , 2.5 Gbit 버퍼 필요\n 최근의 연구 : N 개의 flow 가 있을 때 , 필요한\n버퍼는\nRTT . C\nN",
    "quiz": [
     "RFC 3439 규칙으로 RTT 250 msec, C = 10 Gbps 링크에 필요한 버퍼는?",
     [
      "2.5 Gbit",
      "25 Gbit",
      "250 Mbit"
     ],
     "0.25 s × 10 Gbps = 2.5 Gbit."
    ]
   },
   {
    "page": 26,
    "title": "스케줄링 메커니즘과 FIFO",
    "explanation": "스케줄링은 링크로 보낼 다음 패킷을 고르는 것입니다. FIFO(first in first out) 스케줄링은 큐에 도착한 순서대로 전송합니다. 큐가 꽉 찬 상태에서 패킷이 도착하면 폐기 정책이 필요합니다: tail drop(새로 도착한 패킷을 버림), priority(우선순위로 버림), random(무작위로 골라 버림).",
    "kind": "lesson",
    "lesson": {
     "core": [
      "scheduling: 링크로 보낼 다음 패킷 선택.",
      "FIFO: 큐에 도착한 순서대로 전송.",
      "폐기 정책(큐가 꽉 찼을 때): tail drop — 새로 도착하는 패킷을 버림 / priority — 우선순위에 따라 버림 / random — 무작위로 선택해서 버림.",
      "그림: 패킷 도착 → 큐(대기 영역) → 링크(서버) → 패킷 출발."
     ],
     "analogy": "FIFO는 은행 번호표 순서대로 부르는 창구입니다. 대기실이 꽉 찼을 때 새로 온 손님을 돌려보내면 tail drop입니다.",
     "examples": [
      {
       "title": "tail drop 예",
       "code": "큐 크기 3, 큐: [1][2][3] (꽉 참)\n패킷 4 도착 → tail drop: 4를 버림\n전송 순서: 1, 2, 3",
       "lang": "",
       "codeLabel": "풀이",
       "out": "4 손실, 1→2→3 순 전송",
       "note": "",
       "error": false,
       "outLabel": "답"
      }
     ],
     "steps": [
      "도착한 패킷을 큐 끝에 넣습니다.",
      "링크가 비면 큐 맨 앞 패킷을 보냅니다.",
      "큐가 꽉 찼으면 폐기 정책에 따라 버릴 패킷을 고릅니다."
     ],
     "trap": [
      "tail drop은 \"새로 도착하는\" 패킷을 버립니다. 큐 맨 앞 패킷을 버리는 것이 아닙니다."
     ],
     "recap": "FIFO = 도착 순서대로. 큐가 차면 tail drop / priority / random으로 폐기.",
     "source": "PDF 26쪽"
    },
    "quizzes": [
     [
      "큐가 꽉 찼을 때 새로 도착하는 패킷을 버리는 폐기 정책은?",
      [
       "tail drop",
       "random",
       "priority"
      ],
      "원문: tail drop — 새로 도착하는 패킷을 버림."
     ],
     [
      "FIFO 스케줄링의 전송 순서는?",
      [
       "큐에 도착한 순서대로",
       "우선순위가 높은 순서",
       "클래스를 번갈아 가며"
      ],
      "원문: FIFO — 큐에 도착한 순서대로 전송."
     ]
    ],
    "image": "pages/dc10b-26.jpg",
    "text": "스케줄링 메커니즘\n scheduling: 링크로 보낼 다음 패킷을 선택하는 것\n FIFO (first in first out) scheduling: 큐에 도착한\n순서대로 전송\n• real-world example?\n• 폐기 정책 : 큐가 꽉 찼을 때 패킷이 도착하면 ?\n• tail drop: 새로 도착하는 패킷을 버림\n• priority: 우선순위에 의해 버림\n• random: 무작위로 선택해서 버림\n패킷 도착\n큐\n( 대기영역 )\n링크\n( 서버 )\n패킷 출발",
    "quiz": [
     "큐가 꽉 찼을 때 새로 도착하는 패킷을 버리는 폐기 정책은?",
     [
      "tail drop",
      "random",
      "priority"
     ],
     "원문: tail drop — 새로 도착하는 패킷을 버림."
    ]
   },
   {
    "page": 27,
    "title": "우선순위 스케줄링",
    "explanation": "Priority scheduling은 가장 우선순위가 높은 큐에 패킷이 있으면 그 패킷을 먼저 보내고, 같은 우선순위 안에서는 FIFO로 보냅니다. 패킷은 마킹이나 IP 출발지/목적지, 포트 번호 같은 헤더 정보로 여러 class로 분류됩니다. 원문 그림에서 빨간 패킷 1, 3, 4는 높은 우선순위, 녹색 패킷 2, 5는 낮은 우선순위이며 출발 순서는 1, 3, 2, 4, 5입니다.",
    "kind": "lesson",
    "lesson": {
     "core": [
      "가장 높은 우선순위 큐의 패킷을 먼저 전송, 같은 우선순위 안에서는 FIFO.",
      "여러 우선순위 class: 마킹이나 기타 헤더 정보(IP src/dest, port 번호 등)로 결정.",
      "그림: 도착 1, 2, 3, 4, 5 (빨강 1·3·4 높음, 녹색 2·5 낮음) → 출발 1, 3, 2, 4, 5.",
      "한 패킷 전송 중에는 끝까지 보낸다(그림에서 낮은 우선순위 2를 보내는 중에 높은 우선순위 4가 도착해도 2를 마침)."
     ],
     "analogy": "응급실은 중증 환자(높은 우선순위)를 먼저 보지만, 이미 진료 중인 환자를 중간에 멈추지는 않습니다.",
     "examples": [
      {
       "title": "그림 순서 따라가기",
       "code": "도착: 1(높음) → 2(낮음)·3(높음) → 4(높음) → 5(낮음)\n1 전송 중 2, 3 도착 → 1 끝: 높은 큐의 3 먼저\n3 끝: 높은 큐 빔 → 2 전송 시작\n2 전송 중 4(높음) 도착 → 2를 끝까지 보낸 뒤 4\n그다음 5\n출발: 1, 3, 2, 4, 5",
       "lang": "",
       "codeLabel": "풀이",
       "out": "1, 3, 2, 4, 5",
       "note": "",
       "error": false,
       "outLabel": "답"
      }
     ],
     "steps": [
      "헤더 정보로 패킷의 class(우선순위)를 정합니다.",
      "링크가 비면 가장 높은 우선순위 큐부터 봅니다.",
      "그 큐 안에서는 먼저 온 패킷부터 보냅니다."
     ],
     "trap": [
      "우선순위가 낮은 패킷은 높은 우선순위 패킷이 계속 오면 오래 기다릴 수 있습니다(교재 보충: starvation)."
     ],
     "recap": "Priority: 높은 우선순위 큐 먼저, 같은 우선순위는 FIFO. 그림 출발 순서 1, 3, 2, 4, 5.",
     "source": "PDF 27쪽"
    },
    "quizzes": [
     [
      "원문 우선순위 스케줄링 그림에서 패킷이 출발하는 순서는?",
      [
       "1, 3, 2, 4, 5",
       "1, 2, 3, 4, 5",
       "1, 3, 5, 2, 4"
      ],
      "1 다음 높은 우선순위 3, 높은 큐가 비어 2, 2 전송 중 도착한 높은 우선순위 4, 마지막 5."
     ],
     [
      "우선순위 스케줄링에서 같은 우선순위 안의 전송 순서는?",
      [
       "FIFO",
       "무작위",
       "가장 큰 패킷부터"
      ],
      "원문: 동일 우선순위 내에서는 FIFO."
     ]
    ],
    "image": "pages/dc10b-27.jpg",
    "text": "스케줄링 정책 : 우선순위\npriority scheduling:\n가장 우선순위가 높은\n큐의 패킷을 전송 (\n동일 우선순위\n내에서는 FIFO)\n 다른 우선순위의 다중\nclass\n• class 는 마킹이나\n기타 헤더 정보에 의해\n결정 ( 예 : IP\nsrc/dest, port 번호\n등)\n• real world\nexample?\n높은 우선순위 큐\n( 대기영역 )\n도착\n출발\n분류\n낮은 우선순위 큐\n( 대기영역 )\n링크\n( 서버 )\n2\n도착\n서비스되\n는 패킷 1\n5\n4\n1 3\n4\n2\n3\n5\n출발\n1\n3\n2\n4\n5",
    "quiz": [
     "원문 우선순위 스케줄링 그림에서 패킷이 출발하는 순서는?",
     [
      "1, 3, 2, 4, 5",
      "1, 2, 3, 4, 5",
      "1, 3, 5, 2, 4"
     ],
     "1 다음 높은 우선순위 3, 높은 큐가 비어 2, 2 전송 중 도착한 높은 우선순위 4, 마지막 5."
    ]
   },
   {
    "page": 28,
    "title": "Round Robin(RR) 스케줄링",
    "explanation": "Round Robin 스케줄링은 여러 class 큐를 순환적으로 돌면서, 각 class에서 패킷이 있으면 하나씩 전송합니다. 원문 그림에서 빨간 class는 1, 2, 4, 녹색 class는 3, 5이며, 두 class를 번갈아 하나씩 보내 출발 순서는 1, 3, 2, 4, 5가 됩니다.",
    "kind": "lesson",
    "lesson": {
     "core": [
      "다중 class.",
      "순환적으로 class 큐들을 스캔하며, 각 class에서 패킷을 (있으면) 하나씩 전송.",
      "그림: 빨간 class 1·2·4, 녹색 class 3·5 → 출발 1(빨강), 3(녹색), 2(빨강), 4(빨강, 녹색 큐가 비어 있음), 5(녹색)."
     ],
     "analogy": "여러 반 학생이 한 명씩 돌아가며 발표하는 것과 같습니다. 어느 반에 학생이 없으면 그 반은 건너뜁니다.",
     "examples": [
      {
       "title": "그림 순서 따라가기",
       "code": "빨간 class: 1, 2, 4   녹색 class: 3, 5\n빨강 차례: 1 → 녹색 차례: 3 → 빨강: 2 → 녹색: 큐 빔(건너뜀) → 빨강: 4\n→ 녹색: 5 (나중에 도착)\n출발: 1, 3, 2, 4, 5",
       "lang": "",
       "codeLabel": "풀이",
       "out": "1, 3, 2, 4, 5",
       "note": "",
       "error": false,
       "outLabel": "답"
      }
     ],
     "steps": [
      "class별로 큐를 나눕니다.",
      "정해진 순서로 큐를 하나씩 방문합니다.",
      "방문한 큐에 패킷이 있으면 하나만 보내고 다음 큐로 넘어갑니다."
     ],
     "trap": [
      "RR은 우선순위를 두지 않고 class마다 공평하게 한 번씩 기회를 줍니다.",
      "비어 있는 큐는 건너뜁니다(차례를 낭비하지 않음)."
     ],
     "recap": "RR: class 큐를 돌아가며 각각 하나씩 전송.",
     "source": "PDF 28쪽"
    },
    "quizzes": [
     [
      "Round Robin 스케줄링의 동작은?",
      [
       "class 큐들을 순환하며 각 class에서 패킷을 하나씩 전송",
       "항상 가장 높은 우선순위 큐부터 전송",
       "도착 순서대로만 전송"
      ],
      "원문: 순환적으로 class queue들을 스캔해서, 각 클래스에서 패킷을 (있으면) 하나씩 전송."
     ],
     [
      "class A 큐에 a1, a2, class B 큐에 b1, b2가 처음부터 모두 있고 A부터 시작하면 RR 전송 순서는?",
      [
       "a1, b1, a2, b2",
       "a1, a2, b1, b2",
       "b1, b2, a1, a2"
      ],
      "한 class에서 하나씩 번갈아 보냅니다."
     ]
    ],
    "image": "pages/dc10b-28.jpg",
    "text": "스케줄링 정책 : still more\nRound Robin (RR) scheduling:\n 다중 class\n 순환적으로 class queue 들을 스캔해서 , 각 클래스에서 패킷을 ( 있으면 ) 하나씩 전송한다\n2\n도착\n서비스되\n는 패킷 1\n5\n4\n1 3\n2\n3\n4\n5\n출발\n1\n3\n2\n4\n5",
    "quiz": [
     "Round Robin 스케줄링의 동작은?",
     [
      "class 큐들을 순환하며 각 class에서 패킷을 하나씩 전송",
      "항상 가장 높은 우선순위 큐부터 전송",
      "도착 순서대로만 전송"
     ],
     "원문: 순환적으로 class queue들을 스캔해서, 각 클래스에서 패킷을 (있으면) 하나씩 전송."
    ]
   },
   {
    "page": 29,
    "title": "Weighted Fair Queuing(WFQ)",
    "explanation": "WFQ는 일반화된 Round Robin입니다. 각 class는 사이클마다 자기 가중치를 감안한 양의 서비스를 받습니다. 가중치가 큰 class일수록 링크 대역폭을 더 많이 나눠 받습니다.",
    "kind": "lesson",
    "lesson": {
     "core": [
      "WFQ = 일반화된 Round Robin.",
      "각 class는 각 사이클에 가중치(weight)를 감안한 서비스를 받는다.",
      "교재 보충: class i의 가중치가 w_i이면 링크 용량 R 중 w_i / Σw_j 비율을 보장받는다(Kurose 교재 4.2절)."
     ],
     "analogy": "조별 발표 시간을 조원 수(가중치)에 비례해 나눠 주는 것입니다. 조원이 많은 조는 한 바퀴에 더 오래 발표합니다.",
     "examples": [
      {
       "title": "가중치로 나누기",
       "code": "링크 R = 10 Mbps, class 가중치 A:B:C = 1:2:2\nA 몫 = 1/5 × 10 = 2 Mbps\nB 몫 = 2/5 × 10 = 4 Mbps\nC 몫 = 2/5 × 10 = 4 Mbps",
       "lang": "",
       "codeLabel": "풀이",
       "out": "A 2, B 4, C 4 Mbps",
       "note": "비율 공식은 교재(Kurose) 보충, 수치는 예",
       "error": false,
       "outLabel": "답"
      }
     ],
     "steps": [
      "class마다 가중치를 정합니다.",
      "한 사이클 동안 각 class가 받을 서비스 양을 가중치에 비례해 정합니다.",
      "사이클을 반복하며 큐를 돌아갑니다."
     ],
     "trap": [
      "가중치가 모두 같으면 WFQ는 보통의 Round Robin과 같은 효과입니다."
     ],
     "recap": "WFQ: 가중치를 반영한 Round Robin. 가중치 비율만큼 대역폭을 나눠 받는다.",
     "source": "PDF 29쪽"
    },
    "quizzes": [
     [
      "WFQ를 원문은 무엇의 일반화라고 설명하는가?",
      [
       "Round Robin",
       "FIFO",
       "tail drop"
      ],
      "원문: Weighted Fair Queuing — 일반화된 Round Robin."
     ],
     [
      "가중치 1:3인 두 class가 10 Mbps 링크를 WFQ로 나누면 가중치 3인 class의 몫은?",
      [
       "7.5 Mbps",
       "3 Mbps",
       "5 Mbps"
      ],
      "3/(1+3) × 10 = 7.5 Mbps."
     ]
    ],
    "image": "pages/dc10b-29.jpg",
    "text": "스케줄링 정책 : still more\nWeighted Fair Queuing (WFQ):\n 일반화된 Round Robin\n 각 class 는 각 사이클에 가중치를 감안한\n서비스를 받는다",
    "quiz": [
     "WFQ를 원문은 무엇의 일반화라고 설명하는가?",
     [
      "Round Robin",
      "FIFO",
      "tail drop"
     ],
     "원문: Weighted Fair Queuing — 일반화된 Round Robin."
    ]
   },
   {
    "page": 30,
    "title": "4장 개요 · 4.3 IP",
    "explanation": "차례 쪽입니다. 이제 4.3 IP: datagram 형식, 단편화, IPv4 주소 체계, 네트워크 주소 변환(NAT), IPv6를 봅니다.",
    "kind": "structure",
    "role": "목차",
    "image": "pages/dc10b-30.jpg",
    "text": "Chapter 4: 개요\n4.1 Overview of Network\nlayer\n• data plane\n• control plane\n4.2 What’s inside a router\n4.3 IP: Internet Protocol\n• datagram 형식\n• 단편화\n(fragmentation)\n• IPv4 주소체계\n• 네트워크 주소 변환\n(NAT)\n• IPv6\n4.4 Generalized Forward\nand SDN\n• match\n• action\n• OpenFlow\nexamples of matchplus-action in action",
    "quiz": null
   },
   {
    "page": 31,
    "title": "인터넷 네트워크 계층의 구성",
    "explanation": "호스트와 라우터의 네트워크 계층은 세 부분으로 이루어집니다. IP 프로토콜(주소 개념, datagram 형식, 패킷 처리 규칙), 라우팅 프로토콜(경로 선택: RIP, OSPF, BGP → forwarding table), ICMP 프로토콜(오류 보고, 라우터 \"signaling\")입니다. 위로는 트랜스포트 계층(TCP, UDP), 아래로는 링크·물리 계층이 있습니다.",
    "kind": "lesson",
    "lesson": {
     "core": [
      "IP 프로토콜: 주소 개념, datagram 형식, 패킷 처리 개념.",
      "라우팅 프로토콜: 경로 선택 — RIP, OSPF, BGP. 결과가 forwarding table.",
      "ICMP 프로토콜: 오류 보고, 라우터 \"signaling\".",
      "위: 트랜스포트 계층(TCP, UDP), 아래: 링크 계층, 물리 계층."
     ],
     "analogy": "도로 체계에 비유하면 IP는 주소 표기법과 차량 규격, 라우팅 프로토콜은 지도 제작, ICMP는 \"이 길 막혔음\" 같은 안내 방송입니다.",
     "examples": [
      {
       "title": "누가 무엇을?",
       "code": "\"이 패킷의 목적지 주소 형식은?\"          → IP\n\"목적지 B로 가는 최선의 경로는?\"        → 라우팅 프로토콜(RIP/OSPF/BGP)\n\"목적지에 도달할 수 없다는 오류 알림\"   → ICMP",
       "lang": "",
       "codeLabel": "풀이",
       "out": "세 구성 요소를 역할로 구분",
       "note": "",
       "error": false,
       "outLabel": "답"
      }
     ],
     "steps": [
      "질문이 주소·형식·처리 규칙이면 IP.",
      "경로 선택이면 라우팅 프로토콜.",
      "오류 보고나 라우터 간 신호면 ICMP."
     ],
     "trap": [
      "RIP, OSPF, BGP는 IP가 아니라 라우팅 프로토콜입니다. 이들이 만든 결과가 forwarding table에 들어갑니다."
     ],
     "recap": "인터넷 네트워크 계층 = IP(주소·형식) + 라우팅 프로토콜(RIP/OSPF/BGP) + ICMP(오류 보고).",
     "source": "PDF 31쪽"
    },
    "quizzes": [
     [
      "원문에서 경로 선택을 담당하는 라우팅 프로토콜의 예가 아닌 것은?",
      [
       "ICMP",
       "RIP",
       "OSPF",
       "BGP"
      ],
      "ICMP는 오류 보고·라우터 signaling용 프로토콜입니다."
     ],
     [
      "네트워크 계층에서 오류 보고를 담당하는 프로토콜은?",
      [
       "ICMP",
       "IP",
       "BGP"
      ],
      "원문: ICMP 프로토콜 — 오류 보고, router \"signaling\"."
     ]
    ],
    "image": "pages/dc10b-31.jpg",
    "text": "인터넷 네트워크 계층\n호스트와 라우터의 네트워크 계층 기능 :\n트랜스포트 계층 : TCP, UDP\nIP 프로토콜\n라우팅 프로토콜\n네트워크\n계층\n• 주소 개념\n• datagram 형식\n• 패킷 처리 개념\n• 경로 선택\n• RIP, OSPF, BGP\nforwarding\ntable\nICMP 프로토콜\n• 오류 보고\n• router “signaling”\n링크 계층\n물리 계층",
    "quiz": [
     "원문에서 경로 선택을 담당하는 라우팅 프로토콜의 예가 아닌 것은?",
     [
      "ICMP",
      "RIP",
      "OSPF",
      "BGP"
     ],
     "ICMP는 오류 보고·라우터 signaling용 프로토콜입니다."
    ]
   },
   {
    "page": 32,
    "title": "IP datagram 형식",
    "explanation": "IPv4 datagram 헤더는 32비트 단위로 그립니다. 첫 줄은 버전(ver), 헤더 길이(head. len, bytes), 서비스 타입(데이터 \"타입\"), 전체 datagram 길이(bytes)입니다. 둘째 줄은 단편화·재결합에 쓰는 16-bit identifier, flags, fragment offset, 셋째 줄은 time to live(남은 최대 hop 수, 라우터마다 감소), upper layer(payload를 넘길 상위 프로토콜), header checksum입니다. 그 뒤로 32비트 출발지·목적지 IP 주소, 옵션(예: 타임스탬프, 경로 기록, 경유할 라우터 목록), 데이터(주로 TCP 또는 UDP segment)가 옵니다.",
    "kind": "lesson",
    "lesson": {
     "core": [
      "1행: ver | head. len | type of service | length(전체 datagram 길이, bytes).",
      "2행: 16-bit identifier | flgs | fragment offset — 단편화·재결합용.",
      "3행: time to live(각 라우터에서 감소하는 남은 hop 수) | upper layer | header checksum.",
      "32 bit 출발지 IP 주소, 32 bit 목적지 IP 주소, 옵션(가변), 데이터(가변, 주로 TCP/UDP segment).",
      "오버헤드: TCP 20 bytes + IP 20 bytes = 40 bytes + 응용 계층 오버헤드."
     ],
     "analogy": "택배 송장에 비유하면 버전·길이는 송장 양식 정보, TTL은 \"환승 몇 번까지 허용\", upper layer는 \"받는 사람 부서\", 주소 두 개는 보내는·받는 사람 주소입니다.",
     "examples": [
      {
       "title": "오버헤드 계산",
       "code": "TCP 헤더 20 bytes + IP 헤더 20 bytes(옵션 없음) = 40 bytes\n응용 데이터 1,000 bytes를 보내면 datagram 길이 = 1,040 bytes\n헤더 비율 = 40 / 1,040 ≈ 3.8%",
       "lang": "",
       "codeLabel": "풀이",
       "out": "40 bytes",
       "note": "",
       "error": false,
       "outLabel": "답"
      },
      {
       "title": "TTL 감소",
       "code": "TTL = 3으로 출발\n라우터 1 통과: 2 → 라우터 2: 1 → 라우터 3: 0 → 버림",
       "lang": "",
       "codeLabel": "풀이",
       "out": "무한히 떠도는 datagram 방지",
       "note": "TTL 0에서 버리는 동작은 교재 보충",
       "error": false,
       "outLabel": "답"
      }
     ],
     "steps": [
      "헤더를 32비트(4바이트) 줄 단위로 읽습니다.",
      "단편화 관련 필드(identifier, flags, offset)를 한 묶음으로 기억합니다.",
      "라우터가 바꾸는 필드(TTL, 그래서 checksum도)를 구분합니다."
     ],
     "trap": [
      "length는 헤더가 아니라 전체 datagram 길이(바이트)입니다.",
      "upper layer 필드는 IP 버전이 아니라 payload를 넘길 상위 프로토콜(TCP/UDP 등)을 나타냅니다."
     ],
     "recap": "IP 헤더: 버전·길이·TOS / 단편화 3필드 / TTL·상위 프로토콜·checksum / 출발지·목적지 주소 / 옵션. TCP+IP 오버헤드 40 bytes.",
     "source": "PDF 32쪽"
    },
    "quizzes": [
     [
      "각 라우터를 지날 때마다 감소하는 IP 헤더 필드는?",
      [
       "time to live",
       "length",
       "16-bit identifier"
      ],
      "원문: 남아있는 최대 hop 수(각 라우터에서 감소)."
     ],
     [
      "원문에 따르면 TCP와 IP 헤더를 합친 오버헤드는?",
      [
       "40 bytes",
       "20 bytes",
       "60 bytes"
      ],
      "TCP 20 bytes + IP 20 bytes = 40 bytes(+ 응용 계층 오버헤드)."
     ],
     [
      "단편화와 재결합에 쓰이는 필드 묶음은?",
      [
       "16-bit identifier, flags, fragment offset",
       "ver, head. len, type of service",
       "TTL, upper layer, checksum"
      ],
      "원문 그림: 단편화/재결합을 위해 사용."
     ]
    ],
    "image": "pages/dc10b-32.jpg",
    "text": "IP datagram 형식\nIP 프로토콜 버전\n헤더길이 (bytes)\n데이터 “타입”\n남아있는 최대 hop 수\n( 각 라우터에서 감소 )\npayload 를 전달할\n상위 계층 프로토콜\n오버헤드는 ?\n\n\n\nTCP 의 20 bytes\nIP 의 20 bytes\n= 40 bytes + 응용\n계층의 오버헤드\n32 bits\ntype of\nver head.\nlen service\n전체 데이터그램\n길이 (bytes)\nlength\nfragment\n16-bit identifier flgs\noffset\nupper\ntime to\nheader\nlayer\nlive\nchecksum\n32 bit 출발지 IP 주소\n단편화 / 재결합\n을 위해 사용\n32 bit 목적지 IP 주소\n옵션\n데이터\n( 가변 길이 ,\n주로 TCP 또는\nUDP segment)\n예 : 타임스탬프 ,\n거쳐간 경로 기록 ,\n경유할 라우터 목록",
    "quiz": [
     "각 라우터를 지날 때마다 감소하는 IP 헤더 필드는?",
     [
      "time to live",
      "length",
      "16-bit identifier"
     ],
     "원문: 남아있는 최대 hop 수(각 라우터에서 감소)."
    ]
   },
   {
    "page": 33,
    "title": "IP 단편화와 재결합",
    "explanation": "네트워크 링크마다 MTU(max transfer size), 즉 frame의 최대 크기가 있고 링크 종류에 따라 다릅니다. 큰 IP datagram은 네트워크 안에서 여러 개로 쪼개지고(단편화), 최종 목적지에서 재결합됩니다. 관련 조각을 식별하고 순서를 맞추는 데 IP 헤더 비트들(identifier, flags, offset)을 씁니다.",
    "kind": "lesson",
    "lesson": {
     "core": [
      "MTU: 링크가 운반할 수 있는 frame의 최대 크기, 링크 종류마다 다름.",
      "단편화: 큰 datagram 하나 → 작은 datagram 여러 개(네트워크 내에서).",
      "재결합: 최종 목적지에서만 한다.",
      "IP 헤더 비트(identifier, flags, offset)로 관련 조각 식별·순서 맞춤."
     ],
     "analogy": "큰 가구를 좁은 엘리베이터(MTU)에 맞게 분해해 옮기고, 조립은 새집(최종 목적지)에서만 하는 것과 같습니다. 각 부품에 같은 주문번호(ID)와 위치 번호(offset)를 붙입니다.",
     "examples": [
      {
       "title": "조각을 맞추는 정보",
       "code": "조각 1: ID=x, flag=1(뒤에 더 있음), offset=0\n조각 2: ID=x, flag=1, offset=185\n조각 3: ID=x, flag=0(마지막), offset=370\n→ ID가 같으면 같은 datagram, offset으로 위치, flag=0이 끝",
       "lang": "",
       "codeLabel": "풀이",
       "out": "다음 쪽 예와 같은 값",
       "note": "",
       "error": false,
       "outLabel": "답"
      }
     ],
     "steps": [
      "링크의 MTU보다 datagram이 크면 단편화합니다.",
      "조각마다 원래 datagram의 ID를 그대로 넣습니다.",
      "조각마다 데이터 위치(offset)와 뒤에 조각이 더 있는지(flag)를 표시합니다.",
      "최종 목적지가 ID별로 모아 offset 순으로 재결합합니다."
     ],
     "trap": [
      "재결합은 중간 라우터가 아니라 최종 목적지에서 합니다(원문: 최종 목적지에서 \"재결합\"된다)."
     ],
     "recap": "MTU보다 큰 datagram은 쪼개지고(단편화), ID·flag·offset으로 최종 목적지에서 재결합.",
     "source": "PDF 33쪽"
    },
    "quizzes": [
     [
      "IP 단편화된 조각들을 재결합하는 곳은?",
      [
       "최종 목적지",
       "첫 번째 라우터",
       "단편화를 한 라우터"
      ],
      "원문: 최종 목적지에서 \"재결합\"된다."
     ],
     [
      "링크가 운반할 수 있는 frame의 최대 크기를 나타내는 용어는?",
      [
       "MTU",
       "TTL",
       "RTT"
      ],
      "원문: MTU(max transfer size), 즉 frame의 최대크기."
     ]
    ],
    "image": "pages/dc10b-33.jpg",
    "text": "IP 단편화와 재결합\n단편화 :\n입력 : 하나의 큰 datagram\n출력 : 세개의 작은 datagram\n…\n재결합\n…\n 네트워크 링크에는 MTU\n(max transfer size), 즉\nframe 의 최대크기가 존재\n• 링크 종류에 따라 MTU\n도 다르다\n 큰 IP datagram 은\n네트워크 내에서 쪼개진다 (\n단편화 )\n• 한 datagram 이\n여러개로\n• 최종 목적지에서 “재결합\n”된다\n• IP 헤더의 비트들을\n이용해 관련조각들을\n식별하고 순서를 맞춤",
    "quiz": [
     "IP 단편화된 조각들을 재결합하는 곳은?",
     [
      "최종 목적지",
      "첫 번째 라우터",
      "단편화를 한 라우터"
     ],
     "원문: 최종 목적지에서 \"재결합\"된다."
    ]
   },
   {
    "page": 34,
    "title": "단편화 계산 예: 4000바이트 datagram, MTU 1500",
    "explanation": "4000바이트 datagram(헤더 20바이트 포함)을 MTU 1500바이트 링크로 보내면 세 조각이 됩니다. 각 조각의 데이터 필드에는 최대 1480바이트(1500 − 헤더 20)가 들어가고, offset은 8바이트 단위라 1480/8 = 185씩 증가합니다. 결과: (length 1500, flag 1, offset 0), (1500, 1, 185), (1040, 0, 370).",
    "kind": "lesson",
    "lesson": {
     "core": [
      "원래: length = 4000, ID = x, fragflag = 0, offset = 0 → 데이터 3980바이트.",
      "조각 1: length 1500, ID x, flag 1, offset 0 (데이터 1480).",
      "조각 2: length 1500, ID x, flag 1, offset 185 (= 1480/8).",
      "조각 3: length 1040, ID x, flag 0, offset 370 (데이터 1020 + 헤더 20).",
      "offset은 8바이트 단위, flag 1 = 뒤에 조각이 더 있음, flag 0 = 마지막."
     ],
     "analogy": "긴 기차(datagram)를 플랫폼 길이(MTU)에 맞게 나누면서 칸마다 \"몇 번째 칸부터인지\"를 8칸 단위 번호로 적는 것입니다.",
     "examples": [
      {
       "title": "직접 계산",
       "code": "데이터 = 4000 − 20 = 3980 bytes\n조각당 데이터 최대 = 1500 − 20 = 1480 bytes (8의 배수 ✔)\n조각 1: 데이터 0~1479      → offset 0/8 = 0,     length 1500, flag 1\n조각 2: 데이터 1480~2959   → offset 1480/8 = 185, length 1500, flag 1\n조각 3: 데이터 2960~3979   → offset 2960/8 = 370, 데이터 1020 → length 1040, flag 0",
       "lang": "",
       "codeLabel": "풀이",
       "out": "(1500,1,0) (1500,1,185) (1040,0,370)",
       "note": "",
       "error": false,
       "outLabel": "답"
      },
      {
       "title": "검산",
       "code": "데이터 합 1480 + 1480 + 1020 = 3980 = 4000 − 20 ✔",
       "lang": "",
       "codeLabel": "풀이",
       "out": "",
       "note": "",
       "error": false
      }
     ],
     "steps": [
      "원래 데이터 크기 = 전체 길이 − IP 헤더 20.",
      "조각당 데이터 = MTU − 20 (8의 배수가 되게).",
      "조각 수와 마지막 조각 데이터를 구합니다.",
      "offset = (그 조각 데이터의 시작 바이트) / 8, 마지막 조각만 flag 0."
     ],
     "trap": [
      "length에는 각 조각의 IP 헤더 20바이트가 포함됩니다(마지막 조각 1040 = 1020 + 20).",
      "offset은 바이트 수가 아니라 8바이트 단위입니다. 1480이 아니라 185입니다."
     ],
     "recap": "조각 데이터 = MTU − 20, offset = 시작 바이트/8, 마지막 조각만 flag 0. 예: (1500,1,0)(1500,1,185)(1040,0,370).",
     "source": "PDF 34쪽"
    },
    "quizzes": [
     [
      "원문 예에서 두 번째 조각의 offset 값은?",
      [
       "185",
       "1480",
       "1500"
      ],
      "offset은 8바이트 단위: 1480/8 = 185."
     ],
     [
      "원문 예에서 마지막 조각의 length는?",
      [
       "1040",
       "1020",
       "1000"
      ],
      "데이터 1020 + 헤더 20 = 1040."
     ],
     [
      "2000바이트 datagram(헤더 20)을 MTU 1500 링크로 보낼 때 두 번째 조각의 offset은?",
      [
       "185",
       "370",
       "1480"
      ],
      "첫 조각 데이터 1480 → 두 번째 조각은 1480바이트부터 → 1480/8 = 185."
     ]
    ],
    "image": "pages/dc10b-34.jpg",
    "text": "IP 단편화와 재결합\nlength ID fragflag\n=4000 =x\n=0\n예:\n\n\n4000 바이트\ndatagram\nMTU = 1500 bytes\noffset\n=0\n하나의 큰 datagram 이\n여러 개의 작은 datagram 들로 됨\n데이터 필드에는\n1480 바이트\nlength ID fragflag\n=1500 =x\n=1\noffset\n=0\noffset =\n1480/8\nlength ID fragflag\n=1500 =x\n=1\noffset\n=185\nlength ID fragflag\n=1040 =x\n=0\noffset\n=370",
    "quiz": [
     "원문 예에서 두 번째 조각의 offset 값은?",
     [
      "185",
      "1480",
      "1500"
     ],
     "offset은 8바이트 단위: 1480/8 = 185."
    ]
   },
   {
    "page": 35,
    "title": "4장 개요 · IPv4 주소 체계",
    "explanation": "차례 쪽입니다. 이제 IPv4 주소 체계(인터페이스, 서브넷, 클래스, CIDR, DHCP, 주소 블록)를 봅니다.",
    "kind": "structure",
    "role": "목차",
    "image": "pages/dc10b-35.jpg",
    "text": "Chapter 4: 개요\n4.1 Overview of Network 4.4 Generalized Forward\nlayer\nand SDN\n• data plane\n• match\n• control plane\n• action\n• OpenFlow\n4.2 What’s inside a router\nexamples of match4.3 IP: Internet Protocol\nplus-action in action\n• datagram format\n• fragmentation\n• IPv4 주소 체계\n• network address\ntranslation\n• IPv6",
    "quiz": null
   },
   {
    "page": 36,
    "title": "IP 주소와 인터페이스",
    "explanation": "IP 주소는 호스트나 라우터의 \"인터페이스\"를 위한 32비트 식별값입니다. 인터페이스는 호스트/라우터와 물리 링크 사이의 연결입니다. 라우터는 보통 인터페이스가 여러 개이고, 호스트는 한두 개(예: 유선 Ethernet, 무선 802.11)입니다. IP 주소는 장치가 아니라 각 인터페이스에 대응됩니다. 223.1.1.1은 2진수로 11011111 00000001 00000001 00000001입니다.",
    "kind": "lesson",
    "lesson": {
     "core": [
      "IP 주소: 호스트·라우터 인터페이스를 위한 32-bit 식별값.",
      "인터페이스: 호스트/라우터와 물리 링크 사이의 연결.",
      "라우터는 보통 여러 인터페이스, 호스트는 한두 개(유선 Ethernet, 무선 802.11).",
      "IP 주소는 각 인터페이스에 대응된다.",
      "표기: 점으로 구분한 10진수(dotted decimal) — 223.1.1.1 = 11011111 00000001 00000001 00000001."
     ],
     "analogy": "집(장치)이 아니라 현관문(인터페이스)마다 문패가 붙는 것과 같습니다. 문이 셋인 건물(라우터)은 문패도 셋입니다.",
     "examples": [
      {
       "title": "10진수 ↔ 2진수",
       "code": "223 = 128+64+16+8+4+2+1 = 11011111\n1 = 00000001\n223.1.1.1 = 11011111 00000001 00000001 00000001",
       "lang": "",
       "codeLabel": "풀이",
       "out": "32비트",
       "note": "",
       "error": false,
       "outLabel": "답"
      },
      {
       "title": "주소 개수",
       "code": "그림의 라우터 인터페이스: 223.1.1.4, 223.1.2.9, 223.1.3.27 → 라우터 하나에 IP 주소 3개",
       "lang": "",
       "codeLabel": "풀이",
       "out": "3개",
       "note": "",
       "error": false,
       "outLabel": "답"
      }
     ],
     "steps": [
      "장치마다가 아니라 인터페이스마다 주소를 셉니다.",
      "각 바이트를 8비트 2진수로 바꿔 32비트를 만듭니다."
     ],
     "trap": [
      "라우터 하나에 IP 주소가 하나라고 생각하면 틀립니다. 인터페이스마다 다른 주소입니다."
     ],
     "recap": "IP 주소 = 인터페이스마다 붙는 32비트 값. 라우터는 여러 개, 호스트는 한두 개.",
     "source": "PDF 36쪽"
    },
    "quizzes": [
     [
      "IP 주소가 대응되는 대상은?",
      [
       "각 인터페이스",
       "각 장치(호스트·라우터) 하나에 하나",
       "각 응용 프로세스"
      ],
      "원문: IP 주소는 각 인터페이스에 대응됨."
     ],
     [
      "223.1.1.1의 첫 바이트 223을 2진수로 쓰면?",
      [
       "11011111",
       "11011011",
       "11110111"
      ],
      "128+64+16+8+4+2+1 = 223."
     ]
    ],
    "image": "pages/dc10b-36.jpg",
    "text": "IP 주소 체계 : 개요\n IP 주소 : 호스트 ,\n223.1.1.1\n라우터의 인터페이스를\n위한 32-bit 식별값 223.1.1.2\n interface: 호스트 /\n라우터와 물리 링크 간의\n223.1.1.3\n연결\n223.1.2.1\n223.1.1.4\n223.1.3.27\n223.1.2.2\n• 라우터는 보통 복수의\n인터페이스 보유\n• 호스트는 한개 또는 두 개의\n인터페이스 보유 ( 예 :\n유선 Ethernet, 무선\n802.11)\n IP 주소는 각\n인터페이스에 대응됨\n223.1.2.9\n223.1.3.1\n223.1.3.2\n223.1.1.1 = 11011111 00000001 00000001 00000001\n223\n1\n1\n1",
    "quiz": [
     "IP 주소가 대응되는 대상은?",
     [
      "각 인터페이스",
      "각 장치(호스트·라우터) 하나에 하나",
      "각 응용 프로세스"
     ],
     "원문: IP 주소는 각 인터페이스에 대응됨."
    ]
   },
   {
    "page": 37,
    "title": "인터페이스는 실제로 어떻게 연결되나?",
    "explanation": "같은 그림에서 인터페이스들이 실제로 어떻게 연결되는지 묻습니다. 답은 5, 6장(링크 계층)에서 배웁니다: 유선 Ethernet 인터페이스는 Ethernet switch로, 무선 WiFi 인터페이스는 WiFi base station으로 연결됩니다. 지금은 한 인터페이스가 라우터 없이 다른 인터페이스와 어떻게 연결되는지 걱정하지 않아도 됩니다.",
    "kind": "lesson",
    "lesson": {
     "core": [
      "유선 Ethernet 인터페이스 → Ethernet switch로 연결.",
      "무선 WiFi 인터페이스 → WiFi base station으로 연결.",
      "세부 연결 방법은 5·6장(링크 계층)에서 다룸 — 지금은 몰라도 됨."
     ],
     "analogy": "아파트 동(서브넷) 안의 집들이 복도(스위치)나 공용 와이파이(base station)로 이어져 있다는 것만 알면 되고, 복도 구조는 다음 장에서 봅니다.",
     "examples": [
      {
       "title": "그림 속 연결",
       "code": "223.1.1.1, 223.1.1.2, 223.1.1.3, 223.1.1.4 ─ Ethernet switch ─ (같은 링크)\n223.1.2.1, 223.1.2.2, 223.1.2.9 ─ WiFi base station ─ (같은 무선망)",
       "lang": "",
       "codeLabel": "풀이",
       "out": "라우터 없이 서로 닿는 묶음 = 다음 쪽의 서브넷",
       "note": "",
       "error": false,
       "outLabel": "답"
      }
     ],
     "steps": [
      "유선이면 스위치, 무선이면 base station을 떠올립니다.",
      "그 장치로 이어진 인터페이스들은 라우터 없이 서로 닿습니다."
     ],
     "trap": [
      "스위치나 base station은 라우터가 아닙니다. 라우터 없이 연결된다는 점이 다음 쪽 서브넷 정의와 이어집니다."
     ],
     "recap": "유선 인터페이스는 Ethernet 스위치, 무선은 WiFi base station으로 연결(자세한 건 링크 계층 장).",
     "source": "PDF 37쪽"
    },
    "quizzes": [
     [
      "원문에서 무선 WiFi 인터페이스가 연결되는 장치는?",
      [
       "WiFi base station",
       "Ethernet switch",
       "DNS server"
      ],
      "원문: WiFi base station으로 연결되는 무선 WiFi 인터페이스."
     ],
     [
      "인터페이스 간 실제 연결 방법은 몇 장에서 공부한다고 했는가?",
      [
       "5, 6장",
       "2장",
       "8장"
      ],
      "원문: A: 5,6장에서 공부함."
     ]
    ],
    "image": "pages/dc10b-37.jpg",
    "text": "IP 주소 체계 : 개요\nQ: 실제\n223.1.1.1\n인터페이스들은 어떻게\n223.1.1.2\n연결되는가 ?\nA: 5,6 장에서 공부함 .\n223.1.2.1\n223.1.1.4\n223.1.1.3\n223.1.2.9\n223.1.3.27\n223.1.2.2\nA: Ethernet switch 로 연결되는\n유선 Ethernet 인터페이스\n223.1.3.1\n223.1.3.2\n일단은 : 한 인터페이스가 다른\n인터페이스와 ( 라우터의 도움\n없이 ) 어떻게 연결되는지 걱정할\n필요 없음\nA: WiFi base station 으로 연결되는\n무선 WiFi 인터페이스",
    "quiz": [
     "원문에서 무선 WiFi 인터페이스가 연결되는 장치는?",
     [
      "WiFi base station",
      "Ethernet switch",
      "DNS server"
     ],
     "원문: WiFi base station으로 연결되는 무선 WiFi 인터페이스."
    ]
   },
   {
    "page": 38,
    "title": "서브넷(Subnet)",
    "explanation": "IP 주소는 subnet 부분(상위 비트)과 host 부분(하위 비트)으로 나뉩니다. subnet은 IP 주소의 subnet 부분이 같은 장치 인터페이스들의 묶음이며, 중계 라우터 없이도 서로 물리적으로 도달할 수 있습니다. 원문 그림은 세 개의 서브넷(223.1.1.x, 223.1.2.x, 223.1.3.x)으로 이루어진 네트워크입니다.",
    "kind": "lesson",
    "lesson": {
     "core": [
      "IP 주소 = subnet 부분(상위 bits) + host 부분(하위 bits).",
      "subnet: subnet 부분이 같은 인터페이스들.",
      "같은 subnet의 인터페이스들은 중계 라우터 없이 물리적으로 서로 도달 가능.",
      "그림: 223.1.1.x, 223.1.2.x, 223.1.3.x 세 서브넷."
     ],
     "analogy": "주소 \"서울시 강남구 역삼동 123\"에서 \"역삼동\"까지가 subnet 부분, \"123\"이 host 부분입니다. 같은 동네 사람끼리는 버스 환승(라우터) 없이 걸어서 만납니다.",
     "examples": [
      {
       "title": "주소 나누기",
       "code": "223.1.1.3 (서브넷 223.1.1.x)\nsubnet 부분: 223.1.1  (상위 24비트)\nhost 부분:   3          (하위 8비트)",
       "lang": "",
       "codeLabel": "풀이",
       "out": "223.1.1 | 3",
       "note": "",
       "error": false,
       "outLabel": "답"
      }
     ],
     "steps": [
      "주소의 상위 비트(subnet 부분)를 봅니다.",
      "subnet 부분이 같으면 같은 서브넷입니다.",
      "같은 서브넷끼리는 라우터를 거치지 않고 통신합니다."
     ],
     "trap": [
      "라우터의 각 인터페이스는 서로 다른 서브넷에 속합니다(223.1.1.4, 223.1.2.9, 223.1.3.27)."
     ],
     "recap": "서브넷 = subnet 부분(상위 비트)이 같고 라우터 없이 서로 닿는 인터페이스 묶음.",
     "source": "PDF 38쪽"
    },
    "quizzes": [
     [
      "서브넷에 속한 인터페이스들의 공통점은?",
      [
       "IP 주소의 subnet 부분이 같고 중계 라우터 없이 서로 도달 가능",
       "host 부분이 같다",
       "같은 라우터 인터페이스를 쓴다"
      ],
      "원문: subnet 부분이 동일한 장치 인터페이스들, 중계 라우터 없이 물리적으로 도달 가능."
     ],
     [
      "IP 주소에서 subnet 부분은 어느 비트인가?",
      [
       "상위 bits",
       "하위 bits",
       "가운데 8비트"
      ],
      "원문: subnet 부분 – 상위 bits, host 부분 – 하위 bits."
     ]
    ],
    "image": "pages/dc10b-38.jpg",
    "text": "서브넷\n(Subnets)\n IP 주소 :\n• subnet 부분 – 상위\nbits\n• host 부분 - 하위 bits\n subnet 이란 ?\n• IP 주소에서 subnet\n부분이 동일한 장치\n인터페이스들\n• 중계 라우터 없이도\n서로 물리적으로 도달할\n수 있음\n223.1.1.1\n223.1.1.2\n223.1.1.4\n223.1.1.3\n223.1.2.1\n223.1.2.9\n223.1.3.27\n223.1.2.2\nsubnet\n223.1.3.1\n223.1.3.2\n세 개의 서브넷으로 구성된 네트워크",
    "quiz": [
     "서브넷에 속한 인터페이스들의 공통점은?",
     [
      "IP 주소의 subnet 부분이 같고 중계 라우터 없이 서로 도달 가능",
      "host 부분이 같다",
      "같은 라우터 인터페이스를 쓴다"
     ],
     "원문: subnet 부분이 동일한 장치 인터페이스들, 중계 라우터 없이 물리적으로 도달 가능."
    ]
   },
   {
    "page": 39,
    "title": "서브넷 찾는 방법과 subnet mask",
    "explanation": "서브넷을 결정하는 방법(recipe): 각 인터페이스를 호스트나 라우터에서 떼어 내어, 섬처럼 격리된 네트워크들을 만듭니다. 그 격리된 각 네트워크가 subnet입니다. 원문 그림의 서브넷은 223.1.1.0/24, 223.1.2.0/24, 223.1.3.0/24이고, subnet mask는 /24(상위 24비트가 subnet 부분)입니다.",
    "kind": "lesson",
    "lesson": {
     "core": [
      "recipe: 호스트·라우터에서 각 인터페이스를 분리 → 섬처럼 격리된 네트워크들이 생김.",
      "격리된 각 네트워크 = 하나의 subnet.",
      "그림: 223.1.1.0/24, 223.1.2.0/24, 223.1.3.0/24.",
      "subnet mask /24: 상위 24비트가 subnet 부분."
     ],
     "analogy": "라우터를 지도에서 지우면 남는 \"섬\"들이 서브넷입니다.",
     "examples": [
      {
       "title": "/24의 의미",
       "code": "223.1.1.0/24\n상위 24비트 고정: 223.1.1\n하위 8비트 자유: 0 ~ 255\n→ 223.1.1.0 ~ 223.1.1.255 범위",
       "lang": "",
       "codeLabel": "풀이",
       "out": "/24 = 상위 24비트가 subnet",
       "note": "",
       "error": false,
       "outLabel": "답"
      }
     ],
     "steps": [
      "라우터(와 그 연결선)를 지운다고 생각합니다.",
      "남은 연결 덩어리 하나하나가 subnet입니다.",
      "각 덩어리의 공통 상위 비트 수가 subnet mask(/x)입니다."
     ],
     "trap": [
      "라우터 사이를 직접 잇는 링크도 하나의 서브넷입니다(다음 쪽 연습)."
     ],
     "recap": "서브넷 찾기: 라우터에서 인터페이스를 떼어 생기는 섬 = subnet. /24는 상위 24비트가 subnet 부분.",
     "source": "PDF 39쪽"
    },
    "quizzes": [
     [
      "원문 그림에서 subnet mask /24가 뜻하는 것은?",
      [
       "상위 24비트가 subnet 부분",
       "하위 24비트가 subnet 부분",
       "호스트가 24개"
      ],
      "/x는 subnet 부분의 비트 수입니다."
     ],
     [
      "원문의 서브넷 결정 방법(recipe)은?",
      [
       "호스트·라우터에서 각 인터페이스를 분리해 격리된 섬들을 만든다",
       "주소의 첫 바이트로 클래스를 판단한다",
       "DHCP 서버에 물어본다"
      ],
      "원문: 각 인터페이스를 분리하여 섬처럼 격리된 네트워크를 만든다."
     ]
    ],
    "image": "pages/dc10b-39.jpg",
    "text": "Subnets\n223.1.1.0/24\nrecipe\n Subnet 을 결정하려\n면 , 호스트 /\n라우터에서 각\n인터페이스를\n분리하여 , 섬처럼\n격리된 네트워크를\n만든다\n 격리된 각 네트워크를\nsubnet 이라고\n부른다 .\n223.1.2.0/24\n223.1.1.1\n223.1.1.2\n223.1.1.4\n223.1.1.3\n223.1.2.1\n223.1.2.9\n223.1.3.27\n223.1.2.2\nsubnet\n223.1.3.1\n223.1.3.2\n223.1.3.0/24\nsubnet mask: /24",
    "quiz": [
     "원문 그림에서 subnet mask /24가 뜻하는 것은?",
     [
      "상위 24비트가 subnet 부분",
      "하위 24비트가 subnet 부분",
      "호스트가 24개"
     ],
     "/x는 subnet 부분의 비트 수입니다."
    ]
   },
   {
    "page": 40,
    "title": "연습: 서브넷은 몇 개인가?",
    "explanation": "라우터 세 대가 서로 연결된 그림에서 서브넷 개수를 묻습니다. 앞쪽 recipe대로 라우터에서 인터페이스를 떼어 내면, 호스트 쪽 서브넷 세 개(223.1.1.x, 223.1.2.x, 223.1.3.x)와 라우터–라우터 링크 서브넷 세 개(223.1.9.x, 223.1.7.x, 223.1.8.x)가 생겨 모두 6개입니다.",
    "kind": "lesson",
    "lesson": {
     "core": [
      "호스트 쪽: 223.1.1.x(1.1~1.4), 223.1.2.x(2.1, 2.2, 2.6), 223.1.3.x(3.1, 3.2, 3.27).",
      "라우터–라우터 링크: 223.1.9.x(9.1, 9.2), 223.1.7.x(7.0, 7.1), 223.1.8.x(8.0, 8.1).",
      "합계: 6개 서브넷."
     ],
     "analogy": "세 마을(호스트 서브넷)과 마을 사이 다리 세 개(라우터 간 링크)를 모두 \"섬\"으로 세는 것입니다.",
     "examples": [
      {
       "title": "섬 세기",
       "code": "라우터 셋을 지운다\n남는 섬: {1.1, 1.2, 1.3, 1.4} {2.1, 2.2, 2.6} {3.1, 3.2, 3.27}\n         {9.1, 9.2} {7.0, 7.1} {8.0, 8.1}\n→ 6개",
       "lang": "",
       "codeLabel": "풀이",
       "out": "6",
       "note": "",
       "error": false,
       "outLabel": "답"
      }
     ],
     "steps": [
      "라우터를 모두 지웁니다.",
      "남은 인터페이스 묶음을 셉니다(호스트 쪽 + 라우터 사이 링크).",
      "각 묶음의 주소 앞부분이 같은지 확인합니다."
     ],
     "trap": [
      "라우터와 라우터를 직접 잇는 링크도 서브넷입니다. 호스트가 없다고 빼면 3개로 잘못 셉니다."
     ],
     "recap": "라우터 3대 그림의 서브넷 = 호스트 쪽 3 + 라우터 간 링크 3 = 6개.",
     "source": "PDF 40쪽"
    },
    "quizzes": [
     [
      "원문 그림(라우터 3대)의 서브넷 개수는?",
      [
       "6",
       "3",
       "9"
      ],
      "호스트 쪽 3개 + 라우터 간 링크 3개."
     ],
     [
      "223.1.9.1과 223.1.9.2가 이루는 서브넷은 무엇인가?",
      [
       "두 라우터를 잇는 링크",
       "호스트들의 LAN",
       "DHCP 서버 네트워크"
      ],
      "라우터–라우터 링크도 하나의 서브넷입니다."
     ]
    ],
    "image": "pages/dc10b-40.jpg",
    "text": "Subnets\n223.1.1.2\n그림의 네트워크에는 몇 223.1.1.1\n개의 subnet 이\n있는가 ?\n223.1.1.4\n223.1.1.3\n223.1.9.2\n223.1.7.0\n223.1.9.1\n223.1.7.1\n223.1.8.1\n223.1.8.0\n223.1.2.6\n223.1.2.1\n223.1.3.27\n223.1.2.2\n223.1.3.1\n223.1.3.2",
    "quiz": [
     "원문 그림(라우터 3대)의 서브넷 개수는?",
     [
      "6",
      "3",
      "9"
     ],
     "호스트 쪽 3개 + 라우터 간 링크 3개."
    ]
   },
   {
    "page": 41,
    "title": "IP 주소의 네 가지 형식(클래스)",
    "explanation": "고전적인 클래스 주소 체계는 주소의 앞 비트로 클래스를 나눕니다. 클래스 A는 0으로 시작하고 NetID 8비트(0 포함)·HostID 24비트, 클래스 B는 10으로 시작하고 NetID 16비트·HostID 16비트, 클래스 C는 110으로 시작하고 NetID 24비트·HostID 8비트, 클래스 D는 1110으로 시작하는 멀티캐스트 주소입니다.",
    "kind": "lesson",
    "lesson": {
     "core": [
      "A: 0 | NetID | HostID(24비트) — 첫 바이트가 네트워크.",
      "B: 10 | NetID | HostID(16비트) — 앞 두 바이트가 네트워크.",
      "C: 110 | NetID | HostID(8비트) — 앞 세 바이트가 네트워크.",
      "D: 1110 | Multicast Address.",
      "그림: 32비트 = 8 bits × 4."
     ],
     "analogy": "건물 등급을 정하는 것과 같습니다. A는 동네 하나에 집이 엄청 많은 큰 단지, C는 동네가 아주 많고 집은 적은 작은 단지입니다.",
     "examples": [
      {
       "title": "앞 비트로 클래스 판별",
       "code": "128.213.1.1 → 첫 바이트 10000000 → 10으로 시작 → 클래스 B\n200.23.16.1 → 11001000 → 110으로 시작 → 클래스 C\n10.0.0.1 → 00001010 → 0으로 시작 → 클래스 A",
       "lang": "",
       "codeLabel": "풀이",
       "out": "B, C, A",
       "note": "",
       "error": false,
       "outLabel": "답"
      }
     ],
     "steps": [
      "첫 바이트를 2진수로 씁니다.",
      "0이면 A, 10이면 B, 110이면 C, 1110이면 D.",
      "클래스에 따라 NetID/HostID 경계(8/16/24비트)가 정해집니다."
     ],
     "trap": [
      "클래스 D는 NetID/HostID로 나누지 않는 멀티캐스트 주소입니다."
     ],
     "recap": "클래스 판별: 0→A, 10→B, 110→C, 1110→D(멀티캐스트). A·B·C의 NetID는 1·2·3바이트.",
     "source": "PDF 41쪽"
    },
    "quizzes": [
     [
      "IP 주소가 110으로 시작하면 어느 클래스인가?",
      [
       "C",
       "B",
       "D"
      ],
      "원문: C — 110."
     ],
     [
      "클래스 B 주소의 HostID 비트 수는?",
      [
       "16",
       "8",
       "24"
      ],
      "B는 앞 2바이트가 네트워크, 뒤 2바이트(16비트)가 호스트."
     ],
     [
      "1110으로 시작하는 클래스 D 주소의 용도는?",
      [
       "멀티캐스트",
       "사설 네트워크",
       "루프백"
      ],
      "원문: D — 1110, Multicast Address."
     ]
    ],
    "image": "pages/dc10b-41.jpg",
    "text": "The 4 formats of IP Addresses\nClass\nA 00 NetID\nNetID\nHostID\nHostID\nB\n10\n10\nC\n110\n110\nNetID\nNetID\nD\n1110\nMulticast Address\nNetID\nNetID\n8 bits\n8 bits\nHostID\nHostID\nHostID\nHostID\n8 bits\n8 bits",
    "quiz": [
     "IP 주소가 110으로 시작하면 어느 클래스인가?",
     [
      "C",
      "B",
      "D"
     ],
     "원문: C — 110."
    ]
   },
   {
    "page": 42,
    "title": "클래스별 네트워크·호스트 수",
    "explanation": "원문은 클래스별 크기를 정리합니다. 클래스 A는 128개의 network ID(1~127.x.x.x)와 network ID당 \"over 4 million\" host ID, 클래스 B는 16K개의 network ID(128~191.x.x.x)와 64K개의 host ID, 클래스 C는 200만 개 이상의 network ID(192~223.x.x.x)와 network ID당 약 256개의 host ID입니다.",
    "kind": "lesson",
    "lesson": {
     "core": [
      "A: 128 possible network IDs, 첫 바이트 1~127 / host ID per net: 원문 \"over 4 million\"(실제 2^24 ≈ 1,677만).",
      "B: 16K possible network IDs, 128~191 / 64K host IDs per network ID.",
      "C: over 2 million possible network IDs, 192~223 / about 256 host IDs per network ID.",
      "계산 근거: A는 NetID 7비트·HostID 24비트, B는 NetID 14비트·HostID 16비트, C는 NetID 21비트·HostID 8비트."
     ],
     "analogy": "클래스 C는 작은 가게가 200만 개, 클래스 A는 초대형 창고가 128개인 상가와 같습니다.",
     "examples": [
      {
       "title": "비트로 개수 확인",
       "code": "B: 앞 2비트 10 고정 → NetID 14비트 → 2^14 = 16,384 ≈ 16K\n   HostID 16비트 → 2^16 = 65,536 ≈ 64K\nC: 앞 3비트 110 고정 → NetID 21비트 → 2^21 = 2,097,152 (over 2 million)\n   HostID 8비트 → 2^8 = 256\nA: NetID 7비트 → 2^7 = 128, HostID 24비트 → 2^24 = 16,777,216",
       "lang": "",
       "codeLabel": "풀이",
       "out": "",
       "note": "",
       "error": false
      },
      {
       "title": "첫 바이트 범위",
       "code": "A: 0xxxxxxx → 0~127 (원문 1~127)\nB: 10xxxxxx → 128~191\nC: 110xxxxx → 192~223",
       "lang": "",
       "codeLabel": "풀이",
       "out": "",
       "note": "",
       "error": false
      }
     ],
     "steps": [
      "클래스의 고정 앞 비트 수를 뺀 나머지가 NetID 비트입니다.",
      "network 개수 = 2^(NetID 비트), host 개수 = 2^(HostID 비트).",
      "첫 바이트 범위로 클래스를 바로 판별할 수 있습니다."
     ],
     "trap": [
      "원문 클래스 A의 \"over 4 million host IDs\"는 계산(2^24 ≈ 1,677만)과 맞지 않습니다. 자료 검토를 보세요.",
      "host ID 개수에는 실제로 사용할 수 없는 특수 주소(모두 0, 모두 1)가 포함되어 있습니다(교재 보충)."
     ],
     "recap": "A: 128 네트워크(1~127) × 2^24 호스트 / B: 16K(128~191) × 64K / C: 200만+(192~223) × 256.",
     "source": "PDF 42쪽"
    },
    "quizzes": [
     [
      "원문에서 첫 바이트가 128~191인 주소의 클래스는?",
      [
       "B",
       "A",
       "C"
      ],
      "원문: Class B 128~191.x.x.x."
     ],
     [
      "클래스 C의 network ID당 host ID 수는 약 몇 개인가?",
      [
       "256",
       "64K",
       "16K"
      ],
      "HostID 8비트 → 2^8 = 256."
     ],
     [
      "클래스 B의 가능한 network ID 수 16K는 몇 비트에서 나오는가?",
      [
       "14비트(2^14)",
       "16비트(2^16)",
       "8비트(2^8)"
      ],
      "앞 2비트 10이 고정이라 NetID 자유 비트는 14개."
     ]
    ],
    "review": {
     "original": "Class A: over 4 million host IDs per net. ID",
     "checked": "클래스 A의 HostID는 24비트이므로 2^24 = 16,777,216개(1,600만 이상)입니다. \"4 million\"은 16 million의 오기로 보입니다. \"4 million 이상\"이라는 문장 자체는 거짓은 아니지만 정확한 크기와 차이가 큽니다.",
     "label": "원문 수치 확인 · 직접 계산",
     "ask": "필요하면 강의에서 확인하세요."
    },
    "image": "pages/dc10b-42.jpg",
    "text": "Class\nClass AA\n\n128\n128 possible\npossible network\nnetwork IDs\nIDs 1~127.x.x.x\n\nover\nover 44 million\nmillion host\nhost IDs\nIDs per\nper net.\nnet. ID\nID\nClass\nClass BB\n128~191.x.x.x\n\n 16K\npossible\nnetwork\nIDs\n16K possible network IDs\n\n 64K\n64K host\nhost IDs\nIDs per\nper network\nnetwork ID\nID\nClass\nClass CC 192~223.x.x.x\n\n over\nover 22 million\nmillion possible\npossible network\nnetwork IDs\nIDs\n\n about\nabout 256\n256 host\nhost IDs\nIDs per\nper network\nnetwork ID\nID",
    "quiz": [
     "원문에서 첫 바이트가 128~191인 주소의 클래스는?",
     [
      "B",
      "A",
      "C"
     ],
     "원문: Class B 128~191.x.x.x."
    ]
   },
   {
    "page": 43,
    "title": "점으로 구분한 10진 표기",
    "explanation": "IP 주소는 보통 점으로 구분한 10진수(dotted decimal)로 씁니다. 1.2.3.4는 00000001 00000010 00000011 00000100입니다. 예: cs.rpi.edu는 128.213.1.1(10000000 11010101 00000001 00000001)이며, 첫 비트가 10이므로 CS 학과는 클래스 B 네트워크를 가집니다.",
    "kind": "lesson",
    "lesson": {
     "core": [
      "dotted decimal: 8비트씩 끊어 10진수로 쓰고 점으로 구분.",
      "1.2.3.4 = 00000001 00000010 00000011 00000100.",
      "cs.rpi.edu = 128.213.1.1 = 10000000 11010101 00000001 00000001 → 10으로 시작 → class B."
     ],
     "analogy": "긴 전화번호를 010-1234-5678처럼 끊어 읽는 것과 같습니다. 32비트를 8비트씩 끊어 읽기 쉽게 만듭니다.",
     "examples": [
      {
       "title": "128.213.1.1 변환",
       "code": "128 = 10000000\n213 = 128+64+16+4+1 = 11010101\n1 = 00000001, 1 = 00000001\n앞 두 비트 10 → 클래스 B\nNetID(앞 16비트) = 128.213, HostID = 1.1",
       "lang": "",
       "codeLabel": "풀이",
       "out": "클래스 B",
       "note": "",
       "error": false,
       "outLabel": "답"
      }
     ],
     "steps": [
      "각 10진수를 8비트 2진수로 바꿉니다.",
      "네 개를 이어 32비트를 만듭니다.",
      "앞 비트로 클래스를 판별합니다."
     ],
     "trap": [
      "각 10진수는 0~255 범위입니다(8비트). 256 이상은 IP 주소의 한 칸이 될 수 없습니다."
     ],
     "recap": "dotted decimal = 8비트씩 10진수. 128.213.1.1 → 10으로 시작 → 클래스 B.",
     "source": "PDF 43쪽"
    },
    "quizzes": [
     [
      "128.213.1.1은 어느 클래스인가?",
      [
       "B",
       "A",
       "C"
      ],
      "첫 바이트 10000000 → 10으로 시작 → B. 원문: CS has a class B network."
     ],
     [
      "1.2.3.4의 세 번째 바이트를 2진수로 쓰면?",
      [
       "00000011",
       "00000100",
       "00000010"
      ],
      "3 = 00000011."
     ]
    ],
    "image": "pages/dc10b-43.jpg",
    "text": "IP Addresses\n IP Addresses are usually shown in dotted\ndecimal notation:\n1.2.3.4\n00000001 00000010 00000011 00000100\n cs.rpi.edu is 128.213.1.1\n10000000 11010101 00000001 00000001\nCS has a class B network",
    "quiz": [
     "128.213.1.1은 어느 클래스인가?",
     [
      "B",
      "A",
      "C"
     ],
     "첫 바이트 10000000 → 10으로 시작 → B. 원문: CS has a class B network."
    ]
   },
   {
    "page": 44,
    "title": "서브넷 주소(Subnet Address)",
    "explanation": "조직은 자기 호스트 주소 공간을 서브넷이라는 그룹으로 다시 나눌 수 있습니다. 서브넷 ID는 보통 물리 네트워크 구조(토폴로지)에 따라 호스트를 묶는 데 씁니다. 클래스 B 예에서 주소는 10 | NetID | SubnetID | HostID가 되어, 원래 HostID 16비트 중 일부를 SubnetID로 씁니다.",
    "kind": "lesson",
    "lesson": {
     "core": [
      "조직은 host address space를 subnets로 세분할 수 있다.",
      "subnet ID: 물리 네트워크 토폴로지에 따라 호스트를 묶는 데 사용.",
      "클래스 B 형식: 10 | NetID | SubnetID | HostID — 원래 HostID 부분을 SubnetID + HostID로 나눔."
     ],
     "analogy": "회사가 받은 큰 건물 주소(NetID) 안에서 층(SubnetID)과 호실(HostID)을 나눠 쓰는 것과 같습니다. 외부에서는 건물 주소만 알면 됩니다.",
     "examples": [
      {
       "title": "클래스 B를 서브넷으로 나누기",
       "code": "128.213.x.x (클래스 B, HostID 16비트)\n세 번째 바이트를 SubnetID로 사용:\n  128.213.1.x → 서브넷 1\n  128.213.2.x → 서브넷 2\n  128.213.3.x → 서브넷 3\n남은 네 번째 바이트가 HostID",
       "lang": "",
       "codeLabel": "풀이",
       "out": "다음 쪽 그림",
       "note": "",
       "error": false,
       "outLabel": "답"
      }
     ],
     "steps": [
      "조직이 받은 NetID는 그대로 둡니다.",
      "HostID 부분의 앞쪽 비트를 SubnetID로 정합니다.",
      "물리 네트워크마다 서로 다른 SubnetID를 줍니다."
     ],
     "trap": [
      "서브넷을 나눠도 외부(다른 조직)에서 보는 NetID는 바뀌지 않습니다. 나누는 것은 조직 내부의 HostID 영역입니다(교재 보충)."
     ],
     "recap": "서브넷 = 조직 내부에서 HostID 영역을 SubnetID + HostID로 나눠 물리 네트워크별로 묶기.",
     "source": "PDF 44쪽"
    },
    "quizzes": [
     [
      "클래스 B 주소를 서브넷으로 나눌 때 SubnetID로 쓰는 비트는 원래 어느 부분이었는가?",
      [
       "HostID",
       "NetID",
       "클래스 식별 비트 10"
      ],
      "원문 그림: 10 | NetID | SubnetID | HostID — HostID 영역을 나눔."
     ],
     [
      "원문에 따르면 subnet ID는 주로 무엇을 기준으로 호스트를 묶는가?",
      [
       "물리 네트워크 토폴로지",
       "호스트 이름의 알파벳 순서",
       "IP 클래스"
      ],
      "원문: based on the physical network topology."
     ]
    ],
    "image": "pages/dc10b-44.jpg",
    "text": "Subnet Addresses\n An organization can subdivide its host\naddress space into groups called subnets.\n The subnet ID is generally used to group\nhosts based on the physical network\ntopology.\n10\n10\nNetID\nNetID\nSubnetID\nSubnetID HostID\nHostID",
    "quiz": [
     "클래스 B 주소를 서브넷으로 나눌 때 SubnetID로 쓰는 비트는 원래 어느 부분이었는가?",
     [
      "HostID",
      "NetID",
      "클래스 식별 비트 10"
     ],
     "원문 그림: 10 | NetID | SubnetID | HostID — HostID 영역을 나눔."
    ]
   },
   {
    "page": 45,
    "title": "서브넷팅 예: 128.213.x.x",
    "explanation": "원문 그림은 라우터 하나에 세 서브넷 128.213.1.x, 128.213.2.x, 128.213.3.x가 연결된 모습입니다. 클래스 B 네트워크 128.213의 세 번째 바이트를 서브넷 번호로 쓴 예입니다.",
    "kind": "lesson",
    "lesson": {
     "core": [
      "Subnet 1: 128.213.1.x, Subnet 2: 128.213.2.x, Subnet 3: 128.213.3.x.",
      "세 서브넷이 하나의 router에 연결됨.",
      "세 번째 바이트 = 서브넷 번호, 네 번째 바이트 = 호스트 번호."
     ],
     "analogy": "한 건물(128.213)의 1층, 2층, 3층이 엘리베이터 홀(라우터)로 이어져 있습니다.",
     "examples": [
      {
       "title": "주소로 서브넷 찾기",
       "code": "128.213.2.45 → 세 번째 바이트 2 → Subnet 2\n128.213.3.7 → Subnet 3\n두 호스트가 통신하려면 라우터를 거침(서로 다른 서브넷)",
       "lang": "",
       "codeLabel": "풀이",
       "out": "Subnet 2와 3",
       "note": "",
       "error": false,
       "outLabel": "답"
      }
     ],
     "steps": [
      "NetID(128.213)가 같은지 확인합니다.",
      "세 번째 바이트로 서브넷을 구분합니다.",
      "서브넷이 다르면 라우터를 거칩니다."
     ],
     "trap": [
      "같은 클래스 B 네트워크 안이라도 서브넷이 다르면 라우터를 거쳐야 합니다."
     ],
     "recap": "128.213.1.x / 2.x / 3.x: 클래스 B를 세 번째 바이트로 나눈 세 서브넷이 라우터 하나로 연결.",
     "source": "PDF 45쪽"
    },
    "quizzes": [
     [
      "원문 그림에서 128.213.2.x가 속한 서브넷은?",
      [
       "Subnet 2",
       "Subnet 1",
       "Subnet 3"
      ],
      "세 번째 바이트 2 → Subnet 2."
     ],
     [
      "128.213.1.5와 128.213.3.5가 통신할 때 거치는 장치는?",
      [
       "router",
       "없음(같은 서브넷)",
       "DHCP 서버"
      ],
      "서브넷이 다르므로 라우터를 거칩니다."
     ]
    ],
    "image": "pages/dc10b-45.jpg",
    "text": "Subnetting\nrouter\nSubnet 1\n128.213.1.x\nSubnet 2\n128.213.2.x\nSubnet 3\n128.213.3.x",
    "quiz": [
     "원문 그림에서 128.213.2.x가 속한 서브넷은?",
     [
      "Subnet 2",
      "Subnet 1",
      "Subnet 3"
     ],
     "세 번째 바이트 2 → Subnet 2."
    ]
   },
   {
    "page": 46,
    "title": "CIDR: 클래스 없는 주소 지정",
    "explanation": "CIDR(Classless InterDomain Routing)은 주소의 subnet 부분을 임의의 길이로 정할 수 있게 합니다(고전적 클래스 체계와 대비). 주소 형식은 a.b.c.d/x이고, x는 주소에서 subnet 부분(prefix)의 비트 수입니다. 예: 200.23.16.0/23은 상위 23비트가 subnet 부분입니다.",
    "kind": "lesson",
    "lesson": {
     "core": [
      "CIDR: Classless InterDomain Routing.",
      "subnet 부분을 임의의 길이로 설정(cf. 클래스는 8/16/24비트로 고정).",
      "형식 a.b.c.d/x — x = subnet 부분(prefix)의 비트 수.",
      "예: 200.23.16.0/23 = 11001000 00010111 0001000|0 00000000 — 앞 23비트 subnet, 뒤 9비트 host."
     ],
     "analogy": "클래스는 S·M·L 기성복, CIDR은 몸에 맞춰 길이를 재는 맞춤옷입니다.",
     "examples": [
      {
       "title": "/23의 범위와 크기",
       "code": "200.23.16.0/23\n세 번째 바이트 16 = 00010000 → 앞 7비트(0001000)까지가 prefix에 포함\nhost 비트 = 32 − 23 = 9 → 2^9 = 512개 주소\n범위: 200.23.16.0 ~ 200.23.17.255",
       "lang": "",
       "codeLabel": "풀이",
       "out": "512개 (16.0 ~ 17.255)",
       "note": "",
       "error": false,
       "outLabel": "답"
      },
      {
       "title": "클래스와 비교",
       "code": "클래스 C: /24 고정 → 256개\n클래스 B: /16 고정 → 65,536개\n조직이 500개가 필요하면? 클래스 체계는 B를 줘야 해 낭비 큼 → CIDR /23(512개)",
       "lang": "",
       "codeLabel": "풀이",
       "out": "",
       "note": "",
       "error": false
      }
     ],
     "steps": [
      "/x를 보고 subnet 비트 수 x를 확인합니다.",
      "host 비트 = 32 − x, 주소 수 = 2^(32−x).",
      "마지막 host 비트를 모두 0~1로 바꿔 범위를 구합니다."
     ],
     "trap": [
      "/x의 x는 host 비트가 아니라 subnet(prefix) 비트 수입니다."
     ],
     "recap": "CIDR a.b.c.d/x: x = prefix 비트 수, 주소 수 2^(32−x). 200.23.16.0/23 → 512개.",
     "source": "PDF 46쪽"
    },
    "quizzes": [
     [
      "CIDR 표기 a.b.c.d/x에서 x가 뜻하는 것은?",
      [
       "subnet 부분(prefix)의 bit 수",
       "host 부분의 bit 수",
       "서브넷 개수"
      ],
      "원문: x는 주소에서 subnet 부분의 bit 수(prefix)."
     ],
     [
      "200.23.16.0/23 블록의 주소 개수는?",
      [
       "512",
       "256",
       "1024"
      ],
      "host 비트 32 − 23 = 9 → 2^9 = 512."
     ],
     [
      "CIDR의 C는 무엇의 약자인가?",
      [
       "Classless",
       "Class",
       "Control"
      ],
      "Classless InterDomain Routing."
     ]
    ],
    "image": "pages/dc10b-46.jpg",
    "text": "IP 주소 체계 : CIDR\nCIDR: Classless InterDomain Routing\n• 주소의 subnet 부분을 임의의 길이로 설정\n(cf. 고전적 클래스 주소체계 )\n• 주소 형식 : a.b.c.d/x, 여기에서 x 는 주소에서\nsubnet 부분의 bit 수를 나타냄 (prefix)\nsubnet\n부분\nhost\n부분\n11001000 00010111 00010000 00000000\n200.23.16.0/23",
    "quiz": [
     "CIDR 표기 a.b.c.d/x에서 x가 뜻하는 것은?",
     [
      "subnet 부분(prefix)의 bit 수",
      "host 부분의 bit 수",
      "서브넷 개수"
     ],
     "원문: x는 주소에서 subnet 부분의 bit 수(prefix)."
    ]
   },
   {
    "page": 47,
    "title": "호스트는 IP 주소를 어떻게 얻나?",
    "explanation": "호스트가 IP 주소를 얻는 방법은 두 가지입니다. 관리자가 시스템 파일에 수동으로 설정하거나(Windows: 제어판의 TCP/IP 속성, UNIX: /etc/rc.config), DHCP(Dynamic Host Configuration Protocol)로 서버에서 주소를 동적으로 얻는 것입니다. DHCP는 \"plug-and-play\"입니다.",
    "kind": "lesson",
    "lesson": {
     "core": [
      "수동 설정: 관리자가 시스템 파일에 직접 입력 — Windows 제어판 → network → TCP/IP properties, UNIX /etc/rc.config.",
      "DHCP: 서버로부터 주소를 동적으로 얻음, \"plug-and-play\"."
     ],
     "analogy": "수동 설정은 손님마다 방 번호를 미리 써 붙여 두는 것, DHCP는 체크인할 때 프런트에서 빈 방 열쇠를 받는 것입니다.",
     "examples": [
      {
       "title": "언제 무엇을?",
       "code": "서버·라우터처럼 주소가 고정되어야 하는 장비 → 수동 설정이 흔함\n카페에 들고 온 노트북 → DHCP로 자동 할당",
       "lang": "",
       "codeLabel": "풀이",
       "out": "",
       "note": "사용 예는 교재 보충",
       "error": false
      }
     ],
     "steps": [
      "주소를 직접 입력하면 수동 설정입니다.",
      "네트워크에 연결만 하면 자동으로 받으면 DHCP입니다."
     ],
     "trap": [
      "DHCP의 D는 Dynamic(동적)입니다. 주소가 고정되는 것이 아니라 대여 방식입니다(다음 쪽)."
     ],
     "recap": "IP 주소 얻기: 관리자 수동 설정 또는 DHCP(서버에서 동적으로, plug-and-play).",
     "source": "PDF 47쪽"
    },
    "quizzes": [
     [
      "서버로부터 IP 주소를 동적으로 얻는 프로토콜은?",
      [
       "DHCP",
       "DNS",
       "ICMP"
      ],
      "원문: DHCP: Dynamic Host Configuration Protocol."
     ],
     [
      "원문이 DHCP를 표현한 말은?",
      [
       "plug-and-play",
       "best effort",
       "store-and-forward"
      ],
      "원문: \"plug-and-play\"."
     ]
    ],
    "image": "pages/dc10b-47.jpg",
    "text": "IP 주소 체계 : 주소를 얻으려\n면?\nQ: 호스트는 어떻게 IP 주소를 얻는가 ?\n 관리자가 수동으로 시스템 파일에 설정하거나\n• Windows: 제어판 ->network->configuration->tcp/ip>properties\n• UNIX: /etc/rc.config\n DHCP: Dynamic Host Configuration Protocol:\n서버로부터 주소를 동적으로 얻음\n• “plug-and-play”",
    "quiz": [
     "서버로부터 IP 주소를 동적으로 얻는 프로토콜은?",
     [
      "DHCP",
      "DNS",
      "ICMP"
     ],
     "원문: DHCP: Dynamic Host Configuration Protocol."
    ]
   },
   {
    "page": 48,
    "title": "DHCP의 목표와 동작 개요",
    "explanation": "DHCP의 목표는 호스트가 네트워크에 접속할 때 서버로부터 IP 주소를 동적으로 얻게 하는 것입니다. 사용 중인 주소의 대여 기간을 갱신할 수 있고, 주소 재사용을 허용하며(연결된 동안만 점유), 이동 사용자를 지원합니다. 동작은 네 메시지: 호스트가 DHCP discover를 브로드캐스트 → 서버가 DHCP offer로 응답 → 호스트가 DHCP request로 주소 요청 → 서버가 DHCP ack로 주소를 보냄.",
    "kind": "lesson",
    "lesson": {
     "core": [
      "목표: 접속할 때 서버에서 IP 주소를 동적으로 얻기.",
      "대여 기간(lease) 갱신 가능 / 주소 재사용(연결되어 있을 때만 점유) / 이동 사용자 지원.",
      "① DHCP discover (호스트, 브로드캐스트)",
      "② DHCP offer (서버 응답)",
      "③ DHCP request (호스트가 주소 요청)",
      "④ DHCP ack (서버가 주소 확정)"
     ],
     "analogy": "호텔 체크인: \"빈 방 있나요?\"(discover) → \"302호 있어요\"(offer) → \"302호로 할게요\"(request) → \"302호 열쇠 드립니다\"(ack).",
     "examples": [
      {
       "title": "순서 외우기: D-O-R-A",
       "code": "Discover → Offer → Request → Ack\n호스트 → 서버 → 호스트 → 서버",
       "lang": "",
       "codeLabel": "풀이",
       "out": "DORA",
       "note": "DORA는 흔히 쓰는 암기법(교재 보충)",
       "error": false,
       "outLabel": "답"
      }
     ],
     "steps": [
      "새 호스트가 discover를 브로드캐스트합니다.",
      "DHCP 서버가 offer로 사용할 수 있는 주소를 제안합니다.",
      "호스트가 request로 그 주소를 쓰겠다고 요청합니다.",
      "서버가 ack로 확정합니다."
     ],
     "trap": [
      "주소를 처음 제안하는 메시지는 offer이고, 최종 확정은 ack입니다. request 다음에 ack가 와야 주소를 씁니다."
     ],
     "recap": "DHCP: discover → offer → request → ack. 주소 대여·재사용·이동 사용자 지원.",
     "source": "PDF 48쪽"
    },
    "quizzes": [
     [
      "DHCP 메시지의 올바른 순서는?",
      [
       "discover → offer → request → ack",
       "request → offer → discover → ack",
       "offer → discover → ack → request"
      ],
      "원문 동작 개요 순서입니다."
     ],
     [
      "새로 접속한 호스트가 처음 브로드캐스트하는 DHCP 메시지는?",
      [
       "DHCP discover",
       "DHCP offer",
       "DHCP ack"
      ],
      "원문: 호스트가 \"DHCP discover\" 메시지를 브로드캐스트."
     ],
     [
      "DHCP가 주소 재사용을 허용한다는 것의 의미는?",
      [
       "연결되어 있을 때만 주소를 점유한다",
       "모든 호스트가 같은 주소를 쓴다",
       "주소를 영구히 배정한다"
      ],
      "원문: 주소 재사용을 허용한다(연결되어 있을 때만 주소를 점유할 수 있음)."
     ]
    ],
    "image": "pages/dc10b-48.jpg",
    "text": "DHCP: Dynamic Host Configuration\nProtocol\n목표 : 호스트가 네트워크에 접속할 때 네트워크 서버로부터 IP 주소를 동적으로\n얻도록 한다 .\n• 사용중인 주소의 대여기간을 갱신할 수 있다\n• 주소 재사용을 허용한다 ( 연결되어 있을 때만 주소를 점유할 수 있음 )\n• 네트워크에 접속하고자 하는 이동 사용자 지원 ( 자세한 것은 나중에 )\nDHCP 동작 개요 :\n• 호스트가 “ DHCP discover” 메시지를 브로드캐스트\n• DHCP 서버가 “ DHCP offer” 메시지로 응답\n• 호스트는 IP 주소를 요청한다 : “DHCP request” 메시지\n• DHCP 서버는 주소를 보낸다 : “DHCP ack” 메시지",
    "quiz": [
     "DHCP 메시지의 올바른 순서는?",
     [
      "discover → offer → request → ack",
      "request → offer → discover → ack",
      "offer → discover → ack → request"
     ],
     "원문 동작 개요 순서입니다."
    ]
   },
   {
    "page": 49,
    "title": "DHCP 클라이언트–서버 시나리오",
    "explanation": "세 서브넷(223.1.1.0/24, 223.1.2.0/24, 223.1.3.0/24) 네트워크에 DHCP 서버가 있고, 새로 도착한 DHCP 클라이언트가 이 네트워크에서 쓸 주소를 필요로 하는 상황입니다. 다음 쪽에서 메시지 교환을 자세히 봅니다.",
    "kind": "lesson",
    "lesson": {
     "core": [
      "상황: 새로 도착한 DHCP client가 이 네트워크에서 사용할 주소가 필요.",
      "DHCP server는 라우터에 연결된 한 서브넷에 있다(그림: 223.1.2.0/24 쪽).",
      "클라이언트는 아직 IP 주소가 없다 → 브로드캐스트로 서버를 찾아야 한다."
     ],
     "analogy": "처음 이사 온 사람이 동네 주민센터 위치를 몰라서 \"주민센터 어디예요?\"라고 크게 외치는 상황입니다.",
     "examples": [
      {
       "title": "클라이언트가 가진 것과 없는 것",
       "code": "있음: 자기 MAC 주소\n없음: 자기 IP 주소, DHCP 서버 주소\n→ 출발지 0.0.0.0, 목적지 255.255.255.255(브로드캐스트)로 보낼 수밖에 없음",
       "lang": "",
       "codeLabel": "풀이",
       "out": "다음 쪽 값",
       "note": "",
       "error": false,
       "outLabel": "답"
      }
     ],
     "steps": [
      "클라이언트는 주소가 없으므로 출발지를 0.0.0.0으로 씁니다.",
      "서버 위치를 모르므로 브로드캐스트합니다.",
      "서버가 응답합니다(다음 쪽)."
     ],
     "trap": [
      "클라이언트가 처음부터 서버의 IP 주소를 아는 것은 아닙니다. 그래서 브로드캐스트를 씁니다."
     ],
     "recap": "새 클라이언트는 IP 주소도 서버 주소도 모른다 → 브로드캐스트로 DHCP 시작.",
     "source": "PDF 49쪽"
    },
    "quizzes": [
     [
      "DHCP 시나리오에서 새로 도착한 클라이언트에게 필요한 것은?",
      [
       "이 네트워크에서 사용할 IP 주소",
       "DNS 도메인 이름 등록",
       "라우팅 테이블 전체"
      ],
      "원문: 새로 도착한 DHCP client는 이 네트워크에서 사용할 주소를 필요로 한다."
     ],
     [
      "IP 주소가 없는 클라이언트가 DHCP 서버를 찾는 방법은?",
      [
       "브로드캐스트",
       "서버 IP로 유니캐스트",
       "DNS 질의"
      ],
      "서버 주소를 모르므로 브로드캐스트합니다."
     ]
    ],
    "image": "pages/dc10b-49.jpg",
    "text": "DHCP client-server\n시나리오\nDHCP\nserver\n223.1.1.0/24\n223.1.2.1\n223.1.1.1\n223.1.1.2\n223.1.1.4\n223.1.1.3\n223.1.2.9\n223.1.3.27\n223.1.2.2\n새로 도착한 DHCP\nclient 는 이\n네트워크에서 사용할\n주소를 필요로 한다\n223.1.2.0/24\n223.1.3.2\n223.1.3.1\n223.1.3.0/24",
    "quiz": [
     "DHCP 시나리오에서 새로 도착한 클라이언트에게 필요한 것은?",
     [
      "이 네트워크에서 사용할 IP 주소",
      "DNS 도메인 이름 등록",
      "라우팅 테이블 전체"
     ],
     "원문: 새로 도착한 DHCP client는 이 네트워크에서 사용할 주소를 필요로 한다."
    ]
   },
   {
    "page": 50,
    "title": "DHCP 메시지 교환의 실제 값",
    "explanation": "원문은 네 메시지의 주소와 필드 값을 보여 줍니다. discover: src 0.0.0.0:68 → dest 255.255.255.255:67, yiaddr 0.0.0.0, transaction ID 654. offer: src 223.1.2.5:67 → 255.255.255.255:68, yiaddr 223.1.2.4, ID 654, lifetime 3600 secs. request: src 0.0.0.0:68 → 255.255.255.255:67, yiaddr 223.1.2.4, ID 655, lifetime 3600. ACK: src 223.1.2.5:67 → 255.255.255.255:68, yiaddr 223.1.2.4, ID 655, lifetime 3600.",
    "kind": "lesson",
    "lesson": {
     "core": [
      "DHCP server 주소: 223.1.2.5. 클라이언트 포트 68, 서버 포트 67(UDP).",
      "discover: \"여기 DHCP server 있나요?\" — src 0.0.0.0, 68 / dest 255.255.255.255, 67 / ID 654.",
      "offer: \"내가 DHCP server입니다! 가용 IP 주소가 있습니다\" — yiaddr 223.1.2.4, lifetime 3600 secs, ID 654.",
      "request: \"OK. 그 IP 주소를 사용할게요!\" — src 0.0.0.0, yiaddr 223.1.2.4, ID 655.",
      "ACK: \"OK. 그 IP 주소를 가져가세요!\" — yiaddr 223.1.2.4, lifetime 3600 secs, ID 655.",
      "네 메시지 모두 목적지 255.255.255.255(브로드캐스트)."
     ],
     "analogy": "yiaddr은 \"your IP address\", 즉 서버가 클라이언트에게 주는 주소입니다. 같은 대화는 같은 transaction ID로 묶입니다.",
     "examples": [
      {
       "title": "필드 읽기",
       "code": "offer:  yiaddr = 223.1.2.4, lifetime = 3600 secs (= 1시간)\nrequest: src가 아직 0.0.0.0 → ACK를 받기 전까지 주소를 쓰지 않음\ntransaction ID: discover/offer = 654, request/ack = 655",
       "lang": "",
       "codeLabel": "풀이",
       "out": "주소 223.1.2.4, 1시간 대여",
       "note": "",
       "error": false,
       "outLabel": "답"
      }
     ],
     "steps": [
      "discover/request는 클라이언트(68번 포트) → 서버(67번 포트).",
      "offer/ack는 서버(67) → 클라이언트(68).",
      "yiaddr 필드에 배정할 주소, lifetime에 대여 시간이 들어갑니다."
     ],
     "trap": [
      "request 메시지의 출발지 주소는 여전히 0.0.0.0입니다. 주소는 ACK 이후에 씁니다.",
      "원문 그림의 메시지는 모두 브로드캐스트(255.255.255.255)로 그려져 있습니다."
     ],
     "recap": "DHCP: 클라이언트 68 ↔ 서버 67, yiaddr = 줄 주소(223.1.2.4), lifetime 3600 s, 같은 쌍은 같은 transaction ID.",
     "source": "PDF 50쪽"
    },
    "quizzes": [
     [
      "원문 DHCP offer에서 클라이언트에게 제안한 IP 주소(yiaddr)는?",
      [
       "223.1.2.4",
       "223.1.2.5",
       "0.0.0.0"
      ],
      "223.1.2.5는 DHCP 서버 주소입니다."
     ],
     [
      "DHCP discover 메시지의 목적지 포트는?",
      [
       "67",
       "68",
       "80"
      ],
      "원문: dest 255.255.255.255, 67 (서버 포트)."
     ],
     [
      "원문에서 DHCP request 메시지의 출발지 IP 주소는?",
      [
       "0.0.0.0",
       "223.1.2.4",
       "255.255.255.255"
      ],
      "ACK를 받기 전이라 아직 0.0.0.0입니다."
     ]
    ],
    "image": "pages/dc10b-50.jpg",
    "text": "DHCP client-server\n시나리오\nDHCP server: 223.1.2.5\nDHCP discover\nclient 도착\nsrc : 0.0.0.0, 68\n브로드캐스트\n: 여기\ndest.:\n255.255.255.255,67\nDHCPyiaddr:\nserver0.0.0.0\n가 있나요 ?\ntransaction ID: 654\nDHCP offer\nsrc: 223.1.2.5, 67\n브로드캐스트\n: 내가\ndest:\n255.255.255.255,\n68\nyiaddrr:\n223.1.2.4\nDHCP\nserver\n입니다 !\ntransaction ID: 654\n여기\n가용3600\nIPsecs\n주소가\nlifetime:\nDHCP request\n있습니다 .\nsrc: 0.0.0.0, 68\ndest:: 255.255.255.255, 67\n브로드캐스트\n: OK. 그 IP\nyiaddrr: 223.1.2.4\n주소를\n사용할게요\ntransaction\nID: 655 !\nlifetime: 3600 secs\nDHCP ACK\nsrc: 223.1.2.5, 67\ndest: 255.255.255.255,\n68 IP\n브로드캐스트\n: OK. 그\nyiaddrr: 223.1.2.4\n주소를\n가져가세요\ntransaction\nID: 655 !\nlifetime: 3600 secs",
    "quiz": [
     "원문 DHCP offer에서 클라이언트에게 제안한 IP 주소(yiaddr)는?",
     [
      "223.1.2.4",
      "223.1.2.5",
      "0.0.0.0"
     ],
     "223.1.2.5는 DHCP 서버 주소입니다."
    ]
   },
   {
    "page": 51,
    "title": "DHCP가 주는 IP 주소 이상의 정보",
    "explanation": "DHCP는 할당된 IP 주소 외에도 첫 번째 hop 라우터(디폴트 게이트웨이)의 주소, DNS 서버의 이름과 IP 주소, network mask(IP 주소에서 network 부분과 host 부분을 구분)를 제공합니다.",
    "kind": "lesson",
    "lesson": {
     "core": [
      "첫 번째 hop 라우터(= 디폴트 게이트웨이)의 주소.",
      "DNS server의 이름과 IP 주소.",
      "network mask: IP 주소에서 network 부분과 host 부분을 구분."
     ],
     "analogy": "체크인할 때 방 열쇠(IP 주소)만이 아니라 \"엘리베이터는 저쪽(게이트웨이), 안내 데스크 번호(DNS), 이 층의 방 번호 범위(mask)\"까지 함께 받는 것입니다.",
     "examples": [
      {
       "title": "DHCP로 받은 설정 예",
       "code": "IP 주소:        192.168.1.101\nsubnet mask:    255.255.255.0  (= /24)\n기본 게이트웨이: 192.168.1.1\nDNS 서버:       68.87.71.226 등",
       "lang": "",
       "codeLabel": "풀이",
       "out": "54쪽 Wireshark 값",
       "note": "",
       "error": false,
       "outLabel": "답"
      }
     ],
     "steps": [
      "IP 주소로 자기 자신을 식별합니다.",
      "mask로 같은 서브넷인지 판단합니다.",
      "다른 서브넷이면 디폴트 게이트웨이로 보냅니다.",
      "이름을 주소로 바꿀 때 DNS 서버를 씁니다."
     ],
     "trap": [
      "DHCP는 IP 주소만 주는 프로토콜이 아닙니다. 게이트웨이·DNS·mask가 없으면 인터넷을 제대로 쓸 수 없습니다."
     ],
     "recap": "DHCP가 주는 것: IP 주소 + 디폴트 게이트웨이 + DNS 서버 + network mask.",
     "source": "PDF 51쪽"
    },
    "quizzes": [
     [
      "DHCP가 IP 주소 외에 제공하는 정보가 아닌 것은?",
      [
       "MAC 주소 변경 값",
       "첫 번째 hop 라우터 주소",
       "DNS server의 이름과 IP 주소",
       "network mask"
      ],
      "원문 목록: 게이트웨이, DNS server, network mask."
     ],
     [
      "IP 주소에서 network 부분과 host 부분을 구분해 주는 값은?",
      [
       "network mask",
       "TTL",
       "transaction ID"
      ],
      "원문: network mask (IP 주소에서 network 부분과 host 부분을 구분해 줌)."
     ]
    ],
    "image": "pages/dc10b-51.jpg",
    "text": "DHCP: IP 주소 이상의 정보\nDHCP 는 할당된 IP 주소 이상의 정보를 제공함 :\n• 첫번째 hop 라우터 (= 디폴트 게이트웨이 ) 의 주소\n• DNS sever 의 이름과 IP 주소\n• network mask (IP 주소에서 network 부분과 host\n부분을 구분해 줌 )",
    "quiz": [
     "DHCP가 IP 주소 외에 제공하는 정보가 아닌 것은?",
     [
      "MAC 주소 변경 값",
      "첫 번째 hop 라우터 주소",
      "DNS server의 이름과 IP 주소",
      "network mask"
     ],
     "원문 목록: 게이트웨이, DNS server, network mask."
    ]
   },
   {
    "page": 52,
    "title": "DHCP 예 (1): 요청의 캡슐화",
    "explanation": "노트북이 접속하면 IP 주소, first-hop 라우터 주소, DNS 서버 주소가 필요해 DHCP를 씁니다. DHCP request는 UDP, IP, 802.1 Ethernet을 거치며 각 단계에서 캡슐화됩니다. Ethernet 프레임은 LAN에 브로드캐스트되고(dest: FFFFFFFFFFFF), DHCP 서버가 내장된 라우터(168.1.1.1)가 받습니다. 라우터는 Ethernet, IP, UDP에서 차례로 역다중화해 DHCP로 넘깁니다.",
    "kind": "lesson",
    "lesson": {
     "core": [
      "노트북에 필요한 것: IP 주소, first-hop 라우터 주소, DNS 서버 주소 → DHCP 사용.",
      "캡슐화: DHCP → UDP → IP → Ethernet(802.1) → Phy.",
      "Ethernet 프레임 목적지 FFFFFFFFFFFF(브로드캐스트) → DHCP 서버가 내장된 라우터가 수신.",
      "수신측: Ethernet → IP → UDP에서 역다중화 → DHCP."
     ],
     "analogy": "편지(DHCP)를 봉투(UDP)에 넣고, 더 큰 봉투(IP), 소포 상자(Ethernet)에 차례로 넣어 동네 전체에 돌립니다. 받는 쪽은 바깥 상자부터 차례로 엽니다.",
     "examples": [
      {
       "title": "계층 따라 내려가기",
       "code": "[DHCP request]\n[UDP 68→67 | DHCP]\n[IP 0.0.0.0→255.255.255.255 | UDP | DHCP]\n[Eth dst FF:FF:FF:FF:FF:FF | IP | UDP | DHCP]",
       "lang": "",
       "codeLabel": "풀이",
       "out": "브로드캐스트 프레임",
       "note": "",
       "error": false,
       "outLabel": "답"
      }
     ],
     "steps": [
      "DHCP 메시지를 만듭니다.",
      "UDP, IP, Ethernet 헤더를 차례로 붙입니다.",
      "LAN에 브로드캐스트합니다.",
      "DHCP 서버(라우터)가 바깥 헤더부터 벗겨 DHCP까지 올립니다."
     ],
     "trap": [
      "DHCP는 TCP가 아니라 UDP 위에서 동작합니다(원문: UDP, IP, Ethernet을 거치며 캡슐화)."
     ],
     "recap": "DHCP request: DHCP→UDP→IP→Ethernet 캡슐화, 브로드캐스트(FF…FF), 라우터가 역다중화.",
     "source": "PDF 52쪽"
    },
    "quizzes": [
     [
      "DHCP request가 캡슐화되는 트랜스포트 프로토콜은?",
      [
       "UDP",
       "TCP",
       "ICMP"
      ],
      "원문: DHCP request는 UDP, IP, 802.1 Ethernet를 거치며 캡슐화."
     ],
     [
      "DHCP request를 담은 Ethernet 프레임의 목적지 주소는?",
      [
       "FFFFFFFFFFFF(브로드캐스트)",
       "DHCP 서버의 MAC 주소",
       "00:00:00:00:00:00"
      ],
      "원문: Ethernet 프레임이 LAN에 브로드캐스트되고 (dest: FFFFFFFFFFFF)."
     ]
    ],
    "image": "pages/dc10b-52.jpg",
    "text": "DHCP: 예\nDHCP\nUDP\nIP\nEth\nPhy\nDHCP\nDHCP\nDHCP\nDHCP\nDHCP\nDHCP\nDHCP\nDHCP\nDHCP\nDHCP\nUDP\nIP\nEth\nPhy\n168.1.1.1\nDHCP server 가\n내장된 라우터\n 노트북은 IP 주소 , firsthop router 의 주소 ,\nDNS server 의 주소가\n필요함 : DHCP 를\n사용한다\n DHCP request 는 UDP, IP,\n802.1 Ethernet 를 거치며 각\n단계에서 캡슐화된다\n Ethernet 프레임이 LAN 에\n브로드캐스트되고 (dest:\nFFFFFFFFFFFF), DHCP server\n가 있는 라우터에 수신된다\n Ethernet, IP, UDP 에서\n각각 역다중화되어 DHCP 로\n전달된다",
    "quiz": [
     "DHCP request가 캡슐화되는 트랜스포트 프로토콜은?",
     [
      "UDP",
      "TCP",
      "ICMP"
     ],
     "원문: DHCP request는 UDP, IP, 802.1 Ethernet를 거치며 캡슐화."
    ]
   },
   {
    "page": 53,
    "title": "DHCP 예 (2): ACK의 전달",
    "explanation": "DHCP 서버는 클라이언트의 IP 주소, first-hop 라우터의 IP 주소, DNS 서버의 이름과 IP 주소를 담은 DHCP ACK를 만듭니다. 서버 쪽에서 캡슐화된 프레임이 클라이언트로 전달되고, 클라이언트의 DHCP까지 역다중화되어 올라갑니다. 이제 클라이언트는 자신의 IP 주소, first-hop 라우터 IP 주소, DNS 서버의 이름과 IP 주소를 압니다.",
    "kind": "lesson",
    "lesson": {
     "core": [
      "서버가 만드는 DHCP ACK의 내용: client IP 주소, first-hop router IP 주소, DNS server 이름 & IP 주소.",
      "서버에서 캡슐화 → 프레임이 client로 전달 → client에서 역다중화 → DHCP.",
      "결과: client가 세 정보를 모두 알게 된다."
     ],
     "analogy": "체크인 확인서(ACK)에 방 번호, 엘리베이터 위치, 안내 데스크 번호가 함께 적혀 오는 것입니다.",
     "examples": [
      {
       "title": "ACK 전후",
       "code": "ACK 전: 내 IP ?, 게이트웨이 ?, DNS ?\nACK 후: 내 IP 192.168.1.101, 게이트웨이 192.168.1.1, DNS 68.87.71.226 …",
       "lang": "",
       "codeLabel": "풀이",
       "out": "(54쪽 Wireshark 값)",
       "note": "",
       "error": false,
       "outLabel": "답"
      }
     ],
     "steps": [
      "서버가 배정 정보를 ACK에 담습니다.",
      "UDP·IP·Ethernet으로 캡슐화해 클라이언트에 보냅니다.",
      "클라이언트가 역다중화해 DHCP가 정보를 읽고 설정합니다."
     ],
     "trap": [
      "원문의 \"DCP server\"는 DHCP server의 오타입니다."
     ],
     "recap": "DHCP ACK = IP 주소 + 게이트웨이 + DNS 정보. 받으면 클라이언트 설정 완료.",
     "source": "PDF 53쪽"
    },
    "quizzes": [
     [
      "DHCP ACK에 담기는 정보로 원문이 들지 않은 것은?",
      [
       "웹 서버의 IP 주소",
       "client의 IP 주소",
       "first-hop router의 IP 주소",
       "DNS server의 이름과 IP 주소"
      ],
      "원문 목록에 웹 서버 주소는 없습니다."
     ],
     [
      "DHCP ACK를 받은 클라이언트가 알게 되는 것은?",
      [
       "자신의 IP 주소, first-hop 라우터 IP, DNS 서버 이름·IP",
       "다른 모든 호스트의 MAC 주소",
       "목적지까지의 전체 경로"
      ],
      "원문: Client는 자신의 IP 주소, first-hop router의 IP 주소, DNS server의 이름&IP 주소를 알게 된다."
     ]
    ],
    "review": {
     "original": "DCP server 는 client 의 IP 주소 , first-hop router 의 IP 주소 , DNS server 의 이름 &IP 주소가 담긴 DHCP ACK 를 만든다",
     "checked": "\"DCP\"는 \"DHCP\"의 오타로 보입니다.",
     "label": "원문 오타 의심",
     "ask": "필요하면 강의에서 확인하세요."
    },
    "image": "pages/dc10b-53.jpg",
    "text": "DHCP: 예\n DCP server 는 client 의\nIP 주소 , first-hop\nrouter 의 IP 주소 , DNS\nserver 의 이름 &IP\n주소가 담긴 DHCP ACK\n를 만든다\nDHCP\nUDP\nIP\nEth\nPhy\nDHCP\nDHCP\nDHCP\nDHCP\nDHCP\nDHCP\nDHCP\nDHCP\nDHCP\nDHCP\nUDP\nIP\nEth\nPhy\nDHCP server 가\n내장된 라우터\n DHCP server 에서\n캡슐화되어 , 프레임이 client\n로 전달되고 , client 의\nDHCP 로 역다중화되어\n올라간다\n Client 는 자신의 IP 주\n소 , first-hop router 의\nIP 주소 , DNS server 의\n이름 &IP 주소를 알게\n된다",
    "quiz": [
     "DHCP ACK에 담기는 정보로 원문이 들지 않은 것은?",
     [
      "웹 서버의 IP 주소",
      "client의 IP 주소",
      "first-hop router의 IP 주소",
      "DNS server의 이름과 IP 주소"
     ],
     "원문 목록에 웹 서버 주소는 없습니다."
    ]
   },
   {
    "page": 54,
    "title": "DHCP Wireshark 출력 (가정 LAN)",
    "explanation": "실제 캡처 예입니다. request(Boot Request)에는 Client IP 0.0.0.0, 클라이언트 MAC 00:16:d3:23:68:8a, DHCP Message Type = DHCP Request, Requested IP Address = 192.168.1.101, Host Name \"nomad\", Parameter Request List(1 = Subnet Mask, 15 = Domain Name, 3 = Router, 6 = Domain Name Server 등)가 있습니다. reply(Boot Reply)에는 DHCP ACK, Server Identifier 192.168.1.1, Subnet Mask 255.255.255.0, Router 192.168.1.1, DNS 서버 세 개(68.87.71.226, 68.87.73.242, 68.87.64.146), Domain Name \"hsd1.ma.comcast.net.\"이 있습니다.",
    "kind": "lesson",
    "lesson": {
     "core": [
      "request: Message type Boot Request(1), Transaction ID 0x6b3a11b7, Client IP 0.0.0.0, Option 53 = DHCP Request, Option 50 Requested IP = 192.168.1.101, Option 12 Host Name = \"nomad\", Option 55 Parameter Request List.",
      "reply: Message type Boot Reply(2), 같은 Transaction ID, Option 53 = DHCP ACK, Server Identifier 192.168.1.1, Subnet Mask 255.255.255.0, Router 192.168.1.1, DNS 서버 3개, Domain Name hsd1.ma.comcast.net.",
      "Parameter Request List 의미: 1 = Subnet Mask, 15 = Domain Name, 3 = Router, 6 = Domain Name Server, 44 = NetBIOS over TCP/IP Name Server."
     ],
     "analogy": "주문서(request)에 \"방, 지도, 안내 번호 주세요\"라고 체크하면, 확인서(reply)에 그 항목들이 채워져 오는 것과 같습니다.",
     "examples": [
      {
       "title": "reply에서 설정값 찾기",
       "code": "Subnet Mask = 255.255.255.0  → /24\nRouter = 192.168.1.1         → 디폴트 게이트웨이\nDomain Name Server = 68.87.71.226, 68.87.73.242, 68.87.64.146\nServer Identifier = 192.168.1.1 → DHCP 서버(이 경우 라우터)",
       "lang": "",
       "codeLabel": "풀이",
       "out": "",
       "note": "",
       "error": false
      }
     ],
     "steps": [
      "Transaction ID로 request와 reply를 짝짓습니다.",
      "Option 53으로 메시지 종류(Request/ACK)를 확인합니다.",
      "reply의 옵션에서 mask, router, DNS 값을 읽습니다."
     ],
     "trap": [
      "이 캡처에서 192.168.1.101은 request의 Requested IP Address와 reply의 Client IP address 칸에 보입니다(reply의 Your (client) IP address 칸은 0.0.0.0). 50쪽 그림의 yiaddr과 칸 이름이 다르니 표의 값을 그대로 읽으세요.",
      "이 가정용 LAN에서는 라우터(192.168.1.1)가 DHCP 서버 역할도 합니다."
     ],
     "recap": "Wireshark: request(Option 53 Request, 요청 IP 192.168.1.101) ↔ reply(Option 53 ACK, mask /24, router·DNS 정보). 같은 Transaction ID.",
     "source": "PDF 54쪽"
    },
    "quizzes": [
     [
      "원문 Wireshark reply에서 Subnet Mask 값은?",
      [
       "255.255.255.0",
       "255.255.0.0",
       "192.168.1.1"
      ],
      "Option (t=1,l=4) Subnet Mask = 255.255.255.0."
     ],
     [
      "원문 Parameter Request List에서 3이 뜻하는 것은?",
      [
       "Router",
       "Subnet Mask",
       "Domain Name Server"
      ],
      "원문: 1 = Subnet Mask; 15 = Domain Name; 3 = Router; 6 = Domain Name Server."
     ],
     [
      "request와 reply가 같은 대화임을 보여 주는 값은?",
      [
       "Transaction ID 0x6b3a11b7",
       "Hops: 0",
       "Magic cookie"
      ],
      "두 메시지의 Transaction ID가 같습니다."
     ]
    ],
    "image": "pages/dc10b-54.jpg",
    "text": "DHCP:\nWireshark\noutput (home\nLAN)\nMessage type: Boot Request (1)\nHardware type: Ethernet\nHardware address length: 6\nHops: 0\nTransaction ID: 0x6b3a11b7\nSeconds elapsed: 0\nBootp flags: 0x0000 (Unicast)\nClient IP address: 0.0.0.0 (0.0.0.0)\nYour (client) IP address: 0.0.0.0 (0.0.0.0)\nNext server IP address: 0.0.0.0 (0.0.0.0)\nRelay agent IP address: 0.0.0.0 (0.0.0.0)\nClient MAC address: Wistron_23:68:8a (00:16:d3:23:68:8a)\nServer host name not given\nBoot file name not given\nMagic cookie: (OK)\nOption: (t=53,l=1) DHCP Message Type = DHCP Request\nOption: (61) Client identifier\nLength: 7; Value: 010016D323688A;\nHardware type: Ethernet\nClient MAC address: Wistron_23:68:8a (00:16:d3:23:68:8a)\nOption: (t=50,l=4) Requested IP Address = 192.168.1.101\nOption: (t=12,l=5) Host Name = \"nomad\"\nOption: (55) Parameter Request List\nLength: 11; Value: 010F03062C2E2F1F21F92B\n1 = Subnet Mask; 15 = Domain Name\n3 = Router; 6 = Domain Name Server\n44 = NetBIOS over TCP/IP Name Server\n……\nrequest\nMessage type: Boot Reply (2)\nHardware type: Ethernet\nHardware address length: 6\nHops: 0\nTransaction ID: 0x6b3a11b7\nSeconds elapsed: 0\nBootp flags: 0x0000 (Unicast)\nClient IP address: 192.168.1.101 (192.168.1.101)\nYour (client) IP address: 0.0.0.0 (0.0.0.0)\nNext server IP address: 192.168.1.1 (192.168.1.1)\nRelay agent IP address: 0.0.0.0 (0.0.0.0)\nClient MAC address: Wistron_23:68:8a (00:16:d3:23:68:8a)\nServer host name not given\nBoot file name not given\nMagic cookie: (OK)\nOption: (t=53,l=1) DHCP Message Type = DHCP ACK\nOption: (t=54,l=4) Server Identifier = 192.168.1.1\nOption: (t=1,l=4) Subnet Mask = 255.255.255.0\nOption: (t=3,l=4) Router = 192.168.1.1\nOption: (6) Domain Name Server\nLength: 12; Value: 445747E2445749F244574092;\nIP Address: 68.87.71.226;\nIP Address: 68.87.73.242;\nIP Address: 68.87.64.146\nOption: (t=15,l=20) Domain Name = \"hsd1.ma.comcast.net.\"\nreply",
    "quiz": [
     "원문 Wireshark reply에서 Subnet Mask 값은?",
     [
      "255.255.255.0",
      "255.255.0.0",
      "192.168.1.1"
     ],
     "Option (t=1,l=4) Subnet Mask = 255.255.255.0."
    ]
   },
   {
    "page": 55,
    "title": "조직은 subnet 주소를 어떻게 얻나?",
    "explanation": "네트워크(조직)는 ISP 주소 공간의 일부를 할당받아 subnet 부분을 얻습니다. 원문 예: ISP 블록 200.23.16.0/20을 /23 블록 8개로 나눠 조직 0(200.23.16.0/23), 조직 1(200.23.18.0/23), 조직 2(200.23.20.0/23), …, 조직 7(200.23.30.0/23)에 줍니다.",
    "kind": "lesson",
    "lesson": {
     "core": [
      "A: ISP의 주소 공간 중 일부를 할당받는다.",
      "ISP 블록: 11001000 00010111 0001|0000 00000000 = 200.23.16.0/20.",
      "조직 0: 200.23.16.0/23, 조직 1: 200.23.18.0/23, 조직 2: 200.23.20.0/23, …, 조직 7: 200.23.30.0/23.",
      "/20 → /23: 3비트를 더 써서 2^3 = 8개 블록."
     ],
     "analogy": "큰 땅(ISP 블록)을 8개 필지(조직 블록)로 똑같이 나눠 분양하는 것입니다.",
     "examples": [
      {
       "title": "블록 나누기",
       "code": "ISP: 200.23.16.0/20 → 주소 2^(32−20) = 4096개\n/23 블록 하나: 2^9 = 512개 → 4096 / 512 = 8개 조직\n세 번째 바이트: 16, 18, 20, 22, 24, 26, 28, 30 (2씩 증가)\n조직 k: 200.23.(16 + 2k).0/23",
       "lang": "",
       "codeLabel": "풀이",
       "out": "조직 7 = 200.23.30.0/23",
       "note": "",
       "error": false,
       "outLabel": "답"
      },
      {
       "title": "2진수로 보기",
       "code": "200.23.16.0/20 = 11001000 00010111 0001 0000 ...\n조직 1: 200.23.18.0/23 = 11001000 00010111 0001001 0 ...\n         ↑ /20 뒤 3비트(001)가 조직 번호",
       "lang": "",
       "codeLabel": "풀이",
       "out": "",
       "note": "",
       "error": false
      }
     ],
     "steps": [
      "ISP 블록의 prefix 길이(/20)와 조직 블록 길이(/23)를 비교합니다.",
      "늘어난 비트 수 n으로 2^n개 블록을 만듭니다.",
      "각 블록의 시작 주소를 블록 크기만큼 증가시켜 구합니다."
     ],
     "trap": [
      "/23 블록은 세 번째 바이트가 2씩 증가합니다(16, 18, 20 …). 1씩 증가한다고 생각하면 틀립니다."
     ],
     "recap": "ISP 블록 200.23.16.0/20 → /23 8개(16.0, 18.0, …, 30.0)로 조직에 분배.",
     "source": "PDF 55쪽"
    },
    "quizzes": [
     [
      "원문에서 조직 2가 받은 블록은?",
      [
       "200.23.20.0/23",
       "200.23.18.0/23",
       "200.23.22.0/23"
      ],
      "조직 k = 200.23.(16+2k).0/23 → k=2면 20."
     ],
     [
      "/20 블록을 /23 블록들로 나누면 몇 개가 되는가?",
      [
       "8",
       "3",
       "16"
      ],
      "23 − 20 = 3비트 → 2^3 = 8."
     ]
    ],
    "image": "pages/dc10b-55.jpg",
    "text": "IP 주소 : 주소를 얻으려면 ?\nQ: 네트워크는 어떻게 IP 주소에서 subnet 부분을\n식별하는가 ?\nA: ISP 의 주소 공간 중 일부를 할당받는다\nISP 의 블록\n11001000 00010111 00010000 00000000\n조직 0\n조직 1\n조직 2\n...\n11001000 00010111 00010000 00000000 200.23.16.0/23\n11001000 00010111 00010010 00000000 200.23.18.0/23\n11001000 00010111 00010100 00000000 200.23.20.0/23\n…..\n….\n….\n조직 7\n11001000 00010111 00011110 00000000\n200.23.16.0/20\n200.23.30.0/23",
    "quiz": [
     "원문에서 조직 2가 받은 블록은?",
     [
      "200.23.20.0/23",
      "200.23.18.0/23",
      "200.23.22.0/23"
     ],
     "조직 k = 200.23.(16+2k).0/23 → k=2면 20."
    ]
   },
   {
    "page": 56,
    "title": "계층적 주소 체계: 경로 집약",
    "explanation": "계층적 주소 체계 덕분에 라우팅 정보를 효율적으로 광고할 수 있습니다. Fly-By-Night-ISP는 조직 0~7의 /23 블록을 일일이 알리지 않고 \"200.23.16.0/20으로 시작하는 주소를 가진 모두를 내게 보내시오\"라고 하나로 묶어 인터넷에 광고합니다(route aggregation). ISPs-R-Us는 \"199.31.0.0/16\"을 광고합니다.",
    "kind": "lesson",
    "lesson": {
     "core": [
      "경로 집약(route aggregation): 여러 하위 블록을 하나의 상위 prefix로 묶어 광고.",
      "Fly-By-Night-ISP: 조직 0~7(/23 × 8) → \"200.23.16.0/20으로 시작하는 주소는 내게\".",
      "ISPs-R-Us: \"199.31.0.0/16으로 시작하는 주소는 내게\".",
      "효과: 인터넷 라우터들의 테이블 항목 수가 줄어든다."
     ],
     "analogy": "택배사는 \"서울 강남구 역삼동 1~800번지\" 대신 \"강남구 전체는 이쪽\"이라고만 알려 주면 됩니다.",
     "examples": [
      {
       "title": "광고 항목 수",
       "code": "집약하지 않으면: 200.23.16.0/23, 18.0/23, …, 30.0/23 → 8개 항목\n집약하면: 200.23.16.0/20 → 1개 항목",
       "lang": "",
       "codeLabel": "풀이",
       "out": "8 → 1",
       "note": "",
       "error": false,
       "outLabel": "답"
      }
     ],
     "steps": [
      "ISP가 가진 하위 블록들이 하나의 상위 prefix 안에 있는지 확인합니다.",
      "상위 prefix 하나로 광고합니다.",
      "외부 라우터는 그 prefix로 오는 패킷을 ISP에 보냅니다."
     ],
     "trap": [
      "집약은 블록들이 연속되어 하나의 prefix로 묶일 때 가능합니다(교재 보충)."
     ],
     "recap": "경로 집약: 하위 블록 여러 개를 상위 prefix 하나(200.23.16.0/20)로 광고 → 라우팅 정보 축소.",
     "source": "PDF 56쪽"
    },
    "quizzes": [
     [
      "Fly-By-Night-ISP가 인터넷에 광고하는 prefix는?",
      [
       "200.23.16.0/20",
       "200.23.16.0/23",
       "199.31.0.0/16"
      ],
      "원문: \"200.23.16.0/20으로 시작하는 주소를 가진 모두를 내게 보내시오\"."
     ],
     [
      "여러 하위 주소 블록을 하나의 prefix로 묶어 광고하는 것을 무엇이라 하는가?",
      [
       "경로 집약(route aggregation)",
       "단편화",
       "터널링"
      ],
      "원문 제목: 계층적 주소체계: 경로집약(route aggregation)."
     ]
    ],
    "image": "pages/dc10b-56.jpg",
    "text": "계층적 주소체계 : 경로집약 (route\naggregation)\n계층적 주소체계로 라우팅 정보의 효율적 광고가 가능하다 :\n조직 0\n200.23.16.0/23\n조직 1\n200.23.18.0/23\n조직 2\n200.23.20.0/23\n조직 7\n.\n.\n.\n.\n.\n.\nFly-By-Night-ISP\n“200.23.16.0/20\n으로 시작하는 주소를\n가진 모두를 내게\n보내시오”\nInternet\n200.23.30.0/23\nISPs-R-Us\n“199.31.0.0/16\n으로 시작하는 주소를\n가진 모두를 내게\n보내시오”",
    "quiz": [
     "Fly-By-Night-ISP가 인터넷에 광고하는 prefix는?",
     [
      "200.23.16.0/20",
      "200.23.16.0/23",
      "199.31.0.0/16"
     ],
     "원문: \"200.23.16.0/20으로 시작하는 주소를 가진 모두를 내게 보내시오\"."
    ]
   },
   {
    "page": 57,
    "title": "더 구체적인 경로와 최장 프리픽스 대응",
    "explanation": "조직 1이 ISP를 ISPs-R-Us로 옮겼지만 주소 200.23.18.0/23은 그대로 쓰는 상황입니다. 이제 ISPs-R-Us는 \"199.31.0.0/16 또는 200.23.18.0/23으로 시작하는 주소는 내게\"라고 광고하고, Fly-By-Night-ISP는 여전히 \"200.23.16.0/20\"을 광고합니다. 조직 1의 주소는 두 광고에 모두 들어맞지만, 라우터는 더 긴(구체적인) /23을 고르므로 패킷이 ISPs-R-Us로 갑니다. 이것이 최장 프리픽스 대응을 쓰는 이유입니다.",
    "kind": "lesson",
    "lesson": {
     "core": [
      "상황: 조직 1이 ISPs-R-Us로 이동, 주소 200.23.18.0/23 유지.",
      "ISPs-R-Us 광고: 199.31.0.0/16 또는 200.23.18.0/23.",
      "Fly-By-Night-ISP 광고: 200.23.16.0/20(변경 없음).",
      "조직 1행 주소는 /20과 /23 모두 일치 → 최장 프리픽스(/23) → ISPs-R-Us."
     ],
     "analogy": "\"강남구 전체는 A택배\"라는 안내와 \"역삼동 18번지는 B택배\"라는 안내가 같이 있으면, 더 구체적인 후자를 따릅니다.",
     "examples": [
      {
       "title": "어디로 가나?",
       "code": "목적지 200.23.18.5\n200.23.16.0/20 일치? 200.23.16.0~200.23.31.255 → 예 (20비트)\n200.23.18.0/23 일치? 200.23.18.0~200.23.19.255 → 예 (23비트)\n최장: /23 → ISPs-R-Us",
       "lang": "",
       "codeLabel": "풀이",
       "out": "ISPs-R-Us",
       "note": "",
       "error": false,
       "outLabel": "답"
      },
      {
       "title": "다른 조직은?",
       "code": "목적지 200.23.20.9 (조직 2)\n/20만 일치 → Fly-By-Night-ISP",
       "lang": "",
       "codeLabel": "풀이",
       "out": "Fly-By-Night-ISP",
       "note": "",
       "error": false,
       "outLabel": "답"
      }
     ],
     "steps": [
      "목적지 주소와 들어맞는 광고 prefix를 모두 찾습니다.",
      "가장 긴 prefix를 고릅니다.",
      "그 prefix를 광고한 ISP 쪽으로 보냅니다."
     ],
     "trap": [
      "Fly-By-Night-ISP가 /20 광고를 바꾸지 않아도 조직 1의 트래픽이 올바르게 갑니다. 최장 프리픽스 대응 덕분입니다."
     ],
     "recap": "더 구체적인 경로(/23)가 덜 구체적인 경로(/20)보다 우선 → 최장 프리픽스 대응의 이유.",
     "source": "PDF 57쪽"
    },
    "quizzes": [
     [
      "조직 1(200.23.18.0/23)로 가는 패킷이 ISPs-R-Us로 가는 이유는?",
      [
       "200.23.18.0/23이 200.23.16.0/20보다 더 긴(구체적인) prefix라서",
       "ISPs-R-Us가 먼저 광고해서",
       "/20이 더 긴 prefix라서"
      ],
      "최장 프리픽스 대응: 더 긴 prefix를 사용."
     ],
     [
      "목적지 200.23.20.9(조직 2)로 가는 패킷은 어느 ISP로 가는가?",
      [
       "Fly-By-Night-ISP",
       "ISPs-R-Us",
       "둘 다로 복사"
      ],
      "200.23.18.0/23에는 들지 않고 /20에만 들어맞습니다."
     ]
    ],
    "image": "pages/dc10b-57.jpg",
    "text": "계층적 주소체계 : 더 구체적인 경로\nISPs-R-Us 는 조직 1에 대한 더 구체적인 경로를 가지게 됨\n조직 0\n200.23.16.0/23\n조직 2\n200.23.20.0/23\n.\n.\n.\n조직 7\n.\n.\n.\nFly-By-Night-ISP\n“200.23.16.0/20\n으로 시작하는 주소를\n가진 모두를 내게\n보내시오”\nInternet\n200.23.30.0/23\nISPs-R-Us\n조직 1\n200.23.18.0/23\n“199.31.0.0/16\n또는 200.23.18.0/23\n으로 시작하는 주소를\n가진 모두를 내게\n보내시오 ”",
    "quiz": [
     "조직 1(200.23.18.0/23)로 가는 패킷이 ISPs-R-Us로 가는 이유는?",
     [
      "200.23.18.0/23이 200.23.16.0/20보다 더 긴(구체적인) prefix라서",
      "ISPs-R-Us가 먼저 광고해서",
      "/20이 더 긴 prefix라서"
     ],
     "최장 프리픽스 대응: 더 긴 prefix를 사용."
    ]
   },
   {
    "page": 58,
    "title": "ISP는 주소 블록을 어떻게 얻나?",
    "explanation": "ISP는 ICANN(Internet Corporation for Assigned Names and Numbers)에서 주소 블록을 받습니다. ICANN은 주소를 할당하고, DNS를 관리하며, 도메인 이름을 부여하고 분쟁을 해결합니다.",
    "kind": "lesson",
    "lesson": {
     "core": [
      "A: ICANN — Internet Corporation for Assigned Names and Numbers (http://www.icann.org/).",
      "ICANN의 일: 주소 할당 / DNS 관리 / 도메인 이름 부여·분쟁 해결."
     ],
     "analogy": "땅의 최상위 관리청(ICANN)이 큰 구역을 개발사(ISP)에 주고, 개발사가 다시 개인(조직)에게 나눠 주는 구조입니다.",
     "examples": [
      {
       "title": "주소 할당의 계층",
       "code": "ICANN → ISP (예: 200.23.16.0/20) → 조직 (예: 200.23.18.0/23) → 호스트 (DHCP로 200.23.18.5)",
       "lang": "",
       "codeLabel": "풀이",
       "out": "위에서 아래로 블록이 잘게 나뉜다",
       "note": "",
       "error": false,
       "outLabel": "답"
      }
     ],
     "steps": [
      "ICANN이 ISP에 큰 블록을 줍니다.",
      "ISP가 조직에 작은 블록을 줍니다.",
      "조직이 호스트에 주소를 줍니다(수동 또는 DHCP)."
     ],
     "trap": [
      "ICANN은 주소만이 아니라 DNS 관리와 도메인 이름 부여도 맡습니다."
     ],
     "recap": "ISP의 주소 블록은 ICANN이 할당. ICANN은 주소 할당·DNS 관리·도메인 이름 부여.",
     "source": "PDF 58쪽"
    },
    "quizzes": [
     [
      "ISP가 주소 블록을 얻는 곳은?",
      [
       "ICANN",
       "DHCP 서버",
       "IETF"
      ],
      "원문: A: ICANN: Internet Corporation for Assigned Names and Numbers."
     ],
     [
      "원문이 든 ICANN의 역할이 아닌 것은?",
      [
       "패킷 포워딩",
       "주소 할당",
       "DNS 관리",
       "도메인 이름 부여와 분쟁 해결"
      ],
      "ICANN은 패킷을 포워딩하지 않습니다."
     ]
    ],
    "image": "pages/dc10b-58.jpg",
    "text": "IP 주소 체계 : 마지막으로 ...\nQ: ISP 는 주소 블록을 어떻게 얻는가 ?\nA: ICANN: Internet Corporation for Assigned\nNames and Numbers\nhttp://www.icann.org/\n• 주소들을 할당함\n• DNS 를 관리함\n• 도메인 이름을 부여하고 , 분쟁을 해결함",
    "quiz": [
     "ISP가 주소 블록을 얻는 곳은?",
     [
      "ICANN",
      "DHCP 서버",
      "IETF"
     ],
     "원문: A: ICANN: Internet Corporation for Assigned Names and Numbers."
    ]
   },
   {
    "page": 59,
    "title": "네트워크 주소 변환(NAT)",
    "explanation": "NAT 그림은 사설 네트워크(예: 가정용, 10.0.0/24)와 외부 인터넷 사이의 NAT 라우터(외부 주소 138.76.29.7)를 보여 줍니다. 사설 네트워크에서 나가는 모든 datagram은 같은 하나의 출발지 NAT IP 주소 138.76.29.7과 서로 다른 출발지 포트 번호를 갖습니다. 출발지나 목적지가 내부인 datagram은 원래대로 10.0.0/24 주소를 씁니다.",
    "kind": "lesson",
    "lesson": {
     "core": [
      "사설 네트워크: 10.0.0/24 — 10.0.0.1, 10.0.0.2, 10.0.0.3 (라우터 내부 인터페이스 10.0.0.4).",
      "NAT 라우터의 외부 주소: 138.76.29.7.",
      "나가는 모든 datagram: 출발지 IP = 138.76.29.7 하나, 출발지 포트 번호는 서로 다름.",
      "내부끼리의 datagram: 10.0.0/24 주소 그대로 사용."
     ],
     "analogy": "회사 대표번호(138.76.29.7) 하나로 모든 직원이 외부에 전화하고, 내선번호(포트)로 누구 전화인지 구분하는 것과 같습니다.",
     "examples": [
      {
       "title": "바깥에서 보이는 모습",
       "code": "내부: 10.0.0.1, 10.0.0.2, 10.0.0.3 (세 대)\n외부 인터넷이 보는 출발지: 138.76.29.7:5001, 138.76.29.7:5002, ...\n→ 외부에서는 주소 하나로 보임",
       "lang": "",
       "codeLabel": "풀이",
       "out": "주소 1개 + 포트 여러 개",
       "note": "포트 값 5002는 설명용 예",
       "error": false,
       "outLabel": "답"
      }
     ],
     "steps": [
      "내부 호스트가 외부로 datagram을 보냅니다.",
      "NAT 라우터가 출발지를 138.76.29.7과 새 포트로 바꿉니다.",
      "내부끼리 통신할 때는 바꾸지 않습니다."
     ],
     "trap": [
      "10.0.0/24 같은 사설 주소는 내부에서만 쓰이고, 외부 인터넷에는 NAT 주소 138.76.29.7만 보입니다."
     ],
     "recap": "NAT: 사설망(10.0.0/24)에서 나가는 datagram은 모두 같은 NAT IP(138.76.29.7) + 서로 다른 포트.",
     "source": "PDF 59쪽"
    },
    "quizzes": [
     [
      "원문 그림에서 사설 네트워크를 나가는 datagram의 출발지 IP 주소는?",
      [
       "138.76.29.7",
       "10.0.0.1",
       "10.0.0.4"
      ],
      "원문: 모든 데이터그램은 동일한 단일 소스 NAT IP 주소인 138.76.29.7."
     ],
     [
      "NAT 뒤 여러 호스트의 나가는 datagram을 서로 구분하는 값은?",
      [
       "서로 다른 출발지 포트 번호",
       "서로 다른 출발지 IP 주소",
       "TTL 값"
      ],
      "원문: 동일한 NAT IP 주소 및 다른 소스 포트 번호들을 지닌다."
     ]
    ],
    "image": "pages/dc10b-59.jpg",
    "text": "네트워크주소변환 (NAT,network address\ntranslation)\n외부\n인터넷\n사설 네트워크\n( 예 : 가정용 네트워크 )\n10.0.0/24\n10.0.0.1\n10.0.0.4\n10.0.0.2\n138.76.29.7\n10.0.0.3\n사설 네트워크에서나가는\n모든 데이터그램은 동일한 단일\n소스 NAT IP 주소인\n138.76.29.7 및 다른 소스 포트\n번호들을 지닌다\n출발지나 목적지가 이 네트워크\n내부인 데이터그램은 해당 주소로\n10.0.0/24 를 사용한다 ( 원래 그랬듯이 )",
    "quiz": [
     "원문 그림에서 사설 네트워크를 나가는 datagram의 출발지 IP 주소는?",
     [
      "138.76.29.7",
      "10.0.0.1",
      "10.0.0.4"
     ],
     "원문: 모든 데이터그램은 동일한 단일 소스 NAT IP 주소인 138.76.29.7."
    ]
   },
   {
    "page": 60,
    "title": "NAT의 사용 동기",
    "explanation": "외부에서 보면 사설 네트워크는 IP 주소를 단 하나만 씁니다. 그래서 ISP에서 주소 범위가 아니라 주소 하나만 받으면 되고, 외부에 알리지 않고 내부 장비 주소를 바꿀 수 있으며, 내부 주소를 바꾸지 않고 ISP를 바꿀 수 있고, 내부 장비 주소를 외부에 드러내지 않아 보안상 이점이 있습니다.",
    "kind": "lesson",
    "lesson": {
     "core": [
      "ISP로부터 모든 장비용 주소 범위가 아닌 단 하나의 주소만 얻으면 된다.",
      "외부에 알리지 않고 내부 장비 주소를 변경할 수 있다.",
      "내부 장비 주소를 바꾸지 않고 ISP를 바꿀 수 있다.",
      "내부 장비 주소를 외부에 명시하지 않는다(보안 측면의 장점)."
     ],
     "analogy": "아파트 단지 대표 주소 하나만 외부에 알리면, 단지 안에서 호수를 바꾸든 관리 회사를 바꾸든 외부 사람은 신경 쓰지 않아도 됩니다.",
     "examples": [
      {
       "title": "ISP를 바꿀 때",
       "code": "ISP A → ISP B로 변경\nNAT 외부 주소: 138.76.29.7 → 새 주소 하나만 바뀜\n내부: 10.0.0.1~10.0.0.3 그대로\n→ 내부 장비 설정 변경 불필요",
       "lang": "",
       "codeLabel": "풀이",
       "out": "",
       "note": "",
       "error": false
      }
     ],
     "steps": [
      "외부에서는 NAT 주소 하나만 보입니다.",
      "내부 주소는 외부와 독립적으로 관리합니다.",
      "그래서 주소 절약·관리 편의·보안 이점이 생깁니다."
     ],
     "trap": [
      "\"보안 측면의 장점\"은 내부 주소가 외부에 드러나지 않는다는 뜻입니다. NAT가 방화벽을 대신한다는 뜻은 아닙니다(교재 보충)."
     ],
     "recap": "NAT 동기: 주소 하나만 받으면 됨, 내부 주소 변경 자유, ISP 변경 자유, 내부 주소 은닉.",
     "source": "PDF 60쪽"
    },
    "quizzes": [
     [
      "원문이 든 NAT의 사용 동기가 아닌 것은?",
      [
       "모든 내부 장비가 외부에서 직접 접속 가능해진다",
       "ISP에서 주소 하나만 받으면 된다",
       "내부 주소를 바꾸지 않고 ISP를 바꿀 수 있다",
       "내부 장비 주소를 외부에 드러내지 않는다"
      ],
      "외부에서 내부 장비로 직접 접속하기는 오히려 어려워집니다(63쪽 NAT traversal)."
     ],
     [
      "NAT를 쓰면 외부에서 볼 때 사설 네트워크는 IP 주소를 몇 개 쓰는 것처럼 보이는가?",
      [
       "단 하나",
       "내부 장비 수만큼",
       "0개"
      ],
      "원문: 외부에서 보면 사설 네트워크에서는 단 하나의 IP 주소만을 사용."
     ]
    ],
    "image": "pages/dc10b-60.jpg",
    "text": "네트워크주소변환 (NAT)\n사용동기 : 외부에서 보면 사설 네트워크에서는 단\n하나의 IP 주소만을 사용한다 :\n 모든 장비에 대해 일련의 주소가 아닌 단 하나의\n주소만 ISP 로부터 얻으면 된다\n 외부에 알릴 필요 없이 사설 네트워크 내부 장비의\n주소를 변경할 수 있다\n 사설 네트워크 내부 장비의 주소를 변경할 필요\n없이 ISP 를 바꿀 수 있다\n 사설 네트워크의 장비의 주소를 외부에 명시하지\n않아도 된다 ( 보안측면의 장점 )",
    "quiz": [
     "원문이 든 NAT의 사용 동기가 아닌 것은?",
     [
      "모든 내부 장비가 외부에서 직접 접속 가능해진다",
      "ISP에서 주소 하나만 받으면 된다",
      "내부 주소를 바꾸지 않고 ISP를 바꿀 수 있다",
      "내부 장비 주소를 외부에 드러내지 않는다"
     ],
     "외부에서 내부 장비로 직접 접속하기는 오히려 어려워집니다(63쪽 NAT traversal)."
    ]
   },
   {
    "page": 61,
    "title": "NAT 라우터가 하는 일",
    "explanation": "NAT 라우터의 구현은 세 가지 일입니다. 나가는 datagram은 (출발지 IP, 포트)를 (NAT IP, 새 포트)로 바꿉니다(상대방은 그 주소로 응답). 모든 (출발지 IP, 포트) ↔ (NAT IP, 새 포트) 변환 쌍을 NAT 변환 테이블에 기록합니다. 들어오는 datagram은 목적지 (NAT IP, 새 포트)를 테이블에 저장된 (원래 IP, 포트)로 바꿉니다.",
    "kind": "lesson",
    "lesson": {
     "core": [
      "나가는 datagram: (출발지 IP, port #) → (NAT IP, 새 port #)로 변환.",
      "상대 client/server는 (NAT IP, 새 port #)를 목적지로 응답.",
      "NAT 변환 테이블에 모든 변환 쌍 기록.",
      "들어오는 datagram: 목적지 (NAT IP, 새 port #) → 테이블의 (원래 IP, port #)로 변환."
     ],
     "analogy": "회사 교환원이 \"외부 회선 5001번 = 내선 3345번 김 대리\"라고 장부에 적어 두고, 5001번으로 걸려 오는 전화를 김 대리에게 돌려 주는 것입니다.",
     "examples": [
      {
       "title": "방향별 변환",
       "code": "나갈 때: 출발지 (10.0.0.1, 3345) → (138.76.29.7, 5001), 테이블에 기록\n들어올 때: 목적지 (138.76.29.7, 5001) → 테이블 조회 → (10.0.0.1, 3345)",
       "lang": "",
       "codeLabel": "풀이",
       "out": "",
       "note": "",
       "error": false
      }
     ],
     "steps": [
      "나가는 datagram의 출발지 IP·포트를 NAT 주소·새 포트로 바꿉니다.",
      "그 쌍을 변환 테이블에 기록합니다.",
      "응답이 오면 목적지 NAT 주소·포트로 테이블을 찾아 원래 주소·포트로 바꿔 내부로 보냅니다."
     ],
     "trap": [
      "나갈 때는 \"출발지\"를, 들어올 때는 \"목적지\"를 바꿉니다. 방향에 따라 바꾸는 필드가 다릅니다."
     ],
     "recap": "NAT: 나갈 때 출발지 (IP, port) → (NAT IP, 새 port) + 테이블 기록, 들어올 때 목적지를 테이블로 되돌림.",
     "source": "PDF 61쪽"
    },
    "quizzes": [
     [
      "NAT 라우터가 외부에서 들어오는 datagram에서 바꾸는 필드는?",
      [
       "목적지 IP 주소와 포트",
       "출발지 IP 주소와 포트",
       "TTL과 checksum만"
      ],
      "원문: 들어오는 datagram의 도착지 필드의 (NAT IP 주소, 새 port #)를 변환."
     ],
     [
      "NAT가 변환 쌍을 기록해 두는 곳은?",
      [
       "NAT 변환 테이블",
       "forwarding table",
       "DNS 캐시"
      ],
      "원문: NAT 변환 테이블에 기록한다."
     ]
    ],
    "image": "pages/dc10b-61.jpg",
    "text": "네트워크주소변환 (NAT)\n구현 : NAT 라우터의 할 일 :\n 나가는 datagram: 외부로 나가는 모든 datagram 의 (\n출발지 IP 주소 , port #) 를 (NAT IP 주소 , 새 port #) 로\n변환한다\n. . . 상대방 clients/server 는 목적지 주소로 (NAT IP\n주소 , 새 port #) 를 사용해 응답할 것이다\n 모든 ( 출발지 IP 주소 , port #) - (NAT IP 주소 , 새 port\n#) 변환 쌍을 (NAT 변환 테이블에 ) 기록한다\n 들어오는 datagram: 외부에서 들어오는 모든 datagram\n의 도착지 필드의 (NAT IP 주소 , 새 port #) 를 NAT\n테이블에 저장된 해당 ( 출발지 IP 주소 , port #) 로\n변환한다",
    "quiz": [
     "NAT 라우터가 외부에서 들어오는 datagram에서 바꾸는 필드는?",
     [
      "목적지 IP 주소와 포트",
      "출발지 IP 주소와 포트",
      "TTL과 checksum만"
     ],
     "원문: 들어오는 datagram의 도착지 필드의 (NAT IP 주소, 새 port #)를 변환."
    ]
   },
   {
    "page": 62,
    "title": "NAT 동작 예: 4단계",
    "explanation": "① 호스트 10.0.0.1이 128.119.40.186:80으로 datagram을 보냅니다(S: 10.0.0.1, 3345 / D: 128.119.40.186, 80). ② NAT 라우터는 출발지를 10.0.0.1, 3345에서 138.76.29.7, 5001로 바꾸고 테이블을 갱신합니다(WAN 138.76.29.7, 5001 ↔ LAN 10.0.0.1, 3345). ③ 상대편 응답이 도착합니다(S: 128.119.40.186, 80 / D: 138.76.29.7, 5001). ④ NAT 라우터는 목적지를 138.76.29.7, 5001에서 10.0.0.1, 3345로 바꿉니다.",
    "kind": "lesson",
    "lesson": {
     "core": [
      "1: S 10.0.0.1, 3345 → D 128.119.40.186, 80.",
      "2: NAT가 S를 138.76.29.7, 5001로 변환, 테이블에 (138.76.29.7, 5001) ↔ (10.0.0.1, 3345) 기록.",
      "3: 응답 S 128.119.40.186, 80 → D 138.76.29.7, 5001.",
      "4: NAT가 D를 10.0.0.1, 3345로 변환해 내부로 전달."
     ],
     "analogy": "편지 왕복에서 회사 우편실이 나가는 봉투의 보낸 사람을 \"회사 대표 주소, 사서함 5001\"로 바꿔 쓰고, 답장이 사서함 5001로 오면 원래 직원에게 전달하는 것입니다.",
     "examples": [
      {
       "title": "네 단계의 주소",
       "code": "단계  출발지                 목적지\n1     10.0.0.1:3345          128.119.40.186:80\n2     138.76.29.7:5001       128.119.40.186:80\n3     128.119.40.186:80      138.76.29.7:5001\n4     128.119.40.186:80      10.0.0.1:3345",
       "lang": "",
       "codeLabel": "풀이",
       "out": "",
       "note": "",
       "error": false
      },
      {
       "title": "NAT 변환 테이블",
       "code": "WAN 측 주소           LAN 측 주소\n138.76.29.7, 5001  ↔  10.0.0.1, 3345",
       "lang": "",
       "codeLabel": "풀이",
       "out": "",
       "note": "",
       "error": false
      }
     ],
     "steps": [
      "내부 호스트가 보낸 datagram의 출발지를 확인합니다.",
      "NAT가 바꾼 출발지(WAN 측)와 원래 출발지(LAN 측)를 테이블에 적습니다.",
      "응답의 목적지(WAN 측)를 테이블에서 찾습니다.",
      "LAN 측 주소로 바꿔 내부 호스트에 넘깁니다."
     ],
     "trap": [
      "외부 서버(128.119.40.186)는 10.0.0.1을 전혀 모릅니다. 서버가 보는 상대는 138.76.29.7:5001입니다."
     ],
     "recap": "NAT 4단계: 내부 → (출발지 변환·기록) → 외부 응답 → (목적지 되돌림) → 내부.",
     "source": "PDF 62쪽"
    },
    "quizzes": [
     [
      "원문 예 2단계에서 NAT 라우터가 바꾼 출발지 주소·포트는?",
      [
       "138.76.29.7, 5001",
       "10.0.0.1, 3345",
       "128.119.40.186, 80"
      ],
      "원문: 10.0.0.1, 3345에서 138.76.29.7, 5001로 바꾸고 테이블을 갱신."
     ],
     [
      "원문 예 3단계에서 외부 서버의 응답 목적지는?",
      [
       "138.76.29.7, 5001",
       "10.0.0.1, 3345",
       "10.0.0.4, 80"
      ],
      "외부 서버는 NAT 주소·포트로 응답합니다."
     ],
     [
      "NAT 변환 테이블의 LAN 측 주소는?",
      [
       "10.0.0.1, 3345",
       "138.76.29.7, 5001",
       "128.119.40.186, 80"
      ],
      "WAN 측 138.76.29.7, 5001 ↔ LAN 측 10.0.0.1, 3345."
     ]
    ],
    "image": "pages/dc10b-62.jpg",
    "text": "네트워크주소변환 (NAT)\nNAT 변환 테이블\nWAN 측 주소\nLAN 측 주소\n1: host 10.0.0.1 가\n2: NAT 라우터는\n128.119.40.186, 80\ndatagram 의 출발지\n에 데이터그램을 전송\n주소를 10.0.0.1, 3345 138.76.29.7, 5001 10.0.0.1, 3345\n……\n에서 138.76.29.7,5001 ……\n로 바꾸고 테이블을\n갱신한다\nS: 10.0.0.1, 3345\nD: 128.119.40.186, 80\n1\n2\nS: 138.76.29.7, 5001\nD: 128.119.40.186, 80\n138.76.29.7\nS: 128.119.40.186, 80\nD: 138.76.29.7, 5001\n3\n3: 상대편의 응답이 도착\n목적지 주소는 :\n138.76.29.7, 5001\n* Check out the online interactive exercises for more\nexamples: http://gaia.cs.umass.edu/kurose_ross/interactive/\n10.0.0.4\nS: 128.119.40.186, 80\nD: 10.0.0.1, 3345\n10.0.0.1\n10.0.0.2\n4\n10.0.0.3\n4: NAT 라우터는\n목적지 주소를\n138.76.29.7, 5001 에서 10.0.0.1, 3345 로\n변환한다",
    "quiz": [
     "원문 예 2단계에서 NAT 라우터가 바꾼 출발지 주소·포트는?",
     [
      "138.76.29.7, 5001",
      "10.0.0.1, 3345",
      "128.119.40.186, 80"
     ],
     "원문: 10.0.0.1, 3345에서 138.76.29.7, 5001로 바꾸고 테이블을 갱신."
    ]
   },
   {
    "page": 63,
    "title": "NAT의 한계와 논란",
    "explanation": "포트 번호 필드는 16비트이므로 NAT 주소 하나로 60,000여 개의 동시 연결이 가능합니다. 그러나 NAT는 논란이 있습니다: 라우터는 원래 계층 3까지만 처리해야 하고, 주소 부족은 IPv6로 해결해야 하며, 포트 번호는 원래 호스트가 아니라 프로세스를 구분하려는 것이고, 응용 개발자는 NAT 가능성을 염두에 둬야 합니다(예: P2P). NAT 내부 서버에 외부 client가 접속하려면 NAT traversal이 필요합니다.",
    "kind": "lesson",
    "lesson": {
     "core": [
      "포트 필드 16-bit → 하나의 주소로 60,000여 개 동시 연결.",
      "논란 ① 라우터는 원래 계층 3까지만 처리해야 한다(NAT는 포트, 즉 계층 4를 바꿈).",
      "논란 ② 주소 부족 문제는 IPv6로 해결해야 한다.",
      "논란 ③ 포트 번호는 원래 호스트가 아닌 프로세스를 구분하기 위한 것.",
      "논란 ④ 응용 개발자가 NAT 가능성을 고려해야 한다(예: P2P).",
      "NAT traversal: client가 NAT 내부의 server에 접속하려면?"
     ],
     "analogy": "대표번호 하나에 내선이 6만 개까지 가능하지만, 외부에서 내선 직원에게 먼저 전화 걸기는 어렵습니다(교환원이 연결 기록이 없으면 모름).",
     "examples": [
      {
       "title": "16비트 포트로 가능한 수",
       "code": "2^16 = 65,536개 포트\n잘 알려진 포트 등을 빼면 \"60,000여 개\" 동시 연결",
       "lang": "",
       "codeLabel": "풀이",
       "out": "약 6만",
       "note": "",
       "error": false,
       "outLabel": "답"
      }
     ],
     "steps": [
      "NAT는 포트를 바꾸므로 계층 4 정보를 건드립니다.",
      "그래서 계층 원칙·포트 의미와 충돌한다는 비판이 있습니다.",
      "외부에서 먼저 들어오는 연결은 테이블에 항목이 없어 NAT traversal이 필요합니다."
     ],
     "trap": [
      "NAT traversal 문제는 내부에서 시작하지 않은 연결(외부 → 내부 서버)에서 생깁니다.",
      "60,000여 연결은 포트 필드가 16비트라서 나온 수입니다."
     ],
     "recap": "NAT: 16비트 포트로 6만여 연결. 논란: 계층 위반·IPv6로 해결해야·포트 의미 변질·P2P 고려. 외부→내부 접속은 NAT traversal.",
     "source": "PDF 63쪽"
    },
    "quizzes": [
     [
      "NAT 주소 하나로 60,000여 개의 동시 연결이 가능한 이유는?",
      [
       "포트 번호 필드가 16-bit라서",
       "IP 주소가 32-bit라서",
       "TTL이 8-bit라서"
      ],
      "원문: port 번호 필드는 16-bit이므로 60,000여 동시 연결 가능."
     ],
     [
      "원문에서 NAT에 대한 논란으로 든 것이 아닌 것은?",
      [
       "NAT는 단편화를 금지한다",
       "라우터는 원래 계층 3까지만 처리해야 한다",
       "주소 부족은 IPv6로 해결해야 한다",
       "포트번호는 원래 프로세스를 구분하기 위한 것이다"
      ],
      "단편화 금지는 IPv6의 특징(65쪽)입니다."
     ],
     [
      "외부 client가 NAT 내부의 server에 접속하는 문제를 무엇이라 하는가?",
      [
       "NAT traversal",
       "route aggregation",
       "HOL blocking"
      ],
      "원문: NAT traversal 도구."
     ]
    ],
    "image": "pages/dc10b-63.jpg",
    "text": "네트워크주소변환 (NAT)\n port 번호 필드는 16-bit 이므로 :\n• 하나의 주소로 60,000 여 동시 연결 가능 !\n NAT 는 논란의 소지가 있다 :\n• 라우터는 원래 계층 3 까지만 처리해야 한다\n• 주소 부족 문제는 IPv6 로 해결해야 한다\n• 포트번호는 원래 호스트가 아닌 프로세스를\n구분하기 위한 것이다\n• 응용 개발자는 NAT 이 사용될 가능성을 염두에\n두어야 한다 ( 예 : P2P 응용 )\n• NAT traversal 도구 : client 가 NAT 내부의\nserver 에 접속하고자 한다면 ?",
    "quiz": [
     "NAT 주소 하나로 60,000여 개의 동시 연결이 가능한 이유는?",
     [
      "포트 번호 필드가 16-bit라서",
      "IP 주소가 32-bit라서",
      "TTL이 8-bit라서"
     ],
     "원문: port 번호 필드는 16-bit이므로 60,000여 동시 연결 가능."
    ]
   },
   {
    "page": 64,
    "title": "4장 개요 · IPv6",
    "explanation": "차례 쪽입니다. 이제 4.3절의 마지막 주제인 IPv6(동기, datagram 형식, IPv4와의 차이, 전환과 터널링)를 봅니다.",
    "kind": "structure",
    "role": "목차",
    "image": "pages/dc10b-64.jpg",
    "text": "Chapter 4: outline\n4.1 Overview of Network 4.4 Generalized Forward\nlayer\nand SDN\n• data plane\n• match\n• control plane\n• action\n• OpenFlow\n4.2 What’s inside a router\nexamples of match4.3 IP: Internet Protocol\nplus-action in action\n• datagram format\n• fragmentation\n• IPv4 addressing\n• network address\ntranslation\n• IPv6",
    "quiz": null
   },
   {
    "page": 65,
    "title": "IPv6의 동기와 핵심 특징",
    "explanation": "IPv6의 초기 동기는 32비트 IPv4 주소 공간이 곧 고갈된다는 것이었습니다. 추가 동기는 처리·전달 속도를 높이도록 헤더 형식을 개선하고, QoS를 지원하도록 헤더를 바꾸는 것입니다. 그 결과 IPv6 datagram은 고정된 40바이트 헤더를 쓰고 (라우터에서의) 단편화를 허용하지 않습니다.",
    "kind": "lesson",
    "lesson": {
     "core": [
      "초기 동기: 32-bit 주소 공간 고갈.",
      "추가 동기: 처리·전달 속도를 높이는 헤더 형식 개선, QoS 지원을 위한 헤더 변경.",
      "IPv6 datagram: 고정된 40 byte 길이 헤더.",
      "IPv6: 단편화 허용 안 함."
     ],
     "analogy": "전화번호 자릿수가 모자라 번호 체계를 늘리면서(주소 128비트), 동시에 교환기가 빨리 처리하도록 번호 양식을 단순하고 일정하게(고정 40바이트) 바꾼 것입니다.",
     "examples": [
      {
       "title": "IPv4 vs IPv6 헤더",
       "code": "IPv4: 기본 20바이트 + 옵션(가변) → 길이가 달라질 수 있음\nIPv6: 항상 40바이트 고정 → 라우터가 헤더 끝을 바로 앎",
       "lang": "",
       "codeLabel": "풀이",
       "out": "고정 길이 = 빠른 처리",
       "note": "",
       "error": false,
       "outLabel": "답"
      },
      {
       "title": "주소 공간 크기",
       "code": "IPv4: 2^32 ≈ 43억\nIPv6: 2^128 ≈ 3.4 × 10^38",
       "lang": "",
       "codeLabel": "풀이",
       "out": "",
       "note": "주소 길이 128비트는 66쪽 형식에서",
       "error": false
      }
     ],
     "steps": [
      "주소 고갈 → 주소를 128비트로.",
      "빠른 처리 → 고정 40바이트 헤더, 단편화 없음.",
      "QoS → 트래픽 클래스·flow label 필드(다음 쪽)."
     ],
     "trap": [
      "IPv6 헤더는 IPv4보다 길지만(40 vs 20바이트) 고정 길이라 처리가 단순합니다.",
      "\"단편화 허용 안 함\"은 중간 라우터가 쪼개지 않는다는 뜻입니다. 너무 크면 ICMPv6 \"Packet Too Big\"으로 알립니다(67쪽)."
     ],
     "recap": "IPv6: 주소 고갈 해결 + 고정 40바이트 헤더 + 단편화 없음 + QoS 지원.",
     "source": "PDF 65쪽"
    },
    "quizzes": [
     [
      "IPv6 헤더의 길이는?",
      [
       "고정 40 byte",
       "고정 20 byte",
       "가변 20~60 byte"
      ],
      "원문: 고정된 40 byte 길이의 header."
     ],
     [
      "IPv6의 초기 동기는?",
      [
       "32-bit 주소 공간이 곧 고갈될 것이라서",
       "라우터 수를 줄이기 위해",
       "DNS를 대체하기 위해"
      ],
      "원문: 초기의 동기 — 32-bit 주소공간은 곧 고갈될 것이다."
     ],
     [
      "IPv6에서 허용하지 않는 것은?",
      [
       "단편화",
       "흐름(flow) 식별",
       "우선순위 표시"
      ],
      "원문: 단편화 허용 안 함."
     ]
    ],
    "image": "pages/dc10b-65.jpg",
    "text": "IPv6: 동기\n 초기의 동기 : 32-bit 주소공간은 곧 고갈될 것이다 .\n 추가적인 동기 :\n• 처리 / 전달 속도를 높이도록 header 형식을 개선함\n• QoS 를 지원할 수 있도록 header 를 변경함\nIPv6 datagram 형식 :\n• 고정된 40 byte 길이의 header\n• 단편화 허용 안 함",
    "quiz": [
     "IPv6 헤더의 길이는?",
     [
      "고정 40 byte",
      "고정 20 byte",
      "가변 20~60 byte"
     ],
     "원문: 고정된 40 byte 길이의 header."
    ]
   },
   {
    "page": 66,
    "title": "IPv6 datagram 형식",
    "explanation": "IPv6 헤더는 ver, 트래픽 클래스, flow label / payload len, next hdr, hop limit / 출발지 주소(128 bits) / 목적지 주소(128 bits)로 이루어지고 그 뒤에 data가 옵니다. 트래픽 클래스는 flow에 속한 datagram 간 우선순위를 식별하고, flow label은 같은 \"flow\"에 속한 datagram을 식별하며(\"flow\" 개념은 명확히 정의되지 않음), next header는 데이터를 넘길 상위 프로토콜을 식별합니다.",
    "kind": "lesson",
    "lesson": {
     "core": [
      "1행: ver | 트래픽 클래스 | flow label.",
      "2행: payload len | next hdr | hop limit.",
      "출발지 주소 128 bits, 목적지 주소 128 bits, 그 뒤 data.",
      "트래픽 클래스: flow에 속한 datagram 간 우선순위 식별.",
      "flow label: 같은 \"flow\"의 datagram 식별(flow 개념은 명확히 정의되지 않음).",
      "next header: 데이터가 전달될 상위 프로토콜 식별."
     ],
     "analogy": "IPv6 송장은 칸이 적고 크기가 일정합니다. \"등급(트래픽 클래스)\", \"같은 배송 묶음 번호(flow label)\", \"받는 부서(next header)\", \"환승 한도(hop limit)\"만 남겼습니다.",
     "examples": [
      {
       "title": "IPv4 필드와 짝짓기",
       "code": "IPv4 TTL               ↔ IPv6 hop limit\nIPv4 upper layer       ↔ IPv6 next header\nIPv4 type of service   ↔ IPv6 트래픽 클래스\nIPv4 단편화 3필드      → IPv6에 없음\nIPv4 header checksum   → IPv6에 없음(67쪽)",
       "lang": "",
       "codeLabel": "풀이",
       "out": "",
       "note": "대응 관계는 교재 보충",
       "error": false
      }
     ],
     "steps": [
      "헤더를 32비트 줄 단위로 읽습니다.",
      "주소는 각각 128비트(32비트 줄 4개)입니다.",
      "단편화·checksum 필드가 없다는 점을 IPv4와 비교합니다."
     ],
     "trap": [
      "IPv6 주소는 128비트입니다. 헤더 전체 40바이트 중 주소 두 개가 32바이트를 차지합니다(16 + 16)."
     ],
     "recap": "IPv6 헤더: ver·트래픽 클래스·flow label / payload len·next hdr·hop limit / 128비트 주소 2개.",
     "source": "PDF 66쪽"
    },
    "quizzes": [
     [
      "IPv6에서 같은 \"flow\"에 속한 datagram을 식별하는 필드는?",
      [
       "flow label",
       "next header",
       "hop limit"
      ],
      "원문: flow label — 같은 \"flow\"에 속한 datagram을 식별."
     ],
     [
      "IPv6 출발지 주소의 길이는?",
      [
       "128 bits",
       "32 bits",
       "64 bits"
      ],
      "원문 그림: 출발지 주소 (128 bits)."
     ],
     [
      "데이터를 넘길 상위 프로토콜을 식별하는 IPv6 필드는?",
      [
       "next header",
       "트래픽 클래스",
       "payload len"
      ],
      "원문: next header — 데이터가 전달될 상위 프로토콜 식별."
     ]
    ],
    "image": "pages/dc10b-66.jpg",
    "text": "IPv6 datagram 형식\n트래픽 클래스 : flow 에 속한 datagram 간 우선순위 식별\nflow label: 같은 “ flow” 에 속한 datagram 을 식별\n(“flow” 개념은 명확히 정의되지 않음 )\nnext header: 데이터가 전달될 상위 프로토콜 식별\nver\n트래픽\n클래스\nflow label\nhop limit\npayload len\nnext hdr\n출발지 주소\n(128 bits)\n목적지 주소\n(128 bits)\ndata\n32 bits",
    "quiz": [
     "IPv6에서 같은 \"flow\"에 속한 datagram을 식별하는 필드는?",
     [
      "flow label",
      "next header",
      "hop limit"
     ],
     "원문: flow label — 같은 \"flow\"에 속한 datagram을 식별."
    ]
   },
   {
    "page": 67,
    "title": "IPv4와 비교한 IPv6의 추가 변화",
    "explanation": "IPv6는 각 hop에서의 처리 시간을 줄이려고 checksum을 완전히 없앴습니다. options는 \"Next Header\" 필드를 통해 헤더 바깥에 둘 수 있게 바뀌었습니다. 또 ICMP의 새 버전인 ICMPv6가 생겨 \"Packet Too Big\" 같은 추가 메시지 타입과 multicast group 관리 기능을 갖습니다.",
    "kind": "lesson",
    "lesson": {
     "core": [
      "checksum: 각 hop의 처리 시간을 줄이기 위해 완전히 없앰.",
      "options: \"Next Header\" 필드로 헤더 바깥에 존재할 수 있게 바뀜.",
      "ICMPv6: ICMP의 새 버전 — 추가 메시지 타입(예: \"Packet Too Big\"), multicast group 관리 기능."
     ],
     "analogy": "검문소(라우터)마다 송장 검산(checksum)을 하던 절차를 없애고, 부가 서류(options)는 송장 밖 별도 봉투로 옮겨 통과 속도를 높인 것입니다.",
     "examples": [
      {
       "title": "checksum이 없어도 되는 이유(보충)",
       "code": "IPv4: TTL이 hop마다 바뀜 → 매 hop checksum 재계산\nIPv6: header checksum 없음 → 재계산 비용 없음\n오류 검출은 링크 계층(CRC)과 트랜스포트 계층 checksum이 맡음",
       "lang": "",
       "codeLabel": "풀이",
       "out": "",
       "note": "이유 설명은 교재(Kurose) 보충",
       "error": false
      }
     ],
     "steps": [
      "IPv4 헤더에서 hop마다 다시 계산해야 하는 것(checksum)을 떠올립니다.",
      "IPv6는 그것을 없애 라우터 처리를 줄였습니다.",
      "단편화가 필요할 만큼 크면 ICMPv6 Packet Too Big으로 송신자에게 알립니다."
     ],
     "trap": [
      "IPv6에서 checksum이 \"줄어든\" 것이 아니라 완전히 없어졌습니다."
     ],
     "recap": "IPv6 변화: checksum 제거, options는 Next Header로 헤더 밖, ICMPv6(Packet Too Big, 멀티캐스트 그룹 관리).",
     "source": "PDF 67쪽"
    },
    "quizzes": [
     [
      "IPv6에서 각 hop의 처리 시간을 줄이기 위해 완전히 없앤 필드는?",
      [
       "checksum",
       "hop limit",
       "flow label"
      ],
      "원문: checksum — 각 hop에서의 처리 시간을 줄이기 위해 완전히 없어짐."
     ],
     [
      "ICMPv6에 추가된 메시지 타입의 예로 원문이 든 것은?",
      [
       "Packet Too Big",
       "DHCP Offer",
       "TCP SYN"
      ],
      "원문: 추가적인 메시지 타입, 예: \"Packet Too Big\"."
     ]
    ],
    "image": "pages/dc10b-67.jpg",
    "text": "IPv4 에서의 추가적인 변화\n checksum: 각 hop 에서의 처리 시간을 줄이기\n위해 완전이 없어짐\n options: “Next Header” 필드를 통해 헤더\n바깥에 존재할 수 있도록 바뀜\n ICMPv6: ICMP 의 새로운 버전\n• 추가적인 메시지 타입 , 예 : “Packet Too Big”\n• multicast group 관리 기능",
    "quiz": [
     "IPv6에서 각 hop의 처리 시간을 줄이기 위해 완전히 없앤 필드는?",
     [
      "checksum",
      "hop limit",
      "flow label"
     ],
     "원문: checksum — 각 hop에서의 처리 시간을 줄이기 위해 완전히 없어짐."
    ]
   },
   {
    "page": 68,
    "title": "IPv4에서 IPv6로의 전환",
    "explanation": "모든 라우터를 동시에 업그레이드할 수는 없습니다(\"flag day\"는 불가능). IPv4와 IPv6 라우터가 섞여 있을 때 네트워크를 운영하는 방법이 터널링(tunneling)입니다: IPv4 라우터들 사이에서는 IPv6 datagram을 IPv4 datagram의 페이로드로 실어 보냅니다.",
    "kind": "lesson",
    "lesson": {
     "core": [
      "모든 라우터 동시 업그레이드 불가 — \"flag day\"는 불가능.",
      "질문: IPv4·IPv6 라우터가 혼재할 때 어떻게 운영할까?",
      "터널링: IPv4 라우터들 사이에서는 IPv6 datagram을 IPv4 datagram의 payload로 전달.",
      "그림: [IPv4 header fields, IPv4 src/dest | (IPv6 header fields, IPv6 src/dest | UDP/TCP payload)]."
     ],
     "analogy": "새 규격 상자(IPv6)를 옛 규격 트럭(IPv4)만 다니는 구간에서는 옛 규격 큰 상자(IPv4)에 통째로 넣어 운반하는 것입니다.",
     "examples": [
      {
       "title": "상자 속 상자",
       "code": "IPv4 datagram = [IPv4 헤더 (src B, dst E)] + payload\n  payload = IPv6 datagram = [IPv6 헤더 (src A, dst F)] + UDP/TCP payload",
       "lang": "",
       "codeLabel": "풀이",
       "out": "IPv6 전체가 IPv4의 데이터",
       "note": "",
       "error": false,
       "outLabel": "답"
      }
     ],
     "steps": [
      "IPv6 구간에서는 IPv6 datagram을 그대로 보냅니다.",
      "IPv4 구간 입구에서 IPv6 datagram 전체를 IPv4 datagram의 payload로 넣습니다.",
      "IPv4 구간 출구에서 꺼내 다시 IPv6로 보냅니다."
     ],
     "trap": [
      "터널링에서 IPv6 헤더를 IPv4 헤더로 \"변환\"하는 것이 아닙니다. IPv6 datagram 전체를 그대로 IPv4 안에 넣습니다."
     ],
     "recap": "전환: flag day 불가 → 터널링(IPv6 datagram을 IPv4 payload로 실어 IPv4 구간 통과).",
     "source": "PDF 68쪽"
    },
    "quizzes": [
     [
      "IPv4 라우터들 사이에서 IPv6 datagram을 IPv4 datagram의 페이로드로 전달하는 방법은?",
      [
       "터널링",
       "NAT",
       "단편화"
      ],
      "원문: 터널링(tunneling)."
     ],
     [
      "원문이 \"flag day\"는 불가능하다고 한 이유는?",
      [
       "모든 라우터를 동시에 업그레이드할 수 없어서",
       "IPv6 주소가 너무 길어서",
       "DHCP가 IPv6를 지원하지 않아서"
      ],
      "원문: 모든 라우터를 동시에 업그레이드할 수 없다 — \"flag day\"는 불가능."
     ]
    ],
    "image": "pages/dc10b-68.jpg",
    "text": "IPv4 에서 IPv6 로의 전환\n 모든 라우터를 동시에 업그레이드할 수 없다\n• “flag day” 는 불가능\n• IPv4 와 IPv6 라우터가 혼재할 때 네트워크는\n어떻게 운영되어야 할 것인가 ?\n 터널링 (tunneling): IPv4 라우터들 사이에서는 IPv6\ndatagram 을 IPv4 datagram 의 페이로드로서\n전달함\nIPv4 header fields\nIPv4 source, dest addr\nIPv6 header fields\nIPv6 source dest addr\nIPv4 payload\nUDP/TCP payload\nIPv6 datagram\nIPv4 datagram",
    "quiz": [
     "IPv4 라우터들 사이에서 IPv6 datagram을 IPv4 datagram의 페이로드로 전달하는 방법은?",
     [
      "터널링",
      "NAT",
      "단편화"
     ],
     "원문: 터널링(tunneling)."
    ]
   },
   {
    "page": 69,
    "title": "터널링: 논리적 관점과 물리적 관점",
    "explanation": "논리적 관점에서는 IPv6 라우터 A–B–(IPv4 터널)–E–F가 연결된 것처럼 보입니다. 물리적 관점에서는 B와 E 사이에 IPv4 라우터 C, D가 있습니다. B와 E를 잇는 IPv4 터널이 IPv6 라우터들을 연결합니다.",
    "kind": "lesson",
    "lesson": {
     "core": [
      "논리적 관점: A(IPv6) – B(IPv6) ═ IPv4 터널 ═ E(IPv6) – F(IPv6).",
      "물리적 관점: A, B (IPv6) – C, D (IPv4) – E, F (IPv6).",
      "터널의 양 끝은 B와 E(IPv6와 IPv4를 모두 아는 라우터)."
     ],
     "analogy": "지하 통로(터널)로 두 건물(B, E)을 이은 것과 같습니다. 통로 안의 구조(C, D)는 건물 사람들 눈에는 보이지 않습니다.",
     "examples": [
      {
       "title": "터널 양 끝 찾기",
       "code": "경로: A → B → C → D → E → F\n버전:  6    6    4    4    6    6\nIPv6 → IPv4로 바뀌는 지점: B (터널 입구)\nIPv4 → IPv6로 바뀌는 지점: E (터널 출구)",
       "lang": "",
       "codeLabel": "풀이",
       "out": "B와 E",
       "note": "",
       "error": false,
       "outLabel": "답"
      }
     ],
     "steps": [
      "경로에서 각 라우터의 IP 버전을 적습니다.",
      "IPv6 구간 사이에 낀 IPv4 구간을 찾습니다.",
      "그 앞뒤 IPv6 라우터가 터널의 양 끝입니다."
     ],
     "trap": [
      "논리적 관점에서 B와 E는 바로 이웃처럼 보이지만, 물리적으로는 C와 D를 거칩니다."
     ],
     "recap": "터널링: 논리적으로 B–E가 직결, 물리적으로 B–C–D–E(C, D는 IPv4).",
     "source": "PDF 69쪽"
    },
    "quizzes": [
     [
      "원문 그림에서 IPv4 터널의 양 끝 라우터는?",
      [
       "B와 E",
       "A와 F",
       "C와 D"
      ],
      "B와 E 사이를 IPv4 라우터 C, D가 잇습니다."
     ],
     [
      "물리적 관점에서 IPv4 라우터는?",
      [
       "C, D",
       "A, B",
       "E, F"
      ],
      "원문 그림: C, D가 IPv4."
     ]
    ],
    "image": "pages/dc10b-69.jpg",
    "text": "터널링 (Tunneling)\nB\nIPv6\nIPv6\nA\nB\nC\nIPv6\nIPv6\nIPv4\n논리적 관점 :\n물리적 관점 :\nIPv6 라우터를 연결하는\nIPv4 터널\nA\nE\nF\nIPv6\nIPv6\nD\nE\nF\nIPv4\nIPv6\nIPv6",
    "quiz": [
     "원문 그림에서 IPv4 터널의 양 끝 라우터는?",
     [
      "B와 E",
      "A와 F",
      "C와 D"
     ],
     "B와 E 사이를 IPv4 라우터 C, D가 잇습니다."
    ]
   },
   {
    "page": 70,
    "title": "터널링 속 datagram 따라가기",
    "explanation": "A에서 F로 가는 datagram(flow X, src A, dest F)을 따라갑니다. A→B 구간은 IPv6 그대로입니다. B→C와 D→E 구간에서는 IPv4 헤더(src B, dest E) 안에 IPv6 datagram(flow X, src A, dest F, data)이 들어 있습니다(\"IPv6 inside IPv4\"). E→F 구간은 다시 IPv6 그대로입니다.",
    "kind": "lesson",
    "lesson": {
     "core": [
      "A-to-B: IPv6 — flow X, src A, dest F, data.",
      "B-to-C: IPv6 inside IPv4 — 바깥 IPv4 헤더 src B, dest E / 안쪽 IPv6 flow X, src A, dest F.",
      "D-to-E: 같은 IPv4(src B, dest E) 안의 IPv6.",
      "E-to-F: IPv6 — flow X, src A, dest F, data.",
      "안쪽 IPv6 헤더는 처음부터 끝까지 변하지 않는다(src A, dest F)."
     ],
     "analogy": "큰 상자(IPv4)의 송장은 \"B → E\", 안의 작은 상자(IPv6) 송장은 \"A → F\"입니다. 큰 상자는 E에서 벗겨집니다.",
     "examples": [
      {
       "title": "구간별 헤더",
       "code": "구간     바깥 헤더            안쪽 헤더\nA→B      IPv6 (A→F)          -\nB→C      IPv4 (B→E)          IPv6 (A→F)\nD→E      IPv4 (B→E)          IPv6 (A→F)\nE→F      IPv6 (A→F)          -",
       "lang": "",
       "codeLabel": "풀이",
       "out": "",
       "note": "",
       "error": false
      }
     ],
     "steps": [
      "터널 입구(B)에서 IPv4 헤더(src B, dest E)를 씌웁니다.",
      "IPv4 라우터 C, D는 바깥 IPv4 헤더만 보고 전달합니다.",
      "터널 출구(E)에서 IPv4 헤더를 벗기고 IPv6 datagram을 F로 보냅니다."
     ],
     "trap": [
      "터널 구간의 IPv4 목적지는 F가 아니라 터널 끝 E입니다."
     ],
     "recap": "터널 구간: 바깥 IPv4(B→E) + 안쪽 IPv6(A→F, 그대로). 터널 밖: IPv6만.",
     "source": "PDF 70쪽"
    },
    "quizzes": [
     [
      "B-to-C 구간에서 바깥 IPv4 헤더의 목적지는?",
      [
       "E",
       "F",
       "C"
      ],
      "원문: src: B, dest: E."
     ],
     [
      "터널 구간에서 안쪽 IPv6 헤더의 출발지·목적지는?",
      [
       "A → F",
       "B → E",
       "C → D"
      ],
      "안쪽 IPv6 헤더는 처음부터 끝까지 src A, dest F입니다."
     ]
    ],
    "image": "pages/dc10b-70.jpg",
    "text": "터널링 (Tunneling)\nIPv6 라우터를 연결하는\nIPv4 터널\nA\nB\nIPv6\nIPv6\nA\nB\nC\nIPv6\nIPv6\nIPv4\n논리적 관점 :\n물리적 관점 :\nflow: X\nsrc: A\ndest: F\ndata\nA-to-B:\nIPv6\nE\nF\nIPv6\nIPv6\nD\nE\nF\nIPv4\nIPv6\nIPv6\nsrc:B\ndest: E\nsrc:B\ndest: E\nFlow: X\nSrc: A\nDest: F\nFlow: X\nSrc: A\nDest: F\ndata\ndata\nB-to-C:\nIPv6 inside\nIPv4\nB-to-C:\nIPv6 inside\nIPv4\nflow: X\nsrc: A\ndest: F\ndata\nE-to-F:\nIPv6",
    "quiz": [
     "B-to-C 구간에서 바깥 IPv4 헤더의 목적지는?",
     [
      "E",
      "F",
      "C"
     ],
     "원문: src: B, dest: E."
    ]
   },
   {
    "page": 71,
    "title": "IPv6의 보급",
    "explanation": "원문 시점 통계로 Google 클라이언트의 8%가 IPv6를 사용하고, NIST에 따르면 미국 정부 도메인의 1/3이 IPv6를 지원합니다. 보급과 사용에는 아주 오랜 시간이 걸려 20년째 진행 중입니다. 같은 20년 동안 응용 계층에서는 WWW, Facebook, 미디어 스트리밍, Skype 등 많은 변화가 있었다는 점과 대비하며 \"왜?\"를 묻습니다.",
    "kind": "lesson",
    "lesson": {
     "core": [
      "Google: 클라이언트의 8%가 IPv6 사용(원문 시점).",
      "NIST: 미국 정부 도메인 중 1/3이 IPv6 사용 가능.",
      "보급·사용에 오랜 시간 — 20년째 진행 중.",
      "대비: 같은 기간 응용 계층은 WWW, Facebook, 미디어 스트리밍, Skype 등으로 빠르게 변함."
     ],
     "analogy": "앱(응용 계층)은 각자 업데이트하면 되지만, 도로 규격(네트워크 계층)은 전국 도로를 다 바꿔야 해서 느립니다.",
     "examples": [
      {
       "title": "왜 느릴까?(보충)",
       "code": "응용 계층 변경: 양 끝 호스트의 소프트웨어만 바꾸면 됨\n네트워크 계층 변경: 경로상의 모든 라우터·장비가 지원해야 함\n→ \"flag day\" 불가(68쪽), NAT로 주소 부족이 완화되기도 함(63쪽)",
       "lang": "",
       "codeLabel": "풀이",
       "out": "",
       "note": "이유는 교재 맥락에서 정리한 보충 설명",
       "error": false
      }
     ],
     "steps": [
      "원문 수치(8%, 1/3)는 자료 작성 시점의 값입니다.",
      "응용 계층과 네트워크 계층의 변화 속도를 비교합니다."
     ],
     "trap": [
      "8%, 1/3은 원문 슬라이드 시점의 통계입니다. 현재 값과 다를 수 있습니다."
     ],
     "recap": "IPv6 보급은 느리다(원문: Google 8%, 20년째 진행). 네트워크 계층은 모든 장비가 바뀌어야 해서.",
     "source": "PDF 71쪽"
    },
    "quizzes": [
     [
      "원문에 따르면 Google 클라이언트 중 IPv6를 쓰는 비율은?",
      [
       "8%",
       "33%",
       "80%"
      ],
      "원문: Google: 8%의 클라이언트가 IPv6를 사용."
     ],
     [
      "원문에서 IPv6 보급이 몇 년째 진행 중이라고 했는가?",
      [
       "20년",
       "5년",
       "50년"
      ],
      "원문: 20년째 진행중!"
     ]
    ],
    "image": "pages/dc10b-71.jpg",
    "text": "IPv6: 수용\n Google: 8% 의 클라이언트가 IPv6 를 사용\n NIST: 미국 정부 도메인 중 1/3 이 IPv6 사용가능\n 보급과 사용에는 오랜 (long!) 시간이 걸린다\n•20 년째 진행중 !\n•지난 20 년간 응용 계층의 변화를 생각해 보면 : WWW,\nFacebook, 미디어 스트리밍 , Skype, …\n•Why?",
    "quiz": [
     "원문에 따르면 Google 클라이언트 중 IPv6를 쓰는 비율은?",
     [
      "8%",
      "33%",
      "80%"
     ],
     "원문: Google: 8%의 클라이언트가 IPv6를 사용."
    ]
   },
   {
    "page": 72,
    "title": "4장 개요 · 4.4 일반화된 포워딩과 SDN",
    "explanation": "차례 쪽입니다. 마지막 절 4.4 일반화된 포워딩 및 소프트웨어 기반 네트워크(match, action, match-plus-action 작업의 OpenFlow 예)를 봅니다.",
    "kind": "structure",
    "role": "목차",
    "image": "pages/dc10b-72.jpg",
    "text": "Chapter 4: outline\n4.1 Overview of Network 4.4 일반적인 포워딩 및\nlayer\n소프트웨어 기반 네트워크\n• data plane\n• match\n• control plane\n• action\n• match-plus-action\n4.2 What’s inside a router\n작업의 OpenFlow 예\n4.3 IP: Internet Protocol\n• datagram format\n• fragmentation\n• IPv4 addressing\n• network address\ntranslation\n• IPv6",
    "quiz": null
   },
   {
    "page": 73,
    "title": "일반화된 포워딩과 SDN",
    "explanation": "각 라우터(패킷 스위치)는 논리적으로 중앙집중된 라우팅 제어기가 계산해 배포한 flow table을 가집니다. 라우터의 local flow table 항목은 headers(일치시킬 헤더 값), counters, actions로 이루어지고, 도착 패킷의 헤더 값을 표와 비교해 동작을 정합니다.",
    "kind": "lesson",
    "lesson": {
     "core": [
      "logically-centralized routing controller가 flow table을 계산·배포(제어 평면).",
      "각 라우터(패킷 스위치)는 local flow table을 가짐(데이터 평면).",
      "flow table 항목: headers | counters | actions.",
      "도착 패킷 헤더 값(예: 0100 1101)과 비교해 action 수행."
     ],
     "analogy": "본사(제어기)가 매장마다 \"이런 손님은 이렇게 응대\" 규칙표(flow table)를 내려 주고, 매장은 손님(패킷)이 오면 표를 보고 그대로 처리합니다.",
     "examples": [
      {
       "title": "목적지 기반 vs flow table",
       "code": "목적지 기반 포워딩 테이블: 목적지 prefix → 출력 링크\nflow table: (여러 헤더 필드 조합) → (전달/삭제/변경/제어기로 보냄) + 계수기",
       "lang": "",
       "codeLabel": "풀이",
       "out": "더 일반적인 match-plus-action",
       "note": "",
       "error": false,
       "outLabel": "답"
      }
     ],
     "steps": [
      "제어기가 flow table을 계산해 각 라우터에 보냅니다.",
      "패킷이 오면 헤더 값과 표의 headers를 비교합니다.",
      "일치한 항목의 actions를 수행하고 counters를 올립니다."
     ],
     "trap": [
      "flow table은 라우터가 스스로 계산하는 것이 아니라 원격(논리적 중앙) 제어기가 계산해 배포합니다."
     ],
     "recap": "일반화된 포워딩: 제어기가 배포한 flow table(headers·counters·actions)로 패킷 처리.",
     "source": "PDF 73쪽"
    },
    "quizzes": [
     [
      "일반화된 포워딩에서 flow table을 계산·배포하는 것은?",
      [
       "논리적으로 중앙집중된 라우팅 제어기",
       "각 호스트",
       "DHCP 서버"
      ],
      "원문: 라우팅 제어기에 의해 계산 및 배포된 flow table."
     ],
     [
      "원문 그림에서 local flow table 항목을 이루는 세 부분은?",
      [
       "headers, counters, actions",
       "source, destination, TTL",
       "ID, flag, offset"
      ],
      "원문 그림: headers | counters | actions."
     ]
    ],
    "image": "pages/dc10b-73.jpg",
    "text": "Generalized Forwarding and SDN\n각 라우터 ( 패킷스위치 ) 는 라우팅 제어기에 의해\n계산 및 배포된 flow table 을 가지고 있다\nlogically-centralized routing controller\n제어 영역\n데이터 영역\nlocal flow table\nheaders counters actions\n0100 1101\n1\n3 2\n도착 패킷 헤더의 값",
    "quiz": [
     "일반화된 포워딩에서 flow table을 계산·배포하는 것은?",
     [
      "논리적으로 중앙집중된 라우팅 제어기",
      "각 호스트",
      "DHCP 서버"
     ],
     "원문: 라우팅 제어기에 의해 계산 및 배포된 flow table."
    ]
   },
   {
    "page": 74,
    "title": "OpenFlow 데이터 평면 추상화",
    "explanation": "OpenFlow에서 flow는 헤더 필드들로 정의됩니다. 일반화된 포워딩은 단순한 패킷 처리 규칙으로, Pattern(패킷 헤더 필드 값을 match), Actions(match된 패킷을 삭제·전달·변경하거나 제어기로 보냄), Priority(겹치는 pattern 사이의 우선순위), Counters(바이트 수와 패킷 수)로 이루어집니다. 라우터의 flow table이 라우터의 match+action 규칙을 정의합니다.",
    "kind": "lesson",
    "lesson": {
     "core": [
      "flow: 헤더 필드들에 의해 정의.",
      "Pattern: 패킷 헤더 필드 값을 match.",
      "Actions: match된 패킷에 대해 삭제, 전달, 변경, 또는 제어기에 전달.",
      "Priority: 중첩되는 pattern의 우선순위 결정.",
      "Counters: #bytes와 #packets.",
      "flow table = 라우터의 match+action 규칙."
     ],
     "analogy": "보안 검색대 규칙집: \"가방에 액체(pattern)면 압수(action)\", 규칙이 겹치면 번호가 앞선 규칙(priority) 적용, 하루 몇 건 처리했는지 기록(counters).",
     "examples": [
      {
       "title": "규칙 하나 읽기",
       "code": "Pattern: IP 목적지 = 51.6.0.8\nAction: forward(port6)\nPriority: 10\nCounters: 1,024 packets / 1.2 MB",
       "lang": "",
       "codeLabel": "풀이",
       "out": "",
       "note": "우선순위·계수기 값은 설명용 예",
       "error": false
      }
     ],
     "steps": [
      "패킷 헤더를 각 규칙의 pattern과 비교합니다.",
      "여러 규칙이 맞으면 priority가 높은 규칙을 고릅니다.",
      "그 규칙의 action을 수행하고 counters를 갱신합니다."
     ],
     "trap": [
      "Actions에는 \"제어기로 보내기\"도 있습니다. 처리 방법을 모르는 패킷을 제어기에 넘길 수 있습니다."
     ],
     "recap": "OpenFlow 규칙 = Pattern(match) + Actions(삭제·전달·변경·제어기로) + Priority + Counters.",
     "source": "PDF 74쪽"
    },
    "quizzes": [
     [
      "OpenFlow에서 겹치는 pattern 사이의 우선순위를 정하는 요소는?",
      [
       "Priority",
       "Counters",
       "Actions"
      ],
      "원문: Priority — 중첩되는 pattern의 우선순위 결정."
     ],
     [
      "OpenFlow Counters가 세는 것은?",
      [
       "바이트 수와 패킷 수",
       "라우터 수",
       "hop 수"
      ],
      "원문: Counters: #bytes와 #packets."
     ],
     [
      "원문이 든 OpenFlow action이 아닌 것은?",
      [
       "IP 주소 할당",
       "삭제",
       "전달",
       "제어기에 전달"
      ],
      "원문 actions: 삭제, 전달, 변경하거나 제어기에 전달."
     ]
    ],
    "image": "pages/dc10b-74.jpg",
    "text": "OpenFlow 데이터 영역 추상화\n flow: 헤더 필드들에 의해 정의됨\n 일반적인 포워딩 (generalized forwarding): 단순한\n패킷 처리 규칙\n• Pattern: 패킷 헤더 필드 값을 match\n• Actions: match 된 패킷에 대해 : 삭제 , 전달 , 변경하거나\n제어기에 전달\n• Priority: 중첩되는 pattern 의 우선순위 결정\n• Counters: #bytes 와 #packets\n라우터 내의 flow table 은 라우터의 match+action 규칙 정의",
    "quiz": [
     "OpenFlow에서 겹치는 pattern 사이의 우선순위를 정하는 요소는?",
     [
      "Priority",
      "Counters",
      "Actions"
     ],
     "원문: Priority — 중첩되는 pattern의 우선순위 결정."
    ]
   },
   {
    "page": 75,
    "title": "OpenFlow 규칙 예와 wildcard",
    "explanation": "같은 추상화에 규칙 예 세 개가 붙습니다(*는 wildcard). 1. src = 1.2.*.*, dest = 3.4.5.* → drop. 2. src = *.*.*.*, dest = 3.4.*.* → forward(2). 3. src = 10.1.2.3, dest = *.*.*.* → send to controller.",
    "kind": "lesson",
    "lesson": {
     "core": [
      "* : wildcard(아무 값이나 일치).",
      "규칙 1: src = 1.2.*.*, dest = 3.4.5.* → drop.",
      "규칙 2: src = *.*.*.*, dest = 3.4.*.* → forward(2).",
      "규칙 3: src = 10.1.2.3, dest = *.*.*.* → send to controller."
     ],
     "analogy": "* 는 카드 게임의 조커처럼 어떤 숫자 자리에도 맞습니다.",
     "examples": [
      {
       "title": "패킷마다 맞는 규칙",
       "code": "(a) src 1.2.7.7, dest 3.4.5.6 → 규칙 1(drop)과 규칙 2(forward(2)) 모두 일치 → priority로 결정(번호 순이라면 drop)\n(b) src 9.9.9.9, dest 3.4.8.1 → 규칙 2만 일치 → forward(2)\n(c) src 10.1.2.3, dest 8.8.8.8 → 규칙 3만 일치 → 제어기로",
       "lang": "",
       "codeLabel": "풀이",
       "out": "(b) forward(2), (c) controller",
       "note": "(a)의 결정 기준은 74쪽 Priority. 원문에는 우선순위 값이 적혀 있지 않습니다.",
       "error": false,
       "outLabel": "답"
      }
     ],
     "steps": [
      "패킷의 src·dest를 각 규칙의 pattern과 비교합니다(*는 무엇이든 일치).",
      "맞는 규칙을 모두 찾습니다.",
      "하나면 그 action, 여럿이면 priority가 높은 규칙의 action."
     ],
     "trap": [
      "dest = 3.4.5.*는 3.4.5.0~3.4.5.255만 일치합니다. 3.4.6.1은 규칙 1과 맞지 않습니다."
     ],
     "recap": "wildcard *로 범위를 표현. 맞는 규칙이 여러 개면 Priority로 하나 선택.",
     "source": "PDF 75쪽"
    },
    "quizzes": [
     [
      "원문 규칙에서 src 9.9.9.9, dest 3.4.8.1인 패킷의 action은?",
      [
       "forward(2)",
       "drop",
       "send to controller"
      ],
      "규칙 2(src *, dest 3.4.*.*)만 일치합니다."
     ],
     [
      "원문 규칙에서 src 10.1.2.3, dest 8.8.8.8인 패킷은?",
      [
       "제어기로 보낸다",
       "포트 2로 전달한다",
       "버린다"
      ],
      "규칙 3(src 10.1.2.3, dest *)과 일치합니다."
     ]
    ],
    "image": "pages/dc10b-75.jpg",
    "text": "OpenFlow 데이터 영역 추상화\n flow: 헤더 필드들에 의해 정의됨\n 일반적인 포워딩 (generalized forwarding): 단순한\n패킷 처리 규칙\n• Pattern: 패킷 헤더 필드 값을 match\n• Actions: match 된 패킷에 대해 : 삭제 , 전달 , 변경하거나\n제어기에 전달\n• Priority: 중첩되는 pattern 의 우선순위 결정\n• Counters: #bytes 와 #packets\n* : wildcard\n1. src=1.2.*.*, dest=3.4.5.*  drop\n2. src = *.*.*.*, dest=3.4.*.*  forward(2)\n3. src=10.1.2.3, dest=*.*.*.*  send to controller",
    "quiz": [
     "원문 규칙에서 src 9.9.9.9, dest 3.4.8.1인 패킷의 action은?",
     [
      "forward(2)",
      "drop",
      "send to controller"
     ],
     "규칙 2(src *, dest 3.4.*.*)만 일치합니다."
    ]
   },
   {
    "page": 76,
    "title": "OpenFlow flow table 항목",
    "explanation": "flow table 항목은 Rule, Action, Stats로 이루어집니다. Rule은 링크 계층(Switch Port, MAC src, MAC dst, Eth type, VLAN ID), 네트워크 계층(IP Src, IP Dst, IP Prot), 트랜스포트 계층(TCP sport, TCP dport) 필드로 match합니다. Action은 1) 패킷을 포트(들)로 전달, 2) 캡슐화해 제어기로 전달, 3) 패킷 제거, 4) 일반 처리 파이프라인에 전송, 5) 필드 변경입니다. Stats는 패킷·바이트 계수기입니다.",
    "kind": "lesson",
    "lesson": {
     "core": [
      "Rule: Switch Port, MAC src, MAC dst, Eth type, VLAN ID (링크 계층) / IP Src, IP Dst, IP Prot (네트워크 계층) / TCP sport, TCP dport (트랜스포트 계층).",
      "Action: ① 포트(들)로 전달 ② 캡슐화해서 제어기로 ③ 제거 ④ 일반 처리 파이프라인으로 ⑤ 필드 변경.",
      "Stats: Packet + byte counters."
     ],
     "analogy": "규칙(Rule)은 여러 층의 정보를 동시에 볼 수 있는 검사표, 동작(Action)은 다섯 가지 처리 방법, 통계(Stats)는 처리 기록입니다.",
     "examples": [
      {
       "title": "필드가 속한 계층",
       "code": "MAC src / MAC dst / VLAN ID → 링크 계층\nIP Dst / IP Prot              → 네트워크 계층\nTCP dport                     → 트랜스포트 계층\n→ 한 규칙에서 2·3·4계층을 함께 match 가능",
       "lang": "",
       "codeLabel": "풀이",
       "out": "",
       "note": "",
       "error": false
      }
     ],
     "steps": [
      "match할 필드를 계층별로 고릅니다(필요 없는 필드는 *).",
      "일치하면 다섯 action 중 하나를 수행합니다.",
      "Stats에 패킷·바이트 수를 누적합니다."
     ],
     "trap": [
      "OpenFlow rule은 IP 필드만 보는 것이 아닙니다. MAC, VLAN, TCP 포트까지 볼 수 있습니다."
     ],
     "recap": "flow table 항목 = Rule(링크·네트워크·트랜스포트 필드) + Action(전달·제어기·제거·파이프라인·변경) + Stats(계수기).",
     "source": "PDF 76쪽"
    },
    "quizzes": [
     [
      "OpenFlow rule에서 TCP dport 필드가 속한 계층은?",
      [
       "트랜스포트 계층",
       "네트워크 계층",
       "링크 계층"
      ],
      "원문 그림: TCP sport, TCP dport — Transport layer."
     ],
     [
      "원문이 든 OpenFlow action이 아닌 것은?",
      [
       "IP 주소를 DHCP로 할당",
       "패킷을 포트(들)로 전달",
       "캡슐화해서 제어기로 전달",
       "필드를 변경"
      ],
      "원문 action 목록 1~5에 없습니다."
     ]
    ],
    "image": "pages/dc10b-76.jpg",
    "text": "OpenFlow: Flow Table\nEntries\nRule\nAction\nStats\nPacket + byte counters\n1. 패킷을 포트 ( 들 ) 로 전달\n2. 캡슐화해서 제어기로 전달\n3. 패킷을 제거\n4. 일반 처리 파이프라인에 전송\n5. 필드를 변경\nSwitch VLAN\nPort\nID\nMAC\nsrc\nMAC\ndst\nLink layer\nEth\ntype\nIP\nSrc\nIP\nDst\nNetwork layer\nIP\nProt\nTCP\nsport\nTCP\ndport\nTransport layer",
    "quiz": [
     "OpenFlow rule에서 TCP dport 필드가 속한 계층은?",
     [
      "트랜스포트 계층",
      "네트워크 계층",
      "링크 계층"
     ],
     "원문 그림: TCP sport, TCP dport — Transport layer."
    ]
   },
   {
    "page": 77,
    "title": "예제: 목적지 기반 포워딩과 방화벽",
    "explanation": "목적지 기반 포워딩: 다른 모든 필드는 *이고 IP Dst = 51.6.0.8이면 port6로 → 목적지 IP 주소가 51.6.0.8인 datagram은 라우터의 6번 출력 포트로 전송. 방화벽: TCP dport = 22면 drop → TCP 포트 22로 가는 모든 datagram을 막음. 또 IP Src = 128.119.1.1이면 drop → 호스트 128.119.1.1이 보낸 모든 datagram을 막음.",
    "kind": "lesson",
    "lesson": {
     "core": [
      "목적지 기반: IP Dst = 51.6.0.8, 나머지 * → port6.",
      "방화벽 1: TCP dport = 22, 나머지 * → drop (TCP 포트 22로 가는 datagram 차단).",
      "방화벽 2: IP Src = 128.119.1.1, 나머지 * → drop (그 호스트가 보낸 모든 datagram 차단)."
     ],
     "analogy": "같은 규칙표 형식으로 \"이 주소는 6번 출구(라우터)\", \"22번 문으로 가는 손님은 입장 금지(방화벽)\"를 모두 표현합니다.",
     "examples": [
      {
       "title": "어떤 규칙에 걸리나?",
       "code": "패킷 A: IP Dst 51.6.0.8, TCP dport 80 → 포워딩 규칙 → port6\n패킷 B: IP Src 10.0.0.9, TCP dport 22 → 방화벽 1 → drop\n패킷 C: IP Src 128.119.1.1, IP Dst 51.6.0.8 → 포워딩 규칙과 방화벽 2 모두 일치 → priority로 결정",
       "lang": "",
       "codeLabel": "풀이",
       "out": "",
       "note": "C처럼 겹치는 경우는 74쪽 Priority로 결정",
       "error": false
      }
     ],
     "steps": [
      "규칙에서 *가 아닌 필드만 비교합니다.",
      "그 필드 값이 패킷과 같으면 일치입니다.",
      "일치한 규칙의 action(port6 / drop)을 수행합니다."
     ],
     "trap": [
      "방화벽 규칙의 TCP dport 22는 출발지 포트가 아니라 목적지 포트입니다."
     ],
     "recap": "OpenFlow로 라우터(IP Dst → port)와 방화벽(dport 22 drop, IP Src drop)을 같은 형식으로 표현.",
     "source": "PDF 77쪽"
    },
    "quizzes": [
     [
      "원문 예에서 목적지 IP 51.6.0.8인 datagram이 나가는 포트는?",
      [
       "6번",
       "22번",
       "3번"
      ],
      "원문: 목적지 IP 주소가 51.6.0.8인 datagram은 라우터의 6번 출력 포트로 전송."
     ],
     [
      "원문 방화벽 예에서 TCP dport = 22인 datagram의 처리는?",
      [
       "drop",
       "forward(6)",
       "제어기로 전달"
      ],
      "원문: TCP port 22로 가는 모든 datagram은 전달하지 않는다(막는다)."
     ],
     [
      "IP Src = 128.119.1.1 규칙이 막는 것은?",
      [
       "호스트 128.119.1.1이 보낸 모든 datagram",
       "128.119.1.1로 가는 모든 datagram",
       "TCP 22번 포트만"
      ],
      "원문: 호스트 128.119.1.1이 보낸 모든 datagram은 전달하지 않는다."
     ]
    ],
    "image": "pages/dc10b-77.jpg",
    "text": "예제\n목적지 기반 포워딩 (Destination-based forwarding):\nSwitch MAC\nPort src\n*\n*\nMAC Eth\ndst\ntype\n*\n*\n방화벽 (Firewall):\nSwitch MAC\nPort src\n*\n*\nSwitch MAC\nPort src\n*\nMAC Eth\ndst\ntype\n*\n*\nVLAN IP\nID\nSrc\nIP\nDst\n*\n51.6.0.8 *\n*\nVLAN IP\nID\nSrc\nIP\nDst\nIP\nProt\nTCP\nTCP\nForward\nsport dport\n*\n*\n*\n*\nIP\nDst\nIP\nProt\nTCP\nTCP\nForward\nsport dport\n*\nIP\nProt\nTCP\nTCP\nAction\nsport dport\n*\nport6\n목적지 IP 주소가 51.6.0.8 인 datagram 은\n라우터의 6 번 출력 포트로 전송\n*\n22\ndrop\nTCP port 22 로 가는 모든 datagram 은 전달하지 않는다 (\n막는다 )\nMAC Eth\ndst\ntype\nVLAN IP\nID\nSrc\ndrop\n* *\n*\n*\n*\n*\n*\n호스트\n128.119.1.1\n가 보낸 모든* datagram\n은 전달하지\n않는다 (\n막는다 )\n128.119.1.1",
    "quiz": [
     "원문 예에서 목적지 IP 51.6.0.8인 datagram이 나가는 포트는?",
     [
      "6번",
      "22번",
      "3번"
     ],
     "원문: 목적지 IP 주소가 51.6.0.8인 datagram은 라우터의 6번 출력 포트로 전송."
    ]
   },
   {
    "page": 78,
    "title": "예제: 목적지 기반 계층 2(스위치) 포워딩",
    "explanation": "MAC src = 22:A7:23:11:E1:02, 나머지 필드 *인 규칙의 예입니다. 원문 설명은 \"MAC 주소 22:A7:23:11:E1:02에서 온 계층 2 프레임은 6번 출력 포트로 전달한다\"인데, 표의 Action 칸은 port3입니다. 둘이 서로 다르므로 자료 검토를 참고하세요.",
    "kind": "lesson",
    "lesson": {
     "core": [
      "규칙: MAC src = 22:A7:23:11:E1:02, 그 밖의 모든 필드 *.",
      "표의 Action: port3.",
      "원문 설명 문장: \"… 6번 출력 포트로 전달한다\" — 표와 불일치.",
      "핵심: OpenFlow는 IP가 아닌 링크 계층(MAC) 필드로도 포워딩할 수 있다(스위치 동작)."
     ],
     "analogy": "같은 규칙표로 \"이 사원증(MAC)을 가진 사람은 3번 게이트로\"처럼 2계층 스위치 역할도 할 수 있습니다.",
     "examples": [
      {
       "title": "계층 2 규칙",
       "code": "Switch Port *, MAC src 22:A7:23:11:E1:02, MAC dst *, …, TCP dport * → Action port3\n→ IP 헤더는 보지 않고 MAC 주소로만 결정",
       "lang": "",
       "codeLabel": "풀이",
       "out": "표 기준 port3",
       "note": "",
       "error": false,
       "outLabel": "답"
      }
     ],
     "steps": [
      "규칙에서 *가 아닌 필드(MAC src)를 찾습니다.",
      "프레임의 출발지 MAC이 같으면 일치합니다.",
      "표의 Action 포트로 보냅니다."
     ],
     "trap": [
      "원문 표(port3)와 설명 문장(6번 포트)이 다릅니다. 시험에서 이 부분이 나오면 강의 기준을 확인하세요."
     ],
     "recap": "OpenFlow는 MAC src 같은 2계층 필드로도 포워딩 가능(스위치 역할).",
     "source": "PDF 78쪽"
    },
    "quizzes": [
     [
      "원문 계층 2 예제의 규칙에서 match하는 필드는?",
      [
       "MAC src",
       "IP Dst",
       "TCP dport"
      ],
      "규칙은 MAC src = 22:A7:23:11:E1:02, 나머지는 *입니다."
     ],
     [
      "이 예제가 보여 주는 OpenFlow의 성질은?",
      [
       "IP가 아닌 링크 계층 필드로도 포워딩할 수 있다",
       "IP 주소만 match할 수 있다",
       "방화벽 기능은 불가능하다"
      ],
      "계층 2(스위치) 포워딩 예입니다."
     ]
    ],
    "review": {
     "original": "표 Action: port3 / 설명: MAC 주소 22:A7:23:11:E1:02에서 온 계층 2 프레임은 6번 출력 포트로 전달한다",
     "checked": "표의 Action 칸은 port3인데 아래 설명 문장은 6번 출력 포트라고 해서 서로 맞지 않습니다. 앞 쪽 목적지 기반 예(port6) 문장을 옮기며 생긴 오기로 보이며, Kurose 원서 예는 port 3입니다. 이 교재의 설명은 표(port3)를 기준으로 했습니다.",
     "label": "원문 표·설명 불일치",
     "ask": "필요하면 강의에서 확인하세요."
    },
    "image": "pages/dc10b-78.jpg",
    "text": "Examples\n목적지 기반 계층 2 ( 스위치 ) 포워딩 :\nSwitch MAC\nPort src\n*\n22:A7:23:\n11:E1:02\nMAC Eth\ndst\ntype\nVLAN IP\nID\nSrc\nIP\nDst\nIP\nProt\nTCP\nTCP\nAction\nsport dport\n*\n*\n*\n*\n*\n*\n*\n*\nport3\nMAC 주소 22:A7:23:11:E1:02 에서 온 계층 2\n프레임은 6 번 출력 포트로 전달한다",
    "quiz": [
     "원문 계층 2 예제의 규칙에서 match하는 필드는?",
     [
      "MAC src",
      "IP Dst",
      "TCP dport"
     ],
     "규칙은 MAC src = 22:A7:23:11:E1:02, 나머지는 *입니다."
    ]
   },
   {
    "page": 79,
    "title": "OpenFlow 추상화: match+action으로 장치 통합",
    "explanation": "match+action은 여러 장치를 하나로 통합합니다. 라우터: match = 최장 목적지 IP prefix, action = 출력 링크로 전달. 스위치: match = 목적지 MAC 주소, action = 포워드 또는 flood. 방화벽: match = IP 주소와 TCP/UDP 포트 번호, action = 허용 또는 거부. NAT: match = IP 주소와 포트, action = 주소와 포트 변경.",
    "kind": "lesson",
    "lesson": {
     "core": [
      "라우터 — match: 최장 목적지 IP prefix / action: 출력 링크로 전달.",
      "스위치 — match: 목적지 MAC 주소 / action: 포워드 또는 flood.",
      "방화벽 — match: IP 주소와 TCP/UDP 포트 번호 / action: 허용 또는 거부.",
      "NAT — match: IP 주소와 포트 / action: 주소와 포트 변경."
     ],
     "analogy": "같은 만능 공구(match+action)에 날(규칙)만 바꿔 끼우면 라우터, 스위치, 방화벽, NAT가 됩니다.",
     "examples": [
      {
       "title": "장치 → 규칙",
       "code": "NAT 규칙 예: match (IP Src 10.0.0.1, sport 3345)\n            action 출발지를 (138.76.29.7, 5001)로 변경 후 전달\n→ 62쪽 NAT 변환을 match+action으로 표현",
       "lang": "",
       "codeLabel": "풀이",
       "out": "",
       "note": "62쪽 값을 OpenFlow 형식으로 옮긴 보충 예",
       "error": false
      }
     ],
     "steps": [
      "장치가 보는 필드를 match로 씁니다.",
      "장치가 하는 처리를 action으로 씁니다.",
      "같은 flow table 형식으로 여러 장치를 표현합니다."
     ],
     "trap": [
      "flood는 스위치의 action입니다(목적지 MAC을 모를 때 모든 포트로 보냄 — 링크 계층 장 내용)."
     ],
     "recap": "match+action 하나로 라우터(prefix→전달)·스위치(MAC→전달/flood)·방화벽(IP·포트→허용/거부)·NAT(IP·포트→변경) 통합.",
     "source": "PDF 79쪽"
    },
    "quizzes": [
     [
      "OpenFlow 추상화에서 NAT의 action은?",
      [
       "주소와 포트 변경",
       "허용 또는 거부",
       "포워드 또는 flood"
      ],
      "원문: NAT — action: 주소와 포트 변경."
     ],
     [
      "스위치의 match 대상은?",
      [
       "목적지 MAC 주소",
       "최장 목적지 IP prefix",
       "TCP/UDP 포트 번호"
      ],
      "원문: 스위치 — match: 목적지 MAC 주소."
     ],
     [
      "방화벽의 action은?",
      [
       "허용 또는 거부",
       "주소와 포트 변경",
       "출력 링크로 전달만"
      ],
      "원문: 방화벽 — action: 허용 또는 거부."
     ]
    ],
    "image": "pages/dc10b-79.jpg",
    "text": "OpenFlow abstraction\n match+action: 다양한 장치를 통합\n 라우터\n 방화벽 (Firewall)\n• match: 최장 목적지\n• match: IP 주소와\nIP prefix\nTCP/UDP 포트 번호\n• action: 출력 링크로\n• action: 허용 또는\n전달\n거부\n 스위치\n NAT\n• match: 목적지\n• match: IP 주소와\nMAC 주소\n포트\n• action: 포워드 또는\n• action: 주소와 포트\nflood\n변경",
    "quiz": [
     "OpenFlow 추상화에서 NAT의 action은?",
     [
      "주소와 포트 변경",
      "허용 또는 거부",
      "포워드 또는 flood"
     ],
     "원문: NAT — action: 주소와 포트 변경."
    ]
   },
   {
    "page": 80,
    "title": "OpenFlow 예제: h5·h6 → h3·h4 경로 지정",
    "explanation": "호스트 h5(10.3.0.5)와 h6(10.3.0.6)이 h3(10.2.0.3)·h4(10.2.0.4)로 보내는 datagram이 s1을 경유해 s2로 가도록 하는 예입니다. s3 규칙: IP Src = 10.3.*.*, IP Dst = 10.2.*.* → forward(3). s1 규칙: ingress port = 1, IP Src = 10.3.*.*, IP Dst = 10.2.*.* → forward(4). s2 규칙: ingress port = 2, IP Dst = 10.2.0.3 → forward(3); ingress port = 2, IP Dst = 10.2.0.4 → forward(4).",
    "kind": "lesson",
    "lesson": {
     "core": [
      "목표: h5·h6(10.3.*.*) → h3·h4(10.2.*.*) 트래픽을 s3 → s1 → s2 경로로.",
      "s3: match IP Src 10.3.*.*, IP Dst 10.2.*.* → forward(3) (s1 쪽 포트).",
      "s1: match ingress port 1, IP Src 10.3.*.*, IP Dst 10.2.*.* → forward(4) (s2 쪽 포트).",
      "s2: ingress port 2 & IP Dst 10.2.0.3 → forward(3) (h3), ingress port 2 & IP Dst 10.2.0.4 → forward(4) (h4).",
      "controller가 세 스위치의 규칙을 설정한다."
     ],
     "analogy": "목적지만 보고 가장 가까운 길로 가는 대신, 제어기가 \"10.3 동네에서 10.2 동네로 가는 차는 s1 경유\"라는 맞춤 경로를 각 교차로에 설치하는 것입니다.",
     "examples": [
      {
       "title": "h6 → h4 따라가기",
       "code": "h6(10.3.0.6) → s3: Src 10.3.*.*, Dst 10.2.*.* 일치 → forward(3) → s1\ns1: ingress port 1, Src 10.3.*.*, Dst 10.2.*.* 일치 → forward(4) → s2\ns2: ingress port 2, Dst 10.2.0.4 일치 → forward(4) → h4",
       "lang": "",
       "codeLabel": "풀이",
       "out": "s3 → s1 → s2 → h4",
       "note": "",
       "error": false,
       "outLabel": "답"
      }
     ],
     "steps": [
      "출발 스위치(s3)에서 match되는 규칙을 찾아 포트를 따라갑니다.",
      "다음 스위치에서 들어온 포트(ingress port)와 헤더로 규칙을 찾습니다.",
      "마지막 스위치(s2)에서 목적지 IP별로 호스트 포트를 고릅니다."
     ],
     "trap": [
      "s1과 s2 규칙은 ingress port도 match합니다. 들어온 포트가 다르면 같은 주소라도 일치하지 않습니다."
     ],
     "recap": "OpenFlow 예: 출발지·목적지 prefix + ingress port로 s3→s1→s2 경로를 강제.",
     "source": "PDF 80쪽"
    },
    "quizzes": [
     [
      "원문 예에서 s2가 IP Dst = 10.2.0.3인 datagram을 보내는 포트는?",
      [
       "3",
       "4",
       "2"
      ],
      "원문: ingress port = 2, IP Dst = 10.2.0.3 → forward(3)."
     ],
     [
      "원문 예에서 s1 규칙의 action은?",
      [
       "forward(4)",
       "forward(3)",
       "drop"
      ],
      "원문: ingress port = 1, IP Src = 10.3.*.*, IP Dst = 10.2.*.* → forward(4)."
     ],
     [
      "이 예에서 트래픽이 거치는 스위치 순서는?",
      [
       "s3 → s1 → s2",
       "s3 → s2",
       "s1 → s3 → s2"
      ],
      "원문: s1을 경유해 s2로 가도록."
     ]
    ],
    "image": "pages/dc10b-80.jpg",
    "text": "OpenFlow 예제\nmatch\n예 : 호스트 h5 와 h6 이\nh3 나 h4 로 보내는\ndatagram 은 s1 을 경유해\ns2 로 가도록 할 경우\naction\nIP Src = 10.3.*.*\nforward(3)\nIP Dst = 10.2.*.*\nHost h6\n10.3.0.6\n1\n2\ns3\n3\n4\n1\ns1\ncontroller\nHost h5\n10.3.0.5\n2\nHost h1\n10.1.0.1\nmatch\naction\ningress port = 1\nIP Src = 10.3.*.*\nIP Dst = 10.2.*.*\nforward(4)\ns2\n1\n4\n4\n2\n3\n3\nHost h2\n10.1.0.2\nmatch\nHost h3\n10.2.0.3\nHost h4\n10.2.0.4\naction\ningress port = 2\nforward(3)\nIP Dst = 10.2.0.3\ningress port = 2\nforward(4)\nIP Dst = 10.2.0.4",
    "quiz": [
     "원문 예에서 s2가 IP Dst = 10.2.0.3인 datagram을 보내는 포트는?",
     [
      "3",
      "4",
      "2"
     ],
     "원문: ingress port = 2, IP Dst = 10.2.0.3 → forward(3)."
    ]
   },
   {
    "page": 81,
    "title": "4장 정리",
    "explanation": "4장(데이터 평면) 정리 쪽입니다. 4.1 개요(데이터·제어 평면), 4.2 라우터 내부, 4.3 IP(datagram 형식, 단편화, IPv4 주소, NAT, IPv6), 4.4 일반화된 포워딩과 SDN(match plus action, OpenFlow 예)을 다뤘습니다. 남은 질문 \"forwarding table(목적지 기반)이나 flow table(일반화된 포워딩)은 어떻게 만들어지는가?\"의 답은 제어 평면, 즉 다음 장입니다.",
    "kind": "structure",
    "role": "정리",
    "image": "pages/dc10b-81.jpg",
    "text": "Chapter 4: done!\n4.1 Overview of Network 4.4 Generalized Forward\nlayer: data plane and\nand SDN\ncontrol plane\n• match plus action\n4.2 What’s inside a\n• OpenFlow example\nrouter\n4.3 IP: Internet Protocol\n• datagram format\nQuestion: forwarding tables(\n• fragmentation\n목적지 기반 포워딩 ) 이나 flow\ntables ( 일반적인 포워딩 ) 은 어떻게\n• IPv4 addressing\n만들어지는가 ?\n• NAT\nAnswer: 제어영역에 의해 ( 다음\n• IPv6\n장)",
    "quiz": null
   }
  ]
 },
 {
  "id": "dc11",
  "course": "data-communication",
  "title": "11주차 · 무선 네트워크: WLAN·WPAN·MANET",
  "url": "original/DC-11-wireless-manet.pdf",
  "startPage": 2,
  "finalRange": "전체",
  "quizVersion": "v2",
  "imageRatio": "4/3",
  "pages": [
   {
    "page": 1,
    "title": "11주차 · 표지",
    "explanation": "11주차 강의자료 \"WLAN/WPAN/MANET\"(황호영) 표지입니다. 무선 LAN(WLAN), 무선 PAN(WPAN), 이동 애드혹 네트워크(MANET)를 다룹니다. 원문은 영어 슬라이드이며 이 교재는 한국어로 풀어 설명합니다. 퀴즈는 없습니다.",
    "kind": "structure",
    "role": "표지",
    "image": "pages/dc11-01.jpg",
    "text": "WLAN/WPAN/MANET\n황호영\n1",
    "quiz": null
   },
   {
    "page": 2,
    "title": "차례",
    "explanation": "차례: 무선 통신 시스템의 발전(Evolution of Wireless Communication Systems), 유비쿼터스 네트워킹, MANET·WPAN/WLAN, 이동 휴대 기기, 새로운 서비스, 새로운 미디어 환경.",
    "kind": "structure",
    "role": "목차",
    "image": "pages/dc11-02.jpg",
    "text": "Contents\n Evolution of Wireless Communication Systems\n Ubiquitous Networking\n MANET, WPAN/WLAN\n Mobile Handheld Devices\n New Services\n New Media Environment\n2",
    "quiz": null
   },
   {
    "page": 3,
    "title": "MANET이란?",
    "explanation": "MANET(Mobile Ad-Hoc Network)은 이동 노드들의 모음으로 이루어진, 스스로 조직되는(self-organized) 지역 또는 개인 영역 네트워크입니다. MANET은 어떤 형태의 고정 인프라나 중앙 관리도 쓰지 않습니다. 인프라가 없거나, 비현실적이거나, 비싼 상황에서 쓰입니다. 전달 방식은 star(한 중심을 거침)에서 mesh(여러 노드를 거치는 multi-hop)로 바뀝니다.",
    "kind": "lesson",
    "lesson": {
     "core": [
      "MANET = Mobile Ad-Hoc Network.",
      "Self-organized local or personal area networks — 이동 노드들의 모음.",
      "고정 인프라(기지국, AP 등)나 중앙 관리(centralized administration)를 쓰지 않음.",
      "쓰는 이유: 인프라가 not available, impractical, expensive.",
      "Multi-hop delivery: Star → Mesh."
     ],
     "analogy": "정해진 우체국 없이 마을 사람들이 서로 편지를 손에서 손으로 넘겨 전달하는 방식입니다. 누가 이사하면 전달 경로도 스스로 바뀝니다.",
     "examples": [
      {
       "title": "Star와 Mesh 비교",
       "code": "Star(인프라): 모든 노드 ─ AP/기지국 ─ 다른 노드  (중심 하나가 없으면 통신 불가)\nMesh(MANET): A → B → C → D  (중간 노드가 중계, multi-hop)\n→ 직접 닿지 않는 노드끼리도 이웃을 거쳐 통신",
       "lang": "",
       "codeLabel": "풀이",
       "out": "",
       "note": "",
       "error": false
      }
     ],
     "steps": [
      "고정 인프라가 있는지 확인합니다(없으면 애드혹).",
      "노드끼리 직접 닿지 않으면 중간 노드가 중계합니다(multi-hop).",
      "노드가 움직이면 경로를 스스로 다시 찾습니다(self-organized)."
     ],
     "trap": [
      "MANET도 무선 링크를 쓰지만 AP나 기지국에 의존하지 않습니다. 일반 WiFi(AP 모드)와 구분하세요."
     ],
     "recap": "MANET: 고정 인프라·중앙 관리 없이 이동 노드들이 스스로 조직하고 multi-hop(mesh)으로 전달.",
     "source": "PDF 3쪽"
    },
    "quizzes": [
     [
      "MANET의 특징으로 원문에 맞는 것은?",
      [
       "고정 인프라나 중앙 관리를 쓰지 않는다",
       "모든 통신이 기지국을 거친다",
       "노드가 움직이지 않는다"
      ],
      "원문: MANETs do not use any form of fixed infrastructure or centralized administration."
     ],
     [
      "원문에서 MANET의 전달 방식 변화를 나타낸 것은?",
      [
       "Star → Mesh (multi-hop)",
       "Mesh → Star",
       "Bus → Ring"
      ],
      "원문: Multi-hop delivery: Star → Mesh."
     ],
     [
      "인프라 대신 MANET을 쓰는 이유로 원문이 든 것이 아닌 것은?",
      [
       "인프라보다 대역폭이 항상 넓어서",
       "인프라가 없어서(not available)",
       "비현실적이라서(impractical)",
       "비싸서(expensive)"
      ],
      "원문: not available, impractical, expensive."
     ]
    ],
    "image": "pages/dc11-03.jpg",
    "text": "Mobile Ad-Hoc Networks\n What is MANET ?\n Self-organized local or personal area networks\nconsisting of a collection of mobile nodes\n MANETs do not use any form of fixed infrastructure or\ncentralized administration\n not available, impractical, expensive\n Multi-hop delivery: Star  Mesh\n3",
    "quiz": [
     "MANET의 특징으로 원문에 맞는 것은?",
     [
      "고정 인프라나 중앙 관리를 쓰지 않는다",
      "모든 통신이 기지국을 거친다",
      "노드가 움직이지 않는다"
     ],
     "원문: MANETs do not use any form of fixed infrastructure or centralized administration."
    ]
   },
   {
    "page": 4,
    "title": "MANET 활용 (1): 군사 환경",
    "explanation": "원문 그림은 MANET의 군사 활용을 보여 줍니다. 전투기, 위성, 지상 차량(장갑차), 탐사 로버, 관제탑이 무선으로 연결됩니다. 전장처럼 고정 인프라를 미리 깔 수 없고 장비가 계속 움직이는 환경이 MANET의 대표적 쓰임입니다.",
    "kind": "lesson",
    "lesson": {
     "core": [
      "그림: 전투기·위성·지상 차량·로버·관제탑 사이의 무선 연결.",
      "전장에는 고정 인프라가 없거나 설치가 비현실적 → MANET이 적합(3쪽의 이유와 연결).",
      "노드(차량, 항공기)가 계속 이동 → 토폴로지가 자주 바뀜."
     ],
     "analogy": "전쟁터에서는 통신탑을 세울 시간이 없으니, 차량과 비행기 자체가 서로의 중계기가 됩니다.",
     "examples": [
      {
       "title": "3쪽 조건에 대입",
       "code": "고정 인프라? 없음(전장)\n중앙 관리? 어렵다(통신이 끊길 수 있음)\n노드 이동? 많음(차량·항공기)\n→ MANET 조건에 맞음",
       "lang": "",
       "codeLabel": "풀이",
       "out": "",
       "note": "",
       "error": false
      }
     ],
     "steps": [
      "그림에서 통신하는 장비들을 찾습니다.",
      "고정 인프라가 있는지 봅니다.",
      "장비들이 서로 직접 연결되는지(애드혹) 확인합니다."
     ],
     "trap": [
      "이 쪽은 그림 위주 쪽입니다. 세부 기술 수치는 원문에 없습니다."
     ],
     "recap": "군사 환경: 인프라 없이 움직이는 장비들끼리 연결 → MANET의 대표 활용.",
     "source": "PDF 4쪽"
    },
    "quizzes": [
     [
      "군사 환경이 MANET에 적합한 이유로 가장 알맞은 것은?",
      [
       "고정 인프라를 미리 설치하기 어렵고 장비가 이동하기 때문",
       "광섬유를 쓸 수 있기 때문",
       "모든 장비가 한 건물 안에 있기 때문"
      ],
      "3쪽: 인프라가 not available, impractical일 때 MANET."
     ],
     [
      "원문 군사 환경 그림에 나오지 않는 것은?",
      [
       "데이터 센터 서버 랙",
       "전투기",
       "지상 차량",
       "관제탑"
      ],
      "그림에는 전투기, 위성, 차량, 로버, 관제탑이 있습니다."
     ]
    ],
    "image": "pages/dc11-04.jpg",
    "text": "MANET – Military Environments\n4",
    "quiz": [
     "군사 환경이 MANET에 적합한 이유로 가장 알맞은 것은?",
     [
      "고정 인프라를 미리 설치하기 어렵고 장비가 이동하기 때문",
      "광섬유를 쓸 수 있기 때문",
      "모든 장비가 한 건물 안에 있기 때문"
     ],
     "3쪽: 인프라가 not available, impractical일 때 MANET."
    ]
   },
   {
    "page": 5,
    "title": "MANET 활용 (2): 민간 응용",
    "explanation": "원문 그림은 가정 안의 기기들(PDA, TV, 셋톱박스)이 서로 연결되고, 인터넷·셀룰러망과 위성, 자동차, 기차 같은 이동체가 이어진 모습입니다. 가정 네트워크와 이동 환경에서 기기들이 스스로 연결되는 민간 활용을 보여 줍니다.",
    "kind": "lesson",
    "lesson": {
     "core": [
      "가정 안: PDA, TV, 셋톱박스가 무선으로 연결.",
      "가정 밖: Internet, Cellular 망과 연결.",
      "이동체: 위성, 자동차, 기차 — 이동 중 연결."
     ],
     "analogy": "집 안 기기들이 서로 알아서 연결되고, 밖에 나가면 휴대 기기가 셀룰러나 차량 네트워크로 이어지는 생활 장면입니다.",
     "examples": [
      {
       "title": "그림 속 연결",
       "code": "집: PDA ↔ TV ↔ 셋톱박스\n집 ↔ Internet ↔ Cellular ↔ 자동차/기차\n위성 ↔ Internet",
       "lang": "",
       "codeLabel": "풀이",
       "out": "",
       "note": "",
       "error": false
      }
     ],
     "steps": [
      "그림에서 가정 내부 기기를 찾습니다.",
      "외부 망(Internet, Cellular)과의 연결을 봅니다.",
      "이동체(자동차, 기차)가 어떻게 이어지는지 봅니다."
     ],
     "trap": [
      "이 쪽도 그림 위주입니다. 구체적인 프로토콜 이름은 원문에 없습니다."
     ],
     "recap": "민간 활용: 가정 기기 연결 + 인터넷·셀룰러 + 이동체(차, 기차).",
     "source": "PDF 5쪽"
    },
    "quizzes": [
     [
      "원문 민간 응용 그림에서 가정 밖 연결로 표시된 망은?",
      [
       "Internet과 Cellular",
       "전화 교환망만",
       "군사 위성망만"
      ],
      "그림: Internet, Cellular 구름."
     ],
     [
      "원문 민간 응용 그림에 나온 이동체가 아닌 것은?",
      [
       "선박",
       "자동차",
       "기차"
      ],
      "그림에는 자동차와 기차가 있습니다."
     ]
    ],
    "image": "pages/dc11-05.jpg",
    "text": "MANET – Civil Applications\nInternet\nCellular\n5",
    "quiz": [
     "원문 민간 응용 그림에서 가정 밖 연결로 표시된 망은?",
     [
      "Internet과 Cellular",
      "전화 교환망만",
      "군사 위성망만"
     ],
     "그림: Internet, Cellular 구름."
    ]
   },
   {
    "page": 6,
    "title": "Network Discovery",
    "explanation": "원문 그림은 무선 범위(회색 원)가 겹치는 노드들 사이에서 네트워크를 찾아가는 모습입니다. 출발 노드에 0, 한 홉 떨어진 노드에 1, 두 홉 떨어진 노드에 2가 적혀 있고, 빨간 선이 찾은 연결(경로), 파란 선이 그 밖의 이웃 관계입니다. 노드는 자기 무선 범위 안의 이웃만 직접 알 수 있으므로, 이웃을 차례로 거쳐 네트워크 구조를 알아냅니다.",
    "kind": "lesson",
    "lesson": {
     "core": [
      "회색 원: 각 노드의 무선 범위. 원이 겹치면 직접 통신 가능한 이웃.",
      "숫자: 출발 노드(0)로부터의 홉 수(1, 2).",
      "빨간 선: discovery로 찾은 연결, 파란 선: 다른 이웃 관계.",
      "핵심: 노드는 이웃만 직접 알기 때문에 홉 단위로 넓혀 가며 네트워크를 발견한다."
     ],
     "analogy": "어두운 동굴에서 손이 닿는 사람(이웃)에게만 말을 전할 수 있을 때, 한 사람씩 건너 \"몇 번 건너야 닿는지\"를 세어 가며 전체 사람 배치를 알아내는 것과 같습니다.",
     "examples": [
      {
       "title": "홉 수 매기기",
       "code": "노드 0의 범위 안 이웃 → 1\n1의 이웃 중 아직 번호 없는 노드 → 2\n…\n→ 각 노드의 0으로부터 최소 홉 수",
       "lang": "",
       "codeLabel": "풀이",
       "out": "",
       "note": "그림 해석. 원문 슬라이드에는 설명 문장이 없습니다.",
       "error": false
      }
     ],
     "steps": [
      "출발 노드에 0을 적습니다.",
      "그 범위 안의 이웃에 1을 적습니다.",
      "1의 이웃 중 새로운 노드에 2를 적고, 같은 방식으로 넓혀 갑니다."
     ],
     "trap": [
      "원문 이 쪽에는 그림만 있습니다. 번호를 \"홉 수\"로 읽은 것은 그림 해석입니다."
     ],
     "recap": "Network Discovery: 무선 범위가 겹치는 이웃을 따라 홉 단위로 네트워크를 찾아간다.",
     "source": "PDF 6쪽"
    },
    "quizzes": [
     [
      "원문 Network Discovery 그림에서 노드에 적힌 숫자 2의 의미로 가장 알맞은 것은?",
      [
       "출발 노드(0)로부터 두 홉 떨어진 노드",
       "노드의 배터리 잔량",
       "노드의 IP 주소 끝자리"
      ],
      "0에서 1, 2로 홉이 늘어납니다(그림 해석)."
     ],
     [
      "MANET 노드가 직접 알 수 있는 노드는?",
      [
       "자기 무선 범위 안의 이웃",
       "네트워크의 모든 노드",
       "기지국"
      ],
      "범위가 겹치는 이웃만 직접 통신합니다."
     ]
    ],
    "image": "pages/dc11-06.jpg",
    "text": "Network Discovery\n2\n2\n2\n2\n1\n1\n2\n0\n6",
    "quiz": [
     "원문 Network Discovery 그림에서 노드에 적힌 숫자 2의 의미로 가장 알맞은 것은?",
     [
      "출발 노드(0)로부터 두 홉 떨어진 노드",
      "노드의 배터리 잔량",
      "노드의 IP 주소 끝자리"
     ],
     "0에서 1, 2로 홉이 늘어납니다(그림 해석)."
    ]
   },
   {
    "page": 7,
    "title": "MANET의 특성",
    "explanation": "MANET의 특성은 네 가지입니다. 대역폭과 무선 범위가 제한되어 있고, 에너지가 제한되어 있으며(에너지 소비 ∝ 거리^n), 토폴로지가 동적으로 바뀌고, 엿듣기(snooping)가 쉽습니다. 원문 그림은 A→B와 E→F가 동시에 DATA/ACK를 주고받는 모습(떨어진 곳에서는 동시 전송 가능)과, S에서 D까지 여러 홉을 거치는 경로가 노드 이동으로 바뀌는 모습을 보여 줍니다.",
    "kind": "lesson",
    "lesson": {
     "core": [
      "Limited bandwidth and radio ranges — 대역폭·무선 범위 제한.",
      "Limited energy: Energy consumption ∝ distance^n — 거리가 멀수록 에너지 소비가 거리의 n제곱에 비례해 커짐.",
      "Dynamic topology changes — 노드 이동으로 토폴로지가 자주 바뀜.",
      "Easy snooping — 무선이라 엿듣기 쉬움.",
      "그림 위: A–B와 E–F가 동시에 DATA/ACK 교환. 그림 아래: S → … → D multi-hop 경로."
     ],
     "analogy": "확성기로 멀리 말하려면 배터리가 훨씬 빨리 닳으니(거리^n), 가까운 사람에게 여러 번 나눠 전하는 편(multi-hop)이 에너지를 아낄 수 있습니다. 대신 누구나 엿들을 수 있습니다.",
     "examples": [
      {
       "title": "거리와 에너지(n = 2라고 할 때)",
       "code": "한 번에 거리 d 전송: 에너지 ∝ d^2\n두 번에 나눠 d/2씩: 2 × (d/2)^2 = d^2 / 2\n→ 나눠 보내면 에너지가 절반",
       "lang": "",
       "codeLabel": "풀이",
       "out": "d²/2",
       "note": "n 값은 계산 예. 원문은 distance^n으로만 표시합니다.",
       "error": false,
       "outLabel": "답"
      }
     ],
     "steps": [
      "대역폭·범위가 작으니 멀리 있는 노드는 여러 홉으로 닿습니다.",
      "거리^n 비례이므로 짧은 홉 여러 번이 에너지에 유리할 수 있습니다.",
      "노드가 움직이면 경로가 바뀝니다.",
      "무선은 범위 안 누구나 들을 수 있어 보안에 취약합니다."
     ],
     "trap": [
      "에너지 소비는 거리에 \"비례\"가 아니라 거리의 n제곱에 비례합니다."
     ],
     "recap": "MANET 특성: 대역폭·범위 제한, 에너지 제한(∝ 거리^n), 동적 토폴로지, 쉬운 엿듣기.",
     "source": "PDF 7쪽"
    },
    "quizzes": [
     [
      "원문에서 MANET의 에너지 소비는 무엇에 비례한다고 했는가?",
      [
       "distance^n",
       "distance",
       "1/distance"
      ],
      "원문: Energy consumption ∝ distance^n."
     ],
     [
      "MANET의 특성으로 원문에 없는 것은?",
      [
       "무제한 대역폭",
       "Limited energy",
       "Dynamic topology changes",
       "Easy snooping"
      ],
      "원문: Limited bandwidth and radio ranges."
     ],
     [
      "n = 2일 때 거리 d를 한 번에 보내는 대신 d/2씩 두 번 보내면 에너지는 몇 배가 되는가?",
      [
       "1/2배",
       "2배",
       "같다"
      ],
      "2 × (d/2)^2 = d^2/2."
     ]
    ],
    "image": "pages/dc11-07.jpg",
    "text": "MANET Characteristics\n Limited bandwidth and radio ranges\n Limited energy: Energy consumption ∝ distancen\n Dynamic topology changes\n Easy snooping\nDATA\nA\nACK\nS\nDATA\nB\nC\nD\nE\nACK\nF\nG\nH\nD\n7",
    "quiz": [
     "원문에서 MANET의 에너지 소비는 무엇에 비례한다고 했는가?",
     [
      "distance^n",
      "distance",
      "1/distance"
     ],
     "원문: Energy consumption ∝ distance^n."
    ]
   },
   {
    "page": 8,
    "title": "범위에 따른 네트워크 분류",
    "explanation": "원문 그림은 범위로 네트워크를 나눕니다. Personal Area \"Network\"(PAN)은 0~10 m, Local Area Network(LAN)는 0~100 m, Wide Area Network(WAN)는 0~10 km입니다. PAN과 LAN을 묶어 Short-Range라고 표시합니다. 그림 아래에는 떠오르는 핵심 지표(Emerging Key Metric)로 bits/sec/square-meter(면적당 전송률)를 적었습니다.",
    "kind": "lesson",
    "lesson": {
     "core": [
      "PAN: 0~10 m.",
      "LAN: 0~100 m.",
      "WAN: 0~10 km.",
      "Short-Range: PAN과 LAN.",
      "Emerging Key Metric: bits / sec / square-meter."
     ],
     "analogy": "내 몸 주변(PAN, 이어폰·워치), 집·사무실(LAN, WiFi), 도시(WAN) 순으로 원이 커집니다.",
     "examples": [
      {
       "title": "어느 범위인가?",
       "code": "무선 이어폰 ↔ 스마트폰 (약 1 m) → PAN\n사무실 WiFi (수십 m) → LAN\n도시 단위 무선망 (수 km) → WAN",
       "lang": "",
       "codeLabel": "풀이",
       "out": "",
       "note": "",
       "error": false
      }
     ],
     "steps": [
      "통신 거리를 확인합니다.",
      "10 m 이하면 PAN, 100 m 이하면 LAN, 그보다 넓으면 WAN."
     ],
     "trap": [
      "bits/sec/square-meter는 전송 속도만이 아니라 같은 면적에서 얼마나 많이 전송할 수 있는지를 보는 지표입니다(공간 재사용과 연결 — 7쪽 그림)."
     ],
     "recap": "PAN 0~10 m, LAN 0~100 m, WAN 0~10 km. 새 지표: bits/sec/square-meter.",
     "source": "PDF 8쪽"
    },
    "quizzes": [
     [
      "원문 그림에서 PAN의 범위는?",
      [
       "0~10 m",
       "0~100 m",
       "0~10 km"
      ],
      "Personal Area \"Network\" 0 - 10m."
     ],
     [
      "원문이 제시한 Emerging Key Metric은?",
      [
       "bits / sec / square-meter",
       "bits / sec",
       "packets / hop"
      ],
      "원문 그림 아래 문구."
     ]
    ],
    "image": "pages/dc11-08.jpg",
    "text": "Networks by Range\n8",
    "quiz": [
     "원문 그림에서 PAN의 범위는?",
     [
      "0~10 m",
      "0~100 m",
      "0~10 km"
     ],
     "Personal Area \"Network\" 0 - 10m."
    ]
   },
   {
    "page": 9,
    "title": "주파수 대역: 면허 대역과 ISM 대역",
    "explanation": "무선 통신 주파수는 면허 대역(Licensed Band)과 비면허 ISM 대역으로 나뉩니다. 원문 면허 대역 예: Cellular 800 MHz, PCS 1.7~1.8 GHz, IMT2000 1.92~1.98 GHz(up)·2.11~2.17 GHz(down). ISM(Industrial, Science, and Medical) 대역은 FCC 면허가 필요 없지만 출력은 제한되며, 902~928 MHz, 2.4~2.4835 GHz, 5.725~5.85 GHz입니다. 원문에는 27 MHz, 46/49 MHz, 400 MHz도 함께 적혀 있습니다.",
    "kind": "lesson",
    "lesson": {
     "core": [
      "Licensed Band: Cellular 800MHz, PCS 1.7~1.8GHz, IMT2000 1.92~1.98GHz up / 2.11~2.17GHz down.",
      "ISM band (Unlicensed): Industrial, Science, and Medical.",
      "ISM: No need FCC license, but controlled power.",
      "ISM 대역: 902~928MHz, 2.4~2.4835GHz, 5.725~5.85GHz (원문에 27MHz, 46/49MHz, 400MHz도 표기)."
     ],
     "analogy": "면허 대역은 허가받은 업체만 쓰는 전용 차로, ISM 대역은 누구나 쓰되 속도(출력) 제한이 있는 공용 도로입니다.",
     "examples": [
      {
       "title": "대역 찾기",
       "code": "WiFi 802.11b/g: 2.4 GHz → ISM\nBluetooth: 2.4~2.4835 GHz → ISM (17쪽)\nZigBee: 2.4 GHz ISM (18쪽)\nIMT2000 하향: 2.11~2.17 GHz → 면허 대역",
       "lang": "",
       "codeLabel": "풀이",
       "out": "",
       "note": "",
       "error": false
      }
     ],
     "steps": [
      "주파수를 확인합니다.",
      "면허 대역 목록(800 MHz, PCS, IMT2000)에 있으면 면허 대역.",
      "ISM 범위(902~928 MHz, 2.4~2.4835 GHz, 5.725~5.85 GHz)에 있으면 비면허."
     ],
     "trap": [
      "ISM 대역도 아무렇게나 쓸 수 있는 것은 아닙니다. 면허는 필요 없지만 출력(power)은 통제됩니다."
     ],
     "recap": "면허 대역(셀룰러·PCS·IMT2000) vs ISM 비면허(902~928 MHz, 2.4 GHz, 5.8 GHz, 출력 제한).",
     "source": "PDF 9쪽"
    },
    "quizzes": [
     [
      "ISM 대역의 특징은?",
      [
       "FCC 면허가 필요 없지만 출력은 제한된다",
       "면허를 받은 사업자만 쓴다",
       "출력 제한이 없다"
      ],
      "원문: No need FCC license, but controlled power."
     ],
     [
      "원문에서 ISM 대역에 속하는 것은?",
      [
       "2.4~2.4835 GHz",
       "1.92~1.98 GHz",
       "800 MHz"
      ],
      "나머지는 IMT2000 상향, Cellular 면허 대역입니다."
     ],
     [
      "ISM의 풀이는?",
      [
       "Industrial, Science, and Medical",
       "Internet Service Management",
       "Integrated Signal Module"
      ],
      "원문 그대로입니다."
     ]
    ],
    "image": "pages/dc11-09.jpg",
    "text": "Frequency Domain\n Licensed Band\n Cellular: 800MHz\n PCS: 1.7~1.8GHz\n IMT2000: 1.92~1.98GHz up, 2.11~2.17GHz down\n ISM band (Unlicensed)\n\n\n\n\nIndustrial, Science, and Medical\nNo need FCC license, but controlled power\n902~928MHz, 2.4~2.4835GHz, 5.725~5.85GHz\n27MHz, 46/49MHz, 400MHz\n9",
    "quiz": [
     "ISM 대역의 특징은?",
     [
      "FCC 면허가 필요 없지만 출력은 제한된다",
      "면허를 받은 사업자만 쓴다",
      "출력 제한이 없다"
     ],
     "원문: No need FCC license, but controlled power."
    ]
   },
   {
    "page": 10,
    "title": "무선 환경 지도: 범위와 전송률",
    "explanation": "원문 그림은 세로축을 범위(1 m ~ 50 km), 가로축을 전송률(낮음 → 높음)로 두고 무선 기술을 배치합니다. WAN: 2G(GSM/CDMA ~64 kbps), 3/3.5G(UMTS/EVDO/HSDPA 384 k~3 Mbps), 4G(LTE 30~200 Mbps), 5G(2020~, >Gbps). MAN: 802.16 WiMax ~75/100 Mbps, L/MMDS ~48 Mbps. LAN: 802.11b ~11 Mbps, 802.11a/g ~54 Mbps, 802.11n >100 Mbps. PAN: Sub-GHz ISM <100 kbps, 802.15.4 ZigBee 250 kbps, Bluetooth1 ~1 Mbps, Bluetooth2 ~3 Mbps, 802.15.3a UWB >100 Mbps, 그리고 RFID, USN. MANET은 LAN·PAN 영역에 걸쳐 표시됩니다.",
    "kind": "lesson",
    "lesson": {
     "core": [
      "WAN: 2G ~64 kbps → 3/3.5G 384 k~3 Mbps → 4G LTE 30~200 Mbps → 5G >Gbps.",
      "MAN: 802.16 WiMax ~75/100 Mbps, L/MMDS ~48 Mbps.",
      "LAN: 802.11b ~11 Mbps, 802.11a/g ~54 Mbps, 802.11n >100 Mbps.",
      "PAN: Sub-GHz ISM <100 kbps, ZigBee 250 kbps, Bluetooth1 ~1 Mbps, Bluetooth2 ~3 Mbps, UWB >100 Mbps, RFID, USN.",
      "MANET 상자: LAN·PAN 영역(짧은 범위)에 걸쳐 있음."
     ],
     "analogy": "지도처럼 위로 갈수록 멀리, 오른쪽으로 갈수록 빠른 기술입니다. 왼쪽 아래(ZigBee, RFID)는 가깝고 느리지만 전력이 적게 드는 기술입니다.",
     "examples": [
      {
       "title": "같은 범위, 다른 속도",
       "code": "PAN 안에서: ZigBee 250 kbps < Bluetooth1 ~1 Mbps < Bluetooth2 ~3 Mbps < UWB >100 Mbps\nLAN 안에서: 802.11b ~11 < 802.11a/g ~54 < 802.11n >100 Mbps",
       "lang": "",
       "codeLabel": "풀이",
       "out": "",
       "note": "",
       "error": false
      }
     ],
     "steps": [
      "기술이 어느 범위(WAN/MAN/LAN/PAN)에 있는지 봅니다.",
      "같은 범위 안에서 전송률을 비교합니다."
     ],
     "trap": [
      "UWB는 PAN(짧은 범위)이지만 전송률은 >100 Mbps로 높습니다. 범위가 짧다고 느린 것은 아닙니다."
     ],
     "recap": "범위별 대표: WAN(2G~5G), MAN(WiMax), LAN(802.11b/a/g/n), PAN(ZigBee, Bluetooth, UWB).",
     "source": "PDF 10쪽"
    },
    "quizzes": [
     [
      "원문 그림에서 802.11a/g의 전송률은?",
      [
       "~54 Mbps",
       "~11 Mbps",
       ">100 Mbps"
      ],
      "802.11b ~11 Mbps, 802.11n >100 Mbps."
     ],
     [
      "원문 그림에서 PAN이면서 >100 Mbps인 기술은?",
      [
       "802.15.3a UWB",
       "802.15.4 ZigBee",
       "Bluetooth1"
      ],
      "UWB >100 Mbps."
     ],
     [
      "원문 그림에서 MAN 범위의 기술은?",
      [
       "802.16 WiMax",
       "802.11b",
       "Bluetooth2"
      ],
      "802.16 WiMax ~75/100 Mbps."
     ]
    ],
    "image": "pages/dc11-10.jpg",
    "text": "Wireless Environment\n2G\n3/3.5G\nGSM/CDMA\n~64 kbps\nUMTS/EVDO/HSDPA\n384 k~3 Mbps\nLTE\n30-200 Mbps\n5G\n2020~\n>Gbps\n802.16\nWiMax\n50\n(km)\nMANET\n<100 kbps\n250 kbps\n~1 Mbps\n~48 Mbps\n802.11b\n~11 Mbps\nSub-GHz 802.15.4\nISM\nZigBee Bluetooth1\nBluetooth2\nWAN\nMAN\nL/MMDS~75/100 Mbps\n100\n10\n4G\n802.11a/g 802.11n\nLAN\n802.15.3a UWB\nPAN\n~54 Mbps\n>100 Mbps\n>100 Mbps\n~3 Mbps\n1\n(m)\nRFID\nUSN\nLow Data Rate <-\n-> High Data Rate\n10",
    "quiz": [
     "원문 그림에서 802.11a/g의 전송률은?",
     [
      "~54 Mbps",
      "~11 Mbps",
      ">100 Mbps"
     ],
     "802.11b ~11 Mbps, 802.11n >100 Mbps."
    ]
   },
   {
    "page": 11,
    "title": "MANET을 위한 무선 환경",
    "explanation": "원문 그림은 MANET에 쓰이는 무선 기술을 범위(0~100 m)와 전송률로 정리합니다. WPAN: 802.15.4 ZigBee 20~250 Kb/s, 802.15.1 Bluetooth 1 Mb/s, 802.15.3a UWB >100 Mb/s. WLAN: 802.11b(WiFi), 802.11a/g(HyperLAN) 1~54 Mb/s, 802.11n.",
    "kind": "lesson",
    "lesson": {
     "core": [
      "WPAN(~10 m): ZigBee(802.15.4) 20~250 Kb/s, Bluetooth(802.15.1) 1 Mb/s, UWB(802.15.3a) >100 Mb/s.",
      "WLAN(~100 m): 802.11b(WiFi), 802.11a/g(HyperLAN) — 1~54 Mb/s, 802.11n.",
      "IEEE 번호: 802.11 = WLAN, 802.15 = WPAN."
     ],
     "analogy": "방 안 기기들끼리는 WPAN, 건물 안에서는 WLAN을 씁니다. 둘 다 MANET을 구성하는 재료가 될 수 있습니다.",
     "examples": [
      {
       "title": "IEEE 번호로 구분",
       "code": "802.11x → WLAN (WiFi)\n802.15.1 → Bluetooth\n802.15.3a → UWB\n802.15.4 → ZigBee",
       "lang": "",
       "codeLabel": "풀이",
       "out": "",
       "note": "",
       "error": false
      }
     ],
     "steps": [
      "IEEE 번호가 802.11이면 WLAN, 802.15면 WPAN.",
      "WPAN 안에서 전송률 순서: ZigBee < Bluetooth < UWB."
     ],
     "trap": [
      "Bluetooth는 802.15.1, ZigBee는 802.15.4입니다. 번호를 바꿔 외우기 쉬우니 주의하세요."
     ],
     "recap": "MANET 무선 기술: WPAN(802.15: ZigBee·Bluetooth·UWB) + WLAN(802.11: b/a/g/n).",
     "source": "PDF 11쪽"
    },
    "quizzes": [
     [
      "Bluetooth의 IEEE 표준 번호는?",
      [
       "802.15.1",
       "802.15.4",
       "802.11b"
      ],
      "원문: 802.15.1 Bluetooth."
     ],
     [
      "원문에서 ZigBee의 전송률은?",
      [
       "20~250 Kb/s",
       "1 Mb/s",
       ">100 Mb/s"
      ],
      "원문: 802.15.4 ZigBee 20~250 Kb/s."
     ]
    ],
    "image": "pages/dc11-11.jpg",
    "text": "Wireless Environment for MANET\nData Rate\n>100\nMb/s\n802.15.3a\nUWB\nWPAN/\nWLAN\n802.11n\n802.11a/g\n(HyperLAN)\n1~54\nMb/s\nWLAN\n802.11b (WiFi)\n802.11\n1Mb/s\n802.15.1\nBluetooth\nWPAN\n802.15.4\nZigBee\n20~250\nKb/s\n0\n10\nRange (m)\n100\n11",
    "quiz": [
     "Bluetooth의 IEEE 표준 번호는?",
     [
      "802.15.1",
      "802.15.4",
      "802.11b"
     ],
     "원문: 802.15.1 Bluetooth."
    ]
   },
   {
    "page": 12,
    "title": "Wireless LAN(802.11) 표준 비교",
    "explanation": "원문 표는 802.11 표준 네 가지를 비교합니다. 802.11b: 1999.9, 2.4~2.48 GHz, 1~11 Mbps, 100 m. 802.11a: 1999.9, 5.15~5.35·5.72~5.8 GHz, 6~54 Mbps, 50 m. 802.11g: 2003.6, 2.4~2.48 GHz, 1~54 Mbps, 100 m. 802.11n: 2007, 2.4 GHz·5 GHz, 100~600 Mbps, 100 m. 관련 기구는 WiFi Alliance와 EWC(Enhanced Wireless Consortium)입니다.",
    "kind": "lesson",
    "lesson": {
     "core": [
      "802.11b: 1999.9 / 2.4~2.48GHz / 1~11Mbps / 100m.",
      "802.11a: 1999.9 / 5.15~5.35, 5.72~5.8GHz / 6~54Mbps / 50m.",
      "802.11g: 2003.6 / 2.4~2.48GHz / 1~54Mbps / 100m.",
      "802.11n: 2007 / 2.4GHz, 5GHz / 100~600Mbps / 100m.",
      "Org.: WiFi Alliance, EWC(Enhanced Wireless Con.)."
     ],
     "analogy": "같은 WiFi 집안의 형제들입니다. a는 5 GHz를 써서 빠르지만 거리가 짧고, g는 2.4 GHz에서 a만큼 빨라졌고, n은 두 대역을 모두 쓰며 훨씬 빠릅니다.",
     "examples": [
      {
       "title": "표에서 찾기",
       "code": "5 GHz만 쓰는 것? → 802.11a\n2.4 GHz에서 54 Mbps까지? → 802.11g\n최대 600 Mbps? → 802.11n\n거리 50 m? → 802.11a",
       "lang": "",
       "codeLabel": "풀이",
       "out": "",
       "note": "",
       "error": false
      }
     ],
     "steps": [
      "대역(2.4 / 5 GHz)으로 먼저 거릅니다.",
      "최대 전송률로 구분합니다(11 / 54 / 600 Mbps).",
      "표준화 연도(1999 / 2003 / 2007)를 확인합니다."
     ],
     "trap": [
      "802.11a와 b는 같은 1999년 9월이지만 대역이 다릅니다(a 5 GHz, b 2.4 GHz).",
      "802.11a의 거리는 표에서 50 m로 다른 표준(100 m)보다 짧습니다."
     ],
     "recap": "802.11b(2.4G, 11M) · a(5G, 54M, 50 m) · g(2.4G, 54M) · n(2.4/5G, 100~600M).",
     "source": "PDF 12쪽"
    },
    "quizzes": [
     [
      "원문 표에서 5 GHz 대역만 쓰고 거리가 50 m인 표준은?",
      [
       "802.11a",
       "802.11b",
       "802.11g"
      ],
      "802.11a: 5.15~5.35, 5.72~5.8 GHz, 50 m."
     ],
     [
      "원문 표에서 802.11n의 전송률은?",
      [
       "100~600 Mbps",
       "1~54 Mbps",
       "1~11 Mbps"
      ],
      "802.11n: 100~600 Mbps."
     ],
     [
      "2.4 GHz에서 최대 54 Mbps를 내는 표준은?",
      [
       "802.11g",
       "802.11b",
       "802.11a"
      ],
      "802.11g: 2.4~2.48 GHz, 1~54 Mbps."
     ]
    ],
    "image": "pages/dc11-12.jpg",
    "text": "Wireless LAN (802.11)\n802.11b\n802.11a\n802.11g\n802.11n\nStandard\n1999. 9\n1999. 9\n2003. 6\n2007.\nBand\n2.4~2.48GHz\n5.15~5.35,\n2.4~2.48GHz\n2.4GHz\n5.72~5.8GHz\n5GHz\nRate\n1~11Mbps\n6~54Mbps\n1~54Mbps\n100~600Mbps\nDistance\n100m\n50m\n100m\n100m\nOrg.\nWiFi Alliance\nEWC\n(Enhanced Wireless Con.)\n12",
    "quiz": [
     "원문 표에서 5 GHz 대역만 쓰고 거리가 50 m인 표준은?",
     [
      "802.11a",
      "802.11b",
      "802.11g"
     ],
     "802.11a: 5.15~5.35, 5.72~5.8 GHz, 50 m."
    ]
   },
   {
    "page": 13,
    "title": "Wireless PAN(802.15) 작업 그룹",
    "explanation": "IEEE 802 표준 위원회 아래 802.15 WPAN의 작업 그룹(Task Group)이 있습니다. TG1: WPAN/Bluetooth, TG2: Coexistence(공존), TG3: WPAN High Rate, TG3a: WPAN Alt. Higher Rate/UWB, TG4: WPAN Low Rate/ZigBee, TG4a: UWB+ZigBee. 그 밖에 802.11 WLAN, 802.16 WMAN, 802.18 Radio Regulatory TAG, 802.19 Coexistence TAG, 802.20 Mobile BWA, IEEE 1451.5(무선 센서) 그룹이 있습니다.",
    "kind": "lesson",
    "lesson": {
     "core": [
      "802.15 TG1: Bluetooth / TG2: Coexistence / TG3: High Rate / TG3a: UWB / TG4: Low Rate, ZigBee / TG4a: UWB+ZigBee.",
      "802.11: WLAN Working Group.",
      "802.16: WMAN Working Group.",
      "802.18 Radio Regulatory TAG, 802.19 Coexistence TAG, 802.20 Mobile BWA, IEEE 1451.5 Wireless Sensors."
     ],
     "analogy": "802.15는 \"개인 영역 무선\"이라는 큰 부서이고, 그 안에 Bluetooth 팀(1), 고속 팀(3, 3a), 저속·저전력 팀(4)이 나뉘어 있습니다.",
     "examples": [
      {
       "title": "번호 ↔ 기술",
       "code": "802.15.1 → Bluetooth (TG1)\n802.15.3a → UWB (TG3a, Alt. Higher Rate)\n802.15.4 → ZigBee (TG4, Low Rate)",
       "lang": "",
       "codeLabel": "풀이",
       "out": "",
       "note": "",
       "error": false
      }
     ],
     "steps": [
      "802.15 뒤의 숫자로 작업 그룹을 찾습니다.",
      "고속(High Rate)은 3 계열, 저속(Low Rate)은 4 계열입니다."
     ],
     "trap": [
      "TG2는 기술이 아니라 여러 무선 기술의 공존(Coexistence)을 다룹니다."
     ],
     "recap": "802.15: TG1 Bluetooth, TG3/3a 고속·UWB, TG4 저속·ZigBee, TG2 공존. 802.16 = WMAN.",
     "source": "PDF 13쪽"
    },
    "quizzes": [
     [
      "802.15의 Low Rate WPAN(ZigBee) 작업 그룹은?",
      [
       "Task Group 4",
       "Task Group 1",
       "Task Group 3a"
      ],
      "원문: Task Group 4 WPAN Low Rate ZigBee."
     ],
     [
      "원문에서 WMAN Working Group의 번호는?",
      [
       "IEEE 802.16",
       "IEEE 802.11",
       "IEEE 802.20"
      ],
      "원문: IEEE 802.16 WMAN Working Group."
     ]
    ],
    "image": "pages/dc11-13.jpg",
    "text": "Wireless PAN (802.15)\nIEEE 802 Standards Working Group\nTask Group 1\nWPAN\nBluetooth\nTask Group 3\nWPAN High Rate\nTask Group 4\nWPAN Low Rate\nZigBee\nTask Group 2\nCoexistence\nTask Group 3a\nWPAN Alt.\nHigher\nRate/UWB\nTask Group 4a\nUWB+ZigBee\nIEEE 802.11\nWLAN Working Group\nIEEE 802.16\nWMAN Working Group\nIEEE 802.18\nRadio Regulatory TAG\nIEEE 802.19\nCoexistence TAG\nIEEE 802.20\nMobile BWA Working Group\nIEEE 1451.5\nWorking Group\nfor Wireless Sensors\n13",
    "quiz": [
     "802.15의 Low Rate WPAN(ZigBee) 작업 그룹은?",
     [
      "Task Group 4",
      "Task Group 1",
      "Task Group 3a"
     ],
     "원문: Task Group 4 WPAN Low Rate ZigBee."
    ]
   },
   {
    "page": 14,
    "title": "Bluetooth란?",
    "explanation": "Bluetooth라는 이름은 10세기 덴마크 왕 Harald \"Bluetooth\" II(재위 940~981)에서 왔습니다. 원문은 그가 블루베리를 좋아했지만 칫솔이 없었다는 일화와 스칸디나비아를 통일했다는 점을 소개합니다(여러 기기를 통일해 연결한다는 뜻). Bluetooth SIG는 1998년 2월 Ericsson과 IBM, Intel, Nokia, Toshiba, MS, Motorola가 만들었습니다.",
    "kind": "lesson",
    "lesson": {
     "core": [
      "이름의 유래: Harald \"Bluetooth\" II — Viking, King of Denmark 940-981.",
      "원문 일화: 블루베리를 좋아했지만 칫솔이 없었다.",
      "Unification of Scandinavia — 통일(기기 간 통합 연결의 상징).",
      "Bluetooth SIG: Ericsson + IBM, Intel, Nokia, Toshiba, MS, Motorola, 1998.2."
     ],
     "analogy": "나라들을 하나로 묶은 왕의 이름을 따서, 서로 다른 회사 기기들을 하나로 묶겠다는 뜻을 담았습니다.",
     "examples": [
      {
       "title": "연표",
       "code": "940~981: Harald Bluetooth 재위\n1998.2: Bluetooth SIG 결성\n(15쪽) 2000년 전망, (16쪽) 2005년 응용",
       "lang": "",
       "codeLabel": "풀이",
       "out": "",
       "note": "",
       "error": false
      }
     ],
     "steps": [
      "이름의 유래(덴마크 왕)를 기억합니다.",
      "통일(Unification) → 기기 연결 통합의 상징으로 연결합니다.",
      "SIG 결성 연도(1998.2)와 참여 회사를 확인합니다."
     ],
     "trap": [
      "원문의 블루베리·칫솔 일화는 강의 슬라이드의 재미있는 소개이며, 기술 내용은 아닙니다."
     ],
     "recap": "Bluetooth: 덴마크 왕 Harald Bluetooth(스칸디나비아 통일)에서 이름, SIG 1998.2 Ericsson 주도.",
     "source": "PDF 14쪽"
    },
    "quizzes": [
     [
      "Bluetooth라는 이름의 유래는?",
      [
       "덴마크 왕 Harald \"Bluetooth\" II",
       "파란 치아 모양의 안테나",
       "Ericsson 창업자"
      ],
      "원문: Harald \"Bluetooth\" II - Viking, King of Denmark 940-981."
     ],
     [
      "Bluetooth SIG가 결성된 시기는?",
      [
       "1998년 2월",
       "2000년",
       "2005년"
      ],
      "원문: 1998.2."
     ]
    ],
    "image": "pages/dc11-14.jpg",
    "text": "What is Bluetooth?\n Harald “Bluetooth” II - Viking\n King of Denmark 940-981\n Who liked blueberry, but didn’t\nhave a toothbrush\n Unification of Scandinavia\n Bluetooth SIG\n Ericsson + IBM, Intel, Nokia,\nToshiba, MS, Motorola\n 1998.2\nwww.bluetooth.com\n14",
    "quiz": [
     "Bluetooth라는 이름의 유래는?",
     [
      "덴마크 왕 Harald \"Bluetooth\" II",
      "파란 치아 모양의 안테나",
      "Ericsson 창업자"
     ],
     "원문: Harald \"Bluetooth\" II - Viking, King of Denmark 940-981."
    ]
   },
   {
    "page": 15,
    "title": "Bluetooth in 2000: 기대와 시행착오",
    "explanation": "1999년 말 예측(Source: TDK, Nick Hunn, 1999.12.9)은 \"Bluetooth 비용이 $10 아래로 떨어지고, 2002년에는 대부분의 휴대폰과 노트북에 Bluetooth가 들어갈 것\"이었습니다. 그림은 휴대폰 다이얼업, 동기화, 노트북 파일 전송 같은 쓰임을 보여 줍니다. 그러나 CeBIT 2001에서 호환성 시연이 실패했고, Windows XP에서 MS의 지원을 잃었습니다.",
    "kind": "lesson",
    "lesson": {
     "core": [
      "예측: \"Cost of Bluetooth will drop below $10. Most cell phones and notebooks will have Bluetooth in 2002.\"",
      "응용 예: cellphone dialup, synchronization, notebook file transfer.",
      "CeBIT2001: Failure demo for compatibility — 호환성 시연 실패.",
      "Lost MS support for Windows XP."
     ],
     "analogy": "새 기술은 기대만큼 빨리 자리 잡지 못하기도 합니다. 서로 다른 회사 기기끼리 실제로 연결되는지(호환성)가 큰 장벽이었습니다.",
     "examples": [
      {
       "title": "기대와 현실",
       "code": "기대(1999): 2002년이면 대부분의 휴대폰·노트북에 탑재\n현실(2001): 호환성 시연 실패, Windows XP 지원 상실\n이후(16쪽): 2005년 주당 500만 개 제품",
       "lang": "",
       "codeLabel": "풀이",
       "out": "",
       "note": "",
       "error": false
      }
     ],
     "steps": [
      "예측 내용을 확인합니다.",
      "2001년의 문제(호환성, MS 지원)를 정리합니다.",
      "다음 쪽(2005)과 비교합니다."
     ],
     "trap": [
      "CeBIT2001의 실패는 기능이 아니라 호환성(compatibility) 시연 실패입니다."
     ],
     "recap": "Bluetooth 2000: $10 이하·2002년 보급 예측 vs CeBIT2001 호환성 시연 실패, Windows XP 지원 상실.",
     "source": "PDF 15쪽"
    },
    "quizzes": [
     [
      "원문에 따르면 CeBIT 2001에서 실패한 것은?",
      [
       "호환성(compatibility) 시연",
       "배터리 수명 시연",
       "보안 시연"
      ],
      "원문: Failure demo for compatibility."
     ],
     [
      "1999년 예측에서 Bluetooth 비용이 떨어질 것이라 한 기준 가격은?",
      [
       "$10 아래",
       "$100 아래",
       "$1 아래"
      ],
      "원문: Cost of Bluetooth will drop below $10."
     ]
    ],
    "image": "pages/dc11-15.jpg",
    "text": "Bluetooth in 2000\n “Cost of Bluetooth will drop below $10. Most cell\nphones and notebooks will have Bluetooth in 2002.”\ncellphon\ne\ndialup\nsynchroniza\ntion\nnoteboo\nk file\ntransfer\nPC\nSource: TDK, Nick Hunn, 1999.12.9\n CeBIT2001\n Failure demo for compatibility\n Lost MS support for Windows XP\n15",
    "quiz": [
     "원문에 따르면 CeBIT 2001에서 실패한 것은?",
     [
      "호환성(compatibility) 시연",
      "배터리 수명 시연",
      "보안 시연"
     ],
     "원문: Failure demo for compatibility."
    ]
   },
   {
    "page": 16,
    "title": "Bluetooth in 2005",
    "explanation": "2005년에는 Bluetooth가 마우스, 키보드, 헤드셋, PDA, MP3, 게임기 등에 쓰였고, 주당 500만 개 제품이 나왔습니다. 2001년의 시행착오 뒤 널리 보급된 모습입니다.",
    "kind": "lesson",
    "lesson": {
     "core": [
      "Applications: Mouse, keyboard, Headset, PDA, MP3, Game.",
      "5M products per week — 주당 500만 개 제품."
     ],
     "analogy": "처음엔 비틀거렸지만 결국 무선 마우스·이어폰처럼 일상 기기의 기본 연결이 되었습니다.",
     "examples": [
      {
       "title": "주당 500만 개를 연간으로",
       "code": "5,000,000 × 52주 = 260,000,000\n→ 연간 약 2.6억 개",
       "lang": "",
       "codeLabel": "풀이",
       "out": "약 2.6억 개/년",
       "note": "단순 환산 예",
       "error": false,
       "outLabel": "답"
      }
     ],
     "steps": [
      "응용 기기 목록을 확인합니다.",
      "출하량(5M/week)을 기억합니다."
     ],
     "trap": [
      "\"5M\"은 500만(5 million)입니다."
     ],
     "recap": "Bluetooth 2005: 마우스·키보드·헤드셋·PDA·MP3·게임, 주당 5M 제품.",
     "source": "PDF 16쪽"
    },
    "quizzes": [
     [
      "원문에 따르면 2005년 Bluetooth 제품 출하량은?",
      [
       "주당 500만 개",
       "연간 500만 개",
       "하루 500만 개"
      ],
      "원문: 5M products per week."
     ],
     [
      "원문의 2005년 Bluetooth 응용 목록에 없는 것은?",
      [
       "위성 통신",
       "Headset",
       "Mouse",
       "MP3"
      ],
      "원문: Mouse, keyboard, Headset, PDA, MP3, Game."
     ]
    ],
    "image": "pages/dc11-16.jpg",
    "text": "Bluetooth in 2005\n Applications\n Mouse, keyboard, Headset, PDA, MP3, Game\n 5M products per week\n16",
    "quiz": [
     "원문에 따르면 2005년 Bluetooth 제품 출하량은?",
     [
      "주당 500만 개",
      "연간 500만 개",
      "하루 500만 개"
     ],
     "원문: 5M products per week."
    ]
   },
   {
    "page": 17,
    "title": "Bluetooth 기술 요약",
    "explanation": "Bluetooth의 기술 요약: 짧은 범위(~10 m), 저가($5/chip), 저전력(1 mW, 선택 100 mW), 대역 2.4~2.4835 GHz, 전송률 1 Mbps, piconet당 8개 기기, 응용은 휴대폰, PC, 노트북, 주변 기기, 홈 오토메이션입니다.",
    "kind": "lesson",
    "lesson": {
     "core": [
      "Short Range: ~10m.",
      "Low cost: $5/chip.",
      "Low power: 1mW (optional 100mW).",
      "Band: 2.4~2.4835GHz (ISM).",
      "Rate: 1Mbps.",
      "Piconet: 8 devices.",
      "Applications: Cellphone, PC, Notebook, Peripheral devices, Home automation."
     ],
     "analogy": "piconet은 휴대폰 하나를 중심으로 이어폰·워치 등 최대 8개 기기가 모인 작은 무리입니다.",
     "examples": [
      {
       "title": "숫자 정리",
       "code": "범위 ~10 m | 칩 $5 | 전력 1 mW (옵션 100 mW)\n대역 2.4~2.4835 GHz | 1 Mbps | piconet 8대",
       "lang": "",
       "codeLabel": "풀이",
       "out": "",
       "note": "",
       "error": false
      }
     ],
     "steps": [
      "범위·비용·전력·대역·속도·piconet 크기를 표로 정리합니다.",
      "ZigBee(18쪽)와 비교할 준비를 합니다."
     ],
     "trap": [
      "piconet의 기기 수는 8입니다(ZigBee 네트워크 255개와 구분)."
     ],
     "recap": "Bluetooth: ~10 m, $5, 1 mW, 2.4 GHz, 1 Mbps, piconet 8 devices.",
     "source": "PDF 17쪽"
    },
    "quizzes": [
     [
      "원문에서 Bluetooth piconet의 기기 수는?",
      [
       "8",
       "255",
       "65535"
      ],
      "원문: Piconet: 8 devices."
     ],
     [
      "원문에서 Bluetooth의 범위는?",
      [
       "~10 m",
       "~100 m",
       "~30 m"
      ],
      "원문: Short Range: ~10m."
     ],
     [
      "원문에서 Bluetooth의 기본 전력은?",
      [
       "1 mW",
       "100 W",
       "1 W"
      ],
      "원문: Low power: 1mW (optional 100mW)."
     ]
    ],
    "image": "pages/dc11-17.jpg",
    "text": "Bluetooth\n Technical Summary\n Short Range: ~10m\n Low cost: $5/chip\n Low power: 1mW (optional 100mW)\n Band: 2.4~2.4835GHz\n Rate: 1Mbps\n Piconet: 8 devices\n Applications: Cellphone, PC, Notebook, Peripheral\ndevices, Home automation\n17",
    "quiz": [
     "원문에서 Bluetooth piconet의 기기 수는?",
     [
      "8",
      "255",
      "65535"
     ],
     "원문: Piconet: 8 devices."
    ]
   },
   {
    "page": 18,
    "title": "ZigBee",
    "explanation": "ZigBee라는 이름은 ZigZag + Bee(벌의 지그재그 비행)에서 왔습니다. 가정과 사무실을 위한 무선 네트워크 표준으로 저전력·저가·저속이 특징입니다. 2.4 GHz ISM 대역, 20~250 Kbps, 네트워크당 255개 기기, 거리 약 30 m이며, 표준화는 ZigBee Alliance가 합니다.",
    "kind": "lesson",
    "lesson": {
     "core": [
      "Etymology: ZigZag + Bee.",
      "Wireless network standard for home and office.",
      "Low power, Low cost, Low rate.",
      "2.4GHz ISM band, 20~250 Kbps.",
      "255 devices per network, Distance about 30m.",
      "Standardization: ZigBee Alliance."
     ],
     "analogy": "벌들이 지그재그로 날며 서로 정보를 전하듯, 작은 센서들이 조금씩 데이터를 주고받습니다. 속도보다 배터리 수명이 중요합니다.",
     "examples": [
      {
       "title": "Bluetooth vs ZigBee(원문 수치)",
       "code": "               Bluetooth    ZigBee\n범위           ~10 m        약 30 m\n속도           1 Mbps       20~250 Kbps\n기기 수        8(piconet)   255/network\n특징           음성·주변기기  저전력 센서·제어",
       "lang": "",
       "codeLabel": "풀이",
       "out": "",
       "note": "",
       "error": false
      }
     ],
     "steps": [
      "저전력·저가·저속 세 가지를 기억합니다.",
      "숫자(2.4 GHz, 20~250 Kbps, 255대, 30 m)를 정리합니다."
     ],
     "trap": [
      "ZigBee는 Bluetooth보다 느리지만 범위가 더 넓고 기기 수가 훨씬 많습니다."
     ],
     "recap": "ZigBee: ZigZag+Bee, 저전력·저가·저속, 2.4 GHz, 20~250 Kbps, 255대, ~30 m, ZigBee Alliance.",
     "source": "PDF 18쪽"
    },
    "quizzes": [
     [
      "원문에서 ZigBee 네트워크당 기기 수는?",
      [
       "255",
       "8",
       "1024"
      ],
      "원문: 255 devices per network."
     ],
     [
      "ZigBee의 특징 세 가지(원문)는?",
      [
       "Low power, Low cost, Low rate",
       "High power, High rate, Long range",
       "Low cost, High rate, Short range"
      ],
      "원문: Low power, Low cost, Low rate."
     ],
     [
      "ZigBee 이름의 유래는?",
      [
       "ZigZag + Bee",
       "Zero + Big",
       "덴마크 왕의 이름"
      ],
      "원문: Etymology — ZigZag + Bee."
     ]
    ],
    "image": "pages/dc11-18.jpg",
    "text": "ZigBee\n Etymology\n ZigZag + Bee\n Concept\n\n\n\n\n\n\n\nWireless network standard for home and office\nLow power, Low cost, Low rate\n2.4GHz ISM band\n20~250 Kbps\n255 devices per network\nDistance about 30m\nStandardization: ZigBee Alliance\n18",
    "quiz": [
     "원문에서 ZigBee 네트워크당 기기 수는?",
     [
      "255",
      "8",
      "1024"
     ],
     "원문: 255 devices per network."
    ]
   },
   {
    "page": 19,
    "title": "ZigBee 응용",
    "explanation": "원문 그림 \"ZigBee: Wireless Control that Simply Works\"는 응용 분야를 보여 줍니다. 빌딩 자동화(security, HVAC, AMR, lighting control, access control), 가정용 전자(TV, VCR, DVD/CD, remote), PC·주변기기(mouse, keyboard, joystick), 개인 헬스케어(patient monitoring, fitness monitoring), 산업 제어(asset mgt, process control, environmental, energy mgt), 주거·소규모 상업 제어(security, HVAC, lighting control, access control, lawn & garden irrigation).",
    "kind": "lesson",
    "lesson": {
     "core": [
      "BUILDING AUTOMATION: security, HVAC, AMR, lighting control, access control.",
      "CONSUMER ELECTRONICS: TV, VCR, DVD/CD, remote.",
      "PC & PERIPHERALS: mouse, keyboard, joystick.",
      "PERSONAL HEALTH CARE: patient monitoring, fitness monitoring.",
      "INDUSTRIAL CONTROL: asset mgt, process control, environmental, energy mgt.",
      "RESIDENTIAL/LIGHT COMMERCIAL CONTROL: security, HVAC, lighting control, access control, lawn & garden irrigation."
     ],
     "analogy": "조금씩, 가끔 데이터를 보내고 배터리로 오래 버텨야 하는 센서·스위치가 ZigBee의 주 무대입니다.",
     "examples": [
      {
       "title": "분야 맞히기",
       "code": "스마트 전등 스위치 → lighting control (건물/주거)\n심박 측정 센서 → patient monitoring (헬스케어)\n공장 에너지 관리 → energy mgt (산업 제어)\n정원 자동 물주기 → lawn & garden irrigation",
       "lang": "",
       "codeLabel": "풀이",
       "out": "",
       "note": "",
       "error": false
      }
     ],
     "steps": [
      "기기가 어떤 일을 하는지 봅니다.",
      "원문 그림의 여섯 분야 중 하나에 넣습니다."
     ],
     "trap": [
      "HVAC는 난방·환기·냉방(Heating, Ventilation, Air Conditioning)입니다(교재 보충)."
     ],
     "recap": "ZigBee 응용: 빌딩 자동화, 가전, PC 주변기기, 헬스케어, 산업 제어, 주거 제어.",
     "source": "PDF 19쪽"
    },
    "quizzes": [
     [
      "원문 그림에서 patient monitoring이 속한 분야는?",
      [
       "PERSONAL HEALTH CARE",
       "INDUSTRIAL CONTROL",
       "PC & PERIPHERALS"
      ],
      "원문: PERSONAL HEALTH CARE — patient monitoring, fitness monitoring."
     ],
     [
      "원문 그림의 ZigBee 표어는?",
      [
       "Wireless Control that Simply Works",
       "Connecting People",
       "Always On"
      ],
      "그림 가운데 문구입니다."
     ]
    ],
    "image": "pages/dc11-19.jpg",
    "text": "ZigBee Applications\nsecurity\nHVAC\nAMR\nlighting control\naccess control\nBUILDING\nAUTOMATION\npatient\nmonitoring\nfitness\nmonitoring\nCONSUMER\nELECTRONICS\nTV\nVCR\nDVD/CD\nremote\nZigBee\nWireless Control that\nSimply Works\nPC &\nPERIPHERALS\nPERSONAL\nHEALTH CARE\nasset mgt\nprocess control\nenvironmental\nenergy mgt\nINDUSTRIAL\nCONTROL\nRESIDENTIAL/\nLIGHT\nCOMMERCIAL\nCONTROL\nmouse\nkeyboard\njoystick\nsecurity\nHVAC\nlighting control\naccess control\nlawn & garden irrigation\n19",
    "quiz": [
     "원문 그림에서 patient monitoring이 속한 분야는?",
     [
      "PERSONAL HEALTH CARE",
      "INDUSTRIAL CONTROL",
      "PC & PERIPHERALS"
     ],
     "원문: PERSONAL HEALTH CARE — patient monitoring, fitness monitoring."
    ]
   },
   {
    "page": 20,
    "title": "Bluetooth와 ZigBee 비교",
    "explanation": "원문 표는 Bluetooth(802.15.1)와 ZigBee(802.15.4)를 비교합니다. 프로토콜 스택 크기: 250 kb vs 28 kb. 배터리: rechargeable vs non-rechargeable. 네트워크당 기기 수: 8 vs 255~65535. 링크 속도: 1→3 Mbps vs 20~250 kbps. 범위: 10 m vs 30→70 m.",
    "kind": "lesson",
    "lesson": {
     "core": [
      "PROTOCOL STACK: Bluetooth 250kb / ZigBee 28kb.",
      "BATTERY: rechargeable / non-rechargeable.",
      "DEVICE/NETWORK: 8 / 255~65535.",
      "LINK RATE: 1->3 Mbps / 20~250 kbps.",
      "RANGE: 10 meters / 30->70 meters."
     ],
     "analogy": "Bluetooth는 자주 충전하는 빠른 기기(이어폰), ZigBee는 건전지 하나로 오래 버티는 느린 센서에 맞습니다.",
     "examples": [
      {
       "title": "표로 답하기",
       "code": "\"스택이 더 작은 쪽?\" → ZigBee(28 kb)\n\"충전식 배터리를 가정하는 쪽?\" → Bluetooth\n\"기기를 수만 대까지?\" → ZigBee(255~65535)\n\"범위가 70 m까지?\" → ZigBee",
       "lang": "",
       "codeLabel": "풀이",
       "out": "",
       "note": "",
       "error": false
      }
     ],
     "steps": [
      "비교 항목(스택·배터리·기기 수·속도·범위)을 행으로 둡니다.",
      "각 행에서 두 값을 비교합니다."
     ],
     "trap": [
      "ZigBee의 기기 수는 18쪽에서 255, 이 표에서는 255~65535로 범위가 넓게 적혀 있습니다.",
      "원문 표 기준으로 범위는 ZigBee가 더 넓고(30→70 m), 속도는 Bluetooth가 더 빠릅니다."
     ],
     "recap": "Bluetooth: 스택 250 kb·충전식·8대·1→3 Mbps·10 m / ZigBee: 28 kb·비충전식·255~65535대·20~250 kbps·30→70 m.",
     "source": "PDF 20쪽"
    },
    "quizzes": [
     [
      "원문 표에서 ZigBee의 프로토콜 스택 크기는?",
      [
       "28 kb",
       "250 kb",
       "1 Mb"
      ],
      "Bluetooth 250kb, ZigBee 28kb."
     ],
     [
      "원문 표에서 non-rechargeable 배터리를 쓰는 쪽은?",
      [
       "ZigBee",
       "Bluetooth",
       "둘 다"
      ],
      "Bluetooth rechargeable, ZigBee non-rechargeable."
     ],
     [
      "원문 표에서 Bluetooth의 링크 속도는?",
      [
       "1->3 Mbps",
       "20~250 kbps",
       ">100 Mbps"
      ],
      "LINK RATE: 1->3 Mbps."
     ]
    ],
    "image": "pages/dc11-20.jpg",
    "text": "Bluetooth and ZigBee\nBluetooth\nZigBee\n250kb\n28kb\n(802.15.1)\nPROTOCOL STACK\n(802.15.4)\nBATTERY\nrechargeable\nDEVICE/NETWORK\n8\nLINK RATE\n1->3 Mbps\n20~250 kbps\nRANGE\n10 meters\n30->70 meters\nnon-rechargeable\n255~65535\n20",
    "quiz": [
     "원문 표에서 ZigBee의 프로토콜 스택 크기는?",
     [
      "28 kb",
      "250 kb",
      "1 Mb"
     ],
     "Bluetooth 250kb, ZigBee 28kb."
    ]
   },
   {
    "page": 21,
    "title": "UWB(IEEE 802.15.3a)",
    "explanation": "UWB(Ultra-Wideband)의 주요 요구사항입니다. 높은 전송률(>100 Mb/s), 짧은 범위(<10 m, WPAN), Bluetooth와 비슷한 저가, 4개 이상 piconet 공존(co-location), 저전력(100 mW), 대역 3.1~10.6 GHz, 802.11a/b/g 및 802.15와의 공존입니다. 표준화는 MBOA와 DS-UWB 진영이 경쟁했습니다.",
    "kind": "lesson",
    "lesson": {
     "core": [
      "High bit rate > 100 Mb/s.",
      "Range < 10 meters (WPAN).",
      "Low cost — comparable to Bluetooth.",
      "Co-location > 4 piconets.",
      "Power: Low consumption (100mW).",
      "Band: 3.1~10.6 GHz.",
      "Coexistence with 802.11a/b/g & 802.15.",
      "Standardization: MBOA, DS-UWB."
     ],
     "analogy": "아주 넓은 주파수 폭(3.1~10.6 GHz)을 얇게 펴 발라 짧은 거리에서 엄청 빠르게 보내는 기술입니다. 거리는 Bluetooth 정도, 속도는 100배 이상입니다.",
     "examples": [
      {
       "title": "Bluetooth와 비교",
       "code": "              Bluetooth        UWB\n범위          ~10 m            <10 m\n속도          1 Mbps           >100 Mb/s\n대역          2.4 GHz          3.1~10.6 GHz\n전력          1 mW(옵션 100)   100 mW",
       "lang": "",
       "codeLabel": "풀이",
       "out": "",
       "note": "",
       "error": false
      }
     ],
     "steps": [
      "범위가 PAN 수준(<10 m)임을 확인합니다.",
      "전송률(>100 Mb/s)과 대역(3.1~10.6 GHz)을 기억합니다.",
      "다른 무선 기술과의 공존 요구를 확인합니다."
     ],
     "trap": [
      "UWB는 PAN이지만 고속입니다(10쪽 그림에서 PAN 오른쪽 끝)."
     ],
     "recap": "UWB(802.15.3a): >100 Mb/s, <10 m, 3.1~10.6 GHz, 100 mW, 4개 이상 piconet 공존.",
     "source": "PDF 21쪽"
    },
    "quizzes": [
     [
      "원문에서 UWB의 주파수 대역은?",
      [
       "3.1~10.6 GHz",
       "2.4~2.4835 GHz",
       "5.15~5.35 GHz"
      ],
      "원문: Band 3.1~10.6 GHz."
     ],
     [
      "원문에서 UWB의 전송률 요구사항은?",
      [
       ">100 Mb/s",
       "20~250 kb/s",
       "1 Mb/s"
      ],
      "원문: High bit rate >100 Mb/s."
     ],
     [
      "UWB의 IEEE 표준 번호는?",
      [
       "802.15.3a",
       "802.15.4",
       "802.16"
      ],
      "원문 제목: UWB (IEEE 802.15.3a)."
     ]
    ],
    "image": "pages/dc11-21.jpg",
    "text": "UWB (IEEE 802.15.3a)\n Majority of Application Requirements\n High bit rate >100 Mb/s\n Range\n< 10 meters (WPAN)\n Low cost\nComparable to Bluetooth\n Co-location > 4 piconets\n Power\nLow consumption (100mW)\n Band\n3.1~10.6 GHz\n Coexistence With 802.11a/b/g & 802.15\n Standardization MBOA, DS-UWB\n21",
    "quiz": [
     "원문에서 UWB의 주파수 대역은?",
     [
      "3.1~10.6 GHz",
      "2.4~2.4835 GHz",
      "5.15~5.35 GHz"
     ],
     "원문: Band 3.1~10.6 GHz."
    ]
   },
   {
    "page": 22,
    "title": "UWB 응용",
    "explanation": "UWB는 원래 레이더·감지(군사)에 쓰였습니다. 응용으로는 케이블 대체(USB, 1394 등), 실시간 무선 비디오 전송(홈시어터), 무선 프로젝터·웨어러블 컴퓨팅, 위치 측정·경보가 있고, 그림은 홈 네트워킹, 무선 데스크톱, 웨어러블 컴퓨팅을 보여 줍니다.",
    "kind": "lesson",
    "lesson": {
     "core": [
      "Originally: Radar, Sensing (military).",
      "Cable replacement (e.g. USB, 1394).",
      "Real-time wireless video transmission (Home theater).",
      "Wireless projector, Wearable computing.",
      "Localization, Alarm.",
      "그림: Home Networking, Wireless Desktop, Wearable Computing."
     ],
     "analogy": "책상 위 선들(USB 케이블)을 모두 없애고, TV에 고화질 영상을 무선으로 쏘는 데 맞는 기술입니다. 빠르지만 가까운 거리용입니다.",
     "examples": [
      {
       "title": "UWB가 맞는 일, 안 맞는 일",
       "code": "맞음: 거실 TV로 고화질 영상 전송(>100 Mb/s, 몇 m)\n맞음: 무선 USB\n안 맞음: 100 m 떨어진 건물 사이 연결(<10 m 범위)",
       "lang": "",
       "codeLabel": "풀이",
       "out": "",
       "note": "",
       "error": false
      }
     ],
     "steps": [
      "필요한 속도가 매우 높은지 봅니다(영상, 케이블 대체).",
      "거리가 10 m 이내인지 봅니다."
     ],
     "trap": [
      "UWB의 원래 용도는 통신이 아니라 레이더·감지(군사)였습니다."
     ],
     "recap": "UWB 응용: 원래 레이더 → 케이블 대체, 무선 영상(홈시어터), 프로젝터, 웨어러블, 위치·경보.",
     "source": "PDF 22쪽"
    },
    "quizzes": [
     [
      "원문에 따르면 UWB의 원래 용도는?",
      [
       "Radar, Sensing (military)",
       "휴대폰 음성 통화",
       "위성 방송"
      ],
      "원문: Originally: Radar, Sensing (military)."
     ],
     [
      "UWB의 케이블 대체 예로 원문이 든 것은?",
      [
       "USB, 1394",
       "Ethernet, 광섬유",
       "전화선"
      ],
      "원문: Cable replacement (e.g. USB, 1394)."
     ]
    ],
    "image": "pages/dc11-22.jpg",
    "text": "UWB Applications\n\n\n\n\n\nOriginally: Radar, Sensing (military)\nCable replacement (e.g. USB, 1394)\nReal-time wireless video transmission (Home theater)\nWireless projector, Wearable computing\nLocalization, Alarm\nHome Networking\nWireless Desktop\nWearable Computing\n22",
    "quiz": [
     "원문에 따르면 UWB의 원래 용도는?",
     [
      "Radar, Sensing (military)",
      "휴대폰 음성 통화",
      "위성 방송"
     ],
     "원문: Originally: Radar, Sensing (military)."
    ]
   },
   {
    "page": 23,
    "title": "무선 홈 네트워크",
    "explanation": "원문 그림(출처: IITA 정보통신산업 동향, 2004)은 가정 안 무선 기술을 전송률·거리로 배치합니다. >110 Mbps의 802.15.3a UWB는 멀티미디어 가전, 1~54 Mbps의 802.11b/a/g Wireless LAN은 데이터 네트워킹, 1 Mbps의 802.15.1 Bluetooth는 휴대폰, 20~250 Kbps의 802.15.4 ZigBee는 홈 오토메이션에 연결됩니다. 거리 축은 10 m와 100 m입니다.",
    "kind": "lesson",
    "lesson": {
     "core": [
      "Multimedia CE ↔ 802.15.3a UWB (>110 Mbps).",
      "Data Networking ↔ 802.11b/a/g Wireless LAN (1~54 Mbps).",
      "Mobile Phone ↔ 802.15.1 Bluetooth (1 Mbps).",
      "Home Automation ↔ 802.15.4 ZigBee (20~250 Kbps).",
      "거리 축: 10 m, 100 m."
     ],
     "analogy": "집 안에서도 일의 종류에 따라 다른 무선을 씁니다. 영상은 빠른 UWB, 인터넷은 WiFi, 전화 이어폰은 Bluetooth, 전등·도어락은 ZigBee.",
     "examples": [
      {
       "title": "용도 → 기술",
       "code": "TV에 영화 전송 → UWB\n노트북 인터넷 → 802.11 WLAN\n휴대폰 헤드셋 → Bluetooth\n스마트 도어락 → ZigBee",
       "lang": "",
       "codeLabel": "풀이",
       "out": "",
       "note": "",
       "error": false
      }
     ],
     "steps": [
      "필요한 속도를 정합니다.",
      "거리를 정합니다.",
      "그림에서 맞는 기술을 고릅니다."
     ],
     "trap": [
      "그림의 UWB 전송률은 \">110Mbps\"로 적혀 있습니다(21쪽의 >100 Mb/s 요구와 같은 수준)."
     ],
     "recap": "홈 네트워크: UWB(멀티미디어) · WLAN(데이터) · Bluetooth(휴대폰) · ZigBee(홈 오토메이션).",
     "source": "PDF 23쪽"
    },
    "quizzes": [
     [
      "원문 그림에서 Home Automation과 연결된 기술은?",
      [
       "802.15.4 ZigBee",
       "802.15.3a UWB",
       "802.11b/a/g"
      ],
      "ZigBee 20~250 Kbps → Home Automation."
     ],
     [
      "원문 그림에서 Multimedia CE와 연결된 기술의 전송률은?",
      [
       ">110 Mbps",
       "1 Mbps",
       "20~250 Kbps"
      ],
      "802.15.3a UWB >110Mbps."
     ]
    ],
    "image": "pages/dc11-23.jpg",
    "text": "Wireless Home Network\n23",
    "quiz": [
     "원문 그림에서 Home Automation과 연결된 기술은?",
     [
      "802.15.4 ZigBee",
      "802.15.3a UWB",
      "802.11b/a/g"
     ],
     "ZigBee 20~250 Kbps → Home Automation."
    ]
   },
   {
    "page": 24,
    "title": "IEEE 802 표준 정리",
    "explanation": "원문 표는 IEEE 802 표준을 정리합니다. 802.1(상위 계층 + 관리), 802.2(LLC) 아래에 802.3(CSMA/CD, 유선 LAN), 802.4(Token Bus), 802.5(Token Ring), 802.11(WLAN, CSMA/CA — 11b, 11a/g, 11n, 11f/r, ITS/MANET 11p/s, Wi-Fi Alliance·EWC), 802.15(WPAN — Bluetooth 15.1, UWB 15.3a, ZigBee 15.4, 15.4a; WiMedia·MBOA·DS-UWB·ZigBee alliance), 802.16(WMAN, Broadband Wireless Access — WiBro 16e, WiMax), 802.20(MBWA: Mobile Broadband Wireless Access), 802.21(MIH: Media Independence Handover), 802.22(WRAN: CR Cognitive Radio)가 있습니다.",
    "kind": "lesson",
    "lesson": {
     "core": [
      "802.1 Higher layer + Management, 802.2 LLC.",
      "802.3 CSMA/CD(Wired LAN), 802.4 Token Bus, 802.5 Token Ring.",
      "802.11 WLAN — CSMA/CA, 11b·11a/g·11n·11f/r·11p/s(ITS/MANET).",
      "802.15 WPAN — Bluetooth(15.1), UWB(15.3a), ZigBee(15.4), 15.4a.",
      "802.16 WMAN(BWA) — WiBro(16e), WiMax.",
      "802.20 MBWA, 802.21 MIH(Media Independence Handover), 802.22 WRAN(Cognitive Radio)."
     ],
     "analogy": "IEEE 802는 LAN/MAN 표준의 큰 아파트이고, 호수(.3, .11, .15, .16)마다 다른 기술이 삽니다.",
     "examples": [
      {
       "title": "번호 ↔ 기술",
       "code": "802.3 → 유선 Ethernet (CSMA/CD)\n802.11 → WiFi (CSMA/CA)\n802.15 → Bluetooth·UWB·ZigBee\n802.16 → WiMax·WiBro",
       "lang": "",
       "codeLabel": "풀이",
       "out": "",
       "note": "",
       "error": false
      }
     ],
     "steps": [
      "표준 번호를 보고 유선/무선을 구분합니다.",
      "MAC 방식(CSMA/CD는 유선 802.3, CSMA/CA는 무선 802.11)을 연결합니다."
     ],
     "trap": [
      "802.11의 MAC은 CSMA/CA, 802.3은 CSMA/CD입니다. CA와 CD를 바꿔 쓰지 마세요(9주차 링크 계층과 연결)."
     ],
     "recap": "IEEE 802: .3 유선(CSMA/CD), .11 WLAN(CSMA/CA), .15 WPAN, .16 WMAN, .20 MBWA, .21 MIH, .22 WRAN.",
     "source": "PDF 24쪽"
    },
    "quizzes": [
     [
      "원문 표에서 802.11 WLAN의 MAC 방식은?",
      [
       "CSMA/CA",
       "CSMA/CD",
       "Token Ring"
      ],
      "원문: 802.11 WLAN CSMA/CA. 802.3은 CSMA/CD."
     ],
     [
      "WiBro(16e)와 WiMax가 속한 IEEE 표준은?",
      [
       "802.16",
       "802.15",
       "802.20"
      ],
      "원문: 802.16 WMAN — WiBro(16e), WiMax."
     ],
     [
      "원문 표에서 802.22의 기술은?",
      [
       "WRAN (Cognitive Radio)",
       "WPAN (Bluetooth)",
       "Token Bus"
      ],
      "원문: 802.22 WRAN, CR: Cognitive Radio."
     ]
    ],
    "image": "pages/dc11-24.jpg",
    "text": "IEEE 802 Summary\n802.1 (Higher layer + Management)\n802.2 (LLC)\n802.3\n802.4\n802.5\n802.11\n802.15\nCSMA/\nCD\nToken\nBus\nToken\nRing\nWLAN\nCSMA/CA\n(11/b),\n(11/a/g),\n(11n),\n(11f/r),\nITS/MANET\n(11p/s)\nWPAN\nBluetooth\n(15.1),\nUWB\n(15.3a),\nZigBee\n(15.4)\n(15.4a)\nWired LAN\nWi-Fi\nAlliance,\nEWC\n802.16\n802.20\n802.21\n802.22\nMBMA:\nWMAN\nMIH:\nWRAN\nMobile\nBMA:\nMedia\nCR:\nBroadband Broadband Indepen- Cognitive\nWireless\ndence\nRadio\nWireless\nAccess\nHandover\nAccess\nWiBro(16e)\nWiMedia,\nWiMax\nMBOA,\nDS-UWB,\nZigBee alliance,\n24",
    "quiz": [
     "원문 표에서 802.11 WLAN의 MAC 방식은?",
     [
      "CSMA/CA",
      "CSMA/CD",
      "Token Ring"
     ],
     "원문: 802.11 WLAN CSMA/CA. 802.3은 CSMA/CD."
    ]
   },
   {
    "page": 25,
    "title": "MANET의 문제와 과제",
    "explanation": "MANET의 과제는 다섯 가지입니다. MAC(제한된 대역폭·무선 범위, 브로드캐스트 특성), 라우팅(노드 이동과 고장으로 인한 잦은 토폴로지 변화나 분할), 저전력(제한된 배터리, 에너지 소비 ∝ 거리^n), 보안, QoS.",
    "kind": "lesson",
    "lesson": {
     "core": [
      "MAC: Limited bandwidth, radio range / Broadcast nature.",
      "Routing: Frequent topology change or partitioning due to node mobility and node failure.",
      "Low power: Limited battery / Energy consumption ∝ distance^n.",
      "Security.",
      "QoS."
     ],
     "analogy": "움직이는 사람들끼리 무전기로 연락망을 만드는 일: 동시에 말하면 섞이고(MAC), 사람이 움직이면 연락 순서가 바뀌고(라우팅), 배터리가 닳고(저전력), 누구나 엿듣고(보안), 중요한 연락이 늦을 수 있습니다(QoS).",
     "examples": [
      {
       "title": "문제 → 영역",
       "code": "두 노드가 동시에 보내 충돌 → MAC\n노드가 이동해 경로 끊김 → Routing\n배터리 방전 → Low power\n도청 → Security\n영상이 끊김 → QoS",
       "lang": "",
       "codeLabel": "풀이",
       "out": "",
       "note": "",
       "error": false
      }
     ],
     "steps": [
      "문제가 채널 접근이면 MAC, 경로면 Routing입니다.",
      "배터리·거리는 Low power, 엿듣기는 Security, 품질 보장은 QoS입니다."
     ],
     "trap": [
      "partitioning은 네트워크가 둘 이상으로 쪼개져 서로 닿지 않는 상태입니다(노드 이동·고장 때문)."
     ],
     "recap": "MANET 과제: MAC, Routing(잦은 토폴로지 변화·분할), Low power, Security, QoS.",
     "source": "PDF 25쪽"
    },
    "quizzes": [
     [
      "원문에서 \"잦은 토폴로지 변화나 분할(partitioning)\"이 문제가 되는 영역은?",
      [
       "Routing",
       "MAC",
       "QoS"
      ],
      "원문: Routing — Frequent topology change or partitioning due to node mobility and node failure."
     ],
     [
      "원문 과제 목록에 없는 것은?",
      [
       "IP 주소 고갈",
       "MAC",
       "Low power",
       "Security"
      ],
      "원문 목록: MAC, Routing, Low power, Security, QoS."
     ]
    ],
    "image": "pages/dc11-25.jpg",
    "text": "Issues and Challenges\n MAC\n Limited bandwidth, radio range\n Broadcast nature\n Routing\n Frequent topology change or partitioning due to node\nmobility and node failure\n Low power\n Limited battery\n Energy consumption ∝ distancen\n Security\n QoS",
    "quiz": [
     "원문에서 \"잦은 토폴로지 변화나 분할(partitioning)\"이 문제가 되는 영역은?",
     [
      "Routing",
      "MAC",
      "QoS"
     ],
     "원문: Routing — Frequent topology change or partitioning due to node mobility and node failure."
    ]
   },
   {
    "page": 26,
    "title": "MANET의 MAC",
    "explanation": "MANET의 MAC은 CSMA/CA를 기반으로 합니다(802.11 DCF, PCF). 주제는 RTS·CTS를 쓰는 MACA 계열 해법, 숨은 단말/노출 단말 문제, 절전 프로토콜(전송 출력 조절, sleep 모드 동작, 제어 메시지 오버헤드 줄이기), 용량 증가(지향성 안테나)입니다.",
    "kind": "lesson",
    "lesson": {
     "core": [
      "Based on CSMA/CA — 802.11 DCF, PCF.",
      "MACA solutions using RTS, CTS.",
      "Hidden terminal / Exposed terminal problem.",
      "Power saving protocol: Transmission Power Adjustments, Sleep mode operation, Reducing control message overhead.",
      "Capacity increase: Directional Antenna."
     ],
     "analogy": "무전기 채널 규칙(MAC)입니다. \"말해도 되나요?(RTS) – 네(CTS)\" 약속을 하고, 쓸데없이 크게 말하지 않고(출력 조절), 할 말 없으면 잠깐 끄고(sleep), 방향을 정해 말하기(지향성 안테나)도 합니다.",
     "examples": [
      {
       "title": "주제 분류",
       "code": "RTS/CTS → 숨은 노드 해결(27~28쪽)\n노출 노드 → 29~30쪽\n지향성 안테나 → 31쪽\n출력 조절·sleep → 절전",
       "lang": "",
       "codeLabel": "풀이",
       "out": "",
       "note": "",
       "error": false
      }
     ],
     "steps": [
      "기본은 CSMA/CA(먼저 듣고, 충돌을 피함)입니다.",
      "숨은 노드는 RTS/CTS로, 노출 노드는 MACA-P 등으로 다룹니다.",
      "절전과 용량 증가 기법을 추가로 씁니다."
     ],
     "trap": [
      "MANET MAC의 기반은 CSMA/CD가 아니라 CSMA/CA입니다(무선은 충돌 감지가 어렵기 때문 — 9주차)."
     ],
     "recap": "MANET MAC: CSMA/CA(802.11 DCF/PCF) + RTS/CTS(MACA) + 숨은/노출 단말 + 절전 + 지향성 안테나.",
     "source": "PDF 26쪽"
    },
    "quizzes": [
     [
      "원문에서 MANET MAC의 기반이 되는 방식은?",
      [
       "CSMA/CA",
       "CSMA/CD",
       "TDMA"
      ],
      "원문: Based on CSMA/CA."
     ],
     [
      "원문에서 용량 증가(Capacity increase) 방법으로 든 것은?",
      [
       "Directional Antenna",
       "Sleep mode operation",
       "Token passing"
      ],
      "원문: Capacity increase — Directional Antenna."
     ],
     [
      "원문의 절전 프로토콜 항목이 아닌 것은?",
      [
       "전송 속도를 최대로 고정",
       "Transmission Power Adjustments",
       "Sleep mode operation",
       "Reducing control message overhead"
      ],
      "원문 Power saving protocol의 세 항목입니다."
     ]
    ],
    "image": "pages/dc11-26.jpg",
    "text": "MAC\n Based on CSMA/CA\n 802.11 DCF, PCF\n MACA solutions using RTS, CTS\n Hidden terminal/Exposed terminal problem\n Power saving protocol\n Transmission Power Adjustments\n Sleep mode operation\n Reducing control message overhead\n Capacity increase\n Directional Antenna",
    "quiz": [
     "원문에서 MANET MAC의 기반이 되는 방식은?",
     [
      "CSMA/CA",
      "CSMA/CD",
      "TDMA"
     ],
     "원문: Based on CSMA/CA."
    ]
   },
   {
    "page": 27,
    "title": "숨은 노드 문제",
    "explanation": "A가 B에게 전송하는데, C는 A의 신호를 듣지 못합니다(A와 C는 서로 범위 밖). 그래서 C는 채널이 비었다고 판단해 B에게 전송하고, B에서 두 신호가 충돌합니다. A 입장에서 C가 \"숨어\" 있는 것입니다.",
    "kind": "lesson",
    "lesson": {
     "core": [
      "A transmits to B (C does not hear this).",
      "C transmits to B.",
      "B에서 Collision 발생.",
      "원인: A와 C는 서로의 범위 밖이지만 둘 다 B의 범위 안."
     ],
     "analogy": "가운데 사람(B)에게 양쪽 끝 두 사람(A, C)이 동시에 말하는데, 두 사람은 서로 너무 멀어 상대가 말하는 걸 못 듣는 상황입니다.",
     "examples": [
      {
       "title": "왜 CSMA로 못 막나?",
       "code": "C가 보내기 전에 채널을 감지(carrier sense)\n→ A의 신호가 C까지 닿지 않음 → \"비어 있음\"으로 판단\n→ C 전송 → B에서 A·C 신호 충돌",
       "lang": "",
       "codeLabel": "풀이",
       "out": "감지는 송신자 위치에서, 충돌은 수신자 위치에서",
       "note": "",
       "error": false,
       "outLabel": "답"
      }
     ],
     "steps": [
      "A와 C가 서로 들을 수 있는지 확인합니다(못 들음).",
      "둘 다 B에게 들리는지 확인합니다(들림).",
      "둘이 동시에 보내면 B에서 충돌 → 숨은 노드 문제."
     ],
     "trap": [
      "충돌은 송신자 A, C가 아니라 수신자 B에서 일어납니다."
     ],
     "recap": "숨은 노드: 서로 못 듣는 두 송신자가 같은 수신자에게 보내 수신자에서 충돌.",
     "source": "PDF 27쪽"
    },
    "quizzes": [
     [
      "숨은 노드 문제에서 충돌이 일어나는 곳은?",
      [
       "수신자 B",
       "송신자 A",
       "송신자 C"
      ],
      "원문 그림: B에서 Collision."
     ],
     [
      "숨은 노드 문제가 생기는 이유는?",
      [
       "A와 C가 서로의 신호를 듣지 못해서",
       "B의 범위가 너무 좁아서",
       "A와 C가 같은 주파수를 쓰지 않아서"
      ],
      "원문: C does not hear this."
     ]
    ],
    "image": "pages/dc11-27.jpg",
    "text": "Hidden Node Problems\nCollision\nA\nA transmits to B\n(C does not hear\nthis)\nB\nC\nC transmits to B",
    "quiz": [
     "숨은 노드 문제에서 충돌이 일어나는 곳은?",
     [
      "수신자 B",
      "송신자 A",
      "송신자 C"
     ],
     "원문 그림: B에서 Collision."
    ]
   },
   {
    "page": 28,
    "title": "RTS–CTS로 숨은 노드 해결 (MACA)",
    "explanation": "MACA(Medium Access Collision Avoidance)는 RTS–CTS 핸드셰이크로 숨은 노드 문제를 해결합니다. 1) A가 B에게 RTS(Request To Send)를 보냅니다. 2) B가 채널이 비었다는 CTS(Clear To Send)로 응답하고, A와 C 모두 이 브로드캐스트를 엿듣습니다. 3) A가 B에게 데이터를 보내고 C는 전송이 막힙니다. 4) B가 데이터 수신을 ACK로 확인합니다.",
    "kind": "lesson",
    "lesson": {
     "core": [
      "MACA: Medium Access Collision Avoidance.",
      "(1) RTS: A → B (전송 요청).",
      "(2) CTS: B → (A와 C 모두 엿들음) — \"채널이 비었음\".",
      "(3) DATA: A → B. C는 CTS를 들었으므로 전송 보류(blocked).",
      "(4) ACK: B → A."
     ],
     "analogy": "가운데 사람(B)이 \"지금부터 A 말 들을게요!\"(CTS)라고 크게 외치면, A의 말을 못 듣던 C도 B의 외침은 들으니 잠자코 기다립니다.",
     "examples": [
      {
       "title": "누가 무엇을 듣나",
       "code": "        A        B        C\nRTS     보냄     받음     (못 들음)\nCTS     받음     보냄     엿들음 → 대기\nDATA    보냄     받음     (조용)\nACK     받음     보냄",
       "lang": "",
       "codeLabel": "풀이",
       "out": "C는 CTS 덕분에 조용히 함",
       "note": "",
       "error": false,
       "outLabel": "답"
      }
     ],
     "steps": [
      "송신자가 RTS를 보냅니다.",
      "수신자가 CTS를 브로드캐스트합니다.",
      "CTS를 들은 다른 노드는 정해진 시간 동안 보내지 않습니다.",
      "데이터 전송 후 ACK로 확인합니다."
     ],
     "trap": [
      "C를 막는 것은 A의 RTS가 아니라 B의 CTS입니다. C는 A를 못 듣지만 B는 들을 수 있기 때문입니다."
     ],
     "recap": "MACA: RTS → CTS(주변 모두 엿들음) → DATA → ACK. 숨은 노드 C는 CTS를 듣고 대기.",
     "source": "PDF 28쪽"
    },
    "quizzes": [
     [
      "RTS-CTS 핸드셰이크의 올바른 순서는?",
      [
       "RTS → CTS → DATA → ACK",
       "CTS → RTS → ACK → DATA",
       "DATA → RTS → CTS → ACK"
      ],
      "원문: (1) RTS (2) CTS (3) DATA (4) ACK."
     ],
     [
      "숨은 노드 C가 전송을 멈추는 계기가 되는 메시지는?",
      [
       "B의 CTS",
       "A의 RTS",
       "B의 ACK"
      ],
      "원문: B replies CTS — Both A & C overhear the broadcast."
     ],
     [
      "MACA의 풀이는?",
      [
       "Medium Access Collision Avoidance",
       "Multiple Access Carrier Alert",
       "Mobile Ad-hoc Channel Access"
      ],
      "원문 표기입니다."
     ]
    ],
    "image": "pages/dc11-28.jpg",
    "text": "Hidden Node Problems\nUsing an RTS-CTS handshake\nto resolve hidden node problems\nMACA (Medium Access\nCollision Avoidance)\nA\nB\nC\n1.\nA transmits request (RTS) to B\n2.\nB replies that the channel is Clear (CTS). Both A &\nC overhear the broadcast\n3.\nA sends its data to B. C is blocked from\ntransmitting.\n4.\nB acknowledges the data transfer\n(1) RTS\n(2) CTS\n(3) DATA\n(4) ACK",
    "quiz": [
     "RTS-CTS 핸드셰이크의 올바른 순서는?",
     [
      "RTS → CTS → DATA → ACK",
      "CTS → RTS → ACK → DATA",
      "DATA → RTS → CTS → ACK"
     ],
     "원문: (1) RTS (2) CTS (3) DATA (4) ACK."
    ]
   },
   {
    "page": 29,
    "title": "노출 노드 문제",
    "explanation": "노출 노드 문제는 숨은 노드의 반대입니다. 1) B가 A에게 전송 중입니다. 2) C가 이를 엿듣고 막힙니다. 3) C는 D에게 보내고 싶지만(D는 B의 범위 밖이라 실제로는 간섭이 없는데도) B 때문에 막힙니다. 원문 타이밍 그림에서 C는 B의 RTS를 엿들어 NAV(RTS overhearing)만큼, 다른 노드들은 CTS를 엿들어 NAV(CTS overhearing)만큼 전송을 미룹니다.",
    "kind": "lesson",
    "lesson": {
     "core": [
      "1. B is transmitting to A.",
      "2. C overhears this, and is blocked.",
      "3. C wants to transmit to D, but is being blocked by B.",
      "타이밍: B의 RTS → A의 CTS → B의 DATA → A의 ACK.",
      "C: NAV (RTS overhearing) — RTS를 엿듣고 대기. others: NAV (CTS overhearing).",
      "결과: 동시에 가능했던 C→D 전송이 불필요하게 막혀 채널 활용이 떨어짐."
     ],
     "analogy": "옆 테이블(B→A) 대화를 엿들은 C가 \"지금 말하면 방해되겠지\" 하고 자기 테이블 상대(D)에게도 말을 못 하는 상황입니다. 실제로 D 쪽은 시끄럽지 않은데도요.",
     "examples": [
      {
       "title": "왜 불필요한 대기인가?",
       "code": "C → D 전송이 영향을 주는 곳: D 주변\nB → A 전송을 받는 곳: A 주변\nA는 C의 범위 밖, D는 B의 범위 밖\n→ 둘이 동시에 보내도 A, D 어디서도 충돌 없음\n그런데 C는 B의 RTS를 들어서 NAV 동안 대기",
       "lang": "",
       "codeLabel": "풀이",
       "out": "공간 재사용 기회 손실",
       "note": "",
       "error": false,
       "outLabel": "답"
      }
     ],
     "steps": [
      "C가 누구의 전송을 엿듣는지 봅니다(B).",
      "C의 수신자 D가 B의 간섭 범위 안인지 봅니다(아님).",
      "그런데도 C가 막혔다면 노출 노드 문제입니다."
     ],
     "trap": [
      "숨은 노드는 \"충돌이 생기는\" 문제, 노출 노드는 \"보내도 되는데 못 보내는\" 문제입니다.",
      "NAV(Network Allocation Vector)는 엿들은 RTS/CTS가 알려 준 시간만큼 전송을 미루는 타이머입니다(교재 보충)."
     ],
     "recap": "노출 노드: 남의 전송(B→A)을 엿들은 C가 간섭 없는 자기 전송(C→D)까지 미루는 문제 → 효율 저하.",
     "source": "PDF 29쪽"
    },
    "quizzes": [
     [
      "원문에서 노출 노드 문제의 상황은?",
      [
       "C가 D에게 보내고 싶지만 B의 전송 때문에 막힌다",
       "A와 C의 신호가 B에서 충돌한다",
       "D가 B의 CTS를 못 듣는다"
      ],
      "원문: C wants to transmit to D, but is being blocked by B."
     ],
     [
      "원문 타이밍 그림에서 C가 대기하는 이유는?",
      [
       "B의 RTS를 엿들어서(NAV: RTS overhearing)",
       "A의 ACK가 없어서",
       "D가 RTS를 보내서"
      ],
      "그림: C — NAV (RTS overhearing)."
     ],
     [
      "숨은 노드와 노출 노드의 차이로 알맞은 것은?",
      [
       "숨은 노드는 충돌을, 노출 노드는 불필요한 전송 보류를 일으킨다",
       "둘 다 충돌을 일으킨다",
       "둘 다 RTS/CTS로 완전히 해결된다"
      ],
      "노출 노드는 효율 문제입니다."
     ]
    ],
    "image": "pages/dc11-29.jpg",
    "text": "Exposed Node Problems\n1. B is transmitting to A\nA\nB\nC\nD2. C overhears this, and is blocked\n3. C wants to transmit to D,\nbut is being blocked by B\n(1) RTS\nB\n(2) CTS\nA\n(3) DATA\nC\n(4) ACK\nCTS_overhear\nothers\nRTS_overhear\nDATA\nRTS\nCTS\nACK\nNAV (RTS overhearing)\nNAV (CTS overhearing)",
    "quiz": [
     "원문에서 노출 노드 문제의 상황은?",
     [
      "C가 D에게 보내고 싶지만 B의 전송 때문에 막힌다",
      "A와 C의 신호가 B에서 충돌한다",
      "D가 B의 CTS를 못 듣는다"
     ],
     "원문: C wants to transmit to D, but is being blocked by B."
    ]
   },
   {
    "page": 30,
    "title": "노출 노드 해법: MACA-P",
    "explanation": "MACA-P는 노출 노드 문제의 해법입니다. 원문 그림에서 B→A와 C→D가 동시에 진행됩니다. B가 RTS, A가 CTS를 보낸 뒤 C도 RTS, D도 CTS를 보내고, 두 쌍의 DATA 구간(T_data)과 ACK 구간(T_ack)을 시간에 맞춰 정렬해 같은 시각에 DATA를 보내고 같은 시각에 ACK를 받습니다. 그래서 서로의 ACK 수신을 방해하지 않으면서 두 전송이 병렬로 일어납니다.",
    "kind": "lesson",
    "lesson": {
     "core": [
      "MACA-P: 노출 노드를 위한 MACA 변형.",
      "타이밍: B RTS → A CTS → C RTS → D CTS → (같은 시각) B DATA, C DATA → (같은 시각) A ACK, D ACK.",
      "T_data, T_ack 구간을 맞춰 두 쌍이 동시에 데이터를 보내고 동시에 ACK를 받음.",
      "결과: 노출 노드였던 C도 D에게 전송 가능 → 동시 전송으로 용량 증가."
     ],
     "analogy": "두 테이블이 \"우리 말할 시간 맞추고, 대답 들을 시간도 맞추자\"라고 약속하면, 서로 방해하지 않고 동시에 대화할 수 있습니다.",
     "examples": [
      {
       "title": "왜 정렬이 필요한가?",
       "code": "C의 DATA가 A의 ACK 시간과 겹치면? → A 근처에서 ACK가 방해받을 수 있음\nMACA-P: DATA는 T_data 구간에 함께, ACK는 T_ack 구간에 함께\n→ 데이터끼리, ACK끼리 시간이 겹쳐 서로의 수신을 방해하지 않음",
       "lang": "",
       "codeLabel": "풀이",
       "out": "",
       "note": "정렬 이유는 그림을 해석한 보충 설명",
       "error": false
      }
     ],
     "steps": [
      "첫 쌍(B→A)이 RTS/CTS를 교환합니다.",
      "노출 노드 C도 D와 RTS/CTS를 교환합니다.",
      "두 쌍이 T_data에 동시에 DATA, T_ack에 동시에 ACK."
     ],
     "trap": [
      "MACA-P에서도 RTS/CTS 교환은 그대로 합니다. 달라지는 점은 두 쌍의 DATA와 ACK 시점을 맞춘다는 것입니다(그림의 시간축 기준)."
     ],
     "recap": "MACA-P: 두 쌍의 DATA·ACK 구간을 맞춰 노출 노드도 동시에 전송 → 채널 재사용.",
     "source": "PDF 30쪽"
    },
    "quizzes": [
     [
      "MACA-P가 해결하려는 문제는?",
      [
       "노출 노드 문제",
       "숨은 노드 문제",
       "IP 주소 부족"
      ],
      "원문 제목: Exposed Node Problems — MACA-P."
     ],
     [
      "MACA-P 그림에서 두 쌍의 ACK는 언제 오는가?",
      [
       "T_ack 구간에 같은 시각",
       "서로 다른 시각에 번갈아",
       "DATA보다 먼저"
      ],
      "그림: 두 쌍의 ACK가 같은 T_ack 구간에 정렬됩니다."
     ]
    ],
    "image": "pages/dc11-30.jpg",
    "text": "Exposed Node Problems\nMACA-P\nA\nB\nC\nD\nTack\nTdata\nB\nA\nC\nD\nDATA\nRTS\nCTS\nACK\nDATA\nRTS\nCTS\nACK",
    "quiz": [
     "MACA-P가 해결하려는 문제는?",
     [
      "노출 노드 문제",
      "숨은 노드 문제",
      "IP 주소 부족"
     ],
     "원문 제목: Exposed Node Problems — MACA-P."
    ]
   },
   {
    "page": 31,
    "title": "지향성 안테나",
    "explanation": "지향성 안테나(Directional Antenna)는 전파를 특정 방향으로만 보냅니다. 원문 그림 왼쪽은 A→B와 C→D가 서로 다른 방향 빔으로 동시에 전송해 채널 용량을 늘리고 숨은 노드 문제를 막는 모습(Expand channel capacity and Prevent hidden node problem)이고, 오른쪽은 노출 노드 문제를 피하는 모습(원문 표기 \"A void exposed node problem\" → Avoid)입니다.",
    "kind": "lesson",
    "lesson": {
     "core": [
      "전파를 특정 방향(빔)으로만 보냄.",
      "왼쪽 그림: 채널 용량 확대 + 숨은 노드 문제 예방.",
      "오른쪽 그림: 노출 노드 문제 회피.",
      "26쪽의 \"Capacity increase: Directional Antenna\"와 연결."
     ],
     "analogy": "확성기를 사방에 틀지 않고 듣는 사람 쪽으로만 향하게 하면, 다른 방향의 대화를 방해하지 않습니다.",
     "examples": [
      {
       "title": "전방향 vs 지향성",
       "code": "전방향(omni): A의 신호가 원 전체에 퍼짐 → 주변 모든 노드가 영향(대기 또는 충돌)\n지향성: A의 빔이 B 쪽으로만 → 다른 방향의 C, D는 동시에 전송 가능",
       "lang": "",
       "codeLabel": "풀이",
       "out": "",
       "note": "",
       "error": false
      }
     ],
     "steps": [
      "전방향 안테나에서 생기는 간섭 범위를 떠올립니다.",
      "빔을 수신자 방향으로 좁히면 간섭 범위가 줄어듭니다.",
      "그만큼 동시 전송이 늘어 용량이 커집니다."
     ],
     "trap": [
      "원문 \"A void exposed node problem\"은 \"Avoid exposed node problem\"의 띄어쓰기 오류로 보입니다."
     ],
     "recap": "지향성 안테나: 빔을 좁혀 용량 확대, 숨은 노드 예방, 노출 노드 회피.",
     "source": "PDF 31쪽"
    },
    "quizzes": [
     [
      "원문에서 지향성 안테나의 효과로 든 것이 아닌 것은?",
      [
       "배터리 소모를 0으로 만든다",
       "채널 용량 확대",
       "숨은 노드 문제 예방",
       "노출 노드 문제 회피"
      ],
      "원문: Expand channel capacity, Prevent hidden node problem, Avoid exposed node problem."
     ],
     [
      "지향성 안테나가 동시 전송을 늘릴 수 있는 이유는?",
      [
       "전파를 특정 방향으로만 보내 간섭 범위가 줄어서",
       "주파수를 더 많이 써서",
       "전송 출력을 키워서"
      ],
      "빔을 좁혀 다른 방향 노드에 영향을 덜 줍니다."
     ]
    ],
    "review": {
     "original": "A void exposed node problem",
     "checked": "\"Avoid exposed node problem\"(노출 노드 문제 회피)의 띄어쓰기 오류로 보입니다.",
     "label": "원문 표기 확인",
     "ask": "필요하면 강의에서 확인하세요."
    },
    "image": "pages/dc11-31.jpg",
    "text": "Directional Antenna\nD\nE\nA\nB\nC\nExpand channel capacity and\nPrevent hidden node problem\nD\nA\nB\nC\nA void exposed node problem",
    "quiz": [
     "원문에서 지향성 안테나의 효과로 든 것이 아닌 것은?",
     [
      "배터리 소모를 0으로 만든다",
      "채널 용량 확대",
      "숨은 노드 문제 예방",
      "노출 노드 문제 회피"
     ],
     "원문: Expand channel capacity, Prevent hidden node problem, Avoid exposed node problem."
    ]
   },
   {
    "page": 32,
    "title": "MANET 라우팅: Proactive vs Reactive",
    "explanation": "Proactive(table-driven) 프로토콜은 지연이 낮지만 오버헤드가 큽니다. distance vector·link state 프로토콜이 주기적·빈번한 라우팅 광고를 보냅니다. 예: OLSR(Optimized Link State Protocol, RFC 3626), TBRPF(Topology Broadcast Based on Reverse-Path Forwarding, RFC 3684). Reactive(on-demand) 프로토콜은 지연이 크지만 오버헤드가 작습니다. 주기적 갱신을 없애 전력과 대역폭을 아낍니다. 예: AODV(Ad-hoc On Demand Distance Vector, RFC 3561), DSR(Dynamic Source Routing).",
    "kind": "lesson",
    "lesson": {
     "core": [
      "Proactive(Table-driven): Lower latency, higher overhead — 주기적 routing advertisement.",
      "Proactive 예: OLSR [RFC 3626], TBRPF [RFC 3684].",
      "Reactive(On-demand): Higher latency, lower overhead — 주기적 갱신 제거로 전력·대역폭 절약.",
      "Reactive 예: AODV [RFC 3561], DSR."
     ],
     "analogy": "Proactive는 늘 최신 지도를 들고 다니는 택시(바로 출발, 지도 갱신 비용 큼), Reactive는 손님이 오면 그때 길을 묻는 택시(출발이 늦지만 평소 비용 적음)입니다.",
     "examples": [
      {
       "title": "상황별 선택",
       "code": "노드가 자주 통신하고 지연이 중요 → Proactive (OLSR)\n통신이 가끔이고 배터리가 중요 → Reactive (AODV, DSR)",
       "lang": "",
       "codeLabel": "풀이",
       "out": "",
       "note": "선택 예는 원문의 장단점을 적용한 보충",
       "error": false
      }
     ],
     "steps": [
      "미리 경로표를 유지하는지(Proactive), 필요할 때 찾는지(Reactive) 구분합니다.",
      "지연(latency)과 오버헤드의 교환 관계를 비교합니다.",
      "프로토콜 이름을 분류에 맞춥니다."
     ],
     "trap": [
      "Reactive가 \"지연은 높고 오버헤드는 낮다\"입니다. 둘의 장단점을 반대로 외우지 마세요."
     ],
     "recap": "Proactive(OLSR, TBRPF): 지연↓ 오버헤드↑ / Reactive(AODV, DSR): 지연↑ 오버헤드↓, 전력·대역폭 절약.",
     "source": "PDF 32쪽"
    },
    "quizzes": [
     [
      "Reactive(on-demand) 라우팅의 특징은?",
      [
       "지연은 높고 오버헤드는 낮다",
       "지연은 낮고 오버헤드는 높다",
       "지연과 오버헤드 모두 낮다"
      ],
      "원문: Reactive protocols — Higher latency and lower overhead."
     ],
     [
      "Proactive 프로토콜의 예는?",
      [
       "OLSR",
       "AODV",
       "DSR"
      ],
      "원문: OLSR [RFC 3626], TBRPF [RFC 3684]."
     ],
     [
      "AODV의 풀이는?",
      [
       "Ad-hoc On Demand Distance Vector",
       "Adaptive Optimized Data Vector",
       "Ad-hoc Optimized Direct Vector"
      ],
      "원문: Ad-hoc On Demand Distance Vector (AODV) [RFC 3561]."
     ]
    ],
    "image": "pages/dc11-32.jpg",
    "text": "Routing Protocol\n Proactive Protocols (Table-driven)\n Lower latency and higher overhead\n Distance vector/link state protocols send periodic or\nfrequent routing advertisement\n Optimized Link State Protocol (OLSR) [RFC 3626]\n Topology Broadcast Based on Reverse-Path Forwarding\n(TBRPF) [RFC 3684]\n Reactive protocols (On-demand)\n Higher latency and lower overhead\n Eliminate periodic updates – saves power and bandwidth\n Ad-hoc On Demand Distance Vector (AODV)[RFC 3561]\n Dynamic Source Routing (DSR)",
    "quiz": [
     "Reactive(on-demand) 라우팅의 특징은?",
     [
      "지연은 높고 오버헤드는 낮다",
      "지연은 낮고 오버헤드는 높다",
      "지연과 오버헤드 모두 낮다"
     ],
     "원문: Reactive protocols — Higher latency and lower overhead."
    ]
   },
   {
    "page": 33,
    "title": "하이브리드 라우팅: ZRP",
    "explanation": "하이브리드 프로토콜은 두 방식을 섞습니다. 응용 지향 라우팅(Application oriented routing)과 ZRP(Zone Routing Protocol)가 예이며, ZRP는 영역 안(Intra Zone)에서는 Proactive, 영역 사이(Inter Zone)에서는 Reactive로 동작합니다.",
    "kind": "lesson",
    "lesson": {
     "core": [
      "Hybrid protocols: Application oriented routing, Zone Routing Protocols (ZRP).",
      "ZRP — Intra Zone: Proactive.",
      "ZRP — Inter Zone: Reactive.",
      "그림: 한 노드 S 주변의 zone(원) 안 노드들과, 여러 zone이 겹친 구조."
     ],
     "analogy": "우리 동네 길은 미리 다 외워 두고(Proactive), 다른 동네로 갈 때만 그때그때 물어보는(Reactive) 방식입니다.",
     "examples": [
      {
       "title": "ZRP 동작",
       "code": "목적지가 내 zone 안 → 미리 가진 표로 바로 전송 (Proactive)\n목적지가 zone 밖 → 경계 노드들에게 질의해 경로 탐색 (Reactive)",
       "lang": "",
       "codeLabel": "풀이",
       "out": "",
       "note": "",
       "error": false
      }
     ],
     "steps": [
      "목적지가 zone 안인지 확인합니다.",
      "안이면 proactive 표를 씁니다.",
      "밖이면 reactive로 경로를 찾습니다."
     ],
     "trap": [
      "ZRP에서 Intra는 안쪽(Proactive), Inter는 사이(Reactive)입니다. 반대로 외우지 마세요."
     ],
     "recap": "Hybrid(ZRP): Intra Zone = Proactive, Inter Zone = Reactive.",
     "source": "PDF 33쪽"
    },
    "quizzes": [
     [
      "ZRP에서 Intra Zone 라우팅 방식은?",
      [
       "Proactive",
       "Reactive",
       "Flooding only"
      ],
      "원문: Intra Zone : Proactive."
     ],
     [
      "ZRP에서 Inter Zone 라우팅 방식은?",
      [
       "Reactive",
       "Proactive",
       "Static"
      ],
      "원문: Inter Zone : Reactive."
     ]
    ],
    "image": "pages/dc11-33.jpg",
    "text": "Routing\n Hybrid protocols\n Application oriented routing\n Zone Routing Protocols (ZRP)\n Intra Zone : Proactive\n Inter Zone : Reactive\nL\nK\nC\nG\nB\ns\ns\nD\nE\nH\ns\nM\ns\nA\nF\nIntra Zone\ns\ns\ns\ns\ns\nI\nInter Zone\ns",
    "quiz": [
     "ZRP에서 Intra Zone 라우팅 방식은?",
     [
      "Proactive",
      "Reactive",
      "Flooding only"
     ],
     "원문: Intra Zone : Proactive."
    ]
   },
   {
    "page": 34,
    "title": "그 밖의 MANET 라우팅",
    "explanation": "위치 기반 라우팅(Location based routing)은 GPS 위치 정보와 타이머 동기화를 씁니다(예: LAR, DREAM, Geocast). 에너지 인지 라우팅(Energy-aware routing)은 최단 경로만이 아니라 MANET의 트래픽 균형을 고려합니다. 계층 라우팅(Hierarchical routing)은 클러스터 기반 라우팅으로 cluster head, VBS를 씁니다.",
    "kind": "lesson",
    "lesson": {
     "core": [
      "Location based routing: GPS location info. and timer sync. — LAR, DREAM, Geocast.",
      "Energy-aware routing: Not just shortest path — Traffic balancing in MANET.",
      "Hierarchical routing: Cluster-based routing — Cluster head, VBS."
     ],
     "analogy": "위치 기반은 내비게이션 좌표로 방향을 정하는 것, 에너지 인지는 지친 사람에게 짐을 덜 맡기는 것, 계층 라우팅은 반장(cluster head)을 통해 반 단위로 연락하는 것입니다.",
     "examples": [
      {
       "title": "같은 목적지, 다른 기준",
       "code": "최단 경로: 항상 노드 X를 거침 → X의 배터리가 먼저 바닥\n에너지 인지: X 대신 다른 노드로 분산 → 네트워크 수명 연장",
       "lang": "",
       "codeLabel": "풀이",
       "out": "",
       "note": "에너지 인지 라우팅의 의미를 풀어 쓴 예",
       "error": false
      }
     ],
     "steps": [
      "위치 정보를 쓰면 위치 기반입니다.",
      "배터리·트래픽 균형을 고려하면 에너지 인지입니다.",
      "노드를 무리로 묶어 대표가 중계하면 계층 라우팅입니다."
     ],
     "trap": [
      "에너지 인지 라우팅은 최단 경로를 버리는 것이 아니라 \"최단 경로만\" 보지 않는다는 뜻입니다."
     ],
     "recap": "기타 라우팅: 위치 기반(GPS; LAR, DREAM, Geocast), 에너지 인지(트래픽 균형), 계층(클러스터, cluster head).",
     "source": "PDF 34쪽"
    },
    "quizzes": [
     [
      "GPS 위치 정보를 쓰는 라우팅의 예로 원문이 든 것은?",
      [
       "LAR, DREAM, Geocast",
       "OLSR, TBRPF",
       "AODV, DSR"
      ],
      "원문: Location based routing — LAR, DREAM, Geocast."
     ],
     [
      "클러스터 기반 라우팅에서 무리를 대표하는 노드는?",
      [
       "Cluster head",
       "Root DNS",
       "Gateway router"
      ],
      "원문: Cluster-based routing — Cluster head, VBS."
     ]
    ],
    "image": "pages/dc11-34.jpg",
    "text": "Routing\n Location based routing\n Using GPS location info. and timer sync.\n LAR, DREAM, Geocast\n Energy-aware routing\n Not just shortest path\n Traffic balancing in MANET\n Hierarchical routing\n Cluster-based routing\n Cluster head, VBS",
    "quiz": [
     "GPS 위치 정보를 쓰는 라우팅의 예로 원문이 든 것은?",
     [
      "LAR, DREAM, Geocast",
      "OLSR, TBRPF",
      "AODV, DSR"
     ],
     "원문: Location based routing — LAR, DREAM, Geocast."
    ]
   },
   {
    "page": 35,
    "title": "MANET에서의 재경로 설정(Rerouting)",
    "explanation": "MANET에서 경로를 다시 잡는 일은 어렵습니다. 고정 인프라가 없고, 여유 대역폭과 자원이 제한되며, 환경이 이질적이고(heterogeneous), 토폴로지가 자주 바뀌며, 기존 연구와 통계 데이터가 부족하기 때문입니다.",
    "kind": "lesson",
    "lesson": {
     "core": [
      "No fixed infrastructure.",
      "Limited spare bandwidth and resources.",
      "Heterogeneous environments.",
      "Frequent topology changes.",
      "Lack of existing works and statistic data."
     ],
     "analogy": "도로 공사 중 우회로를 찾아야 하는데, 지도도 없고(인프라 없음), 우회 도로는 좁고(자원 제한), 차종도 제각각이고(이질적), 길이 계속 바뀌는(토폴로지 변화) 상황입니다.",
     "examples": [
      {
       "title": "어려움 분류",
       "code": "구조적: 인프라 없음, 토폴로지 변화\n자원: 대역폭·자원 부족\n환경: 이질적 기기·망\n연구: 기존 연구·통계 데이터 부족",
       "lang": "",
       "codeLabel": "풀이",
       "out": "",
       "note": "",
       "error": false
      }
     ],
     "steps": [
      "경로가 끊기는 원인(이동·고장)을 확인합니다.",
      "새 경로를 찾을 자원과 정보가 충분한지 봅니다.",
      "원문 다섯 가지 어려움에 대응시킵니다."
     ],
     "trap": [
      "\"Lack of existing works\"는 이 분야의 기존 연구(works)가 부족하다는 뜻입니다."
     ],
     "recap": "MANET rerouting 어려움: 인프라 없음, 여유 자원 부족, 이질적 환경, 잦은 토폴로지 변화, 연구·통계 부족.",
     "source": "PDF 35쪽"
    },
    "quizzes": [
     [
      "원문에서 MANET rerouting의 어려움으로 든 것이 아닌 것은?",
      [
       "고정 인프라가 너무 많음",
       "Limited spare bandwidth and resources",
       "Heterogeneous environments",
       "Frequent topology changes"
      ],
      "원문: No fixed infrastructure(인프라가 없음)."
     ],
     [
      "\"Heterogeneous environments\"의 뜻은?",
      [
       "서로 다른 종류의 기기·망이 섞인 환경",
       "모든 노드가 같은 환경",
       "유선만 있는 환경"
      ],
      "heterogeneous = 이질적인."
     ]
    ],
    "image": "pages/dc11-35.jpg",
    "text": "Routing\n Rerouting in MANET\n No fixed infrastructure\n Limited spare bandwidth and resources\n Heterogeneous environments\n Frequent topology changes\n Lack of existing works and statistic data",
    "quiz": [
     "원문에서 MANET rerouting의 어려움으로 든 것이 아닌 것은?",
     [
      "고정 인프라가 너무 많음",
      "Limited spare bandwidth and resources",
      "Heterogeneous environments",
      "Frequent topology changes"
     ],
     "원문: No fixed infrastructure(인프라가 없음)."
    ]
   },
   {
    "page": 36,
    "title": "그 밖의 과제",
    "explanation": "원문은 MANET의 남은 과제로 저전력(Low power), 보안(Security), QoS, 응용(Application)을 들고 \"다음 10년의 킬러 애플리케이션은 무엇인가?\"라고 묻습니다.",
    "kind": "lesson",
    "lesson": {
     "core": [
      "Low power.",
      "Security.",
      "QoS.",
      "Application — What is the killer application in the next decade?"
     ],
     "analogy": "기술이 준비돼도 사람들이 꼭 쓰고 싶어 하는 \"결정적 앱\"이 있어야 널리 퍼집니다.",
     "examples": [
      {
       "title": "질문 정리",
       "code": "기술 과제: 전력, 보안, QoS\n시장 과제: 킬러 애플리케이션",
       "lang": "",
       "codeLabel": "풀이",
       "out": "",
       "note": "분류는 정리용 보충",
       "error": false
      }
     ],
     "steps": [
      "기술적 과제 세 가지를 기억합니다.",
      "응용(킬러 앱) 질문을 기억합니다."
     ],
     "trap": [
      "원문은 질문만 던지고 답을 정하지 않습니다."
     ],
     "recap": "남은 과제: 저전력, 보안, QoS, 그리고 킬러 애플리케이션.",
     "source": "PDF 36쪽"
    },
    "quizzes": [
     [
      "원문 \"Etc.\" 쪽에서 던진 질문은?",
      [
       "What is the killer application in the next decade?",
       "How many IP addresses remain?",
       "Who invented Bluetooth?"
      ],
      "원문 Application 항목의 질문입니다."
     ],
     [
      "원문 \"Etc.\" 쪽 목록에 없는 것은?",
      [
       "Fragmentation",
       "Low power",
       "Security",
       "QoS"
      ],
      "원문: Low power, Security, QoS, Application."
     ]
    ],
    "image": "pages/dc11-36.jpg",
    "text": "Etc.\n Low power\n Security\n QoS\n Application\n What is the killer application in the next decade?",
    "quiz": [
     "원문 \"Etc.\" 쪽에서 던진 질문은?",
     [
      "What is the killer application in the next decade?",
      "How many IP addresses remain?",
      "Who invented Bluetooth?"
     ],
     "원문 Application 항목의 질문입니다."
    ]
   },
   {
    "page": 37,
    "title": "새로운 미디어 환경",
    "explanation": "원문은 새 미디어 환경을 정리합니다. 많은 미디어가 공존하고(다양한 기기, 종이·TV·인터넷 등, 영상·음성·이미지·텍스트), 정보 교환이 빠르고 즉각적이며(언제 어디서나, 무선으로 직접, 같은 정보의 방송), 부작용도 있습니다(세밀한 관찰·고려 부족, 성급한 대중적 의사결정, 전문성 없는 정보 범람).",
    "kind": "lesson",
    "lesson": {
     "core": [
      "Lots of media co-exist: Various types of devices / Paper, TV, Internet + … / Video, Audio, Image, Text.",
      "Fast and immediate information exchange: Anytime, Anywhere / Directly via wireless communications / Broadcasting of identical information.",
      "부작용: Lack of detailed observation or consideration / Hasty popularized decision making / Information flooding without professionalism."
     ],
     "analogy": "무선 덕분에 누구나 언제 어디서나 정보를 주고받지만, 그만큼 확인 안 된 정보가 빠르게 퍼질 수도 있습니다.",
     "examples": [
      {
       "title": "장점과 부작용",
       "code": "장점: 언제 어디서나, 무선으로 직접, 빠른 정보 교환\n부작용: 성급한 대중적 결정, 전문성 없는 정보 범람",
       "lang": "",
       "codeLabel": "풀이",
       "out": "",
       "note": "",
       "error": false
      }
     ],
     "steps": [
      "미디어 공존(기기·형식)을 정리합니다.",
      "빠른 정보 교환의 특징을 정리합니다.",
      "원문이 지적한 부작용을 정리합니다."
     ],
     "trap": [
      "원문은 기술의 장점만이 아니라 정보 범람(Information flooding) 같은 사회적 부작용도 함께 제시합니다."
     ],
     "recap": "새 미디어 환경: 다양한 미디어 공존 + 언제 어디서나 빠른 무선 정보 교환 + 정보 범람·성급한 결정의 부작용.",
     "source": "PDF 37쪽"
    },
    "quizzes": [
     [
      "원문에서 새 미디어 환경의 부작용으로 든 것은?",
      [
       "Information flooding without professionalism",
       "Limited battery",
       "Hidden node problem"
      ],
      "원문: Information flooding — Without professionalism."
     ],
     [
      "원문의 \"Fast and immediate information exchange\" 항목이 아닌 것은?",
      [
       "Paper only",
       "Anytime, Anywhere",
       "Directly via wireless communications",
       "Broadcasting of identical information"
      ],
      "\"Paper\"는 공존하는 미디어 예로 나옵니다."
     ]
    ],
    "image": "pages/dc11-37.jpg",
    "text": "New Media Environment\n Lots of media co-exist\n Various types of devices\n Paper, TV, Internet, + …\n Video, Audio, Image, Text\n Fast and immediate information exchange\n Anytime, Anywhere\n Directly via wireless communications\n Broadcasting of identical information\n Lack of detailed observation or consideration\n Hasty popularized decision making\n Information flooding\n Without professionalism\n37",
    "quiz": [
     "원문에서 새 미디어 환경의 부작용으로 든 것은?",
     [
      "Information flooding without professionalism",
      "Limited battery",
      "Hidden node problem"
     ],
     "원문: Information flooding — Without professionalism."
    ]
   }
  ]
 },
 {
  "id": "dc12",
  "course": "data-communication",
  "title": "12주차 · 2장 애플리케이션 계층",
  "url": "original/DC-12-application-layer.pdf",
  "startPage": 3,
  "finalRange": "전체",
  "quizVersion": "v2",
  "imageRatio": "4/3",
  "pages": [
   {
    "page": 1,
    "title": "2장 · 표지",
    "explanation": "2장 애플리케이션 계층 표지입니다. Kurose·Ross 「Computer Networking: A Top-Down Approach」 7판 슬라이드 한국어판이며 슬라이드 사용 안내 문구가 함께 있습니다. 퀴즈는 없습니다.",
    "kind": "structure",
    "role": "표지",
    "image": "pages/dc12-01.jpg",
    "text": "Chapter 2\n애플리케이션 계층\nA note on the use of these Powerpoint slides:\nWe’re making these slides freely available to all (faculty, students, readers).\nThey’re in PowerPoint form so you see the animations; and can add, modify,\nand delete slides (including this one) and slide content to suit your needs.\nThey obviously represent a lot of work on our part. In return for use, we only\nask the following:\n If you use these slides (e.g., in a class) that you mention their source\n(after all, we’d like people to use our book!)\n If you post any slides on a www site, that you note that they are adapted\nfrom (or perhaps identical to) our slides, and note our copyright of this\nmaterial.\nThanks and enjoy! JFK/KWR\nAll material copyright 1996-2016\nJ.F Kurose and K.W. Ross, All Rights Reserved\nComputer\nNetworking: A Top\nDown Approach\n7th Edition, Global Edition\nJim Kurose, Keith Ross\nPearson\nApril 2016",
    "quiz": null
   },
   {
    "page": 2,
    "title": "2장 개요",
    "explanation": "2장 차례: 2.1 네트워크 애플리케이션의 원리, 2.2 웹과 HTTP, 2.3 전자메일(SMTP, POP3, IMAP), 2.4 DNS, 2.5 P2P 애플리케이션, 2.6 비디오 스트리밍과 콘텐츠 분배 네트워크, 2.7 UDP·TCP 소켓 프로그래밍.",
    "kind": "structure",
    "role": "목차",
    "image": "pages/dc12-02.jpg",
    "text": "Chapter 2: 개요\n2.1 네트워크\n애플리케이션의 원리\n2.2 Web and HTTP\n2.3 electronic mail\n• SMTP, POP3, IMAP\n2.4 DNS\n2.5 P2P applications\n2.6 video streaming\nand content\ndistribution\nnetworks\n2.7 socket\nprogramming with\nUDP and TCP",
    "quiz": null
   },
   {
    "page": 3,
    "title": "2장의 목표",
    "explanation": "2장의 목표는 애플리케이션 프로토콜의 개념과 구현을 이해하는 것입니다. 트랜스포트 계층 서비스 모델, client-server 개념, peer-to-peer 개념, 콘텐츠 분배 네트워크를 배우고, 많이 쓰이는 애플리케이션 계층 프로토콜(HTTP, FTP, SMTP/POP3/IMAP, DNS)을 살펴보며, socket API로 응용 프로그램을 작성합니다.",
    "kind": "lesson",
    "lesson": {
     "core": [
      "개념·구현: 트랜스포트 계층 서비스 모델, client-server, peer-to-peer, 콘텐츠 분배 네트워크.",
      "많이 쓰이는 프로토콜: HTTP, FTP, SMTP / POP3 / IMAP, DNS.",
      "응용 프로그램 작성: socket API."
     ],
     "analogy": "앞 장들이 도로(네트워크·링크 계층)를 배웠다면, 이 장은 그 도로 위를 달리는 서비스(웹, 메일, 이름 찾기)와 그 서비스를 직접 만드는 법(소켓)을 배웁니다.",
     "examples": [
      {
       "title": "이 장의 지도",
       "code": "원리(2.1) → 웹 HTTP(2.2) → 메일(2.3) → DNS(2.4) → P2P(2.5) → 스트리밍·CDN(2.6) → 소켓(2.7)",
       "lang": "",
       "codeLabel": "풀이",
       "out": "",
       "note": "",
       "error": false
      }
     ],
     "steps": [
      "구조(client-server/P2P)를 먼저 이해합니다.",
      "대표 프로토콜을 하나씩 봅니다.",
      "마지막에 소켓으로 직접 만들어 봅니다."
     ],
     "trap": [
      "이 장은 4장(네트워크 계층)보다 위 계층 이야기입니다. 애플리케이션은 트랜스포트 계층(TCP/UDP)의 서비스를 이용합니다."
     ],
     "recap": "2장: 애플리케이션 원리(구조, 트랜스포트 서비스) + HTTP·메일·DNS·P2P·CDN + 소켓 API.",
     "source": "PDF 3쪽"
    },
    "quizzes": [
     [
      "원문 2장 목표에서 \"많이 사용되는 애플리케이션 계층 프로토콜\"에 없는 것은?",
      [
       "IP",
       "HTTP",
       "SMTP",
       "DNS"
      ],
      "IP는 네트워크 계층 프로토콜입니다."
     ],
     [
      "원문에서 응용 프로그램 작성에 쓰는 API는?",
      [
       "socket API",
       "OpenFlow API",
       "DHCP API"
      ],
      "원문: 응용 프로그램 작성 — socket API."
     ]
    ],
    "image": "pages/dc12-03.jpg",
    "text": "Chapter 2: application layer\n목표 :\n 애플리케이션\n프로토콜의 개념 및\n구현 측면\n• 트랜스포트 계층\n서비스 모델\n• client-server 개념\n• peer-to-peer 개념\n• 컨텐츠 분배\n네트워크\n 많이 사용되는\n애플리케이션 계층\n프로토콜을 살펴보자\n•\n•\n•\n•\nHTTP\nFTP\nSMTP / POP3 / IMAP\nDNS\n 응용 프로그램 작성\n• socket API",
    "quiz": [
     "원문 2장 목표에서 \"많이 사용되는 애플리케이션 계층 프로토콜\"에 없는 것은?",
     [
      "IP",
      "HTTP",
      "SMTP",
      "DNS"
     ],
     "IP는 네트워크 계층 프로토콜입니다."
    ]
   },
   {
    "page": 4,
    "title": "네트워크 응용의 예",
    "explanation": "네트워크 응용의 예로 전자메일, 웹, 문자 메시징, 원격 login, P2P 파일 공유, 네트워크 게임, 비디오 스트리밍(YouTube, Netflix), voice over IP(예: Skype), 실시간 화상회의, SNS, 검색 등이 있습니다.",
    "kind": "lesson",
    "lesson": {
     "core": [
      "전자메일, 웹, 문자 메시징, 원격 login, P2P 파일 공유.",
      "네트워크 게임, 비디오 스트리밍(YouTube, Netflix), VoIP(Skype).",
      "실시간 화상회의, SNS, 검색 등."
     ],
     "analogy": "인터넷으로 하는 거의 모든 일이 \"애플리케이션\"입니다. 각각 필요로 하는 네트워크 성질(신뢰성, 지연, 속도)이 다릅니다(13~14쪽).",
     "examples": [
      {
       "title": "응용 → 이 장의 절",
       "code": "웹 → 2.2 HTTP\n전자메일 → 2.3 SMTP/POP3/IMAP\nP2P 파일 공유 → 2.5\n비디오 스트리밍(YouTube, Netflix) → 2.6",
       "lang": "",
       "codeLabel": "풀이",
       "out": "",
       "note": "",
       "error": false
      }
     ],
     "steps": [
      "응용이 무엇을 주고받는지 생각합니다.",
      "이 장에서 다루는 절과 연결합니다."
     ],
     "trap": [
      "Skype 같은 VoIP도 애플리케이션입니다. 다만 프로토콜이 공개되지 않은 비개방형일 수 있습니다(12쪽)."
     ],
     "recap": "네트워크 응용: 메일, 웹, 메시징, 원격 로그인, P2P, 게임, 스트리밍, VoIP, 화상회의, SNS, 검색.",
     "source": "PDF 4쪽"
    },
    "quizzes": [
     [
      "원문의 네트워크 응용 예에서 비디오 스트리밍의 예로 든 것은?",
      [
       "YouTube, Netflix",
       "Skype",
       "SMTP"
      ],
      "원문: 비디오 스트리밍(YouTube, Netflix)."
     ],
     [
      "원문에서 voice over IP의 예로 든 것은?",
      [
       "Skype",
       "Netflix",
       "BitTorrent"
      ],
      "원문: voice over IP (e.g., Skype)."
     ]
    ],
    "image": "pages/dc12-04.jpg",
    "text": "네트워크 응용의 예\n 전자메일\n 웹\n 문자 메시징\n 원격 login\n P2P 파일 공유\n 네트워크 게임\n 비디오 스트리밍\n(YouTube, Netflix)\n voice over IP (e.g.,\nSkype)\n 실시간 화상회의\n SNS\n 검색\n …\n …",
    "quiz": [
     "원문의 네트워크 응용 예에서 비디오 스트리밍의 예로 든 것은?",
     [
      "YouTube, Netflix",
      "Skype",
      "SMTP"
     ],
     "원문: 비디오 스트리밍(YouTube, Netflix)."
    ]
   },
   {
    "page": 5,
    "title": "네트워크 응용 만들기",
    "explanation": "네트워크 응용 프로그램은 (서로 다른) 종단 시스템에서 실행되며 네트워크를 통해 통신합니다(예: 웹 서버 소프트웨어와 브라우저 소프트웨어). 네트워크 코어 장비(라우터 등)를 위한 소프트웨어를 만들 필요는 없습니다. 코어 장비는 사용자 응용을 실행하지 않기 때문입니다. 응용이 종단 시스템에만 있으므로 빠르게 개발하고 보급할 수 있습니다.",
    "kind": "lesson",
    "lesson": {
     "core": [
      "작성할 프로그램은 (서로 다른) 종단 시스템에서 실행되고 네트워크로 통신.",
      "예: 웹 서버 소프트웨어 ↔ 브라우저 소프트웨어.",
      "네트워크 코어 장비를 위한 소프트웨어는 만들 필요 없음 — 코어 장비는 사용자 응용을 실행하지 않음.",
      "응용이 종단 시스템에만 있음 → 신속한 개발과 보급 가능."
     ],
     "analogy": "새 앱을 만들 때 전국 도로(라우터)를 고칠 필요 없이 내 가게(서버)와 손님 휴대폰(클라이언트)만 바꾸면 됩니다.",
     "examples": [
      {
       "title": "누가 무엇을 실행하나",
       "code": "종단 시스템(PC, 휴대폰, 서버): application ~ physical 5계층 → 응용 실행\n라우터(코어): network ~ physical → 응용 없음\n→ 새 응용 = 종단 시스템 소프트웨어만 배포",
       "lang": "",
       "codeLabel": "풀이",
       "out": "4장 4쪽 그림과 같은 구조",
       "note": "",
       "error": false,
       "outLabel": "답"
      }
     ],
     "steps": [
      "응용은 종단 시스템에서 실행됩니다.",
      "라우터는 응용을 실행하지 않으므로 손대지 않습니다.",
      "그래서 새 응용을 빨리 퍼뜨릴 수 있습니다."
     ],
     "trap": [
      "라우터에는 애플리케이션 계층이 없습니다(4장 4쪽). 응용 개발자는 라우터 소프트웨어를 작성하지 않습니다."
     ],
     "recap": "응용은 종단 시스템에서만 실행 → 코어 장비 수정 불필요 → 빠른 개발·보급.",
     "source": "PDF 5쪽"
    },
    "quizzes": [
     [
      "네트워크 응용을 만들 때 소프트웨어를 작성할 필요가 없는 곳은?",
      [
       "네트워크 코어 장비(라우터)",
       "클라이언트 종단 시스템",
       "서버 종단 시스템"
      ],
      "원문: 네트워크 코어 장비를 위한 소프트웨어를 만들 필요는 없다."
     ],
     [
      "응용이 종단 시스템에만 존재해서 얻는 이점은?",
      [
       "신속한 개발과 보급",
       "라우터 처리 속도 향상",
       "IP 주소 절약"
      ],
      "원문: 종단시스템에서만 존재하는 애플리케이션은 신속한 개발과 보급을 가능하게 함."
     ]
    ],
    "image": "pages/dc12-05.jpg",
    "text": "네트워크 응용 생성\n작성할 프로그램은 :\napplication\ntransport\nnetwork\ndata link\nphysical\n네트워크 코어 장비를 위한\n소프트웨어를 만들\n필요는 없다\napplication\ntransport\nnetwork\ndata link\nphysical\n ( 서로 다른 ) 종단시스템\n에서 실행됨\n 네트워크를 통해 통신\n 예 : 웹 서버 소프트웨어와\n브라우저 소프트웨어\n 코어 장비는 사용자 응용을\n실행하는 것이 아님\n 종단시스템에서만 존재하는\n애플리케이션은 신속한\n개발과 보급을 가능하게 함\napplication\ntransport\nnetwork\ndata link\nphysical",
    "quiz": [
     "네트워크 응용을 만들 때 소프트웨어를 작성할 필요가 없는 곳은?",
     [
      "네트워크 코어 장비(라우터)",
      "클라이언트 종단 시스템",
      "서버 종단 시스템"
     ],
     "원문: 네트워크 코어 장비를 위한 소프트웨어를 만들 필요는 없다."
    ]
   },
   {
    "page": 6,
    "title": "애플리케이션 구조",
    "explanation": "애플리케이션에서 가능한 구조는 두 가지입니다: client-server와 peer-to-peer(P2P). 다음 두 쪽에서 각각을 자세히 봅니다.",
    "kind": "lesson",
    "lesson": {
     "core": [
      "client-server 구조.",
      "peer-to-peer(P2P) 구조."
     ],
     "analogy": "식당(client-server: 손님은 주방에 주문만)과 반찬 나눔 모임(P2P: 모두가 나눠 주고 받음)의 차이입니다.",
     "examples": [
      {
       "title": "예로 구분",
       "code": "웹 서핑(브라우저 ↔ 웹 서버) → client-server\nBitTorrent 파일 공유 → P2P",
       "lang": "",
       "codeLabel": "풀이",
       "out": "",
       "note": "",
       "error": false
      }
     ],
     "steps": [
      "항상 켜진 서버가 중심인지 봅니다(client-server).",
      "참여자끼리 직접 주고받는지 봅니다(P2P)."
     ],
     "trap": [
      "한 응용이 두 구조를 섞을 수도 있습니다(교재 보충). 여기서는 두 기본 구조를 구분하는 것이 목표입니다."
     ],
     "recap": "애플리케이션 구조 = client-server 또는 P2P.",
     "source": "PDF 6쪽"
    },
    "quizzes": [
     [
      "원문이 제시한 애플리케이션 구조 두 가지는?",
      [
       "client-server, peer-to-peer",
       "star, mesh",
       "proactive, reactive"
      ],
      "원문: client-server, peer-to-peer (P2P)."
     ],
     [
      "BitTorrent 파일 공유가 따르는 구조는?",
      [
       "P2P",
       "client-server",
       "SDN"
      ],
      "2.5절에서 P2P 파일 분배로 다룹니다."
     ]
    ],
    "image": "pages/dc12-06.jpg",
    "text": "애플리케이션 구조\n애플리케이션에서 가능한 구조 :\n client-server\n peer-to-peer (P2P)",
    "quiz": [
     "원문이 제시한 애플리케이션 구조 두 가지는?",
     [
      "client-server, peer-to-peer",
      "star, mesh",
      "proactive, reactive"
     ],
     "원문: client-server, peer-to-peer (P2P)."
    ]
   },
   {
    "page": 7,
    "title": "Client-server 구조",
    "explanation": "서버는 항상 켜져 있고 고정 IP 주소를 가지며, 확장성을 위해 데이터 센터에 둡니다. 클라이언트는 서버와 통신하고, 간헐적으로 접속할 수 있으며, 유동 IP 주소일 수 있습니다. 클라이언트끼리는 직접 통신하지 않습니다.",
    "kind": "lesson",
    "lesson": {
     "core": [
      "server: 항상 켜져 있음, 고정 IP 주소, 확장성을 위해 데이터 센터에.",
      "client: 서버와 통신, 간헐적으로 접속, 유동 IP 주소일 수 있음.",
      "클라이언트끼리 직접 통신하지 않는다."
     ],
     "analogy": "은행 본점(서버)은 늘 같은 주소에서 문을 열고, 손님(클라이언트)들은 필요할 때 찾아오지만 손님끼리 직접 거래하지 않습니다.",
     "examples": [
      {
       "title": "특징 표",
       "code": "            항상 켜짐   IP 주소   서로 직접 통신\n서버        예          고정       -\n클라이언트  아니오      유동 가능  아니오(서버를 거침)",
       "lang": "",
       "codeLabel": "풀이",
       "out": "",
       "note": "",
       "error": false
      }
     ],
     "steps": [
      "항상 켜져 있고 주소가 고정된 쪽이 서버입니다.",
      "필요할 때 접속하는 쪽이 클라이언트입니다.",
      "클라이언트 간 통신은 서버를 거칩니다."
     ],
     "trap": [
      "클라이언트의 IP 주소는 바뀔 수 있습니다(유동). 그래서 서버 주소가 고정되어 있어야 클라이언트가 찾아갈 수 있습니다."
     ],
     "recap": "Client-server: 서버(항상 켜짐·고정 IP·데이터 센터) ↔ 클라이언트(간헐적·유동 IP). 클라이언트끼리 직접 통신 안 함.",
     "source": "PDF 7쪽"
    },
    "quizzes": [
     [
      "Client-server 구조에서 서버의 특징이 아닌 것은?",
      [
       "유동 IP 주소를 쓴다",
       "항상 켜져 있다",
       "고정 IP 주소를 가진다"
      ],
      "유동 IP 주소일 수 있는 것은 클라이언트입니다."
     ],
     [
      "Client-server 구조에서 클라이언트끼리는?",
      [
       "직접 통신하지 않는다",
       "항상 직접 통신한다",
       "서버 없이 통신한다"
      ],
      "원문: 클라이언트끼리 직접 통신하지는 않는다."
     ]
    ],
    "image": "pages/dc12-07.jpg",
    "text": "Client-server 구조\n서버 (server):\n 항상 켜져 있음\n 고정 IP 주소\n 확장성을 위해 데이터\n센터에\n클라이언트 (client):\nclient/server\n 서버와 통신\n 간헐적으로 접속할 수 있음\n 유동 IP 주소일 수 있음\n 클라이언트끼리 직접\n통신하지는 않는다 .",
    "quiz": [
     "Client-server 구조에서 서버의 특징이 아닌 것은?",
     [
      "유동 IP 주소를 쓴다",
      "항상 켜져 있다",
      "고정 IP 주소를 가진다"
     ],
     "유동 IP 주소일 수 있는 것은 클라이언트입니다."
    ]
   },
   {
    "page": 8,
    "title": "P2P 구조",
    "explanation": "P2P 구조에는 항상 켜진 서버가 없거나 최소한으로만 의존합니다. 임의의 종단 시스템끼리 직접 통신하고, peer는 다른 peer에게 서비스를 요청하면서 동시에 제공합니다. 그래서 자가 확장성(self scalability)이 있습니다: 새 peer는 서비스 요청과 동시에 서비스 능력도 추가합니다. 대신 peer들은 간헐적으로 연결되고 IP 주소가 바뀌어 관리가 복잡합니다.",
    "kind": "lesson",
    "lesson": {
     "core": [
      "항상 켜진 서버가 없음(또는 최소한으로 의존).",
      "임의의 종단 시스템끼리 직접 통신.",
      "peer는 다른 peer에게 서비스를 요청하고 제공함.",
      "자가 확장성(self scalability): 새 peer = 새 요청 + 새 서비스 능력.",
      "peer는 간헐적으로 연결, IP 주소 유동적 → 관리가 복잡."
     ],
     "analogy": "반찬 나눔 모임은 사람이 늘수록 먹는 사람도 늘지만 반찬을 가져오는 사람도 늘어 저절로 커집니다. 다만 누가 언제 올지 몰라 관리가 어렵습니다.",
     "examples": [
      {
       "title": "자가 확장성",
       "code": "client-server: 사용자 10배 → 서버 부담 10배, 서버 능력은 그대로\nP2P: peer 10배 → 요청 10배, 업로드 능력도 10배\n→ 75쪽 P2P 파일 배포 시간 계산에서 확인",
       "lang": "",
       "codeLabel": "풀이",
       "out": "",
       "note": "",
       "error": false
      }
     ],
     "steps": [
      "서버가 중심인지 봅니다(없거나 최소).",
      "peer가 요청과 제공을 동시에 하는지 봅니다.",
      "참여자가 늘 때 처리 능력도 느는지(자가 확장성) 확인합니다."
     ],
     "trap": [
      "P2P의 단점은 관리 복잡성입니다(간헐적 연결, 유동 IP)."
     ],
     "recap": "P2P: 서버 최소, peer끼리 직접, 요청과 제공을 동시에 → 자가 확장성, 대신 관리가 복잡.",
     "source": "PDF 8쪽"
    },
    "quizzes": [
     [
      "P2P 구조의 자가 확장성(self scalability)의 뜻은?",
      [
       "새 peer가 서비스 요청과 동시에 서비스 능력도 추가한다",
       "서버가 스스로 증설된다",
       "IP 주소가 자동으로 고정된다"
      ],
      "원문: 새 peer는 서비스 요청을 함과 동시에 서비스 능력을 추가로 제공."
     ],
     [
      "원문이 든 P2P 구조의 단점은?",
      [
       "관리가 복잡하다",
       "항상 켜진 서버가 필요하다",
       "peer끼리 통신할 수 없다"
      ],
      "원문: peer들은 간헐적으로 연결되고 IP 주소가 유동적 — 관리가 복잡함."
     ]
    ],
    "image": "pages/dc12-08.jpg",
    "text": "P2P 구조\n 항상 켜진 서버가 없음 ( 또는\n최소한으로 의존 )\n 임의의 종단 시스템끼리 직접\n통신\n Peer 는 다른 peer 에게\n서비스를 요청하고 제공함\n• 자가확장성 (self\nscalability) – 새 peer 는\n서비스 요청을 함과 동시에\n서비스 능력을 추가로 제공\n Peer 들은 간헐적으로 연결되고\nIP 주소가 유동적\n• 관리가 복잡함\npeer-peer",
    "quiz": [
     "P2P 구조의 자가 확장성(self scalability)의 뜻은?",
     [
      "새 peer가 서비스 요청과 동시에 서비스 능력도 추가한다",
      "서버가 스스로 증설된다",
      "IP 주소가 자동으로 고정된다"
     ],
     "원문: 새 peer는 서비스 요청을 함과 동시에 서비스 능력을 추가로 제공."
    ]
   },
   {
    "page": 9,
    "title": "프로세스 간 통신",
    "explanation": "프로세스는 호스트에서 실행되는 프로그램입니다. 같은 호스트 안의 두 프로세스는 OS가 정의한 IPC(inter-process communication)로 통신하고, 다른 호스트의 프로세스들은 메시지를 교환해 통신합니다. 통신을 시작하는 쪽이 client process, 접속을 기다리는 쪽이 server process이며, P2P 응용에서는 한 프로세스가 클라이언트와 서버 역할을 모두 할 수 있습니다.",
    "kind": "lesson",
    "lesson": {
     "core": [
      "process: 호스트에서 실행되는 프로그램.",
      "같은 호스트: IPC(OS가 정의)로 통신. 다른 호스트: 메시지(messages) 교환.",
      "client process: 통신을 초기화(시작)하는 프로세스.",
      "server process: 접속을 기다리는 프로세스.",
      "P2P: 한 프로세스가 클라이언트·서버 역할을 모두 수행 가능."
     ],
     "analogy": "전화를 거는 쪽이 클라이언트, 받는 쪽이 서버입니다. P2P에서는 같은 사람이 어떤 통화는 걸고 어떤 통화는 받습니다.",
     "examples": [
      {
       "title": "누가 client인가?",
       "code": "브라우저가 웹 서버에 먼저 연결 요청 → 브라우저 = client process\n웹 서버는 80번 포트에서 대기 → server process\nBitTorrent peer: 내려받을 땐 client, 올려 줄 땐 server",
       "lang": "",
       "codeLabel": "풀이",
       "out": "",
       "note": "",
       "error": false
      }
     ],
     "steps": [
      "같은 호스트인지 다른 호스트인지 봅니다(IPC vs 메시지).",
      "먼저 통신을 시작하는 쪽이 client process입니다.",
      "기다리는 쪽이 server process입니다."
     ],
     "trap": [
      "client/server는 장치가 아니라 프로세스의 역할입니다. P2P에서는 한 프로세스가 둘 다 될 수 있습니다."
     ],
     "recap": "프로세스: 같은 호스트는 IPC, 다른 호스트는 메시지. 시작하는 쪽 = client, 기다리는 쪽 = server.",
     "source": "PDF 9쪽"
    },
    "quizzes": [
     [
      "client process의 정의는?",
      [
       "통신을 초기화하는 프로세스",
       "접속을 기다리는 프로세스",
       "라우터에서 실행되는 프로세스"
      ],
      "원문: client process — 통신을 초기화하는 프로세스."
     ],
     [
      "다른 호스트에 있는 프로세스들이 통신하는 방법은?",
      [
       "메시지를 교환한다",
       "IPC를 쓴다",
       "공유 메모리를 쓴다"
      ],
      "원문: 다른 호스트에 있는 프로세스들은 메시지를 교환함으로써 통신."
     ]
    ],
    "image": "pages/dc12-09.jpg",
    "text": "프로세스간 통신\nprocess: 호스트에서\n실행되는 프로그램\nclients, servers\nclient process: 통신을\n 한 호스트 내에서 , 두\n초기화하는 프로세스\n프로세스는 IPC(interserver process:\nprocess communication,\n접속을 기다리는\nOS 가 정의 ) 를 통해 통신\n프로세스\n함.\n 다른 호스트에 있는\n프로세스들은 메시지\n(messages) 를\n교환함으로써 통신함 .\n 반면 P2P 응용에서는 한\n프로세스가 클라이언트 ,\n서버 양쪽 역할을 다 수행할\n수 있다 .",
    "quiz": [
     "client process의 정의는?",
     [
      "통신을 초기화하는 프로세스",
      "접속을 기다리는 프로세스",
      "라우터에서 실행되는 프로세스"
     ],
     "원문: client process — 통신을 초기화하는 프로세스."
    ]
   },
   {
    "page": 10,
    "title": "소켓(Socket)",
    "explanation": "프로세스는 소켓을 통해 메시지를 주고받습니다. 소켓은 문(출입구)에 비유됩니다. 보내는 프로세스는 문 밖으로 메시지를 밀어내고, 문 밖의 전송 하부구조(트랜스포트 이하)에 의존해 받는 프로세스의 소켓까지 메시지를 전달합니다. 소켓 위(응용 프로세스)는 앱 개발자가, 소켓 아래(transport, network, link, physical)는 운영체제가 제어합니다.",
    "kind": "lesson",
    "lesson": {
     "core": [
      "프로세스는 소켓을 통해 메시지를 송수신.",
      "비유: 소켓 = 문(출입구).",
      "보내는 프로세스는 메시지를 문 밖으로 밀어내고, 전송 하부구조가 받는 쪽 소켓까지 전달.",
      "앱 개발자가 제어: application process. 운영체제가 제어: transport 이하."
     ],
     "analogy": "집 현관문(소켓) 앞에 편지를 내놓으면 우편 시스템(OS의 TCP/IP)이 상대 집 현관까지 가져다줍니다. 개발자는 문 안쪽(응용)만 신경 씁니다.",
     "examples": [
      {
       "title": "경계 나누기",
       "code": "앱 개발자: 무엇을 보낼지, 받은 메시지를 어떻게 처리할지 (application)\n──────────── 소켓 ────────────\n운영체제: TCP/UDP, IP, 링크, 물리 (transport ~ physical)",
       "lang": "",
       "codeLabel": "풀이",
       "out": "",
       "note": "",
       "error": false
      }
     ],
     "steps": [
      "응용이 소켓에 메시지를 씁니다.",
      "OS가 트랜스포트·네트워크 계층을 거쳐 보냅니다.",
      "받는 쪽 OS가 상대 소켓으로 전달하고, 응용이 읽습니다."
     ],
     "trap": [
      "소켓은 애플리케이션 계층과 트랜스포트 계층 사이의 경계(인터페이스)입니다. 개발자는 소켓 아래를 직접 제어하지 않습니다."
     ],
     "recap": "소켓 = 프로세스의 문. 위는 앱 개발자, 아래(트랜스포트 이하)는 OS가 제어.",
     "source": "PDF 10쪽"
    },
    "quizzes": [
     [
      "원문에서 소켓을 비유한 것은?",
      [
       "문(출입구)",
       "우체통 열쇠",
       "라우터"
      ],
      "원문: 소켓은 문(출입구)에 비유할 수 있다."
     ],
     [
      "소켓 아래의 트랜스포트 계층을 제어하는 주체는?",
      [
       "운영체제",
       "앱 개발자",
       "웹 서버 관리자"
      ],
      "원문 그림: 운영체제가 제어."
     ]
    ],
    "image": "pages/dc12-10.jpg",
    "text": "소켓 (Sockets)\n 프로세스는 소켓을 통해 메시지를 주고 받는다 .\n 소켓은 문 ( 출입구 ) 에 비유할 수 있다 .\n• 보내는 프로세스는 문 밖으로 메시지를 밀어낸다 .\n• 보내는 프로세스는 문 밖에 있는 전송 하부구조에 의존해\n받는 프로세스의 소켓에 메시지를 전달한다 .\napplication\nprocess\n소켓\napplication\nprocess\ntransport\ntransport\nnetwork\nnetwork\nlink\nphysical\nInternet\nlink\n앱 개발자가\n제어\n운영체제가\n제어\nphysical",
    "quiz": [
     "원문에서 소켓을 비유한 것은?",
     [
      "문(출입구)",
      "우체통 열쇠",
      "라우터"
     ],
     "원문: 소켓은 문(출입구)에 비유할 수 있다."
    ]
   },
   {
    "page": 11,
    "title": "프로세스 주소 지정: IP 주소 + 포트 번호",
    "explanation": "메시지를 받으려면 프로세스에 식별자가 필요합니다. 호스트는 고유한 32비트 IP 주소를 갖지만, 한 호스트에 많은 프로세스가 실행될 수 있으므로 IP 주소만으로는 프로세스를 식별할 수 없습니다. 식별자는 IP 주소와 프로세스에 연관된 포트 번호로 구성됩니다. 예: HTTP 서버 80, 메일 서버 25. gaia.cs.umass.edu 웹 서버에 HTTP 메시지를 보내려면 IP 128.119.245.12, 포트 80.",
    "kind": "lesson",
    "lesson": {
     "core": [
      "프로세스 식별자 = IP 주소 + 포트 번호.",
      "IP 주소만으로는 부족: 한 호스트에 여러 프로세스.",
      "포트 번호 예: HTTP server 80, mail server 25.",
      "예: gaia.cs.umass.edu 웹 서버 — 128.119.245.12, 포트 80."
     ],
     "analogy": "아파트 주소(IP)만으로는 어느 집(프로세스)인지 모르니 호수(포트)까지 적어야 편지가 제대로 갑니다.",
     "examples": [
      {
       "title": "식별자 만들기",
       "code": "목적지: gaia.cs.umass.edu의 웹 서버 프로세스\nIP 주소: 128.119.245.12\n포트: 80 (HTTP)\n→ (128.119.245.12, 80)",
       "lang": "",
       "codeLabel": "풀이",
       "out": "",
       "note": "",
       "error": false
      }
     ],
     "steps": [
      "호스트를 IP 주소로 찾습니다.",
      "그 호스트 안의 프로세스를 포트 번호로 찾습니다.",
      "잘 알려진 서비스는 정해진 포트(HTTP 80, 메일 25)를 씁니다."
     ],
     "trap": [
      "포트 번호는 호스트가 아니라 프로세스를 구분합니다(4장 63쪽 NAT 논란과 연결)."
     ],
     "recap": "프로세스 식별 = IP 주소 + 포트 번호. HTTP 80, mail 25.",
     "source": "PDF 11쪽"
    },
    "quizzes": [
     [
      "원문에서 HTTP 서버의 포트 번호는?",
      [
       "80",
       "25",
       "53"
      ],
      "원문: HTTP server: 80, mail server: 25."
     ],
     [
      "IP 주소만으로 호스트 안의 프로세스를 식별할 수 없는 이유는?",
      [
       "한 호스트에 많은 프로세스가 실행될 수 있어서",
       "IP 주소가 32비트라서",
       "IP 주소가 자주 바뀌어서"
      ],
      "원문: A: 아니오. 한 호스트에 많은 프로세스들이 실행될 수 있음."
     ],
     [
      "원문에서 메일 서버의 포트 번호는?",
      [
       "25",
       "80",
       "110"
      ],
      "원문: mail server: 25."
     ]
    ],
    "image": "pages/dc12-11.jpg",
    "text": "프로세스 주소 배정\n 메시지를 받기 위해\n프로세스는 식별자\n(identifier) 가 필요하다\n 호스트는 고유의 32-bit IP\n주소를 가짐\n Q: IP 주소만으로 호스트\n내에서 실행되는\n프로세스를 식별할 수\n있는가 ?\n A: 아니오 . 한\n호스트에 많은\n프로세스들이 실행될 수\n있음 .\n 식별자는 IP 주소와\n프로세스와 연관된 포트번호\n(port numbers) 로\n구성된다 .\n 포트 번호의 예 :\n• HTTP server: 80\n• mail server: 25\n gaia.cs.umass.edu 웹\n서버에 HTTP 메시지를\n보내려면 :\n• IP address: 128.119.245.12\n• port number: 80\n 자세한 것은 나중에…",
    "quiz": [
     "원문에서 HTTP 서버의 포트 번호는?",
     [
      "80",
      "25",
      "53"
     ],
     "원문: HTTP server: 80, mail server: 25."
    ]
   },
   {
    "page": 12,
    "title": "애플리케이션 계층 프로토콜이 정의하는 것",
    "explanation": "애플리케이션 계층 프로토콜은 교환되는 메시지의 타입(예: request, response), 메시지의 문법(필드와 그 구분), 메시지의 의미(필드 정보의 의미), 프로세스가 메시지를 언제·어떻게 보내고 응답할지의 규칙을 정의합니다. 공개(open) 프로토콜은 RFC에 정의되어 상호 호환성을 주고(예: HTTP, SMTP), 비개방(proprietary) 프로토콜도 있습니다(예: Skype).",
    "kind": "lesson",
    "lesson": {
     "core": [
      "메시지 타입: request, response 등.",
      "메시지 문법: 메시지 내 필드와 구분.",
      "메시지 의미: 필드 정보의 의미.",
      "규칙: 언제, 어떻게 보내고 응답할지.",
      "공개 프로토콜: RFC에 정의, 상호 호환성 — HTTP, SMTP. 비개방(proprietary): Skype."
     ],
     "analogy": "편지 양식(문법), 각 칸의 뜻(의미), 언제 답장할지(규칙)를 정한 것이 프로토콜입니다. 공개 양식은 누구나 써서 서로 호환되고, 비공개 양식은 그 회사 프로그램끼리만 통합니다.",
     "examples": [
      {
       "title": "HTTP에 대입",
       "code": "타입: GET 요청, 200 OK 응답\n문법: 요청 라인 \"방식 sp URL sp 버전 cr lf\" (28쪽)\n의미: 상태 코드 404 = 문서 없음 (32쪽)\n규칙: 요청을 받으면 응답을 보낸다",
       "lang": "",
       "codeLabel": "풀이",
       "out": "",
       "note": "",
       "error": false
      }
     ],
     "steps": [
      "메시지 종류를 정합니다.",
      "각 메시지의 필드 형식(문법)을 정합니다.",
      "각 필드 값의 뜻(의미)을 정합니다.",
      "주고받는 순서·조건(규칙)을 정합니다."
     ],
     "trap": [
      "Skype는 비개방(proprietary) 프로토콜의 예입니다. HTTP, SMTP는 RFC로 공개되어 있습니다."
     ],
     "recap": "응용 프로토콜 = 메시지 타입·문법·의미·송수신 규칙. 공개(RFC, HTTP·SMTP) vs 비개방(Skype).",
     "source": "PDF 12쪽"
    },
    "quizzes": [
     [
      "원문에서 비개방(proprietary) 프로토콜의 예는?",
      [
       "Skype",
       "HTTP",
       "SMTP"
      ],
      "원문: 비개방 프로토콜 — 예, Skype."
     ],
     [
      "공개(open) 프로토콜이 정의되는 문서는?",
      [
       "RFC",
       "ICANN 계약서",
       "TCAM"
      ],
      "원문: RFC에 정의됨, 상호호환성 제공."
     ],
     [
      "필드 정보가 무엇을 뜻하는지 정하는 것은?",
      [
       "메시지의 의미",
       "메시지의 문법",
       "메시지의 타입"
      ],
      "원문: 메시지의 의미 — 필드 내 정보의 의미."
     ]
    ],
    "image": "pages/dc12-12.jpg",
    "text": "애플리케이션 계층 프로토콜이 정의하는 것\n 교환되는 메시지의 타입\n• 예 ) request,\nresponse\n 메시지의 문법 :\n• 메시지내 필드 (field)\n들과 구별\n 메시지의 의미 :\n• 필드 내 정보의 의미\n 프로세스가 메시지를 언제 ,\n어떻게 보내고 응답할지에\n대한 규칙\n공개 (open) 프로토콜 :\n RFC 에 정의됨\n 상호호환성 제공\n 예 , HTTP, SMTP\n비개방 (proprietary) 프로토\n콜:\n 예 , Skype",
    "quiz": [
     "원문에서 비개방(proprietary) 프로토콜의 예는?",
     [
      "Skype",
      "HTTP",
      "SMTP"
     ],
     "원문: 비개방 프로토콜 — 예, Skype."
    ]
   },
   {
    "page": 13,
    "title": "애플리케이션이 필요로 하는 트랜스포트 서비스",
    "explanation": "응용마다 트랜스포트 서비스에 바라는 것이 다릅니다. 데이터 신뢰성(data integrity): 파일 전송·웹은 100% 신뢰성이 필요하고, 오디오는 약간의 손실을 허용합니다. 시간(timing): 인터넷 전화·다자간 게임은 낮은 지연에서만 효과적입니다. 처리율(throughput): 멀티미디어는 최소 처리율이 필요하고, \"탄력적 응용\"은 쓸 수 있는 만큼만 씁니다. 보안: 암호화, 데이터 무결성 등.",
    "kind": "lesson",
    "lesson": {
     "core": [
      "데이터 신뢰성: 파일 전송·웹 → 100% 신뢰성 / 오디오 → 약간의 손실 허용.",
      "시간: 인터넷 전화·다자간 게임 → 낮은 지연에서만 효과적.",
      "처리율: 멀티미디어 → 최소 처리율 필요 / 탄력적 응용(elastic) → 가능한 만큼 사용.",
      "security: 암호화, 데이터 무결성 등."
     ],
     "analogy": "택배를 고를 때 \"깨지면 안 됨(신뢰성)\", \"오늘 도착(시간)\", \"큰 짐(처리율)\", \"봉인(보안)\" 중 무엇이 중요한지가 물건마다 다른 것과 같습니다.",
     "examples": [
      {
       "title": "응용별 요구",
       "code": "파일 다운로드: 신뢰성 100%, 시간 덜 중요, 탄력적\n화상 통화: 약간 손실 OK, 지연 매우 중요, 최소 처리율 필요\n이메일: 신뢰성 100%, 시간 덜 중요",
       "lang": "",
       "codeLabel": "풀이",
       "out": "",
       "note": "",
       "error": false
      }
     ],
     "steps": [
      "손실을 허용하는지 봅니다(신뢰성).",
      "지연이 중요한지 봅니다(시간).",
      "최소 속도가 필요한지, 있는 만큼 쓰는지 봅니다(처리율).",
      "보안 요구를 봅니다."
     ],
     "trap": [
      "\"탄력적 응용\"은 처리율 보장이 필요 없는 응용(파일 전송, 메일 등)입니다."
     ],
     "recap": "응용의 트랜스포트 요구 4가지: 데이터 신뢰성, 시간, 처리율(최소 vs 탄력적), 보안.",
     "source": "PDF 13쪽"
    },
    "quizzes": [
     [
      "원문에서 약간의 손실을 허용하는 응용의 예는?",
      [
       "오디오",
       "파일 전송",
       "웹 작업"
      ],
      "원문: 다른 응용은(예: 오디오) 약간의 손실을 허용한다."
     ],
     [
      "사용 가능한 처리율만 사용하는 응용을 원문은 무엇이라 부르는가?",
      [
       "탄력적 응용",
       "실시간 응용",
       "비지속 응용"
      ],
      "원문: \"탄력적 응용\"은 사용가능한 처리율만 사용한다."
     ],
     [
      "낮은 지연에서만 효과적인 응용의 예로 원문이 든 것은?",
      [
       "인터넷 전화, 다자간 게임",
       "전자메일",
       "파일 전송"
      ],
      "원문: 시간(timing) — 인터넷 전화, 다자간게임."
     ]
    ],
    "image": "pages/dc12-13.jpg",
    "text": "애플리케이션을 위한 트랜스포트 서비스\n데이터신뢰성 (data\nintegrity)\n 어떤 응용은 ( 예 : 파일전송 ,\n웹 작업 ) 100% 신뢰성 있는\n데이터 전송을 요구한다 .\n 다른 응용은 ( 예 : 오디오 )\n약간의 손실을 허용한다 .\n시간 (timing)\n 어떤 응용은 ( 예 : 인터넷\n전화 , 다자간게임 ) 낮은\n지연시간에서만\n효과적이다 .\n처리율 (throughput)\n 어떤 응용은 ( 예 ,\n멀티미디어 ) 최소한의\n처리율이 충족되어야\n효과적이다 .\n 어떤 응용은 (“ 탄력적\n응용” ) 사용가능한\n처리율만 사용한다 .\nsecurity\n 암호화 , 데이터 무결성 ,\n…",
    "quiz": [
     "원문에서 약간의 손실을 허용하는 응용의 예는?",
     [
      "오디오",
      "파일 전송",
      "웹 작업"
     ],
     "원문: 다른 응용은(예: 오디오) 약간의 손실을 허용한다."
    ]
   },
   {
    "page": 14,
    "title": "응용별 트랜스포트 서비스 요구사항",
    "explanation": "원문 표는 응용별로 데이터 손실, 대역폭, 시간 민감도를 정리합니다. 파일 전송·전자메일·웹 문서: 비손실, 가변적(탄력적), 시간 민감 아니오. 실시간 오디오/비디오: 손실 허용, 오디오 5 kbps~1 Mbps·비디오 10 kbps~5 Mbps, 예(수백 msec). 저장 오디오/비디오: 손실 허용, 위와 같음, 예(수 초). 상호작용 게임: 손실 허용, 수 kbps 이상, 예(수백 msec). 문자 메시징: 비손실, 가변적, 예 또는 아니오.",
    "kind": "lesson",
    "lesson": {
     "core": [
      "파일 전송, 전자메일, 웹 문서: 비손실 / 가변적 / 시간 민감 아니오.",
      "실시간 오디오·비디오: 손실허용 / 오디오 5kbps-1Mbps, 비디오 10kbps-5Mbps / 예, 수백 msec.",
      "저장 오디오·비디오: 손실허용 / 위와 같음 / 예, 수 초.",
      "상호작용 게임: 손실허용 / 수 kbps 이상 / 예, 수백 msec.",
      "문자 메시징: 비손실 / 가변적 / 예 또는 아니오."
     ],
     "analogy": "저장된 영상(넷플릭스)은 미리 버퍼에 쌓아 둘 수 있어 수 초 지연도 괜찮지만, 실시간 통화는 수백 msec만 늦어도 대화가 어색해집니다.",
     "examples": [
      {
       "title": "표 읽기",
       "code": "실시간 화상 회의 → 손실허용, 비디오 10 kbps~5 Mbps, 수백 msec 이내\n넷플릭스(저장 비디오) → 손실허용, 같은 대역폭, 수 초까지 허용\n이메일 → 비손실, 가변적, 시간 민감하지 않음",
       "lang": "",
       "codeLabel": "풀이",
       "out": "",
       "note": "",
       "error": false
      }
     ],
     "steps": [
      "응용이 손실을 허용하는지 봅니다.",
      "필요한 대역폭이 정해져 있는지(가변적인지) 봅니다.",
      "시간 민감도(수백 msec / 수 초 / 아니오)를 봅니다."
     ],
     "trap": [
      "실시간과 저장 오디오/비디오의 차이는 대역폭이 아니라 시간 민감도(수백 msec vs 수 초)입니다."
     ],
     "recap": "비손실·가변·시간 무관: 파일·메일·웹 / 손실허용·대역폭 필요·시간 민감: 실시간 AV(수백 ms), 저장 AV(수 초), 게임(수백 ms).",
     "source": "PDF 14쪽"
    },
    "quizzes": [
     [
      "원문 표에서 저장 오디오/비디오의 시간 요구는?",
      [
       "예, 수 초",
       "예, 수백 msec",
       "아니오"
      ],
      "원문 표: 저장 오디오/비디오 — 예, 수초."
     ],
     [
      "원문 표에서 실시간 비디오의 대역폭은?",
      [
       "10 kbps~5 Mbps",
       "5 kbps~1 Mbps",
       "가변적"
      ],
      "원문 표: 비디오 10kbps-5Mbps."
     ],
     [
      "원문 표에서 데이터 손실을 허용하지 않는 응용은?",
      [
       "전자메일",
       "실시간 오디오",
       "상호작용 게임"
      ],
      "전자메일은 비손실입니다."
     ]
    ],
    "image": "pages/dc12-14.jpg",
    "text": "트랜스포트 서비스 요구사항\n응용\n데이터 손실 대역폭\n파일 전송\n전자메일\n웹 문서\n실시간 오디오 / 비디오\n비손실\n비손실\n비손실\n손실허용\n저장 오디오 / 비디오\n상호작용 게임\n문자 메시징\n손실허용\n손실허용\n비손실\n가변적\n가변적\n가변적\n오디오 : 5kbps-1Mbps\n비디오 :10kbps-5Mbps\n위와 같음\n수 kbps 이상\n가변적\ntime sensitive\n아니오\n아니오\n아니오\n예 , 수백 msec\n예, 수초\n예 , 수백 msec\n예 또는 아니오",
    "quiz": [
     "원문 표에서 저장 오디오/비디오의 시간 요구는?",
     [
      "예, 수 초",
      "예, 수백 msec",
      "아니오"
     ],
     "원문 표: 저장 오디오/비디오 — 예, 수초."
    ]
   },
   {
    "page": 15,
    "title": "인터넷 트랜스포트 프로토콜의 서비스: TCP와 UDP",
    "explanation": "TCP는 송수신 프로세스 간 신뢰성 있는 전송, 흐름 제어(수신측이 처리할 수 있는 속도에 맞춰 송신), 혼잡 제어(망이 혼잡하면 송신 속도를 낮춤), 연결 지향(클라이언트–서버 간 연결 설정 필요)을 제공합니다. 시간 보장, 처리율 보장, 보안은 제공하지 않습니다. UDP는 비신뢰적 전송이며 신뢰성, 흐름 제어, 혼잡 제어, 시간 보장, 처리율 보장, 보안, 연결 설정을 모두 제공하지 않습니다. 원문은 \"UDP가 존재하는 이유?\"를 묻습니다.",
    "kind": "lesson",
    "lesson": {
     "core": [
      "TCP: 신뢰성 있는 전송, 흐름 제어, 혼잡 제어, 연결 지향(connection-oriented).",
      "TCP가 제공하지 않는 것: 시간 보장, 처리율 보장, 보안.",
      "UDP: 비신뢰적 전송.",
      "UDP가 제공하지 않는 것: 신뢰성, 흐름 제어, 혼잡 제어, 시간 보장, 처리율 보장, 보안, 연결 설정.",
      "질문: UDP가 존재하는 이유?"
     ],
     "analogy": "TCP는 등기 우편(도착 확인, 속도 조절)이지만 \"몇 시까지 도착\"이나 \"봉인\"은 약속하지 않습니다. UDP는 일반 엽서로, 아무것도 약속하지 않는 대신 절차가 없어 가볍습니다.",
     "examples": [
      {
       "title": "흐름 제어 vs 혼잡 제어",
       "code": "흐름 제어: 받는 사람(수신측)이 감당할 속도에 맞춤\n혼잡 제어: 길(망)이 막히면 보내는 속도를 줄임",
       "lang": "",
       "codeLabel": "풀이",
       "out": "",
       "note": "",
       "error": false
      },
      {
       "title": "UDP가 존재하는 이유(교재 보충)",
       "code": "연결 설정 지연 없음, 헤더 작음, 속도 조절에 묶이지 않음\n→ 실시간 응용, DNS 질의처럼 짧은 요청에 유리",
       "lang": "",
       "codeLabel": "풀이",
       "out": "",
       "note": "원문은 질문만 던집니다. 답은 Kurose 교재 3장 내용을 요약한 보충",
       "error": false
      }
     ],
     "steps": [
      "신뢰성·흐름 제어·혼잡 제어·연결이 필요하면 TCP.",
      "그런 것 없이 가볍게 보내면 UDP.",
      "시간·처리율·보안 보장은 둘 다 제공하지 않습니다."
     ],
     "trap": [
      "TCP도 시간·처리율·보안은 보장하지 않습니다. 보안은 SSL(17쪽)로 보강합니다."
     ],
     "recap": "TCP: 신뢰성·흐름 제어·혼잡 제어·연결 지향 / UDP: 비신뢰, 아무것도 보장 안 함. 둘 다 시간·처리율·보안 미보장.",
     "source": "PDF 15쪽"
    },
    "quizzes": [
     [
      "TCP가 제공하지 않는 서비스는?",
      [
       "처리율 보장",
       "흐름 제어",
       "혼잡 제어",
       "신뢰성 있는 전송"
      ],
      "원문: 제공하지 않는 것 — 시간 보장, 처리율 보장, 보안."
     ],
     [
      "수신측이 처리할 수 있는 속도에 맞춰 송신하는 TCP 기능은?",
      [
       "흐름 제어",
       "혼잡 제어",
       "연결 설정"
      ],
      "원문: 흐름제어(flow control)."
     ],
     [
      "망이 혼잡해지면 송신측 속도를 낮추는 TCP 기능은?",
      [
       "혼잡 제어",
       "흐름 제어",
       "단편화"
      ],
      "원문: 혼잡제어(congestion control)."
     ]
    ],
    "image": "pages/dc12-15.jpg",
    "text": "인터넷 트랜스포트 프로토콜의 서비스\nTCP 서비스 :\nUDP 서비스 :\n신뢰성 있는 전송\n 흐름제어 (flow control):\n비신뢰적 전송\n 제공하지 않는 것 :\n 송수신 프로세스 간의\n수신측이 처리할 수 있는\n속도에 맞춰 송신\n 혼잡제어 (congestion\ncontrol): 망이 혼잡해지면\n송신측 속도를 낮춤\n 제공하지 않는 것 : 시간\n보장 , 처리율 보장 , 보안\n 연결지향형 (connectionoriented): 클라이언트 서버간 연결 설정 필요\n 송수신 프로세스 간의\n신뢰성 , 흐름 제어 ,\n혼잡 제어 , 시간보장 ,\n처리율 보장 , 보안 ,\n연결 설정\nQ: UDP 가 존재하는 이유 ?",
    "quiz": [
     "TCP가 제공하지 않는 서비스는?",
     [
      "처리율 보장",
      "흐름 제어",
      "혼잡 제어",
      "신뢰성 있는 전송"
     ],
     "원문: 제공하지 않는 것 — 시간 보장, 처리율 보장, 보안."
    ]
   },
   {
    "page": 16,
    "title": "인터넷 응용과 트랜스포트 프로토콜",
    "explanation": "원문 표는 응용별 애플리케이션 계층 프로토콜과 하위 트랜스포트 프로토콜을 정리합니다. 전자메일 SMTP[RFC 2821] – TCP, 원격 터미널 접속 Telnet[RFC 854] – TCP, 웹 HTTP[RFC 2616] – TCP, 파일 전송 FTP[RFC 959] – TCP, 멀티미디어 스트리밍 HTTP(예: YouTube), RTP[RFC 1889] – TCP 또는 UDP, 인터넷 전화 SIP, RTP, 사설 프로토콜(예: Skype) – TCP 또는 UDP.",
    "kind": "lesson",
    "lesson": {
     "core": [
      "전자메일: SMTP [RFC 2821] / TCP.",
      "원격터미널접속: Telnet [RFC 854] / TCP.",
      "웹: HTTP [RFC 2616] / TCP.",
      "파일전송: FTP [RFC 959] / TCP.",
      "멀티미디어 스트리밍: HTTP(예: YouTube), RTP [RFC 1889] / TCP 또는 UDP.",
      "인터넷 전화: SIP, RTP, 사설 프로토콜(예: Skype) / TCP 또는 UDP."
     ],
     "analogy": "잃어버리면 안 되는 것(메일, 웹, 파일)은 모두 TCP를 탑니다. 시간이 중요한 멀티미디어·전화는 상황에 따라 UDP도 씁니다.",
     "examples": [
      {
       "title": "표에서 규칙 찾기",
       "code": "비손실이 필요한 응용(메일, Telnet, 웹, FTP) → 모두 TCP\n손실 허용·시간 민감(스트리밍, 전화) → TCP 또는 UDP",
       "lang": "",
       "codeLabel": "풀이",
       "out": "14쪽 요구사항과 연결",
       "note": "",
       "error": false,
       "outLabel": "답"
      }
     ],
     "steps": [
      "응용을 찾습니다.",
      "애플리케이션 계층 프로토콜과 RFC 번호를 봅니다.",
      "트랜스포트 프로토콜(TCP/UDP)을 봅니다."
     ],
     "trap": [
      "YouTube 같은 스트리밍은 HTTP(그래서 TCP)를 쓸 수 있습니다. \"스트리밍 = UDP\"로만 외우면 틀립니다."
     ],
     "recap": "메일 SMTP·Telnet·웹 HTTP·FTP = TCP / 스트리밍·인터넷 전화 = TCP 또는 UDP.",
     "source": "PDF 16쪽"
    },
    "quizzes": [
     [
      "원문 표에서 웹(HTTP)의 하위 트랜스포트 프로토콜은?",
      [
       "TCP",
       "UDP",
       "TCP 또는 UDP"
      ],
      "원문: 웹 HTTP [RFC 2616] — TCP."
     ],
     [
      "원문 표에서 TCP 또는 UDP를 쓰는 응용은?",
      [
       "인터넷 전화",
       "전자메일",
       "파일전송"
      ],
      "원문: 인터넷 전화 — SIP, RTP, 사설프로토콜 — TCP 또는 UDP."
     ],
     [
      "원문 표에서 FTP의 RFC 번호는?",
      [
       "959",
       "2616",
       "854"
      ],
      "원문: FTP [RFC 959]."
     ]
    ],
    "image": "pages/dc12-16.jpg",
    "text": "인터넷 응용들과 트랜스포트 프로토콜\n응용\n전자메일\n원격터미널접속\n웹\n파일전송\n멀티미디어 스트리밍\n인터넷 전화\n애플리케이션\n계층 프로토콜\n하위 트랜스포트\n프로토콜\nSMTP [RFC 2821]\nTelnet [RFC 854]\nHTTP [RFC 2616]\nFTP [RFC 959]\nHTTP ( 예 , YouTube),\nRTP [RFC 1889]\nSIP, RTP, 사설프로토콜\n( 예 , Skype)\nTCP\nTCP\nTCP\nTCP\nTCP 또는 UDP\nTCP 또는 UDP",
    "quiz": [
     "원문 표에서 웹(HTTP)의 하위 트랜스포트 프로토콜은?",
     [
      "TCP",
      "UDP",
      "TCP 또는 UDP"
     ],
     "원문: 웹 HTTP [RFC 2616] — TCP."
    ]
   },
   {
    "page": 17,
    "title": "TCP의 보안 강화: SSL",
    "explanation": "TCP와 UDP는 암호화를 제공하지 않아 패스워드가 그대로 인터넷으로 보내집니다. SSL(secured sockets layer)은 암호화된 TCP 연결, 데이터 무결성, 종단간 인증을 제공합니다. SSL은 애플리케이션 계층에 있고, 응용은 SSL 라이브러리를 통해 TCP와 대화합니다(SSL socket API). 그러면 패스워드가 암호화되어 보내집니다. 자세한 내용은 8장입니다.",
    "kind": "lesson",
    "lesson": {
     "core": [
      "TCP & UDP: 암호화 없음 → 패스워드가 평문으로 전송.",
      "SSL: 암호화된 TCP 연결, 데이터 무결성, 종단간 인증(authentication).",
      "SSL은 애플리케이션 계층에 위치 — 응용은 SSL 라이브러리를 통해 TCP와 대화.",
      "SSL socket API → 패스워드가 암호화되어 전송.",
      "8장 참조."
     ],
     "analogy": "TCP는 내용이 보이는 투명 봉투입니다. SSL은 그 봉투 안에 잠금 상자를 넣어, 우편 시스템(TCP)은 그대로 쓰면서 내용만 숨깁니다.",
     "examples": [
      {
       "title": "계층 위치",
       "code": "응용 (예: 웹 브라우저)\n  ↓ SSL 라이브러리 (애플리케이션 계층)\n  ↓ TCP\n  ↓ IP ...\n→ 응용은 SSL socket API를 호출",
       "lang": "",
       "codeLabel": "풀이",
       "out": "",
       "note": "",
       "error": false
      }
     ],
     "steps": [
      "응용이 SSL socket API로 데이터를 보냅니다.",
      "SSL이 암호화·무결성 정보를 붙입니다.",
      "TCP가 그것을 일반 데이터처럼 전송합니다."
     ],
     "trap": [
      "SSL은 트랜스포트 계층이 아니라 애플리케이션 계층에 있습니다(원문). TCP 자체가 바뀌는 것이 아닙니다."
     ],
     "recap": "TCP/UDP는 암호화 없음 → SSL(애플리케이션 계층 라이브러리): 암호화된 TCP 연결 + 무결성 + 종단간 인증.",
     "source": "PDF 17쪽"
    },
    "quizzes": [
     [
      "원문에서 SSL이 위치하는 계층은?",
      [
       "애플리케이션 계층",
       "트랜스포트 계층",
       "네트워크 계층"
      ],
      "원문: SSL은 애플리케이션 계층에 위치함."
     ],
     [
      "SSL이 제공하는 것이 아닌 것은?",
      [
       "처리율 보장",
       "암호화된 TCP 연결",
       "데이터 무결성",
       "종단간 인증"
      ],
      "원문 SSL 항목: 암호화된 TCP 연결, 데이터 무결성, 종단간 인증."
     ]
    ],
    "image": "pages/dc12-17.jpg",
    "text": "TCP 의 보안 강화\nTCP & UDP\n 암호화 제공 없음\n 패스워드가 그대로 인터넷을\n통해 보내어짐\nSSL(secured sockets\nlayer)\n 암호화된 TCP 연결 제공\n 데이터 무결성\n 종단간 인증\n(authentication)\nSSL 은 애플리케이션\n계층에 위치함\n 응용은 SSL\n라이브러리를 통해 TCP\n와 대화\nSSL socket API\n 패스워드가 암호화되어\n인터넷으로 보내어짐\n 8 장 참조",
    "quiz": [
     "원문에서 SSL이 위치하는 계층은?",
     [
      "애플리케이션 계층",
      "트랜스포트 계층",
      "네트워크 계층"
     ],
     "원문: SSL은 애플리케이션 계층에 위치함."
    ]
   },
   {
    "page": 18,
    "title": "2장 개요 · 2.2 웹과 HTTP",
    "explanation": "차례 쪽입니다. 이제 2.2 웹과 HTTP(객체와 URL, HTTP 연결, 메시지 형식, 쿠키, 웹 캐시, 조건부 GET)를 봅니다.",
    "kind": "structure",
    "role": "목차",
    "image": "pages/dc12-18.jpg",
    "text": "Chapter 2: outline\n2.1 principles of\nnetwork\napplications\n2.2 웹과 HTTP\n2.3 electronic mail\n• SMTP, POP3, IMAP\n2.4 DNS\n2.5 P2P applications\n2.6 video streaming\nand content\ndistribution\nnetworks\n2.7 socket\nprogramming with\nUDP and TCP",
    "quiz": null
   },
   {
    "page": 19,
    "title": "웹 페이지와 URL",
    "explanation": "웹 페이지는 객체(object)들로 구성됩니다. 객체는 HTML 파일, JPEG 이미지, Java applet, 오디오 파일 등입니다. 웹 페이지는 보통 여러 참조 객체를 포함한 기본 HTML 파일이며, 각 객체는 URL로 참조합니다. 예: www.someschool.edu/someDept/pic.gif에서 www.someschool.edu는 호스트 이름, /someDept/pic.gif는 경로 이름입니다.",
    "kind": "lesson",
    "lesson": {
     "core": [
      "웹 페이지 = 객체(objects)들로 구성.",
      "객체: HTML 파일, JPEG 이미지, Java applet, 오디오 파일 등.",
      "보통 기본 HTML 파일 + 그 안에서 참조하는 객체들.",
      "각 객체는 URL로 참조: 호스트 이름 + 경로 이름."
     ],
     "analogy": "웹 페이지는 조립 설명서(기본 HTML)와 부품들(이미지 등)로 이뤄진 상자입니다. 설명서에는 부품마다 어디서 가져올지(URL)가 적혀 있습니다.",
     "examples": [
      {
       "title": "URL 나누기",
       "code": "www.someschool.edu/someDept/pic.gif\n호스트 이름: www.someschool.edu\n경로 이름:   /someDept/pic.gif",
       "lang": "",
       "codeLabel": "풀이",
       "out": "",
       "note": "",
       "error": false
      },
      {
       "title": "객체 수 세기",
       "code": "기본 HTML 1개 + JPEG 이미지 10개를 참조하는 페이지\n→ 객체 11개 (23~24쪽 예)",
       "lang": "",
       "codeLabel": "풀이",
       "out": "11개",
       "note": "",
       "error": false,
       "outLabel": "답"
      }
     ],
     "steps": [
      "기본 HTML 파일을 받습니다.",
      "HTML 안의 참조(URL)를 찾습니다.",
      "각 URL의 호스트에서 해당 경로의 객체를 받습니다."
     ],
     "trap": [
      "페이지 하나 = 객체 하나가 아닙니다. 이미지마다 별도의 객체이고 별도의 요청이 필요합니다."
     ],
     "recap": "웹 페이지 = 기본 HTML + 참조 객체들. URL = 호스트 이름 + 경로 이름.",
     "source": "PDF 19쪽"
    },
    "quizzes": [
     [
      "URL www.someschool.edu/someDept/pic.gif의 호스트 이름은?",
      [
       "www.someschool.edu",
       "/someDept/pic.gif",
       "pic.gif"
      ],
      "원문: 호스트 이름 / 경로 이름 구분."
     ],
     [
      "기본 HTML 파일이 JPEG 이미지 10개를 참조하는 페이지의 객체 수는?",
      [
       "11",
       "10",
       "1"
      ],
      "HTML 1 + JPEG 10."
     ]
    ],
    "image": "pages/dc12-19.jpg",
    "text": "웹과 HTTP\n일단 기초적인 것들부터…\n 웹페이지는 객체 (objects) 들로 구성된다 .\n 객체는 HTML 파일 , JPEG 이미지 , Java\napplet, 오디오 파일 등이다\n 웹페이지는 보통 참조 객체들이 포함된 기본\nHTML 파일이다 .\n 각 객체는 URL 로 참조한다 . 예 :\nwww.someschool.edu/someDept/pic.gif\n호스트 이름\n경로 이름",
    "quiz": [
     "URL www.someschool.edu/someDept/pic.gif의 호스트 이름은?",
     [
      "www.someschool.edu",
      "/someDept/pic.gif",
      "pic.gif"
     ],
     "원문: 호스트 이름 / 경로 이름 구분."
    ]
   },
   {
    "page": 20,
    "title": "HTTP 개요",
    "explanation": "HTTP(hypertext transfer protocol)는 웹의 애플리케이션 계층 프로토콜이며 client/server 모델을 씁니다. 클라이언트는 객체를 HTTP로 요청하고 받아 \"표시\"하는 브라우저이고, 서버는 요청에 따라 객체를 HTTP로 보내 주는 웹 서버입니다. 원문 그림: Apache 웹 서버를 실행하는 서버에 Firefox를 실행하는 PC와 Safari를 실행하는 iPhone이 HTTP request/response를 주고받습니다.",
    "kind": "lesson",
    "lesson": {
     "core": [
      "HTTP: hypertext transfer protocol — 웹의 애플리케이션 계층 프로토콜.",
      "client/server 모델.",
      "client: 객체를 요청·수신·\"표시\"하는 브라우저.",
      "server: 요청에 따라 객체를 보내는 웹 서버.",
      "그림: Apache 서버 ↔ Firefox(PC), Safari(iPhone) — HTTP request / response."
     ],
     "analogy": "브라우저는 손님, 웹 서버는 서점 직원입니다. 손님이 \"이 책 주세요(request)\" 하면 직원이 책을 건넵니다(response).",
     "examples": [
      {
       "title": "요청과 응답",
       "code": "브라우저 → 서버: HTTP request \"GET /index.html\"\n서버 → 브라우저: HTTP response \"200 OK + HTML 파일\"\n브라우저: 받은 HTML을 화면에 표시",
       "lang": "",
       "codeLabel": "풀이",
       "out": "",
       "note": "",
       "error": false
      }
     ],
     "steps": [
      "브라우저가 HTTP request를 보냅니다.",
      "웹 서버가 HTTP response로 객체를 보냅니다.",
      "브라우저가 객체를 표시합니다."
     ],
     "trap": [
      "HTTP의 클라이언트는 사람이 아니라 브라우저(프로그램)입니다."
     ],
     "recap": "HTTP = 웹의 응용 계층 프로토콜, client(브라우저 요청·표시) / server(웹 서버 응답).",
     "source": "PDF 20쪽"
    },
    "quizzes": [
     [
      "HTTP의 풀이는?",
      [
       "hypertext transfer protocol",
       "host transfer protocol",
       "hyper terminal protocol"
      ],
      "원문: HTTP: hypertext transfer protocol."
     ],
     [
      "원문 그림에서 웹 서버 소프트웨어로 든 것은?",
      [
       "Apache",
       "Firefox",
       "Safari"
      ],
      "원문: Apache 웹 서버를 실행하는 서버."
     ]
    ],
    "image": "pages/dc12-20.jpg",
    "text": "HTTP 개요\nHTTP: hypertext\ntransfer protocol\n 웹의 애플리케이션 계층\n프로토콜\n client/server 모델\n• client: 객체를\n(HTTP 프로토콜로 )\n요청하고 받고 “표시”\n하는 브라우저\n• server: 요청에 의해\n객체를 (HTTP\n프로토콜로 ) 보내주는\n웹 서버\nApache 웹 서버를\n실행하는 서버\nHT\nTP\nr\nequ\nest\nFirefox 브라우저를 H\nTTP\n실행하는 PC\nr es\npon\nse\nTP\nT\nH\nt\nes\nu\nr eq\nTP\nT\nH\ne\nns\no\np\nres\nSafari 브라우저를\n실행하는 iPhone",
    "quiz": [
     "HTTP의 풀이는?",
     [
      "hypertext transfer protocol",
      "host transfer protocol",
      "hyper terminal protocol"
     ],
     "원문: HTTP: hypertext transfer protocol."
    ]
   },
   {
    "page": 21,
    "title": "HTTP는 TCP를 쓰고 비상태(stateless)다",
    "explanation": "HTTP는 TCP를 씁니다. 클라이언트가 소켓을 만들고 서버 80번 포트에 TCP 연결을 요청하면, 서버가 수락하고, 브라우저와 웹 서버 사이에 HTTP 메시지를 교환한 뒤 TCP 연결을 닫습니다. HTTP는 \"비상태(stateless)\" 프로토콜로, 서버는 클라이언트의 과거 요청 정보를 유지하지 않습니다. 상태를 유지하는 프로토콜은 과거 이력을 관리해야 하고, 서버나 클라이언트가 다운되면 상태 정보가 일관성을 잃어 복잡합니다.",
    "kind": "lesson",
    "lesson": {
     "core": [
      "TCP 사용: 클라이언트 소켓 생성 → 서버 80번 포트로 TCP 연결 요청 → 서버 수락 → HTTP 메시지 교환 → TCP 연결 닫음.",
      "HTTP는 \"비상태(stateless)\": 서버가 클라이언트의 과거 요청 정보를 유지하지 않음.",
      "참고: 상태를 유지하는 프로토콜은 복잡 — 과거 이력 관리 필요, 다운 시 상태 일관성 문제."
     ],
     "analogy": "비상태 서버는 손님을 기억하지 않는 자판기입니다. 매번 처음 보는 손님처럼 대합니다. 손님을 기억하려면 쿠키(34쪽)라는 별도 장치를 씁니다.",
     "examples": [
      {
       "title": "비상태의 의미",
       "code": "요청 1: GET /a.html → 응답\n요청 2: GET /b.html → 응답\n서버는 요청 2를 처리할 때 요청 1을 기억하지 않음",
       "lang": "",
       "codeLabel": "풀이",
       "out": "",
       "note": "",
       "error": false
      }
     ],
     "steps": [
      "클라이언트가 TCP 연결을 엽니다(80번 포트).",
      "HTTP 요청·응답을 교환합니다.",
      "연결을 닫습니다. 서버는 이 클라이언트에 대한 상태를 남기지 않습니다."
     ],
     "trap": [
      "HTTP가 비상태라는 것은 TCP 연결이 없다는 뜻이 아닙니다. TCP 연결은 쓰지만 서버가 요청 이력을 기억하지 않는다는 뜻입니다."
     ],
     "recap": "HTTP: TCP(80번 포트) 위에서 요청·응답. 비상태 — 서버는 과거 요청을 기억하지 않음.",
     "source": "PDF 21쪽"
    },
    "quizzes": [
     [
      "HTTP가 \"비상태(stateless)\"라는 것의 의미는?",
      [
       "서버가 클라이언트의 과거 요청 정보를 유지하지 않는다",
       "TCP 연결을 쓰지 않는다",
       "응답에 상태 코드가 없다"
      ],
      "원문: 서버는 클라이언트의 과거 요청에 대한 정보를 유지하지 않는다."
     ],
     [
      "HTTP 클라이언트가 TCP 연결을 요청하는 서버 포트는?",
      [
       "80",
       "25",
       "67"
      ],
      "원문: 서버 80번 포트에 TCP 연결 요청."
     ]
    ],
    "image": "pages/dc12-21.jpg",
    "text": "HTTP 개요 (continued)\nTCP 를 사용 :\n 클라이언트가 ( 소켓을\n만들고 ) 서버 80 번\n포트에 TCP 연결 요청\n 서버는 TCP 연결 요청을\n수락\n 브라우저 (HTTP\n클라이언트 ) 와 웹서버\n(HTTP 서버 ) 사이에\nHTTP 메시지 (\n애플리케이션 계층\n프로토콜 메시지 ) 교환\n TCP 연결을 닫음\nHTTP 는 “비상태\n(stateless)”\n 서버는 클라이언트의 과거\n요청에 대한 정보를 유지하지\n않는다\n참고\n“ 상태 (state)” 를 유지하는\n프로토콜은 복잡하다 !\n 과거 이력 ( 상태 ) 관리 필요\n 서버나 클라이언트가 다운되면\n상태에 대한 정보가 일관성을\n잃게 됨",
    "quiz": [
     "HTTP가 \"비상태(stateless)\"라는 것의 의미는?",
     [
      "서버가 클라이언트의 과거 요청 정보를 유지하지 않는다",
      "TCP 연결을 쓰지 않는다",
      "응답에 상태 코드가 없다"
     ],
     "원문: 서버는 클라이언트의 과거 요청에 대한 정보를 유지하지 않는다."
    ]
   },
   {
    "page": 22,
    "title": "HTTP 연결: 비지속과 지속",
    "explanation": "비지속(non-persistent) HTTP는 한 TCP 연결로 최대 한 객체만 보내고 연결을 끊습니다. 그래서 여러 객체를 받으려면 여러 연결이 필요합니다. 지속(persistent) HTTP는 한 TCP 연결로 여러 객체를 보냅니다.",
    "kind": "lesson",
    "lesson": {
     "core": [
      "비지속연결: TCP 연결 하나에 최대 한 객체, 전송 후 연결 해제 → 여러 객체면 여러 연결.",
      "지속연결: TCP 연결 하나로 여러 객체 전송."
     ],
     "analogy": "비지속은 책 한 권 빌릴 때마다 도서관 출입증을 새로 발급받는 것, 지속은 출입증 하나로 여러 권을 빌리는 것입니다.",
     "examples": [
      {
       "title": "연결 수 비교",
       "code": "페이지: HTML 1 + 이미지 10 = 객체 11개\n비지속: TCP 연결 11번\n지속: TCP 연결 1번으로 11개",
       "lang": "",
       "codeLabel": "풀이",
       "out": "11번 vs 1번",
       "note": "",
       "error": false,
       "outLabel": "답"
      }
     ],
     "steps": [
      "객체 수를 셉니다.",
      "비지속이면 객체마다 연결을 엽니다.",
      "지속이면 한 연결을 재사용합니다."
     ],
     "trap": [
      "비지속에서 \"최대\" 한 객체입니다. 한 연결로 두 객체를 보내지 않습니다."
     ],
     "recap": "비지속 HTTP: 연결당 객체 1개 / 지속 HTTP: 연결 하나로 여러 객체.",
     "source": "PDF 22쪽"
    },
    "quizzes": [
     [
      "비지속 HTTP에서 한 TCP 연결로 보내는 객체 수는?",
      [
       "최대 1개",
       "여러 개",
       "0개"
      ],
      "원문: 한 TCP 연결을 통해 최대 한 객체만 전송."
     ],
     [
      "HTML 1개와 이미지 10개를 비지속 HTTP로 받을 때 필요한 TCP 연결 수는?",
      [
       "11",
       "1",
       "10"
      ],
      "객체마다 연결 하나."
     ]
    ],
    "image": "pages/dc12-22.jpg",
    "text": "HTTP 연결\n비지속연결 (non-persistent)\n지속연결\nHTTP(persistent)\n 한 TCP 연결을 통해 최대 HTTP\n한 객체만 전송\n 한 TCP 연결을 통해\n• 그리고 연결 해제\n객체를\n전송\n 여러 객체를 받으려면 여러 여러\n연결이\n필요하다",
    "quiz": [
     "비지속 HTTP에서 한 TCP 연결로 보내는 객체 수는?",
     [
      "최대 1개",
      "여러 개",
      "0개"
     ],
     "원문: 한 TCP 연결을 통해 최대 한 객체만 전송."
    ]
   },
   {
    "page": 23,
    "title": "비지속 HTTP 따라가기 (1)",
    "explanation": "사용자가 www.someSchool.edu/someDepartment/home.index를 입력하면(문자열과 10개의 jpeg 이미지 참조 포함): 1a. HTTP 클라이언트가 www.someSchool.edu의 80번 포트 HTTP 서버에 TCP 연결을 요청합니다. 1b. 서버는 80번 포트에서 기다리다 연결을 수락하고 클라이언트에 알립니다. 2. 클라이언트가 TCP 소켓으로 HTTP 요청 메시지(URL 포함)를 보내 someDepartment/home.index 객체가 필요함을 알립니다. 3. 서버는 요청을 받고 응답 메시지에 객체를 담아 소켓으로 보냅니다.",
    "kind": "lesson",
    "lesson": {
     "core": [
      "1a. 클라이언트 → 서버 80번 포트: TCP 연결 요청.",
      "1b. 서버: 80번 포트에서 대기, 연결 수락, 클라이언트에 알림.",
      "2. 클라이언트: TCP 소켓으로 HTTP 요청(URL 포함) — someDepartment/home.index 필요.",
      "3. 서버: 응답 메시지에 객체를 담아 전송.",
      "페이지에는 문자열과 10개 jpeg 이미지 참조가 있음."
     ],
     "analogy": "가게에 전화 연결(1a·1b) → \"메뉴판 주세요\"(2) → 메뉴판 전달(3) 순서입니다.",
     "examples": [
      {
       "title": "메시지 순서",
       "code": "1a  클라이언트 → 서버 : TCP 연결 요청 (포트 80)\n1b  서버 → 클라이언트 : 연결 수락\n2   클라이언트 → 서버 : HTTP 요청 GET /someDepartment/home.index\n3   서버 → 클라이언트 : HTTP 응답 (home.index 객체)",
       "lang": "",
       "codeLabel": "풀이",
       "out": "",
       "note": "",
       "error": false
      }
     ],
     "steps": [
      "TCP 연결을 먼저 엽니다.",
      "그 연결로 HTTP 요청을 보냅니다.",
      "서버가 객체를 담은 응답을 보냅니다."
     ],
     "trap": [
      "HTTP 요청은 TCP 연결이 열린 뒤에 보냅니다. 연결 없이 요청부터 보내지 않습니다."
     ],
     "recap": "비지속 HTTP 1~3단계: TCP 연결(1a·1b) → HTTP 요청(2) → 객체를 담은 응답(3).",
     "source": "PDF 23쪽"
    },
    "quizzes": [
     [
      "비지속 HTTP 예에서 가장 먼저 일어나는 일은?",
      [
       "클라이언트가 서버 80번 포트에 TCP 연결 요청",
       "서버가 jpeg 이미지 전송",
       "클라이언트가 HTML 해석"
      ],
      "원문 1a."
     ],
     [
      "HTTP 요청 메시지에 포함되어 필요한 객체를 알려 주는 것은?",
      [
       "URL",
       "TTL",
       "포트 번호만"
      ],
      "원문 2: HTTP 요청 메시지(URL 포함)."
     ]
    ],
    "image": "pages/dc12-23.jpg",
    "text": "비지속연결 HTTP\n사용자가 다음 URL 을 입력하면 :\nwww.someSchool.edu/someDepartment/home.index\n1a. HTTP 클라이언트는\nwww.someSchool.edu\n호스트의 80 번 포트의 HTTP\n서버에 대해 TCP 연결을\n요청함\n시간\n2. HTTP 클라이언트는 TCP\n소켓을 통해 HTTP 요청\n메시지 (URL 포함 ) 를 보낸\n다 . 이 메시지는 클라이언트가\nsomeDepartment/home.ind\nex 라는 객체를 필요로 함을\n알려준다 .\n( 문자열과 10 개의\nJpeg 이미지에\n대한 참조가 있음 )\n1b. www.someSchool.edu\n호스트의 HTTP 서버는 80 번\n포트에서 TCP 연결을\n기다린다 . 연결을 “수락하고”\n클라이언트에 알림\n3. HTTP 서버는 요청 메시지를\n받고 , 응답 메시지에 요청된\n객체를 담아서 소켓으로 보낸\n다.",
    "quiz": [
     "비지속 HTTP 예에서 가장 먼저 일어나는 일은?",
     [
      "클라이언트가 서버 80번 포트에 TCP 연결 요청",
      "서버가 jpeg 이미지 전송",
      "클라이언트가 HTML 해석"
     ],
     "원문 1a."
    ]
   },
   {
    "page": 24,
    "title": "비지속 HTTP 따라가기 (2)",
    "explanation": "4. HTTP 서버가 TCP 연결을 닫습니다. 5. HTTP 클라이언트는 html 파일이 담긴 응답을 받아 표시하고, html을 해석해 10개의 jpeg 이미지가 참조됨을 알게 됩니다. 6. 1~5 과정이 10개의 jpeg 객체 각각에 대해 수행됩니다.",
    "kind": "lesson",
    "lesson": {
     "core": [
      "4. 서버가 TCP 연결을 닫음.",
      "5. 클라이언트가 응답(html)을 받아 표시, 해석해 10개 jpeg 참조를 발견.",
      "6. 1~5 과정을 jpeg 10개 각각에 대해 반복."
     ],
     "analogy": "메뉴판을 받고 전화를 끊은 뒤, 메뉴판에 사진 10장이 있다는 걸 알고 사진마다 다시 전화를 거는 셈입니다.",
     "examples": [
      {
       "title": "총 연결 수",
       "code": "home.index: 연결 1번\njpeg 10개: 연결 10번\n합계: TCP 연결 11번 (비지속)",
       "lang": "",
       "codeLabel": "풀이",
       "out": "11번",
       "note": "",
       "error": false,
       "outLabel": "답"
      }
     ],
     "steps": [
      "서버가 응답 후 연결을 닫습니다.",
      "클라이언트가 HTML을 해석해 참조 객체를 찾습니다.",
      "참조 객체마다 1~5를 반복합니다."
     ],
     "trap": [
      "연결을 닫는 쪽은 원문에서 서버입니다(4. HTTP 서버는 TCP 연결을 닫는다)."
     ],
     "recap": "비지속 HTTP 4~6단계: 서버가 연결 닫음 → HTML 해석 → 참조 객체마다 처음부터 반복.",
     "source": "PDF 24쪽"
    },
    "quizzes": [
     [
      "비지속 HTTP 예에서 TCP 연결을 닫는 쪽은?",
      [
       "HTTP 서버",
       "HTTP 클라이언트",
       "라우터"
      ],
      "원문 4: HTTP 서버는 TCP 연결을 닫는다."
     ],
     [
      "원문 예에서 1~5 과정이 반복되는 횟수(jpeg 객체에 대해)는?",
      [
       "10번",
       "1번",
       "11번"
      ],
      "원문 6: 1-5 과정이 10개의 jpeg 객체에 대해 각각 수행."
     ]
    ],
    "image": "pages/dc12-24.jpg",
    "text": "비지속연결 HTTP (cont.)\n5. HTTP 클라이언트는 html 파일이\n4. HTTP 서버는 TCP 연결을\n닫는다 .\n포함된 응답 메시지를 받아서\nhtml 을 표시한다 . html 파일을\n해석하여 10 개의 jpeg 이미지가\n참조됨을 알게 된다 .\n시간\n6. 1-5 과정이 10 개의 jpeg\n객체에 대해 각각 수행된다 .",
    "quiz": [
     "비지속 HTTP 예에서 TCP 연결을 닫는 쪽은?",
     [
      "HTTP 서버",
      "HTTP 클라이언트",
      "라우터"
     ],
     "원문 4: HTTP 서버는 TCP 연결을 닫는다."
    ]
   },
   {
    "page": 25,
    "title": "비지속 HTTP 응답시간",
    "explanation": "RTT(round-trip time)는 작은 패킷이 클라이언트에서 서버까지 갔다가 돌아오는 시간입니다. 비지속 HTTP 응답시간은 TCP 연결 설정에 RTT 하나, HTTP 요청을 보내고 응답의 처음 몇 바이트가 돌아오는 데 RTT 하나, 그리고 파일 전송 시간입니다. 그래서 비지속 HTTP 응답시간 = 2RTT + 파일 전송 시간입니다.",
    "kind": "lesson",
    "lesson": {
     "core": [
      "RTT: 작은 패킷이 클라이언트 → 서버 → 클라이언트로 왕복하는 시간.",
      "TCP 연결 설정: 1 RTT.",
      "HTTP 요청 + 응답의 처음 몇 바이트: 1 RTT.",
      "+ 파일 전송 시간.",
      "비지속 HTTP 응답시간 = 2RTT + 파일 전송 시간."
     ],
     "analogy": "전화를 걸어 연결되기까지 한 번 왕복, \"메뉴판 주세요\"–\"네, 보냅니다\"에 또 한 번 왕복, 그다음 메뉴판을 읽어 주는 시간이 듭니다.",
     "examples": [
      {
       "title": "객체 하나",
       "code": "RTT = 100 ms, 파일 전송 시간 = 20 ms\n응답시간 = 2 × 100 + 20 = 220 ms",
       "lang": "",
       "codeLabel": "풀이",
       "out": "220 ms",
       "note": "",
       "error": false,
       "outLabel": "답"
      },
      {
       "title": "객체 11개(비지속, 하나씩 순서대로)",
       "code": "객체당 2 RTT + 전송\n11 × (2 × 100 + 전송 시간) → 전송 시간을 무시하면 약 2,200 ms",
       "lang": "",
       "codeLabel": "풀이",
       "out": "약 2.2 s",
       "note": "병렬 연결 없이 하나씩 받는다고 가정한 계산 예",
       "error": false,
       "outLabel": "답"
      }
     ],
     "steps": [
      "TCP 연결 설정에 RTT 1개를 더합니다.",
      "요청–응답 첫 바이트에 RTT 1개를 더합니다.",
      "파일 전송 시간을 더합니다."
     ],
     "trap": [
      "비지속 HTTP는 객체마다 2RTT가 듭니다. 객체가 많으면 RTT가 쌓여 느려집니다(26쪽 지속 연결의 이유)."
     ],
     "recap": "비지속 HTTP 응답시간 = 2RTT(연결 1 + 요청·응답 1) + 파일 전송 시간.",
     "source": "PDF 25쪽"
    },
    "quizzes": [
     [
      "비지속 HTTP의 객체 하나 응답시간은?",
      [
       "2RTT + 파일 전송 시간",
       "RTT + 파일 전송 시간",
       "3RTT"
      ],
      "원문: 비지속연결 HTTP 응답시간 = 2RTT + 파일 전송 시간."
     ],
     [
      "RTT 50 ms, 파일 전송 시간 10 ms일 때 비지속 HTTP 응답시간은?",
      [
       "110 ms",
       "60 ms",
       "160 ms"
      ],
      "2 × 50 + 10 = 110 ms."
     ],
     [
      "RTT의 정의는?",
      [
       "작은 패킷이 클라이언트에서 서버까지 갔다가 돌아오는 시간",
       "파일 전체를 보내는 시간",
       "TCP 연결을 끊는 시간"
      ],
      "원문 정의입니다."
     ]
    ],
    "image": "pages/dc12-25.jpg",
    "text": "비지속연결 HTTP: 응답시간 (response\ntime)\nRTT (round-trip time): 작은\n패킷이 클라이언트에서\n서버까지 갔다가 돌아오는\n데에 걸리는 시간\nTCP 연결\nHTTP 응답시간 :\n TCP 연결 설립에 RTT 걸림 설립\nRTT\n HTTP 요청과 HTTP\n파일\n응답의 처음 몇바이트가\n요청\n돌아오는 데에 RTT 만큼\nRTT\n걸림\n파일\n 파일 전송 시간\n수신\n 비지속연결 HTTP 응답시간\n= 2RTT+ 파일 전송 시간\n클라이언트의\n시간\n파일전송\n시간\n서버의\n시간",
    "quiz": [
     "비지속 HTTP의 객체 하나 응답시간은?",
     [
      "2RTT + 파일 전송 시간",
      "RTT + 파일 전송 시간",
      "3RTT"
     ],
     "원문: 비지속연결 HTTP 응답시간 = 2RTT + 파일 전송 시간."
    ]
   },
   {
    "page": 26,
    "title": "지속 연결(persistent) HTTP",
    "explanation": "비지속 HTTP는 객체당 2 RTT가 필요하고, TCP 연결마다 OS 부담이 생기며, 그래서 브라우저는 참조 객체를 가져오려고 TCP 연결 여러 개를 병렬로 엽니다. 지속 HTTP에서는 서버가 응답을 보낸 뒤에도 연결을 닫지 않고, 같은 클라이언트–서버 사이의 이후 HTTP 메시지는 이 연결로 보냅니다. 클라이언트는 참조 객체를 발견하면 바로 요청하므로, 모든 참조 객체에 대해 RTT 정도만 필요합니다.",
    "kind": "lesson",
    "lesson": {
     "core": [
      "비지속 HTTP: 객체당 2 RTT / 연결마다 OS 과부하 / 브라우저가 TCP 연결을 병렬로 여럿 엶.",
      "지속 HTTP: 서버가 응답 후에도 연결 유지.",
      "이후 메시지는 같은 연결로 전송.",
      "클라이언트는 참조 객체를 발견하면 바로 요청 → 모든 참조 객체에 대해 RTT 정도만 필요."
     ],
     "analogy": "출입증을 매번 새로 발급받는 대신 하나로 계속 드나들면, 발급 대기 시간(연결 설정 RTT)이 한 번만 듭니다.",
     "examples": [
      {
       "title": "객체 11개 비교(RTT = 100 ms, 전송 시간 무시)",
       "code": "비지속(하나씩): 11 × 2 RTT = 22 RTT = 2.2 s\n지속: 연결 1 RTT + HTML 요청 1 RTT + 이미지 10개를 바로 요청 → 약 1 RTT\n   ≈ 3 RTT = 0.3 s",
       "lang": "",
       "codeLabel": "풀이",
       "out": "2.2 s vs 약 0.3 s",
       "note": "지속 연결에서 참조 객체를 한꺼번에 요청한다고 가정한 계산 예",
       "error": false,
       "outLabel": "답"
      }
     ],
     "steps": [
      "연결을 한 번만 엽니다.",
      "기본 HTML을 받습니다.",
      "참조 객체들을 같은 연결로 곧바로 요청합니다."
     ],
     "trap": [
      "원문의 \"모든 참조 객체들에 대해 RTT 정도만 필요\"는 객체마다 2RTT씩 들지 않는다는 뜻입니다."
     ],
     "recap": "지속 HTTP: 연결 유지·재사용 → 객체마다 2RTT가 아니라 전체에 RTT 정도. 비지속은 OS 부담·병렬 연결.",
     "source": "PDF 26쪽"
    },
    "quizzes": [
     [
      "지속 HTTP에서 서버는 응답을 보낸 뒤?",
      [
       "연결을 닫지 않는다",
       "즉시 연결을 닫는다",
       "새 포트로 다시 연결한다"
      ],
      "원문: 서버는 응답을 보내고도 연결을 닫지 않는다."
     ],
     [
      "비지속 HTTP의 단점으로 원문이 든 것이 아닌 것은?",
      [
       "서버가 상태를 기억해야 한다",
       "객체당 2 RTT 필요",
       "각 TCP 연결에 따른 OS 과부하"
      ],
      "HTTP는 어느 방식이든 비상태입니다."
     ],
     [
      "비지속 HTTP에서 브라우저가 지연을 줄이려고 하는 일은?",
      [
       "TCP 연결 여러 개를 병렬로 연다",
       "UDP로 바꾼다",
       "RTT를 0으로 만든다"
      ],
      "원문: 브라우저는 TCP 연결 여러 개를 병렬적으로 열 수 있다."
     ]
    ],
    "image": "pages/dc12-26.jpg",
    "text": "지속연결 (Persistent) HTTP\n비지속연결 HTTP 는 :\n 객체당 2 RTT 필요\n 각 TCP 연결에 따른 OS\n의 과부하\n 브라우저는 참조된\n객체들을 가져오기 위해\nTCP 연결 여러 개를\n병렬적으로 열 수 있다 .\n지속연결 HTTP:\n 서버는 응답을 보내고도\n연결을 닫지 않는다 .\n 같은 클라이언트 / 서버\n사이의 이후의 HTTP\n메시지들은 이 연결을 통해\n전송한다\n 클라이언트는 참조된\n객체를 발견하면 바로\n요청한다\n 모든 참조 객체들에 대해\nRTT 정도만 필요",
    "quiz": [
     "지속 HTTP에서 서버는 응답을 보낸 뒤?",
     [
      "연결을 닫지 않는다",
      "즉시 연결을 닫는다",
      "새 포트로 다시 연결한다"
     ],
     "원문: 서버는 응답을 보내고도 연결을 닫지 않는다."
    ]
   },
   {
    "page": 27,
    "title": "HTTP 요청 메시지",
    "explanation": "HTTP 메시지는 요청(request)과 응답(response) 두 종류이며, 사람이 읽을 수 있는 ASCII 형식입니다. 요청 메시지 예: 요청 라인 \"GET /index.html HTTP/1.1\\r\\n\"(GET, POST, HEAD 명령), 그 뒤 헤더 라인들(Host: www-net.cs.umass.edu, User-Agent: Firefox/3.6.10, Accept, Accept-Language, Accept-Encoding, Accept-Charset, Keep-Alive: 115, Connection: keep-alive). 줄 시작에 carriage return(\\r)과 line feed(\\n)만 오면 헤더 라인의 끝입니다.",
    "kind": "lesson",
    "lesson": {
     "core": [
      "HTTP 메시지 두 종류: 요청(request), 응답(response).",
      "ASCII — 사람이 읽을 수 있는 형식.",
      "요청 라인: GET /index.html HTTP/1.1\\r\\n (방식: GET, POST, HEAD).",
      "헤더 라인: Host, User-Agent, Accept, Accept-Language, Accept-Encoding, Accept-Charset, Keep-Alive, Connection.",
      "빈 줄(\\r\\n)이 헤더 라인의 끝."
     ],
     "analogy": "주문서 첫 줄은 \"무엇을 어떤 방식으로\"(요청 라인), 그 아래는 배송지·선호 사항(헤더), 빈 줄로 끝을 표시합니다.",
     "examples": [
      {
       "title": "요청 라인 나누기",
       "code": "GET /index.html HTTP/1.1\n방식: GET\nURL: /index.html\n버전: HTTP/1.1",
       "lang": "",
       "codeLabel": "풀이",
       "out": "",
       "note": "",
       "error": false
      },
      {
       "title": "헤더 몇 줄의 뜻",
       "code": "Host: www-net.cs.umass.edu  → 요청 대상 호스트\nUser-Agent: Firefox/3.6.10  → 브라우저 종류\nConnection: keep-alive      → 지속 연결 희망",
       "lang": "",
       "codeLabel": "풀이",
       "out": "",
       "note": "헤더 의미 설명은 교재 보충",
       "error": false
      }
     ],
     "steps": [
      "첫 줄(요청 라인)에서 방식·URL·버전을 읽습니다.",
      "이어지는 헤더 라인을 읽습니다.",
      "빈 줄이 나오면 헤더가 끝납니다."
     ],
     "trap": [
      "cr(\\r)은 carriage return, lf(\\n)은 line feed입니다. 각 줄 끝과 헤더 끝 빈 줄에 쓰입니다."
     ],
     "recap": "HTTP 요청 = 요청 라인(방식 URL 버전) + 헤더 라인들 + 빈 줄(\\r\\n). ASCII.",
     "source": "PDF 27쪽"
    },
    "quizzes": [
     [
      "원문 요청 메시지 \"GET /index.html HTTP/1.1\"에서 방식은?",
      [
       "GET",
       "/index.html",
       "HTTP/1.1"
      ],
      "요청 라인: 방식 sp URL sp 버전."
     ],
     [
      "HTTP 헤더 라인의 끝을 나타내는 것은?",
      [
       "줄 시작에 오는 carriage return, line feed(빈 줄)",
       "마침표",
       "Host 헤더"
      ],
      "원문: 라인 시작 위치에 carriage return, line feed가 오면 헤더라인의 끝."
     ],
     [
      "HTTP 메시지의 형식은?",
      [
       "ASCII (사람이 읽을 수 있음)",
       "이진 압축 형식",
       "암호화된 형식"
      ],
      "원문: ASCII (사람이 읽을 수 있는 포맷임)."
     ]
    ],
    "image": "pages/dc12-27.jpg",
    "text": "HTTP 요청 메시지\n 두 종류의 HTTP 메시지 : 요청 (request), 응답\n(response)\n HTTP 요청 메시지 :\n• ASCII ( 사람이 읽을 수 있는 포맷임 )\ncarriage return 문자\nline-feed 문자\n요청라인 (request line)\n(GET, POST,\nGET /index.html HTTP/1.1\\r\\n\nHost: www-net.cs.umass.edu\\r\\n\nHEAD 명령 )\nUser-Agent: Firefox/3.6.10\\r\\n\n헤더라인Accept: text/html,application/xhtml+xml\\r\\n\n(header lines)Accept-Language: en-us,en;q=0.5\\r\\n\nAccept-Encoding: gzip,deflate\\r\\n\nAccept-Charset: ISO-8859-1,utf-8;q=0.7\\r\\n\n라인 시작 위치에\nKeep-Alive: 115\\r\\n\ncarriage return,\nline feed 가 오면 Connection: keep-alive\\r\\n\n\\r\\n\n헤더라인의 끝임\n* Check out the online interactive exercises for more\nexamples: http://gaia.cs.umass.edu/kurose_ross/interactive/",
    "quiz": [
     "원문 요청 메시지 \"GET /index.html HTTP/1.1\"에서 방식은?",
     [
      "GET",
      "/index.html",
      "HTTP/1.1"
     ],
     "요청 라인: 방식 sp URL sp 버전."
    ]
   },
   {
    "page": 28,
    "title": "HTTP 요청 메시지의 일반 형식",
    "explanation": "요청 라인은 \"방식 sp URL sp 버전 cr lf\"입니다(sp = 공백). 헤더 라인은 \"헤더 필드 이름: 값 cr lf\"의 반복이고, 빈 줄(cr lf) 뒤에 개체 몸체(entity body)가 옵니다. 몸체는 POST에서 사용합니다.",
    "kind": "lesson",
    "lesson": {
     "core": [
      "요청 라인: 방식 | sp | URL | sp | 버전 | cr | lf.",
      "헤더 라인: 헤더 필드 이름 | 값 | cr | lf (여러 줄).",
      "빈 줄: cr | lf.",
      "개체 몸체(entity body): POST에서 사용."
     ],
     "analogy": "주문서 양식: 첫 줄 \"주문 방식 / 상품 / 양식 버전\", 아래 \"항목: 값\" 줄들, 빈 줄, 그리고 필요하면 첨부 서류(몸체).",
     "examples": [
      {
       "title": "POST 요청 예(보충)",
       "code": "POST /search HTTP/1.1\\r\\n\nHost: www.somesite.com\\r\\n\n\\r\\n\nanimal=monkeys&food=banana   ← 개체 몸체",
       "lang": "",
       "codeLabel": "풀이",
       "out": "",
       "note": "형식을 보여 주는 보충 예",
       "error": false
      }
     ],
     "steps": [
      "요청 라인을 씁니다.",
      "헤더 라인을 씁니다.",
      "빈 줄을 넣습니다.",
      "POST라면 몸체에 데이터를 넣습니다."
     ],
     "trap": [
      "GET 요청은 보통 몸체가 비어 있습니다. 몸체는 POST에서 씁니다(원문)."
     ],
     "recap": "요청 형식: [방식 sp URL sp 버전 crlf] [헤더 이름: 값 crlf]* [crlf] [몸체(POST)].",
     "source": "PDF 28쪽"
    },
    "quizzes": [
     [
      "HTTP 요청에서 개체 몸체(entity body)를 사용하는 방식은?",
      [
       "POST",
       "GET",
       "HEAD"
      ],
      "원문: 몸체(POST에서 사용)."
     ],
     [
      "요청 라인의 순서로 옳은 것은?",
      [
       "방식 → URL → 버전",
       "URL → 방식 → 버전",
       "버전 → 방식 → URL"
      ],
      "원문: 방식 sp URL sp 버전 cr lf."
     ]
    ],
    "image": "pages/dc12-28.jpg",
    "text": "HTTP 요청 메시지 : 일반 포맷\n방식\nsp\n헤더 필드 이름\nURL\nsp\n버전\n값\ncr\n~\n~\n헤더 필드 이름\ncr\n값\ncr\nlf\n요청 라인\nlf\n~\n~\n~\n~\ncr\n헤더 라인\nlf\nlf\n개체 몸체 (entity body)\n~\n~\n몸체\n(POST 에서 사용 )",
    "quiz": [
     "HTTP 요청에서 개체 몸체(entity body)를 사용하는 방식은?",
     [
      "POST",
      "GET",
      "HEAD"
     ],
     "원문: 몸체(POST에서 사용)."
    ]
   },
   {
    "page": 29,
    "title": "서식 입력 업로드: POST와 URL 방식",
    "explanation": "웹 페이지에는 종종 서식 입력이 있습니다. POST 방식은 입력을 개체 몸체로 서버에 올립니다. URL 방식은 GET을 쓰며 입력을 요청 라인의 URL 필드로 올립니다. 예: www.somesite.com/animalsearch?monkeys&banana.",
    "kind": "lesson",
    "lesson": {
     "core": [
      "POST 방식: 서식 입력을 개체 몸체로 업로드.",
      "URL 방식: GET 사용, 입력을 요청 라인의 URL 필드로 업로드.",
      "예: www.somesite.com/animalsearch?monkeys&banana."
     ],
     "analogy": "POST는 입력 내용을 봉투 안(몸체)에 넣어 보내는 것, URL 방식은 봉투 겉면 주소(URL)에 적어 보내는 것입니다.",
     "examples": [
      {
       "title": "같은 입력, 두 방식",
       "code": "URL 방식(GET):\n  GET /animalsearch?monkeys&banana HTTP/1.1\nPOST 방식:\n  POST /animalsearch HTTP/1.1 ... (빈 줄) monkeys&banana",
       "lang": "",
       "codeLabel": "풀이",
       "out": "",
       "note": "POST 몸체 형식은 보충 예",
       "error": false
      }
     ],
     "steps": [
      "입력이 URL의 ? 뒤에 붙으면 URL 방식(GET).",
      "입력이 빈 줄 뒤 몸체에 있으면 POST."
     ],
     "trap": [
      "URL 방식은 입력이 URL에 그대로 보이므로 주소창·기록에 남을 수 있습니다(교재 보충)."
     ],
     "recap": "서식 입력: POST(몸체) 또는 URL 방식(GET, URL에 ?로 붙임).",
     "source": "PDF 29쪽"
    },
    "quizzes": [
     [
      "URL 방식으로 서식 입력을 올릴 때 쓰는 HTTP 방식은?",
      [
       "GET",
       "POST",
       "DELETE"
      ],
      "원문: URL 방식 — GET 방식을 사용한다."
     ],
     [
      "www.somesite.com/animalsearch?monkeys&banana에서 입력값이 담긴 곳은?",
      [
       "요청 라인의 URL 필드",
       "개체 몸체",
       "Host 헤더"
      ],
      "원문: 입력은 요청라인의 URL 필드를 통해 업로드."
     ]
    ],
    "image": "pages/dc12-29.jpg",
    "text": "서식 입력의 업로드\nPOST 방식 :\n 웹페이지에는 종종 서식\n입력이 포함되어 있다 .\n 입력은 개체 몸체를 통해\n서버로 업로드된다 .\nURL 방식 :\n GET 방식을 사용한다\n 입력은 요청라인의 URL\n필드를 통해 업로드된다 :\nwww.somesite.com/animalsearch?monkeys&banana",
    "quiz": [
     "URL 방식으로 서식 입력을 올릴 때 쓰는 HTTP 방식은?",
     [
      "GET",
      "POST",
      "DELETE"
     ],
     "원문: URL 방식 — GET 방식을 사용한다."
    ]
   },
   {
    "page": 30,
    "title": "HTTP 방식의 종류",
    "explanation": "HTTP/1.0의 방식은 GET, POST, HEAD입니다. HEAD는 요청한 객체를 응답에서 빼도록 합니다. HTTP/1.1은 GET, POST, HEAD에 더해 PUT(객체 몸체의 파일을 URL 필드에 지정한 경로에 업로드)과 DELETE(URL 필드에 지정한 파일을 지움)를 둡니다.",
    "kind": "lesson",
    "lesson": {
     "core": [
      "HTTP/1.0: GET, POST, HEAD.",
      "HEAD: 요청된 객체를 응답에서 제외(헤더만 받음).",
      "HTTP/1.1: GET, POST, HEAD + PUT, DELETE.",
      "PUT: 객체 몸체의 파일을 URL 필드의 경로에 업로드.",
      "DELETE: URL 필드에 지정된 파일 삭제."
     ],
     "analogy": "HEAD는 \"상품은 말고 상품 정보 라벨만 보여 주세요\", PUT은 \"이 파일을 이 자리에 올려 주세요\", DELETE는 \"이 파일을 지워 주세요\"입니다.",
     "examples": [
      {
       "title": "방식 고르기",
       "code": "페이지 받기 → GET\n객체 내용 없이 헤더만 확인 → HEAD\n서버에 파일 올리기(경로 지정) → PUT\n서버 파일 삭제 → DELETE",
       "lang": "",
       "codeLabel": "풀이",
       "out": "",
       "note": "",
       "error": false
      }
     ],
     "steps": [
      "원하는 동작을 정합니다.",
      "HTTP 버전에서 그 방식이 지원되는지 확인합니다(PUT·DELETE는 1.1)."
     ],
     "trap": [
      "PUT과 DELETE는 HTTP/1.1에서 추가된 방식입니다. HTTP/1.0에는 없습니다."
     ],
     "recap": "HTTP/1.0: GET·POST·HEAD(객체 제외) / HTTP/1.1: + PUT(업로드)·DELETE(삭제).",
     "source": "PDF 30쪽"
    },
    "quizzes": [
     [
      "요청한 객체를 응답에서 제외하도록 하는 방식은?",
      [
       "HEAD",
       "GET",
       "PUT"
      ],
      "원문: HEAD — 요청된 객체는 응답에서 제외하도록 함."
     ],
     [
      "HTTP/1.1에서 추가된 방식은?",
      [
       "PUT, DELETE",
       "GET, POST",
       "HEAD"
      ],
      "원문: HTTP/1.1 — GET, POST, HEAD, PUT, DELETE."
     ],
     [
      "URL 필드에 지정된 파일을 지우는 방식은?",
      [
       "DELETE",
       "HEAD",
       "POST"
      ],
      "원문: DELETE — URL 필드에 지정된 파일을 지움."
     ]
    ],
    "image": "pages/dc12-30.jpg",
    "text": "방식의 종류\nHTTP/1.0:\n GET\n POST\n HEAD\n• 요청된 객체는\n응답에서 제외하도록\n함\nHTTP/1.1:\n GET, POST, HEAD\n PUT\n• 객체 몸체의 파일을\nURL 필드에 지정한\n경로에 업로드함\n DELETE\n• URL 필드에 지정된\n파일을 지움",
    "quiz": [
     "요청한 객체를 응답에서 제외하도록 하는 방식은?",
     [
      "HEAD",
      "GET",
      "PUT"
     ],
     "원문: HEAD — 요청된 객체는 응답에서 제외하도록 함."
    ]
   },
   {
    "page": 31,
    "title": "HTTP 응답 메시지",
    "explanation": "HTTP 응답은 상태 라인(프로토콜, 상태 코드, 상태 문장), 헤더 라인들, 빈 줄, 데이터(예: 요청된 HTML 파일)로 이루어집니다. 원문 예: \"HTTP/1.1 200 OK\", Date, Server: Apache/2.0.52 (CentOS), Last-Modified, ETag, Accept-Ranges: bytes, Content-Length: 2652, Keep-Alive: timeout=10, max=100, Connection: Keep-Alive, Content-Type: text/html; charset=ISO-8859-1, 그 뒤 data.",
    "kind": "lesson",
    "lesson": {
     "core": [
      "상태 라인: 프로토콜 | 상태 코드 | 상태 문장 — 예: HTTP/1.1 200 OK.",
      "헤더 라인: Date, Server, Last-Modified, ETag, Accept-Ranges, Content-Length, Keep-Alive, Connection, Content-Type.",
      "빈 줄 뒤 데이터(요청된 HTML 파일 등)."
     ],
     "analogy": "택배 송장 첫 줄 \"배송 성공(200 OK)\", 아래에 보낸 날짜·업체·무게(Content-Length)·내용물 종류(Content-Type), 그다음 상자 내용물(데이터).",
     "examples": [
      {
       "title": "헤더 읽기",
       "code": "Content-Length: 2652  → 데이터 2652바이트\nContent-Type: text/html → HTML 문서\nLast-Modified: Tue, 30 Oct 2007 → 객체 마지막 수정 시각(43쪽 조건부 GET과 연결)",
       "lang": "",
       "codeLabel": "풀이",
       "out": "",
       "note": "",
       "error": false
      }
     ],
     "steps": [
      "상태 라인에서 성공 여부(상태 코드)를 봅니다.",
      "헤더에서 길이·형식·수정 시각을 봅니다.",
      "빈 줄 뒤 데이터를 읽습니다."
     ],
     "trap": [
      "응답의 첫 줄은 요청 라인이 아니라 상태 라인입니다(버전이 맨 앞)."
     ],
     "recap": "HTTP 응답 = 상태 라인(버전 코드 문장) + 헤더(Date, Server, Content-Length, Content-Type…) + 빈 줄 + 데이터.",
     "source": "PDF 31쪽"
    },
    "quizzes": [
     [
      "원문 응답 예의 상태 라인은?",
      [
       "HTTP/1.1 200 OK",
       "GET /index.html HTTP/1.1",
       "Content-Length: 2652"
      ],
      "원문: 상태라인(프로토콜, 상태코드, 상태문장)."
     ],
     [
      "원문 응답에서 데이터 길이를 알려 주는 헤더는?",
      [
       "Content-Length",
       "Content-Type",
       "ETag"
      ],
      "Content-Length: 2652."
     ]
    ],
    "image": "pages/dc12-31.jpg",
    "text": "HTTP 응답 메시지\n상태라인 (status line)\n( 프로토콜 , 상태코드 , 상태문장 )\n헤더라인\n(header lines)\n데이터 ,\n예 : 요청된\nHTML 파일\nHTTP/1.1 200 OK\\r\\n\nDate: Sun, 26 Sep 2010 20:09:20 GMT\\r\\n\nServer: Apache/2.0.52 (CentOS)\\r\\n\nLast-Modified: Tue, 30 Oct 2007 17:00:02\nGMT\\r\\n\nETag: \"17dc6-a5c-bf716880\"\\r\\n\nAccept-Ranges: bytes\\r\\n\nContent-Length: 2652\\r\\n\nKeep-Alive: timeout=10, max=100\\r\\n\nConnection: Keep-Alive\\r\\n\nContent-Type: text/html; charset=ISO-8859-1\\\nr\\n\n\\r\\n\ndata data data data data ...\n* Check out the online interactive exercises for more\nexamples: http://gaia.cs.umass.edu/kurose_ross/interactive/",
    "quiz": [
     "원문 응답 예의 상태 라인은?",
     [
      "HTTP/1.1 200 OK",
      "GET /index.html HTTP/1.1",
      "Content-Length: 2652"
     ],
     "원문: 상태라인(프로토콜, 상태코드, 상태문장)."
    ]
   },
   {
    "page": 32,
    "title": "HTTP 응답 상태 코드",
    "explanation": "상태 코드는 서버가 보내는 응답 메시지의 첫 줄에 표시됩니다. 예: 200 OK(요청 성공, 요청한 객체가 뒤에 옴), 301 Moved Permanently(객체가 이동, 새 위치는 Location:에 표시), 400 Bad Request(서버가 요청을 이해할 수 없음), 404 Not Found(요청한 문서가 서버에 없음), 505 HTTP Version Not Supported.",
    "kind": "lesson",
    "lesson": {
     "core": [
      "200 OK: 요청 성공, 요청한 객체가 이 메시지 뒤에.",
      "301 Moved Permanently: 객체가 이동, 새 위치는 Location: 헤더에.",
      "400 Bad Request: 서버가 요청을 이해할 수 없음.",
      "404 Not Found: 요청한 문서가 서버에 없음.",
      "505 HTTP Version Not Supported."
     ],
     "analogy": "200은 \"여기 있어요\", 301은 \"이사 갔어요, 새 주소는…\", 400은 \"무슨 말인지 모르겠어요\", 404는 \"그런 문서 없어요\", 505는 \"그 버전 말투는 못 알아들어요\"입니다.",
     "examples": [
      {
       "title": "상황 → 코드",
       "code": "정상 페이지 → 200\n주소가 바뀐 페이지 → 301 + Location: 새 주소\n오타로 없는 파일 요청 → 404\n요청 형식이 깨짐 → 400",
       "lang": "",
       "codeLabel": "풀이",
       "out": "",
       "note": "",
       "error": false
      }
     ],
     "steps": [
      "응답 첫 줄의 숫자를 봅니다.",
      "2xx 성공, 3xx 이동, 4xx 클라이언트 요청 문제, 5xx 서버 쪽 문제로 나눕니다(교재 보충)."
     ],
     "trap": [
      "301에서 새 위치는 응답 헤더 Location:에 들어 있습니다."
     ],
     "recap": "상태 코드: 200 OK, 301 Moved Permanently(Location:), 400 Bad Request, 404 Not Found, 505 Version Not Supported.",
     "source": "PDF 32쪽"
    },
    "quizzes": [
     [
      "요청한 문서가 서버에 없을 때의 상태 코드는?",
      [
       "404",
       "400",
       "301"
      ],
      "원문: 404 Not Found."
     ],
     [
      "301 Moved Permanently 응답에서 새 위치가 표시되는 헤더는?",
      [
       "Location:",
       "Host:",
       "Content-Type:"
      ],
      "원문: 새 위치는 이 메시지 뒤에 표시되어 있다(Location:)."
     ],
     [
      "서버가 요청을 이해할 수 없을 때의 상태 코드는?",
      [
       "400",
       "404",
       "505"
      ],
      "원문: 400 Bad Request."
     ]
    ],
    "image": "pages/dc12-32.jpg",
    "text": "HTTP 응답의 상태 코드\n 상태 코드가 서버에서 클라이언트로의 응답 메시지\n첫번째 줄에 표시된다 .\n 코드의 예 :\n200 OK\n• 요청이 성공했고 , 요청된 객체가 이 메시지 뒤에 보내진다\n301 Moved Permanently\n• 요청된 객체가 이동되었고 , 새 위치는 이 메시지 뒤에 표시되어\n있다 (Location:)\n400 Bad Request\n• 서버가 요청을 이해할 수 없다\n404 Not Found\n• 요청한 문서가 서버에 없다\n505 HTTP Version Not Supported",
    "quiz": [
     "요청한 문서가 서버에 없을 때의 상태 코드는?",
     [
      "404",
      "400",
      "301"
     ],
     "원문: 404 Not Found."
    ]
   },
   {
    "page": 33,
    "title": "HTTP 직접 시도해 보기",
    "explanation": "1. telnet gaia.cs.umass.edu 80으로 웹 서버 80번 포트(HTTP 기본 포트)에 TCP 연결을 엽니다. 입력하는 것은 그 포트로 보내집니다. 2. GET 요청을 입력합니다: \"GET /kurose_ross/interactive/index.php HTTP/1.1\", \"Host: gaia.cs.umass.edu\", 그리고 Enter를 두 번 눌러 최소한의(그러나 완전한) GET 요청을 보냅니다. 3. 서버의 응답 메시지를 봅니다(또는 Wireshark로 캡처).",
    "kind": "lesson",
    "lesson": {
     "core": [
      "1. telnet gaia.cs.umass.edu 80 — 80번 포트에 TCP 연결.",
      "2. GET /kurose_ross/interactive/index.php HTTP/1.1 + Host: gaia.cs.umass.edu + Enter 두 번.",
      "3. 서버 응답 확인(또는 Wireshark)."
     ],
     "analogy": "HTTP가 사람이 읽을 수 있는 글자(ASCII)라서, 브라우저 없이도 키보드로 직접 주문서를 써 보낼 수 있습니다.",
     "examples": [
      {
       "title": "입력 순서",
       "code": "$ telnet gaia.cs.umass.edu 80\nGET /kurose_ross/interactive/index.php HTTP/1.1\nHost: gaia.cs.umass.edu\n(Enter)\n(Enter)  ← 빈 줄 = 헤더 끝\n→ HTTP/1.1 200 OK ... 응답 표시",
       "lang": "",
       "codeLabel": "풀이",
       "out": "",
       "note": "",
       "error": false
      }
     ],
     "steps": [
      "telnet으로 80번 포트에 TCP 연결을 엽니다.",
      "요청 라인과 Host 헤더를 입력합니다.",
      "빈 줄(Enter 두 번)로 요청을 끝냅니다.",
      "응답을 읽습니다."
     ],
     "trap": [
      "Enter를 두 번 누르는 이유는 빈 줄이 헤더의 끝이기 때문입니다(27쪽)."
     ],
     "recap": "telnet 호스트 80 → GET 요청 라인 + Host 헤더 + 빈 줄 → 서버 응답 확인.",
     "source": "PDF 33쪽"
    },
    "quizzes": [
     [
      "원문에서 HTTP 서버에 직접 접속할 때 쓰는 명령은?",
      [
       "telnet gaia.cs.umass.edu 80",
       "ping gaia.cs.umass.edu",
       "ftp gaia.cs.umass.edu"
      ],
      "원문 1단계."
     ],
     [
      "GET 요청을 입력한 뒤 Enter를 두 번 누르는 이유는?",
      [
       "빈 줄로 헤더의 끝을 알리기 위해",
       "연결을 끊기 위해",
       "포트 번호를 바꾸기 위해"
      ],
      "27쪽: 빈 줄(\\r\\n)이 헤더 라인의 끝."
     ]
    ],
    "image": "pages/dc12-33.jpg",
    "text": "직접 HTTP ( 클라이언트측 ) 시도해 보기\n1. Telnet 을 이용해 원하는 웹서버에 접속 :\ntelnet gaia.cs.umass.edu 80\ngaia.cs.umass.edu 호스트의\n80 번 포트 (HTTP 디폴트 포트 ) 에\nTCP 연결을 설립한다 .\n타이핑하는 것은 gaia.cs.umass.edu 의\n80 번 포트로 보내어진다 .\n2. GET HTTP 요청을 타이핑 :\nGET /kurose_ross/interactive/index.php HTTP/1.1\nHost: gaia.cs.umass.edu\n이것을 타이핑하면 ( 마지막에\nEnter 를 두번 입력 ), 이 최소한의\n( 그러나 완전한 ) GET 요청을\nHTTP 서버로 보내게 된다 .\n3. HTTP 서버가 보내주는 응답 메시지를 보자 !\n(or use Wireshark to look at captured HTTP request/response)",
    "quiz": [
     "원문에서 HTTP 서버에 직접 접속할 때 쓰는 명령은?",
     [
      "telnet gaia.cs.umass.edu 80",
      "ping gaia.cs.umass.edu",
      "ftp gaia.cs.umass.edu"
     ],
     "원문 1단계."
    ]
   },
   {
    "page": 34,
    "title": "쿠키(cookies)",
    "explanation": "많은 웹사이트가 쿠키를 씁니다. 쿠키의 네 요소: 1) HTTP 응답 메시지의 쿠키 헤더 라인(set-cookie), 2) 다음 HTTP 요청 메시지의 쿠키 헤더 라인(cookie), 3) 사용자 호스트에 저장된 쿠키 파일(브라우저가 관리), 4) 웹사이트 백엔드 데이터베이스. 예: Susan이 PC로 특정 전자상거래 사이트에 처음 접속하면, 첫 HTTP 요청이 도착할 때 웹사이트가 고유 ID와 그 ID에 대한 백엔드 데이터베이스 항목을 만듭니다.",
    "kind": "lesson",
    "lesson": {
     "core": [
      "① HTTP 응답의 쿠키 헤더 라인(set-cookie).",
      "② 다음 HTTP 요청의 쿠키 헤더 라인(cookie).",
      "③ 사용자 호스트의 쿠키 파일(브라우저 관리).",
      "④ 웹사이트 백엔드 데이터베이스.",
      "예: Susan의 첫 접속 → 사이트가 고유 ID + 백엔드 DB 항목 생성."
     ],
     "analogy": "비상태 자판기(HTTP)에 손님 번호표(쿠키)를 도입한 것입니다. 처음 온 손님에게 번호표를 주고(set-cookie), 다음에 번호표를 보여 주면(cookie) 장부(DB)에서 기록을 찾습니다.",
     "examples": [
      {
       "title": "네 요소 짝짓기",
       "code": "서버 → 브라우저: set-cookie: 1678       (①)\n브라우저: 쿠키 파일에 \"amazon 1678\" 저장 (③)\n브라우저 → 서버: cookie: 1678           (②)\n서버: DB에서 1678 기록 조회             (④)",
       "lang": "",
       "codeLabel": "풀이",
       "out": "",
       "note": "",
       "error": false
      }
     ],
     "steps": [
      "첫 요청이 오면 서버가 고유 ID를 만듭니다.",
      "응답의 set-cookie로 ID를 보냅니다.",
      "브라우저가 쿠키 파일에 저장합니다.",
      "이후 요청마다 cookie 헤더로 ID를 보내고, 서버는 DB에서 찾습니다."
     ],
     "trap": [
      "쿠키는 HTTP를 상태 있는 프로토콜로 바꾸는 것이 아닙니다. HTTP는 여전히 비상태이고, 쿠키 헤더로 상태 정보를 실어 나르는 것입니다."
     ],
     "recap": "쿠키 4요소: 응답의 set-cookie, 요청의 cookie, 브라우저의 쿠키 파일, 사이트 백엔드 DB.",
     "source": "PDF 34쪽"
    },
    "quizzes": [
     [
      "쿠키의 네 요소가 아닌 것은?",
      [
       "라우터의 포워딩 테이블",
       "HTTP 응답의 쿠키 헤더 라인",
       "사용자 호스트의 쿠키 파일",
       "웹사이트 백엔드 데이터베이스"
      ],
      "원문 네 가지 요소에 포워딩 테이블은 없습니다."
     ],
     [
      "사용자 호스트의 쿠키 파일을 관리하는 것은?",
      [
       "브라우저",
       "웹 서버",
       "DNS 서버"
      ],
      "원문: 사용자 호스트에 저장된 쿠키 파일(브라우저가 관리)."
     ]
    ],
    "image": "pages/dc12-34.jpg",
    "text": "사용자 - 서버 상태 : 쿠키\n(cookies)\n많은 웹사이트에서 쿠키를\n사용한다\n네 가지 요소 :\n1) HTTP 응답 메시지의\n쿠키 헤더 라인\n2) 다음 HTTP 요청\n메시지의 쿠키 헤더\n라인\n3) 사용자 호스트에\n저장된 쿠키 파일 (\n브라우저가 관리 )\n4) 웹사이트 백엔드의\n데이터베이스\n예:\n Susan 은 항상 PC 에서\n인터넷에 접속한다\n 특정 전자상거래 사이트에\n처음으로 접속한다\n 최초의 HTTP 요청이\n도착하면 , 웹사이트는\n다음을 생성한다 :\n• 고유 ID\n• 이 ID 에 대한 백엔드\n데이터베이스의 엔트리",
    "quiz": [
     "쿠키의 네 요소가 아닌 것은?",
     [
      "라우터의 포워딩 테이블",
      "HTTP 응답의 쿠키 헤더 라인",
      "사용자 호스트의 쿠키 파일",
      "웹사이트 백엔드 데이터베이스"
     ],
     "원문 네 가지 요소에 포워딩 테이블은 없습니다."
    ]
   },
   {
    "page": 35,
    "title": "쿠키로 상태 유지하기",
    "explanation": "원문 그림: 클라이언트의 쿠키 파일에는 이미 \"ebay 8734\"가 있습니다. Amazon에 처음 일반 HTTP 요청을 보내면 Amazon 서버가 사용자 ID 1678을 만들고 백엔드 DB에 항목을 생성한 뒤, 응답에 \"set-cookie: 1678\"을 넣습니다. 쿠키 파일은 \"ebay 8734, amazon 1678\"이 됩니다. 이후 요청에는 \"cookie: 1678\"이 붙고, 서버는 DB에 접속해 쿠키에 해당하는 동작을 합니다. 1주일 후에도 같은 쿠키로 같은 동작을 합니다.",
    "kind": "lesson",
    "lesson": {
     "core": [
      "초기 쿠키 파일: ebay 8734.",
      "Amazon 첫 요청 → 서버가 ID 1678 생성, 백엔드 DB 항목 생성 → 응답에 set-cookie: 1678.",
      "쿠키 파일: ebay 8734, amazon 1678.",
      "다음 요청: cookie: 1678 → 서버가 DB 접속 → 쿠키에 해당하는 동작.",
      "1주일 후: 같은 cookie: 1678로 같은 사용자로 인식."
     ],
     "analogy": "가게마다 다른 회원 번호(ebay 8734, amazon 1678)를 지갑(쿠키 파일)에 넣어 두고, 그 가게에 갈 때 해당 번호를 내미는 것입니다.",
     "examples": [
      {
       "title": "메시지 흐름",
       "code": "요청 1: (cookie 없음) → 응답: set-cookie: 1678\n요청 2: cookie: 1678 → 서버: 1678의 장바구니·추천 정보 사용\n1주일 후 요청: cookie: 1678 → 같은 사용자로 인식",
       "lang": "",
       "codeLabel": "풀이",
       "out": "",
       "note": "",
       "error": false
      }
     ],
     "steps": [
      "첫 방문 응답에서 set-cookie를 받습니다.",
      "브라우저가 사이트별로 쿠키를 저장합니다.",
      "같은 사이트에 요청할 때 해당 cookie를 보냅니다."
     ],
     "trap": [
      "Amazon에 보낼 때는 amazon의 쿠키(1678)만 보냅니다. ebay 쿠키(8734)는 ebay에 보낼 때 씁니다."
     ],
     "recap": "쿠키 흐름: 첫 응답 set-cookie: ID → 쿠키 파일 저장 → 이후 요청 cookie: ID → 서버가 DB로 사용자 식별.",
     "source": "PDF 35쪽"
    },
    "quizzes": [
     [
      "원문 그림에서 Amazon 서버가 만든 사용자 ID는?",
      [
       "1678",
       "8734",
       "80"
      ],
      "원문: Amazon 서버가 사용자를 위해 ID 1678 생성."
     ],
     [
      "서버가 쿠키 ID를 처음 알려 줄 때 쓰는 응답 헤더는?",
      [
       "set-cookie",
       "cookie",
       "Location"
      ],
      "원문: set-cookie: 1678."
     ]
    ],
    "image": "pages/dc12-35.jpg",
    "text": "쿠키 : “ 상태”를 유지한다 (cont.)\nclient\nebay 8734\n쿠키 파일\nebay 8734\namazon 1678\nserver\n일반적 http 요청 메시지\n일반적 http 응답\nset-cookie: 1678\n일반적 http 요청 메시지\ncookie: 1678\n일반적 http 응답 메시지\nAmazon 서버가\n사용자를 위해\nID 1678 생성\n쿠키에\n해당하는\n동작\n1 주일 후 :\nebay 8734\namazon 1678\n일반적 http 요청 메시지\ncookie: 1678\n일반적 http 응답 메시지\n백엔드\n엔트리\n데이터베이스\n생성\n접속\n접속\n쿠키에\n해당하는\n동작",
    "quiz": [
     "원문 그림에서 Amazon 서버가 만든 사용자 ID는?",
     [
      "1678",
      "8734",
      "80"
     ],
     "원문: Amazon 서버가 사용자를 위해 ID 1678 생성."
    ]
   },
   {
    "page": 36,
    "title": "쿠키의 용도와 사생활",
    "explanation": "쿠키의 용도: 권한 확인, 쇼핑카트, 추천, 사용자 세션 상태(웹 기반 전자메일). 쿠키와 사생활 침해: 쿠키를 통해 웹사이트는 사용자 정보를 많이 수집할 수 있고 개인 정보를 제3자에게 팔 수도 있습니다. \"상태\"를 유지하는 방법은 프로토콜 양단이 여러 트랜잭션에 걸쳐 상태를 유지하는 것과, 쿠키처럼 HTTP 메시지로 상태를 전달하는 것이 있습니다.",
    "kind": "lesson",
    "lesson": {
     "core": [
      "용도: 권한 확인, 쇼핑카트, 추천, 사용자 세션 상태(웹 메일).",
      "사생활: 웹사이트가 사용자 정보를 많이 수집 가능, 제3자에게 팔 수도 있음.",
      "상태 유지 방법 ① 프로토콜 양단이 여러 트랜잭션에 걸쳐 송수신측 상태 유지.",
      "상태 유지 방법 ② 쿠키 — HTTP 메시지로 상태 전달."
     ],
     "analogy": "회원 번호 덕분에 장바구니가 유지되고 추천도 받지만, 가게가 내 구매 기록을 모아 다른 곳에 넘길 수도 있습니다.",
     "examples": [
      {
       "title": "용도별 예",
       "code": "로그인 상태 유지 → 권한 확인 / 세션 상태\n장바구니 담기 → 쇼핑카트\n\"이 상품을 본 사람이 산 상품\" → 추천",
       "lang": "",
       "codeLabel": "풀이",
       "out": "",
       "note": "",
       "error": false
      }
     ],
     "steps": [
      "쿠키가 해결하는 문제(비상태 HTTP에서 사용자 구분)를 떠올립니다.",
      "용도 네 가지를 정리합니다.",
      "사생활 문제를 함께 기억합니다."
     ],
     "trap": [
      "쿠키는 편리함과 사생활 침해 가능성을 함께 가집니다(원문 \"참고\")."
     ],
     "recap": "쿠키 용도: 권한·장바구니·추천·세션. 단점: 정보 수집·제3자 판매 우려.",
     "source": "PDF 36쪽"
    },
    "quizzes": [
     [
      "원문이 든 쿠키의 용도가 아닌 것은?",
      [
       "IP 주소 할당",
       "권한 확인",
       "쇼핑카트",
       "추천"
      ],
      "원문 용도: 권한 확인, 쇼핑카트, 추천, 사용자 세션 상태."
     ],
     [
      "원문에서 쿠키와 관련해 지적한 문제는?",
      [
       "사생활 침해(정보 수집, 제3자 판매)",
       "라우터 과부하",
       "DNS 캐시 오염"
      ],
      "원문: 쿠키와 사생활 침해."
     ]
    ],
    "image": "pages/dc12-36.jpg",
    "text": "쿠키 (cont.)\n쿠키의 용도 :\n 권한 확인\n 쇼핑카트\n 추천\n 사용자 세션 상태 ( 웹\n기반의 전자메일 )\n쿠키와 사생활 침해 :\n참고\n 쿠키를 통해 웹사이트는\n사용자 정보를 많이\n수집할 수 있다\n 개인 정보를 제 3 자에게\n팔 수도 있다 .\n“ 상태”를 유지하는 방법 :\n 프로토콜의 양단 : 다수의 트랜잭션에\n걸쳐서 송수신측에 상태를 유지함\n 쿠키 : http 메시지를 통해 상태 전달",
    "quiz": [
     "원문이 든 쿠키의 용도가 아닌 것은?",
     [
      "IP 주소 할당",
      "권한 확인",
      "쇼핑카트",
      "추천"
     ],
     "원문 용도: 권한 확인, 쇼핑카트, 추천, 사용자 세션 상태."
    ]
   },
   {
    "page": 37,
    "title": "웹 캐시(proxy server)",
    "explanation": "웹 캐시의 목표는 기점 서버(origin server)의 개입 없이 클라이언트의 요구를 처리하는 것입니다. 브라우저가 캐시를 쓰도록 설정하면 모든 HTTP 요청을 캐시로 보냅니다. 캐시에 객체가 있으면 그것을 보내고, 없으면 캐시가 기점 서버에 객체를 요청해 받은 뒤 클라이언트에 돌려줍니다.",
    "kind": "lesson",
    "lesson": {
     "core": [
      "목표: 기점 서버 개입 없이 클라이언트 요구 서비스.",
      "브라우저가 캐시를 사용하도록 설정 → 모든 HTTP 요청을 캐시로.",
      "캐시에 객체 있음 → 바로 전송.",
      "없음 → 캐시가 기점 서버에 요청 → 받은 객체를 클라이언트에 전달(그리고 보관)."
     ],
     "analogy": "동네 도서관(캐시)에 책이 있으면 바로 빌리고, 없으면 도서관이 본관(기점 서버)에서 가져와 빌려주면서 한 권 비치해 둡니다.",
     "examples": [
      {
       "title": "두 경우",
       "code": "적중(hit): 브라우저 → 캐시 → (보관된 객체) → 브라우저\n실패(miss): 브라우저 → 캐시 → 기점 서버 → 캐시 → 브라우저",
       "lang": "",
       "codeLabel": "풀이",
       "out": "",
       "note": "",
       "error": false
      }
     ],
     "steps": [
      "브라우저가 캐시에 요청합니다.",
      "캐시에 있으면 바로 응답합니다.",
      "없으면 기점 서버에서 받아 응답합니다."
     ],
     "trap": [
      "웹 캐시는 브라우저 안의 캐시가 아니라 네트워크에 있는 proxy server입니다(원문 제목)."
     ],
     "recap": "웹 캐시(proxy): 있으면 바로, 없으면 기점 서버에서 받아 전달.",
     "source": "PDF 37쪽"
    },
    "quizzes": [
     [
      "웹 캐시에 요청한 객체가 없을 때 캐시가 하는 일은?",
      [
       "기점 서버에 객체를 요청하고 받아서 클라이언트에 돌려준다",
       "404를 보낸다",
       "클라이언트에게 기점 서버로 직접 가라고 한다"
      ],
      "원문: 없으면 캐시가 기점서버에 객체를 요청하고, 그것을 클라이언트에 돌려줌."
     ],
     [
      "웹 캐시의 다른 이름은?",
      [
       "proxy server",
       "origin server",
       "DNS server"
      ],
      "원문 제목: 웹 캐시(Web caches, proxy server)."
     ]
    ],
    "image": "pages/dc12-37.jpg",
    "text": "웹 캐시 (Web caches, proxy\nserver)\n목표 : 기점서버의 개입 없이 클라이언트의 요구를 서비스\n 브라우저가 캐시를\n사용하도록 설정\n 브라우저는 모든 HTTP\n요청을 캐시로 보냄\n• 캐시에 객체가 있으면 :\n그걸 전송\n• 없으면 캐시가\n기점서버에 객체를\n요청하고 , 그것을\n클라이언트에 돌려줌\nHT\nTP\nr\n웹 캐시\n(proxy server)\nequ\nest\nesp\nons\ne\nt\ns\nue\nq\ne\ne\nPr\nns\nT\no\nT\np\nH\nes\nr\nTP\nT\nH\nH\nclient TTP\nr\nclient\nst\ne\nu\nr eq\nP\nT\nse\nn\no\nHT\np\n기점서버\nr es\nP\nT\n(origin\nHT\nServer)\norigin\nserver",
    "quiz": [
     "웹 캐시에 요청한 객체가 없을 때 캐시가 하는 일은?",
     [
      "기점 서버에 객체를 요청하고 받아서 클라이언트에 돌려준다",
      "404를 보낸다",
      "클라이언트에게 기점 서버로 직접 가라고 한다"
     ],
     "원문: 없으면 캐시가 기점서버에 객체를 요청하고, 그것을 클라이언트에 돌려줌."
    ]
   },
   {
    "page": 38,
    "title": "웹 캐시의 역할과 사용 이유",
    "explanation": "캐시는 서버와 클라이언트 역할을 동시에 합니다. 원래 요청한 클라이언트에게는 서버이고, 기점 서버에게는 클라이언트입니다. 캐시는 주로 ISP(대학, 기업, 가정 ISP)가 설치합니다. 사용 이유는 클라이언트 요청의 응답 시간 감소, 기관 접속 링크의 트래픽 감소, 그리고 인터넷에 캐시가 많이 쓰여 \"가난한\" 콘텐츠 제공자도 효과적으로 전달할 수 있다는 점입니다(P2P 파일 공유도 비슷).",
    "kind": "lesson",
    "lesson": {
     "core": [
      "캐시 = 클라이언트에게는 서버, 기점 서버에게는 클라이언트.",
      "주로 ISP가 설치(대학, 기업, 가정 ISP).",
      "이유 ① 응답 시간 감소.",
      "이유 ② 기관 접속 링크 트래픽 감소.",
      "이유 ③ \"가난한\" 콘텐츠 제공자의 효과적 전달(P2P 파일 공유와 비슷)."
     ],
     "analogy": "동네 도서관은 주민에게는 책을 빌려주는 곳(서버), 본관에게는 책을 빌리는 손님(클라이언트)입니다.",
     "examples": [
      {
       "title": "역할 전환",
       "code": "브라우저 ──요청──▶ 캐시   (캐시 = 서버 역할)\n캐시 ──요청──▶ 기점 서버 (캐시 = 클라이언트 역할)",
       "lang": "",
       "codeLabel": "풀이",
       "out": "",
       "note": "",
       "error": false
      }
     ],
     "steps": [
      "캐시가 누구와 통신하는지에 따라 역할을 정합니다.",
      "사용 이유를 지연·트래픽·콘텐츠 제공자 관점으로 정리합니다."
     ],
     "trap": [
      "캐시는 보통 콘텐츠 제공자가 아니라 ISP(대학·기업·가정 ISP)가 설치합니다(원문)."
     ],
     "recap": "웹 캐시: 서버이자 클라이언트, ISP가 설치. 이유: 응답 시간↓, 접속 링크 트래픽↓, 작은 제공자도 효율적 전달.",
     "source": "PDF 38쪽"
    },
    "quizzes": [
     [
      "웹 캐시가 기점 서버에 대해 하는 역할은?",
      [
       "클라이언트",
       "서버",
       "DNS 리졸버"
      ],
      "원문: 기점 서버에게는 클라이언트."
     ],
     [
      "원문이 든 웹 캐시 사용 이유가 아닌 것은?",
      [
       "기점 서버의 IP 주소를 숨기기 위해",
       "클라이언트 요청에 대한 응답 시간 감소",
       "기관 접속 링크의 트래픽 감소"
      ],
      "원문 이유: 응답 시간 감소, 접속 링크 트래픽 감소, 가난한 콘텐츠 제공자 지원."
     ]
    ],
    "image": "pages/dc12-38.jpg",
    "text": "웹 캐시 (cont.)\n 캐시는 서버와\n클라이언트 역할을\n동시에 수행\n• 원래 요청한\n클라이언트에게는 서버\n• 기점 서버에게는\n클라이언트\n 캐시는 주로 ISP 에\n의해 설치된다 . ( 대\n학 , 기업 , 가정 ISP)\n웹 캐시 사용 이유 ?\n 클라이언트 요청에 대한\n응답 시간 감소\n 기관 접속 링크의 트래픽\n감소\n 인터넷에서 캐시가 많이\n사용됨 : “ 가난한”\n컨텐츠 제공자가\n효과적으로 전달할 수\n있도록 (P2P 파일\n공유도 비슷함 )",
    "quiz": [
     "웹 캐시가 기점 서버에 대해 하는 역할은?",
     [
      "클라이언트",
      "서버",
      "DNS 리졸버"
     ],
     "원문: 기점 서버에게는 클라이언트."
    ]
   },
   {
    "page": 39,
    "title": "웹 캐시 예: 캐시가 없을 때",
    "explanation": "가정: 평균 객체 크기 1 Mbits, 브라우저의 기점 서버 요청률 15/sec, 평균 데이터율 15 Mbps, 기관 라우터에서 기점 서버까지 RTT 2 sec, 접속 링크 속도 15 Mbps, 기관 LAN 100 Mbps. 결과: LAN 사용률 15%, 접속 링크 사용률 100%(문제!), 총 지연 = 인터넷 지연 + 접속 지연 + LAN 지연 = 2 sec + minutes + usecs.",
    "kind": "lesson",
    "lesson": {
     "core": [
      "가정: 객체 1 Mbits, 요청률 15/sec → 데이터율 15 Mbps.",
      "RTT(기관 라우터 ↔ 기점 서버): 2 sec.",
      "접속 링크 15 Mbps, LAN 100 Mbps.",
      "LAN 사용률 = 15/100 = 15%.",
      "접속 링크 사용률 = 15/15 = 100% → problem!",
      "총 지연 = 2 sec + minutes + usecs (접속 링크 큐잉 지연이 분 단위)."
     ],
     "analogy": "15차선 분량의 차가 15차선 다리(접속 링크)에 몰리면 다리 사용률이 100%가 되어 끝없이 밀립니다(1장 트래픽 강도 La/R ≈ 1).",
     "examples": [
      {
       "title": "사용률 계산",
       "code": "데이터율 = 15 요청/s × 1 Mbit = 15 Mbps\nLAN 사용률 = 15 / 100 = 0.15 (15%)\n접속 링크 사용률 = 15 / 15 = 1 (100%)\n→ 트래픽 강도 ≈ 1 → 큐잉 지연이 매우 커짐(분 단위)",
       "lang": "",
       "codeLabel": "풀이",
       "out": "LAN 15%, 접속 링크 100%",
       "note": "",
       "error": false,
       "outLabel": "답"
      }
     ],
     "steps": [
      "데이터율 = 요청률 × 객체 크기.",
      "각 링크의 사용률 = 데이터율 / 링크 속도.",
      "사용률이 1에 가까운 링크에서 지연이 폭증합니다."
     ],
     "trap": [
      "문제는 LAN(15%)이 아니라 접속 링크(100%)입니다."
     ],
     "recap": "캐시 없음: 데이터율 15 Mbps → LAN 15%, 접속 링크 100% → 총 지연 2 s + 분 단위.",
     "source": "PDF 39쪽"
    },
    "quizzes": [
     [
      "원문 예에서 접속 링크 사용률은?",
      [
       "100%",
       "15%",
       "60%"
      ],
      "15 Mbps / 15 Mbps = 100%."
     ],
     [
      "원문 예에서 LAN 사용률은?",
      [
       "15%",
       "100%",
       "1.5%"
      ],
      "15 Mbps / 100 Mbps = 15%."
     ],
     [
      "원문 예의 평균 데이터율 15 Mbps는 어떻게 나오는가?",
      [
       "요청률 15/sec × 객체 크기 1 Mbits",
       "RTT 2 sec × 7.5",
       "LAN 100 Mbps × 0.15만"
      ],
      "데이터율 = 요청률 × 객체 크기."
     ]
    ],
    "image": "pages/dc12-39.jpg",
    "text": "웹 캐시 예\n가정 :\n 평균 객체 크기 : 1Mbits\n 브라우저에서 기점 서버에 대한 평균\n요청율 :15/sec\n 평균데이터율 : 15 Mbps\n 기관 라우터에서 임의의\n기점서버까지 RTT: 2 sec\n 접속 링크 속도 : 15 Mbps\npublic\nInternet\n15 Mbps\n접속 링크\n결과 :\n LAN 사용률 : 15% problem!\n 접속 링크 사용률 = 100%\n 총 지연시간 = 인터넷 지연 +\n접속지연 + LAN 지연\n= 2 sec + minutes + usecs\norigin\nservers\ninstitutional\nnetwork\n100 Mbps LAN",
    "quiz": [
     "원문 예에서 접속 링크 사용률은?",
     [
      "100%",
      "15%",
      "60%"
     ],
     "15 Mbps / 15 Mbps = 100%."
    ]
   },
   {
    "page": 40,
    "title": "해결책 1: 접속 링크 증설",
    "explanation": "같은 가정에서 접속 링크를 15 Mbps에서 100 Mbps로 늘리면 LAN 사용률 15%, 접속 링크 사용률 15%가 되고, 총 지연 = 2 sec + msecs + usecs로 줄어듭니다. 대신 접속 링크 증설 비용이 비쌉니다.",
    "kind": "lesson",
    "lesson": {
     "core": [
      "접속 링크 15 Mbps → 100 Mbps.",
      "LAN 사용률 15%, 접속 링크 사용률 15/100 = 15%.",
      "총 지연 = 2 sec + msecs + usecs.",
      "비용: 접속 링크 증설 비용(비싸다!)."
     ],
     "analogy": "막히는 다리를 15차선에서 100차선으로 넓히는 공사입니다. 효과는 확실하지만 공사비가 큽니다.",
     "examples": [
      {
       "title": "증설 후",
       "code": "접속 링크 사용률 = 15 / 100 = 0.15\n→ 큐잉 지연이 분 단위에서 msec 단위로 감소\n총 지연 ≈ 2 sec (인터넷 RTT가 대부분)",
       "lang": "",
       "codeLabel": "풀이",
       "out": "약 2 s",
       "note": "",
       "error": false,
       "outLabel": "답"
      }
     ],
     "steps": [
      "접속 링크 속도를 바꿉니다.",
      "사용률을 다시 계산합니다.",
      "지연 항목 중 접속 지연이 msec로 줄었는지 확인합니다."
     ],
     "trap": [
      "증설해도 인터넷 쪽 RTT 2 sec는 그대로 남습니다."
     ],
     "recap": "접속 링크 100 Mbps 증설: 사용률 15%, 지연 ≈ 2 s + msecs. 단점: 비싸다.",
     "source": "PDF 40쪽"
    },
    "quizzes": [
     [
      "접속 링크를 100 Mbps로 증설하면 접속 링크 사용률은?",
      [
       "15%",
       "100%",
       "60%"
      ],
      "15 / 100 = 15%."
     ],
     [
      "원문이 지적한 접속 링크 증설의 단점은?",
      [
       "비용이 비싸다",
       "LAN 사용률이 100%가 된다",
       "RTT가 늘어난다"
      ],
      "원문: 비용: 접속 링크 증설 비용(비싸다!)."
     ]
    ],
    "image": "pages/dc12-40.jpg",
    "text": "웹 캐시 예 : 접속링크 용량 증설\n가정 :\n 평균 객체 크기 : 1Mbits\n 브라우저에서 기점 서버에 대한 평균\n요청율 :15/sec\n 평균데이터율 : 15 Mbps\n 기관 라우터에서 임의의\n기점서버까지 RTT: 2 sec\n 접속 링크 속도 : 15 Mbps\n100\n결과 :\nMbps\n\n\n\nLAN 사용률 : 15%\n접속 링크 사용률 = 100%\n15%\n총 지연시간 = 인터넷 지연 +\n접속지연 + LAN 지연\n= 2 sec + minutes + usecs\npublic\nInternet\norigin\nservers\n15 Mbps\n100 Mbps\n접속 링크\ninstitutional\nnetwork\n100 Mbps LAN\nmsecs\n비용 : 접속 링크 증설 비용 ( 비싸다 !)",
    "quiz": [
     "접속 링크를 100 Mbps로 증설하면 접속 링크 사용률은?",
     [
      "15%",
      "100%",
      "60%"
     ],
     "15 / 100 = 15%."
    ]
   },
   {
    "page": 41,
    "title": "해결책 2: 지역 웹 캐시 설치",
    "explanation": "같은 가정(접속 링크 15 Mbps)에서 기관 네트워크에 지역 웹 캐시를 설치합니다. 비용은 웹 캐시 설치비로 싸다는 점이 장점입니다. 이때 접속 링크 사용률과 총 지연을 어떻게 계산할지 묻고, 다음 쪽에서 답합니다.",
    "kind": "lesson",
    "lesson": {
     "core": [
      "접속 링크 15 Mbps 유지 + 기관 네트워크에 local web cache 설치.",
      "비용: 웹 캐시 설치비(싸다!).",
      "질문: 접속 링크 사용률과 총 지연은? → 다음 쪽(캐시 적중률 가정)."
     ],
     "analogy": "다리를 넓히는 대신, 다리 이쪽에 창고(캐시)를 지어 자주 찾는 물건은 다리를 건너지 않게 하는 방법입니다.",
     "examples": [
      {
       "title": "무엇이 달라지나",
       "code": "캐시 적중 요청 → 기관 안에서 처리(접속 링크 사용 안 함)\n캐시 실패 요청 → 접속 링크를 거쳐 기점 서버로\n→ 접속 링크에 실리는 트래픽 = 실패 비율 × 15 Mbps",
       "lang": "",
       "codeLabel": "풀이",
       "out": "다음 쪽에서 계산",
       "note": "",
       "error": false,
       "outLabel": "답"
      }
     ],
     "steps": [
      "적중률(캐시가 처리하는 비율)을 정합니다.",
      "접속 링크로 나가는 비율 = 1 − 적중률.",
      "그 비율로 사용률과 지연을 계산합니다."
     ],
     "trap": [
      "캐시를 설치해도 접속 링크 속도는 15 Mbps 그대로입니다. 줄어드는 것은 링크에 실리는 트래픽입니다."
     ],
     "recap": "지역 캐시: 접속 링크는 그대로, 링크로 나가는 트래픽을 줄인다. 비용이 싸다.",
     "source": "PDF 41쪽"
    },
    "quizzes": [
     [
      "원문에서 지역 웹 캐시 설치의 비용 평가는?",
      [
       "싸다",
       "비싸다",
       "무료다"
      ],
      "원문: 비용: 웹 캐시 설치비(싸다!)."
     ],
     [
      "지역 캐시를 설치하면 접속 링크 속도는?",
      [
       "15 Mbps 그대로",
       "100 Mbps로 증가",
       "0이 된다"
      ],
      "원문 가정: 접속 링크 속도 15 Mbps."
     ]
    ],
    "image": "pages/dc12-41.jpg",
    "text": "웹 캐시 예 : 지역 캐시 설치\n가정 :\n 평균 객체 크기 : 1Mbits\n 브라우저에서 기점 서버에 대한 평균\n요청율 :15/sec\n 평균데이터율 : 15 Mbps\n 기관 라우터에서 임의의\n기점서버까지 RTT: 2 sec\n 접속 링크 속도 : 15 Mbps\npublic\nInternet\n15 Mbps\n접속 링크\n결과 :\n\n\n\nLAN 사용률 : 15%\n접속 링크 사용률 ?\n=\n총 지연시간? = Internet delay +\naccess delay + LAN delay\n링크\n사용률과\n지연을\n= 2 sec\n+ minutes\n+ usecs\n어떻게 계산할 것인가 ?\norigin\nservers\ninstitutional\nnetwork\n100 Mbps LAN\nlocal web\ncache\n비용 : 웹 캐시 설치비 ( 싸다 !)",
    "quiz": [
     "원문에서 지역 웹 캐시 설치의 비용 평가는?",
     [
      "싸다",
      "비싸다",
      "무료다"
     ],
     "원문: 비용: 웹 캐시 설치비(싸다!)."
    ]
   },
   {
    "page": 42,
    "title": "지역 캐시의 효과 계산",
    "explanation": "캐시 적중률을 0.4라고 가정하면, 요청의 40%는 캐시에서, 나머지 60%는 기점 서버에서 처리됩니다. 접속 링크 데이터율 = 0.6 × 15 Mbps = 9 Mbps, 사용률 = 9/15 = 0.6. 총 지연 = 0.6 × (기점 서버로부터 지연) + 0.4 × (캐시로부터 지연) = 0.6 × 2.01 + 0.4 × (~msecs) ≈ 1.2 sec. 100 Mbps 링크 증설보다 지연이 적고, 게다가 쌉니다.",
    "kind": "lesson",
    "lesson": {
     "core": [
      "가정: 캐시 적중률 0.4 → 40% 캐시, 60% 기점 서버.",
      "접속 링크 데이터율 = 0.6 × 15 Mbps = 9 Mbps.",
      "접속 링크 사용률 = 9 / 15 = 0.6.",
      "총 지연 = 0.6 × 2.01 + 0.4 × (~msecs) ≈ 1.2 secs.",
      "결론: 100 Mbps 링크 증설(≈ 2 s)보다 지연이 적고 싸다."
     ],
     "analogy": "자주 찾는 물건 40%를 창고에서 바로 내주면 다리 통행량이 60%로 줄어 정체가 풀리고, 평균 대기 시간도 짧아집니다.",
     "examples": [
      {
       "title": "원문 계산 따라가기",
       "code": "접속 링크: 0.6 × 15 = 9 Mbps → 사용률 9/15 = 0.6\n지연: 0.6 × 2.01 s + 0.4 × (수 ms) ≈ 1.206 s + 0 ≈ 1.2 s",
       "lang": "",
       "codeLabel": "풀이",
       "out": "사용률 0.6, 지연 약 1.2 s",
       "note": "",
       "error": false,
       "outLabel": "답"
      },
      {
       "title": "적중률이 0.5라면?",
       "code": "접속 링크: 0.5 × 15 = 7.5 Mbps → 사용률 0.5\n지연 ≈ 0.5 × 2.01 = 1.005 s ≈ 1.0 s",
       "lang": "",
       "codeLabel": "풀이",
       "out": "사용률 0.5, 약 1.0 s",
       "note": "적중률을 바꾼 계산 연습",
       "error": false,
       "outLabel": "답"
      }
     ],
     "steps": [
      "실패 비율 = 1 − 적중률.",
      "접속 링크 데이터율 = 실패 비율 × 전체 데이터율.",
      "사용률 = 그 데이터율 / 링크 속도.",
      "총 지연 = 실패 비율 × 기점 지연 + 적중률 × 캐시 지연."
     ],
     "trap": [
      "기점 서버 지연 2.01 s는 RTT 2 s에 접속·LAN 지연(약 0.01 s)을 더한 값입니다.",
      "캐시 쪽 지연(msecs)은 거의 0으로 보고 계산합니다."
     ],
     "recap": "적중률 0.4 → 접속 링크 9 Mbps(사용률 0.6), 총 지연 ≈ 0.6 × 2.01 ≈ 1.2 s. 증설보다 빠르고 싸다.",
     "source": "PDF 42쪽"
    },
    "quizzes": [
     [
      "캐시 적중률 0.4일 때 접속 링크 데이터율은?",
      [
       "9 Mbps",
       "6 Mbps",
       "15 Mbps"
      ],
      "0.6 × 15 = 9 Mbps."
     ],
     [
      "원문 계산에서 캐시 사용 시 총 지연은 약 얼마인가?",
      [
       "약 1.2 sec",
       "약 2 sec",
       "수 분"
      ],
      "0.6 × 2.01 + 0.4 × (~msecs) ≈ 1.2 secs."
     ],
     [
      "적중률이 0.6이라면 접속 링크 사용률은?",
      [
       "0.4",
       "0.6",
       "1.0"
      ],
      "실패 비율 0.4 × 15 = 6 Mbps → 6/15 = 0.4."
     ]
    ],
    "image": "pages/dc12-42.jpg",
    "text": "웹 캐시 예 : 지역 캐시 설치\n(cont.)\n캐시 사용시 접속 링크\n사용률과 지연 계산 :\norigin\nservers\n 캐시 적중률이 0.4 라고 가정\n• 요청의 40% 는 캐시에서 처리 ,\n나머지 60% 는 기점 서버에서\npublic\nInternet\n 접속 링크 사용률 :\n 요청의 60% 가 접속 링크를 사용함\n 접속 링크의 데이터율\n= 0.6*15 Mbps = 9 Mbps\n 사용률 = 9/15 = 0.6\n 총 지연시간\n = 0.6 * ( 기점서버로부터 지연 ) +0.4 *\n( 캐시로부터의 지연 )\n = 0.6 (2.01) + 0.4 (~msecs) = ~ 1.2\nsecs\n 100 Mbps 링크 증설시보다 적다 (\n게다가 싸다 !)\n15 Mbps\n접속 링크\ninstitutional\nnetwork\n100 Mbps LAN\nlocal web\ncache",
    "quiz": [
     "캐시 적중률 0.4일 때 접속 링크 데이터율은?",
     [
      "9 Mbps",
      "6 Mbps",
      "15 Mbps"
     ],
     "0.6 × 15 = 9 Mbps."
    ]
   },
   {
    "page": 43,
    "title": "조건부 GET",
    "explanation": "조건부 GET의 목표는 캐시의 객체가 최신이면 객체를 다시 보내지 않는 것입니다(객체 전송 지연 없음, 링크 사용률 감소). 캐시는 HTTP 요청에 캐시된 객체의 날짜를 \"If-modified-since: <date>\"로 명시합니다. 서버는 그 날짜 이후 객체가 바뀌지 않았으면 객체 없이 \"HTTP/1.0 304 Not Modified\"로 응답하고, 바뀌었으면 \"HTTP/1.0 200 OK\"와 함께 데이터를 보냅니다.",
    "kind": "lesson",
    "lesson": {
     "core": [
      "목표: 캐시의 객체가 최신이면 객체를 보내지 않음 — 전송 지연 없음, 링크 사용률 감소.",
      "캐시: 요청에 If-modified-since: <date> (캐시된 객체의 날짜).",
      "서버: <date> 이후 변화 없음 → HTTP/1.0 304 Not Modified (객체 없음).",
      "서버: <date> 이후 변화 있음 → HTTP/1.0 200 OK + <data>."
     ],
     "analogy": "도서관이 본관에 \"이 책, 지난달 판 이후로 개정됐나요?\"라고 묻고, 안 바뀌었으면 \"그대로예요(304)\"라는 짧은 답만 받습니다.",
     "examples": [
      {
       "title": "두 경우",
       "code": "요청: GET /pic.gif + If-modified-since: Wed, 9 Sep 2015\n객체가 그 뒤 안 바뀜 → 304 Not Modified (본문 없음)\n객체가 그 뒤 바뀜 → 200 OK + 새 객체",
       "lang": "",
       "codeLabel": "풀이",
       "out": "",
       "note": "날짜 값은 예",
       "error": false
      }
     ],
     "steps": [
      "캐시가 가진 객체의 날짜를 If-modified-since에 넣습니다.",
      "서버가 그 날짜 이후 수정 여부를 확인합니다.",
      "안 바뀌었으면 304(객체 없음), 바뀌었으면 200 + 객체."
     ],
     "trap": [
      "304 응답에는 객체가 없습니다. 캐시에 있는 것을 그대로 쓰라는 뜻입니다."
     ],
     "recap": "조건부 GET: If-modified-since: <date> → 변화 없으면 304 Not Modified(객체 없음), 있으면 200 OK + 데이터.",
     "source": "PDF 43쪽"
    },
    "quizzes": [
     [
      "조건부 GET에서 캐시가 요청에 넣는 헤더는?",
      [
       "If-modified-since: <date>",
       "Set-cookie: <id>",
       "Location: <url>"
      ],
      "원문: 캐시된 객체의 날짜를 HTTP 요청에 명시 — If-modified-since."
     ],
     [
      "객체가 바뀌지 않았을 때 서버의 응답은?",
      [
       "304 Not Modified",
       "200 OK + 데이터",
       "404 Not Found"
      ],
      "원문: HTTP/1.0 304 Not Modified."
     ],
     [
      "조건부 GET의 목표로 원문이 든 것은?",
      [
       "캐시의 객체가 최신이면 객체를 보내지 않는다",
       "모든 요청을 기점 서버로 보낸다",
       "쿠키를 삭제한다"
      ],
      "원문: 목표 — 캐시의 객체가 최신이면 객체를 보내지 말라."
     ]
    ],
    "image": "pages/dc12-43.jpg",
    "text": "조건부 GET\n 목표 : 캐시의 객체가\n최신이면 객체를 보내지\n말라\n• 객체 전송 지연 없음\n• 링크 사용률 감소\nserver\nclient\n 캐시 : 캐시된 객체의\n날짜를 HTTP 요청에 명시\nHTTP 요청 메시지\nIf-modified-since: <date>\nHTTP 응답\nHTTP/1.0\n304 Not Modified\n<date>\n이후에\n객체에\n변화없음\nIf-modified-since:\n<date>\n 서버 : 캐시의 객체가\n최신이면 응답에 객체를\n보내지 않음 :\nHTTP/1.0 304 Not\nModified\nHTTP 요청 메시지\nIf-modified-since: <date>\nHTTP 응답\nHTTP/1.0 200 OK\n<date>\n이후에\n객체에\n변화있음\n<data>",
    "quiz": [
     "조건부 GET에서 캐시가 요청에 넣는 헤더는?",
     [
      "If-modified-since: <date>",
      "Set-cookie: <id>",
      "Location: <url>"
     ],
     "원문: 캐시된 객체의 날짜를 HTTP 요청에 명시 — If-modified-since."
    ]
   },
   {
    "page": 44,
    "title": "2장 개요 · 2.3 전자메일",
    "explanation": "차례 쪽입니다. 이제 2.3 전자메일(SMTP, POP3, IMAP)을 봅니다.",
    "kind": "structure",
    "role": "목차",
    "image": "pages/dc12-44.jpg",
    "text": "Chapter 2: outline\n2.1 principles of\nnetwork\napplications\n2.2 Web and HTTP\n2.3 전자메일\n• SMTP, POP3, IMAP\n2.4 DNS\n2.5 P2P applications\n2.6 video streaming\nand content\ndistribution\nnetworks\n2.7 socket\nprogramming with\nUDP and TCP",
    "quiz": null
   },
   {
    "page": 45,
    "title": "전자메일의 세 요소",
    "explanation": "전자메일의 세 가지 주요 요소는 사용자 에이전트(user agent), 메일 서버, SMTP(simple mail transfer protocol)입니다. 사용자 에이전트는 \"mail reader\"라고도 하며 메시지 쓰기·편집·읽기를 합니다(예: Outlook, Thunderbird, iPhone mail client). 보낼 메시지와 받은 메시지는 서버에 저장됩니다. 그림에는 메일 서버마다 user mailbox와 outgoing message queue가 있고, 서버끼리는 SMTP로 연결됩니다.",
    "kind": "lesson",
    "lesson": {
     "core": [
      "세 요소: 사용자 에이전트, 메일 서버, SMTP.",
      "사용자 에이전트(UA) = \"mail reader\": 메시지 쓰기, 편집, 읽기 — Outlook, Thunderbird, iPhone mail client.",
      "보낼 메시지와 받은 메시지는 서버에 저장.",
      "그림: 메일 서버 = user mailbox + outgoing message queue, 서버 간 SMTP."
     ],
     "analogy": "사용자 에이전트는 편지를 쓰고 읽는 책상, 메일 서버는 동네 우체국(받은 편지함 + 보낼 편지 대기함), SMTP는 우체국끼리 편지를 옮기는 규칙입니다.",
     "examples": [
      {
       "title": "누가 누구에게",
       "code": "Alice의 UA → Alice의 메일 서버 → (SMTP) → Bob의 메일 서버 → Bob의 UA\n서버의 message queue: 아직 못 보낸 메일\n서버의 mailbox: 사용자에게 온 메일",
       "lang": "",
       "codeLabel": "풀이",
       "out": "",
       "note": "",
       "error": false
      }
     ],
     "steps": [
      "UA로 메일을 씁니다.",
      "내 메일 서버의 보낼 메시지 큐에 들어갑니다.",
      "SMTP로 상대 메일 서버에 전달합니다.",
      "상대 서버의 mailbox에 저장됩니다."
     ],
     "trap": [
      "Outlook 같은 프로그램은 메일 서버가 아니라 사용자 에이전트입니다."
     ],
     "recap": "전자메일 = 사용자 에이전트(작성·읽기) + 메일 서버(mailbox·message queue) + SMTP(서버 간 전송).",
     "source": "PDF 45쪽"
    },
    "quizzes": [
     [
      "원문이 든 전자메일의 세 가지 주요 요소가 아닌 것은?",
      [
       "DNS 서버",
       "사용자 에이전트",
       "메일 서버",
       "SMTP"
      ],
      "원문: 사용자 에이전트, 메일 서버, SMTP."
     ],
     [
      "Outlook, Thunderbird는 무엇의 예인가?",
      [
       "사용자 에이전트",
       "메일 서버",
       "메일 접속 프로토콜"
      ],
      "원문: 사용자 에이전트 — 예: Outlook, Thunderbird, iPhone mail client."
     ]
    ],
    "image": "pages/dc12-45.jpg",
    "text": "전자메일\noutgoing\nmessage queue\n세 가지 주요요소 :\n 사용자 에이전트\n 메일 서버\n SMTP (simple mail\ntransfer protocol)\n사용자 에이전트\n 별칭 “ mail reader”\n 메시지 쓰기 , 편집 , 읽기\n 예 : Outlook,\nThunderbird, iPhone\nmail client\n 보낼 메시지와 받은\n메시지는 서버에 저장됨\nuser\nagent\nuser mailbox\nmail\nserver\nuser\nagent\nSMTP\nmail\nserver\nuser\nagent\nSMTP\nSMTP\nmail\nserver\nuser\nagent\nuser\nagent\nuser\nagent",
    "quiz": [
     "원문이 든 전자메일의 세 가지 주요 요소가 아닌 것은?",
     [
      "DNS 서버",
      "사용자 에이전트",
      "메일 서버",
      "SMTP"
     ],
     "원문: 사용자 에이전트, 메일 서버, SMTP."
    ]
   },
   {
    "page": 46,
    "title": "메일 서버",
    "explanation": "메일 서버의 mailbox에는 사용자에게 온 메일이 저장되고, message queue에는 보낼 메일 메시지가 들어 있습니다. SMTP 프로토콜은 메일 서버 사이에서 메일 메시지를 전송합니다. 이때 메일을 보내는 쪽 메일 서버가 client, 받는 쪽 메일 서버가 \"server\" 역할을 합니다.",
    "kind": "lesson",
    "lesson": {
     "core": [
      "mailbox: 사용자에게 온 메일 저장.",
      "message queue: 보낼 메일 메시지.",
      "SMTP: 메일 서버 간 메일 전송 프로토콜.",
      "client = 메일을 보내는 측 메일 서버, \"server\" = 메일을 받는 측 메일 서버."
     ],
     "analogy": "같은 우체국이 보낼 때는 손님(client)이 되어 상대 우체국에 맡기고, 받을 때는 창구(server)가 됩니다.",
     "examples": [
      {
       "title": "역할 바꾸기",
       "code": "Alice 서버 → Bob 서버로 전송: Alice 서버 = SMTP client, Bob 서버 = SMTP server\nBob 서버 → Alice 서버로 답장 전송: 역할이 반대",
       "lang": "",
       "codeLabel": "풀이",
       "out": "",
       "note": "",
       "error": false
      }
     ],
     "steps": [
      "보내는 서버가 SMTP client입니다.",
      "받는 서버가 SMTP server입니다.",
      "한 메일 서버가 상황에 따라 두 역할을 모두 합니다."
     ],
     "trap": [
      "SMTP의 client는 사용자 에이전트가 아니라 \"보내는 측 메일 서버\"입니다(원문 정의)."
     ],
     "recap": "메일 서버: mailbox(받은 메일) + message queue(보낼 메일). SMTP에서 보내는 서버 = client, 받는 서버 = server.",
     "source": "PDF 46쪽"
    },
    "quizzes": [
     [
      "SMTP 전송에서 client 역할을 하는 것은?",
      [
       "메일을 보내는 측 메일 서버",
       "메일을 읽는 사용자 에이전트",
       "받는 측 메일 서버"
      ],
      "원문: client — 메일을 보내는 측 메일 서버."
     ],
     [
      "메일 서버에서 보낼 메일 메시지를 담는 곳은?",
      [
       "message queue",
       "mailbox",
       "cookie file"
      ],
      "원문: message queue는 보낼 메일 메시지를 담고 있음."
     ]
    ],
    "image": "pages/dc12-46.jpg",
    "text": "전자메일 : 메일 서버\n메일 서버 :\n mailbox 에는 사용자에게\n온 메일이 저장됨\n message queue 는 보낼\n메일 메시지를 담고 있음\n SMTP protocol 메일\n서버간에 메일 메시지를\n전송하기 위한 프로토콜\n• client: 메일을 보내는\n측 메일 서버\n• “server”: 메일을\n수신하는 측 메일 서버\nuser\nagent\nmail\nserver\nuser\nagent\nSMTP\nmail\nserver\nuser\nagent\nSMTP\nSMTP\nmail\nserver\nuser\nagent\nuser\nagent\nuser\nagent",
    "quiz": [
     "SMTP 전송에서 client 역할을 하는 것은?",
     [
      "메일을 보내는 측 메일 서버",
      "메일을 읽는 사용자 에이전트",
      "받는 측 메일 서버"
     ],
     "원문: client — 메일을 보내는 측 메일 서버."
    ]
   },
   {
    "page": 47,
    "title": "SMTP [RFC 5321]",
    "explanation": "SMTP는 전자메일을 신뢰성 있게 전송하려고 TCP를 쓰고, 25번 포트를 사용합니다. 송신측 서버에서 수신측 서버로 직접 전송하며, 전송은 handshaking(인사), 메시지 전송, 닫기의 세 단계입니다. HTTP처럼 명령/응답 상호작용을 하며, 명령은 ASCII 텍스트, 응답은 상태 코드와 문장입니다. 메시지는 7-bit ASCII여야 합니다.",
    "kind": "lesson",
    "lesson": {
     "core": [
      "TCP 사용(신뢰성), 25번 포트.",
      "직접 전송: 송신측 서버 → 수신측 서버.",
      "세 단계: handshaking(인사) → 메시지 전송 → 닫기.",
      "명령/응답 상호작용(HTTP처럼): 명령 = ASCII text, 응답 = 상태 코드와 문장.",
      "메시지는 7-bit ASCII."
     ],
     "analogy": "우체국 직원끼리 \"안녕하세요(인사) → 이 편지 받아 주세요(전송) → 수고하세요(닫기)\"라는 정해진 대화를 하는 것과 같습니다.",
     "examples": [
      {
       "title": "HTTP와 공통점",
       "code": "HTTP: GET 명령 → 200 OK 응답\nSMTP: HELO 명령 → 250 응답\n→ 둘 다 ASCII 명령 + 숫자 상태 코드",
       "lang": "",
       "codeLabel": "풀이",
       "out": "다음 쪽 예",
       "note": "",
       "error": false,
       "outLabel": "답"
      }
     ],
     "steps": [
      "수신측 서버의 25번 포트로 TCP 연결을 엽니다.",
      "인사(handshaking)를 나눕니다.",
      "메시지를 보냅니다.",
      "연결을 닫습니다."
     ],
     "trap": [
      "SMTP는 중간 서버를 거치지 않고 송신측 서버에서 수신측 서버로 \"직접\" 보냅니다(원문)."
     ],
     "recap": "SMTP: TCP 25번, 서버→서버 직접, 인사·전송·닫기, ASCII 명령/상태 코드 응답, 7-bit ASCII 메시지.",
     "source": "PDF 47쪽"
    },
    "quizzes": [
     [
      "SMTP가 사용하는 포트 번호는?",
      [
       "25",
       "80",
       "110"
      ],
      "원문: 25번 포트 사용."
     ],
     [
      "SMTP 전송의 세 단계 순서는?",
      [
       "handshaking → 메시지 전송 → 닫기",
       "닫기 → 인사 → 전송",
       "메시지 전송 → handshaking → 닫기"
      ],
      "원문: handshaking(인사), 메시지 전송, 닫기."
     ],
     [
      "SMTP 메시지가 따라야 하는 문자 형식은?",
      [
       "7-bit ASCII",
       "UTF-16",
       "이진 압축"
      ],
      "원문: 메시지는 7-bit ASCII."
     ]
    ],
    "image": "pages/dc12-47.jpg",
    "text": "전자메일 : SMTP [RFC 5321]\n 전자메일을 신뢰성 있게 전송하기 위해 TCP\n채용 . 25 번 포트 사용 .\n 직접 전송 : 송신측 서버에서 수신측 서버로\n 전송의 세 단계\n• handshaking ( 인사 )\n• 메시지 전송\n• 닫기\n 명령 / 응답 상호작용 (HTTP 에서처럼 )\n• 명령 : ASCII text\n• 응답 : 상태 코드와 문장\n 메시지는 7-bit ASCII",
    "quiz": [
     "SMTP가 사용하는 포트 번호는?",
     [
      "25",
      "80",
      "110"
     ],
     "원문: 25번 포트 사용."
    ]
   },
   {
    "page": 48,
    "title": "시나리오: Alice가 Bob에게 메일 보내기",
    "explanation": "1) Alice가 UA로 bob@someschool.edu에게 보낼 메시지를 씁니다. 2) Alice의 UA가 자기 메일 서버에 메시지를 보내고, 메시지는 큐에 들어갑니다. 3) 클라이언트 측 SMTP가 Bob의 메일 서버와 TCP 연결을 엽니다. 4) SMTP 클라이언트가 Alice의 메시지를 TCP 연결로 보냅니다. 5) Bob의 메일 서버가 Bob의 우편함에 메시지를 넣습니다. 6) Bob이 자기 UA로 메시지를 읽습니다.",
    "kind": "lesson",
    "lesson": {
     "core": [
      "1) Alice: UA로 메시지 작성(받는 사람 bob@someschool.edu).",
      "2) Alice UA → Alice 메일 서버, 메시지 큐에 저장.",
      "3) Alice 서버의 SMTP 클라이언트 → Bob 메일 서버와 TCP 연결.",
      "4) SMTP로 메시지 전송.",
      "5) Bob 서버가 Bob의 우편함(mailbox)에 저장.",
      "6) Bob이 UA로 읽음."
     ],
     "analogy": "편지를 쓰고(1) 동네 우체국에 맡기면(2) 우체국이 상대 우체국에 연락해(3) 편지를 넘기고(4) 상대 우체국이 사서함에 넣으면(5) Bob이 꺼내 읽습니다(6).",
     "examples": [
      {
       "title": "단계별 위치",
       "code": "1·2: Alice 쪽 (UA → Alice 서버 큐)\n3·4: 서버 사이 (SMTP, TCP)\n5·6: Bob 쪽 (Bob 서버 mailbox → UA)",
       "lang": "",
       "codeLabel": "풀이",
       "out": "",
       "note": "",
       "error": false
      }
     ],
     "steps": [
      "작성 → 내 서버 큐.",
      "내 서버가 상대 서버로 SMTP 전송.",
      "상대 서버 mailbox → 수신자 UA."
     ],
     "trap": [
      "6단계에서 Bob의 UA가 메일을 가져오는 방법은 SMTP가 아니라 메일 접속 프로토콜(POP3, IMAP 등 — 53쪽)입니다."
     ],
     "recap": "Alice → Bob: UA 작성 → 서버 큐 → SMTP(TCP) → Bob 서버 mailbox → Bob UA.",
     "source": "PDF 48쪽"
    },
    "quizzes": [
     [
      "시나리오 3단계에서 Bob의 메일 서버와 TCP 연결을 여는 것은?",
      [
       "Alice 메일 서버의 SMTP 클라이언트",
       "Bob의 UA",
       "Alice의 UA"
      ],
      "원문 3: 클라이언트측 SMTP가 Bob의 메일 서버와 TCP 연결을 연다."
     ],
     [
      "시나리오에서 메시지가 Bob의 우편함에 들어가는 단계는?",
      [
       "5단계",
       "2단계",
       "6단계"
      ],
      "원문 5: Bob의 메일서버는 Bob의 우편함에 그 메시지를 넣는다."
     ]
    ],
    "image": "pages/dc12-48.jpg",
    "text": "시나리오 : Alice 가 Bob 에게 메시지 전송\n4) SMTP 클라이언트는\nAlice 의 메시지를 TCP\n연결을 통해 보낸다 .\n5) Bob 의 메일서버는 Bob 의\n우편함에 그 메시지를\n넣는다 .\n6) Bob 은 그의 UA 로\n메시지를 읽는다 .\n1) Alice 가 UA 를 사용해\nbob@someschool.edu\n에게 보내는 메시지 작성\n2) Alice 의 UA 는 메일서버에\n메시지를 보낸다 . 그리고\n메시지는 메시지 큐에\n넣어진다 .\n3) 클라이언트측 SMTP 가\nBob 의 메일 서버와 TCP\n연결을 연다 .\n1 user\nagent\n2\nmail\nserver\n3\nAlice 의 메일 서버\nuser\nagent\nmail\nserver\n6\n4\n5\nBob 의 메일 서버",
    "quiz": [
     "시나리오 3단계에서 Bob의 메일 서버와 TCP 연결을 여는 것은?",
     [
      "Alice 메일 서버의 SMTP 클라이언트",
      "Bob의 UA",
      "Alice의 UA"
     ],
     "원문 3: 클라이언트측 SMTP가 Bob의 메일 서버와 TCP 연결을 연다."
    ]
   },
   {
    "page": 49,
    "title": "SMTP 상호작용 예",
    "explanation": "원문 대화(S = 서버 hamburger.edu, C = 클라이언트 crepes.fr): S: 220 hamburger.edu / C: HELO crepes.fr / S: 250 Hello crepes.fr, pleased to meet you / C: MAIL FROM: <alice@crepes.fr> / S: 250 … Sender ok / C: RCPT TO: <bob@hamburger.edu> / S: 250 … Recipient ok / C: DATA / S: 354 Enter mail, end with \".\" on a line by itself / C: Do you like ketchup? / C: How about pickles? / C: . / S: 250 Message accepted for delivery / C: QUIT / S: 221 hamburger.edu closing connection.",
    "kind": "lesson",
    "lesson": {
     "core": [
      "220: 서버 준비.",
      "HELO crepes.fr → 250 인사.",
      "MAIL FROM: <alice@crepes.fr> → 250 Sender ok.",
      "RCPT TO: <bob@hamburger.edu> → 250 Recipient ok.",
      "DATA → 354 \".\" 한 줄로 끝내라 → 본문 → \".\" → 250 Message accepted.",
      "QUIT → 221 closing connection."
     ],
     "analogy": "우체국 창구 대화: \"안녕하세요(HELO)\" – \"보내는 사람은(MAIL FROM)\" – \"받는 사람은(RCPT TO)\" – \"내용 쓸게요(DATA)\" – \"끝(.)\" – \"안녕히(QUIT)\".",
     "examples": [
      {
       "title": "명령 → 응답 코드",
       "code": "HELO → 250\nMAIL FROM → 250\nRCPT TO → 250\nDATA → 354\n(본문 끝 \".\") → 250\nQUIT → 221",
       "lang": "",
       "codeLabel": "풀이",
       "out": "",
       "note": "",
       "error": false
      }
     ],
     "steps": [
      "연결되면 서버가 220으로 준비를 알립니다.",
      "HELO로 인사, MAIL FROM으로 보낸 사람, RCPT TO로 받는 사람.",
      "DATA 후 본문을 쓰고 \".\" 한 줄로 끝냅니다.",
      "QUIT로 닫습니다."
     ],
     "trap": [
      "본문의 끝은 \".\" 혼자 있는 줄입니다(서버 354 응답 문구)."
     ],
     "recap": "SMTP 대화: 220 → HELO/250 → MAIL FROM/250 → RCPT TO/250 → DATA/354 → 본문 + \".\" /250 → QUIT/221.",
     "source": "PDF 49쪽"
    },
    "quizzes": [
     [
      "SMTP에서 받는 사람을 알리는 명령은?",
      [
       "RCPT TO",
       "MAIL FROM",
       "HELO"
      ],
      "원문: C: RCPT TO: <bob@hamburger.edu>."
     ],
     [
      "DATA 명령 뒤 본문의 끝을 알리는 방법은?",
      [
       "\".\" 한 줄",
       "빈 줄 두 개",
       "QUIT 입력"
      ],
      "원문: 354 Enter mail, end with \".\" on a line by itself."
     ],
     [
      "원문에서 DATA 명령에 대한 서버 응답 코드는?",
      [
       "354",
       "250",
       "221"
      ],
      "S: 354 Enter mail …."
     ]
    ],
    "image": "pages/dc12-49.jpg",
    "text": "SMTP 상호작용의 예\nS: 220 hamburger.edu\nC: HELO crepes.fr\nS: 250 Hello crepes.fr, pleased to meet you\nC: MAIL FROM: <alice@crepes.fr>\nS: 250 alice@crepes.fr... Sender ok\nC: RCPT TO: <bob@hamburger.edu>\nS: 250 bob@hamburger.edu ... Recipient ok\nC: DATA\nS: 354 Enter mail, end with \".\" on a line by itself\nC: Do you like ketchup?\nC: How about pickles?\nC: .\nS: 250 Message accepted for delivery\nC: QUIT\nS: 221 hamburger.edu closing connection",
    "quiz": [
     "SMTP에서 받는 사람을 알리는 명령은?",
     [
      "RCPT TO",
      "MAIL FROM",
      "HELO"
     ],
     "원문: C: RCPT TO: <bob@hamburger.edu>."
    ]
   },
   {
    "page": 50,
    "title": "SMTP 직접 시도해 보기",
    "explanation": "telnet servername 25로 메일 서버에 접속해 220 응답이 오는지 확인하고, HELO, MAIL FROM, RCPT TO, DATA, QUIT 등의 명령을 입력합니다. 이렇게 하면 메일 클라이언트 없이도 메일을 보낼 수 있습니다.",
    "kind": "lesson",
    "lesson": {
     "core": [
      "telnet servername 25.",
      "서버의 220 응답 확인.",
      "HELO, MAIL FROM, RCPT TO, DATA, QUIT 등 입력.",
      "메일 클라이언트 없이도 메일 전송 가능."
     ],
     "analogy": "HTTP처럼 SMTP도 사람이 읽을 수 있는 명령이라 키보드로 직접 대화할 수 있습니다(33쪽 HTTP 실습과 같은 원리).",
     "examples": [
      {
       "title": "HTTP 실습과 비교",
       "code": "HTTP: telnet 호스트 80 → GET … → 응답\nSMTP: telnet 서버 25 → HELO … QUIT → 응답 코드들",
       "lang": "",
       "codeLabel": "풀이",
       "out": "",
       "note": "",
       "error": false
      }
     ],
     "steps": [
      "25번 포트로 telnet 접속합니다.",
      "220을 확인합니다.",
      "49쪽 순서대로 명령을 입력합니다."
     ],
     "trap": [
      "포트는 25입니다(SMTP). 80(HTTP)과 혼동하지 마세요."
     ],
     "recap": "telnet servername 25 → 220 확인 → HELO·MAIL FROM·RCPT TO·DATA·QUIT 입력.",
     "source": "PDF 50쪽"
    },
    "quizzes": [
     [
      "SMTP를 직접 시도할 때 쓰는 명령은?",
      [
       "telnet servername 25",
       "telnet servername 80",
       "ping servername"
      ],
      "원문: telnet servername 25."
     ],
     [
      "접속 직후 확인해야 하는 서버 응답 코드는?",
      [
       "220",
       "250",
       "354"
      ],
      "원문: 서버에서 220 응답이 오는지 확인."
     ]
    ],
    "image": "pages/dc12-50.jpg",
    "text": "직접 SMTP 상호작용을 해 보자 :\n telnet servername 25\n 서버에서 220 응답이 오는지 확인\n HELO, MAIL FROM, RCPT TO, DATA, QUIT 등의\n명령 입력\n이와 같이 하면 메일 클라이언트 없이도 메일을 보낼 수 있\n다.",
    "quiz": [
     "SMTP를 직접 시도할 때 쓰는 명령은?",
     [
      "telnet servername 25",
      "telnet servername 80",
      "ping servername"
     ],
     "원문: telnet servername 25."
    ]
   },
   {
    "page": 51,
    "title": "SMTP의 기타 특징과 HTTP 비교",
    "explanation": "SMTP는 지속 연결을 쓰고, 메시지(헤더와 몸체 모두)가 7-bit ASCII로 되어 있을 것을 요구하며, SMTP 서버는 CRLF.CRLF를 보고 메시지의 끝을 판단합니다. HTTP와 비교하면 HTTP는 pull, SMTP는 push이며, 둘 다 ASCII 명령/응답 상호작용과 상태 코드로 구성됩니다. HTTP는 각 객체를 자체 응답 메시지에 캡슐화하고, SMTP는 여러 객체를 한 메시지에 담아 보냅니다.",
    "kind": "lesson",
    "lesson": {
     "core": [
      "SMTP는 지속연결 사용.",
      "헤더·몸체 모두 7-bit ASCII 요구.",
      "CRLF.CRLF로 메시지 끝 판단.",
      "HTTP: pull / SMTP: push.",
      "공통: ASCII 명령/응답, 상태 코드.",
      "HTTP: 객체마다 자체 응답 메시지 / SMTP: 여러 객체를 한 메시지에."
     ],
     "analogy": "HTTP는 손님이 가게에서 물건을 \"가져오는(pull)\" 것, SMTP는 우체국이 편지를 상대에게 \"밀어 보내는(push)\" 것입니다.",
     "examples": [
      {
       "title": "pull vs push",
       "code": "웹: 브라우저(받는 쪽)가 GET으로 요청해 가져옴 → pull\n메일: 보내는 서버가 받는 서버에 연결해 밀어 넣음 → push",
       "lang": "",
       "codeLabel": "풀이",
       "out": "",
       "note": "",
       "error": false
      },
      {
       "title": "CRLF.CRLF",
       "code": "...How about pickles?\\r\\n\n.\\r\\n   ← 줄바꿈 뒤 \".\" 그리고 줄바꿈 = 메시지 끝",
       "lang": "",
       "codeLabel": "풀이",
       "out": "",
       "note": "",
       "error": false
      }
     ],
     "steps": [
      "데이터를 받는 쪽이 연결을 시작하면 pull(HTTP).",
      "보내는 쪽이 연결을 시작하면 push(SMTP).",
      "객체를 하나씩 따로 보내는지(HTTP), 한 메시지에 묶는지(SMTP) 비교합니다."
     ],
     "trap": [
      "HTTP는 pull, SMTP는 push입니다. 반대로 외우지 마세요.",
      "원문 \"header & bod\"는 \"header & body\"의 오타입니다."
     ],
     "recap": "SMTP: 지속 연결, 7-bit ASCII, CRLF.CRLF로 끝. HTTP pull vs SMTP push, HTTP는 객체별 메시지, SMTP는 한 메시지에 여러 객체.",
     "source": "PDF 51쪽"
    },
    "quizzes": [
     [
      "HTTP와 SMTP를 pull/push로 구분하면?",
      [
       "HTTP: pull, SMTP: push",
       "HTTP: push, SMTP: pull",
       "둘 다 push"
      ],
      "원문: HTTP: pull, SMTP: push."
     ],
     [
      "SMTP 서버가 메시지의 끝을 판단하는 기준은?",
      [
       "CRLF.CRLF",
       "Content-Length 헤더",
       "TCP 연결 종료"
      ],
      "원문: SMTP 서버는 CRLF.CRLF를 보고 메시지의 끝임을 판단."
     ],
     [
      "여러 객체를 한 메시지에 담아 보내는 프로토콜은?",
      [
       "SMTP",
       "HTTP",
       "DNS"
      ],
      "원문: SMTP — 여러 객체가 한 메시지에 담겨 보내어진다."
     ]
    ],
    "image": "pages/dc12-51.jpg",
    "text": "SMTP: 기타\n SMTP 는 지속연결 사용\n SMTP 는 메시지가\n(header & bod 모두 )\n7-bit ASCII 로 구성될\n것을 요구함\n SMTP 서버는\nCRLF.CRLF 를 보고\n메시지의 끝임을 판단\nHTTP 와의 비교 :\n HTTP: pull\n SMTP: push\n 둘 다 ASCII 명령 / 응답\n상호작용과 상태 코드 로\n구성된다 .\n HTTP: 각 객체는 자체적\n응답 메시지에 캐슐화된\n다.\n SMTP: 여러 객체가 한\n메시지에 담겨 보내어진\n다.",
    "quiz": [
     "HTTP와 SMTP를 pull/push로 구분하면?",
     [
      "HTTP: pull, SMTP: push",
      "HTTP: push, SMTP: pull",
      "둘 다 push"
     ],
     "원문: HTTP: pull, SMTP: push."
    ]
   },
   {
    "page": 52,
    "title": "메일 메시지 형식 [RFC 5322]",
    "explanation": "SMTP는 메일 메시지를 교환하는 프로토콜이고, RFC 5322는 텍스트 메시지 형식의 표준입니다. 메시지는 헤더 라인(To:, From:, Subject: 등), 빈 줄, 몸체로 이루어집니다. 이 헤더 라인은 앞의 SMTP MAIL FROM, RCPT TO 명령과 다릅니다. 몸체는 보낼 \"메시지\"이며 ASCII 문자만 씁니다.",
    "kind": "lesson",
    "lesson": {
     "core": [
      "SMTP: 메일 메시지 교환 프로토콜 / RFC 5322: 텍스트 메시지 형식 표준.",
      "헤더 라인: To:, From:, Subject: 등.",
      "헤더 → 빈 줄 → 몸체(body).",
      "주의: 헤더의 To:/From:은 SMTP의 MAIL FROM/RCPT TO 명령과 다름!",
      "몸체: ASCII 문자만."
     ],
     "analogy": "SMTP 명령(MAIL FROM, RCPT TO)은 봉투 겉면, 메시지 헤더(From:, To:)는 봉투 안 편지지 윗부분입니다. 둘은 별개입니다.",
     "examples": [
      {
       "title": "같은 메일의 두 층",
       "code": "SMTP 명령(봉투):  MAIL FROM: <alice@crepes.fr>  RCPT TO: <bob@hamburger.edu>\nDATA 안의 메시지(편지지):\n  From: alice@crepes.fr\n  To: bob@hamburger.edu\n  Subject: Searching for the meaning of life.\n  (빈 줄)\n  본문…",
       "lang": "",
       "codeLabel": "풀이",
       "out": "",
       "note": "Subject 값은 예",
       "error": false
      }
     ],
     "steps": [
      "DATA 명령 뒤에 오는 것이 RFC 5322 메시지입니다.",
      "헤더 라인을 쓰고 빈 줄을 넣습니다.",
      "몸체를 ASCII로 씁니다."
     ],
     "trap": [
      "메시지 헤더의 From:/To:와 SMTP 명령 MAIL FROM/RCPT TO는 서로 다른 것입니다(원문 강조)."
     ],
     "recap": "메일 메시지(RFC 5322) = 헤더(To, From, Subject) + 빈 줄 + 몸체(ASCII). SMTP 명령과 별개.",
     "source": "PDF 52쪽"
    },
    "quizzes": [
     [
      "텍스트 메일 메시지 형식의 표준 RFC 번호는?",
      [
       "RFC 5322",
       "RFC 5321",
       "RFC 2616"
      ],
      "원문: RFC 5322: 텍스트메시지 포맷의 표준. (SMTP는 RFC 5321)"
     ],
     [
      "메일 메시지 헤더 라인 To:, From:에 대해 원문이 강조한 것은?",
      [
       "SMTP MAIL FROM, RCPT TO 명령들과는 다르다",
       "SMTP 명령과 똑같다",
       "생략해야 한다"
      ],
      "원문: 앞의 SMTP MAIL FROM, RCPT TO: 명령들과는 다름!"
     ]
    ],
    "image": "pages/dc12-52.jpg",
    "text": "메일 메시지 포맷\nSMTP: 메일 메시지를\n교환하기 위한 프로토콜\nRFC 5322: 텍스트메시지\n포맷의 표준 :\n 헤더 라인 , 예 :\n• To:\n• From:\n• Subject:\nheader\nblank\nline\nbody\n앞의 SMTP MAIL FROM,\nRCPT TO: 명령들과는\n다름 !\n 몸체 : 보낼 “메시지”\n• ASCII 문자만",
    "quiz": [
     "텍스트 메일 메시지 형식의 표준 RFC 번호는?",
     [
      "RFC 5322",
      "RFC 5321",
      "RFC 2616"
     ],
     "원문: RFC 5322: 텍스트메시지 포맷의 표준. (SMTP는 RFC 5321)"
    ]
   },
   {
    "page": 53,
    "title": "메일 접속 프로토콜",
    "explanation": "SMTP는 메일을 수신자의 서버까지 전달·저장합니다. 수신자 서버에서 UA로 메일을 가져오는 것은 메일 접속 프로토콜입니다. POP(Post Office Protocol, RFC 1939)는 인증과 다운로드, IMAP(Internet Mail Access Protocol, RFC 3501)은 서버에 저장된 메시지의 조작 등 더 많은 기능을 제공하고, HTTP 기반 웹 메일(gmail, Hotmail, Yahoo! Mail 등)도 있습니다.",
    "kind": "lesson",
    "lesson": {
     "core": [
      "SMTP: 수신자의 서버까지 전달 및 저장.",
      "메일 접속 프로토콜: 수신자 서버 → UA로 메일 전송.",
      "POP: Post Office Protocol [RFC 1939] — 인증, 다운로드.",
      "IMAP: Internet Mail Access Protocol [RFC 3501] — 서버 메시지 조작 등 더 많은 기능.",
      "HTTP: gmail, Hotmail, Yahoo! Mail 등."
     ],
     "analogy": "SMTP는 우체국까지 배달, POP/IMAP은 내 사서함에서 편지를 꺼내 오는 방법입니다. POP은 \"꺼내 가기\", IMAP은 \"사서함 안에서 정리하며 보기\"에 가깝습니다.",
     "examples": [
      {
       "title": "구간별 프로토콜",
       "code": "Alice UA → Alice 서버: SMTP\nAlice 서버 → Bob 서버: SMTP\nBob 서버 → Bob UA: POP3 / IMAP / HTTP(웹 메일)",
       "lang": "",
       "codeLabel": "풀이",
       "out": "",
       "note": "",
       "error": false
      }
     ],
     "steps": [
      "보내는 구간(UA→서버, 서버→서버)은 SMTP.",
      "받는 사람이 자기 서버에서 가져오는 구간은 메일 접속 프로토콜."
     ],
     "trap": [
      "SMTP는 push라서 수신자가 메일을 \"가져오는\" 구간에는 쓰지 않습니다. 그 구간은 POP/IMAP/HTTP입니다."
     ],
     "recap": "SMTP는 수신자 서버까지, 메일 접속 프로토콜(POP3·IMAP·HTTP)은 서버 → 수신자 UA.",
     "source": "PDF 53쪽"
    },
    "quizzes": [
     [
      "수신자 메일 서버에서 UA로 메일을 가져오는 프로토콜이 아닌 것은?",
      [
       "SMTP",
       "POP",
       "IMAP"
      ],
      "SMTP는 수신자 서버까지 전달·저장합니다."
     ],
     [
      "서버에 저장된 메시지 조작 등 더 많은 기능을 제공하는 메일 접속 프로토콜은?",
      [
       "IMAP",
       "POP",
       "SMTP"
      ],
      "원문: IMAP — 서버에 저장된 메시지의 조작 등 더 많은 기능 제공."
     ],
     [
      "POP의 RFC 번호는?",
      [
       "1939",
       "3501",
       "5321"
      ],
      "원문: POP [RFC 1939], IMAP [RFC 3501]."
     ]
    ],
    "image": "pages/dc12-53.jpg",
    "text": "메일 접속 프로토콜\nuser\nagent\nSMTP\n메일 접속\n프로토콜\nSMTP\n(e.g., POP,\nIMAP)\n송신자의\n메일 서버\nuser\nagent\n수신자의\n메일 서버\n SMTP: 수신자의 서버에까지 전달 및 저장\n 메일 접속 프로토콜 : 수신자 서버에서 UA 로 메일\n전송\n• POP: Post Office Protocol [RFC 1939]: 인증 ,\n다운로드\n• IMAP: Internet Mail Access Protocol [RFC 3501]:\n서버에 저장된 메시지의 조작 등 더 많은 기능 제공\n• HTTP: gmail, Hotmail, Yahoo! Mail 등",
    "quiz": [
     "수신자 메일 서버에서 UA로 메일을 가져오는 프로토콜이 아닌 것은?",
     [
      "SMTP",
      "POP",
      "IMAP"
     ],
     "SMTP는 수신자 서버까지 전달·저장합니다."
    ]
   },
   {
    "page": 54,
    "title": "POP3 프로토콜",
    "explanation": "POP3는 인증(authorization) 단계와 트랜잭션(transaction) 단계가 있습니다. 인증 단계의 클라이언트 명령은 user(사용자 이름), pass(패스워드)이고 서버는 +OK 또는 -ERR로 응답합니다. 트랜잭션 단계 명령은 list(메시지 번호 나열), retr(번호로 메시지 가져오기), dele(메시지 지우기), quit입니다. 원문 예: user bob, pass hungry → list → 1 498, 2 912 → retr 1, dele 1, retr 2, dele 2 → quit.",
    "kind": "lesson",
    "lesson": {
     "core": [
      "인증 단계: user <이름>, pass <패스워드> / 서버 응답 +OK, -ERR.",
      "트랜잭션 단계: list(메시지 번호 나열), retr(번호로 가져오기), dele(지우기), quit.",
      "예: list → \"1 498\", \"2 912\"(번호와 크기), retr 1 → 메시지 1, dele 1, retr 2, dele 2, quit → +OK POP3 server signing off."
     ],
     "analogy": "사서함 열쇠를 보여 주고(user/pass), 편지 목록을 보고(list), 하나씩 꺼내(retr) 버리는(dele) 과정입니다.",
     "examples": [
      {
       "title": "대화 순서",
       "code": "S: +OK POP3 server ready\nC: user bob   S: +OK\nC: pass hungry   S: +OK user successfully logged on\nC: list   S: 1 498  2 912  .\nC: retr 1   S: <message 1 contents> .\nC: dele 1\nC: retr 2 ...\nC: quit   S: +OK POP3 server signing off",
       "lang": "",
       "codeLabel": "풀이",
       "out": "",
       "note": "",
       "error": false
      }
     ],
     "steps": [
      "user, pass로 인증합니다.",
      "list로 메시지 번호를 확인합니다.",
      "retr n으로 가져오고 dele n으로 지웁니다.",
      "quit로 끝냅니다."
     ],
     "trap": [
      "POP3 서버 응답은 숫자 코드가 아니라 +OK / -ERR입니다(SMTP와 다름).",
      "원문 예의 \"retr 2\" 응답이 \"<message 1 contents>\"로 적혀 있는데, 메시지 2의 내용이어야 합니다(자료 검토)."
     ],
     "recap": "POP3: 인증(user, pass → +OK/-ERR) → 트랜잭션(list, retr, dele, quit).",
     "source": "PDF 54쪽"
    },
    "quizzes": [
     [
      "POP3에서 번호로 지정한 메시지를 가져오는 명령은?",
      [
       "retr",
       "list",
       "dele"
      ],
      "원문: retr — 번호로 지정한 메시지를 가져옴."
     ],
     [
      "POP3 인증 단계의 클라이언트 명령은?",
      [
       "user, pass",
       "HELO, MAIL FROM",
       "GET, POST"
      ],
      "원문: user: 사용자 이름, pass: 패스워드."
     ],
     [
      "POP3 서버의 응답 형식은?",
      [
       "+OK 또는 -ERR",
       "200 또는 404",
       "250 또는 354"
      ],
      "원문: 서버의 응답 +OK, -ERR."
     ]
    ],
    "review": {
     "original": "C: retr 2 / S: <message 1 contents>",
     "checked": "retr 2에 대한 응답이므로 \"<message 2 contents>\"여야 자연스럽습니다. 원서 슬라이드의 같은 자리에서 옮겨 온 오기로 보입니다.",
     "label": "원문 오기 의심",
     "ask": "필요하면 강의에서 확인하세요."
    },
    "image": "pages/dc12-54.jpg",
    "text": "POP3 protocol\n인증 (authorization)\n단계\n 클라이언트 명령 :\n• user: 사용자 이름\n• pass: 패스워드\n 서버의 응답\n• +OK\n• -ERR\n트랜잭션 (transaction)\n단계 , 클라이언트의 명령 :\n list: 메시지 번호를 나열\n retr: 번호로 지정한 메시지를\n가져옴\n dele: 메시지를 지움\n quit\nS: +OK POP3 server ready\nC: user bob\nS: +OK\nC: pass hungry\nS: +OK user successfully logged on\nC: list\nS: 1 498\nS: 2 912\nS: .\nC: retr 1\nS: <message 1 contents>\nS: .\nC: dele 1\nC: retr 2\nS: <message 1 contents>\nS: .\nC: dele 2\nC: quit\nS: +OK POP3 server signing off",
    "quiz": [
     "POP3에서 번호로 지정한 메시지를 가져오는 명령은?",
     [
      "retr",
      "list",
      "dele"
     ],
     "원문: retr — 번호로 지정한 메시지를 가져옴."
    ]
   },
   {
    "page": 55,
    "title": "POP3 모드와 IMAP",
    "explanation": "앞의 POP3 예는 \"download and delete\" 모드였습니다. 이 모드에서 Bob이 클라이언트를 바꾸면 메일을 다시 읽을 수 없습니다. \"download-and-keep\" 모드는 다른 클라이언트에도 메시지 사본을 둘 수 있습니다. POP3는 세션 사이에서 비상태(stateless)입니다. IMAP은 모든 메시지를 한 곳, 즉 서버에 보관하고, 사용자가 폴더로 정리할 수 있으며, 세션에 걸쳐 사용자 상태(폴더 이름, 메시지 ID와 폴더 이름 사이의 매핑 등)를 유지합니다.",
    "kind": "lesson",
    "lesson": {
     "core": [
      "POP3 \"download and delete\": 받고 서버에서 삭제 → 클라이언트를 바꾸면 다시 못 읽음.",
      "POP3 \"download-and-keep\": 다른 클라이언트에도 사본 가능.",
      "POP3는 세션 사이에서 비상태(stateless).",
      "IMAP: 모든 메시지를 서버에 보관, 폴더로 정리 가능.",
      "IMAP: 세션 간 사용자 상태 유지(폴더 이름, 메시지 ID ↔ 폴더 매핑)."
     ],
     "analogy": "POP3(download and delete)는 사서함 편지를 집으로 가져와 사서함을 비우는 것, IMAP은 사서함(서버)에 그대로 두고 폴더 정리까지 서버에서 하는 것입니다. 그래서 휴대폰·노트북 어디서 봐도 같습니다.",
     "examples": [
      {
       "title": "기기 두 대",
       "code": "노트북에서 POP3(download and delete)로 받음 → 휴대폰에서는 그 메일이 안 보임\nIMAP으로 읽고 \"업무\" 폴더로 이동 → 휴대폰에서도 \"업무\" 폴더에 보임",
       "lang": "",
       "codeLabel": "풀이",
       "out": "",
       "note": "",
       "error": false
      }
     ],
     "steps": [
      "메일을 서버에 남기는지(IMAP, keep) 지우는지(delete) 봅니다.",
      "폴더 같은 상태를 서버가 기억하는지 봅니다(IMAP)."
     ],
     "trap": [
      "POP3는 세션 사이에서 비상태, IMAP은 상태 유지입니다."
     ],
     "recap": "POP3: download-and-delete(다른 기기에서 못 읽음)/download-and-keep, 비상태. IMAP: 서버 보관·폴더·상태 유지.",
     "source": "PDF 55쪽"
    },
    "quizzes": [
     [
      "POP3 \"download and delete\" 모드의 문제는?",
      [
       "클라이언트를 바꾸면 메일을 다시 읽을 수 없다",
       "메일을 보낼 수 없다",
       "서버에 폴더가 생긴다"
      ],
      "원문: Bob은 클라이언트를 바꾸면 메일을 다시 읽을 수 없다."
     ],
     [
      "세션 간에 사용자 상태(폴더 등)를 유지하는 프로토콜은?",
      [
       "IMAP",
       "POP3",
       "SMTP"
      ],
      "원문: IMAP — 세션 간에 걸쳐서 사용자 상태가 유지됨."
     ],
     [
      "원문에서 POP3를 세션 사이에서 어떻다고 했는가?",
      [
       "비상태적(stateless)",
       "상태 유지",
       "암호화됨"
      ],
      "원문: POP3는 세션들 사이에서 비상태적임."
     ]
    ],
    "image": "pages/dc12-55.jpg",
    "text": "POP3 (more) 와 IMAP\nPOP3 에 대한 추가사항\n 앞의 예는 POP3 의\n“ download and\ndelete” 모드를 사용한\n것임\n• Bob 은 클라이언트를\n바꾸면 메일을 다시\n읽을 수 없다\n POP3 “download-andkeep” 모드 : 다른\n클라이언트에도 메시지\n사본을 저장할 수 있다\n POP3 는 세션들\n사이에서 비상태적임\n(stateless)\nIMAP\n 모든 메시지를 한 곳 , 즉\n서버에 보관\n 사용자는 폴더들에\n메시지를 정리할 수 있다\n 세션 간에 걸쳐서 사용자\n상태가 유지됨 :\n• 폴더 이름 , 메시지 ID\n와 폴더 이름 사이의\n매핑 등",
    "quiz": [
     "POP3 \"download and delete\" 모드의 문제는?",
     [
      "클라이언트를 바꾸면 메일을 다시 읽을 수 없다",
      "메일을 보낼 수 없다",
      "서버에 폴더가 생긴다"
     ],
     "원문: Bob은 클라이언트를 바꾸면 메일을 다시 읽을 수 없다."
    ]
   },
   {
    "page": 56,
    "title": "2장 개요 · 2.4 DNS",
    "explanation": "차례 쪽입니다. 이제 2.4 DNS(서비스, 계층 구조, 질의 방식, 캐싱, 레코드, 메시지, 공격)를 봅니다.",
    "kind": "structure",
    "role": "목차",
    "image": "pages/dc12-56.jpg",
    "text": "Chapter 2: outline\n2.1 principles of\nnetwork\napplications\n2.2 Web and HTTP\n2.3 electronic mail\n• SMTP, POP3, IMAP\n2.4 DNS\n2.5 P2P applications\n2.6 video streaming\nand content\ndistribution\nnetworks\n2.7 socket\nprogramming with\nUDP and TCP",
    "quiz": null
   },
   {
    "page": 57,
    "title": "DNS: 이름과 IP 주소",
    "explanation": "사람은 주민번호, 이름, 여권번호 등 여러 식별 방법을 씁니다. 인터넷 호스트와 라우터는 datagram 주소용 32비트 IP 주소와, 사람이 쓰는 \"이름\"(예: www.yahoo.com)을 가집니다. IP 주소와 이름을 매핑하는 것이 DNS(Domain Name System)입니다. DNS는 여러 계층의 name server로 구현된 분산 데이터베이스이고, 호스트와 네임 서버가 이름–주소 변환을 위해 통신하는 애플리케이션 계층 프로토콜입니다. 인터넷의 핵심 기능이지만 애플리케이션 계층에 구현되어, 복잡한 기능을 네트워크 주변부에 둡니다.",
    "kind": "lesson",
    "lesson": {
     "core": [
      "IP 주소(32 bit): datagram 주소용 / 이름(www.yahoo.com): 사람용.",
      "DNS = 분산 데이터베이스: 여러 계층의 name server로 구현.",
      "DNS = 애플리케이션 계층 프로토콜: 호스트·네임 서버가 이름–주소 변환을 위해 통신.",
      "주의: 인터넷의 핵심 기능이지만 애플리케이션 계층에 구현 — 복잡한 기능은 네트워크 주변부에."
     ],
     "analogy": "DNS는 인터넷의 전화번호부입니다. 사람은 이름(www.yahoo.com)을 기억하고, 컴퓨터는 번호(IP 주소)로 연결합니다.",
     "examples": [
      {
       "title": "이름 → 주소",
       "code": "브라우저에 www.yahoo.com 입력\n→ DNS 질의: \"www.yahoo.com의 IP는?\"\n→ DNS 응답: IP 주소\n→ 그 IP로 HTTP 연결",
       "lang": "",
       "codeLabel": "풀이",
       "out": "",
       "note": "IP 값은 생략",
       "error": false
      }
     ],
     "steps": [
      "응용이 이름을 IP 주소로 바꿔야 할 때 DNS에 묻습니다.",
      "DNS 서버들이 분산·계층적으로 답을 찾아 줍니다.",
      "받은 IP 주소로 통신합니다."
     ],
     "trap": [
      "DNS는 네트워크 계층 기능이 아니라 애플리케이션 계층 프로토콜입니다(원문 주의)."
     ],
     "recap": "DNS = 이름 ↔ IP 매핑. 계층적 name server의 분산 DB + 애플리케이션 계층 프로토콜.",
     "source": "PDF 57쪽"
    },
    "quizzes": [
     [
      "DNS가 구현된 계층은?",
      [
       "애플리케이션 계층",
       "네트워크 계층",
       "링크 계층"
      ],
      "원문: 인터넷의 핵심적인 기능이지만, 애플리케이션 계층 프로토콜로 구현됨."
     ],
     [
      "DNS의 구조로 원문이 설명한 것은?",
      [
       "여러 계층의 name server로 구현된 분산 데이터베이스",
       "하나의 중앙 서버",
       "라우터마다 있는 테이블"
      ],
      "원문: 분산된 데이터베이스 — 여러 계층의 name server들로 구현됨."
     ]
    ],
    "image": "pages/dc12-57.jpg",
    "text": "DNS: domain name system\n사람 : 다양한 식별방법 :\n• 주민번호 , 이름 ,\n여권번호\n인터넷 호스트 , 라우터 :\n• IP 주소 (32 bit) –\ndatagram 에 주소를\n부여하기 위해 사용\n• “ 이름” ( 예 :\nwww.yahoo.com) –\n사람이 사용\nQ: IP 주소와 이름을 어떻게\n매핑할 것인가 ?\nDNS(Domain Name\nSystem):\n 분산된 데이터베이스 : 여러\n계층의 name server 들로\n구현됨\n 애플리케이션 계층 프로토콜 :\n호스트와 네임서버들은 주소 이름 변환을 위해 통신함\n• 주의 : 인터넷의 핵심적인\n기능이지만 , 애플리케이션\n계층 프로토콜로 구현됨\n• 복잡한 기능은 네트워크의\n주변부에",
    "quiz": [
     "DNS가 구현된 계층은?",
     [
      "애플리케이션 계층",
      "네트워크 계층",
      "링크 계층"
     ],
     "원문: 인터넷의 핵심적인 기능이지만, 애플리케이션 계층 프로토콜로 구현됨."
    ]
   },
   {
    "page": 58,
    "title": "DNS 서비스와 분산 구조의 이유",
    "explanation": "DNS 서비스: 호스트 이름 → IP 주소 변환, host aliasing(정식 이름 canonical name과 별칭 alias name), mail server aliasing, 부하 분산(중복된 웹 서버들: 여러 IP 주소가 한 이름에 연관). DNS를 중앙 집중식으로 하면 서버 하나의 고장이 전체를 마비시키고, 트래픽 양이 많고, 중앙 DB까지 거리가 멀며, 유지 관리가 어렵습니다. 즉 확장성이 없습니다.",
    "kind": "lesson",
    "lesson": {
     "core": [
      "서비스: 호스트이름 ↔ IP 주소 변환.",
      "host aliasing: 정식 이름(canonical name)과 별칭(alias name).",
      "mail server aliasing.",
      "부하 분산: 중복된 웹 서버들 — 여러 IP 주소가 하나의 이름에.",
      "중앙집중식의 문제: 서버 고장 시 전체 마비, 트래픽 양, 먼 거리, 유지관리 → 확장성이 없다!"
     ],
     "analogy": "전 세계 전화번호부를 한 건물에만 두면, 그 건물에 불이 나거나 전화가 몰리면 모두가 번호를 찾지 못합니다. 그래서 여러 곳에 나눠 둡니다.",
     "examples": [
      {
       "title": "부하 분산 예",
       "code": "이름 www.example.com → IP 3개 (서버 3대)\n질의마다 주소 순서를 바꿔 돌려주면 요청이 세 서버로 나뉨",
       "lang": "",
       "codeLabel": "풀이",
       "out": "",
       "note": "동작 예는 교재 보충",
       "error": false
      }
     ],
     "steps": [
      "DNS의 네 가지 서비스를 정리합니다.",
      "중앙집중식 문제 네 가지를 떠올립니다.",
      "결론: 확장성을 위해 분산·계층 구조."
     ],
     "trap": [
      "하나의 이름에 여러 IP 주소가 연관될 수 있습니다(부하 분산)."
     ],
     "recap": "DNS 서비스: 이름→IP, host·mail server aliasing, 부하 분산. 중앙집중은 고장·트래픽·거리·관리 문제 → 확장성 없음.",
     "source": "PDF 58쪽"
    },
    "quizzes": [
     [
      "원문이 든 DNS 서비스가 아닌 것은?",
      [
       "IP 주소 동적 할당",
       "호스트이름과 IP 주소의 변환",
       "host aliasing",
       "부하 분산"
      ],
      "IP 주소 동적 할당은 DHCP입니다."
     ],
     [
      "DNS를 중앙집중식으로 하지 않는 이유에 대한 원문의 결론은?",
      [
       "확장성이 없다",
       "보안이 너무 강하다",
       "이름이 너무 짧다"
      ],
      "원문: A: 확장성이 없다!"
     ]
    ],
    "image": "pages/dc12-58.jpg",
    "text": "DNS: 서비스 , 구조\nDNS 서비스\n 호스트이름과 IP 주소의\n변환\n host aliasing\n• 정식이름 (canonical\nname), 별칭 (alias\nname)\n mail server aliasing\n 부하 분산\n• 중복된 웹 서버들 :\n여러 IP 주소가\n하나의 이름에\n연관되어 있음\n중앙집중식의 문제 ?\n 서버의 고장이 전체를\n마비시킴\n 트래픽의 양\n 중앙집중\n데이터베이스까지의 거리\n 유지관리\nA: 확장성이 없다 !",
    "quiz": [
     "원문이 든 DNS 서비스가 아닌 것은?",
     [
      "IP 주소 동적 할당",
      "호스트이름과 IP 주소의 변환",
      "host aliasing",
      "부하 분산"
     ],
     "IP 주소 동적 할당은 DHCP입니다."
    ]
   },
   {
    "page": 59,
    "title": "DNS: 분산 계층 데이터베이스",
    "explanation": "DNS는 계층 구조입니다. 맨 위에 Root DNS Servers, 그 아래 com·org·edu 등 DNS servers(TLD), 그 아래 yahoo.com, amazon.com, pbs.org, poly.edu, umass.edu 등의 DNS servers(책임 서버)가 있습니다. 클라이언트가 www.amazon.com의 IP 주소를 찾으려면, root server에 질의해 com DNS server를 알아내고, .com DNS server에 질의해 amazon.com DNS server를 알아내고, amazon.com DNS server에 질의해 www.amazon.com의 IP 주소를 얻습니다.",
    "kind": "lesson",
    "lesson": {
     "core": [
      "계층: Root DNS Servers → com/org/edu DNS servers → amazon.com/umass.edu 등 DNS servers.",
      "① root server에 질의 → com DNS server를 알아냄.",
      "② .com DNS server에 질의 → amazon.com DNS server를 알아냄.",
      "③ amazon.com DNS server에 질의 → www.amazon.com의 IP 주소."
     ],
     "analogy": "주소를 나라 → 도시 → 동네 순으로 좁혀 가며 묻는 것과 같습니다. 나라 안내소(root)는 도시 안내소(com)를, 도시 안내소는 동네 안내소(amazon.com)를 알려 줍니다.",
     "examples": [
      {
       "title": "www.umass.edu 찾기",
       "code": "root → \"edu DNS server로 가세요\"\nedu DNS server → \"umass.edu DNS server로 가세요\"\numass.edu DNS server → www.umass.edu의 IP",
       "lang": "",
       "codeLabel": "풀이",
       "out": "",
       "note": "",
       "error": false
      }
     ],
     "steps": [
      "도메인 이름을 오른쪽(최상위)부터 읽습니다.",
      "root → TLD(.com/.edu) → 해당 도메인의 서버 순으로 내려갑니다.",
      "마지막 서버가 IP 주소를 알려 줍니다."
     ],
     "trap": [
      "root 서버가 www.amazon.com의 IP를 직접 알려 주는 것이 아닙니다. 다음에 물을 서버를 알려 줍니다."
     ],
     "recap": "DNS 계층: root → TLD(com, edu …) → 책임 서버(amazon.com …). 위에서 아래로 차례로 질의.",
     "source": "PDF 59쪽"
    },
    "quizzes": [
     [
      "www.amazon.com의 IP를 찾을 때 root server가 알려 주는 것은?",
      [
       "com DNS server",
       "www.amazon.com의 IP 주소",
       "amazon.com 웹 페이지"
      ],
      "원문: 클라이언트는 root server에 질의해 com DNS server를 알아낸다."
     ],
     [
      "www.amazon.com의 IP 주소를 최종적으로 알려 주는 서버는?",
      [
       "amazon.com DNS server",
       "root DNS server",
       ".com DNS server"
      ],
      "원문 세 번째 단계."
     ]
    ],
    "image": "pages/dc12-59.jpg",
    "text": "DNS: 분산 계층 데이터베이스\nRoot DNS Servers\n…\n…\ncom DNS servers\norg DNS servers\nyahoo.com\namazon.com\nDNS servers DNS servers\npbs.org\nDNS servers\nedu DNS servers\npoly.edu\numass.edu\nDNS serversDNS servers\n클라이언트가 www.amazon.com 의 IP 주소를 찾는 과정 :\n 클라이언트는 root server 에 질의해 com DNS server 를\n알아낸다\n 클라이언트는 .com DNS server 에 질의해 amazon.com DNS\nserver 를 알아낸다\n 클라이언트는 amazon.com DNS server 에 질의해\nwww.amazon.com 의 IP 주소를 알아낸다",
    "quiz": [
     "www.amazon.com의 IP를 찾을 때 root server가 알려 주는 것은?",
     [
      "com DNS server",
      "www.amazon.com의 IP 주소",
      "amazon.com 웹 페이지"
     ],
     "원문: 클라이언트는 root server에 질의해 com DNS server를 알아낸다."
    ]
   },
   {
    "page": 60,
    "title": "Root name server",
    "explanation": "지역(로컬) name server가 이름을 변환하려 할 때 root name server에 접속합니다. root name server는 매핑 정보를 모르면 책임 서버에 접속해 매핑 정보를 얻고, 지역 네임 서버에 돌려줍니다. 전 세계에 13개의 논리적 root name \"server\"(a~m)가 있고, 각 server는 여러 곳에 복제되어 있습니다(예: c. Cogent, j. Verisign 69 other sites, l. ICANN 41 other sites, k. RIPE London, m. WIDE Tokyo 등).",
    "kind": "lesson",
    "lesson": {
     "core": [
      "로컬 name server가 이름 변환할 때 root name server에 접속.",
      "root name server: 매핑 정보를 모르면 책임 서버에 접속 → 정보를 얻어 지역 네임 서버에 돌려줌(원문 설명).",
      "전 세계 13개의 logical root name \"servers\"(a~m).",
      "각 \"server\"는 중복(replicated) — 여러 사이트에 복제."
     ],
     "analogy": "13개의 \"본부\"가 있는데, 각 본부는 세계 곳곳에 같은 지점을 여러 개 두고 있습니다.",
     "examples": [
      {
       "title": "원문 지도 일부",
       "code": "a. Verisign, Los Angeles (5 other sites)\nj. Verisign, Dulles VA (69 other sites)\nl. ICANN Los Angeles (41 other sites)\nk. RIPE London (17 other sites)\nm. WIDE Tokyo (5 other sites)",
       "lang": "",
       "codeLabel": "풀이",
       "out": "논리적 서버 13개, 물리적 사이트는 훨씬 많음",
       "note": "",
       "error": false,
       "outLabel": "답"
      }
     ],
     "steps": [
      "로컬 DNS 서버가 모르는 이름을 받으면 root부터 묻습니다.",
      "root는 13개 논리 서버 중 하나(복제된 사이트)에 접속됩니다."
     ],
     "trap": [
      "\"13개\"는 논리적 root 서버 수입니다. 물리적 장비는 각각 여러 곳에 복제되어 훨씬 많습니다."
     ],
     "recap": "Root name server: 논리적으로 13개(a~m), 각각 여러 곳에 복제. 로컬 서버가 변환할 때 접속.",
     "source": "PDF 60쪽"
    },
    "quizzes": [
     [
      "원문에 따르면 전 세계 logical root name server의 수는?",
      [
       "13",
       "5",
       "255"
      ],
      "원문: 전세계에 13개의 logical root name \"servers\"."
     ],
     [
      "각 root \"server\"에 대해 원문이 말한 것은?",
      [
       "중복되어 있다(replicated)",
       "한 대뿐이다",
       "매일 꺼진다"
      ],
      "원문: 각 \"server\"는 중복되어 있음(replicated)."
     ]
    ],
    "image": "pages/dc12-60.jpg",
    "text": "DNS: root name servers\n 지역 name server 가 이름을 변환하고자 할 때 접속한다\n root name server:\n• 매핑 정보를 모르면 책임 서버에 접속\n• 매핑 정보를 얻는다\n• 지역 네임 서버에 그 정보를 돌려준다\nc. Cogent, Herndon, VA (5 other sites)\nd. U Maryland College Park, MD\nh. ARL Aberdeen, MD\nj. Verisign, Dulles VA (69 other sites )\ne. NASA Mt View, CA\nf. Internet Software C.\nPalo Alto, CA (and 48 other\nsites)\na. Verisign, Los Angeles CA\n(5 other sites)\nb. USC-ISI Marina del Rey, CA\nl. ICANN Los Angeles, CA\n(41 other sites)\ng. US DoD Columbus,\nOH (5 other sites)\n참조 : http://www.root-servers.org/\nk. RIPE London (17 other sites)\ni. Netnod, Stockholm (37 other sites)\nm. WIDE Tokyo\n(5 other sites)\n전세계에 13 개의 logical\nroot name “servers”\n• 각 “ server” 는 중복되어\n있음 (replicated)",
    "quiz": [
     "원문에 따르면 전 세계 logical root name server의 수는?",
     [
      "13",
      "5",
      "255"
     ],
     "원문: 전세계에 13개의 logical root name \"servers\"."
    ]
   },
   {
    "page": 61,
    "title": "TLD 서버와 책임 DNS 서버",
    "explanation": "최상위 레벨 도메인(TLD, top-level domain) 서버는 com, org, net, edu, aero, jobs, museums 등과 국가 최상위 도메인(uk, fr, ca, kr 등)을 책임집니다. Network Solutions가 .com TLD 서버를, Educause가 .edu TLD 서버를 관리합니다. 책임(authoritative) DNS 서버는 각 기관이 가진 DNS 서버로, 기관 내 호스트들의 이름–IP 매핑을 제공하며, 기관이 직접 관리하거나 인터넷 서비스 제공자가 관리합니다.",
    "kind": "lesson",
    "lesson": {
     "core": [
      "TLD 서버: com, org, net, edu, aero, jobs, museums, 국가 도메인(uk, fr, ca, kr).",
      ".com TLD 서버: Network Solutions 관리 / .edu TLD 서버: Educause 관리.",
      "책임(authoritative) DNS 서버: 기관마다, 기관 내 호스트의 이름–IP 매핑 제공.",
      "책임 서버 관리: 기관 자체 또는 ISP."
     ],
     "analogy": "TLD 서버는 \".com 동네\", \".kr 나라\" 같은 큰 구역 안내소이고, 책임 서버는 각 회사·학교가 직접 운영하는 내부 전화번호부입니다.",
     "examples": [
      {
       "title": "누가 무엇을 아나",
       "code": ".edu TLD 서버(Educause): \"umass.edu의 책임 서버는 dns.umass.edu\"\numass.edu 책임 서버: \"gaia.cs.umass.edu = 128.119.245.12\"",
       "lang": "",
       "codeLabel": "풀이",
       "out": "",
       "note": "IP 값은 11쪽 예",
       "error": false
      }
     ],
     "steps": [
      "도메인의 맨 끝(TLD)을 봅니다.",
      "TLD 서버가 기관의 책임 서버를 알려 줍니다.",
      "책임 서버가 최종 매핑을 줍니다."
     ],
     "trap": [
      "국가 도메인(kr, uk 등)도 TLD입니다."
     ],
     "recap": "TLD 서버: com·org·edu·국가 도메인(.com=Network Solutions, .edu=Educause). 책임 서버: 기관 내 호스트의 이름–IP 매핑.",
     "source": "PDF 61쪽"
    },
    "quizzes": [
     [
      "원문에서 .edu TLD 서버를 관리하는 곳은?",
      [
       "Educause",
       "Network Solutions",
       "ICANN"
      ],
      "원문: Educause사가 .edu TLD 서버를 관리함."
     ],
     [
      "기관 내 호스트들의 이름–IP 매핑을 제공하는 서버는?",
      [
       "책임(authoritative) DNS 서버",
       "root DNS 서버",
       "TLD 서버"
      ],
      "원문: 책임 DNS 서버 — 기관 내 호스트들의 이름-IP 매핑 제공."
     ],
     [
      "원문에서 TLD의 예가 아닌 것은?",
      [
       "amazon",
       "com",
       "kr"
      ],
      "amazon.com의 amazon은 TLD가 아니라 그 아래 도메인입니다."
     ]
    ],
    "image": "pages/dc12-61.jpg",
    "text": "TLD 서버 , 책임 DNS 서버\n최상위 레벨 도메인 (top-level domain, TLD) 서버 :\n• com, org, net, edu, aero, jobs, museums 등과\n최상위 국가 도메인 ( 예 : uk, fr, ca, kr) 을 책임진다\n• Network Solutions 사가 .com TLD 서버를 관리함\n• Educause 사가 .edu TLD 서버를 관리함\n책임 (authoritative) DNS 서버 :\n• 각 기관은 자신의 DNS server 를 가지고 , 기관 내\n호스트들의 이름 -IP 매핑을 제공한다\n• 기관에서 자체적으로 관리하거나 , 또는 인터넷 서비스\n제공자가 관리한다",
    "quiz": [
     "원문에서 .edu TLD 서버를 관리하는 곳은?",
     [
      "Educause",
      "Network Solutions",
      "ICANN"
     ],
     "원문: Educause사가 .edu TLD 서버를 관리함."
    ]
   },
   {
    "page": 62,
    "title": "로컬 DNS name server",
    "explanation": "로컬 DNS 서버는 계층 구조에 정확히 들어맞지는 않습니다. 각 ISP(지역 ISP, 기업, 대학)에 하나씩 있으며 \"default name server\"라고도 합니다. 호스트가 DNS 질의를 하면 로컬 DNS 서버로 보내지고, 로컬 서버는 최근의 이름–주소 변환 쌍을 캐시에 보관하며(시간이 지나 주소가 바뀌었을 수도 있음), 프록시 역할을 해 질의를 DNS 계층 구조로 전달합니다.",
    "kind": "lesson",
    "lesson": {
     "core": [
      "계층 구조에 정확히 들어맞지 않음.",
      "ISP(지역 ISP, 기업, 대학)마다 하나 — \"default name server\".",
      "호스트의 DNS 질의는 로컬 DNS 서버로 감.",
      "최근 이름–주소 변환 쌍을 캐시에 보관(주소가 바뀌었을 수 있음).",
      "프록시 역할: 질의를 DNS 계층 구조에 전달."
     ],
     "analogy": "로컬 DNS 서버는 회사 비서입니다. 내가 묻는 번호를 대신 찾아 주고, 최근 찾은 번호는 메모해 두었다 바로 알려 줍니다.",
     "examples": [
      {
       "title": "캐시 적중",
       "code": "오전: 직원 A가 www.yahoo.com 질의 → 로컬 서버가 계층을 따라 찾고 캐시에 저장\n오후: 직원 B가 같은 이름 질의 → 캐시에서 바로 응답",
       "lang": "",
       "codeLabel": "풀이",
       "out": "",
       "note": "",
       "error": false
      }
     ],
     "steps": [
      "호스트가 로컬 DNS 서버에 묻습니다.",
      "캐시에 있으면 바로 답합니다.",
      "없으면 계층 구조(root, TLD, 책임)에 대신 물어 답합니다."
     ],
     "trap": [
      "로컬 DNS 서버는 root–TLD–책임 계층에 속하지 않지만, 질의의 출발점입니다."
     ],
     "recap": "로컬 DNS 서버(default name server): ISP마다 하나, 캐시 보관, 프록시로 계층 구조에 질의.",
     "source": "PDF 62쪽"
    },
    "quizzes": [
     [
      "로컬 DNS 서버의 다른 이름은?",
      [
       "default name server",
       "root name server",
       "authoritative server"
      ],
      "원문: \"default name server\"라고도 한다."
     ],
     [
      "로컬 DNS 서버가 하는 일이 아닌 것은?",
      [
       "TLD 도메인을 관리한다",
       "최근 변환 쌍을 캐시에 보관한다",
       "질의를 DNS 계층 구조에 전달한다"
      ],
      "TLD 관리는 TLD 서버 운영 기관의 일입니다."
     ]
    ],
    "image": "pages/dc12-62.jpg",
    "text": "로컬 DNS name server\n 계층 구조에 정확히 들어맞지는 않는다\n 각 ISP ( 지역 ISP, 기업 , 대학 ) 에 하나씩 있다\n• “default name server” 라고도 한다\n 호스트가 DNS 질의를 하면 , 로컬 DNS\n서버에 보내어진다\n• 캐시에 최근의 이름 - 주소 변환쌍을 보관하고 있음\n( 시간이 지나서 주소가 바뀌었을 수도 있음 !)\n• 프록시 (proxy) 역할을 하여 , 질의를 DNS 계층\n구조에 전달함",
    "quiz": [
     "로컬 DNS 서버의 다른 이름은?",
     [
      "default name server",
      "root name server",
      "authoritative server"
     ],
     "원문: \"default name server\"라고도 한다."
    ]
   },
   {
    "page": 63,
    "title": "DNS 이름 변환: 반복적 질의(iterated query)",
    "explanation": "호스트 cis.poly.edu가 gaia.cs.umass.edu의 IP 주소를 원합니다. 반복적 질의에서는 질의를 받은 서버가 \"난 모르지만 이 서버에 물어보세요\"라며 다음에 접속할 서버의 이름을 돌려줍니다. 순서: 1 요청 호스트 → 로컬 DNS(dns.poly.edu), 2·3 로컬 ↔ root, 4·5 로컬 ↔ TLD, 6·7 로컬 ↔ 책임 DNS(dns.cs.umass.edu), 8 로컬 → 요청 호스트.",
    "kind": "lesson",
    "lesson": {
     "core": [
      "상황: cis.poly.edu가 gaia.cs.umass.edu의 IP를 원함.",
      "반복적 질의: 질의받은 서버가 다음에 접속할 서버의 이름을 돌려줌 — \"난 모르지만, 이 서버에 물어 보세요\".",
      "1: 호스트 → 로컬 DNS(dns.poly.edu).",
      "2·3: 로컬 ↔ root / 4·5: 로컬 ↔ TLD / 6·7: 로컬 ↔ 책임 DNS(dns.cs.umass.edu).",
      "8: 로컬 → 호스트(IP 주소)."
     ],
     "analogy": "비서(로컬 서버)가 직접 여러 안내소에 차례로 전화를 겁니다. 각 안내소는 \"다음엔 저기에 물어보세요\"라고만 알려 줍니다.",
     "examples": [
      {
       "title": "메시지 8개",
       "code": "1 호스트 → 로컬\n2 로컬 → root       3 root → 로컬 (\"edu TLD에 물어보세요\")\n4 로컬 → TLD        5 TLD → 로컬 (\"dns.cs.umass.edu에 물어보세요\")\n6 로컬 → 책임 서버  7 책임 서버 → 로컬 (IP 주소)\n8 로컬 → 호스트",
       "lang": "",
       "codeLabel": "풀이",
       "out": "총 8개 메시지",
       "note": "",
       "error": false,
       "outLabel": "답"
      }
     ],
     "steps": [
      "호스트가 로컬 서버에 묻습니다.",
      "로컬 서버가 root, TLD, 책임 서버에 차례로 직접 묻습니다.",
      "각 서버는 다음 서버 이름을 돌려줍니다.",
      "책임 서버의 답을 로컬 서버가 호스트에 전달합니다."
     ],
     "trap": [
      "반복적 질의에서 일을 많이 하는 것은 로컬 DNS 서버입니다. root·TLD는 다음 서버만 알려 줍니다."
     ],
     "recap": "반복적 질의: 로컬 서버가 root → TLD → 책임 서버에 차례로 묻고, 각 서버는 \"다음 서버\"를 알려 줌. 메시지 1~8.",
     "source": "PDF 63쪽"
    },
    "quizzes": [
     [
      "반복적 질의에서 질의를 받은 서버가 돌려주는 것은?",
      [
       "다음에 접속할 서버의 이름",
       "항상 최종 IP 주소",
       "오류 메시지"
      ],
      "원문: 질의를 받은 서버는 다음에 접속할 서버의 이름을 돌려준다."
     ],
     [
      "원문 반복적 질의 예에서 root, TLD, 책임 서버에 차례로 질의하는 것은?",
      [
       "로컬 DNS 서버(dns.poly.edu)",
       "요청 호스트(cis.poly.edu)",
       "root 서버"
      ],
      "그림의 2~7 메시지는 모두 로컬 DNS 서버와 오갑니다."
     ]
    ],
    "image": "pages/dc12-63.jpg",
    "text": "DNS 이름 변환의 예\nroot DNS server\n2\n 호스트 cis.poly.edu\n가\ngaia.cs.umass.edu 의\nIP 주소를 원한다\n반복적 질의\n(iterated query):\n 질의를 받은 서버는\n다음에 접속할 서버의\n이름을 돌려준다\n “ 난 모르지만 , 이\n서버에 물어 보세요”\n3\n4\nTLD DNS server\n5\nlocal DNS server\ndns.poly.edu\n1\n요청 호스트\n8\n7\n6\n책임 DNS server\ndns.cs.umass.edu\ncis.poly.edu\ngaia.cs.umass.edu",
    "quiz": [
     "반복적 질의에서 질의를 받은 서버가 돌려주는 것은?",
     [
      "다음에 접속할 서버의 이름",
      "항상 최종 IP 주소",
      "오류 메시지"
     ],
     "원문: 질의를 받은 서버는 다음에 접속할 서버의 이름을 돌려준다."
    ]
   },
   {
    "page": 64,
    "title": "DNS 이름 변환: 재귀적 질의(recursive query)",
    "explanation": "재귀적 질의에서는 질의를 받은 네임 서버가 주소를 알아내서 돌려줍니다. 원문 그림 순서: 1 호스트 → 로컬, 2 로컬 → root, 3 root → TLD, 4 TLD → 책임 서버, 5 책임 서버 → TLD, 6 TLD → root, 7 root → 로컬, 8 로컬 → 호스트. 원문은 \"상위 계층에 과부하?\"라고 묻습니다.",
    "kind": "lesson",
    "lesson": {
     "core": [
      "재귀적 질의: 질의받은 네임 서버가 직접 주소를 알아내 돌려줌.",
      "1 호스트 → 로컬, 2 로컬 → root, 3 root → TLD, 4 TLD → 책임 서버.",
      "5 책임 → TLD, 6 TLD → root, 7 root → 로컬, 8 로컬 → 호스트.",
      "질문: 상위 계층(root, TLD)에 과부하?"
     ],
     "analogy": "반복적 질의가 \"비서가 직접 여기저기 전화\"라면, 재귀적 질의는 \"본부에 맡기면 본부가 지점에, 지점이 하위 지점에 대신 물어 답을 거꾸로 전달\"하는 방식입니다.",
     "examples": [
      {
       "title": "반복 vs 재귀",
       "code": "반복적: root·TLD는 \"다음 서버 이름\"만 알려 줌 → 로컬 서버가 다 물어봄\n재귀적: root가 TLD에, TLD가 책임 서버에 대신 물어 답을 돌려줌 → root·TLD가 일을 많이 함",
       "lang": "",
       "codeLabel": "풀이",
       "out": "",
       "note": "",
       "error": false
      }
     ],
     "steps": [
      "호스트 → 로컬 → root로 질의가 갑니다.",
      "root가 TLD에, TLD가 책임 서버에 대신 묻습니다.",
      "답이 거꾸로 전달됩니다(책임 → TLD → root → 로컬 → 호스트)."
     ],
     "trap": [
      "재귀적 질의는 root·TLD 같은 상위 계층 서버에 부담을 줍니다(원문 질문 \"상위 계층에 과부하?\")."
     ],
     "recap": "재귀적 질의: 질의받은 서버가 대신 끝까지 알아내 돌려줌. 메시지 1~8이 계층을 내려갔다 올라옴. 상위 계층 과부하 우려.",
     "source": "PDF 64쪽"
    },
    "quizzes": [
     [
      "재귀적 질의에서 질의를 받은 네임 서버가 하는 일은?",
      [
       "주소를 알아내서 돌려준다",
       "다음 서버 이름만 알려 준다",
       "질의를 버린다"
      ],
      "원문: 질의를 받은 네임 서버는 주소를 알아내서 돌려준다."
     ],
     [
      "원문이 재귀적 질의에 대해 제기한 우려는?",
      [
       "상위 계층에 과부하",
       "로컬 서버의 캐시 낭비",
       "UDP 포트 부족"
      ],
      "원문: 상위 계층에 과부하?"
     ],
     [
      "원문 재귀적 질의 그림에서 메시지 3은?",
      [
       "root → TLD",
       "TLD → root",
       "로컬 → root"
      ],
      "1 호스트→로컬, 2 로컬→root, 3 root→TLD."
     ]
    ],
    "image": "pages/dc12-64.jpg",
    "text": "DNS 이름 변환의 예\nroot DNS server\n2\n재귀적 질의\n3\n7\n6\n(recursive\nquery):\n 질의를 받은 네임\n서버는 주소를\n알아내서 돌려준다\n 상위 계층에 과부하 ?\nTLD DNS\nserver\nlocal DNS server\ndns.poly.edu\n1\n요청 호스트\n5\n4\n8\n책임 DNS server\ndns.cs.umass.edu\ncis.poly.edu\ngaia.cs.umass.edu",
    "quiz": [
     "재귀적 질의에서 질의를 받은 네임 서버가 하는 일은?",
     [
      "주소를 알아내서 돌려준다",
      "다음 서버 이름만 알려 준다",
      "질의를 버린다"
     ],
     "원문: 질의를 받은 네임 서버는 주소를 알아내서 돌려준다."
    ]
   },
   {
    "page": 65,
    "title": "DNS 캐싱과 갱신",
    "explanation": "네임 서버는 매핑 정보를 얻으면 캐시에 저장합니다. 캐시 정보는 일정 시간(TTL) 후 무효화됩니다. TLD 서버 정보는 로컬 네임 서버에 캐싱되므로 root name server에 매번 질의할 필요가 없습니다. 캐시 내용은 낡은 정보일 수도 있습니다(best effort 방식의 이름–주소 변환). 호스트가 IP 주소를 바꾸면 TTL이 만료될 때까지 찾지 못할 수 있습니다. 갱신·통보 메커니즘이 IETF 표준(RFC 2136)으로 제안되었습니다.",
    "kind": "lesson",
    "lesson": {
     "core": [
      "네임 서버는 얻은 매핑을 캐시에 저장.",
      "캐시 정보는 TTL 후 무효화.",
      "TLD 서버 정보가 로컬 서버에 캐싱 → root에 매번 질의할 필요 없음.",
      "캐시가 낡을 수 있음 — best effort 이름–주소 변환. IP가 바뀌면 TTL 만료까지 못 찾을 수도.",
      "갱신/통보 메커니즘: RFC 2136."
     ],
     "analogy": "비서의 전화번호 메모에는 유효기간(TTL)이 있습니다. 그 사이 상대가 번호를 바꾸면 메모가 만료될 때까지 옛 번호로 걸 수 있습니다.",
     "examples": [
      {
       "title": "TTL 효과",
       "code": "TTL = 1시간인 레코드를 10:00에 캐시\n10:30에 서버 IP 변경 → 로컬 서버는 11:00까지 옛 IP를 답할 수 있음\n11:00 이후 질의 → 새로 조회해 새 IP",
       "lang": "",
       "codeLabel": "풀이",
       "out": "",
       "note": "시각 값은 예",
       "error": false
      }
     ],
     "steps": [
      "처음 질의 결과를 캐시에 넣습니다.",
      "TTL 동안은 캐시로 답합니다.",
      "TTL이 지나면 지우고 다시 조회합니다."
     ],
     "trap": [
      "DNS 캐시는 정확성을 보장하지 않습니다(best effort). 빠른 대신 잠시 낡은 정보를 줄 수 있습니다."
     ],
     "recap": "DNS 캐싱: TTL 동안 보관(TLD 정보 덕에 root 질의 감소), 낡을 수 있음(best effort), 갱신 RFC 2136.",
     "source": "PDF 65쪽"
    },
    "quizzes": [
     [
      "DNS 캐시 정보가 무효화되는 기준은?",
      [
       "TTL",
       "MTU",
       "RTT"
      ],
      "원문: 캐시의 정보는 일정시간(TTL) 후에 무효화된다."
     ],
     [
      "root name server에 매번 질의하지 않아도 되는 이유는?",
      [
       "TLD server 정보가 로컬 네임 서버에 캐싱되어서",
       "root 서버가 꺼져 있어서",
       "모든 호스트가 IP를 외워서"
      ],
      "원문: TLD server는 로컬 네임 서버에 캐싱된다. 그래서 root name server에 매번 질의할 필요가 없다."
     ]
    ],
    "image": "pages/dc12-65.jpg",
    "text": "DNS: 캐싱과 갱신\n 네임 서버가 매핑 정보를 얻으면 , 그것을 캐시에\n저장한다\n• 캐시의 정보는 일정시간 (TTL) 후에 무효화된다\n• TLD server 는 로컬 네임 서버에 캐싱된다\n• 그래서 root name server 에 매번 질의할 필요가 없다\n 캐싱된 내용은 낡은 정보일 수도… (best effort\n방식의 이름 - 주소 변환임 !)\n• 만일 해당 이름의 호스트가 IP 주소를 바꾸면 , TTL 이\n만료될 때까지 찾지 못할 수도 있음\n 갱신 / 통보 메커니즘이 IETF 표준으로 제안됨\n• RFC 2136",
    "quiz": [
     "DNS 캐시 정보가 무효화되는 기준은?",
     [
      "TTL",
      "MTU",
      "RTT"
     ],
     "원문: 캐시의 정보는 일정시간(TTL) 후에 무효화된다."
    ]
   },
   {
    "page": 66,
    "title": "DNS 자원 레코드(RR)",
    "explanation": "DNS는 자원 레코드(resource records, RR)를 저장한 분산 DB입니다. RR 형식은 (name, value, type, ttl)입니다. type=A: name은 호스트 이름, value는 IP 주소. type=NS: name은 도메인(예: foo.com), value는 그 도메인의 책임 네임 서버 이름. type=CNAME: name은 별칭, value는 정식 이름(예: www.ibm.com은 실제로 servereast.backup2.ibm.com). type=MX: value는 name과 연관된 메일 서버 이름.",
    "kind": "lesson",
    "lesson": {
     "core": [
      "RR 형식: (name, value, type, ttl).",
      "A: name = 호스트 이름, value = IP 주소.",
      "NS: name = 도메인, value = 그 도메인의 책임 네임 서버 이름.",
      "CNAME: name = 별칭, value = 정식 이름 (www.ibm.com → servereast.backup2.ibm.com).",
      "MX: value = name과 연관된 메일 서버 이름."
     ],
     "analogy": "전화번호부 항목 종류: A는 \"이름 → 번호\", NS는 \"이 동네 안내소\", CNAME은 \"별명 → 본명\", MX는 \"이 회사의 우편 담당\".",
     "examples": [
      {
       "title": "레코드 읽기",
       "code": "(www.foo.com, 1.2.3.4, A, ttl)          → www.foo.com의 IP는 1.2.3.4\n(foo.com, dns.foo.com, NS, ttl)          → foo.com의 책임 서버는 dns.foo.com\n(www.ibm.com, servereast.backup2.ibm.com, CNAME, ttl)\n(foo.com, mail.foo.com, MX, ttl)          → foo.com의 메일 서버",
       "lang": "",
       "codeLabel": "풀이",
       "out": "",
       "note": "foo.com 값들은 형식을 보여 주는 예",
       "error": false
      }
     ],
     "steps": [
      "type을 먼저 봅니다.",
      "type에 따라 name과 value의 의미를 해석합니다."
     ],
     "trap": [
      "CNAME의 value는 IP 주소가 아니라 정식 이름입니다. IP는 그 정식 이름의 A 레코드에서 얻습니다."
     ],
     "recap": "RR (name, value, type, ttl): A(호스트→IP), NS(도메인→책임 서버), CNAME(별칭→정식 이름), MX(→메일 서버).",
     "source": "PDF 66쪽"
    },
    "quizzes": [
     [
      "호스트 이름을 IP 주소로 매핑하는 RR type은?",
      [
       "A",
       "NS",
       "MX"
      ],
      "원문: type=A — name: 호스트이름, value: IP 주소."
     ],
     [
      "도메인의 책임 네임 서버 이름을 알려 주는 RR type은?",
      [
       "NS",
       "CNAME",
       "A"
      ],
      "원문: type=NS — value: 이 도메인의 책임 네임 서버의 이름."
     ],
     [
      "별칭을 정식 이름에 연결하는 RR type은?",
      [
       "CNAME",
       "MX",
       "NS"
      ],
      "원문: type=CNAME — name: 별칭, value: 정식 이름."
     ]
    ],
    "image": "pages/dc12-66.jpg",
    "text": "DNS 레코드\nDNS: 자원레코드 (resource records, RR) 가 저장된 분산\nDB\nRR 형식 : (name, value, type, ttl)\ntype=A\n name: 호스트이름\n value: IP 주소\ntype=NS\n• name: 도메인 ( 예 :\nfoo.com)\n• value: 이 도메인의\n책임 네임 서버의 이름\ntype=CNAME\n name: 별칭\n 예를 들어 www.ibm.com 은 사실\nservereast.backup2.ibm.com\n value: 정식 이름\ntype=MX\n value: name 과 연관된 메일\n서버의 이름",
    "quiz": [
     "호스트 이름을 IP 주소로 매핑하는 RR type은?",
     [
      "A",
      "NS",
      "MX"
     ],
     "원문: type=A — name: 호스트이름, value: IP 주소."
    ]
   },
   {
    "page": 67,
    "title": "DNS 메시지 형식 (1): 헤더",
    "explanation": "DNS query와 reply 메시지는 같은 형식을 씁니다. 메시지 헤더의 identification은 질의를 위한 16비트 번호로, 그 질의에 대한 응답은 같은 번호를 씁니다. flags는 query/reply 구분, recursion desired, recursion available, reply is authoritative를 나타냅니다. 그 뒤에 # questions, # answer RRs, # authority RRs, # additional RRs 필드가 있습니다(각 2바이트).",
    "kind": "lesson",
    "lesson": {
     "core": [
      "query와 reply는 같은 형식.",
      "identification: 16 bit, 응답은 질의와 같은 번호.",
      "flags: query or reply / recursion desired / recursion available / reply is authoritative.",
      "# questions, # answer RRs, # authority RRs, # additional RRs."
     ],
     "analogy": "질문지와 답안지 양식이 같고, 맨 위 일련번호(identification)로 어느 질문의 답인지 맞춥니다.",
     "examples": [
      {
       "title": "짝 맞추기",
       "code": "질의: identification = 0x1a2b, flags: query, recursion desired\n응답: identification = 0x1a2b, flags: reply, (authoritative 여부 표시)",
       "lang": "",
       "codeLabel": "풀이",
       "out": "",
       "note": "번호 값은 예",
       "error": false
      }
     ],
     "steps": [
      "identification으로 질의와 응답을 짝짓습니다.",
      "flags로 질의/응답, 재귀 요청·가능 여부, 책임 응답 여부를 확인합니다.",
      "개수 필드로 각 구역의 항목 수를 압니다."
     ],
     "trap": [
      "identification은 16비트입니다(원문 \"16 bit # for query\")."
     ],
     "recap": "DNS 메시지: query·reply 같은 형식. 헤더 = identification(16비트) + flags(질의/응답, 재귀, 책임) + 각 구역 개수.",
     "source": "PDF 67쪽"
    },
    "quizzes": [
     [
      "DNS 질의와 응답을 짝짓는 필드는?",
      [
       "identification",
       "flags",
       "# questions"
      ],
      "원문: identification — reply to query uses same #."
     ],
     [
      "DNS 메시지 flags가 나타내지 않는 것은?",
      [
       "TTL 값",
       "query or reply",
       "recursion desired",
       "reply is authoritative"
      ],
      "원문 flags 목록에 TTL은 없습니다."
     ],
     [
      "DNS identification 필드의 크기는?",
      [
       "16 bit",
       "32 bit",
       "8 bit"
      ],
      "원문: identification: 16 bit #."
     ]
    ],
    "image": "pages/dc12-67.jpg",
    "text": "DNS protocol, messages\n query 와 reply 메시지는 같은 형식을 사용함\n2 bytes\n2 bytes\nmessage header\nidentification\nflags\n identification: 16 bit # for\nquery, reply to query uses\nsame #\n flags:\n query or reply\n recursion desired\n recursion available\n reply is authoritative\n# questions\n# answer RRs\n# authority RRs\n# additional RRs\nquestions (variable # of questions)\nanswers (variable # of RRs)\nauthority (variable # of RRs)\nadditional info (variable # of RRs)",
    "quiz": [
     "DNS 질의와 응답을 짝짓는 필드는?",
     [
      "identification",
      "flags",
      "# questions"
     ],
     "원문: identification — reply to query uses same #."
    ]
   },
   {
    "page": 68,
    "title": "DNS 메시지 형식 (2): 본문 구역",
    "explanation": "헤더 뒤에는 네 구역이 옵니다. questions(가변 개수): 질의의 name, type 필드. answers(가변 개수 RR): 질의에 대한 응답 RR. authority(가변 개수 RR): 책임 서버에 대한 레코드. additional info(가변 개수 RR): 사용될 수 있는 추가적인 \"도움이 되는\" 정보.",
    "kind": "lesson",
    "lesson": {
     "core": [
      "questions: 질의의 name, type.",
      "answers: 질의에 대한 응답 RR들.",
      "authority: 책임 서버들에 대한 레코드.",
      "additional info: 추가로 쓸 수 있는 \"helpful\" 정보."
     ],
     "analogy": "답안지에 \"질문 다시 적기(questions) – 정답(answers) – 출처(authority) – 참고 자료(additional)\" 칸이 있는 것과 같습니다.",
     "examples": [
      {
       "title": "MX 질의 응답 예(보충)",
       "code": "questions: (foo.com, MX)\nanswers: (foo.com, mail.foo.com, MX)\nadditional: (mail.foo.com, 1.2.3.5, A)  ← 메일 서버 IP를 미리 알려 줌",
       "lang": "",
       "codeLabel": "풀이",
       "out": "",
       "note": "additional의 쓰임을 보여 주는 보충 예",
       "error": false
      }
     ],
     "steps": [
      "questions 구역에서 무엇을 물었는지 봅니다.",
      "answers 구역에서 답 RR을 읽습니다.",
      "authority·additional 구역에서 추가 정보를 봅니다."
     ],
     "trap": [
      "네 구역의 항목 개수는 헤더의 # 필드(67쪽)에 적혀 있습니다."
     ],
     "recap": "DNS 본문: questions(name, type) / answers(응답 RR) / authority(책임 서버 RR) / additional(도움 정보).",
     "source": "PDF 68쪽"
    },
    "quizzes": [
     [
      "질의에 대한 응답 RR이 들어가는 구역은?",
      [
       "answers",
       "questions",
       "authority"
      ],
      "원문: answers — RRs in response to query."
     ],
     [
      "책임 서버에 대한 레코드가 들어가는 구역은?",
      [
       "authority",
       "additional info",
       "questions"
      ],
      "원문: authority — records for authoritative servers."
     ]
    ],
    "image": "pages/dc12-68.jpg",
    "text": "DNS protocol, messages\n2 bytes\n2 bytes\nidentification\nflags\n# questions\n# answer RRs\n# authority RRs\n# additional RRs\nname, type fields\nfor a query\nquestions (variable # of questions)\nRRs in response\nto query\nanswers (variable # of RRs)\nrecords for\nauthoritative servers\nauthority (variable # of RRs)\nadditional “helpful”\ninfo that may be used\nadditional info (variable # of RRs)",
    "quiz": [
     "질의에 대한 응답 RR이 들어가는 구역은?",
     [
      "answers",
      "questions",
      "authority"
     ],
     "원문: answers — RRs in response to query."
    ]
   },
   {
    "page": 69,
    "title": "DNS 데이터베이스에 레코드 넣기",
    "explanation": "예: \"Network Utopia\"라는 회사를 세우고 networkutopia.com을 DNS registrar(예: Network Solutions)에 등록합니다. 이때 책임 name server의 이름과 IP 주소(주 서버와 부 서버)를 제공하고, registrar는 .com TLD 서버에 RR 두 개를 넣습니다: (networkutopia.com, dns1.networkutopia.com, NS), (dns1.networkutopia.com, 212.212.212.1, A). 그리고 회사 책임 서버에 www.networkutopia.com에 대한 A 레코드와 networkutopia.com에 대한 MX 레코드를 만듭니다.",
    "kind": "lesson",
    "lesson": {
     "core": [
      "도메인을 DNS registrar(예: Network Solutions)에 등록.",
      "책임 name server의 이름·IP 주소 제공(주서버와 부서버).",
      "registrar가 .com TLD 서버에 RR 2개 삽입: (networkutopia.com, dns1.networkutopia.com, NS), (dns1.networkutopia.com, 212.212.212.1, A).",
      "책임 서버에: www.networkutopia.com의 A 레코드, networkutopia.com의 MX 레코드."
     ],
     "analogy": "새 가게를 도시 안내소(.com TLD)에 \"우리 가게 안내 데스크는 여기, 번호는 이것\"이라고 등록하고, 가게 안내 데스크(책임 서버)에는 매장·우편 창구 정보를 적어 둡니다.",
     "examples": [
      {
       "title": "누가 어디에 무엇을",
       "code": ".com TLD 서버: NS 레코드(networkutopia.com → dns1.networkutopia.com)\n                A 레코드(dns1.networkutopia.com → 212.212.212.1)\n회사 책임 서버: A(www.networkutopia.com → 웹 서버 IP), MX(networkutopia.com → 메일 서버)",
       "lang": "",
       "codeLabel": "풀이",
       "out": "",
       "note": "",
       "error": false
      }
     ],
     "steps": [
      "registrar에 도메인과 책임 서버 정보를 등록합니다.",
      "TLD 서버에 NS + A 레코드가 생깁니다.",
      "회사 책임 서버에 www의 A, 도메인의 MX를 만듭니다."
     ],
     "trap": [
      "TLD 서버에 NS만 넣으면 책임 서버 이름은 알아도 주소를 모릅니다. 그래서 그 서버의 A 레코드도 함께 넣습니다.",
      "원문의 \"networkuptopia\"는 \"networkutopia\"의 오타입니다."
     ],
     "recap": "도메인 등록: registrar → TLD에 (도메인, 책임 서버, NS) + (책임 서버, IP, A). 책임 서버에 www의 A, 도메인의 MX.",
     "source": "PDF 69쪽"
    },
    "quizzes": [
     [
      "registrar가 .com TLD 서버에 넣는 레코드 두 개의 type은?",
      [
       "NS와 A",
       "MX와 CNAME",
       "A와 MX"
      ],
      "원문: (networkutopia.com, dns1.networkutopia.com, NS), (dns1.networkutopia.com, 212.212.212.1, A)."
     ],
     [
      "원문 예에서 dns1.networkutopia.com의 IP 주소는?",
      [
       "212.212.212.1",
       "128.119.245.12",
       "10.0.0.1"
      ],
      "원문: (dns1.networkutopia.com, 212.212.212.1, A)."
     ],
     [
      "회사 책임 서버에 만드는 레코드로 원문이 든 것은?",
      [
       "www의 A 레코드와 도메인의 MX 레코드",
       "root 서버의 NS 레코드",
       "TLD 서버의 A 레코드"
      ],
      "원문 마지막 항목입니다."
     ]
    ],
    "review": {
     "original": "networkuptopia.com 이라는 이름을 DNS registrar 에 등록 / www.networkuptopia.com 에 대한 A 타입 레코드",
     "checked": "같은 쪽의 레코드 예(networkutopia.com, dns1.networkutopia.com)와 비교하면 \"networkuptopia\"는 \"networkutopia\"의 오타로 보입니다.",
     "label": "원문 오타 의심",
     "ask": "필요하면 강의에서 확인하세요."
    },
    "image": "pages/dc12-69.jpg",
    "text": "DNS 데이터베이스에 레코드 삽입\n 예 : “Network Utopia” 라는 새 회사를 설립 !\n networkuptopia.com 이라는 이름을 DNS\nregistrar ( 예 : Network Solutions) 에 등록\n• 책임 name server 의 이름과 IP 주소를 제공한다 (\n주서버와 부서버 )\n• registrar 는 RR 두 개를 .com TLD server 에 삽입한\n다:\n(networkutopia.com, dns1.networkutopia.com, NS)\n(dns1.networkutopia.com, 212.212.212.1, A)\n 책임 서버에 www.networkuptopia.com 에 대한 A\n타입 레코드와 networkutopia.com 에 대한 MX\n타입 레코드를 만든다",
    "quiz": [
     "registrar가 .com TLD 서버에 넣는 레코드 두 개의 type은?",
     [
      "NS와 A",
      "MX와 CNAME",
      "A와 MX"
     ],
     "원문: (networkutopia.com, dns1.networkutopia.com, NS), (dns1.networkutopia.com, 212.212.212.1, A)."
    ]
   },
   {
    "page": 70,
    "title": "DNS에 대한 공격",
    "explanation": "원문(영어)은 DNS 공격을 세 가지로 정리합니다. DDoS 공격: root 서버에 트래픽 폭격(지금까지 성공하지 못함 — 트래픽 필터링, 로컬 DNS 서버가 TLD 서버 IP를 캐시해 root를 우회 가능), TLD 서버에 폭격(잠재적으로 더 위험). redirect 공격: man-in-middle(질의 가로채기), DNS poisoning(DNS 서버에 가짜 응답을 보내 캐시하게 함). DNS를 이용한 DDoS: 출발지 주소를 대상 IP로 위조한 질의를 보냄(증폭 필요).",
    "kind": "lesson",
    "lesson": {
     "core": [
      "DDoS: root servers에 폭격 — 지금까지 성공 못함(traffic filtering, 로컬 DNS가 TLD IP를 캐시해 root 우회).",
      "DDoS: TLD servers에 폭격 — potentially more dangerous.",
      "redirect: man-in-middle(질의 가로채기), DNS poisoning(가짜 응답을 캐시하게 함).",
      "exploit DNS for DDoS: 출발지를 대상 IP로 위조한 질의(spoofed source) — amplification 필요."
     ],
     "analogy": "DNS는 인터넷의 전화번호부라서, 번호부를 못 쓰게 하거나(DDoS) 가짜 번호를 끼워 넣거나(poisoning) 번호부를 이용해 남을 괴롭히는(반사 공격) 공격 대상이 됩니다.",
     "examples": [
      {
       "title": "왜 root 공격이 덜 위험했나",
       "code": "로컬 DNS 서버가 TLD 서버 IP를 캐시(65쪽)\n→ root가 느려져도 .com, .edu 같은 TLD에 바로 질의 가능\n→ root를 우회",
       "lang": "",
       "codeLabel": "풀이",
       "out": "",
       "note": "",
       "error": false
      },
      {
       "title": "반사 공격 흐름",
       "code": "공격자: 출발지 = 피해자 IP로 위조한 DNS 질의 대량 전송\nDNS 서버들: 응답을 피해자에게 보냄(응답이 질의보다 크면 증폭)",
       "lang": "",
       "codeLabel": "풀이",
       "out": "",
       "note": "흐름 설명은 원문 항목을 풀어 쓴 보충",
       "error": false
      }
     ],
     "steps": [
      "공격 대상(root, TLD, 질의 경로, 캐시, 제3자)을 구분합니다.",
      "각 공격의 방어 또는 조건(필터링·캐시 / 증폭 필요)을 연결합니다."
     ],
     "trap": [
      "DNS poisoning은 DNS 서버의 \"캐시\"에 가짜 정보를 넣는 공격입니다.",
      "원문 \"bogus relies\"는 \"bogus replies\"(가짜 응답)의 오타입니다."
     ],
     "recap": "DNS 공격: root/TLD DDoS(root는 캐시 덕에 우회 가능), redirect(가로채기·poisoning), DNS 반사 DDoS(위조 출발지·증폭).",
     "source": "PDF 70쪽"
    },
    "quizzes": [
     [
      "원문에서 root 서버 DDoS가 지금까지 성공하지 못한 이유로 든 것은?",
      [
       "트래픽 필터링과 로컬 DNS의 TLD 서버 IP 캐시",
       "root 서버가 한 대뿐이라서",
       "DNS가 TCP만 써서"
      ],
      "원문: traffic filtering, local DNS servers cache IPs of TLD servers."
     ],
     [
      "DNS 서버에 가짜 응답을 보내 캐시하게 하는 공격은?",
      [
       "DNS poisoning",
       "NAT traversal",
       "tail drop"
      ],
      "원문: DNS poisoning — Send bogus replies to DNS server, which caches."
     ],
     [
      "DNS를 이용한 DDoS에서 질의의 출발지 주소는?",
      [
       "대상(피해자)의 IP로 위조",
       "공격자의 실제 IP",
       "0.0.0.0"
      ],
      "원문: send queries with spoofed source address: target IP."
     ]
    ],
    "image": "pages/dc12-70.jpg",
    "text": "DNS 에 대한 공격\nDDoS attacks\n bombard root\nservers with traffic\n• not successful to\ndate\n• traffic filtering\n• local DNS servers\ncache IPs of TLD\nservers, allowing\nroot server bypass\n bombard TLD\nservers\n• potentially more\ndangerous\nredirect attacks\n man-in-middle\n• Intercept queries\n DNS poisoning\n Send bogus relies\nto DNS server,\nwhich caches\nexploit DNS for DDoS\n send queries with\nspoofed source\naddress: target IP\n requires\namplification",
    "quiz": [
     "원문에서 root 서버 DDoS가 지금까지 성공하지 못한 이유로 든 것은?",
     [
      "트래픽 필터링과 로컬 DNS의 TLD 서버 IP 캐시",
      "root 서버가 한 대뿐이라서",
      "DNS가 TCP만 써서"
     ],
     "원문: traffic filtering, local DNS servers cache IPs of TLD servers."
    ]
   },
   {
    "page": 71,
    "title": "2장 개요 · 2.5 P2P",
    "explanation": "차례 쪽입니다. 이제 2.5 P2P 파일 분배(배포 시간 비교, BitTorrent)를 봅니다.",
    "kind": "structure",
    "role": "목차",
    "image": "pages/dc12-71.jpg",
    "text": "Chapter 2: outline\n2.1 principles of\nnetwork\napplications\n2.2 Web and HTTP\n2.3 electronic mail\n• SMTP, POP3, IMAP\n2.4 DNS\n2.5 P2P 파일분배\n2.6 video streaming\nand content\ndistribution\nnetworks\n2.7 socket\nprogramming with\nUDP and TCP",
    "quiz": null
   },
   {
    "page": 72,
    "title": "P2P 구조 (다시)",
    "explanation": "P2P 구조는 항상 켜져 있는 서버에 의존하지 않고, 임의의 종단 시스템들이 직접 통신합니다. peer들은 간헐적으로 접속하고 IP 주소도 바뀝니다. 예: 파일 배포(BitTorrent), 스트리밍(KanKan), VoIP(Skype).",
    "kind": "lesson",
    "lesson": {
     "core": [
      "항상 켜져 있는 서버에 의존하지 않음.",
      "임의 종단 시스템들이 직접 통신.",
      "peer는 간헐적으로 접속, IP 주소도 바뀜.",
      "예: 파일 배포(BitTorrent), Streaming(KanKan), VoIP(Skype)."
     ],
     "analogy": "8쪽에서 본 반찬 나눔 모임을 실제 서비스(BitTorrent, Skype)로 확인하는 쪽입니다.",
     "examples": [
      {
       "title": "예 정리",
       "code": "BitTorrent → 파일 배포\nKanKan → 스트리밍\nSkype → VoIP",
       "lang": "",
       "codeLabel": "풀이",
       "out": "",
       "note": "",
       "error": false
      }
     ],
     "steps": [
      "서버 의존 여부를 봅니다.",
      "peer끼리 직접 주고받는지 봅니다."
     ],
     "trap": [
      "Skype는 VoIP이면서 P2P 예로도, 비개방 프로토콜 예(12쪽)로도 나옵니다."
     ],
     "recap": "P2P: 서버 의존 없음, peer 간 직접 통신, 간헐적 접속·유동 IP. 예: BitTorrent, KanKan, Skype.",
     "source": "PDF 72쪽"
    },
    "quizzes": [
     [
      "원문에서 P2P 파일 배포의 예는?",
      [
       "BitTorrent",
       "KanKan",
       "Skype"
      ],
      "원문: 파일 배포(BitTorrent), Streaming(KanKan), VoIP(Skype)."
     ],
     [
      "P2P에서 peer의 특징은?",
      [
       "간헐적으로 접속하고 IP 주소도 바뀐다",
       "항상 켜져 있고 고정 IP다",
       "서버하고만 통신한다"
      ],
      "원문: Peer들은 간헐적으로 접속하고 IP 주소도 바뀜."
     ]
    ],
    "image": "pages/dc12-72.jpg",
    "text": "P2P 구조\n 항상 켜져 있는 서버에\n의존하지 않음\n 임의 종단 시스템들이\n직접 통신\n Peer 들은 간헐적으로\n접속하고 IP 주소도 바뀜\n예:\n• 파일 배포 (BitTorrent)\n• Streaming (KanKan)\n• VoIP (Skype)",
    "quiz": [
     "원문에서 P2P 파일 배포의 예는?",
     [
      "BitTorrent",
      "KanKan",
      "Skype"
     ],
     "원문: 파일 배포(BitTorrent), Streaming(KanKan), VoIP(Skype)."
    ]
   },
   {
    "page": 73,
    "title": "파일 배포 문제: client-server vs P2P",
    "explanation": "질문: 한 서버에서 N개의 peer에게 크기 F인 파일을 배포하는 데 걸리는 시간은? peer의 upload/download 용량은 한정된 자원입니다. 기호: u_s = 서버 upload 용량, u_i = peer i의 upload 용량, d_i = peer i의 download 용량. 네트워크(코어)는 대역폭이 풍부하다고 가정합니다.",
    "kind": "lesson",
    "lesson": {
     "core": [
      "문제: 서버 → N개 peer에게 크기 F 파일 배포 시간.",
      "u_s: server upload capacity.",
      "u_i: peer i upload capacity, d_i: peer i download capacity.",
      "가정: 네트워크(코어)는 풍부한 대역폭 — 병목은 접속 링크(upload/download)."
     ],
     "analogy": "음식점 하나(서버)가 N명에게 같은 도시락을 나눠 주는 시간입니다. 길은 넓고(네트워크), 막히는 곳은 가게 출구(u_s)와 각 손님 집 입구(d_i)입니다.",
     "examples": [
      {
       "title": "기호 대응",
       "code": "F: 파일 크기(bits)\nu_s: 서버가 1초에 올릴 수 있는 bits\nd_i: peer i가 1초에 받을 수 있는 bits\nu_i: peer i가 1초에 올릴 수 있는 bits",
       "lang": "",
       "codeLabel": "풀이",
       "out": "",
       "note": "",
       "error": false
      }
     ],
     "steps": [
      "파일 크기 F와 peer 수 N을 정합니다.",
      "서버·peer의 upload/download 용량을 기호로 둡니다.",
      "네트워크 코어는 병목이 아니라고 가정합니다."
     ],
     "trap": [
      "병목은 네트워크 코어가 아니라 서버와 peer의 접속 용량입니다(원문 가정: 풍부한 대역폭)."
     ],
     "recap": "파일 배포 문제: F, N, u_s(서버 업로드), u_i(peer 업로드), d_i(peer 다운로드). 코어는 병목 아님.",
     "source": "PDF 73쪽"
    },
    "quizzes": [
     [
      "원문 기호 u_s의 뜻은?",
      [
       "서버의 upload 용량",
       "peer i의 download 용량",
       "파일 크기"
      ],
      "원문: us: server upload capacity."
     ],
     [
      "파일 배포 시간 분석에서 네트워크(코어)에 대한 가정은?",
      [
       "대역폭이 풍부하다",
       "대역폭이 0이다",
       "항상 혼잡하다"
      ],
      "원문 그림: 네트워크(풍부한 대역폭)."
     ]
    ],
    "image": "pages/dc12-73.jpg",
    "text": "파일 배포 : client-server vs P2P\n질문 : 한 서버에서 N 개의 peer 에게 크기 F 인\n파일을 배포하는 데에 걸리는 시간은 ?\n• peer 의 upload/download 용량은 한정된 자원임\nus: server upload\ncapacity\n크기 F 인\nus\n파일 server\nuN\ndN\nu1\nd1\nu2\ndi: peer i download\ncapacity\nd2\n네트워크 ( 풍부한 대역폭 )\ndi\nui\nui: peer i upload\ncapacity",
    "quiz": [
     "원문 기호 u_s의 뜻은?",
     [
      "서버의 upload 용량",
      "peer i의 download 용량",
      "파일 크기"
     ],
     "원문: us: server upload capacity."
    ]
   },
   {
    "page": 74,
    "title": "배포 시간: client-server",
    "explanation": "서버는 N개의 파일 복사본을 차례로 보내야(upload) 합니다. 한 copy를 보내는 시간은 F/u_s, N copy는 NF/u_s입니다. 각 클라이언트도 복사본을 받아야 하는데, 다운로드가 가장 느린 클라이언트의 속도를 d_min이라 하면 그 클라이언트의 다운로드 시간은 F/d_min입니다. 따라서 client-server 방식에서 N개 클라이언트에게 F를 배포하는 시간 D_c-s ≥ max{NF/u_s, F/d_min}이며, N에 대해 선형적으로 증가합니다.",
    "kind": "lesson",
    "lesson": {
     "core": [
      "서버: N개 복사본을 차례로 upload — 한 copy F/u_s, N copy NF/u_s.",
      "클라이언트: 각자 복사본을 받아야 함 — d_min(가장 느린 다운로드), 시간 F/d_min.",
      "D_c-s ≥ max{NF/u_s, F/d_min}.",
      "N에 대해 선형적으로 증가."
     ],
     "analogy": "가게 출구가 하나라 도시락 N개를 한 번에 하나씩 내보내야 하므로, 손님이 2배면 시간도 2배입니다.",
     "examples": [
      {
       "title": "계산",
       "code": "F = 1 Gbit, u_s = 100 Mbps, d_min = 50 Mbps, N = 20\nNF/u_s = 20 × 1000 / 100 = 200 s\nF/d_min = 1000 / 50 = 20 s\nD_c-s ≥ max(200, 20) = 200 s",
       "lang": "",
       "codeLabel": "풀이",
       "out": "200 s",
       "note": "",
       "error": false,
       "outLabel": "답"
      },
      {
       "title": "N을 두 배로",
       "code": "N = 40 → NF/u_s = 400 s → D_c-s ≥ 400 s (선형 증가)",
       "lang": "",
       "codeLabel": "풀이",
       "out": "400 s",
       "note": "",
       "error": false,
       "outLabel": "답"
      }
     ],
     "steps": [
      "서버가 N개를 보내는 시간 NF/u_s를 구합니다.",
      "가장 느린 클라이언트의 다운로드 시간 F/d_min을 구합니다.",
      "둘 중 큰 값이 최소 배포 시간입니다."
     ],
     "trap": [
      "max의 두 항 중 N이 커지면 NF/u_s가 지배해 시간은 N에 비례해 늘어납니다."
     ],
     "recap": "D_c-s ≥ max{NF/u_s, F/d_min} — N에 선형 증가.",
     "source": "PDF 74쪽"
    },
    "quizzes": [
     [
      "client-server 배포 시간의 하한은?",
      [
       "max{NF/u_s, F/d_min}",
       "max{F/u_s, F/d_min, NF/(u_s + Σu_i)}",
       "F/u_s"
      ],
      "원문: Dc-s ≥ max{NF/us, F/dmin}."
     ],
     [
      "F = 10 Gbit, u_s = 1 Gbps, N = 5, d_min = 2 Gbps일 때 D_c-s의 하한은?",
      [
       "50 s",
       "5 s",
       "10 s"
      ],
      "NF/u_s = 50, F/d_min = 5 → max = 50 s."
     ],
     [
      "client-server 배포 시간은 N에 대해 어떻게 증가하는가?",
      [
       "선형적으로",
       "로그로",
       "증가하지 않는다"
      ],
      "원문: N에 대해 선형적으로 증가."
     ]
    ],
    "image": "pages/dc12-74.jpg",
    "text": "파일 배포 시간 : client-server\n 서버의 전송 : N 개의 파일\n복사본을 차례로 보내야\n(upload) 함 :\n• 한 copy 보내는 시간 : F/us\n• N copy 보내는 시간 : NF/us\nF\nus\ndi\nnetwork\nui\n 클라이언트 : 클라이언트는\n각각 복사본을 받아야 함\n• dmin = 다운로드가 가장 느린 클라이언트의 download\nrate\n• 그 클라이언트의 다운로드 시간 : F/dmin\nclient-server 방식에서\nN 개의 클라이언트에게\nDc-s > max{NF/us,,F/dmin}\nF 를 배포하는 시간\nN 에 대해 선형적으로 증가",
    "quiz": [
     "client-server 배포 시간의 하한은?",
     [
      "max{NF/u_s, F/d_min}",
      "max{F/u_s, F/d_min, NF/(u_s + Σu_i)}",
      "F/u_s"
     ],
     "원문: Dc-s ≥ max{NF/us, F/dmin}."
    ]
   },
   {
    "page": 75,
    "title": "배포 시간: P2P",
    "explanation": "P2P에서 서버는 적어도 한 copy는 upload해야 하므로 F/u_s가 걸립니다. 각 클라이언트가 복사본을 받아야 하므로 가장 느린 클라이언트의 다운로드 시간 F/d_min이 걸립니다. 클라이언트들 전체로는 총 NF bits를 다운로드해야 하는데, 최대 upload 속도(최대 다운로드 속도를 제약)는 u_s + Σu_i입니다. 따라서 D_P2P ≥ max{F/u_s, F/d_min, NF/(u_s + Σu_i)}입니다. N에 대해 선형적으로 증가하지만, 그 과정에서 각 peer가 서비스 용량을 추가로 제공합니다.",
    "kind": "lesson",
    "lesson": {
     "core": [
      "서버: 적어도 한 copy upload — F/u_s.",
      "클라이언트: 가장 느린 클라이언트 다운로드 — F/d_min.",
      "전체: 총 NF bits 다운로드, 최대 upload 속도 u_s + Σu_i — NF/(u_s + Σu_i).",
      "D_P2P ≥ max{F/u_s, F/d_min, NF/(u_s + Σu_i)}.",
      "분자 NF가 N에 선형 증가하지만, 분모 Σu_i도 peer마다 늘어남."
     ],
     "analogy": "도시락을 받은 손님이 이웃에게도 나눠 주면, 손님이 늘수록 나눠 주는 사람도 늘어 시간이 크게 늘지 않습니다.",
     "examples": [
      {
       "title": "모든 peer의 업로드가 u로 같을 때",
       "code": "Σu_i = Nu\nNF/(u_s + Nu) → N이 커지면 F/u에 가까워짐(상한이 있음)",
       "lang": "",
       "codeLabel": "풀이",
       "out": "",
       "note": "",
       "error": false
      },
      {
       "title": "계산",
       "code": "F = 1 Gbit, u_s = 100 Mbps, u_i = 10 Mbps(모두), d_min = 50 Mbps, N = 20\nF/u_s = 10 s, F/d_min = 20 s\nNF/(u_s + Σu_i) = 20000 / (100 + 200) ≈ 66.7 s\nD_P2P ≥ 66.7 s  (client-server는 200 s)",
       "lang": "",
       "codeLabel": "풀이",
       "out": "약 66.7 s",
       "note": "",
       "error": false,
       "outLabel": "답"
      }
     ],
     "steps": [
      "F/u_s, F/d_min, NF/(u_s + Σu_i) 세 값을 구합니다.",
      "가장 큰 값이 최소 배포 시간입니다.",
      "client-server의 NF/u_s와 비교합니다."
     ],
     "trap": [
      "P2P 식의 세 번째 항 분모에는 서버와 모든 peer의 업로드가 함께 들어갑니다(u_s + Σu_i)."
     ],
     "recap": "D_P2P ≥ max{F/u_s, F/d_min, NF/(u_s + Σu_i)} — peer가 늘면 업로드 용량도 함께 늘어남.",
     "source": "PDF 75쪽"
    },
    "quizzes": [
     [
      "P2P 배포 시간 하한식의 세 번째 항은?",
      [
       "NF/(u_s + Σu_i)",
       "NF/u_s",
       "F/(u_s + d_min)"
      ],
      "원문: DP2P ≥ max{F/us, F/dmin, NF/(us + Σui)}."
     ],
     [
      "P2P에서 서버가 최소한 업로드해야 하는 양은?",
      [
       "한 copy",
       "N copy",
       "0"
      ],
      "원문: 서버의 전송 — 적어도 한 copy는 upload해야 함."
     ],
     [
      "F = 1 Gbit, u_s = 100 Mbps, 모든 u_i = 10 Mbps, N = 10, d_min은 충분히 클 때 NF/(u_s + Σu_i)는?",
      [
       "50 s",
       "100 s",
       "10 s"
      ],
      "10000 / (100 + 100) = 50 s."
     ]
    ],
    "image": "pages/dc12-75.jpg",
    "text": "파일 배포 시간 : P2P\n 서버의 전송 : 적어도 한\ncopy 는 upload 해야 함\n• 한 copy 보내는 시간 : F/us\n 클라이언트 : 클라이언트는\n각각 복사본을 받아야 함\nF\nus\ndi\nnetwork\nui\n• 가장 느린 클라이언트의 다운로드 시간 : F/dmin\n 클라이언트들 : 총 NF bits 를 다운로드해야 함\n• max upload rate (max download rate 를 제약함 ) 는 us\n+ Sui\nP2P 방식에서 N 개의\n클라이언트에게\nDP2P > max{F/us,,F/dmin,,NF/(us + Sui)}\nF 를 배포하는 시간\nN 에 대해 선형적으로 증가하지만 …\n… 그 과정에서 각 peer 가 서비스 용량을 추가로 제공함",
    "quiz": [
     "P2P 배포 시간 하한식의 세 번째 항은?",
     [
      "NF/(u_s + Σu_i)",
      "NF/u_s",
      "F/(u_s + d_min)"
     ],
     "원문: DP2P ≥ max{F/us, F/dmin, NF/(us + Σui)}."
    ]
   },
   {
    "page": 76,
    "title": "Client-server vs P2P: 예",
    "explanation": "원문 그래프 조건: client upload rate = u, F/u = 1 hour, u_s = 10u, d_min ≥ u_s. N을 0~35까지 늘리면 client-server의 최소 배포 시간은 직선으로(N = 30에서 약 3시간) 늘고, P2P는 완만하게 증가해 1시간 미만(N = 30에서 약 0.75시간)에 머뭅니다.",
    "kind": "lesson",
    "lesson": {
     "core": [
      "조건: u_i = u, F/u = 1 hour, u_s = 10u, d_min ≥ u_s.",
      "client-server: max{NF/u_s, F/d_min} = N/10 시간 → N에 비례(N = 30이면 3시간).",
      "P2P: max{F/u_s, F/d_min, NF/(u_s + Nu)} = N/(10 + N) 시간 → 1시간보다 작게 유지(N = 30이면 0.75시간).",
      "그래프: Client-Server는 직선, P2P는 완만한 곡선."
     ],
     "analogy": "손님이 30명일 때 가게 혼자 나눠 주면 3시간, 손님끼리 나눠 주면 45분입니다.",
     "examples": [
      {
       "title": "N = 30 계산",
       "code": "client-server: NF/u_s = 30F/(10u) = 3 × (F/u) = 3 시간\nP2P: F/u_s = 0.1 h, F/d_min ≤ 0.1 h, NF/(u_s + Nu) = 30F/(10u + 30u) = 30/40 h = 0.75 h\n→ P2P 0.75 h vs client-server 3 h",
       "lang": "",
       "codeLabel": "풀이",
       "out": "P2P 0.75 h, C-S 3 h",
       "note": "",
       "error": false,
       "outLabel": "답"
      },
      {
       "title": "N이 아주 커지면",
       "code": "P2P: N/(10 + N) → 1 시간에 가까워짐\nclient-server: N/10 → 끝없이 증가",
       "lang": "",
       "codeLabel": "풀이",
       "out": "",
       "note": "",
       "error": false
      }
     ],
     "steps": [
      "조건을 각 식에 대입합니다(u_s = 10u, F/u = 1 h).",
      "client-server는 N/10 시간.",
      "P2P는 세 항 중 최댓값, N이 크면 N/(10 + N) 시간."
     ],
     "trap": [
      "d_min ≥ u_s 조건 때문에 F/d_min ≤ F/u_s = 0.1시간이라 두 방식 모두 이 항은 작습니다."
     ],
     "recap": "예(u_s = 10u, F/u = 1 h): client-server N/10 시간(선형), P2P N/(10+N) 시간(< 1 h).",
     "source": "PDF 76쪽"
    },
    "quizzes": [
     [
      "원문 예 조건에서 N = 30일 때 client-server 최소 배포 시간은?",
      [
       "3시간",
       "0.75시간",
       "1시간"
      ],
      "NF/u_s = 30/10 × (F/u) = 3 h."
     ],
     [
      "원문 예 조건에서 N = 30일 때 P2P 최소 배포 시간은?",
      [
       "0.75시간",
       "3시간",
       "0.1시간"
      ],
      "NF/(u_s + Nu) = 30/(10 + 30) h = 0.75 h."
     ],
     [
      "원문 그래프에서 N이 커질 때 P2P 배포 시간의 모양은?",
      [
       "완만하게 증가하며 1시간 아래에 머문다",
       "client-server처럼 직선으로 증가한다",
       "감소한다"
      ],
      "N/(10+N)은 1에 가까워질 뿐 넘지 않습니다."
     ]
    ],
    "image": "pages/dc12-76.jpg",
    "text": "Client-server vs. P2P: 예\nclient upload rate = u, F/u = 1 hour, us = 10u, dmin ≥ us\nMinimum Distribution Time\n3.5\nP2P\nClient-Server\n3\n2.5\n2\n1.5\n1\n0.5\n0\n0\n5\n10\n15\n20\n25\n30\n35\nN",
    "quiz": [
     "원문 예 조건에서 N = 30일 때 client-server 최소 배포 시간은?",
     [
      "3시간",
      "0.75시간",
      "1시간"
     ],
     "NF/u_s = 30/10 × (F/u) = 3 h."
    ]
   },
   {
    "page": 77,
    "title": "BitTorrent (1): 파일과 torrent",
    "explanation": "BitTorrent는 파일을 256 Kb 크기의 chunk로 나눕니다. torrent에 참가한 peer들이 chunk를 주고받습니다. tracker는 torrent에 참여한 peer들을 추적하고, torrent는 파일의 chunk들을 교환하는 peer들의 그룹입니다. Alice가 오면 tracker에서 peer 목록을 받고 torrent의 peer들과 chunk를 교환하기 시작합니다.",
    "kind": "lesson",
    "lesson": {
     "core": [
      "파일을 256 Kb chunk로 분할.",
      "torrent: 파일의 chunk를 교환하는 peer들의 그룹.",
      "tracker: torrent에 참여한 peer들을 추적.",
      "새 peer(Alice): tracker에서 peer 목록 → torrent의 peer들과 chunk 교환 시작."
     ],
     "analogy": "큰 책을 256 Kb 쪽지(chunk)로 나눠, 같은 책을 원하는 사람들의 모임(torrent)에서 서로 없는 쪽지를 바꿔 갖는 방식입니다. 출석부(tracker)가 누가 모임에 있는지 알려 줍니다.",
     "examples": [
      {
       "title": "chunk 개수",
       "code": "파일 크기 2,560 Kb, chunk 256 Kb\n→ chunk 2,560 / 256 = 10개",
       "lang": "",
       "codeLabel": "풀이",
       "out": "10개",
       "note": "계산 연습용 보충 예",
       "error": false,
       "outLabel": "답"
      }
     ],
     "steps": [
      "파일을 chunk로 나눕니다.",
      "새 peer가 tracker에서 peer 목록을 받습니다.",
      "목록의 peer들과 chunk를 교환합니다."
     ],
     "trap": [
      "tracker는 파일을 주는 서버가 아니라 참여 peer들을 추적하는 역할입니다."
     ],
     "recap": "BitTorrent: 파일을 256 Kb chunk로, torrent = chunk를 교환하는 peer 그룹, tracker = 참여 peer 추적.",
     "source": "PDF 77쪽"
    },
    "quizzes": [
     [
      "BitTorrent에서 파일을 나누는 chunk 크기(원문)는?",
      [
       "256 Kb",
       "1 MB",
       "1500 bytes"
      ],
      "원문: 파일을 256Kb 크기의 chunk들로 분할."
     ],
     [
      "torrent에 참여한 peer들을 추적하는 것은?",
      [
       "tracker",
       "torrent",
       "root server"
      ],
      "원문: tracker — torrent에 참여한 peer들을 추적함."
     ],
     [
      "BitTorrent에서 torrent의 뜻은?",
      [
       "파일 chunk를 교환하는 peer들의 그룹",
       "chunk 하나",
       "tracker 서버"
      ],
      "원문: torrent — 파일의 chunk들을 교환하는 peer들의 그룹."
     ]
    ],
    "image": "pages/dc12-77.jpg",
    "text": "P2P 파일 배포 : BitTorrent\n 파일을 256Kb 크기의 chunk 들로 분할\n Torrent 에 참가한 peer 들은 chunk 를 주고 받는다\ntracker: torrent 에 참여한\npeer 들을 추적함\ntorrent: 파일의 chunk 들을\n교환하는 peer 들의 그룹\nAlice 가 와서…\n… tracker 로부터\npeer 목록을 받고\n… torrent 의 peer 들과 파일\nchunk 를 교환하기 시작한다",
    "quiz": [
     "BitTorrent에서 파일을 나누는 chunk 크기(원문)는?",
     [
      "256 Kb",
      "1 MB",
      "1500 bytes"
     ],
     "원문: 파일을 256Kb 크기의 chunk들로 분할."
    ]
   },
   {
    "page": 78,
    "title": "BitTorrent (2): peer의 참여",
    "explanation": "torrent에 가입한 peer는 처음엔 chunk가 없지만 시간이 흐르며 다른 peer들에게서 받아 축적합니다. tracker에 등록하고 peer 목록을 받아 그중 일부(\"이웃\")에 접속합니다. peer는 download하면서 다른 peer에게 upload도 합니다. 교환 상대를 바꿀 수 있고, 들락거릴 수 있습니다. 파일을 다 받은 peer는 (이기적으로) 떠날 수도, (이타적으로) 남아 있을 수도 있습니다.",
    "kind": "lesson",
    "lesson": {
     "core": [
      "처음엔 chunk 없음 → 다른 peer들에게서 받아 축적.",
      "tracker에 등록, peer 목록 중 일부(\"이웃\")에 접속.",
      "download하면서 동시에 upload.",
      "교환 상대 변경 가능, 들락거림(churn) 가능.",
      "다 받은 뒤: 이기적으로 떠나거나 이타적으로 남음."
     ],
     "analogy": "모임에 처음 오면 쪽지가 하나도 없지만, 이웃과 바꾸며 모으고, 받는 동안 내가 가진 쪽지도 나눠 줍니다.",
     "examples": [
      {
       "title": "peer의 일생",
       "code": "가입: tracker 등록 → 이웃 목록\n참여: 이웃에게 chunk 받기 + 내 chunk 올려 주기\n완료: 떠나기(이기적) 또는 남아서 계속 올려 주기(이타적)",
       "lang": "",
       "codeLabel": "풀이",
       "out": "",
       "note": "",
       "error": false
      }
     ],
     "steps": [
      "tracker에 등록해 이웃을 얻습니다.",
      "받으면서 동시에 올려 줍니다.",
      "다 받으면 떠날지 남을지 정합니다."
     ],
     "trap": [
      "peer는 다운로드를 다 끝내야 업로드하는 것이 아니라, 받는 도중에도 가진 chunk를 올려 줍니다."
     ],
     "recap": "BitTorrent peer: chunk 0에서 시작해 이웃과 교환, 받으며 올려 줌, 상대 변경·들락거림 가능, 완료 후 떠나거나 남음.",
     "source": "PDF 78쪽"
    },
    "quizzes": [
     [
      "BitTorrent peer가 upload를 하는 시점은?",
      [
       "download하는 동안에도",
       "파일을 다 받은 뒤에만",
       "절대 하지 않는다"
      ],
      "원문: Peer는 download하면서 다른 peer들에게 upload."
     ],
     [
      "파일을 다 받은 peer에 대해 원문이 말한 것은?",
      [
       "이기적으로 떠날 수도, 이타적으로 남을 수도 있다",
       "반드시 남아야 한다",
       "반드시 떠나야 한다"
      ],
      "원문: (이기적으로) 떠날 수도 있고 (이타적으로) 남아있을 수도 있음."
     ]
    ],
    "image": "pages/dc12-78.jpg",
    "text": "P2P 파일 배포 : BitTorrent\n torrent 에 가입하는 peer 는 :\n• 처음엔 chunk 가 없지만 ,\n시간이 흐르면 다른 peer\n들로부터 받아서 축적\n• tracker 에 등록하고 peer\n목록을 받아 , 그 중 일부\n(“ 이웃” ) 에 접속함\n Peer 는 download 하면서 다른 peer 들에게 upload\n Peer 는 chunk 를 교환하는 peer 를 바꿀 수 있다\n Peer 는 들락거릴 수 있다\n Peer 가 파일을 전부 받았으면 , ( 이기적으로 ) 떠날 수도\n있고 ( 이타적으로 ) 남아있을 수도 있음",
    "quiz": [
     "BitTorrent peer가 upload를 하는 시점은?",
     [
      "download하는 동안에도",
      "파일을 다 받은 뒤에만",
      "절대 하지 않는다"
     ],
     "원문: Peer는 download하면서 다른 peer들에게 upload."
    ]
   },
   {
    "page": 79,
    "title": "BitTorrent (3): chunk 요청과 보내기",
    "explanation": "chunk 요청: 어느 시점이든 peer들은 서로 다른 chunk를 가지고 있습니다. Alice는 주기적으로 각 peer가 가진 chunk 목록을 요구하고, 자기에게 없는 chunk를 \"가장 드문 것부터(rarest first)\" 요청합니다. chunk 보내기(tit-for-tat): Alice는 자기에게 chunk를 가장 빠르게 보내 주는 4개의 peer에게 최대 속도로 chunk를 보냅니다. 다른 peer들은 비활성화(choked)되어 Alice에게서 chunk를 받지 못합니다. 상위 4개 peer는 10초마다 다시 정합니다. 30초마다 다른 peer 하나를 무작위로 골라 chunk를 보내 주는데(\"낙관적 활성화, optimistically unchoke\"), 이 peer가 상위 4개에 들어갈 수도 있습니다.",
    "kind": "lesson",
    "lesson": {
     "core": [
      "요청: 주기적으로 이웃의 chunk 목록 받기 → 없는 chunk를 rarest first로 요청.",
      "보내기(tit-for-tat): 나에게 가장 빨리 보내 주는 상위 4 peer에게 최대 속도로 전송.",
      "나머지 peer는 choked(Alice로부터 chunk를 받지 못함).",
      "상위 4 peer는 10초마다 재선정.",
      "30초마다 무작위 peer 하나를 optimistically unchoke — 상위 4에 들 수도 있음."
     ],
     "analogy": "\"받은 만큼 돌려준다(tit-for-tat)\". 나에게 잘해 주는 4명에게 집중하고, 가끔 새로운 사람에게도 기회를 줘(낙관적 활성화) 더 좋은 파트너를 찾습니다.",
     "examples": [
      {
       "title": "rarest first 예",
       "code": "이웃들의 보유 현황: chunk 3 → 1명만 가짐, chunk 7 → 5명이 가짐\nAlice가 둘 다 없음 → 먼저 chunk 3 요청(가장 드문 것)",
       "lang": "",
       "codeLabel": "풀이",
       "out": "",
       "note": "rarest first를 보여 주는 보충 예",
       "error": false
      },
      {
       "title": "시간 규칙",
       "code": "10초마다: 상위 4 peer 재선정\n30초마다: 무작위 1 peer optimistically unchoke",
       "lang": "",
       "codeLabel": "풀이",
       "out": "",
       "note": "",
       "error": false
      }
     ],
     "steps": [
      "이웃의 chunk 목록을 받습니다.",
      "없는 chunk 중 가장 드문 것부터 요청합니다.",
      "나에게 빨리 보내 주는 상위 4명에게 보냅니다(10초마다 재선정).",
      "30초마다 무작위 1명을 추가로 활성화합니다."
     ],
     "trap": [
      "rarest first는 \"가장 흔한 것\"이 아니라 \"가장 드문 것\"부터입니다.",
      "상위 4 재선정은 10초, 낙관적 활성화는 30초 주기입니다."
     ],
     "recap": "BitTorrent: rarest first로 요청, tit-for-tat(상위 4 peer에 전송, 10초마다 재선정, 나머지 choked), 30초마다 optimistic unchoke.",
     "source": "PDF 79쪽"
    },
    "quizzes": [
     [
      "BitTorrent에서 chunk를 요청하는 순서 정책은?",
      [
       "rarest first",
       "largest first",
       "FIFO"
      ],
      "원문: 자기가 없는 chunk를 요구한다(rarest first)."
     ],
     [
      "tit-for-tat에서 Alice가 chunk를 최대 속도로 보내는 대상은?",
      [
       "자기에게 가장 빠르게 chunk를 보내는 4개의 peer",
       "모든 이웃 peer",
       "tracker"
      ],
      "원문: Alice는 자기에게 chunk를 빠르게 보내는 4개의 peer에게 최대 속도로 chunk를 보낸다."
     ],
     [
      "optimistically unchoke는 얼마마다 하는가?",
      [
       "30초",
       "10초",
       "1분"
      ],
      "원문: 30초마다 다른 peer를 무작위로 선택."
     ]
    ],
    "image": "pages/dc12-79.jpg",
    "text": "BitTorrent: chunk 요청하고 보내기\nChunk 요청하기 :\nChunk 보내기 : tit-for-tat\n 임의의 시간에 , 각 peer  Alice 는 자기에게 chunk 를\n들은 서로 다른 chunk\n빠르게 보내는 4 개의 peer 에게\n들을 가지고 있다\n최대 속도로 chunk 를 보낸다\n• 다른 peer 들은 비활성화 (choked)\n Alice 는 주기적으로 각\n(Alice 로부터 chunk 를 받지\npeer 들이 지닌 chunk 의\n않는다 )\n목록을 요구한다\n• 10 초마다 상위 4 개의 peer\n Alice 는 peer 들에게\n재선정\n자기가 없는 chunk 를\n 30 초마다 : 다른 peer 를\n요구한다 (rarest first)\n무작위로 선택해서 chunk 를\n보내준다\n• 이 peer 를 “낙관적으로 활성화\n(optimistically unchoke)” 한다\n• 신규 선택된 peer 가 상위 4 개의\npeer 에 선정될 수도 있다",
    "quiz": [
     "BitTorrent에서 chunk를 요청하는 순서 정책은?",
     [
      "rarest first",
      "largest first",
      "FIFO"
     ],
     "원문: 자기가 없는 chunk를 요구한다(rarest first)."
    ]
   },
   {
    "page": 80,
    "title": "BitTorrent: tit-for-tat 과정",
    "explanation": "원문 그림: (1) Alice가 Bob을 \"낙관적으로 활성화(optimistically unchoke)\"합니다. (2) Alice가 Bob의 상위 4 peer가 되어 Bob이 화답합니다. (3) Bob도 Alice의 상위 4 peer가 됩니다. upload 속도를 높일수록 더 나은 파트너를 찾고 파일을 더 빨리 받게 됩니다.",
    "kind": "lesson",
    "lesson": {
     "core": [
      "(1) Alice가 Bob을 optimistically unchoke.",
      "(2) Alice가 Bob의 상위 4 peer가 되고 Bob이 화답.",
      "(3) Bob도 Alice의 상위 4 peer가 됨.",
      "결론: upload 속도를 높일수록 더 나은 파트너를 찾고 더 빨리 받음."
     ],
     "analogy": "먼저 호의를 베풀면(낙관적 활성화) 상대도 보답하고, 서로 단골이 됩니다. 많이 나눠 주는 사람이 좋은 파트너를 얻습니다.",
     "examples": [
      {
       "title": "관계 형성",
       "code": "t=0: Alice → Bob 무작위로 chunk 전송 시작\nt=?: Bob 입장에서 Alice가 빠른 공급자 → Bob의 상위 4에 Alice 포함 → Bob이 Alice에게 전송\nt=?: Alice 입장에서도 Bob이 빠름 → Alice의 상위 4에 Bob 포함",
       "lang": "",
       "codeLabel": "풀이",
       "out": "서로 상위 4",
       "note": "",
       "error": false,
       "outLabel": "답"
      }
     ],
     "steps": [
      "한쪽이 낙관적 활성화로 먼저 보냅니다.",
      "상대의 상위 4에 들면 상대가 보답합니다.",
      "서로 상위 4가 되어 계속 교환합니다."
     ],
     "trap": [
      "이 구조에서는 업로드를 안 하는(이기적인) peer는 다른 peer의 상위 4에 들기 어려워 받는 속도도 느려집니다."
     ],
     "recap": "tit-for-tat: 낙관적 활성화 → 상대가 보답 → 서로 상위 4. 많이 올려 줄수록 좋은 파트너, 빠른 다운로드.",
     "source": "PDF 80쪽"
    },
    "quizzes": [
     [
      "원문 그림 (1) 단계에서 Alice가 Bob에게 하는 일은?",
      [
       "optimistically unchoke",
       "choke",
       "tracker에 신고"
      ],
      "원문: (1) Alice는 Bob을 \"낙관적으로 활성화\"한다."
     ],
     [
      "원문 결론: upload 속도를 높이면?",
      [
       "더 나은 파트너를 찾고 파일을 더 빨리 받는다",
       "다운로드가 느려진다",
       "tracker에서 쫓겨난다"
      ],
      "원문: upload 속도를 높일수록 더 나은 파트너를 발견하고, 파일을 더 빨리 받게 된다."
     ]
    ],
    "image": "pages/dc12-80.jpg",
    "text": "BitTorrent: tit-for-tat(TFT)\n(1) Alice 는 Bob 을 “낙관적으로 활성화 (optimistically unchokes)” 한다\n(2) Alice 가 Bob 의 상위 4 개의 peer 가 되고 Bob 이 화답한다\n(3) Bob 도 Alice 의 상위 4 개의 peer 가 된다\nupload 속도를 높일수록 : 더\n나은 파트너를 발견하고 ,\n파일을 더 빨리 받게 된다",
    "quiz": [
     "원문 그림 (1) 단계에서 Alice가 Bob에게 하는 일은?",
     [
      "optimistically unchoke",
      "choke",
      "tracker에 신고"
     ],
     "원문: (1) Alice는 Bob을 \"낙관적으로 활성화\"한다."
    ]
   },
   {
    "page": 81,
    "title": "2장 개요 · 2.6 비디오 스트리밍과 CDN",
    "explanation": "차례 쪽입니다. 이제 2.6 비디오 스트리밍과 콘텐츠 분배 네트워크(CDN)를 봅니다.",
    "kind": "structure",
    "role": "목차",
    "image": "pages/dc12-81.jpg",
    "text": "Chapter 2: outline\n2.1 principles of\nnetwork\napplications\n2.2 Web and HTTP\n2.3 electronic mail\n• SMTP, POP3, IMAP\n2.4 DNS\n2.5 P2P applications\n2.6 비디오 스트리밍과\n컨텐츠 분배 네트워크\n(CDN)\n2.7 socket\nprogramming with\nUDP and TCP",
    "quiz": null
   },
   {
    "page": 82,
    "title": "비디오 스트리밍과 CDN: 배경",
    "explanation": "비디오 트래픽은 인터넷 대역폭의 상당 부분을 차지합니다(원문: Netflix, YouTube가 가정 ISP download 트래픽의 37%, 16%, YouTube 사용자 약 10억, Netflix 사용자 약 7,500만). 난점은 확장성(10억 사용자를 어떻게? 단일 고성능 서버로는 안 됨)과 다양성(사용자마다 유선/무선, 고대역폭/저대역폭 등 환경이 다름)입니다. 해결책은 분산된 애플리케이션 레벨의 하부구조입니다.",
    "kind": "lesson",
    "lesson": {
     "core": [
      "비디오 트래픽이 인터넷 대역폭의 상당 부분 — Netflix 37%, YouTube 16%(가정 ISP download, 원문 시점).",
      "사용자: YouTube ~10억, Netflix ~7,500만(원문 시점).",
      "난점 ① 확장성: 단일 고성능 서버로는 불가.",
      "난점 ② 다양성: 유선 vs 무선, 고대역폭 vs 저대역폭.",
      "해결책: 분산된, 애플리케이션 레벨의 하부구조."
     ],
     "analogy": "수억 명에게 영화를 틀어 주려면 극장 하나(서버 하나)로는 안 되고, 동네마다 상영관(분산 하부구조)을 두고 관객 환경에 맞는 화질로 틀어야 합니다.",
     "examples": [
      {
       "title": "두 난점",
       "code": "확장성: 동시 시청자 수가 너무 많음 → 서버 하나로 감당 불가\n다양성: 같은 영상도 어떤 사용자는 저속 무선, 어떤 사용자는 고속 유선\n→ 해결: 여러 곳에 분산(CDN) + 환경별 화질 선택(DASH)",
       "lang": "",
       "codeLabel": "풀이",
       "out": "",
       "note": "",
       "error": false
      }
     ],
     "steps": [
      "문제의 규모(사용자 수)를 봅니다.",
      "사용자 환경의 차이를 봅니다.",
      "분산 하부구조(CDN)와 적응형 스트리밍(DASH)으로 연결합니다."
     ],
     "trap": [
      "37%, 16% 같은 수치는 원문 작성 시점의 통계입니다."
     ],
     "recap": "비디오는 인터넷 트래픽의 큰 부분. 난점: 확장성·다양성 → 해결: 분산된 애플리케이션 레벨 하부구조(CDN, DASH).",
     "source": "PDF 82쪽"
    },
    "quizzes": [
     [
      "원문에서 비디오 스트리밍의 난점으로 든 두 가지는?",
      [
       "확장성과 다양성",
       "보안과 암호화",
       "IP 주소 부족과 NAT"
      ],
      "원문: 난점 — 확장성, 다양성."
     ],
     [
      "원문에 따르면 가정 ISP download 트래픽에서 Netflix의 비율은?",
      [
       "37%",
       "16%",
       "75%"
      ],
      "원문: Netflix, YouTube — 37%, 16%."
     ]
    ],
    "image": "pages/dc12-82.jpg",
    "text": "Video Streaming and CDNs:\ncontext\n 비디오 트래픽 : 인터넷 대역폭 상당부분을 차지함\n• Netflix, YouTube: 가정 ISP 에서 download\n트래픽의 37%, 16% 차지\n• ~10 억 YouTube 사용자 , ~7500 만 Netflix\n사용자\n 난점 : 확장성 – 10 억 사용자를 어떻게 ?\n• 단일 고성능 서버로는 안 된다\n 난점 : 다양성\n 사용자마다 환경이 다름 ( 예 : 유선 대 무선 ,\n고대역폭 대 저대역폭 )\n 해결책 : 분산된 , 애플리케이션 레벨의\n하부구조",
    "quiz": [
     "원문에서 비디오 스트리밍의 난점으로 든 두 가지는?",
     [
      "확장성과 다양성",
      "보안과 암호화",
      "IP 주소 부족과 NAT"
     ],
     "원문: 난점 — 확장성, 다양성."
    ]
   },
   {
    "page": 83,
    "title": "멀티미디어: 비디오와 코딩",
    "explanation": "비디오는 일정 주기로 보여지는 연속된 그림입니다(예: 24 images/sec). 디지털 이미지는 pixel 배열이고 각 pixel은 비트로 나타냅니다. 코딩은 그림 내부와 그림 사이의 redundancy(중복)를 이용해 비트 수를 줄입니다. 공간적 코딩(그림 내부) 예: 같은 색(purple)을 N번 보내는 대신 색상값과 반복 횟수 N 두 값만 보냅니다. 시간적 코딩(연속된 그림 간) 예: i+1번째 프레임 전체를 보내지 않고 i번째 프레임과의 차이만 보냅니다.",
    "kind": "lesson",
    "lesson": {
     "core": [
      "비디오 = 일정 주기로 보여지는 연속된 그림(예: 24 images/sec).",
      "디지털 이미지 = pixel 배열, 각 pixel은 비트로.",
      "코딩: 그림 내부·그림 사이의 redundancy로 비트 수 감소.",
      "공간적 코딩: 같은 색 N번 → (색상값, N) 두 값.",
      "시간적 코딩: frame i+1 전체 대신 frame i와의 차이만."
     ],
     "analogy": "공간적 코딩은 \"보라색 100칸\"이라고 한 마디로 말하기, 시간적 코딩은 \"앞 장면에서 입만 움직임\"이라고 바뀐 것만 말하기입니다.",
     "examples": [
      {
       "title": "공간적 코딩 효과",
       "code": "보라색 pixel 1,000개, pixel당 24비트\n그대로: 1,000 × 24 = 24,000 bits\n(색상값 24비트, 반복 횟수 16비트)로: 40 bits",
       "lang": "",
       "codeLabel": "풀이",
       "out": "24,000 → 40 bits",
       "note": "비트 수는 예",
       "error": false,
       "outLabel": "답"
      },
      {
       "title": "초당 프레임",
       "code": "24 images/sec → 1초 영상 = 그림 24장\n시간적 코딩: 1장 전체 + 23장은 차이만 보낼 수 있음",
       "lang": "",
       "codeLabel": "풀이",
       "out": "",
       "note": "구성 예",
       "error": false
      }
     ],
     "steps": [
      "한 그림 안의 반복(같은 색)을 찾습니다 → 공간적 코딩.",
      "연속 그림 사이의 변하지 않은 부분을 찾습니다 → 시간적 코딩.",
      "반복·변하지 않은 부분은 짧게 표현합니다."
     ],
     "trap": [
      "공간적 = 그림 \"안\", 시간적 = 그림 \"사이\"입니다."
     ],
     "recap": "비디오 = 연속 그림(예: 24장/초). 코딩: 공간적(그림 내부 반복) + 시간적(프레임 간 차이)으로 비트 절약.",
     "source": "PDF 83쪽"
    },
    "quizzes": [
     [
      "i+1번째 프레임 전체 대신 i번째 프레임과의 차이만 보내는 코딩은?",
      [
       "시간적 코딩",
       "공간적 코딩",
       "CBR"
      ],
      "원문: 시간적 코딩 예."
     ],
     [
      "같은 색을 N번 보내는 대신 색상값과 반복 횟수만 보내는 코딩은?",
      [
       "공간적 코딩",
       "시간적 코딩",
       "DASH"
      ],
      "원문: 공간적 코딩 예."
     ],
     [
      "원문의 비디오 예에서 초당 그림 수는?",
      [
       "24",
       "60",
       "1"
      ],
      "원문: 예: 24 images/sec."
     ]
    ],
    "image": "pages/dc12-83.jpg",
    "text": "Multimedia: video\n공간적 코딩 예 : 같은 색 (purple)\n을 N 번 보내는 대신 , 단 두 개의\n값 , 즉 색상값 (purple) 과 반복횟수\n(N) 만 보냄\n 비디오 : 일정 주기로\n……………………..\n……………….…….\n보여지는 연속된 그림들\n• 예 : 24 images/sec\n digital image: pixel 들의\n배열\n• 각 pixel 은 bit 로\n나타냄\nframe i\n 코딩 : 그림 내부 및 그림\n사이의 redundancy 를\n이용해 비트 수를 줄임\n• 공간적 ( 그림 내부 )\n시간적 코딩 예 : i+1 번째\n전체를 보내지 않고 ,\n• 시간적 ( 연속된 그림간 ) 프레임\ni 번째 프레임과의 차이만\n보낸다\nframe i+1",
    "quiz": [
     "i+1번째 프레임 전체 대신 i번째 프레임과의 차이만 보내는 코딩은?",
     [
      "시간적 코딩",
      "공간적 코딩",
      "CBR"
     ],
     "원문: 시간적 코딩 예."
    ]
   },
   {
    "page": 84,
    "title": "비디오 encoding rate: CBR과 VBR",
    "explanation": "CBR(constant bit rate)은 encoding rate가 고정되고, VBR(variable bit rate)은 시간적·공간적 코딩의 변화에 따라 encoding rate가 바뀝니다. 예: MPEG 1(CD-ROM) 1.5 Mbps, MPEG2(DVD) 3~6 Mbps, MPEG4(인터넷에서 자주 사용, < 1 Mbps).",
    "kind": "lesson",
    "lesson": {
     "core": [
      "CBR: 고정된 encoding rate.",
      "VBR: 시간적·공간적 코딩의 변화에 따라 바뀌는 encoding rate.",
      "MPEG 1 (CD-ROM): 1.5 Mbps.",
      "MPEG2 (DVD): 3-6 Mbps.",
      "MPEG4 (인터넷에서 자주 사용): < 1 Mbps."
     ],
     "analogy": "CBR은 매 순간 같은 양의 물을 흘려보내는 수도, VBR은 장면이 복잡할 때 더 많이, 단순할 때 덜 흘려보내는 수도입니다.",
     "examples": [
      {
       "title": "2시간 영상의 크기(CBR 가정)",
       "code": "MPEG 1 1.5 Mbps × 7,200 s = 10,800 Mbit = 1,350 MB\nMPEG4 1 Mbps × 7,200 s = 7,200 Mbit = 900 MB (상한)",
       "lang": "",
       "codeLabel": "풀이",
       "out": "",
       "note": "단위 환산 연습용 보충 예",
       "error": false
      }
     ],
     "steps": [
      "encoding rate가 일정한지 확인합니다(CBR/VBR).",
      "표준별 대표 속도를 기억합니다(1.5 / 3~6 / <1 Mbps)."
     ],
     "trap": [
      "VBR은 장면 복잡도(코딩 효과)에 따라 비트율이 바뀝니다. 네트워크 대역폭 때문에 바뀌는 DASH와는 다른 개념입니다."
     ],
     "recap": "CBR(고정) vs VBR(코딩 변화에 따라 변동). MPEG1 1.5 Mbps, MPEG2 3~6 Mbps, MPEG4 < 1 Mbps.",
     "source": "PDF 84쪽"
    },
    "quizzes": [
     [
      "원문에서 DVD에 쓰이는 MPEG2의 비트율은?",
      [
       "3-6 Mbps",
       "1.5 Mbps",
       "< 1 Mbps"
      ],
      "원문: MPEG2 (DVD) 3-6 Mbps."
     ],
     [
      "encoding rate가 시간적·공간적 코딩 변화에 따라 바뀌는 방식은?",
      [
       "VBR",
       "CBR",
       "DASH"
      ],
      "원문: VBR — 변화에 따라 바뀌는 encoding rate."
     ]
    ],
    "image": "pages/dc12-84.jpg",
    "text": "Multimedia: video\nspatial coding example: instead\nof sending N values of same\ncolor (all purple), send only two\nvalues: color value (purple) and\nnumber of repeated values (N)\n CBR: (constant bit rate):\n고정된 encoding rate\n……………………..\n……………….…….\n VBR: (variable bit rate):\n시간적 , 공간적 코딩의\n변화에 따라 바뀌는\nencoding rate\n examples:\n• MPEG 1 (CD-ROM) 1.5\nframe i\nMbps\n• MPEG2 (DVD) 3-6\ntemporal coding example:\nMbps\ninstead of sending\n• MPEG4 ( 인터넷에서\ncomplete frame at i+1,\nsend only differences from\nframe i+1\n자주 사용됨 , < 1 Mbps) frame i",
    "quiz": [
     "원문에서 DVD에 쓰이는 MPEG2의 비트율은?",
     [
      "3-6 Mbps",
      "1.5 Mbps",
      "< 1 Mbps"
     ],
     "원문: MPEG2 (DVD) 3-6 Mbps."
    ]
   },
   {
    "page": 85,
    "title": "저장된 비디오 스트리밍: 단순한 시나리오",
    "explanation": "원문 그림은 가장 단순한 시나리오입니다: 저장된 비디오를 가진 video server가 인터넷을 통해 client로 비디오를 스트리밍합니다. 다음 쪽부터 이 구조의 문제(대역폭 변화, 확장성)를 DASH와 CDN으로 해결합니다.",
    "kind": "lesson",
    "lesson": {
     "core": [
      "video server(저장된 video) → Internet → client.",
      "클라이언트는 비디오를 받으면서 재생(스트리밍).",
      "문제: 경로의 대역폭이 변하고, 서버 하나로는 많은 사용자를 감당하기 어려움 → DASH(86쪽), CDN(88쪽)."
     ],
     "analogy": "영화 파일 전체를 다 받은 뒤 보는 대신, 받으면서 바로 보는 것입니다.",
     "examples": [
      {
       "title": "스트리밍과 다운로드",
       "code": "다운로드 후 재생: 파일 전체 수신 → 재생 시작\n스트리밍: 앞부분 수신 → 재생하면서 나머지 수신",
       "lang": "",
       "codeLabel": "풀이",
       "out": "",
       "note": "비교는 교재 보충",
       "error": false
      }
     ],
     "steps": [
      "서버에 저장된 비디오를 요청합니다.",
      "받는 즉시 재생하며 나머지를 계속 받습니다."
     ],
     "trap": [
      "이 쪽은 그림 한 장뿐입니다. 문제점 설명은 다음 쪽 내용과 연결한 것입니다."
     ],
     "recap": "저장된 비디오 스트리밍: 서버 → 인터넷 → 클라이언트(받으며 재생).",
     "source": "PDF 85쪽"
    },
    "quizzes": [
     [
      "원문 단순 시나리오의 구성은?",
      [
       "video server → Internet → client",
       "client → DNS → client",
       "tracker → peer"
      ],
      "원문 그림."
     ],
     [
      "스트리밍의 특징으로 알맞은 것은?",
      [
       "받으면서 재생한다",
       "파일 전체를 받은 뒤에만 재생한다",
       "서버 없이 재생한다"
      ],
      "스트리밍 = 받는 동안 재생."
     ]
    ],
    "image": "pages/dc12-85.jpg",
    "text": "저장된 비디오의 Streaming\n단순한 시나리오\nInternet\nvideo server\n( 저장된 video)\nclient",
    "quiz": [
     "원문 단순 시나리오의 구성은?",
     [
      "video server → Internet → client",
      "client → DNS → client",
      "tracker → peer"
     ],
     "원문 그림."
    ]
   },
   {
    "page": 86,
    "title": "DASH (1): 서버와 클라이언트",
    "explanation": "DASH(Dynamic, Adaptive Streaming over HTTP)에서 서버는 비디오 파일을 여러 chunk로 나누고, 각 chunk를 여러 rate로 코딩해 저장하며, chunk들의 URL을 담은 manifest file을 제공합니다. 클라이언트는 주기적으로 서버–클라이언트 간 대역폭을 측정하고, manifest를 참조해 한 번에 한 chunk씩 요청하며, 현재 대역폭에서 유지할 수 있는 최대 coding rate를 고릅니다. 시점마다 가용 대역폭에 따라 다른 coding rate를 고를 수 있습니다.",
    "kind": "lesson",
    "lesson": {
     "core": [
      "DASH = Dynamic, Adaptive Streaming over HTTP.",
      "서버: 비디오를 chunk로 분할, chunk마다 여러 rate로 코딩해 저장, manifest file(chunk URL) 제공.",
      "클라이언트: 주기적으로 대역폭 측정, manifest 참조해 한 번에 한 chunk 요청.",
      "클라이언트: 현재 대역폭에서 유지 가능한 최대 coding rate 선택, 시점마다 다를 수 있음."
     ],
     "analogy": "영화를 짧은 조각으로 나눠 조각마다 저화질·중화질·고화질 버전을 준비해 두고, 시청자가 지금 인터넷 속도에 맞는 버전을 조각마다 골라 받는 방식입니다.",
     "examples": [
      {
       "title": "chunk별 선택",
       "code": "manifest: chunk 1~100, 각각 1 / 3 / 6 Mbps 버전 URL\n측정 대역폭 5 Mbps → chunk 7은 3 Mbps 버전\n대역폭 8 Mbps로 증가 → chunk 8은 6 Mbps 버전\n대역폭 2 Mbps로 감소 → chunk 9는 1 Mbps 버전",
       "lang": "",
       "codeLabel": "풀이",
       "out": "",
       "note": "비트율 값은 예",
       "error": false
      }
     ],
     "steps": [
      "manifest를 받아 chunk와 버전 목록을 압니다.",
      "대역폭을 측정합니다.",
      "유지 가능한 최대 rate의 chunk를 요청합니다.",
      "다음 chunk마다 다시 측정해 고릅니다."
     ],
     "trap": [
      "DASH에서 화질(rate)을 정하는 것은 서버가 아니라 클라이언트입니다."
     ],
     "recap": "DASH: 서버는 chunk × 여러 rate + manifest, 클라이언트는 대역폭을 재며 chunk마다 최대 가능 rate 선택(HTTP).",
     "source": "PDF 86쪽"
    },
    "quizzes": [
     [
      "DASH에서 chunk들의 URL을 제공하는 파일은?",
      [
       "manifest file",
       "cookie file",
       "zone file"
      ],
      "원문: manifest file — chunk들에 대한 URL 제공."
     ],
     [
      "DASH에서 coding rate를 선택하는 주체는?",
      [
       "클라이언트",
       "서버",
       "DNS 서버"
      ],
      "원문: client — 현재 주어진 대역폭에서 유지할 수 있는 최대 coding rate 선택."
     ],
     [
      "DASH의 풀이에 들어가는 전송 프로토콜은?",
      [
       "HTTP",
       "SMTP",
       "UDP만"
      ],
      "Dynamic, Adaptive Streaming over HTTP."
     ]
    ],
    "image": "pages/dc12-86.jpg",
    "text": "Streaming multimedia: DASH\n DASH: Dynamic, Adaptive Streaming over\nHTTP\n server:\n• 비디오 파일을 여러 chunk 로 분할한다\n• 각 chunk 는 여러 rate 로 코딩되어 저장된다\n• manifest file: chunk 들에 대한 URL 제공\n client:\n• 주기적으로 서버 - 클라이언트간 대역폭을 측정\n• Manifest 를 참조하여 , 한 번에 한 chunk 씩 요청\n• 현재 주어진 대역폭에서 유지할 수 있는 최대\ncoding rate 선택\n• 각 시점마다 다른 coding rate 선택 가능 ( 그\n시점에 가용한 대역폭에 따라 )",
    "quiz": [
     "DASH에서 chunk들의 URL을 제공하는 파일은?",
     [
      "manifest file",
      "cookie file",
      "zone file"
     ],
     "원문: manifest file — chunk들에 대한 URL 제공."
    ]
   },
   {
    "page": 87,
    "title": "DASH (2): 지능적인 클라이언트",
    "explanation": "DASH의 클라이언트는 \"지능적\"입니다. 클라이언트가 결정하는 것: 언제 chunk를 요청할지(버퍼가 비거나 넘치지 않도록), 어떤 encoding rate를 요청할지(대역폭이 허용하는 한 고화질로), 어디에 chunk를 요청할지(클라이언트에서 가깝거나 대역폭이 큰 서버를 선택하도록).",
    "kind": "lesson",
    "lesson": {
     "core": [
      "언제: 버퍼가 비거나 넘치지 않도록 chunk 요청 시점 결정.",
      "어떤 rate: 대역폭이 허용하는 한 고화질.",
      "어디에: 가깝거나 대역폭이 큰 서버 선택."
     ],
     "analogy": "똑똑한 시청자가 \"남은 영상이 얼마나 쌓였나(버퍼)\", \"지금 인터넷이 얼마나 빠른가\", \"어느 지점(서버)이 가까운가\"를 보고 스스로 주문합니다.",
     "examples": [
      {
       "title": "세 가지 결정",
       "code": "언제?  버퍼에 남은 재생 시간 10초 → 다음 chunk 요청\n무엇?  대역폭 4 Mbps → 3 Mbps 버전\n어디?  manifest의 서버 중 가까운 CDN 노드",
       "lang": "",
       "codeLabel": "풀이",
       "out": "",
       "note": "수치는 예",
       "error": false
      }
     ],
     "steps": [
      "버퍼 상태로 요청 시점을 정합니다.",
      "대역폭으로 rate를 정합니다.",
      "거리·대역폭으로 서버를 정합니다."
     ],
     "trap": [
      "\"어디에\" 요청할지도 클라이언트가 정합니다. 이것이 CDN(다음 쪽)과 이어집니다."
     ],
     "recap": "DASH 클라이언트가 정하는 것: 언제(버퍼), 어떤 rate(대역폭), 어디(가까운·빠른 서버).",
     "source": "PDF 87쪽"
    },
    "quizzes": [
     [
      "DASH 클라이언트가 chunk 요청 시점을 정할 때 고려하는 것은?",
      [
       "버퍼가 비거나 넘치지 않도록",
       "DNS 캐시의 TTL",
       "서버의 CPU 온도"
      ],
      "원문: 언제 chunk를 요청할지(버퍼가 비거나 넘치지 않도록)."
     ],
     [
      "원문에서 DASH 클라이언트가 결정하지 않는 것은?",
      [
       "비디오를 chunk로 나누는 방법",
       "언제 chunk를 요청할지",
       "어떤 encoding rate를 요청할지",
       "어디에 chunk를 요청할지"
      ],
      "chunk 분할과 다중 rate 코딩은 서버 쪽 일입니다(86쪽)."
     ]
    ],
    "image": "pages/dc12-87.jpg",
    "text": "Streaming multimedia: DASH\n DASH: Dynamic, Adaptive Streaming over\nHTTP\n “ 지능적인” client: client 가 결정함\n• 언제 chunk 를 요청할지 ( 버퍼가 비거나 넘치지\n않도록 )\n• 어떤 encoding rate 를 요청할지 ( 대역폭이\n허용하는 한 고화질로 )\n• 어디에 chunk 를 요청할지 ( 클라이언트에서\n가깝거나 또는 대역폭이 큰 서버를 선택하도록 )",
    "quiz": [
     "DASH 클라이언트가 chunk 요청 시점을 정할 때 고려하는 것은?",
     [
      "버퍼가 비거나 넘치지 않도록",
      "DNS 캐시의 TTL",
      "서버의 CPU 온도"
     ],
     "원문: 언제 chunk를 요청할지(버퍼가 비거나 넘치지 않도록)."
    ]
   },
   {
    "page": 88,
    "title": "CDN (1): 단일 거대 서버의 한계",
    "explanation": "난점: 동시에 접속한 수십만 사용자에게 (수백만 개 비디오 중 선택된) 콘텐츠를 어떻게 스트리밍할까? option 1은 단일 거대 서버입니다. 그러나 한 곳이 고장 나면 전체가 중단되고, 네트워크에 체증이 생기며, 먼 클라이언트의 품질이 떨어지고, 같은 비디오가 같은 링크로 반복 전송됩니다. 간단히 말해 확장성이 없습니다.",
    "kind": "lesson",
    "lesson": {
     "core": [
      "난점: 수십만 동시 사용자, 수백만 비디오.",
      "option 1: 단일한 거대 서버.",
      "문제: 한 곳 고장 → 전체 중단(single point of failure).",
      "문제: 네트워크 체증 / 원거리 클라이언트 품질 저하 / 같은 비디오가 같은 링크로 반복 전송.",
      "결론: 확장성이 없다."
     ],
     "analogy": "전국 시청자가 서울 극장 한 곳에서만 영화를 받아 보는 것과 같습니다. 그 극장이 문을 닫으면 아무도 못 보고, 지방은 화질이 나빠집니다.",
     "examples": [
      {
       "title": "반복 전송 낭비",
       "code": "같은 동네 1,000명이 같은 영화를 시청\n단일 서버: 같은 영상이 같은 장거리 링크로 1,000번\nCDN: 동네 근처 서버에 1번 복사 → 거기서 1,000명에게",
       "lang": "",
       "codeLabel": "풀이",
       "out": "",
       "note": "CDN 대비는 다음 쪽 내용과 연결한 예",
       "error": false
      }
     ],
     "steps": [
      "서버가 하나뿐일 때의 위험(고장)을 봅니다.",
      "트래픽이 한곳으로 몰리는 문제(체증, 원거리 품질)를 봅니다.",
      "같은 콘텐츠의 반복 전송 낭비를 봅니다."
     ],
     "trap": [
      "이 문제들은 DNS의 중앙집중식 문제(58쪽)와 같은 이유입니다."
     ],
     "recap": "단일 거대 서버: 고장 시 전체 중단, 체증, 원거리 품질 저하, 반복 전송 → 확장성 없음.",
     "source": "PDF 88쪽"
    },
    "quizzes": [
     [
      "원문이 든 단일 거대 서버의 문제가 아닌 것은?",
      [
       "manifest file이 없다",
       "한 곳이 고장 나면 전체가 중단",
       "네트워크 체증",
       "같은 비디오가 같은 링크로 반복 전송"
      ],
      "원문 문제 목록에 manifest는 없습니다."
     ],
     [
      "원문의 option 1에 대한 결론은?",
      [
       "확장성이 없다",
       "가장 경제적이다",
       "보안이 가장 좋다"
      ],
      "원문: 간단히 말해: 이 방법은 확장성이 없다."
     ]
    ],
    "image": "pages/dc12-88.jpg",
    "text": "Content distribution networks\n 난점 : 동시접속한 수십만 사용자에게 어떻게 (\n수백만개의 비디오 중에서 선택된 ) 컨텐츠를\n스트리밍할 것인가 ?\n option 1: 단일한 거대 서버\n• 한 곳이 고장 나면 전체가 중단됨\n• 네트워크에 체증 발생\n• 원거리 클라이언트의 품질 저하\n• 비디오가 같은 링크를 통해 반복 전송됨\n…. 간단히 말해 : 이 방법은 확장성이 없다",
    "quiz": [
     "원문이 든 단일 거대 서버의 문제가 아닌 것은?",
     [
      "manifest file이 없다",
      "한 곳이 고장 나면 전체가 중단",
      "네트워크 체증",
      "같은 비디오가 같은 링크로 반복 전송"
     ],
     "원문 문제 목록에 manifest는 없습니다."
    ]
   },
   {
    "page": 89,
    "title": "CDN (2): 분산 사이트 — enter deep과 bring home",
    "explanation": "option 2는 지역적으로 분산된 다수의 사이트(CDN)에 비디오를 중복 저장하고 서비스하는 것입니다. enter deep: 접속 네트워크 깊숙이 CDN 서버를 구축해 사용자와 가깝게 — Akamai 방식, 1,700곳. bring home: 수십 개의 대형 cluster를 IXP에 구축 — Limelight 방식.",
    "kind": "lesson",
    "lesson": {
     "core": [
      "option 2: 지역적으로 분산된 다수의 사이트(CDN)에 비디오 중복 저장·서비스.",
      "enter deep: 접속 네트워크 깊이 CDN 서버 구축 → 사용자와 가까움 — Akamai, 1,700곳.",
      "bring home: 수십 개 대형 cluster를 IXP에 구축 — Limelight."
     ],
     "analogy": "enter deep은 동네마다 작은 상영관을 잔뜩 짓는 것(가깝지만 관리할 곳이 많음), bring home은 교통 요지(IXP)에 대형 멀티플렉스 몇 곳을 짓는 것입니다.",
     "examples": [
      {
       "title": "두 전략 비교",
       "code": "               위치               규모            예\nenter deep     접속 네트워크 안   작은 서버 다수   Akamai (1,700곳)\nbring home     IXP                대형 cluster 수십 Limelight",
       "lang": "",
       "codeLabel": "풀이",
       "out": "",
       "note": "",
       "error": false
      }
     ],
     "steps": [
      "CDN 서버를 사용자 가까이 둘지(enter deep) 교차점(IXP)에 모을지(bring home) 정합니다.",
      "가까울수록 지연이 작고, 모을수록 관리가 쉽습니다(교재 보충)."
     ],
     "trap": [
      "IXP는 ISP들이 서로 연결되는 지점입니다(10주차 1장 37쪽)."
     ],
     "recap": "CDN 배치: enter deep(접속망 깊숙이, Akamai 1,700곳) vs bring home(IXP에 대형 cluster, Limelight).",
     "source": "PDF 89쪽"
    },
    "quizzes": [
     [
      "접속 네트워크 깊숙이 CDN 서버를 두는 방식은?",
      [
       "enter deep",
       "bring home",
       "rarest first"
      ],
      "원문: enter deep — 접속 네트워크 깊이 들어가 CDN 서버를 구축."
     ],
     [
      "원문에서 bring home 방식의 예로 든 회사는?",
      [
       "Limelight",
       "Akamai",
       "Netflix"
      ],
      "원문: bring home — Limelight의 방식."
     ],
     [
      "원문에서 Akamai의 CDN 사이트 수는?",
      [
       "1,700곳",
       "13곳",
       "수십 곳"
      ],
      "원문: Akamai의 방식, 1700곳."
     ]
    ],
    "image": "pages/dc12-89.jpg",
    "text": "Content distribution networks\n option 2: - 지역적으로 분산된 다수의 사이트들\n(CDN) 에 비디오를 중복 저장하고 서비스한다\n• enter deep: 접속 네트워크 깊이 들어가 CDN\n서버를 구축\n• 사용자로부터 가깝다\n• Akamai 의 방식 , 1700 곳\n• bring home: 수십개의 대형 cluster 를 IXP 에\n구축한다\n• Limelight 의 방식",
    "quiz": [
     "접속 네트워크 깊숙이 CDN 서버를 두는 방식은?",
     [
      "enter deep",
      "bring home",
      "rarest first"
     ],
     "원문: enter deep — 접속 네트워크 깊이 들어가 CDN 서버를 구축."
    ]
   },
   {
    "page": 90,
    "title": "CDN (3): 콘텐츠 복사본과 요청",
    "explanation": "CDN은 콘텐츠의 복사본을 CDN 노드에 저장합니다(예: Netflix가 MadMen 사본을 저장). 구독자는 CDN에 콘텐츠를 요청하고, 가까운 곳의 사본을 가져오며, 네트워크 경로가 혼잡하면 다른 곳을 선택할 수도 있습니다. 그림: 구독자가 manifest file로 \"MadMen이 어디 있지?\"를 확인하고 CDN 노드에서 받습니다.",
    "kind": "lesson",
    "lesson": {
     "core": [
      "CDN 노드에 콘텐츠 복사본 저장 — 예: Netflix의 MadMen.",
      "구독자는 CDN에 콘텐츠를 요청.",
      "가까운 곳의 사본을 가져옴.",
      "경로가 혼잡하면 다른 노드를 선택할 수도.",
      "그림: manifest file → \"where's MadMen?\" → CDN 노드."
     ],
     "analogy": "같은 영화 필름을 여러 상영관에 복사해 두고, 관객은 가까운 상영관을 고르되 그 길이 막히면 다른 상영관으로 갑니다.",
     "examples": [
      {
       "title": "노드 선택",
       "code": "manifest에 MadMen 사본 위치: 노드 A(가까움), 노드 B(조금 멂)\n평소: 노드 A에서 받음\nA로 가는 경로 혼잡: 노드 B로 전환",
       "lang": "",
       "codeLabel": "풀이",
       "out": "",
       "note": "선택 예",
       "error": false
      }
     ],
     "steps": [
      "manifest로 사본 위치들을 압니다.",
      "가까운 노드에서 받습니다.",
      "혼잡하면 다른 노드로 바꿉니다(DASH의 \"어디에\" 결정, 87쪽)."
     ],
     "trap": [
      "CDN 노드는 원본 서버가 아니라 복사본(사본)을 가진 서버입니다."
     ],
     "recap": "CDN: 노드마다 콘텐츠 사본 저장, 구독자는 가까운 사본을 받되 혼잡하면 다른 노드 선택.",
     "source": "PDF 90쪽"
    },
    "quizzes": [
     [
      "CDN에서 구독자가 콘텐츠를 가져오는 곳은?",
      [
       "가까운 곳의 사본(CDN 노드)",
       "항상 원본 서버",
       "DNS root 서버"
      ],
      "원문: 가까운 곳의 사본을 가져옴."
     ],
     [
      "네트워크 경로가 혼잡할 때 원문이 말한 대응은?",
      [
       "다른 곳을 선택할 수도 있다",
       "재생을 멈춘다",
       "UDP로 바꾼다"
      ],
      "원문: 네트워크 경로가 혼잡하면 다른 곳을 선택할 수도."
     ]
    ],
    "image": "pages/dc12-90.jpg",
    "text": "Content Distribution Networks\n(CDNs)\n\nCDN: 컨텐츠의 복사본을 CDN 노드에 저장함\n• 예 : Netflix 에서 MadMen 사본을 저장\n 구독자는 CDN 에 컨텐츠를 요청\n• 가까운 곳의 사본을 가져옴\n• 네트워크 경로가 혼잡하면 다른 곳을 선택할 수도\n…\n…\n…\n…\nmanifest file\nwhere’s Madmen?\n…\nApplication Layer 2-90\n…",
    "quiz": [
     "CDN에서 구독자가 콘텐츠를 가져오는 곳은?",
     [
      "가까운 곳의 사본(CDN 노드)",
      "항상 원본 서버",
      "DNS root 서버"
     ],
     "원문: 가까운 곳의 사본을 가져옴."
    ]
   },
   {
    "page": 91,
    "title": "CDN (4): OTT의 난점",
    "explanation": "CDN은 인터넷의 호스트–호스트 통신을 서비스로 쓰는 \"over the top(OTT)\" 방식입니다. OTT의 난점은 혼잡한 인터넷에 대처하는 것입니다: 어느 CDN 노드에서 콘텐츠를 제공할 것인가? 혼잡 상황에서 사용자의 행동은? 어떤 콘텐츠를 어느 CDN 노드에 둘 것인가? 자세한 내용은 7장입니다.",
    "kind": "lesson",
    "lesson": {
     "core": [
      "\"over the top\": 인터넷 host-host 통신을 서비스로 이용(네트워크 자체를 바꾸지 않음).",
      "난점: 어느 CDN 노드에서 제공할까?",
      "난점: 혼잡 상황에서 사용자의 행동은?",
      "난점: 어떤 콘텐츠를 어느 노드에 둘까?",
      "자세한 것은 7장."
     ],
     "analogy": "OTT는 남의 도로(인터넷) 위를 자기 트럭(CDN)으로 달리는 택배 회사입니다. 도로 공사는 못 하니, 어느 창고에 무엇을 두고 어느 창고에서 보낼지를 잘 정해야 합니다.",
     "examples": [
      {
       "title": "세 가지 결정",
       "code": "노드 선택: 사용자 근처 + 혼잡 낮은 노드\n사용자 행동: 화질 낮추기·다른 노드로 전환(DASH)\n콘텐츠 배치: 인기 콘텐츠는 많은 노드에",
       "lang": "",
       "codeLabel": "풀이",
       "out": "",
       "note": "각 결정의 예는 보충",
       "error": false
      }
     ],
     "steps": [
      "CDN이 인터넷 위에서 동작함(OTT)을 확인합니다.",
      "노드 선택, 사용자 행동, 콘텐츠 배치 세 문제를 정리합니다."
     ],
     "trap": [
      "OTT는 인터넷 자체(라우터 등)를 바꾸지 않고 그 위에서 서비스합니다."
     ],
     "recap": "CDN = OTT(인터넷 위 서비스). 난점: 노드 선택, 혼잡 시 사용자 행동, 콘텐츠 배치.",
     "source": "PDF 91쪽"
    },
    "quizzes": [
     [
      "원문에서 CDN을 설명하는 표현 \"over the top\"의 의미는?",
      [
       "인터넷 호스트–호스트 통신을 서비스로 이용",
       "라우터를 직접 교체",
       "위성으로만 전송"
      ],
      "원문: \"over the top\" — Internet host-host communication as a service."
     ],
     [
      "원문이 든 OTT의 난점이 아닌 것은?",
      [
       "IP 헤더 checksum 계산",
       "어느 CDN 노드에서 컨텐츠를 제공할 것인가",
       "어떤 컨텐츠를 어느 CDN 노드에 둘 것인가"
      ],
      "원문 목록에 checksum은 없습니다."
     ]
    ],
    "image": "pages/dc12-91.jpg",
    "text": "Content Distribution Networks\n(CDNs)\n“over the top”\n…\n…\nInternet host-host communication as a service\n…\n…\nOTT 의 난점들 : 혼잡한 인터넷에 대처하기\n 어느 CDN 노드에서 컨텐츠를 제공할 것인가 ?\n 혼잡 상황에서 사용자의 행동은 ?\n 어떤 컨텐츠를 어느 CDN 노드에 둘 것인가 ?\n…\nmore .. in chapter 7\n…",
    "quiz": [
     "원문에서 CDN을 설명하는 표현 \"over the top\"의 의미는?",
     [
      "인터넷 호스트–호스트 통신을 서비스로 이용",
      "라우터를 직접 교체",
      "위성으로만 전송"
     ],
     "원문: \"over the top\" — Internet host-host communication as a service."
    ]
   },
   {
    "page": 92,
    "title": "CDN 콘텐츠 접근 과정",
    "explanation": "Bob이 비디오 http://netcinema.com/6Y7B23V를 요청하는데, 비디오는 CDN의 http://KingCDN.com/NetC6y&B23V에 저장되어 있습니다. 1. Bob이 netcinema.com 웹 페이지에서 비디오 URL을 받습니다. 2. Bob의 로컬 DNS에 그 URL(netcinema.com)을 질의합니다. 3. netcinema의 책임 DNS가 KingCDN.com URL을 돌려줍니다. 4·5. KingCDN의 책임 DNS에 질의하면 비디오가 있는 KingCDN 서버의 IP 주소를 돌려줍니다. 6. Bob이 KingCDN 서버에 비디오를 요청해 HTTP로 스트리밍합니다.",
    "kind": "lesson",
    "lesson": {
     "core": [
      "1. netcinema.com 웹 페이지에서 비디오 URL(http://netcinema.com/6Y7B23V) 받음.",
      "2. Bob의 로컬 DNS에 질의.",
      "3. netcinema의 책임 DNS → KingCDN.com URL(http://KingCDN.com/NetC6y&B23V) 반환.",
      "4·5. KingCDN의 책임 DNS → 비디오가 있는 KingCDN 서버의 IP 반환.",
      "6. KingCDN 서버에서 HTTP로 스트리밍."
     ],
     "analogy": "영화관 홈페이지(netcinema)에서 예매하면 \"실제 상영은 KingCDN 극장에서\"라고 안내받고, KingCDN 안내 데스크(DNS)가 가장 알맞은 상영관 주소를 알려 줍니다.",
     "examples": [
      {
       "title": "DNS가 하는 일",
       "code": "netcinema.com DNS: \"이 비디오는 KingCDN.com에 있어요\" (CDN으로 넘김)\nKingCDN.com DNS: \"Bob에게 맞는 서버 IP는 이것\" (노드 선택)\n→ DNS가 CDN 노드 선택에 쓰임",
       "lang": "",
       "codeLabel": "풀이",
       "out": "",
       "note": "",
       "error": false
      }
     ],
     "steps": [
      "콘텐츠 제공자 페이지에서 URL을 얻습니다.",
      "제공자의 DNS가 CDN 도메인으로 넘깁니다.",
      "CDN의 DNS가 알맞은 CDN 서버 IP를 줍니다.",
      "그 서버에서 HTTP로 스트리밍합니다."
     ],
     "trap": [
      "netcinema.com의 DNS는 비디오 서버 IP가 아니라 KingCDN의 URL을 돌려줍니다(3단계)."
     ],
     "recap": "CDN 접근: 제공자 URL → 로컬 DNS → 제공자 책임 DNS가 CDN URL로 넘김 → CDN 책임 DNS가 서버 IP 반환 → HTTP 스트리밍.",
     "source": "PDF 92쪽"
    },
    "quizzes": [
     [
      "원문 3단계에서 netcinema의 DNS가 돌려주는 것은?",
      [
       "KingCDN.com URL",
       "비디오 파일",
       "Bob의 IP 주소"
      ],
      "원문 3: Netcinema의 DNS는 다음 URL http://KingCDN.com/NetC6y&B23V를 돌려줌."
     ],
     [
      "비디오가 있는 KingCDN 서버의 IP 주소를 돌려주는 것은?",
      [
       "KingCDN의 책임 DNS",
       "netcinema.com 웹 서버",
       "root DNS 서버"
      ],
      "원문 4&5."
     ],
     [
      "원문 6단계에서 비디오를 받는 프로토콜은?",
      [
       "HTTP",
       "SMTP",
       "POP3"
      ],
      "원문 6: KINGCDN 서버에 비디오를 요청하여, HTTP로 스트리밍함."
     ]
    ],
    "image": "pages/dc12-92.jpg",
    "text": "CDN 컨텐츠 접근\nBob 이 비디오 http://netcinema.com/6Y7B23V 를 요청함\n 비디오는 CDN http://KingCDN.com/NetC6y&B23V 에 저장되어 있음\n1. Bob 이 netcinema.com 웹\n페이지에서 비디오의 URL\nhttp://netcinema.com/6Y7B23V\n를 받는다\n1\n6. KINGCDN 서버에\n비디오를 요청하여 ,\nHTTP 로 스트리밍함\nnetcinema.com\nnetcinema’s\n책임 DNS\n2\n2. Bob 의 로컬 DNS 에 요청\nhttp://netcinema.com/6Y7B23V\n5\n3. Netcinema 의 DNS 는 다음 URL\nhttp://KingCDN.com/NetC6y&B23V 를\n돌려줌\n3\nKingCDN.com\nBob’s\nlocal DNS\nserver\n4\nKingCDN\n책임 DNS\n4&5. KingCDN 의 책임 DNS 에 요청\nhttp://KingCDN.com/NetC6y&B23\n비디오가 있는 KingCDN 서버의 IP\n주소를 돌려줌",
    "quiz": [
     "원문 3단계에서 netcinema의 DNS가 돌려주는 것은?",
     [
      "KingCDN.com URL",
      "비디오 파일",
      "Bob의 IP 주소"
     ],
     "원문 3: Netcinema의 DNS는 다음 URL http://KingCDN.com/NetC6y&B23V를 돌려줌."
    ]
   },
   {
    "page": 93,
    "title": "사례 연구: Netflix",
    "explanation": "원문 그림: Netflix의 가입·계정 서버는 Amazon cloud에 있고, Netflix는 여러 버전의 비디오 사본을 CDN 서버들에 업로드합니다. 1. Bob이 Netflix 계정을 관리하고, 2. Netflix 비디오를 둘러보면, 3. 요청한 비디오의 manifest file이 반환되고, 4. CDN 서버에서 DASH 스트리밍을 받습니다.",
    "kind": "lesson",
    "lesson": {
     "core": [
      "Amazon cloud: Netflix registration, accounting servers.",
      "Netflix가 여러 버전의 비디오 사본을 CDN 서버들에 업로드.",
      "1. Bob이 Netflix 계정 관리.",
      "2. Bob이 Netflix 비디오 둘러보기.",
      "3. 요청한 비디오의 manifest file 반환.",
      "4. DASH streaming(CDN 서버에서)."
     ],
     "analogy": "Netflix는 회원 관리 사무실(Amazon cloud)과 상영관 체인(CDN)을 나눠 운영합니다. 표(manifest)를 받으면 가까운 상영관에서 DASH로 봅니다.",
     "examples": [
      {
       "title": "앞 내용과 연결",
       "code": "\"여러 버전의 비디오\" → DASH의 여러 rate(86쪽)\n\"manifest file\" → chunk URL 목록(86쪽)\n\"CDN 서버\" → 가까운 사본(90쪽)",
       "lang": "",
       "codeLabel": "풀이",
       "out": "",
       "note": "",
       "error": false
      }
     ],
     "steps": [
      "계정·탐색은 클라우드 서버와 통신합니다.",
      "비디오를 고르면 manifest를 받습니다.",
      "manifest를 보고 CDN 서버에서 DASH로 받습니다."
     ],
     "trap": [
      "비디오 자체는 Amazon cloud가 아니라 CDN 서버에서 스트리밍됩니다(그림 4단계)."
     ],
     "recap": "Netflix: 계정·탐색은 Amazon cloud, 비디오는 여러 버전으로 CDN에 → manifest → DASH 스트리밍.",
     "source": "PDF 93쪽"
    },
    "quizzes": [
     [
      "원문 Netflix 그림에서 가입·계정 서버가 있는 곳은?",
      [
       "Amazon cloud",
       "CDN 서버",
       "Bob의 PC"
      ],
      "원문: Amazon cloud — Netflix registration, accounting servers."
     ],
     [
      "원문 Netflix 그림 4단계의 스트리밍 방식은?",
      [
       "DASH streaming",
       "SMTP push",
       "BitTorrent"
      ],
      "원문: 4. DASH streaming."
     ]
    ],
    "image": "pages/dc12-93.jpg",
    "text": "사례연구 : Netflix\nAmazon cloud\nNetflix registration,\naccounting servers\n2. Bob browses\nNetflix video 2\n3\nupload copies of\nmultiple versions of\nvideo to CDN servers\n3. Manifest file\nreturned for\nrequested video\nCDN\nserver\nCDN\nserver\n1\n1. Bob manages\nNetflix account\nCDN\nserver\n4. DASH streaming",
    "quiz": [
     "원문 Netflix 그림에서 가입·계정 서버가 있는 곳은?",
     [
      "Amazon cloud",
      "CDN 서버",
      "Bob의 PC"
     ],
     "원문: Amazon cloud — Netflix registration, accounting servers."
    ]
   },
   {
    "page": 94,
    "title": "2장 개요 · 2.7 소켓 프로그래밍",
    "explanation": "차례 쪽입니다. 마지막 절 2.7 UDP·TCP 소켓 프로그래밍을 봅니다.",
    "kind": "structure",
    "role": "목차",
    "image": "pages/dc12-94.jpg",
    "text": "Chapter 2: outline\n2.1 principles of\nnetwork\napplications\n2.2 Web and HTTP\n2.3 electronic mail\n• SMTP, POP3, IMAP\n2.5 P2P applications\n2.6 video streaming\nand content\ndistribution\nnetworks\n2.7 소켓 프로그래밍\n2.4 DNS",
    "quiz": null
   },
   {
    "page": 95,
    "title": "소켓 프로그래밍의 목표",
    "explanation": "목표는 소켓으로 통신하는 client/server 응용을 만드는 법을 배우는 것입니다. 소켓은 응용 프로세스와 종단간 트랜스포트 프로토콜 사이의 문(door)입니다. 소켓 위의 응용 프로세스는 앱 개발자가, 소켓 아래(transport, network, link, physical)는 OS가 제어합니다.",
    "kind": "lesson",
    "lesson": {
     "core": [
      "goal: 소켓으로 통신하는 client/server 응용 만들기.",
      "socket: application process와 end-end-transport protocol 사이의 door.",
      "controlled by app developer: 응용 프로세스.",
      "controlled by OS: transport 이하."
     ],
     "analogy": "10쪽에서 본 \"문\" 비유를 이제 실제 코드로 열고 닫는 법을 배웁니다.",
     "examples": [
      {
       "title": "경계",
       "code": "app developer: socket() 만들기, send/recv 호출, 메시지 처리\nOS: TCP/UDP 헤더, IP 라우팅, 링크 전송",
       "lang": "",
       "codeLabel": "풀이",
       "out": "",
       "note": "",
       "error": false
      }
     ],
     "steps": [
      "소켓을 만듭니다.",
      "소켓으로 보내고 받습니다.",
      "아래 계층은 OS에 맡깁니다."
     ],
     "trap": [
      "소켓은 응용과 트랜스포트 사이에 있습니다. 개발자는 TCP 내부 동작을 직접 구현하지 않습니다."
     ],
     "recap": "소켓 프로그래밍: 응용 프로세스와 트랜스포트 사이의 문(socket)을 써서 client/server 응용 작성.",
     "source": "PDF 95쪽"
    },
    "quizzes": [
     [
      "원문에서 소켓의 위치는?",
      [
       "application process와 end-end-transport protocol 사이",
       "IP와 링크 계층 사이",
       "라우터 내부"
      ],
      "원문: socket — door between application process and end-end-transport protocol."
     ],
     [
      "소켓 아래의 transport 계층을 제어하는 것은?",
      [
       "OS",
       "app developer",
       "DNS 서버"
      ],
      "원문 그림: controlled by OS."
     ]
    ],
    "image": "pages/dc12-95.jpg",
    "text": "Socket programming\ngoal: learn how to build client/server\napplications that communicate using\nsockets\nsocket: door between application process and\nend-end-transport protocol\napplication\nprocess\nsocket\napplication\nprocess\ntransport\ntransport\nnetwork\nnetwork\nlink\nphysical\nInternet\nlink\ncontrolled by\napp developer\ncontrolled\nby OS\nphysical",
    "quiz": [
     "원문에서 소켓의 위치는?",
     [
      "application process와 end-end-transport protocol 사이",
      "IP와 링크 계층 사이",
      "라우터 내부"
     ],
     "원문: socket — door between application process and end-end-transport protocol."
    ]
   },
   {
    "page": 96,
    "title": "두 종류의 소켓과 예제 응용",
    "explanation": "두 트랜스포트 서비스에 맞춰 소켓도 두 종류입니다. UDP: 비신뢰적 datagram. TCP: 신뢰적, 바이트 스트림 지향. 예제 응용: 1. 클라이언트가 키보드에서 문자 한 줄을 읽어 서버로 보냅니다. 2. 서버가 받아 대문자로 바꿉니다. 3. 서버가 바꾼 데이터를 클라이언트로 보냅니다. 4. 클라이언트가 받아 화면에 표시합니다.",
    "kind": "lesson",
    "lesson": {
     "core": [
      "UDP 소켓: unreliable datagram.",
      "TCP 소켓: reliable, byte stream-oriented.",
      "예제: 클라이언트가 한 줄 입력 → 서버가 대문자로 변환 → 클라이언트에 돌려줌 → 화면 표시."
     ],
     "analogy": "UDP는 엽서 묶음(낱개 datagram, 분실 가능), TCP는 끊기지 않는 수도관(바이트 흐름, 순서 보장)입니다.",
     "examples": [
      {
       "title": "예제 실행",
       "code": "클라이언트 입력: hello network\n서버 처리: HELLO NETWORK\n클라이언트 출력: HELLO NETWORK",
       "lang": "",
       "codeLabel": "풀이",
       "out": "HELLO NETWORK",
       "note": "",
       "error": false,
       "outLabel": "답"
      }
     ],
     "steps": [
      "클라이언트가 한 줄을 읽어 보냅니다.",
      "서버가 대문자로 바꿉니다.",
      "서버가 돌려보내고 클라이언트가 출력합니다."
     ],
     "trap": [
      "TCP는 바이트 스트림이라 메시지 경계를 따로 표시하지 않습니다. UDP는 datagram 단위로 주고받습니다(교재 보충)."
     ],
     "recap": "소켓 2종: UDP(비신뢰 datagram), TCP(신뢰적 바이트 스트림). 예제: 소문자 한 줄 → 서버가 대문자로 → 반환.",
     "source": "PDF 96쪽"
    },
    "quizzes": [
     [
      "TCP 소켓의 특징은?",
      [
       "reliable, byte stream-oriented",
       "unreliable datagram",
       "connectionless broadcast"
      ],
      "원문: TCP: reliable, byte stream-oriented."
     ],
     [
      "원문 예제 응용에서 서버가 하는 일은?",
      [
       "받은 문자를 대문자로 바꿔 돌려준다",
       "문자를 암호화한다",
       "문자를 DNS에 등록한다"
      ],
      "원문: server receives the data and converts characters to uppercase."
     ]
    ],
    "image": "pages/dc12-96.jpg",
    "text": "Socket programming\nTwo socket types for two transport services:\n• UDP: unreliable datagram\n• TCP: reliable, byte stream-oriented\nApplication Example:\n1. client reads a line of characters (data) from\nits keyboard and sends data to server\n2. server receives the data and converts\ncharacters to uppercase\n3. server sends modified data to client\n4. client receives modified data and displays\nline on its screen",
    "quiz": [
     "TCP 소켓의 특징은?",
     [
      "reliable, byte stream-oriented",
      "unreliable datagram",
      "connectionless broadcast"
     ],
     "원문: TCP: reliable, byte stream-oriented."
    ]
   },
   {
    "page": 97,
    "title": "UDP 소켓 프로그래밍",
    "explanation": "UDP에는 클라이언트와 서버 사이 \"연결\"이 없습니다. 데이터를 보내기 전 handshaking이 없고, 송신자는 각 패킷에 목적지 IP 주소와 포트 번호를 명시적으로 붙이며, 수신자는 받은 패킷에서 송신자 IP 주소와 포트 번호를 꺼냅니다. 전송된 데이터는 손실되거나 순서가 바뀌어 도착할 수 있습니다. 응용 관점에서 UDP는 클라이언트와 서버 사이에 바이트 묶음(\"datagram\")을 비신뢰적으로 전달합니다.",
    "kind": "lesson",
    "lesson": {
     "core": [
      "연결 없음: 보내기 전 handshaking 없음.",
      "송신자: 각 패킷에 목적지 IP와 port #를 명시적으로 붙임.",
      "수신자: 받은 패킷에서 송신자 IP와 port # 추출.",
      "데이터 손실·순서 뒤바뀜 가능.",
      "응용 관점: 바이트 묶음(datagram)의 비신뢰적 전달."
     ],
     "analogy": "UDP는 편지마다 받는 주소를 직접 써서 보내는 엽서입니다. 답장할 때는 받은 엽서의 보낸 사람 주소를 보고 씁니다.",
     "examples": [
      {
       "title": "주소를 어디에?",
       "code": "UDP: sendto(데이터, (서버IP, 포트)) ← 패킷마다 주소\n     recvfrom() → (데이터, 보낸 쪽 주소)\nTCP: connect() 한 번 후 send(데이터) ← 주소 생략(103쪽)",
       "lang": "",
       "codeLabel": "풀이",
       "out": "",
       "note": "",
       "error": false
      }
     ],
     "steps": [
      "소켓을 만듭니다(연결 없음).",
      "보낼 때마다 목적지 주소를 붙입니다.",
      "받을 때 보낸 쪽 주소를 함께 얻습니다."
     ],
     "trap": [
      "UDP에는 연결 설정 단계가 없으므로 서버가 먼저 연결을 수락(accept)하는 과정도 없습니다."
     ],
     "recap": "UDP 소켓: 연결·handshaking 없음, 패킷마다 목적지 주소 첨부, 받을 때 송신자 주소 추출, 손실·순서 뒤바뀜 가능.",
     "source": "PDF 97쪽"
    },
    "quizzes": [
     [
      "UDP에서 각 패킷에 목적지 IP와 포트를 붙이는 쪽은?",
      [
       "송신자",
       "수신자",
       "라우터"
      ],
      "원문: sender explicitly attaches IP destination address and port # to each packet."
     ],
     [
      "UDP에 대해 옳은 것은?",
      [
       "데이터가 손실되거나 순서가 바뀌어 도착할 수 있다",
       "보내기 전 handshaking을 한다",
       "바이트 스트림을 신뢰적으로 전달한다"
      ],
      "원문: UDP: transmitted data may be lost or received out-of-order."
     ]
    ],
    "image": "pages/dc12-97.jpg",
    "text": "Socket programming with UDP\nUDP: no “connection” between client &\nserver\n no handshaking before sending data\n sender explicitly attaches IP destination\naddress and port # to each packet\n receiver extracts sender IP address and port#\nfrom received packet\nUDP: transmitted data may be lost or\nreceived out-of-order\nApplication viewpoint:\n UDP provides unreliable transfer of groups of\nbytes (“datagrams”) between client and\nserver",
    "quiz": [
     "UDP에서 각 패킷에 목적지 IP와 포트를 붙이는 쪽은?",
     [
      "송신자",
      "수신자",
      "라우터"
     ],
     "원문: sender explicitly attaches IP destination address and port # to each packet."
    ]
   },
   {
    "page": 98,
    "title": "UDP 클라이언트/서버 상호작용",
    "explanation": "서버(serverIP에서 실행): 소켓 생성(port = x) serverSocket = socket(AF_INET, SOCK_DGRAM) → serverSocket에서 datagram 읽기 → 클라이언트 주소·포트 번호를 지정해 serverSocket으로 응답 쓰기. 클라이언트: clientSocket = socket(AF_INET, SOCK_DGRAM) 생성 → 서버 IP와 port = x로 datagram을 만들어 clientSocket으로 보내기 → clientSocket에서 datagram 읽기 → clientSocket 닫기.",
    "kind": "lesson",
    "lesson": {
     "core": [
      "서버: socket(AF_INET, SOCK_DGRAM), port = x → datagram 읽기 → (클라이언트 주소, 포트 지정) 응답 쓰기.",
      "클라이언트: socket(AF_INET, SOCK_DGRAM) → (서버 IP, port x)로 datagram 전송 → 응답 읽기 → close.",
      "SOCK_DGRAM = UDP 소켓."
     ],
     "analogy": "서버는 정해진 사서함(port x)을 열어 두고, 엽서가 오면 보낸 사람 주소로 답장합니다. 클라이언트는 엽서를 보내고 답장을 기다린 뒤 끝냅니다.",
     "examples": [
      {
       "title": "순서",
       "code": "서버: 소켓 생성(port x) ─ 대기\n클라이언트: 소켓 생성 → sendto(서버IP, x)\n서버: recvfrom → 처리 → sendto(클라이언트 주소)\n클라이언트: recvfrom → close",
       "lang": "",
       "codeLabel": "풀이",
       "out": "",
       "note": "",
       "error": false
      }
     ],
     "steps": [
      "서버가 먼저 소켓을 만들어 port x에서 기다립니다.",
      "클라이언트가 소켓을 만들고 datagram을 보냅니다.",
      "서버가 읽고, 클라이언트 주소로 응답합니다.",
      "클라이언트가 응답을 읽고 소켓을 닫습니다."
     ],
     "trap": [
      "UDP 서버는 응답할 때 클라이언트 주소와 포트를 직접 지정해야 합니다(연결이 없으므로)."
     ],
     "recap": "UDP 상호작용: SOCK_DGRAM 소켓, 클라이언트 sendto(서버, x) → 서버 recvfrom/sendto(클라이언트 주소) → 클라이언트 recvfrom·close.",
     "source": "PDF 98쪽"
    },
    "quizzes": [
     [
      "UDP 소켓을 만들 때 쓰는 소켓 타입은?",
      [
       "SOCK_DGRAM",
       "SOCK_STREAM",
       "SOCK_RAW"
      ],
      "원문: socket(AF_INET, SOCK_DGRAM)."
     ],
     [
      "UDP 서버가 응답을 쓸 때 지정하는 것은?",
      [
       "클라이언트 주소와 포트 번호",
       "새 연결 소켓",
       "DNS 이름"
      ],
      "원문: write reply to serverSocket specifying client address, port number."
     ]
    ],
    "image": "pages/dc12-98.jpg",
    "text": "Client/server socket interaction:\nUDP\nserver (running on serverIP)\ncreate socket, port= x:\nserverSocket =\nsocket(AF_INET,SOCK_DGRAM)\nread datagram from\nserverSocket\nwrite reply to\nserverSocket\nspecifying\nclient address,\nport number\nclient\ncreate socket:\nclientSocket =\nsocket(AF_INET,SOCK_DGRAM)\nCreate datagram with server IP and\nport=x; send datagram via\nclientSocket\nread datagram from\nclientSocket\nclose\nclientSocket\nApplication 2-98",
    "quiz": [
     "UDP 소켓을 만들 때 쓰는 소켓 타입은?",
     [
      "SOCK_DGRAM",
      "SOCK_STREAM",
      "SOCK_RAW"
     ],
     "원문: socket(AF_INET, SOCK_DGRAM)."
    ]
   },
   {
    "page": 99,
    "title": "예제: UDP 클라이언트 (Python)",
    "explanation": "Python UDPClient: from socket import *로 소켓 라이브러리를 가져오고, serverName = 'hostname', serverPort = 12000, clientSocket = socket(AF_INET, SOCK_DGRAM)으로 UDP 소켓을 만듭니다. 키보드 입력 message를 읽고, clientSocket.sendto(message.encode(), (serverName, serverPort))로 서버 이름·포트를 붙여 보냅니다. modifiedMessage, serverAddress = clientSocket.recvfrom(2048)로 응답을 읽고, 출력한 뒤 clientSocket.close()로 닫습니다.",
    "kind": "lesson",
    "lesson": {
     "core": [
      "from socket import * — 소켓 라이브러리.",
      "serverPort = 12000, clientSocket = socket(AF_INET, SOCK_DGRAM).",
      "message = raw_input(...) — 키보드 입력.",
      "clientSocket.sendto(message.encode(), (serverName, serverPort)) — 서버 주소를 붙여 전송.",
      "modifiedMessage, serverAddress = clientSocket.recvfrom(2048) — 응답과 보낸 주소.",
      "print(...decode()), clientSocket.close()."
     ],
     "analogy": "sendto는 \"이 주소로 엽서 보내기\", recvfrom은 \"엽서와 보낸 사람 주소 함께 받기\"입니다.",
     "examples": [
      {
       "title": "핵심 줄",
       "code": "clientSocket = socket(AF_INET, SOCK_DGRAM)\nclientSocket.sendto(message.encode(), (serverName, serverPort))\nmodifiedMessage, serverAddress = clientSocket.recvfrom(2048)\nclientSocket.close()",
       "lang": "",
       "codeLabel": "코드",
       "out": "",
       "note": "",
       "error": false
      }
     ],
     "steps": [
      "UDP 소켓을 만듭니다.",
      "입력을 바이트로 바꿔(encode) 서버 주소와 함께 sendto.",
      "recvfrom으로 응답을 받습니다(최대 2048바이트).",
      "디코드해 출력하고 닫습니다."
     ],
     "trap": [
      "UDP 클라이언트는 connect 없이 sendto마다 주소를 붙입니다.",
      "원문 코드의 raw_input과 print 문법은 Python 2 표기입니다(Python 3에서는 input())."
     ],
     "recap": "UDPClient: socket(AF_INET, SOCK_DGRAM) → sendto(msg, (서버, 12000)) → recvfrom(2048) → close.",
     "source": "PDF 99쪽"
    },
    "quizzes": [
     [
      "원문 UDP 클라이언트에서 서버 포트 번호는?",
      [
       "12000",
       "80",
       "2048"
      ],
      "원문: serverPort = 12000."
     ],
     [
      "UDP 클라이언트가 서버 주소를 붙여 보내는 함수는?",
      [
       "sendto",
       "send",
       "connect"
      ],
      "원문: clientSocket.sendto(message.encode(), (serverName, serverPort))."
     ],
     [
      "recvfrom(2048)의 2048이 뜻하는 것은?",
      [
       "한 번에 받을 최대 바이트 수",
       "포트 번호",
       "서버 IP"
      ],
      "버퍼 크기(바이트)입니다(교재 보충)."
     ]
    ],
    "image": "pages/dc12-99.jpg",
    "text": "Example app: UDP client\nPython UDPClient\ninclude Python’s socket\nlibrary\nfrom socket import *\nserverName = ‘hostname’\ncreate UDP socket for\nserver\nserverPort = 12000\nclientSocket = socket(AF_INET,\nSOCK_DGRAM)\nget user keyboard\ninput\nmessage = raw_input(’Input lowercase sentence:’)\nAttach server name, port to\nmessage; send into socket\nclientSocket.sendto(message.encode(),\n(serverName, serverPort))\nread reply characters from\nsocket into string\nmodifiedMessage, serverAddress =\nprint out received string\nand close socket\nprint modifiedMessage.decode()\nclientSocket.recvfrom(2048)\nclientSocket.close()",
    "quiz": [
     "원문 UDP 클라이언트에서 서버 포트 번호는?",
     [
      "12000",
      "80",
      "2048"
     ],
     "원문: serverPort = 12000."
    ]
   },
   {
    "page": 100,
    "title": "예제: UDP 서버 (Python)",
    "explanation": "Python UDPServer: serverPort = 12000, serverSocket = socket(AF_INET, SOCK_DGRAM)으로 UDP 소켓을 만들고, serverSocket.bind(('', serverPort))로 로컬 포트 12000에 묶습니다. \"The server is ready to receive\"를 출력하고 무한 반복(while True)하며, message, clientAddress = serverSocket.recvfrom(2048)로 메시지와 클라이언트 주소(IP, 포트)를 읽고, modifiedMessage = message.decode().upper()로 대문자로 바꾼 뒤, serverSocket.sendto(modifiedMessage.encode(), clientAddress)로 그 클라이언트에게 돌려보냅니다.",
    "kind": "lesson",
    "lesson": {
     "core": [
      "serverSocket = socket(AF_INET, SOCK_DGRAM).",
      "serverSocket.bind(('', serverPort)) — 로컬 포트 12000에 바인드.",
      "while True: 무한 반복.",
      "message, clientAddress = serverSocket.recvfrom(2048) — 메시지와 클라이언트 주소.",
      "modifiedMessage = message.decode().upper().",
      "serverSocket.sendto(modifiedMessage.encode(), clientAddress)."
     ],
     "analogy": "서버는 사서함 번호(포트 12000)를 등록(bind)해 두고, 엽서가 올 때마다 대문자로 고쳐 보낸 사람 주소로 답장하는 일을 계속 반복합니다.",
     "examples": [
      {
       "title": "핵심 줄",
       "code": "serverSocket = socket(AF_INET, SOCK_DGRAM)\nserverSocket.bind(('', 12000))\nwhile True:\n    message, clientAddress = serverSocket.recvfrom(2048)\n    serverSocket.sendto(message.decode().upper().encode(), clientAddress)",
       "lang": "",
       "codeLabel": "코드",
       "out": "",
       "note": "",
       "error": false
      }
     ],
     "steps": [
      "UDP 소켓을 만들고 포트 12000에 bind합니다.",
      "반복하며 recvfrom으로 메시지와 클라이언트 주소를 받습니다.",
      "대문자로 바꿔 그 주소로 sendto합니다."
     ],
     "trap": [
      "서버는 bind로 포트를 정하지만, 클라이언트 소켓은 bind하지 않아도 OS가 포트를 정해 줍니다(교재 보충)."
     ],
     "recap": "UDPServer: socket(SOCK_DGRAM) → bind(('', 12000)) → 반복: recvfrom → upper() → sendto(clientAddress).",
     "source": "PDF 100쪽"
    },
    "quizzes": [
     [
      "UDP 서버가 소켓을 로컬 포트 12000에 묶는 함수는?",
      [
       "bind",
       "listen",
       "accept"
      ],
      "원문: serverSocket.bind(('', serverPort))."
     ],
     [
      "UDP 서버가 응답을 돌려보낼 주소를 얻는 방법은?",
      [
       "recvfrom이 돌려주는 clientAddress",
       "accept가 돌려주는 새 소켓",
       "DNS 질의"
      ],
      "원문: message, clientAddress = serverSocket.recvfrom(2048)."
     ]
    ],
    "image": "pages/dc12-100.jpg",
    "text": "Example app: UDP server\nPython UDPServer\nfrom socket import *\nserverPort = 12000\ncreate UDP socket\nserverSocket = socket(AF_INET, SOCK_DGRAM)\nbind socket to local port\nnumber 12000\nserverSocket.bind(('', serverPort))\nprint (“The server is ready to receive”)\nloop forever\nRead from UDP socket into\nmessage, getting client’s\naddress (client IP and port)\nsend upper case string\nback to this client\nwhile True:\nmessage, clientAddress = serverSocket.recvfrom(2048)\nmodifiedMessage = message.decode().upper()\nserverSocket.sendto(modifiedMessage.encode(),\nclientAddress)",
    "quiz": [
     "UDP 서버가 소켓을 로컬 포트 12000에 묶는 함수는?",
     [
      "bind",
      "listen",
      "accept"
     ],
     "원문: serverSocket.bind(('', serverPort))."
    ]
   },
   {
    "page": 101,
    "title": "TCP 소켓 프로그래밍",
    "explanation": "TCP에서는 클라이언트가 서버에 먼저 접촉해야 합니다. 서버 프로세스가 먼저 실행 중이어야 하고, 클라이언트의 접촉을 맞이하는 소켓(문)을 만들어 두어야 합니다. 클라이언트는 서버 프로세스의 IP 주소와 포트 번호를 지정해 TCP 소켓을 만들어 접촉하고, 이때 클라이언트 TCP가 연결을 설정합니다. 접촉을 받은 서버 TCP는 그 클라이언트와 통신할 새 소켓을 만듭니다. 그래서 서버는 여러 클라이언트와 대화할 수 있고, 클라이언트는 출발지 포트 번호로 구분됩니다(3장). 응용 관점에서 TCP는 클라이언트와 서버 사이에 신뢰적이고 순서가 보장되는 바이트 스트림(\"pipe\")을 제공합니다.",
    "kind": "lesson",
    "lesson": {
     "core": [
      "서버 프로세스가 먼저 실행 중, 환영(welcoming) 소켓을 만들어 둠.",
      "클라이언트: 서버 IP·포트를 지정해 TCP 소켓 생성 → 클라이언트 TCP가 연결 설정.",
      "서버 TCP: 접촉한 클라이언트와 통신할 새 소켓 생성 → 여러 클라이언트와 동시에 대화 가능.",
      "클라이언트 구분: 출발지 포트 번호(3장).",
      "응용 관점: 신뢰적, 순서 보장 바이트 스트림(\"pipe\")."
     ],
     "analogy": "식당 정문(환영 소켓)에서 손님을 맞으면, 손님마다 전담 테이블(새 소켓)로 안내해 각자 대화합니다. 정문은 계속 열려 다음 손님을 기다립니다.",
     "examples": [
      {
       "title": "소켓 개수",
       "code": "서버: 환영 소켓 1개 + 연결된 클라이언트마다 연결 소켓 1개\n클라이언트 3명 접속 → 서버 소켓 4개(환영 1 + 연결 3)",
       "lang": "",
       "codeLabel": "풀이",
       "out": "4개",
       "note": "개수 계산 예",
       "error": false,
       "outLabel": "답"
      }
     ],
     "steps": [
      "서버가 환영 소켓을 만들고 기다립니다.",
      "클라이언트가 서버 IP·포트로 연결을 요청합니다.",
      "서버가 그 클라이언트 전용 새 소켓을 만듭니다.",
      "양쪽이 그 연결로 바이트 스트림을 주고받습니다."
     ],
     "trap": [
      "TCP 서버는 클라이언트마다 새 소켓을 만듭니다. 환영 소켓으로 데이터를 주고받는 것이 아닙니다."
     ],
     "recap": "TCP 소켓: 서버 환영 소켓 → 클라이언트 연결 요청 → 서버가 클라이언트별 새 소켓 생성. 신뢰적·순서 보장 바이트 스트림(pipe).",
     "source": "PDF 101쪽"
    },
    "quizzes": [
     [
      "TCP 서버가 클라이언트의 접촉을 받으면 하는 일은?",
      [
       "그 클라이언트와 통신할 새 소켓을 만든다",
       "환영 소켓을 닫는다",
       "UDP로 응답한다"
      ],
      "원문: server TCP creates new socket for server process to communicate with that particular client."
     ],
     [
      "원문에서 TCP가 응용에 제공하는 것을 비유한 말은?",
      [
       "pipe",
       "door",
       "cookie"
      ],
      "원문: reliable, in-order byte-stream transfer (\"pipe\")."
     ],
     [
      "TCP 서버가 여러 클라이언트를 구분하는 데 쓰는 것은?",
      [
       "출발지 포트 번호(와 주소)",
       "TTL",
       "DNS 이름"
      ],
      "원문: source port numbers used to distinguish clients."
     ]
    ],
    "image": "pages/dc12-101.jpg",
    "text": "Socket programming with TCP\nclient must contact\nserver\n server process must\nfirst be running\n server must have\ncreated socket (door)\nthat welcomes client’s\ncontact\nclient contacts server\nby:\n Creating TCP socket,\nspecifying IP address,\nport number of server\nprocess\n when client creates\nsocket: client TCP\nestablishes connection\n when contacted by client,\nserver TCP creates new\nsocket for server process\nto communicate with that\nparticular client\n• allows server to talk\nwith multiple clients\n• source port numbers\nused to distinguish\nclients (more in Chap\n3)\napplication viewpoint:\nTCP provides reliable, in-order\nbyte-stream transfer (“pipe”)\nbetween client and server",
    "quiz": [
     "TCP 서버가 클라이언트의 접촉을 받으면 하는 일은?",
     [
      "그 클라이언트와 통신할 새 소켓을 만든다",
      "환영 소켓을 닫는다",
      "UDP로 응답한다"
     ],
     "원문: server TCP creates new socket for server process to communicate with that particular client."
    ]
   },
   {
    "page": 102,
    "title": "TCP 클라이언트/서버 상호작용",
    "explanation": "서버(hostid에서 실행): port = x로 들어오는 요청을 받을 소켓 serverSocket = socket() 생성 → TCP 연결 요청 대기 connectionSocket = serverSocket.accept() → connectionSocket에서 요청 읽기 → connectionSocket에 응답 쓰기 → connectionSocket 닫기. 클라이언트: clientSocket = socket() 생성, hostid의 port x로 connect(연결 설정) → clientSocket으로 요청 보내기 → clientSocket에서 응답 읽기 → clientSocket 닫기.",
    "kind": "lesson",
    "lesson": {
     "core": [
      "서버: serverSocket(port x) → accept()로 대기 → connectionSocket 생성.",
      "connection setup: 클라이언트 connect ↔ 서버 accept.",
      "서버: connectionSocket에서 요청 읽기 → 응답 쓰기 → connectionSocket 닫기.",
      "클라이언트: clientSocket 생성·connect(hostid, x) → 요청 보내기 → 응답 읽기 → 닫기."
     ],
     "analogy": "서버는 정문에서 기다리다(accept) 손님이 오면 전담 테이블(connectionSocket)을 배정하고, 대화가 끝나면 그 테이블만 정리합니다.",
     "examples": [
      {
       "title": "순서",
       "code": "서버: serverSocket 생성(port x) → accept() 대기\n클라이언트: clientSocket 생성 → connect(hostid, x)  ⇄ 연결 설정\n서버: accept() 반환 → connectionSocket\n클라이언트: send(요청) → 서버: recv → send(응답) → 클라이언트: recv\n양쪽 close",
       "lang": "",
       "codeLabel": "풀이",
       "out": "",
       "note": "",
       "error": false
      }
     ],
     "steps": [
      "서버가 환영 소켓으로 accept 대기합니다.",
      "클라이언트가 connect로 연결을 설정합니다.",
      "서버는 accept가 돌려준 connectionSocket으로 주고받습니다.",
      "끝나면 연결 소켓을 닫습니다."
     ],
     "trap": [
      "UDP와 달리 TCP에는 connect–accept 연결 설정 단계가 있습니다."
     ],
     "recap": "TCP 상호작용: 서버 serverSocket·accept() ⇄ 클라이언트 connect → connectionSocket으로 요청·응답 → close.",
     "source": "PDF 102쪽"
    },
    "quizzes": [
     [
      "TCP 서버에서 연결 요청을 기다렸다가 새 연결 소켓을 돌려주는 함수는?",
      [
       "accept",
       "bind",
       "recvfrom"
      ],
      "원문: connectionSocket = serverSocket.accept()."
     ],
     [
      "TCP 서버가 클라이언트와 요청·응답을 주고받는 소켓은?",
      [
       "connectionSocket",
       "serverSocket",
       "clientSocket"
      ],
      "원문: read request from connectionSocket, write reply to connectionSocket."
     ]
    ],
    "image": "pages/dc12-102.jpg",
    "text": "Client/server socket interaction:\nTCP\nserver (running on hostid)\nclient\ncreate socket,\nport=x, for incoming\nrequest:\nserverSocket = socket()\nwait for incoming\nTCP\nconnection request\nconnectionSocket = connection setup\nserverSocket.accept()\nread request from\nconnectionSocket\nwrite reply to\nconnectionSocket\nclose\nconnectionSocket\ncreate socket,\nconnect to hostid, port=x\nclientSocket = socket()\nsend request using\nclientSocket\nread reply from\nclientSocket\nclose\nclientSocket",
    "quiz": [
     "TCP 서버에서 연결 요청을 기다렸다가 새 연결 소켓을 돌려주는 함수는?",
     [
      "accept",
      "bind",
      "recvfrom"
     ],
     "원문: connectionSocket = serverSocket.accept()."
    ]
   },
   {
    "page": 103,
    "title": "예제: TCP 클라이언트 (Python)",
    "explanation": "Python TCPClient: serverName = 'servername', serverPort = 12000, clientSocket = socket(AF_INET, SOCK_STREAM)으로 TCP 소켓을 만들고, clientSocket.connect((serverName, serverPort))로 원격 포트 12000에 연결합니다. 입력 sentence를 clientSocket.send(sentence.encode())로 보내는데, 서버 이름·포트를 붙일 필요가 없습니다. modifiedSentence = clientSocket.recv(1024)로 응답을 받아 출력하고 clientSocket.close()로 닫습니다.",
    "kind": "lesson",
    "lesson": {
     "core": [
      "clientSocket = socket(AF_INET, SOCK_STREAM) — TCP 소켓.",
      "clientSocket.connect((serverName, serverPort)) — 연결 설정.",
      "clientSocket.send(sentence.encode()) — 서버 이름·포트를 붙일 필요 없음.",
      "modifiedSentence = clientSocket.recv(1024).",
      "clientSocket.close()."
     ],
     "analogy": "TCP는 전화 연결과 같아서, 한 번 연결(connect)한 뒤에는 말할 때마다 번호를 다시 누르지 않습니다(send).",
     "examples": [
      {
       "title": "UDP와 비교",
       "code": "UDP: sendto(msg, (serverName, 12000)) — 매번 주소\nTCP: connect((serverName, 12000)) 한 번 → send(msg) — 주소 없음",
       "lang": "",
       "codeLabel": "코드",
       "out": "",
       "note": "",
       "error": false
      }
     ],
     "steps": [
      "SOCK_STREAM 소켓을 만듭니다.",
      "connect로 서버에 연결합니다.",
      "send로 보내고 recv로 받습니다.",
      "close로 닫습니다."
     ],
     "trap": [
      "TCP 클라이언트의 send에는 주소가 없습니다(원문: No need to attach server name, port)."
     ],
     "recap": "TCPClient: socket(SOCK_STREAM) → connect((서버, 12000)) → send(주소 없이) → recv(1024) → close.",
     "source": "PDF 103쪽"
    },
    "quizzes": [
     [
      "TCP 소켓을 만들 때 쓰는 소켓 타입은?",
      [
       "SOCK_STREAM",
       "SOCK_DGRAM",
       "SOCK_SEQ"
      ],
      "원문: clientSocket = socket(AF_INET, SOCK_STREAM)."
     ],
     [
      "TCP 클라이언트의 send에 서버 이름·포트를 붙이지 않아도 되는 이유는?",
      [
       "connect로 이미 연결되어 있어서",
       "UDP를 쓰기 때문에",
       "서버가 DNS로 찾아 주어서"
      ],
      "원문: No need to attach server name, port (연결 후 전송)."
     ]
    ],
    "image": "pages/dc12-103.jpg",
    "text": "Example app: TCP client\nPython TCPClient\nfrom socket import *\nserverName = ’servername’\ncreate TCP socket for\nserver, remote port 12000\nserverPort = 12000\nclientSocket = socket(AF_INET, SOCK_STREAM)\nclientSocket.connect((serverName,serverPort))\nsentence = raw_input(‘Input lowercase sentence:’)\nNo need to attach server\nname, port\nclientSocket.send(sentence.encode())\nmodifiedSentence = clientSocket.recv(1024)\nprint (‘From Server:’, modifiedSentence.decode())\nclientSocket.close()",
    "quiz": [
     "TCP 소켓을 만들 때 쓰는 소켓 타입은?",
     [
      "SOCK_STREAM",
      "SOCK_DGRAM",
      "SOCK_SEQ"
     ],
     "원문: clientSocket = socket(AF_INET, SOCK_STREAM)."
    ]
   },
   {
    "page": 104,
    "title": "예제: TCP 서버 (Python)",
    "explanation": "Python TCPServer: serverSocket = socket(AF_INET, SOCK_STREAM)으로 TCP 환영 소켓을 만들고 bind(('', 12000)), listen(1)로 들어오는 TCP 요청을 듣기 시작합니다. 무한 반복하며 connectionSocket, addr = serverSocket.accept()로 요청을 기다리고(반환 시 새 소켓 생성), sentence = connectionSocket.recv(1024).decode()로 읽고(UDP와 달리 주소는 함께 받지 않음), 대문자로 바꿔 connectionSocket.send(...)로 보낸 뒤, connectionSocket.close()로 이 클라이언트와의 연결만 닫습니다(환영 소켓은 닫지 않음).",
    "kind": "lesson",
    "lesson": {
     "core": [
      "serverSocket = socket(AF_INET, SOCK_STREAM) — 환영 소켓.",
      "bind(('', 12000)), listen(1) — 들어오는 요청 듣기 시작.",
      "while True: connectionSocket, addr = serverSocket.accept() — 요청마다 새 소켓.",
      "sentence = connectionSocket.recv(1024).decode() — 바이트만 읽음(UDP처럼 주소를 받지 않음).",
      "connectionSocket.send(sentence.upper().encode()).",
      "connectionSocket.close() — 이 클라이언트 연결만 닫음, 환영 소켓은 유지."
     ],
     "analogy": "정문(serverSocket)은 계속 열어 두고, 손님마다 전담 테이블(connectionSocket)을 차렸다가 손님이 가면 그 테이블만 치웁니다.",
     "examples": [
      {
       "title": "핵심 줄",
       "code": "serverSocket = socket(AF_INET, SOCK_STREAM)\nserverSocket.bind(('', 12000))\nserverSocket.listen(1)\nwhile True:\n    connectionSocket, addr = serverSocket.accept()\n    sentence = connectionSocket.recv(1024).decode()\n    connectionSocket.send(sentence.upper().encode())\n    connectionSocket.close()",
       "lang": "",
       "codeLabel": "코드",
       "out": "",
       "note": "",
       "error": false
      }
     ],
     "steps": [
      "환영 소켓을 만들고 bind, listen합니다.",
      "accept로 클라이언트마다 연결 소켓을 받습니다.",
      "recv → 대문자 → send.",
      "연결 소켓만 닫고 다시 accept로 돌아갑니다."
     ],
     "trap": [
      "반복 안에서 닫는 것은 connectionSocket입니다. serverSocket을 닫으면 다음 클라이언트를 받을 수 없습니다.",
      "TCP 서버는 recv로 바이트만 받습니다. 클라이언트 주소는 accept가 돌려준 addr에 있습니다."
     ],
     "recap": "TCPServer: socket(SOCK_STREAM) → bind → listen(1) → 반복: accept → recv → upper → send → connectionSocket.close().",
     "source": "PDF 104쪽"
    },
    "quizzes": [
     [
      "TCP 서버가 들어오는 TCP 요청을 듣기 시작하게 하는 함수는?",
      [
       "listen",
       "connect",
       "sendto"
      ],
      "원문: serverSocket.listen(1) — server begins listening for incoming TCP requests."
     ],
     [
      "원문 TCP 서버의 반복 안에서 닫는 소켓은?",
      [
       "connectionSocket",
       "serverSocket",
       "둘 다"
      ],
      "원문: close connection to this client (but not welcoming socket)."
     ],
     [
      "TCP 서버의 recv가 UDP의 recvfrom과 다른 점은?",
      [
       "클라이언트 주소를 함께 돌려주지 않는다",
       "최대 바이트 수를 받지 않는다",
       "항상 대문자로 바꾼다"
      ],
      "원문: read bytes from socket (but not address as in UDP)."
     ]
    ],
    "image": "pages/dc12-104.jpg",
    "text": "Example app: TCP server\nPython TCPServer\ncreate TCP welcoming\nsocket\nserver begins listening for\nincoming TCP requests\nloop forever\nserver waits on accept()\nfor incoming requests, new\nsocket created on return\nread bytes from socket (but\nnot address as in UDP)\nclose connection to this\nclient (but not welcoming\nsocket)\nfrom socket import *\nserverPort = 12000\nserverSocket = socket(AF_INET,SOCK_STREAM)\nserverSocket.bind((‘’,serverPort))\nserverSocket.listen(1)\nprint ‘The server is ready to receive’\nwhile True:\nconnectionSocket, addr = serverSocket.accept()\nsentence = connectionSocket.recv(1024).decode()\ncapitalizedSentence = sentence.upper()\nconnectionSocket.send(capitalizedSentence.\nencode())\nconnectionSocket.close()",
    "quiz": [
     "TCP 서버가 들어오는 TCP 요청을 듣기 시작하게 하는 함수는?",
     [
      "listen",
      "connect",
      "sendto"
     ],
     "원문: serverSocket.listen(1) — server begins listening for incoming TCP requests."
    ]
   },
   {
    "page": 105,
    "title": "2장 정리 (1): 배운 것",
    "explanation": "2장에서 배운 것: 애플리케이션 구조(client-server, P2P), 애플리케이션 서비스 요구사항(신뢰성, 대역폭, 지연), 인터넷 트랜스포트 서비스 모델(연결 지향·신뢰적: TCP / 비신뢰적 datagram: UDP), 특정 프로토콜(HTTP, SMTP·POP·IMAP, DNS, P2P: BitTorrent), 비디오 스트리밍과 CDN, 소켓 프로그래밍(TCP, UDP 소켓).",
    "kind": "lesson",
    "lesson": {
     "core": [
      "application architectures: client-server, P2P.",
      "application service requirements: reliability, bandwidth, delay.",
      "Internet transport service model: connection-oriented, reliable — TCP / unreliable, datagrams — UDP.",
      "specific protocols: HTTP, SMTP·POP·IMAP, DNS, P2P(BitTorrent).",
      "video streaming, CDNs.",
      "socket programming: TCP, UDP sockets."
     ],
     "analogy": "2장 전체 지도를 한 장에 다시 펼친 것입니다.",
     "examples": [
      {
       "title": "주제 → 쪽",
       "code": "구조 6~8쪽 / 요구사항 13~14쪽 / TCP·UDP 15~16쪽 / HTTP 19~43쪽\n메일 45~55쪽 / DNS 57~70쪽 / P2P 72~80쪽 / 스트리밍·CDN 82~93쪽 / 소켓 95~104쪽",
       "lang": "",
       "codeLabel": "풀이",
       "out": "",
       "note": "",
       "error": false
      }
     ],
     "steps": [
      "구조와 요구사항을 먼저 정리합니다.",
      "트랜스포트 서비스(TCP/UDP)를 정리합니다.",
      "프로토콜별 핵심과 소켓 프로그래밍을 정리합니다."
     ],
     "trap": [
      "TCP = 연결 지향·신뢰적, UDP = 비신뢰적 datagram입니다(정리 표현 그대로)."
     ],
     "recap": "2장 정리: 구조(C-S/P2P), 요구사항(신뢰성·대역폭·지연), TCP/UDP, HTTP·메일·DNS·BitTorrent, 스트리밍·CDN, 소켓.",
     "source": "PDF 105쪽"
    },
    "quizzes": [
     [
      "2장 정리에서 \"connection-oriented, reliable\" 트랜스포트는?",
      [
       "TCP",
       "UDP",
       "DNS"
      ],
      "원문: connection-oriented, reliable: TCP."
     ],
     [
      "2장 정리의 애플리케이션 서비스 요구사항에 없는 것은?",
      [
       "IP 주소 형식",
       "reliability",
       "bandwidth",
       "delay"
      ],
      "원문: reliability, bandwidth, delay."
     ]
    ],
    "image": "pages/dc12-105.jpg",
    "text": "Chapter 2: summary\nour study of network apps now complete!\n application architectures\n• client-server\n• P2P\n application service\nrequirements:\n• reliability, bandwidth,\ndelay\n Internet transport service\nmodel\n• connection-oriented,\nreliable: TCP\n• unreliable, datagrams:\nUDP\n specific protocols:\n• HTTP\n• SMTP, POP, IMAP\n• DNS\n• P2P: BitTorrent\n video streaming, CDNs\n socket programming:\nTCP, UDP sockets",
    "quiz": [
     "2장 정리에서 \"connection-oriented, reliable\" 트랜스포트는?",
     [
      "TCP",
      "UDP",
      "DNS"
     ],
     "원문: connection-oriented, reliable: TCP."
    ]
   },
   {
    "page": 106,
    "title": "2장 정리 (2): 프로토콜에 대해 배운 것",
    "explanation": "가장 중요한 것은 프로토콜을 배웠다는 점입니다. 전형적인 요청/응답 메시지 교환(클라이언트가 정보나 서비스를 요청하고, 서버가 데이터와 상태 코드로 응답), 메시지 형식(헤더: 데이터에 대한 정보를 주는 필드, 데이터: 전달되는 정보 payload). 중요한 주제: 제어 vs 메시지(in-band, out-of-band), 중앙집중 vs 분산, 비상태 vs 상태 유지, 신뢰적 vs 비신뢰적 메시지 전달, \"복잡성은 네트워크 가장자리에\".",
    "kind": "lesson",
    "lesson": {
     "core": [
      "요청/응답: client가 정보·서비스 요청 → server가 데이터·상태 코드로 응답.",
      "메시지 형식: headers(데이터에 대한 정보 필드) + data(payload).",
      "주제: control vs. messages(in-band, out-of-band).",
      "주제: centralized vs. decentralized / stateless vs. stateful / reliable vs. unreliable.",
      "주제: \"complexity at network edge\"."
     ],
     "analogy": "웹, 메일, DNS가 모두 \"요청–응답, 헤더–데이터\"라는 같은 뼈대 위에 서로 다른 선택(상태 유지 여부, 중앙/분산 등)을 한 것입니다.",
     "examples": [
      {
       "title": "주제별 예",
       "code": "stateless vs stateful: HTTP(비상태) vs IMAP(상태 유지)\ncentralized vs decentralized: 단일 거대 서버 vs DNS 계층·CDN\nreliable vs unreliable: TCP vs UDP\ncomplexity at network edge: DNS가 응용 계층에 구현(57쪽)",
       "lang": "",
       "codeLabel": "풀이",
       "out": "",
       "note": "각 예는 2장 내용에서 고른 것",
       "error": false
      }
     ],
     "steps": [
      "요청/응답 패턴을 확인합니다.",
      "헤더와 데이터(payload) 구분을 확인합니다.",
      "각 프로토콜이 주제별로 어떤 선택을 했는지 비교합니다."
     ],
     "trap": [
      "\"complexity at network edge\"는 복잡한 기능을 네트워크 코어가 아니라 가장자리(종단 시스템, 응용 계층)에 둔다는 뜻입니다."
     ],
     "recap": "프로토콜 핵심: 요청/응답, 헤더+데이터. 주제: in/out-of-band, 중앙/분산, 비상태/상태, 신뢰/비신뢰, 가장자리의 복잡성.",
     "source": "PDF 106쪽"
    },
    "quizzes": [
     [
      "2장 정리의 \"중요한 주제\"가 아닌 것은?",
      [
       "IPv4 vs IPv6 헤더 길이",
       "centralized vs. decentralized",
       "stateless vs. stateful",
       "reliable vs. unreliable message transfer"
      ],
      "원문 important themes 목록에 IPv4/IPv6는 없습니다."
     ],
     [
      "원문에서 메시지 형식의 헤더(headers)의 역할은?",
      [
       "데이터에 대한 정보를 주는 필드",
       "전달되는 실제 정보(payload)",
       "오류를 무시하는 필드"
      ],
      "원문: headers — fields giving info about data."
     ]
    ],
    "image": "pages/dc12-106.jpg",
    "text": "Chapter 2: summary\nmost importantly: learned about protocols!\n typical request/reply\nmessage exchange:\n• client requests info\nor service\n• server responds\nwith data, status\ncode\n message formats:\n• headers: fields\ngiving info about\ndata\n• data: info(payload)\nbeing\ncommunicated\nimportant themes:\n control vs. messages\n• in-band, out-of-band\n centralized vs.\ndecentralized\n stateless vs. stateful\n reliable vs. unreliable\nmessage transfer\n “complexity at network\nedge”",
    "quiz": [
     "2장 정리의 \"중요한 주제\"가 아닌 것은?",
     [
      "IPv4 vs IPv6 헤더 길이",
      "centralized vs. decentralized",
      "stateless vs. stateful",
      "reliable vs. unreliable message transfer"
     ],
     "원문 important themes 목록에 IPv4/IPv6는 없습니다."
    ]
   }
  ]
 }
]);
