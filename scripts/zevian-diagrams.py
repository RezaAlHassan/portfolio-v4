"""Draws the Zevian flowcharts as SVG files, one wide and one tall version of each.

Usage: python3 scripts/zevian-diagrams.py <output folder>
Screenshot each SVG at 2x and save it as public/zevian/diagrams/<name>.webp, without the leading number.
"""
import base64,html,os,sys
F=os.path.join(os.path.dirname(os.path.abspath(__file__)),'../public/fonts/outfit-%s.ttf')
font=''.join("@font-face{font-family:Outfit;font-weight:%s;src:url(data:font/ttf;base64,%s)}"%(w,base64.b64encode(open(F%w,'rb').read()).decode()) for w in (400,500))
C={'grey':'#6b7686','green':'#148a50','red':'#dc4545'}
BLUE='#3f63e0';PALE='#e6edff';GREY='#eceff3'
X=[118,359,600,841,1082];G=9
class D:
  def __init__(s,w,h,title,desc):s.w,s.h,s.t,s.d=w,h,title,desc;s.n={};s.fs=19;s.g=G;s.o=[];s.top=[]
  def node(s,k,x,y,kind,text,w=None,h=None):
    w=w or {'dec':204,'in':186}.get(kind,168);h=h or {'dec':116}.get(kind,72)
    s.n[k]=(x,y,w,h);a,b=x-w/2,y-h/2;fill=GREY;st='';tc='#111'
    if kind=='start':fill,tc=BLUE,'#fff'
    if kind=='end':fill,st=PALE,f' stroke="{BLUE}" stroke-width="2"'
    if kind=='you':fill=PALE
    if kind=='cut':fill,st,tc='#fff',f' stroke="{C["red"]}" stroke-width="1.5" stroke-dasharray="6 5"','#5b6470'
    if kind=='dec':
      p=f'M{x} {b+3}Q{x} {b} {x+6} {b+3}'
      s.o.append(f'<path d="M{a+8} {y-4}L{x-8} {b+4}Q{x} {b} {x+8} {b+4}L{a+w-8} {y-4}Q{a+w} {y} {a+w-8} {y+4}L{x+8} {b+h-4}Q{x} {b+h} {x-8} {b+h-4}L{a+8} {y+4}Q{a} {y} {a+8} {y-4}Z" fill="{fill}"/>')
    elif kind=='in':
      k2=26;s.o.append(f'<path d="M{a+k2+7} {b}H{a+w-6}Q{a+w} {b} {a+w-3} {b+6}L{a+w-k2+3} {b+h-6}Q{a+w-k2} {b+h} {a+w-k2-7} {b+h}H{a+6}Q{a} {b+h} {a+3} {b+h-6}L{a+k2-3} {b+6}Q{a+k2} {b} {a+k2+7} {b}Z" fill="{fill}"/>')
    else:s.o.append(f'<rect x="{a}" y="{b}" width="{w}" height="{h}" rx="{h/2 if kind in("start","end") else 12}" fill="{fill}"{st}/>')
    L=text.split('\n');y0=y-(len(L)-1)*s.fs*.6+s.fs*.33
    for i,l in enumerate(L):s.o.append(f'<text x="{x}" y="{y0+i*s.fs*1.2}" text-anchor="middle" fill="{tc}" font-size="{s.fs}" font-weight="{500 if kind in("start","you","end","sys") else 400}"{" text-decoration=\"line-through\"" if kind=="cut" else ""}>{html.escape(l)}</text>')
  def pt(s,k,side,g=None):
    g=s.g if g is None else g
    x,y,w,h=s.n[k];return {'l':(x-w/2-g,y),'r':(x+w/2+g,y),'t':(x,y-h/2-g),'b':(x,y+h/2+g)}[side]
  def line(s,p,c='grey',arrow=True):
    col=C[c];d=f'M{p[0][0]} {p[0][1]}';R=16
    for i in range(1,len(p)):
      x,y=p[i]
      if i<len(p)-1:
        px,py=p[i-1];nx,ny=p[i+1];u=lambda a,b:(0 if a==b else (1 if b>a else -1))
        r=min(R,max(abs(x-px),abs(y-py))/2,max(abs(nx-x),abs(ny-y))/2)
        d+=f'L{x-u(px,x)*r} {y-u(py,y)*r}Q{x} {y} {x+u(x,nx)*r} {y+u(y,ny)*r}'
      else:d+=f'L{x} {y}'
    s.o.append(f'<path d="{d}" fill="none" stroke="{col}" stroke-width="2.25" stroke-linecap="round"'+(f' marker-end="url(#{c})"' if arrow else '')+'/>')
  def e(s,a,sa,b,sb,c='grey',via=(),label=None,at=None):
    p=[s.pt(a,sa),*via,s.pt(b,sb)];s.line(p,c)
    if label:s.label(label,at,c)
  def label(s,t,at,c='grey',anchor='middle'):
    s.top.append(f'<text x="{at[0]}" y="{at[1]}" text-anchor="{anchor}" font-size="17" font-weight="500" fill="{C[c]}">{t}</text>')
  def legend(s,y):
    x=30;f=lambda sh,t:None
    for kind,t in(('start','Start'),('you','Person'),('sys','Zevian'),('in','Input'),('dec','Decision'),('end','End')):
      fill={'start':BLUE,'you':PALE,'end':PALE}.get(kind,GREY)
      if kind=='dec':sh=f'<path d="M{x} {y}l18 -11l18 11l-18 11Z" fill="{fill}" stroke="#b9c1cc"/>'
      elif kind=='in':sh=f'<path d="M{x+8} {y-10}h28l-8 20h-28Z" fill="{fill}" stroke="#b9c1cc"/>'
      else:sh=f'<rect x="{x}" y="{y-10}" width="36" height="20" rx="{10 if kind in("start","end") else 5}" fill="{fill}" stroke="{BLUE if kind in("start","end") else "#b9c1cc" if kind=="sys" else "#b7c8f8"}"/>'
      s.o.append(sh+f'<text x="{x+46}" y="{y+5.5}" font-size="16" fill="#595959">{t}</text>');x+=46+len(t)*8.6+34
  def svg(s):
    m=''.join(f'<marker id="{k}" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5.2" markerHeight="5.2" orient="auto-start-reverse"><path d="M1 1L8.5 5L1 9" fill="none" stroke="{v}" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></marker>' for k,v in C.items())
    return f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {s.w} {s.h}" width="{s.w}" height="{s.h}" role="img" aria-labelledby="t d" font-family="Outfit,sans-serif"><title id="t">{s.t}</title><desc id="d">{s.d}</desc><defs><style>{font}</style><pattern id="g" width="24" height="24" patternUnits="userSpaceOnUse"><path d="M24 0H0V24" fill="none" stroke="#f1f3f6"/></pattern>{m}</defs><rect width="{s.w}" height="{s.h}" rx="16" fill="#fff"/><rect width="{s.w}" height="{s.h}" rx="16" fill="url(#g)"/>'+''.join(s.o+s.top)+'</svg>'
out={}
# 1 Investigate
d=out['1-investigate-user-flow']=D(1200,780,'Investigate user flow','Zevian compares weekly results with past weeks and creates a finding. The manager checks the evidence, then marks it reviewed, dismisses it, adds context or asks the employee.')
Y=[84,236,400,566];n=d.node
n('z',X[0],Y[0],'start','Zevian');n('num',X[1],Y[0],'in','Weekly numbers\nand outreach');n('cmp',X[2],Y[0],'sys','Compare with\npast weeks');n('hist',X[3],Y[0],'dec','Enough\nhistory?');n('few',X[4],Y[0],'end','Say there is\nnot enough')
n('mk',X[3],Y[1],'sys','Create a\nfinding');n('open',X[2],Y[1],'you','Manager opens\nthe finding');n('ev',X[1],Y[1],'you','Check the\nevidence')
n('dis',X[0],Y[2],'end','Dismissed',160);n('clear',X[1],Y[2],'dec','Is the cause\nclear?');n('rev',X[2],Y[2],'you','Mark it\nreviewed');n('save',X[3],Y[2],'end','Decision\nsaved')
n('ctx',X[0],Y[3],'in','Manager adds\ncontext');n('who',X[1],Y[3],'dec','Who can\nexplain?');n('ask',X[2],Y[3],'you','Ask the\nemployee');n('emp',X[3],Y[3],'in','Employee\nexplains')
e=d.e
e('z','r','num','l');e('num','r','cmp','l');e('cmp','r','hist','l');e('hist','r','few','l','red',label='No',at=(970,72));e('hist','b','mk','t','green',label='Yes',at=(866,176))
e('mk','l','open','r');e('open','l','ev','r');e('ev','b','clear','t')
e('clear','r','rev','l','green',label='Yes',at=(487,388));e('rev','r','save','l');e('clear','l','dis','r',label='Not relevant',at=(218,356))
e('clear','b','who','t','red',label='No',at=(381,487));e('who','l','ctx','r');e('who','r','ask','l');e('ask','r','emp','l')
rail=13
d.line([d.pt('emp','b'),(X[3],656),(rail,656),(rail,Y[1]),d.pt('ev','l')]);d.line([(X[0],Y[3]+36+G),(X[0],656)],arrow=False)
d.label('Check again with the new context',(X[2],646));d.legend(730)
# 2 Ask
d=out['2-ask-user-flow']=D(1200,740,'Ask user flow','A manager chooses people and weeks and asks a question. Ask searches the connected tools, stops when records do not cover the question, checks every source, then shows the answer.')
n=d.node;e=d.e;Y=[80,238,400,556]
n('stop',X[4],Y[0],'sys','Stop and suggest\nother questions',184)
n('m',X[0],Y[1],'start','Manager');n('scope',X[1],Y[1],'in','Choose people\nand weeks');n('q',X[2],Y[1],'in','Ask a\nquestion');n('s',X[3],Y[1],'sys','Search the\nchosen tools');n('cov',X[4],Y[1],'dec','Do records\ncover it?')
n('w',X[4],Y[2],'sys','Write an\nanswer');n('real',X[3],Y[2],'dec','Is every\nsource real?');n('show',X[2],Y[2],'you','Read the\nanswer');n('src',X[1],Y[2],'you','Open the call,\nemail or meeting');n('more',X[0],Y[2],'dec','Another\nquestion?')
n('bin',X[3],Y[3],'end','Answer\ndiscarded');n('done',X[0],Y[3],'end','Finish')
e('m','r','scope','l');e('scope','r','q','l');e('q','r','s','l');e('s','r','cov','l')
e('cov','t','stop','b','red',label='No',at=(1106,151));e('cov','b','w','t','green',label='Yes',at=(1108,334))
d.line([d.pt('stop','l'),(X[2],Y[0]),d.pt('q','t')])
e('w','l','real','r');e('real','b','bin','t','red',label='No',at=(865,494));e('real','l','show','r','green',label='Yes',at=(713,388))
e('show','l','src','r');e('src','l','more','r')
d.line([d.pt('more','t'),(X[0],312),(X[1],312),d.pt('scope','b')],'green');d.label('Yes',(238,302),'green');e('more','b','done','t','red',label='No',at=(142,494));d.legend(690)
# 3 Score
d=out['3-score-user-flow']=D(1200,800,'Score user flow','An employee writes a report and fixes gaps before submitting. Rules check the numbers, AI scores the writing, and the manager agrees or changes the score.')
n=d.node;e=d.e;Y=[118,280,446,610]
n('em',X[0],Y[0],'start','Employee');n('k',X[1],Y[0],'you','Open a KPI');n('w',X[2],Y[0],'in','Write the\nreport');n('dr',X[3],Y[0],'sys','Score the\ndraft');n('gap',X[4],Y[0],'dec','Any gaps\nto fix?')
n('sub',X[4],Y[1],'you','Submit');n('num',X[3],Y[1],'sys','Rules check\nthe numbers');n('ai',X[2],Y[1],'sys','AI scores\nthe writing');n('rep',X[1],Y[1],'dec','Repeated\nor vague?');n('fl',X[0],Y[1],'sys','Add a flag')
n('op',X[1],Y[2],'you','Manager opens\nthe report');n('ag',X[2],Y[2],'dec','Agree with\nthe score?');n('mr',X[3],Y[2],'you','Mark it\nreviewed');n('fb',X[4],Y[2],'end','Feedback\nshared')
n('ch',X[2],Y[3],'in','Change it and\ngive a reason')
e('em','r','k','l');e('k','r','w','l');e('w','r','dr','l');e('dr','r','gap','l')
d.line([d.pt('gap','t'),(X[4],24),(X[2],24),d.pt('w','t')],'red');d.label('Yes',(X[3],46),'red')
e('gap','b','sub','t','green',label='No',at=(1106,214));e('sub','l','num','r');e('num','l','ai','r');e('ai','l','rep','r')
e('rep','l','fl','r','red',label='Yes',at=(230,268));e('rep','b','op','t','green',label='No',at=(383,376))
d.line([d.pt('fl','b'),(X[0],Y[2]),d.pt('op','l')])
e('op','r','ag','l');e('ag','r','mr','l','green',label='Yes',at=(728,434));e('mr','r','fb','l');e('ag','b','ch','t','red',label='No',at=(624,542))
d.line([d.pt('ch','r'),(X[4],Y[3]),d.pt('fb','b')]);d.legend(745)
# 4 setup
d=out['4-investigate-setup-flow']=D(1200,360,'Setup before and after','Round 1 asked the manager to upload a sheet and match employees. The final flow starts from the CRM and emails.')
n=d.node;e=d.e
for y,name,ns in((112,'Round 1',[('start','Manager'),('cut','Upload a\nsheet'),('cut','Match\nemployees'),('you','Review\nfindings'),('end','Save\ndecisions')]),(276,'Final',[('start','Zevian'),('in','CRM and\nemails'),('you','Review\nfindings'),('end','Decide and\nfollow up')])):
  d.o.append(f'<text x="34" y="{y-54}" font-size="22" font-weight="500" fill="#111">{name}</text>')
  for i,(k,t) in enumerate(ns):
    n(f'{name}{i}',X[i],y,k,t)
    if i:e(f'{name}{i-1}','r',f'{name}{i}','l')
# trees
def tree(key,title,root,areas,start=5):
  c=len(areas);p=1200/c;bw=min(p-34,250);rows=max(len(a[2]) for a in areas)
  d=out[key]=D(1200,270+rows*66+8,title,'; '.join(f'{a[0]}: '+', '.join(a[2]) for a in areas))
  d.node('root',600,64,'start',root,196,64);xs=[p*(i+.5) for i in range(c)]
  for i,(name,sub,items) in enumerate(areas):
    x=xs[i];d.line([(600,64+32+G),(600,138),(x,138),(x,168)] if x!=600 else [(600,105),(600,168)])
    d.node(f'a{i}',x,212,'you','',bw,76);d.o.append(f'<text x="{x}" y="207" text-anchor="middle" font-size="20" font-weight="500" fill="#111">{name}</text><text x="{x}" y="231" text-anchor="middle" font-size="17" fill="#505a68">{sub}</text>')
    rail=x-bw/2+16;last=0
    for j,t in enumerate(items):
      y=296+j*66;d.node(f'a{i}{j}',x+20,y,'sys',t,bw-40,50);last=y
      d.line([(rail,250+6),(rail,y),(x+20-(bw-40)/2-6,y)],arrow=False)
tree('5-investigate-structure','Investigate structure','Weekly review',[('Findings list','What needs attention?',['What changed','Next step','Last update']),('Finding','What happened, and why?',['Numbers','Evidence','Possible cause','Suggestion']),('On request','What else do I need?',['Added context','Source records','Decision'])])
tree('6-ask-structure','Ask structure','Zevian Ask',[('Ask','Get an answer',['Question box','People and weeks','Answer','Sources']),('Digest','See the week',['What changed','Needs attention','What is stuck']),('Activity','Look at a person',['Calls and emails','Meetings','Profile','Strengths']),('Tools','Control the data',['HubSpot','Gmail','Google Calendar'])])
tree('7-score-structure','Score structure','Zevian Score',[('Entry','Join a team',['Sign up','Accept an invite','Onboarding']),('Manager','Review the team',['Dashboard','Reports','Projects','KPIs','People','Ask']),('Employee','Report and improve',['My dashboard','My KPIs','My reports','Submit a report']),('Settings','Control access',['Organisation','Account','Invitations'])])
# 8 data
d=out['8-score-data-structure']=D(1200,168,'Score data structure','Organisation, people, projects, KPIs, reports, criterion scores.')
for i,t in enumerate(['Organisation','People','Projects','KPIs','Reports','Criterion\nscores']):
  d.node(str(i),103+i*199,84,'start' if i==0 else 'end' if i==5 else 'sys',t,146)
  if i:d.e(str(i-1),'r',str(i),'l')

# Tall versions for narrow screens: one main column, short branches beside it.
def tall(key,h):
  w=out[key];d=out[key+'-tall']=D(440,h,w.t,w.d);d.fs=18;d.g=7
  def n(k,x,r,kind,text,side=False):
    if side:d.fs=16;d.node(k,x,r,kind,text,94 if kind!='in' else 104,82 if text.count('\n')>1 else 68);d.fs=18
    else:d.node(k,x,r,kind,text,{'dec':160,'in':184}.get(kind,156),{'dec':120}.get(kind,66))
  return d,n
M,Lx,Rx=226,66,386
def rows(kinds,y=50,gap=36):
  o=[];p=None
  for k in kinds:
    h=120 if k=='dec' else 66
    y=y if p is None else y+p/2+h/2+gap
    o.append(y);p=h
  return o
def spine(d,n,items):
  Y=rows([k for _,k,_,_ in items])
  for i,((k,kind,t,c),y) in enumerate(zip(items,Y)):
    n(k,M,y,kind,t)
    if i:
      a=items[i-1][0];d.e(a,'b',k,'t',c or 'grey')
      if c:d.label({'green':'Yes','red':'No'}[c.split()[0]],(M+24,(Y[i-1]+Y[i])/2+(d.n[a][3]-d.n[k][3])/4+6),c)
  d.h=int(Y[-1]+33+34)
  return dict((it[0],y) for it,y in zip(items,Y))
d,n=tall('1-investigate-user-flow',1204);e=d.e
Y=spine(d,n,[('z','start','Zevian',0),('num','in','Weekly numbers\nand outreach',0),('cmp','sys','Compare with\npast weeks',0),('hist','dec','Enough\nhistory?',0),('mk','sys','Create a\nfinding','green'),('open','you','Manager opens\nthe finding',0),('ev','you','Check the\nevidence',0),('clear','dec','Is the cause\nclear?',0),('who','dec','Who can\nexplain?','red'),('ask','you','Ask the\nemployee',0),('emp','in','Employee\nexplains',0)])
n('few',Rx,Y['hist'],'end','Not\nenough',1);e('hist','r','few','l','red',label='No',at=(323,Y['hist']-14))
n('dis',Lx,Y['clear'],'end','Dismissed',1);e('clear','l','dis','r',label='Not relevant',at=(74,Y['clear']-46))
n('rev',Rx,Y['clear'],'you','Mark it\nreviewed',1);e('clear','r','rev','l','green',label='Yes',at=(323,Y['clear']-14))
n('save',Rx,Y['who'],'end','Decision\nsaved',1);e('rev','b','save','t')
n('ctx',Lx+2,Y['who'],'in','Add\ncontext',1);e('who','l','ctx','r')
R=9;d.line([d.pt('emp','l'),(R,Y['emp']),(R,Y['ev']),d.pt('ev','l')]);d.line([d.pt('ctx','b'),(Lx+2,Y['emp'])],arrow=False)
d.label('Check again',(66,Y['emp']+24))
d,n=tall('2-ask-user-flow',1204);e=d.e
Y=spine(d,n,[('m','start','Manager',0),('scope','in','Choose people\nand weeks',0),('q','in','Ask a\nquestion',0),('s','sys','Search the\nchosen tools',0),('cov','dec','Do records\ncover it?',0),('w','sys','Write an\nanswer','green'),('real','dec','Is every\nsource real?',0),('show','you','Read the\nanswer','green'),('src','you','Open the call,\nemail or meeting',0),('more','dec','Another\nquestion?',0),('done','end','Finish','red')])
n('stop',Rx,Y['cov'],'sys','Suggest\nother\nquestions',1);e('cov','r','stop','l','red',label='No',at=(323,Y['cov']-14));d.line([d.pt('stop','t'),(Rx,Y['q']),d.pt('q','r')])
n('bin',Rx,Y['real'],'end','Answer\ndiscarded',1);e('real','r','bin','l','red',label='No',at=(323,Y['real']-14))
d.line([d.pt('more','l'),(40,Y['more']),(40,Y['scope']),d.pt('scope','l')],'green');d.label('Yes',(90,Y['more']-12),'green')
d,n=tall('3-score-user-flow',1332);e=d.e
Y=spine(d,n,[('em','start','Employee',0),('k','you','Open a KPI',0),('w','in','Write the\nreport',0),('dr','sys','Score the\ndraft',0),('gap','dec','Any gaps\nto fix?',0),('sub','you','Submit','green'),('num','sys','Rules check\nthe numbers',0),('ai','sys','AI scores\nthe writing',0),('rep','dec','Repeated\nor vague?',0),('op','you','Manager opens\nthe report','green'),('ag','dec','Agree with\nthe score?',0),('mr','you','Mark it\nreviewed','green'),('fb','end','Feedback\nshared',0)])
d.top=[t.replace('>Yes<','>No<') if i<2 else t for i,t in enumerate(d.top)]
d.line([d.pt('gap','r'),(400,Y['gap']),(400,Y['w']),d.pt('w','r')],'red');d.label('Yes',(360,Y['gap']-12),'red')
n('fl',Rx,Y['rep'],'sys','Add a\nflag',1);e('rep','r','fl','l','red',label='Yes',at=(323,Y['rep']-14));d.line([d.pt('fl','b'),(Rx,Y['op']),d.pt('op','r')])
n('ch',Rx-2,Y['ag'],'in','Change it,\ngive a\nreason',1);e('ag','r','ch','l','red',label='No',at=(318,Y['ag']-14));d.line([d.pt('ch','b'),(Rx-2,Y['fb']),d.pt('fb','r')])
d,n=tall('4-investigate-setup-flow',556)
for x,name,ns in((118,'Round 1',[('start','Manager'),('cut','Upload a\nsheet'),('cut','Match\nemployees'),('you','Review\nfindings'),('end','Save\ndecisions')]),(322,'Final',[('start','Zevian'),('in','CRM and\nemails'),('you','Review\nfindings'),('end','Decide and\nfollow up')])):
  d.o.append(f'<text x="{x}" y="42" text-anchor="middle" font-size="20" font-weight="500" fill="#111">{name}</text>')
  for i,(k,t) in enumerate(ns):
    d.node(f'{name}{i}',x,96+i*103,k,t,160 if k!='in' else 176,66)
    if i:d.e(f'{name}{i-1}','b',f'{name}{i}','t')
def talltree(key,root,areas):
  w=out[key];h=100+sum(76+len(a[2])*56+30 for a in areas);d=out[key+'-tall']=D(440,h,w.t,w.d);d.fs=18
  d.node('r',130,46,'start',root,200,56);y=126;ends=[]
  for i,(name,sub,items) in enumerate(areas):
    d.node(f'a{i}',242,y,'you','',340,66);d.o.append(f'<text x="242" y="{y-5}" text-anchor="middle" font-size="19" font-weight="500" fill="#111">{name}</text><text x="242" y="{y+18}" text-anchor="middle" font-size="16.5" fill="#505a68">{sub}</text>')
    d.line([(44,83),(44,y),(64,y)])
    for j,t in enumerate(items):
      z=y+66+j*56;d.node(f'a{i}{j}',262,z,'sys',t,300,44);d.line([(88,y+39),(88,z),(106,z)],arrow=False)
    y+=76+len(items)*56+30
T={'5-investigate-structure':('Weekly review',[('Findings list','What needs attention?',['What changed','Next step','Last update']),('Finding','What happened, and why?',['Numbers','Evidence','Possible cause','Suggestion']),('On request','What else do I need?',['Added context','Source records','Decision'])]),
'6-ask-structure':('Zevian Ask',[('Ask','Get an answer',['Question box','People and weeks','Answer','Sources']),('Digest','See the week',['What changed','Needs attention','What is stuck']),('Activity','Look at a person',['Calls and emails','Meetings','Profile','Strengths']),('Tools','Control the data',['HubSpot','Gmail','Google Calendar'])]),
'7-score-structure':('Zevian Score',[('Entry','Join a team',['Sign up','Accept an invite','Onboarding']),('Manager','Review the team',['Dashboard','Reports','Projects','KPIs','People','Ask']),('Employee','Report and improve',['My dashboard','My KPIs','My reports','Submit a report']),('Settings','Control access',['Organisation','Account','Invitations'])])}
for k,a in T.items():talltree(k,*a)
d,n=tall('8-score-data-structure',0)
ks=['Organisation','People','Projects','KPIs','Reports','Criterion scores'];d.h=50+5*94+50
for i,t in enumerate(ks):
  d.node(str(i),220,50+i*94,'start' if i==0 else 'end' if i==5 else 'sys',t,200,60)
  if i:d.e(str(i-1),'b',str(i),'t')
for k,d in out.items():open(os.path.join(sys.argv[1],f'{k}.svg'),'w').write(d.svg())
