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
