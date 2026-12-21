# Join the 9 anime shots into one ~30 s film (no music), short crossfades, Dice Cards logo over the last shot.
# usage: python3 build.py <folder with the downloaded hf_*.mp4>
import sys, os, glob, subprocess
D = sys.argv[1]
ORDER = ['9bcd6c24', 'cf3a61ca', '6cb2e398', 'bc2a70a1', '2ccf07d6', 'a8e3bee8', '43372f0d', '95502b41', '7529e34f']
W, H, FPS, XF = 1280, 720, 30, 0.25
LOGO = '/home/claude/dice-cards/dev/art/logo_dragon.png'
os.makedirs('/home/claude/t/anime/n', exist_ok=True)
segs = []
for i, k in enumerate(ORDER):
    src = [f for f in glob.glob(os.path.join(D, '*.mp4')) if k in f]
    if not src: sys.exit('missing ' + k)
    out = '/home/claude/t/anime/n/s%d.mp4' % i
    subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', src[0], '-an', '-vf',
                    'scale=%d:%d:flags=lanczos,fps=%d,format=yuv420p' % (W, H, FPS),
                    '-c:v', 'libx264', '-preset', 'veryfast', '-crf', '16', out + '.tmp.mp4'], check=True)
    os.replace(out + '.tmp.mp4', out)
    d = float(subprocess.run(['ffprobe', '-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', out],
                             capture_output=True, text=True).stdout)
    segs.append((out, d))
# xfade chain
inp = []; [inp.extend(['-i', s]) for s, _ in segs]
inp += ['-loop', '1', '-i', LOGO]
f = []; last = '[0:v]'; t = segs[0][1]
for i in range(1, len(segs)):
    off = t - XF
    lab = '[x%d]' % i
    f.append('%s[%d:v]xfade=transition=fade:duration=%s:offset=%.3f%s' % (last, i, XF, off, lab))
    last = lab; t = off + segs[i][1]
total = t
ls = total - segs[-1][1] + 0.9  # logo appears 0.9 s into the last shot
n = len(segs)
f.append('[%d:v]scale=640:-1,format=rgba,fade=t=in:st=%.3f:d=0.6:alpha=1[lg]' % (n, ls))
f.append('%s[lg]overlay=(W-w)/2:40:enable=\'gte(t,%.3f)\':shortest=1,fade=t=in:st=0:d=0.4,fade=t=out:st=%.3f:d=0.5[v]' % (last, ls, total - 0.5))
out = '/home/claude/t/anime/Dice Cards anime short.mp4'
subprocess.run(['ffmpeg', '-v', 'error', '-y'] + inp + ['-filter_complex', ';'.join(f), '-map', '[v]', '-t', '%.3f' % total,
                '-c:v', 'libx264', '-preset', 'medium', '-crf', '18', '-pix_fmt', 'yuv420p', '-movflags', '+faststart', out + '.tmp.mp4'], check=True)
os.replace(out + '.tmp.mp4', out)
print('total %.2f s' % total)
