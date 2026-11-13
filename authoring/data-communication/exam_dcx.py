"""데이터통신 기말 추가 장의 단답·참거짓·계산 문항 → dist/exam-bank-dc2.js. 실행: python3 exam_dcx.py
모든 문항은 src 쪽 내용에 근거하고 계산은 직접 확인했다."""
import json, os
ITEMS = []
def S(cid, page, q, answer, why): ITEMS.append(dict(type='short', src=[cid, page], q=q, answer=answer, why=why))
def T(cid, page, q, answer, why): ITEMS.append(dict(type='tf', src=[cid, page], q=q, answer=answer, why=why))
def K(cid, page, q, code, answer, why): ITEMS.append(dict(type='code', src=[cid, page], q=q, code=code, answer=answer, why=why))

# ---- dc10b: 4장 네트워크 계층(데이터 평면)
S('dc10b', 5, '라우터 입력으로 들어온 패킷을 적절한 출력으로 보내는 네트워크 계층 기능은?', ['포워딩', 'forwarding'], '4장 5쪽: 포워딩 = 입력 → 적절한 출력, 라우팅 = 출발지→목적지 경로 결정.')
S('dc10b', 6, '제어 평면을 (원격) 서버에 구현하는 접근법의 약어는?', ['SDN', 'software-defined networking'], '4장 6쪽: 소프트웨어 정의 네트워크(SDN).')
S('dc10b', 10, '인터넷 네트워크 계층의 서비스 모델 이름은?', ['best effort', '베스트 에포트', '최선형'], '4장 10쪽: 인터넷 — best effort(대역폭·손실·순서·시간 보장 없음).')
S('dc10b', 17, '최장 프리픽스 검색을 테이블 크기와 무관하게 한 클럭 사이클에 하는 메모리의 약어는?', ['TCAM', 'TCAMs'], '4장 17쪽: ternary content addressable memories.')
S('dc10b', 22, '큐 앞쪽 datagram 때문에 같은 큐의 다른 datagram이 전달되지 못하는 현상의 약어는?', ['HOL', 'HOL 차단', 'Head-of-the-Line', 'HOL blocking'], '4장 22쪽: Head-of-the-Line(HOL) 차단.')
S('dc10b', 26, '큐가 꽉 찼을 때 새로 도착하는 패킷을 버리는 폐기 정책은?', ['tail drop', '테일 드롭'], '4장 26쪽.')
S('dc10b', 33, '링크가 운반할 수 있는 frame의 최대 크기를 나타내는 약어는?', ['MTU'], '4장 33쪽: MTU(max transfer size).')
S('dc10b', 46, 'CIDR 약어의 풀이에서 C가 뜻하는 단어는?', ['Classless', 'classless'], '4장 46쪽: Classless InterDomain Routing.')
S('dc10b', 48, '새로 접속한 호스트가 처음 브로드캐스트하는 DHCP 메시지는? (DHCP ___)', ['discover', 'DHCP discover'], '4장 48쪽: discover → offer → request → ack.')
S('dc10b', 58, 'ISP에 주소 블록을 할당하고 DNS를 관리하는 기관의 약어는?', ['ICANN'], '4장 58쪽.')
S('dc10b', 63, '외부 client가 NAT 내부 server에 접속하는 문제를 해결하는 도구를 부르는 이름은? (NAT ___)', ['traversal', 'NAT traversal'], '4장 63쪽.')
S('dc10b', 68, 'IPv6 datagram을 IPv4 datagram의 페이로드로 실어 IPv4 구간을 지나게 하는 방법은?', ['터널링', 'tunneling', '터널'], '4장 68쪽.')
T('dc10b', 5, '라우팅은 라우터 한 대 안에서 입력 포트의 패킷을 출력 포트로 옮기는 지역적 동작이다.', False, '그것은 포워딩입니다. 라우팅은 출발지→목적지 경로 결정입니다(4장 5쪽).')
T('dc10b', 10, '인터넷 best effort 서비스는 datagram의 순서를 보장한다.', False, '4장 10쪽 표: 인터넷 — 순서 no.')
T('dc10b', 19, '메모리를 통한 스위칭에서는 datagram 하나가 시스템 버스를 두 번 지난다.', True, '4장 19쪽: datagram당 버스 두 번 통과.')
T('dc10b', 33, 'IP 단편화된 조각은 경로상의 다음 라우터에서 재결합된다.', False, '최종 목적지에서 재결합됩니다(4장 33쪽).')
T('dc10b', 40, '라우터 세 대가 서로 연결된 원문 그림에서 라우터–라우터 링크는 서브넷으로 세지 않는다.', False, '라우터 간 링크도 서브넷입니다. 그림은 6개(4장 40쪽).')
T('dc10b', 51, 'DHCP는 IP 주소 외에 디폴트 게이트웨이와 DNS 서버 주소, network mask도 제공한다.', True, '4장 51쪽.')
T('dc10b', 65, 'IPv6 헤더는 옵션에 따라 길이가 달라지는 가변 길이 헤더이다.', False, '고정된 40 byte 헤더입니다(4장 65쪽).')
T('dc10b', 67, 'IPv6는 각 hop의 처리 시간을 줄이기 위해 header checksum을 없앴다.', True, '4장 67쪽.')
K('dc10b', 16, '다음 forwarding table에서 목적지 주소 DA가 나가는 링크 인터페이스 번호는?',
  '앞 16비트는 모두 11001000 00010111\n세 번째 바이트 패턴 → 인터페이스\n  00010***  → 0\n  00011000  → 1\n  00011***  → 2\n  그 외      → 3\nDA = 11001000 00010111 00011000 10101010\n(최장 프리픽스 대응)',
  ['1'], '00011000(24비트)과 00011***(21비트)가 모두 맞지만 더 긴 쪽 → 1.')
K('dc10b', 34, '다음 datagram을 단편화할 때 세 번째(마지막) 조각의 (length, fragflag, offset)은?',
  'datagram length = 4000 bytes (IP 헤더 20 bytes 포함), ID = x\nMTU = 1500 bytes\noffset은 8바이트 단위',
  ['1040, 0, 370', '1040,0,370', '(1040, 0, 370)', '(1040,0,370)'], '데이터 3980 = 1480 + 1480 + 1020 → 마지막 조각 length 1020+20 = 1040, flag 0, offset 2960/8 = 370.')
K('dc10b', 46, '다음 CIDR 블록에 들어 있는 IP 주소의 개수는?', '200.23.16.0/23', ['512', '512개'], 'host 비트 32 − 23 = 9 → 2^9 = 512.')
K('dc10b', 55, 'ISP 블록을 같은 크기의 조직 블록으로 나눌 때 조직 5의 블록은? (a.b.c.d/x 형식)',
  'ISP 블록: 200.23.16.0/20\n조직 블록: /23, 조직 0부터 차례로\n조직 0 = 200.23.16.0/23, 조직 1 = 200.23.18.0/23, …',
  ['200.23.26.0/23'], '조직 k = 200.23.(16 + 2k).0/23 → k = 5면 26.')
K('dc10b', 62, 'NAT 변환 테이블이 다음과 같을 때, 외부 서버의 응답을 NAT 라우터가 내부로 보낼 때의 목적지 (IP, 포트)는?',
  'NAT 변환 테이블\n  WAN 측            LAN 측\n  138.76.29.7, 5001 ↔ 10.0.0.1, 3345\n도착한 응답: S = 128.119.40.186, 80 / D = 138.76.29.7, 5001',
  ['10.0.0.1, 3345', '10.0.0.1,3345', '10.0.0.1:3345'], '목적지 (138.76.29.7, 5001)을 테이블의 LAN 측 (10.0.0.1, 3345)로 바꿉니다.')
K('dc10b', 25, '다음 조건에서 RTT·C/√N 규칙으로 필요한 버퍼 크기는? (Mbit 단위 숫자만)',
  'RTT = 250 msec, 링크 용량 C = 10 Gbps, flow 수 N = 10,000', ['25', '25 Mbit', '25Mbit'], 'RTT·C = 0.25 × 10 Gbit = 2.5 Gbit, √N = 100 → 2.5 Gbit / 100 = 25 Mbit.')

# ---- dc11: WLAN/WPAN/MANET
S('dc11', 3, '고정 인프라나 중앙 관리 없이 이동 노드들이 스스로 조직하는 네트워크의 약어는?', ['MANET', 'Mobile Ad-Hoc Network'], '11주차 3쪽.')
S('dc11', 9, '면허 없이 쓸 수 있지만 출력이 제한되는 Industrial, Science, and Medical 대역의 약어는?', ['ISM', 'ISM band'], '11주차 9쪽.')
S('dc11', 11, 'ZigBee의 IEEE 표준 번호는? (802.15.x 형식)', ['802.15.4', 'IEEE 802.15.4'], '11주차 11쪽: 802.15.1 Bluetooth, 802.15.4 ZigBee.')
S('dc11', 17, 'Bluetooth에서 기기 최대 8대로 이루어진 작은 네트워크의 이름은?', ['piconet', '피코넷'], '11주차 17쪽: Piconet: 8 devices.')
S('dc11', 24, 'IEEE 802.11 WLAN의 MAC 방식은?', ['CSMA/CA'], '11주차 24쪽(802.3은 CSMA/CD).')
S('dc11', 28, '숨은 노드 문제를 해결하는 RTS-CTS 방식의 이름(약어)은?', ['MACA', 'Medium Access Collision Avoidance'], '11주차 28쪽.')
S('dc11', 30, '노출 노드 문제를 위해 두 쌍의 DATA·ACK 시점을 맞추는 MACA 변형은?', ['MACA-P', 'MACAP'], '11주차 30쪽.')
S('dc11', 33, 'Intra Zone은 Proactive, Inter Zone은 Reactive로 동작하는 하이브리드 라우팅 프로토콜의 약어는?', ['ZRP', 'Zone Routing Protocol'], '11주차 33쪽.')
T('dc11', 3, 'MANET은 기지국이나 AP 같은 고정 인프라를 이용해 모든 패킷을 중계한다.', False, 'MANET은 고정 인프라·중앙 관리를 쓰지 않습니다(11주차 3쪽).')
T('dc11', 7, '원문에 따르면 MANET에서 에너지 소비는 거리의 n제곱에 비례한다.', True, '11주차 7쪽: Energy consumption ∝ distance^n.')
T('dc11', 12, '원문 표에서 802.11a는 2.4 GHz 대역을 사용한다.', False, '802.11a는 5.15~5.35·5.72~5.8 GHz입니다(11주차 12쪽).')
T('dc11', 20, '원문 표에서 ZigBee는 Bluetooth보다 링크 속도는 느리지만 범위는 더 넓다.', True, 'ZigBee 20~250 kbps·30→70 m, Bluetooth 1→3 Mbps·10 m(11주차 20쪽).')
T('dc11', 27, '숨은 노드 문제에서 충돌은 두 송신자 쪽에서 일어난다.', False, '수신자 B에서 일어납니다(11주차 27쪽).')
T('dc11', 32, 'Reactive(on-demand) 라우팅은 Proactive보다 지연이 낮고 오버헤드가 크다.', False, '반대입니다. Reactive는 지연↑ 오버헤드↓(11주차 32쪽).')
K('dc11', 28, '다음 MACA 교환에서 숨은 노드 C가 전송을 멈추는 계기가 되는 메시지의 이름은?',
  '배치: A ― B ― C (A와 C는 서로 못 들음, 둘 다 B와는 통신 가능)\n(1) A → B : RTS\n(2) B → ? : CTS\n(3) A → B : DATA\n(4) B → A : ACK',
  ['CTS', 'B의 CTS', 'Clear To Send'], 'C는 A의 RTS를 못 듣지만 B의 CTS는 엿들어 전송을 보류합니다.')
K('dc11', 7, '에너지 소비가 거리^n에 비례하고 n = 2일 때, 거리 d를 한 번에 보내는 경우 대비 d/4씩 네 번 보내는 경우의 에너지 비율은? (분수)',
  'E(d) ∝ d^n, n = 2\n방법 1: 거리 d 한 번\n방법 2: 거리 d/4 네 번', ['1/4', '0.25'], '4 × (d/4)^2 = d^2/4 → 1/4.')

# ---- dc12: 2장 애플리케이션 계층
S('dc12', 11, '호스트 안의 프로세스를 식별하려면 IP 주소와 함께 필요한 것은?', ['포트 번호', 'port number', '포트', 'port'], '12주차 11쪽.')
S('dc12', 21, '서버가 클라이언트의 과거 요청 정보를 유지하지 않는 HTTP의 성질은?', ['비상태', 'stateless', '무상태'], '12주차 21쪽.')
S('dc12', 32, '요청한 문서가 서버에 없을 때의 HTTP 상태 코드는?', ['404', '404 Not Found'], '12주차 32쪽.')
S('dc12', 43, '캐시의 객체가 최신일 때 조건부 GET에 대한 서버 응답의 상태 코드는?', ['304', '304 Not Modified'], '12주차 43쪽.')
S('dc12', 49, 'SMTP에서 받는 사람을 지정하는 명령은?', ['RCPT TO', 'RCPT TO:', 'RCPT'], '12주차 49쪽.')
S('dc12', 53, '서버의 메시지를 폴더로 정리하고 세션 간 상태를 유지하는 메일 접속 프로토콜은?', ['IMAP', 'Internet Mail Access Protocol'], '12주차 53·55쪽.')
S('dc12', 66, '별칭을 정식 이름에 연결하는 DNS 자원 레코드 type은?', ['CNAME'], '12주차 66쪽.')
S('dc12', 66, '도메인과 연관된 메일 서버 이름을 담는 DNS 레코드 type은?', ['MX'], '12주차 66쪽.')
S('dc12', 79, 'BitTorrent에서 없는 chunk 중 가장 드문 것부터 요청하는 정책은?', ['rarest first', '레어리스트 퍼스트', '가장 드문 것부터'], '12주차 79쪽.')
S('dc12', 86, '비디오를 chunk로 나누고 클라이언트가 대역폭에 맞는 rate를 고르는 HTTP 기반 스트리밍의 약어는?', ['DASH'], '12주차 86쪽: Dynamic, Adaptive Streaming over HTTP.')
S('dc12', 89, '접속 네트워크 깊숙이 CDN 서버를 두는 Akamai 방식의 이름은?', ['enter deep'], '12주차 89쪽(Limelight는 bring home).')
S('dc12', 104, 'TCP 서버에서 연결 요청을 기다렸다가 새 연결 소켓을 돌려주는 함수 이름은?', ['accept', 'accept()'], '12주차 102·104쪽.')
T('dc12', 7, 'client-server 구조에서 클라이언트끼리는 서버 없이 직접 통신한다.', False, '12주차 7쪽: 클라이언트끼리 직접 통신하지는 않는다.')
T('dc12', 15, 'TCP는 처리율 보장과 보안을 제공한다.', False, '12주차 15쪽: TCP가 제공하지 않는 것 — 시간 보장, 처리율 보장, 보안.')
T('dc12', 17, '원문에 따르면 SSL은 애플리케이션 계층에 위치한다.', True, '12주차 17쪽.')
T('dc12', 26, '지속(persistent) HTTP에서 서버는 응답을 보낸 뒤에도 TCP 연결을 닫지 않는다.', True, '12주차 26쪽.')
T('dc12', 51, 'HTTP는 push 프로토콜이고 SMTP는 pull 프로토콜이다.', False, '반대입니다. HTTP pull, SMTP push(12주차 51쪽).')
T('dc12', 57, 'DNS는 인터넷의 핵심 기능이라 네트워크 계층에 구현되어 있다.', False, '애플리케이션 계층 프로토콜로 구현됩니다(12주차 57쪽).')
T('dc12', 63, '반복적 질의에서 root 서버는 요청한 이름의 최종 IP 주소를 직접 알아내 돌려준다.', False, '다음에 접속할 서버의 이름을 돌려줍니다(12주차 63쪽).')
T('dc12', 97, 'UDP 송신자는 각 패킷에 목적지 IP 주소와 포트 번호를 명시적으로 붙인다.', True, '12주차 97쪽.')
K('dc12', 25, '다음 조건에서 비지속 HTTP로 객체 하나를 받는 응답시간은? (ms)',
  'RTT = 80 ms\n파일 전송 시간 = 15 ms\n비지속 연결 HTTP', ['175', '175 ms', '175ms'], '2RTT + 전송 = 160 + 15 = 175 ms.')
K('dc12', 42, '다음 기관 네트워크에서 지역 캐시를 설치했을 때 접속 링크 사용률은? (소수)',
  '요청 데이터율 15 Mbps, 접속 링크 15 Mbps\n캐시 적중률 0.6', ['0.4', '40%'], '실패 0.4 × 15 = 6 Mbps → 6/15 = 0.4.')
K('dc12', 74, 'client-server 방식으로 다음 파일을 배포할 때 최소 배포 시간의 하한은? (초)',
  'F = 2 Gbit, 서버 upload u_s = 100 Mbps\nN = 25명, 가장 느린 다운로드 d_min = 20 Mbps\nD_c-s ≥ max{NF/u_s, F/d_min}', ['500', '500 s', '500초'], 'NF/u_s = 25 × 2000 / 100 = 500 s, F/d_min = 100 s → 500 s.')
K('dc12', 75, 'P2P 방식으로 다음 파일을 배포할 때 최소 배포 시간의 하한은? (초)',
  'F = 2 Gbit, u_s = 100 Mbps, 모든 peer upload u_i = 20 Mbps\nN = 25명, d_min = 20 Mbps\nD_P2P ≥ max{F/u_s, F/d_min, NF/(u_s + Σu_i)}', ['100', '100 s', '100초'], 'F/u_s = 20, F/d_min = 100, NF/(u_s + Σu_i) = 50000/(100 + 500) ≈ 83.3 → 최댓값 100 s.')
K('dc12', 69, 'registrar가 .com TLD 서버에 넣는 두 레코드 중 NS 레코드의 value는?',
  '(networkutopia.com, ?, NS)\n(dns1.networkutopia.com, 212.212.212.1, A)', ['dns1.networkutopia.com'], 'NS 레코드의 value는 그 도메인의 책임 네임 서버 이름입니다(12주차 66·69쪽).')

counters = {}
out = []
for it in ITEMS:
    cid = it['src'][0]
    key = (cid, it['type'])
    counters[key] = counters.get(key, 0) + 1
    tag = {'short': 's', 'tf': 't', 'code': 'c'}[it['type']]
    d = dict(id=f"dcx-{cid}-{tag}{counters[key]:02d}", course='data-communication', **it)
    out.append(d)
ids = [d['id'] for d in out]
assert len(ids) == len(set(ids))
path = os.path.normpath(os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', '..', 'dist', 'exam-bank-dc2.js'))
with open(path, 'w', encoding='utf-8') as f:
    f.write('/* 데이터통신 기말 추가 장(10주차-2·11주차·12주차) 문항: 단답·참거짓·계산 결과. 생성 파일: authoring/data-communication/exam_dcx.py\n'
            ' * 모든 문항은 src 쪽 내용에 근거하며 계산 문항은 직접 계산으로 확인했다. */\n')
    f.write('(window.EXAM_BANK=window.EXAM_BANK||[]).push(\n' + ',\n'.join(json.dumps(d, ensure_ascii=False, separators=(',', ':')) for d in out) + '\n);\n')
print(len(out), {k: v for k, v in counters.items()})
