from PIL import Image
from scipy.ndimage import gaussian_filter as blur
import numpy as np
for name,width,scale,cont in [('atlas',2400,102400/2400,85),('base',1728,2,12)]:
 h=np.fromfile('tmp/'+name+'.f32','<f4').reshape(-1,width)
 smooth=blur(h,1.3)
 y,x=np.gradient(smooth,scale)
 slope=(x*x+y*y)**.5
 lit=((x+.78*y+.66)/(1.44*np.sqrt(1+slope**2)))
 accent=(smooth-blur(h,8.5))/scale
 shade=(lit-.45)*.61+np.clip(accent,-1,1)*.11
 value=(smooth/cont)%1
 outline=np.clip(1-np.minimum(value,1-value)/.105,0,1)*np.clip(slope*4,0,1)
 rng=np.random.default_rng(345)
 noise=rng.normal(0,1,h.shape).astype('float32')
 palette=np.array([[29,52,54],[52,76,73],[69,91,84],[119,113,86],[172,149,106],[202,187,151]])
 l=[-34,0,1.3*cont,2.6*cont,4.5*cont,6.4*cont]
 rgb=[]
 for j in range(3):
  bands=np.interp(smooth,l,palette[:,j])
  bands=bands*(1+shade)-outline*13+noise*2.8
  rgb.append(np.uint8(bands.clip(0,255)))
 im=Image.fromarray(np.stack(rgb,axis=2))
 im.save('game/assets/'+name+'.webp',quality=91,method=5)
 im.thumbnail((590,385));im.save('tmp/topo-'+name+'.jpg')

