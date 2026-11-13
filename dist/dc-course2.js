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
 }
]);
