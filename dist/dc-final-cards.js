/* Exam selection over the existing source-linked recall bank. IDs remain stable. */
(() => {
  'use strict';
  const chapters = {
    dc12: {label:'Chapter 2', topics:[[17,'애플리케이션 구조'],[36,'HTTP'],[43,'웹 캐시'],[56,'전자메일'],[71,'DNS'],[80,'P2P 파일 분배'],[94,'비디오 스트리밍과 CDN'],[106,'소켓 프로그래밍']]},
    dc09: {label:'Chapter 6', topics:[[10,'링크 계층'],[16,'오류 검출과 정정'],[41,'다중 접속'],[52,'MAC 주소와 ARP'],[59,'Ethernet'],[69,'스위치'],[74,'VLAN'],[94,'웹 요청의 흐름']]},
    dc11: {label:'Mobile Network', topics:[[8,'MANET 기초'],[13,'무선 네트워크와 표준'],[20,'Bluetooth와 ZigBee'],[24,'UWB와 IEEE 802'],[31,'무선 MAC과 노드 문제'],[37,'MANET 라우팅과 과제']]}
  };
  const skip = {
    dc12: new Set([5,9,10,13,14,15,19,20,24,28,30,34,38,40,42,43,47,49,53,55,59,61,62,64,65,68,69,70,78]),
    dc09: new Set([1,3,5,6,7,8,12,17,18,22,23,24,26,29,34,38,43,44,45,46,48,49,50,53,54,57,62,63,69,70,71,90]),
    dc11: new Set([6,7,9,12,15,16,17,20,21,24,28,42,43])
  };
  const focusPages = {
    dc12: new Set([22,25,26,39,42,43,51,61,62,63,64,70,74,75,76,89,96,98,100,101,103,104]),
    dc09: new Set([13,14,15,45,46,48,50,51,55,72,74,91,92]),
    dc11: new Set([20,27,28,29,30])
  };
  const additions = [
    ['dc-final-extra-1','dc09',9,'송신·수신 NIC에서 프레임을 어떻게 처리하는가?','송신 NIC는 데이터그램을 프레임에 넣고 오류 검출 정보를 추가한다. 수신 NIC는 오류를 검사하고 데이터그램을 상위 계층으로 전달한다.'],
    ['dc-final-extra-2','dc09',92,'새 네트워크에 접속한 노트북이 HTTP/1.x 웹 페이지를 처음 여는 흐름은?','DHCP로 IP·게이트웨이·DNS 설정을 얻고, ARP로 다음 홉 MAC을 알아낸다. DNS로 웹 서버 IP를 조회한 다음 TCP 연결을 열고 HTTP 요청·응답을 교환한다.'],
    ['dc-final-extra-3','dc09',92,'웹 서버가 다른 LAN에 있을 때 IP 목적지와 첫 프레임의 MAC 목적지는?','IP 목적지는 웹 서버, 첫 프레임의 MAC 목적지는 기본 게이트웨이의 인터페이스다.'],
    ['dc-final-extra-4','dc11',4,'기존 통신 인프라가 없는 현장에서 MANET이 유용한 이유는?','노드들이 직접 연결하거나 중계해 임시 통신망을 구성할 수 있다.'],
    ['dc-final-extra-5','dc11',5,'민간 환경에서 MANET을 어떤 연결에 활용할 수 있는가?','인프라가 부족한 지역에서 이동 노드 간 연결을 만들고, 게이트웨이가 있다면 외부망에 연결할 수 있다.'],
    ['dc-final-extra-6','dc11',19,'ZigBee의 대표 응용 세 가지는?','빌딩 자동화, 조명·보안 제어, 원격 검침 등 저전력 감시·제어.'],
    ['dc-final-extra-7','dc11',30,'강의에서 노출 노드 문제를 줄이는 MACA-P의 아이디어는?','제어 정보를 주고받아 DATA와 ACK의 시점을 조정하고, 간섭하지 않는 링크가 병렬로 전송할 수 있게 한다.'],
    ['dc-final-extra-8','dc11',33,'ZRP는 구역 내부·외부에 어떤 라우팅을 쓰는가?','내부는 proactive, 외부는 reactive. 가까운 경로는 미리 유지하고 먼 경로는 필요할 때 찾는다.'],
    ['dc-final-extra-9','dc11',35,'MANET에서 단절된 경로를 우회하기 어려운 이유는?','고정 인프라와 여유 대역폭이 부족하며, 환경이 이질적이고 토폴로지가 자주 바뀐다.'],
    ['dc-final-extra-10','dc12',43,'Conditional GET에서 If-Modified-Since 이후 객체가 바뀌지 않았다면?','304 Not Modified. 캐시는 본문을 다시 받지 않고 저장본을 재사용한다.'],
    ['dc-final-extra-11','dc12',51,'HTTP와 SMTP는 전송 방향과 TCP 연결 사용이 어떻게 다른가?','HTTP는 요청해서 받는 pull 방식이다. HTTP/1.x는 지속·비지속 모두 가능하다. SMTP는 메일을 보내는 push 방식이고 한 TCP 연결에서 여러 메시지를 전송할 수 있다.'],
    ['dc-final-http-connections','dc12',22,'HTTP/1.x의 지속 연결과 비지속 연결은 객체를 받을 때 어떻게 다른가?','비지속은 객체마다 새 TCP 연결을 사용한다. 지속 연결은 여러 요청과 응답에 같은 TCP 연결을 재사용해 연결 설정 비용을 줄인다.'],
    ['dc-final-cache-delay','dc12',42,'캐시 적중률 40%, 미스 지연 2.01초, 적중 지연이 수 ms일 때 평균 지연은?','약 1.2초. 0.6 × 2.01초 = 1.206초이고, 여기에 0.4 × 적중 지연을 더한다.'],
    ['dc-final-dns-roles','dc12',61,'TLD DNS 서버와 책임(Authoritative) DNS 서버의 역할은?','TLD 서버는 해당 도메인의 책임 서버로 가는 정보를 안내한다. 책임 서버는 자신이 관리하는 영역의 공식 DNS 레코드를 제공한다.'],
    ['dc-final-dns-threats','dc12',70,'DNS Poisoning과 DDoS는 피해 결과가 어떻게 다른가?','DNS Poisoning은 잘못된 주소 정보가 캐시되어 사용자가 다른 곳으로 연결될 수 있다. DDoS는 서비스의 처리 능력을 소진시켜 정상 질의의 가용성을 떨어뜨린다.'],
    ['dc-final-distribution','dc12',75,'P2P 파일 분배 시간의 하한을 정하는 세 조건은?','max{F/uₛ, F/dₘᵢₙ, NF/(uₛ + Σuᵢ)}. 서버가 한 복사본 이상을 올리는 시간, 가장 느린 피어의 다운로드 시간, 전체 업로드 용량으로 NF를 보내는 시간이다.'],
    ['dc-final-cdn','dc12',89,'CDN에서 Enter Deep과 Bring Home은 배치가 어떻게 다른가?','Enter Deep은 여러 접속망 깊숙이 서버를 두어 사용자와 가깝게 한다. Bring Home은 상대적으로 적은 수의 대형 클러스터를 IXP 등에 둔다.'],
    ['dc-final-sendto','dc12',100,'UDP sendto()와 연결된 TCP 소켓의 send()는 목적지 지정이 어떻게 다른가?','UDP sendto()는 보낼 때마다 목적지 주소와 포트를 넘긴다. TCP send()는 이미 연결된 상대에게 데이터를 보내므로 호출할 때 목적지 주소를 넘기지 않는다.'],
    ['dc-final-accept','dc12',104,'TCP 서버에서 새 클라이언트 전용 소켓을 반환하는 함수는?', 'accept(). listen()은 연결을 기다릴 준비를 하고, accept()가 연결 전용 소켓과 상대 주소를 반환한다.'],
    ['dc-final-crc','dc09',15,'D=101110, G=1001이면 CRC 나머지 R은?', '011. D 뒤에 0을 3개 붙인 101110000을 1001로 모듈로 2 나눗셈한다.'],
    ['dc-final-vlan-member','dc09',72,'포트 기반 VLAN에서 Dynamic Membership은 무엇인가?', '스위치 포트의 VLAN 소속을 동적으로 할당하거나 변경할 수 있다는 뜻이다.'],
    ['dc-final-vlan-id','dc09',74,'802.1Q 태그의 VLAN ID는 몇 비트이며 어디에 들어가는가?', '12비트. 4바이트 태그 중 2바이트 TCI(Tag Control Information) 필드에 들어간다.'],
    ['dc-final-wireless-compare','dc11',20,'강의 표에서 Bluetooth와 ZigBee의 링크 속도와 대표 용도는?', 'Bluetooth는 1~3 Mbps로 주변기기 연결 등에, ZigBee는 20~250 kbps로 저전력 센서·제어 등에 적합하다.'],
    ['dc-final-rts-cts','dc11',28,'숨은 노드 문제에서 RTS/CTS가 충돌을 줄이는 원리는?', '송신자가 RTS로 전송을 요청하고 수신자가 CTS를 보낸다. 송신자의 RTS를 못 들은 이웃도 수신자의 CTS를 들으면 해당 구간 동안 전송을 미룬다.'],
    ['dc-final-dns-local','dc12',62,'호스트가 로컬 DNS에 질의한 뒤 캐시가 비어 있으면 어떻게 되는가?', '보통 호스트는 로컬 리졸버에 재귀 질의하고, 리졸버가 루트·TLD·책임 서버에 반복 질의한 뒤 결과를 캐시해 돌려준다.']
  ].map(([id, chapter, page, q, answer]) => ({id, src:[chapter,page], q, answers:[answer], supplement:true}));
  const corrections = {
    'recall-dc12-x058':{q:'원문 예(uₛ = 10u, F/u = 1시간, dₘᵢₙ ≥ uₛ)에서 N = 30일 때 P2P 최소 분배 시간은?', answers:['0.75시간 (45분)'], why:'max(0.1, ≤0.1, 30/(10+30)) = 0.75시간.'},
    'recall-dc09-x089':{q:'강의의 HTTP/1.x 웹 요청 예에서 HTTP 요청 전에 열어야 하는 연결은?', why:'TCP 연결은 SYN → SYN-ACK → ACK의 3단계로 설정한다.'},
    'recall-dc09-x047':{q:'IPv4 주소의 길이는?', why:'IPv4는 32비트, 일반 Ethernet MAC 주소는 48비트다.'},
    'recall-dc11-x031':{why:'RTS/CTS는 숨은 노드 충돌을 줄이는 방법이다.'},
    'recall-dc11-x033':{q:'강의의 RTS → CTS → DATA 교환 다음에 수신자가 데이터 수신을 확인하는 메시지는?', why:'강의 그림의 네 번째 메시지다.'}
  };
  const selected = (window.RECALL_CARDS || []).filter(card => {
    const [chapter,page] = card.src;
    return Object.hasOwn(chapters,chapter) &&
      (chapter !== 'dc09' || page <= 74 || (page >= 89 && page <= 94)) &&
      !skip[chapter].has(Number(card.id.split('-x')[1]));
  });
  const chapterOrder = Object.keys(chapters);
  window.DCFinalCards = [...selected, ...additions].map(original => {
    const card = {...original, ...corrections[original.id]};
    const [chapter,page] = card.src;
    const {label,topics} = chapters[chapter];
    return {...card, label, topic:topics.find(([last]) => page <= last)?.[1], focus:focusPages[chapter].has(page)};
  }).sort((a,b) => chapterOrder.indexOf(a.src[0]) - chapterOrder.indexOf(b.src[0]) || a.src[1] - b.src[1]);
})();
