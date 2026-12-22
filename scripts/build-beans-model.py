"""Beans machine STEP -> light web GLB, grouped for the turntable.
python build.py in.STEP out.glb [linear mm] [angular rad]
No compression that needs WebAssembly: positions are 16-bit (KHR_mesh_quantization)."""
import sys,json,struct,re,collections
import numpy as np
from OCP.STEPCAFControl import STEPCAFControl_Reader
from OCP.TDocStd import TDocStd_Document
from OCP.TCollection import TCollection_ExtendedString
from OCP.XCAFDoc import XCAFDoc_DocumentTool, XCAFDoc_ShapeTool, XCAFDoc_ColorType
from OCP.TDF import TDF_LabelSequence, TDF_Label
from OCP.TDataStd import TDataStd_Name
from OCP.TopExp import TopExp_Explorer
from OCP.TopAbs import TopAbs_FACE, TopAbs_SOLID, TopAbs_REVERSED
from OCP.TopLoc import TopLoc_Location
from OCP.Quantity import Quantity_Color
from OCP.TopoDS import TopoDS
from OCP.BRepMesh import BRepMesh_IncrementalMesh
from OCP.BRep import BRep_Tool
LIN=float(sys.argv[3]) if len(sys.argv)>3 else .8; ANG=float(sys.argv[4]) if len(sys.argv)>4 else .35
doc=TDocStd_Document(TCollection_ExtendedString("x")); r=STEPCAFControl_Reader(); r.SetNameMode(True); r.SetColorMode(True)
r.ReadFile(sys.argv[1]); r.Transfer(doc)
st=XCAFDoc_DocumentTool.ShapeTool_s(doc.Main()); ct=XCAFDoc_DocumentTool.ColorTool_s(doc.Main())
def name(l):
    a=TDataStd_Name(); return a.Get().ToExtString() if l.FindAttribute(TDataStd_Name.GetID_s(),a) else '?'
T=[XCAFDoc_ColorType.XCAFDoc_ColorSurf,XCAFDoc_ColorType.XCAFDoc_ColorGen]
def col(sh):
    c=Quantity_Color()
    for t in T:
        if ct.GetColor(sh,t,c): return '%02x%02x%02x'%tuple(round(v*255) for v in (c.Red(),c.Green(),c.Blue()))
def num(path): return int(path[0][4:])
GROUP={1:'frame',6:'frame',2:'shaft',3:'cover',76:'concave',4:'bearing_a',5:'bearing_b',9:'motor',12:'fan',13:'fan',77:'fan',78:'fan'}
for i in (7,8,10,11,14,15,28,29,30,31,32): GROUP[i]='drive'
for i in (16,18,20,22,24,26): GROUP[i]='bearing_a'
for i in (17,19,21,23,25,27): GROUP[i]='bearing_b'
for i in range(33,58): GROUP[i]='fan'
for i in range(58,76): GROUP[i]='motor'
def material(g,nm,c):
    if g in('frame','cover'): return 'sheet' if c=='868686' else 'blue'
    if g=='concave': return 'dark'
    if g=='shaft': return 'shaft'
    if 'poulie' in nm: return 'pulley'
    if 'Belt' in nm: return 'belt'
    if 'MOTOR' in nm: return {'ffff37':'motor','000000':'black','020202':'black','0d0d0d':'black','0f0f0f':'black','373737':'black'}.get(c,'zinc')
    if 'Fan' in nm: return 'fanw' if c=='ffffff' else 'blue'
    if 'flange^Flange' in nm or c=='292424': return 'cast'
    return 'zinc'
buf=collections.defaultdict(lambda:[[],[],[],0])
meshed=set()
def add(sh,tr,g,nm):
    big=any(k in nm for k in ('Frame','Main shaft','cover','Inner','poulie','Belt'))
    BRepMesh_IncrementalMesh(sh,LIN if big else 2.5,False,ANG if big else 1.3,True)
    base=col(sh)
    def faces(s,c0):
        e=TopExp_Explorer(s,TopAbs_FACE)
        while e.More():
            f=TopoDS.Face_s(e.Current()); e.Next(); c=col(f) or c0
            loc=TopLoc_Location(); t=BRep_Tool.Triangulation_s(f,loc)
            if t is None: continue
            t.ComputeNormals(); M=tr.Multiplied(loc.Transformation()) if not loc.IsIdentity() else tr
            R=np.array([[M.Value(i,j) for j in range(1,5)] for i in range(1,4)])
            n=t.NbNodes(); P=np.array([(p.X(),p.Y(),p.Z()) for p in (t.Node(i) for i in range(1,n+1))]); N=np.array([(q.X(),q.Y(),q.Z()) for q in (t.Normal(i) for i in range(1,n+1))])
            I=np.array([t.Triangle(i).Get() for i in range(1,t.NbTriangles()+1)])-1
            # ComputeNormals follows the triangles; a reversed face needs both turned round
            if f.Orientation()==TopAbs_REVERSED: I=I[:,::-1]; N=-N
            P=P@R[:,:3].T+R[:,3]; N=N@R[:,:3].T
            b=buf[(g,material(g,nm,c))]; b[0].append(P); b[1].append(N); b[2].append(I+b[3]); b[3]+=n
    e=TopExp_Explorer(sh,TopAbs_SOLID); any_=False
    while e.More(): any_=True; faces(e.Current(),col(e.Current()) or base); e.Next()
    if not any_: faces(sh,base)
def walk(l,loc,path):
    ref=TDF_Label(); L=loc*XCAFDoc_ShapeTool.GetLocation_s(l); t=l
    if XCAFDoc_ShapeTool.GetReferredShape_s(l,ref): t=ref
    s=TDF_LabelSequence()
    if XCAFDoc_ShapeTool.IsAssembly_s(t):
        XCAFDoc_ShapeTool.GetComponents_s(t,s)
        for i in range(1,s.Length()+1): walk(s.Value(i),L,path+[name(s.Value(i))])
    else: add(XCAFDoc_ShapeTool.GetShape_s(t),L.Transformation(),GROUP[num(path)],name(t))
f=TDF_LabelSequence(); st.GetFreeShapes(f); walk(f.Value(1),TopLoc_Location(),[])
A=np.concatenate([p for b in buf.values() for p in b[0]]); lo,hi=A.min(0),A.max(0); print('mm box',lo.round(1),hi.round(1),'size',(hi-lo).round(1))
F=np.concatenate([p for (g,m),b in buf.items() if g=='frame' for p in b[0]]); flo,fhi=F.min(0),F.max(0); print('frame',flo.round(1),fhi.round(1))
C=np.array([(lo[0]+hi[0])/2,flo[1],(flo[2]+fhi[2])/2])
bin_=b''; acc=[];views=[];meshes=[];nodes=[];mats=[];groups={}
def view(b,target,stride=None):
    global bin_
    v={'buffer':0,'byteOffset':len(bin_),'byteLength':len(b),'target':target}
    if stride: v['byteStride']=stride
    views.append(v); bin_+=b+b'\0'*(-len(b)%4); return len(views)-1
tri=0
for (g,m),(P,N,I,n) in buf.items():
    P=(np.concatenate(P)-C)/1000; N=np.concatenate(N); I=np.concatenate(I)
    N/=np.maximum(np.linalg.norm(N,axis=1,keepdims=True),1e-9)
    mn,mx=P.min(0),P.max(0); s=float((mx-mn).max()); q=np.round((P-mn)/s*65535).astype('<u2'); nq=np.round(N*127).astype('i1')
    K=np.concatenate([q.view('i2').astype('i4'),nq.astype('i4')],1); U,inv=np.unique(K,axis=0,return_inverse=True); inv=inv.reshape(-1)
    I=inv[I]; I=I[(I[:,0]!=I[:,1])&(I[:,1]!=I[:,2])&(I[:,0]!=I[:,2])]; tri+=len(I)
    q=U[:,:3].astype('i2').view('<u2'); nq=U[:,3:].astype('i1')
    pb=np.zeros((len(U),4),'<u2'); pb[:,:3]=q; nb=np.zeros((len(U),4),'i1'); nb[:,:3]=nq
    vp=view(pb.tobytes(),34962,8); vn=view(nb.tobytes(),34962,4); it='<u2' if len(U)<65535 else '<u4'; vi=view(I.astype(it).tobytes(),34963)
    a=len(acc); acc+=[{'bufferView':vp,'componentType':5123,'normalized':True,'count':len(U),'type':'VEC3','min':(q.min(0)/65535).tolist() and q.min(0).tolist(),'max':q.max(0).tolist()},{'bufferView':vn,'componentType':5120,'normalized':True,'count':len(U),'type':'VEC3'},{'bufferView':vi,'componentType':5123 if it=='<u2' else 5125,'count':int(I.size),'type':'SCALAR'}]
    mats.append({'name':m}); meshes.append({'name':f'{g}__{m}','primitives':[{'attributes':{'POSITION':a,'NORMAL':a+1},'indices':a+2,'material':len(mats)-1}]})
    nodes.append({'name':f'{g}__{m}','mesh':len(meshes)-1,'translation':mn.tolist(),'scale':[s,s,s]}); groups.setdefault(g,[]).append(len(nodes)-1)
    print(f'{g:10}{m:8}{len(I):8} tri {len(U):8} vtx')
roots=[]
for g,ch in groups.items(): nodes.append({'name':g,'children':ch}); roots.append(len(nodes)-1)
J={'asset':{'version':'2.0','generator':'4TUNHub build.py'},'extensionsUsed':['KHR_mesh_quantization'],'extensionsRequired':['KHR_mesh_quantization'],'scene':0,'scenes':[{'nodes':roots}],'nodes':nodes,'meshes':meshes,'materials':mats,'accessors':acc,'bufferViews':views,'buffers':[{'byteLength':len(bin_)}]}
j=json.dumps(J,separators=(',',':')).encode(); j+=b' '*(-len(j)%4)
open(sys.argv[2],'wb').write(struct.pack('<4sII',b'glTF',2,28+len(j)+len(bin_))+struct.pack('<I4s',len(j),b'JSON')+j+struct.pack('<I4s',len(bin_),b'BIN\0')+bin_)
print('triangles',tri,'MB',(len(bin_)+len(j))/1e6)
