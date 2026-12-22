from PIL import Image
import numpy as np
from scipy.ndimage import map_coordinates
a=np.random.default_rng(129771)
h=w=768
y,x=np.mgrid[0:h,0:w].astype('float32')
f=np.zeros_like(x)
for level in range(7):
 n=6*2**level
 f+=map_coordinates(a.normal(size=(n,n)),(y*n/h,x*n/w),order=3,mode='grid-wrap')*.58**level
c=(126+f*45).clip(0,255).astype('uint8')
Image.fromarray(c).save('game/assets/wind.webp','webp',quality=95,method=5)

