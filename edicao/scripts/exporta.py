"""Exporta o vídeo final de uma versão sem mudar a cor do vídeo original.

1. Remotion renderiza só as camadas (legendas e ilustrações) em PNG transparente.
2. Remotion renderiza só o áudio (voz cortada + efeito de subida + musiquinha).
3. ffmpeg corta o vídeo original e aplica o zoom; os pixels sem nada por cima não passam
   por nenhuma conversão de cor (só pela compressão final em H.264).
4. ffmpeg cola as camadas por cima e junta o áudio.

Uso (na raiz do projeto): python3 edicao/scripts/exporta.py <video> <versao>   (ex.: video2 completa)
"""
import json, os, shutil, subprocess, sys

video, v = sys.argv[1], sys.argv[2]
RAIZ = "/home/user/andresantis/"
COMP = {("video1", "curta"): "Video1-Curta", ("video1", "completa"): "Video1-Completa", ("video2", "completa"): "Video2", ("video3", "completa"): "Video3", ("video4", "completa"): "Video4", ("video5", "completa"): "Video5", ("video6", "completa"): "Video6", ("video7", "completa"): "Video7", ("video8", "completa"): "Video8", ("video13", "completa"): "Video13", ("video15", "completa"): "Video15", ("video16", "completa"): "Video16", ("video17", "completa"): "Video17", ("video18", "completa"): "Video18", ("video19", "completa"): "Video19", ("video20", "completa"): "Video20", ("video21", "completa"): "Video21", ("video22", "completa"): "Video22", ("video23", "completa"): "Video23", ("video24", "completa"): "Video24", ("video25", "completa"): "Video25", ("video26", "completa"): "Video26", ("video27", "completa"): "Video27", ("video28", "completa"): "Video28", ("video29", "completa"): "Video29", ("video30", "completa"): "Video30", ("video31", "completa"): "Video31", ("video32", "completa"): "Video32", ("video32b", "completa"): "Video32b", ("video33", "completa"): "Video33", ("video34", "completa"): "Video34", ("video35", "completa"): "Video35", ("video36", "completa"): "Video36", ("video37", "completa"): "Video37", ("video38", "completa"): "Video38", ("video39", "completa"): "Video39", ("video40", "completa"): "Video40", ("video41", "completa"): "Video41", ("video42", "completa"): "Video42", ("video43", "completa"): "Video43", ("video44", "completa"): "Video44", ("video44b", "completa"): "Video44b", ("video45", "completa"): "Video45", ("video45b", "completa"): "Video45b", ("video46", "completa"): "Video46"}.get((video, v)) or "Corte" + v[len("corte"):]
REUNIOES = ("video18", "video19", "video20")
PROPS = (lambda modo: {"versao": v, "modo": modo}) if video == "video1" else (lambda modo: {"id": v, "modo": modo}) if v.startswith("corte") else (lambda modo: {"id": video, "modo": modo}) if video in REUNIOES else (lambda modo: {"modo": modo})
COM_ZOOM = json.load(open(RAIZ + f"edicao/{video}/config.json")).get("zoom", True)
# Close opcional (config "close"): trechos que começam a partir de um quadro do original ganham zoom maior, igual ao Video.tsx.
CLOSE = json.load(open(RAIZ + f"edicao/{video}/config.json")).get("close")
def crop_close(c):
    s, (ox, oy) = c["escala"], c["origem"]
    w, h = round(1080 / s / 2) * 2, round(1920 / s / 2) * 2
    return f"crop={w}:{h}:{round(ox - ox / s)}:{round(oy - oy / s)},scale=1080:1920:flags=lanczos"
# Zoom de corte opcional (config "zooms"): trechos que começam dentro de [de, ate) (segundos do original) ganham zoom, igual ao Video.tsx.
ZOOMS = json.load(open(RAIZ + f"edicao/{video}/config.json")).get("zooms", [])
# Tela dividida opcional (config "divididas", estilo da Ref 8): nos trechos que começam dentro de [de, ate), a metade de baixo
# mostra a faixa y..y+960 do vídeo (rosto ou tela, sem encolher) e a metade de cima fica para o cartão das camadas.
DIVIDIDAS = json.load(open(RAIZ + f"edicao/{video}/config.json")).get("divididas", [])
NAVEGADOR = "/opt/pw-browsers/chromium_headless_shell-1243/chrome-headless-shell-linux64/chrome-headless-shell"
CAMADAS = RAIZ + f"out/camadas-{video}-{v}/"
AUDIO = RAIZ + f"out/audio-{video}-{v}.wav"
SAIDA = RAIZ + f"out/{video}-{v}.mp4"
ZOOM_CROP = "crop=982:1746:44:69,scale=1080:1920:flags=lanczos"  # zoom 1,1x com origem em (480, 760), igual ao Camera.tsx

remotion = ["npx", "remotion", "render", COMP, "--browser-executable=" + NAVEGADOR, "--log=error"]
so_montagem = "--so-montagem" in sys.argv  # reaproveita camadas e áudio já renderizados
refaz_audio = "--refaz-audio" in sys.argv  # com --so-montagem: reaproveita as camadas, mas refaz o áudio
if not so_montagem and os.path.isdir(CAMADAS): shutil.rmtree(CAMADAS)
if not so_montagem: subprocess.run(remotion + [CAMADAS, "--sequence", "--image-format=png", "--concurrency=4", "--image-sequence-pattern=q[frame].[ext]",
                           "--props=" + json.dumps(PROPS("camadas"))], check=True, cwd=RAIZ)
if not so_montagem or refaz_audio: subprocess.run(remotion + [AUDIO, "--codec=wav", "--props=" + json.dumps(PROPS("previa"))], check=True, cwd=RAIZ)

linha = json.load(open(RAIZ + (f"src/reunioes/linha-{video}.json" if video in REUNIOES else f"src/{'cortes' if v.startswith('corte') else video}/linha-{v}.json")))
pngs = sorted(f for f in os.listdir(CAMADAS) if f.endswith(".png"))
total = len(pngs)
LOG = os.environ.get("NIVEL_LOG", "error")
# 1) Cada trecho vira um arquivo intermediário SEM PERDA (x264 lossless em yuv420p: mesmos pixels do original).
#    Abrir o mesmo arquivo muitas vezes num só comando do ffmpeg se mostrou instável (parava no meio).
TRECHOS = RAIZ + f"out/.trechos-{video}-{v}/"
if os.path.isdir(TRECHOS): shutil.rmtree(TRECHOS)
os.makedirs(TRECHOS)
lista = []
for i, (a, b) in enumerate(linha["trechos"]):
    ss = round(max(0, a / 30 - 2), 3)
    zoom = "," + ZOOM_CROP if COM_ZOOM and i % 2 else ""
    if CLOSE and a >= CLOSE["desde_quadro_original"]: zoom = "," + crop_close(CLOSE)
    for z in ZOOMS:
        if z["de"] <= a / 30 < z["ate"]: zoom = "," + crop_close(z)
    for d in DIVIDIDAS:
        if d["de"] <= a / 30 < d["ate"]: zoom = f",crop=1080:960:0:{d['y']},pad=1080:1920:0:960:black"
    arq = TRECHOS + f"{i:03d}.mkv"
    subprocess.run(["ffmpeg", "-v", LOG, "-y", "-ss", f"{ss:.3f}", "-i", RAIZ + f"public/editar/{video}.mp4", "-an",
                    "-vf", f"trim=start={(a - 0.5) / 30 - ss:.4f}:end={(b - 0.5) / 30 - ss:.4f},setpts=PTS-STARTPTS{zoom}",
                    "-c:v", "libx264", "-qp", "0", "-preset", "ultrafast", "-pix_fmt", "yuv420p", arq], check=True)
    lista.append(f"file '{arq}'")
open(TRECHOS + "lista.txt", "w").write("\n".join(lista) + "\n")
segura = total - linha["duracaoQuadros"]
# Quadros totalmente opacos (telas cheias) saem do Remotion sem canal de transparência;
# padroniza tudo em RGBA, senão o ffmpeg se perde quando o formato muda no meio da sequência.
from PIL import Image
for f in pngs:
    im = Image.open(CAMADAS + f)
    if im.mode != "RGBA": im.convert("RGBA").save(CAMADAS + f)
digitos = len(pngs[0]) - len("q") - len(".png")
padrao = CAMADAS + f"q%0{digitos}d.png"
# 2) Emenda os trechos, segura o último quadro no fim, cola as camadas por cima e junta o áudio.
#    settb/setpts=N: cada quadro cai exatamente na grade de 1/30 s.
filtro = (f"[0:v]settb=1/30,setpts=N,tpad=stop_mode=clone:stop={segura}[base];"
          "[1:v]settb=1/30,setpts=N[camadas];[base][camadas]overlay=format=yuv420:eof_action=pass,format=yuv420p[out]")
subprocess.run(["ffmpeg", "-v", LOG, "-y", "-f", "concat", "-safe", "0", "-i", TRECHOS + "lista.txt",
                "-framerate", "30", "-start_number", "0", "-i", padrao, "-i", AUDIO,
                "-filter_complex", filtro, "-map", "[out]", "-map", "2:a",
                "-fps_mode", "cfr", "-r", "30", "-c:v", "libx264", "-crf", os.environ.get("CRF", "14"), "-preset", "slow", "-pix_fmt", "yuv420p",
                "-color_primaries", "bt709", "-color_trc", "bt709", "-colorspace", "bt709", "-color_range", "tv",
                "-c:a", "aac", "-b:a", "192k", "-frames:v", str(total), "-movflags", "+faststart", SAIDA], check=True)
shutil.rmtree(TRECHOS)
print("pronto:", SAIDA, total, "quadros")
