#!/usr/bin/env python3
"""Offline original stylized GLB build, canonical 20-joint skeleton from existing cast.
Requires Python numpy + Pillow and approved sheets in --sheets; not a runtime dependency.
No tattoos. Texture is a front-face projection from the approved original art; hair/garments modeled.
"""
import argparse, json, struct, math, copy, io, random
from pathlib import Path
import numpy as np
from PIL import Image, ImageFilter
A=argparse.ArgumentParser();A.add_argument('--repo',default='.');A.add_argument('--sheets',required=True);A.add_argument('--out',default='fig3d');args=A.parse_args()
repo=Path(args.repo);out=Path(args.out);out.mkdir(parents=True,exist_ok=True)
raw=(repo/'fig3d/alyona.glb').read_bytes();jlen=struct.unpack_from('<I',raw,12)[0];ref=json.loads(raw[20:20+jlen])
bones=copy.deepcopy(ref['nodes'][:20]); names=[b['name'] for b in bones]; parent={c:i for i,b in enumerate(bones) for c in b.get('children',[])}
world=[]
for i,b in enumerate(bones):
 world.append(np.array(b.get('translation',[0,0,0]),np.float32)+(world[parent[i]] if i in parent else 0))
B={n:world[i] for i,n in enumerate(names)}
def unit(a):
 a=np.array(a,float);return a/(np.linalg.norm(a) or 1)
def mix(a,b,t):return np.array(a)*(1-t)+np.array(b)*t
def srgb(c):return np.array([((x/255+.055)/1.055)**2.4 if x/255>.04045 else x/255/12.92 for x in c],float)
class Build:
 def __init__(self):self.p=[];self.n=[];self.c=[];self.j=[];self.w=[];self.uv=[];self.idx=[[],[]]
 def vert(self,p,n,c,b,uv=(0,0)):
  self.p.append(p);self.n.append(unit(n));self.c.append(c);items=list(b.items()) if isinstance(b,dict) else [(b,1)]
  items=sorted(items,key=lambda q:-q[1])[:4];s=sum(x[1] for x in items);joint=[names.index(x[0]) for x in items];weights=[round(x[1]/s*255) for x in items];weights[0]+=255-sum(weights)
  self.j.append(joint+[0]*(4-len(joint)));self.w.append(weights+[0]*(4-len(weights)));self.uv.append(uv);return len(self.p)-1
 def tri(self,a,b,c,mat=0):self.idx[mat].extend([a,b,c])
 def ell(self,center,r,col,b,n=14,m=8,axis=None,noise=0):
  center=np.array(center);basis=np.eye(3) if axis is None else basis_axis(axis)
  ids=[]
  for iy in range(m+1):
   phi=math.pi*iy/m
   for ix in range(n):
    a=2*math.pi*ix/n;d=np.array([math.sin(phi)*math.cos(a),math.cos(phi),math.sin(phi)*math.sin(a)])
    q=center+basis@(d*np.array(r));no=basis@(d/np.array(r));shade=1+noise*math.sin(3*a+5*phi)
    ids.append(self.vert(q,no,np.clip(np.array(col)*shade,0,1),b))
  for iy in range(m):
   for ix in range(n):
    a=ids[iy*n+ix];bb=ids[iy*n+(ix+1)%n];c=ids[(iy+1)*n+ix];d=ids[(iy+1)*n+(ix+1)%n]
    if iy>0:self.tri(a,bb,c)
    if iy<m-1:self.tri(bb,d,c)
 def tube(self,centers,radii,col,b,n=12,noise=.025):
  centers=np.array(centers);ids=[]
  for i,p in enumerate(centers):
   axis=centers[min(i+1,len(centers)-1)]-centers[max(i-1,0)];base=basis_axis(axis);r=radii[i];r=(r,r) if isinstance(r,(int,float)) else r
   for k in range(n):
    t=2*math.pi*k/n;rad=base[:,0]*math.cos(t)*r[0]+base[:,2]*math.sin(t)*r[1]
    normal=unit(base[:,0]*math.cos(t)/max(.001,r[0])+base[:,2]*math.sin(t)/max(.001,r[1]))
    cc=np.clip(np.array(col)*(1+noise*math.cos(3*t+i*.7)),0,1)
    weights=b(i/(len(centers)-1)) if callable(b) else b
    ids.append(self.vert(p+rad,normal,cc,weights))
  # basis columns (right, axis, depth); ring ordering leads outward for below->above.
  for i in range(len(centers)-1):
   for k in range(n):
    a=ids[i*n+k];b0=ids[i*n+(k+1)%n];c=ids[(i+1)*n+k];d=ids[(i+1)*n+(k+1)%n]
    self.tri(a,c,b0);self.tri(b0,c,d)
  for end in [0,len(centers)-1]:
   p=centers[end];normal=unit(centers[end]-centers[1 if end==0 else end-1]);ii=self.vert(p,normal,col,b(end/(len(centers)-1)) if callable(b) else b)
   for k in range(n):
    u=ids[end*n+k];v=ids[end*n+(k+1)%n]
    self.tri(ii,u,v) if end==0 else self.tri(ii,v,u)
def basis_axis(axis):
 y=unit(axis);x=unit(np.cross(y,[0,0,1])) if abs(y[2])<.95 else unit(np.cross(y,[0,1,0]));z=np.cross(x,y);return np.stack([x,y,z],axis=1)
def points(a,b,t):return mix(a,b,t)
def blend(a,b,t):return {a:1-t,b:t}
def build(name):
 H=name=='henrik';M=Build();skin=srgb((185,123,82) if H else (192,122,77)); hair=srgb((78,48,29) if H else (44,28,21)); hair2=srgb((126,84,45) if H else (77,48,29))
 shirt=srgb((47,64,55) if H else (218,201,170));pants=srgb((55,58,66) if H else (39,72,73));trim=srgb((108,122,103) if H else (45,99,102)); copper=srgb((152,94,53))
 # Continuous torso with waist, shoulder line and neckline. Cross-section width/depth in canonical metres.
 torso=[(.99,.168,.117),(1.015,.169,.118),(1.05,.157,.109),(1.17,.169,.115),(1.30,.189,.132),(1.43,.213,.13),(1.50,.209,.103),(1.555,.136,.082),(1.585,.067,.053)] if H else [(.99,.147,.102),(1.015,.148,.104),(1.05,.135,.091),(1.17,.147,.10),(1.30,.163,.11),(1.43,.187,.11),(1.50,.18,.091),(1.555,.117,.072),(1.585,.062,.047)]
 M.tube([(0,y,0) for y,w,d in torso],[(w,d) for y,w,d in torso],shirt,lambda t:blend('root','chest',min(1,max(0,(t-.15)/.60))),24)
 # neck and rim of top, subtle trim
 M.tube([(0,1.52,0),(0,1.61,0),(0,1.66,0)],[(.055,.052),(.056,.05),(.06,.049)],skin,lambda t:blend('neck','head',t*.55),18)
 M.tube([(0,1.562,0),(0,1.577,0),(0,1.585,0)],[(.084,.064),(.076,.060),(.068,.056)],trim,'chest',22)
 if H:
  # muted henley placket and buttons
  M.ell((0,1.487,.113),(.017,.07,.006),trim,'chest',12,6)
  for y in [1.50,1.46,1.422]:M.ell((0,y,.126),(.007,.007,.004),srgb((168,139,92)),'chest',10,5)
 else:
  M.tube([(0,1.550,0),(0,1.557,0)],[(.099,.074),(.094,.071)],copper,'chest',22)
 # pelvis, legs and ankles, arms with segmented blended skin joints
 M.ell((0,.948,0),(.166 if H else .145,.11,.11 if H else .095),pants,'root',24,10)
 for side in ['R','L']:
  s=1 if side=='R' else -1
  sh,el,wr,hd=[B[a+'_'+side] for a in ['sh','el','wr','hd']]
  hip,knee,ankle,toe=[B[a+'_'+side] for a in ['hip','knee','ankle','toe']]
  uj,ej,wj,hj=[a+'_'+side for a in ['sh','el','wr','hd']]
  hjp,kj,aj,tj=[a+'_'+side for a in ['hip','knee','ankle','toe']]
  M.ell(mix(sh,el,.075),(.098 if H else .079,.118,.098 if H else .076),shirt,uj,16,8,axis=el-sh)
  end=.46 if H else .40
  M.tube([mix(sh,el,t) for t in [0,.16,.34,end]],[(.087 if H else .070),(.088 if H else .071),(.084 if H else .068),(.078 if H else .063)],shirt,uj,16)
  M.tube([mix(sh,el,t) for t in [end-.035,end,end+.025]],[.082 if H else .067,.082 if H else .067,.078 if H else .063],trim if not H else shirt,uj,16)
  M.tube([mix(sh,el,t) for t in [end,.60,.83,1]],[(.069 if H else .056),(.073 if H else .058),(.058 if H else .048),(.047 if H else .041)],skin,lambda t:blend(uj,ej,max(0,(t-.72)/.28)),18)
  M.tube([mix(el,wr,t) for t in [0,.18,.44,.72,1]],[(.047 if H else .041),(.063 if H else .052),(.055 if H else .047),(.041 if H else .035),(.028 if H else .026)],skin,lambda t:blend(ej,wj,max(0,(t-.8)/.2)),18)
  direction=unit(hd-wr);M.ell(mix(wr,hd,.70),(.034 if H else .031,.06,.021),skin,wj,16,8,axis=direction)
  # palm/fingers together articulated, thumb slightly separate; align knuckle with hd.
  lateral=unit(np.cross(direction,[0,0,1]))
  for k in range(4):
   start=hd+lateral*((k-1.5)*.014);endp=start+direction*(.043-.004*abs(k-1.5))
   M.tube([start,endp-direction*.008,endp],[.0085,.0078,.0045],skin,hj,8)
  M.ell(hd-direction*.028-lateral*.032, (.012,.029,.012),skin,wj,10,6,axis=direction-lateral*.8)
  # garment tubes: wide shorts or cropped soft trousers 
  if H:
   M.tube([mix(hip,knee,t) for t in [-.12,.08,.42,.76,.9]],[(.094,.109),(.102,.102),(.100,.101),(.094,.091),(.091,.090)],pants,hjp,18)
   M.tube([mix(hip,knee,t) for t in [.86,.90,.93]],[.093,.091,.088],pants,hjp,18)
   M.tube([mix(hip,knee,t) for t in [.89,.96,1]],[.071,.064,.06],skin,lambda t:blend(hjp,kj,t),16)
   M.tube([mix(knee,ankle,t) for t in [0,.2,.39,.66,1]],[.061,.079,.077,.055,.034],skin,lambda t:blend(kj,aj,max(0,(t-.8)/.2)),18)
  else:
   M.tube([mix(hip,knee,t) for t in [-.10,.10,.38,.72,1]],[.087,.097,.100,.092,.075],pants,lambda t:blend(hjp,kj,max(0,(t-.75)/.25)),18)
   M.tube([mix(knee,ankle,t) for t in [0,.25,.5,.68,.73]],[.075,.085,.077,.065,.060],pants,kj,18)
   M.tube([mix(knee,ankle,t) for t in [.72,.85,1]],[.047,.04,.031],skin,lambda t:blend(kj,aj,t),16)
  M.ell((ankle+toe)/2+np.array([0,-.013,.018]),(.052 if H else .047,.047,.115),skin,aj,18,8)
  M.ell(toe+np.array([0,-.003,.018]),(.052 if H else .046,.027,.047),skin,tj,16,6)
 # Head: front-project illustration UV, face oval only, rear/ear geometry remains sculpted.
 # axes: angle 0 at front; source frontal approval portrait sampled into cropped atlas.
 rings=[(1.59,.036,.048,-.008),(1.62,.060,.064,.001),(1.655,.079,.080,.003),(1.70,.083,.086,.005),(1.74,.083,.086,.004),(1.78,.082,.080,0),(1.82,.070,.069,-.007),(1.855,.032,.036,-.006),(1.87,.002,.003,-.006)]
 if not H:rings=[(y,w*.95,d*.94,z) for y,w,d,z in rings]
 n=36;ids=[]
 for ri,(y,rx,rz,zc) in enumerate(rings):
  for k in range(n):
   a=2*math.pi*k/n;x=rx*math.sin(a);z=zc+rz*math.cos(a)
   if math.cos(a)>.85 and y in [1.655,1.70,1.74]:z+=.022*math.exp(-(x/.021)**2)*(1 if y==1.70 else .45)
   # UV projected front with coordinate match to image crop (v down in glTF; use Image top)
   u=.5+x/.185;v=(1.845-y)/.265
   no=unit([math.sin(a)/max(.001,rx), ((y-1.73)/.15)*8,math.cos(a)/max(.001,rz)])
   ids.append(M.vert((x,y,z),no,skin,'head',(u,v)))
 for ri in range(len(rings)-1):
  for k in range(n):
   a=ids[ri*n+k];b=ids[ri*n+(k+1)%n];c=ids[(ri+1)*n+k];d=ids[(ri+1)*n+(k+1)%n];angle=(k+.5)*2*math.pi/n;mat=1 if math.cos(angle)>.23 and ri<7 else 0
   M.tri(a,b,c,mat);M.tri(b,d,c,mat)
 for s in [-1,1]:
  M.ell((s*.083,1.705,-.001),(.014,.032,.017),skin,'head',12,8)
 # Sculpted scalp cap and hair locks, hairline leaves face texture visible.
 # back hair and side locks, away from face
 M.ell((0,1.802,-.028),(.084,.085,.079),hair,'head',24,12)
 random.seed(21 if H else 44)
 if H:
  # long wavy hair swept back from central part, tied half-up
  for s in [-1,1]:
   for i in range(8):
    a=.023*i
    ps=[(s*(.012+a*.22),1.857-a*.10,.044-a*.28),(s*(.061+a*.11),1.832-a*.17,.045-a*.42),(s*(.09+a*.03),1.785-a*.15,-.002-a*.2),(s*(.086+a*.04),1.716-a*.20,-.041-a*.14),(s*(.051+a*.16),1.656-a*.13,-.062-a*.12)]
    M.tube(ps,[.010,.017,.018,.016,.006],hair2 if i%3==0 else hair,'head',9,.08)
   for i in range(6):
    ps=[(s*(.04+i*.007),1.808,-.070),(s*(.072+i*.003),1.747,-.077),(s*(.055+i*.009),1.684,-.085),(s*(.064+i*.007),1.625,-.047),(s*(.043+i*.009),1.603,-.036)]
    M.tube(ps,[.008,.015,.017,.011,.003],hair2 if i%3==0 else hair,'head',9,.1)
  M.ell((0,1.805,-.105),(.046,.044,.036),hair,'head',14,8)
 else:
  # short curly cap and low tied bundle
  for i in range(28):
   a=2*math.pi*i/28;rr=.066+random.random()*.018;y=1.81+random.random()*.048;z=-.012+rr*math.cos(a)
   if z>.035:y=max(y,1.83)
   x=rr*math.sin(a)
   ps=[(x+.01*math.sin(k*.9+a),y+.009*math.cos(k*.9+a),z+.009*math.sin(k*.9+a)) for k in range(6)]
   M.tube(ps,[.007,.014,.017,.016,.012,.006],hair2 if i%4==0 else hair,'head',9,.07)
  M.ell((0,1.73,-.106),(.055,.042,.044),hair,'head',18,10)
  for s in [-1,1]:
   for i in range(4):
    M.ell((s*(.073+i*.003),1.789-i*.011,-.01+i*.011),(.02,.022,.021),hair,'head',12,6)
 # create front face texture from approved frontal art; map ellipse, feather seam into sampled skin.
 source=Image.open(Path(args.sheets)/(name+'.png')).convert('RGB')
 box=(208,137,281,222) if H else (208,137,278,218)
 crop=source.crop(box).resize((256,256),Image.Resampling.LANCZOS)
 ar=np.array(crop,dtype=float);yy,xx=np.mgrid[0:256,0:256];u=(xx-127.5)/127.5;v=(yy-127.5)/127.5
 # edge fade avoids parchment/hair outside natural facial silhouette. hair geometry separate.
 ellipse=(u/.78)**2+((v+.04)/.96)**2;alpha=np.clip((1.0-ellipse)/.32,0,1)[...,None]
 sk=np.array((185,123,82) if H else (192,122,77),float)
 ar=np.clip(ar*alpha+sk*(1-alpha),0,255).astype('uint8');im=Image.fromarray(ar)
 bio=io.BytesIO();im.save(bio,format='JPEG',quality=92,optimize=True)
 return M,bio.getvalue()
def export(name,M,tex):
 # Correct outward primitive winding using geometric normal vs summed vertex normal (also helps ring topology).
 P=np.array(M.p,dtype=np.float32);N=np.array(M.n,dtype=np.float32)
 for idx in M.idx:
  for i in range(0,len(idx),3):
   a,b,c=idx[i:i+3]
   if np.dot(np.cross(P[b]-P[a],P[c]-P[a]),N[a]+N[b]+N[c])<0:idx[i+1],idx[i+2]=idx[i+2],idx[i+1]
 blob=bytearray();views=[];acc=[]
 def add(data,target=None):
  while len(blob)%4:blob.append(0)
  off=len(blob);blob.extend(data);v={'buffer':0,'byteOffset':off,'byteLength':len(data)}
  if target:v['target']=target
  views.append(v);return len(views)-1
 def accessor(a,ct,typ,target=None,norm=False,limits=False):
  v=add(a.tobytes(),target);r={'bufferView':v,'componentType':ct,'count':len(a),'type':typ}
  if norm:r['normalized']=True
  if limits:r['min']=a.min(axis=0).tolist();r['max']=a.max(axis=0).tolist()
  acc.append(r);return len(acc)-1
 pos=accessor(P,5126,'VEC3',34962,limits=True);nor=accessor(N,5126,'VEC3',34962)
 col=accessor(np.clip(np.array(M.c)*255,0,255).astype('uint8'),5121,'VEC3',34962,True)
 joints=accessor(np.array(M.j,np.uint8),5121,'VEC4',34962);weights=accessor(np.array(M.w,np.uint8),5121,'VEC4',34962,True)
 uv=accessor(np.array(M.uv,np.float32),5126,'VEC2',34962)
 # textured face needs white vertices, omit color on material slot 1
 attr={'POSITION':pos,'NORMAL':nor,'JOINTS_0':joints,'WEIGHTS_0':weights,'TEXCOORD_0':uv}
 prim=[]
 for k,idx in enumerate(M.idx):
  index=accessor(np.array(idx,np.uint16),5123,'SCALAR',34963);pr={'attributes':dict(attr),'indices':index,'material':k}
  if k==0:pr['attributes']['COLOR_0']=col
  prim.append(pr)
 ib=[]
 for p in world:
  m=np.eye(4,dtype=np.float32);m[:3,3]=-p;ib.append(m.T.flatten())
 ibi=accessor(np.array(ib,np.float32),5126,'MAT4')
 image=add(tex)
 nodes=copy.deepcopy(bones)+[{'name':name+'_skin','mesh':0,'skin':0}]
 j={'asset':{'version':'2.0','generator':'Aufguss Studio R3 original procedural approved concept','copyright':'Michael Wartmann – all rights reserved'},'scene':0,'scenes':[{'nodes':[0,20]}],
 'nodes':nodes,'meshes':[{'name':name,'primitives':prim}],'skins':[{'inverseBindMatrices':ibi,'skeleton':0,'joints':list(range(20))}],
 'materials':[{'name':'Sculpted skin and cloth','pbrMetallicRoughness':{'metallicFactor':0,'roughnessFactor':.92}},{'name':'Approved face projection','pbrMetallicRoughness':{'baseColorTexture':{'index':0},'metallicFactor':0,'roughnessFactor':.88}}],
 'images':[{'bufferView':image,'mimeType':'image/jpeg'}],'textures':[{'source':0,'sampler':0}],'samplers':[{'magFilter':9729,'minFilter':9729,'wrapS':33071,'wrapT':33071}],
 'buffers':[{'byteLength':len(blob)}],'bufferViews':views,'accessors':acc}
 js=json.dumps(j,separators=(',',':')).encode();js+=b' ' *((-len(js))%4);blob+=b'\0' *((-len(blob))%4)
 data=struct.pack('<4sII',b'glTF',2,12+8+len(js)+8+len(blob))+struct.pack('<I4s',len(js),b'JSON')+js+struct.pack('<I4s',len(blob),b'BIN\0')+blob
 (out/(name+'.glb')).write_bytes(data);print(name,len(P),'vertices',sum(len(i) for i in M.idx)//3,'triangles',len(data),'bytes')
for name in ['henrik','thiago']:
 M,tex=build(name);export(name,M,tex)
