from http.server import ThreadingHTTPServer, BaseHTTPRequestHandler
from pathlib import Path
from urllib.parse import urlsplit
import json, sqlite3, os, re
ROOT=Path(__file__).resolve().parent
USERS={'elev1':'Elev 1','elev2':'Elev 2'}
STATUS=['Deschis','În lucru','De verificat','Închis']
PRIORITY=['Mică','Medie','Mare']
def db():
    con=sqlite3.connect(os.environ.get('QA_DB',str(ROOT/'tickets.sqlite3')))
    con.row_factory=sqlite3.Row
    return con
with db() as c:
    c.executescript('CREATE TABLE IF NOT EXISTS tickets (id INTEGER PRIMARY KEY, title TEXT, area TEXT, steps TEXT, expected TEXT, actual TEXT, priority TEXT, status TEXT, reporter TEXT, assignee TEXT, screenshot TEXT); CREATE TABLE IF NOT EXISTS init (v INTEGER PRIMARY KEY);')
    if not c.execute('SELECT 1 FROM init').fetchone():
        c.execute('INSERT INTO tickets VALUES (1,?,?,?,?,?,?,?,?,?,?)',('Exemplu: mesajul de eroare lipsește','Autentificare','1. Deschide pagina de autentificare.\n2. Introdu un nume valid și o parolă greșită.\n3. Apasă Login.','Apare un mesaj despre datele incorecte.','Pagina rămâne neschimbată și nu afișează niciun mesaj.','Medie',STATUS[0],'elev1','elev2',''))
        c.execute('INSERT INTO init VALUES (1)')
class Handler(BaseHTTPRequestHandler):
    def reply(self, code, value, cookie=None):
        raw=json.dumps(value,ensure_ascii=False).encode()
        self.send_response(code)
        self.send_header('Content-Type','application/json; charset=utf-8')
        self.send_header('Content-Length',str(len(raw)))
        self.send_header('Cache-Control','no-store')
        self.send_header('X-Content-Type-Options','nosniff')
        if cookie: self.send_header('Set-Cookie',cookie)
        self.end_headers()
        self.wfile.write(raw)
    def do_GET(self):
        if self.headers.get("Host") != f"127.0.0.1:{self.server.server_port}": return self.reply(403,{"error":"Doar local."})
        p=urlsplit(self.path).path
        if p=='/':
            raw=(ROOT.parent/'public'/'qa-lab'/'index.html').read_bytes()
            self.send_response(200); self.send_header('Content-Type','text/html; charset=utf-8'); self.send_header('Content-Length',str(len(raw)))
            self.send_header('Content-Security-Policy',"default-src 'none'; script-src 'unsafe-inline'; style-src 'unsafe-inline'; img-src data:; connect-src 'self'; base-uri 'none'; form-action 'none'; frame-ancestors 'none'")
            self.send_header('X-Content-Type-Options','nosniff'); self.end_headers(); self.wfile.write(raw); return
        if p!='/api/board': return self.reply(404,{'error':'Nu există.'})
        with db() as c: tickets=[dict(r) for r in c.execute('SELECT * FROM tickets ORDER BY id DESC')]
        self.reply(200,{'users':USERS,'tickets':tickets})
    def do_POST(self):
        if self.headers.get("Host") != f"127.0.0.1:{self.server.server_port}": return self.reply(403,{"error":"Doar local."})
        origin=self.headers.get('Origin','')
        if origin and origin!=f'http://127.0.0.1:{self.server.server_port}':
            return self.reply(403,{'error':'Origine nepermisă.'})
        try:
            n=int(self.headers.get('Content-Length','0'))
            if n<1 or n>1500000 or self.headers.get_content_type()!='application/json': raise ValueError()
            b=json.loads(self.rfile.read(n))
            if not isinstance(b,dict): raise ValueError()
        except (ValueError,UnicodeError): return self.reply(400,{'error':'Cerere invalidă sau fișier prea mare.'})
        p=urlsplit(self.path).path
        if p=='/api/tickets':
            keys=('title','area','steps','expected','actual')
            if any(not isinstance(b.get(k),str) or not b[k].strip() or len(b[k])>(150 if k in ('title','area') else 2500) for k in keys):
                return self.reply(400,{'error':'Completează câmpurile obligatorii.'})
            pr=b.get('priority'); ss=b.get('screenshot','')
            if pr not in PRIORITY or not isinstance(ss,str) or len(ss)>1400000 or (ss and not re.fullmatch(r'data:image/(png|jpeg);base64,[A-Za-z0-9+/=]+',ss)):
                return self.reply(400,{'error':'Prioritate sau imagine nevalidă.'})
            with db() as c:
                row=c.execute('INSERT INTO tickets(title,area,steps,expected,actual,priority,status,reporter,assignee,screenshot) VALUES (?,?,?,?,?,?,?,?,?,?)',(*(b[k].strip() for k in keys),pr,STATUS[0],'demo','',ss))
                i=row.lastrowid
            return self.reply(201,{'id':i})
        m=re.fullmatch(r'/api/tickets/(\d+)',p)
        if m:
            st=b.get('status'); a=b.get('assignee')
            if st not in STATUS or not isinstance(a,str) or (a and a not in USERS): return self.reply(400,{'error':'Date nevalide.'})
            with db() as c:
                r=c.execute('UPDATE tickets SET status=?,assignee=? WHERE id=?',(st,a,int(m[1])))
            return self.reply(200 if r.rowcount else 404,{'ok':bool(r.rowcount)})
        self.reply(404,{'error':'Nu există.'})
if __name__=='__main__':
    port=int(os.environ.get('QA_PORT','8787'))
    with ThreadingHTTPServer(('127.0.0.1',port),Handler) as s:
        print(f'QA Lab: http://127.0.0.1:{port}/',flush=True); s.serve_forever()
