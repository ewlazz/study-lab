"""데이터통신 기말 추가 장 원고(dc10b_*, dc11_*, dc12_*)를 dist/dc-course2.js로 만든다.
실행: python3 build_dcx.py [장id=원문PDF ...]
장id=원문PDF를 주면 그 장의 dist/original PDF와 쪽 이미지(pages/<장id>-NN.jpg)를 새로 만든다. 생략하면 dist에 있는 것을 쓴다.
원고 파일이 있는 장만 묶는다(장마다 모든 쪽이 있어야 한다)."""
import glob, json, os, re, shutil, subprocess, sys, tempfile
here = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, here)
import dcx_common as C
DIST = os.path.normpath(os.path.join(here, '..', '..', 'dist'))
META = [
    dict(id='dc10b', parts='dc10b_', pdf='DC-10b-network-layer.pdf', total=81, startPage=4, imageRatio='4/3',
         title='10주차(2) · 4장 네트워크 계층: 데이터 평면'),
    dict(id='dc11', parts='dc11_', pdf='DC-11-wireless-manet.pdf', total=37, startPage=2, imageRatio='4/3',
         title='11주차 · 무선 네트워크: WLAN·WPAN·MANET'),
    dict(id='dc12', parts='dc12_', pdf='DC-12-application-layer.pdf', total=106, startPage=3, imageRatio='4/3',
         title='12주차 · 2장 애플리케이션 계층'),
]
args = dict(a.split('=', 1) for a in sys.argv[1:])


def pdf_text(path, n):
    t = subprocess.run(['pdftotext', '-f', str(n), '-l', str(n), path, '-'], capture_output=True, text=True, check=True).stdout
    t = re.sub(r'(Network Layer: (Data|Control) Plane|Application Layer) \d-\d+\s*$', '', t.strip())
    t = re.sub(r'[ \t]+', ' ', t)
    return re.sub(r'\n\s*\n+', '\n', t).strip()


chapters = []
for m in META:
    files = sorted(glob.glob(os.path.join(here, m['parts'] + '*.py')))
    if not files:
        continue
    for f in files:
        __import__(os.path.basename(f)[:-3])
    P = C.BOOKS[m['id']]
    missing = [n for n in range(1, m['total'] + 1) if n not in P]
    assert not missing, (m['id'], missing)
    pdf = os.path.join(DIST, 'original', m['pdf'])
    if m['id'] in args:
        shutil.copy(args[m['id']], pdf)
        with tempfile.TemporaryDirectory() as tmp:
            subprocess.run(['pdftoppm', '-r', '120', '-jpeg', '-jpegopt', 'quality=85', '-f', '1', '-l', str(m['total']), pdf, os.path.join(tmp, 'p')], check=True)
            for n in range(1, m['total'] + 1):
                src = os.path.join(tmp, f'p-{n:02d}.jpg') if m['total'] < 100 else os.path.join(tmp, f'p-{n:03d}.jpg')
                shutil.copy(src, os.path.join(DIST, 'pages', f"{m['id']}-{n:02d}.jpg"))
    pages = []
    for n in range(1, m['total'] + 1):
        p = dict(P[n])
        p['image'] = f"pages/{m['id']}-{n:02d}.jpg"
        assert os.path.exists(os.path.join(DIST, p['image'])), p['image']
        p['text'] = pdf_text(pdf, n)
        p['quiz'] = None
        if p['kind'] == 'lesson':
            q = p['quizzes'][0]
            p['quiz'] = q[:3]
            if len(q) > 3:
                p['quizReasons'] = q[3]
        pages.append(p)
    chapters.append(dict(id=m['id'], course='data-communication', title=m['title'], url='original/' + m['pdf'],
                         startPage=m['startPage'], finalRange='전체', quizVersion='v2', imageRatio=m['imageRatio'], pages=pages))
    lessons = [p for p in pages if p['kind'] == 'lesson']
    print(m['id'], 'pages', len(pages), 'lessons', len(lessons), 'quizzes', sum(len(p['quizzes']) for p in lessons),
          'examples', sum(len(p['lesson']['examples']) for p in lessons), 'reviews', sum('review' in p for p in pages))
out = os.path.join(DIST, 'dc-course2.js')
with open(out, 'w', encoding='utf-8') as f:
    f.write('/* 데이터통신 기말 추가 장(10주차-2·11주차·12주차) · 생성 파일: authoring/data-communication/build_dcx.py\n'
            ' * 쪽 번호와 순서는 원문 강의자료(PPT/PDF의 PDF 변환본)를 따른다. 해설·예제·풀이·퀴즈는 원문 개념을 풀어 쓴 보충 설명이다. */\n')
    f.write('window.COURSE_CHAPTERS=(window.COURSE_CHAPTERS||[]).concat(' + json.dumps(chapters, ensure_ascii=False, indent=1) + ');\n')
