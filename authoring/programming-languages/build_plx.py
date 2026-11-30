"""PL 10·11 원고(pl10_*, pl11_*)를 dist/pl-course2.js로 만든다.
실행: python3 build_plx.py [장id=원문PDF ...]
장id=원문PDF를 주면 그 장의 dist/original PDF와 쪽 이미지(pages/<장id>-NN.jpg)를 새로 만든다. 생략하면 dist에 있는 것을 쓴다.
원고 파일이 있는 장만 묶는다(장마다 모든 쪽이 있어야 한다)."""
import glob, json, os, re, shutil, subprocess, sys, tempfile
here = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, here)
import plx_common as C
DIST = os.path.normpath(os.path.join(here, '..', '..', 'dist'))
META = [
    dict(id='pl10', parts='pl10_', pdf='PL-10-control1.pdf', total=67, startPage=5, imageRatio='16/9',
         title='PL 10 · 제어 I: 식·조건문·반복문·예외'),
    dict(id='pl11', parts='pl11_', pdf='PL-11-control2.pdf', total=81, startPage=4, imageRatio='16/9',
         title='PL 11 · 제어 II: 프로시저와 환경'),
]
args = dict(a.split('=', 1) for a in sys.argv[1:])


def pdf_text(path, n):
    t = subprocess.run(['pdftotext', '-f', str(n), '-l', str(n), path, '-'], capture_output=True, text=True, check=True).stdout
    t = re.sub(r'[ \t]+', ' ', t.strip())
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
    chapters.append(dict(id=m['id'], course='programming-languages', title=m['title'], url='original/' + m['pdf'],
                         startPage=m['startPage'], finalRange='전체', quizVersion='v2', imageRatio=m['imageRatio'], pages=pages))
    lessons = [p for p in pages if p['kind'] == 'lesson']
    print(m['id'], 'pages', len(pages), 'lessons', len(lessons), 'quizzes', sum(len(p['quizzes']) for p in lessons),
          'examples', sum(len(p['lesson']['examples']) for p in lessons), 'reviews', sum('review' in p for p in pages))
out = os.path.join(DIST, 'pl-course2.js')
with open(out, 'w', encoding='utf-8') as f:
    f.write('/* 프로그래밍언어론 기말 추가 장(PL 10 Control I · PL 11 Control II) · 생성 파일: authoring/programming-languages/build_plx.py\n'
            ' * 쪽 번호와 순서는 원문 강의 PDF를 따른다. 해설·예제·풀이·퀴즈는 원문 개념을 풀어 쓴 보충 설명이다. */\n')
    f.write('window.COURSE_CHAPTERS=(window.COURSE_CHAPTERS||[]).concat(' + json.dumps(chapters, ensure_ascii=False, indent=1) + ');\n')
