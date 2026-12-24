import cv2, numpy as np, subprocess, sys
src, dst = sys.argv[1], sys.argv[2]
W,H=1080,1920
# (quadro_ini, quadro_fim, y0, y1, x0, x1)
zonas=[(681,763,1310,1565,40,1040),(763,849,1150,1565,90,1000)]
r=subprocess.Popen(['ffmpeg','-loglevel','error','-i',src,'-f','rawvideo','-pix_fmt','bgr24','-'],stdout=subprocess.PIPE)
w=subprocess.Popen(['ffmpeg','-loglevel','error','-y','-f','rawvideo','-pix_fmt','bgr24','-s',f'{W}x{H}','-r','30','-i','-','-c:v','libx264','-crf','14','-preset','medium','-pix_fmt','yuv420p',dst],stdin=subprocess.PIPE)
k=cv2.getStructuringElement(cv2.MORPH_ELLIPSE,(17,17)); d=cv2.getStructuringElement(cv2.MORPH_ELLIPSE,(15,15))
i=0
while True:
    b=r.stdout.read(W*H*3)
    if len(b)<W*H*3: break
    f=np.frombuffer(b,np.uint8).reshape(H,W,3).copy()
    for a,c,y0,y1,x0,x1 in zonas:
        if a<=i<c:
            reg=f[y0:y1,x0:x1]
            g=cv2.cvtColor(reg,cv2.COLOR_BGR2GRAY)
            th=cv2.morphologyEx(g,cv2.MORPH_TOPHAT,k)
            m=((th>30)&(g>140)).astype(np.uint8)*255
            B,G,R=cv2.split(reg); m|=((R>170)&(G<90)&(B<100)).astype(np.uint8)*255
            m=cv2.dilate(m,d)
            f[y0:y1,x0:x1]=cv2.inpaint(reg,m,13,cv2.INPAINT_TELEA)
    w.stdin.write(f.tobytes()); i+=1
w.stdin.close(); w.wait(); print(i)
