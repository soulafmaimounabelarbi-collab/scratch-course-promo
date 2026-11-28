import os
import math
import subprocess
import numpy as np
import cv2
from PIL import Image, ImageDraw, ImageFont
import imageio_ffmpeg
import arabic_reshaper
from bidi.algorithm import get_display

# Helper to shape Arabic text for Pillow
def ar(text):
    if not text:
        return ""
    reshaped = arabic_reshaper.reshape(text)
    return get_display(reshaped)

# Get FFMPEG executable
FFMPEG_PATH = imageio_ffmpeg.get_ffmpeg_exe()

# Font paths
FONT_PATH = "C:/Windows/Fonts/arial.ttf"
FONT_BOLD_PATH = "C:/Windows/Fonts/arialbd.ttf"
if not os.path.exists(FONT_BOLD_PATH):
    FONT_BOLD_PATH = FONT_PATH

FONT_TITLE = ImageFont.truetype(FONT_BOLD_PATH, 42)
FONT_SUBTITLE = ImageFont.truetype(FONT_BOLD_PATH, 28)
FONT_BADGE = ImageFont.truetype(FONT_BOLD_PATH, 24)
FONT_DIGITAL = ImageFont.truetype(FONT_BOLD_PATH, 54)
FONT_CARD = ImageFont.truetype(FONT_BOLD_PATH, 32)
FONT_TINY = ImageFont.truetype(FONT_PATH, 20)

# Scene Definitions matching audio
SCENES = [
    {
        "id": 0,
        "audio_path": "assets/audio/scene1.mp3",
        "img_path": "assets/scene1.jpg",
        "subtitle": "طِفْلُكَ يَقْضِي خَمْسَ سَاعَاتٍ أَمَامَ الشَّاشَة... فَمَاذَا يَخْرُجُ بَعْدَهَا؟",
        "title": "٥ ساعات.. وماذا بعد؟",
        "desc": "طفلك يقضي وقته أمام الشاشة.. حان وقت تحويله لصانع!",
        "accent": (255, 59, 48), # Red
        "pause": 0.8
    },
    {
        "id": 1,
        "audio_path": "assets/audio/scene2.mp3",
        "img_path": "assets/scene2.jpg",
        "subtitle": "نُحَاوِلُ تَقْلِيلَ الْوَقْتِ فَيَحْزَن، وَنَتْرُكُهُ فَنَقْلَق! وَالْمُشْكِلَةُ لَيْسَتْ فِي الشَّاشَة، بَلْ فِي طَرِيقَةِ اسْتِخْدَامِهَا.",
        "title": "المشكلة ليست في الشاشة..",
        "desc": "بل في طريقة استخدامها! من استهلاك الألعاب إلى صناعتها",
        "accent": (255, 122, 0), # Orange
        "pause": 0.8
    },
    {
        "id": 2,
        "audio_path": "assets/audio/scene3.mp3",
        "img_path": "assets/scene3.jpg",
        "subtitle": "مَاذَا لَوِ انْتَقَلَ طِفْلُكَ مِنَ اللَّعِبِ بِالأَلْعَاب... إِلَى صِنَاعَتِهَا؟ مَعَ سْكْرَاتْش، يُصْبِحُ وَقْتُ الشَّاشَةِ وَقْتَ إِبْدَاع!",
        "title": "من لاعب.. إلى صانع 🚀",
        "desc": "مع لغة سكراتش: طفلك يصنع ألعابه بنفسه ويبرمج خياله بحرية",
        "accent": (0, 180, 216), # Blue
        "pause": 0.8
    },
    {
        "id": 3,
        "audio_path": "assets/audio/scene4.mp3",
        "img_path": "assets/scene4.jpg",
        "subtitle": "بِكُتَلٍ مُلَوَّنَةٍ بَسِيطَة، يُنَمِّي طِفْلُكَ تَفْكِيرَهُ الْمَنْطِقِي، وَيُتْقِنُ حَلَّ الْمُشْكِلاَت، وَيَبْتَكِرُ أَلْعَابَهُ التَّفَاعُلِيَّة، وَيُطْلِقُ خَيَالَهُ الْبَرْمَجِي!",
        "title": "ماذا يتعلم طفلك في الدورة؟",
        "desc": "تنمية التفكير • حل المشكلات • ابتكار الألعاب • تطوير الإبداع",
        "accent": (59, 130, 246), # Indigo
        "pause": 0.8
    },
    {
        "id": 4,
        "audio_path": "assets/audio/scene5.mp3",
        "img_path": "assets/scene5.jpg",
        "subtitle": "فِي مَدْرَسَةِ النُّور، بِيئَةٌ تَفَاعُلِيَّةٌ آمِنَة، وَإِشْرَافٌ تَرْبَوِيٌّ وَتَقْنِيٌّ مُتَمَيِّز، وَتَطْبِيقٌ عَمَلِيٌّ فِي كُلِّ جَلْسَة. وَتَخَيَّلْ لَحْظَةً يَقُولُ لَكَ فِيهَا طِفْلُكَ: هَذِهِ لُعْبَتِي أَنَا!",
        "title": "«تخيّل لحظة يقول لك فيها طفلك: هذه لعبتي أنا!» 🌟",
        "desc": "مدرسة النور - حيث نصنع المبتكرين الصغار بخطوات عملية واثقة",
        "accent": (16, 185, 129), # Emerald Green
        "pause": 1.0
    },
    {
        "id": 5,
        "audio_path": "assets/audio/scene6.mp3",
        "img_path": "assets/scene6.jpg",
        "subtitle": "الْمَقَاعِدُ مَحْدُودَة! سَجِّلُوا طِفْلَكُمُ الآن فِي دَوْرَةِ سْكْرَاتْش لِلصِّغَار بِمَدْرَسَةِ النُّور، وَتَوَاصَلُوا مَعَنَا عَبْرَ الأَرْقَامِ الظَّاهِرَةِ أَمَامَكُمْ... مَدْرَسَةُ النُّور، حَيْثُ يُبْدِعُ أَطْفَالُنَا!",
        "title": "سجّلوا طفلكم الآن في دورة سكراتش",
        "desc": "0699686648  •  0699702242   |   مدرسة النور",
        "accent": (255, 122, 0), # Orange
        "pause": 1.5
    }
]

def get_audio_duration(file_path):
    cmd = [
        FFMPEG_PATH, "-i", file_path,
        "-f", "null", "-"
    ]
    res = subprocess.run(cmd, stderr=subprocess.PIPE, text=True, errors="ignore")
    for line in res.stderr.splitlines():
        if "Duration:" in line:
            # Duration: 00:00:06.46
            part = line.split("Duration:")[1].split(",")[0].strip()
            h, m, s = part.split(":")
            return float(h)*3600 + float(m)*60 + float(s)
    return 8.0

print("Measuring exact audio durations...")
for sc in SCENES:
    sc["audio_dur"] = get_audio_duration(sc["audio_path"])
    sc["duration"] = sc["audio_dur"] + sc["pause"]
    print(f"Scene {sc['id']+1}: audio={sc['audio_dur']:.2f}s, total={sc['duration']:.2f}s")

# Build master audio using ffmpeg concat
print("Creating synchronized master audio track...")
filter_parts = []
inputs = []
for i, sc in enumerate(SCENES):
    inputs.extend(["-i", sc["audio_path"]])
    # pad each audio with pause silence
    filter_parts.append(f"[{i}:a]apad=pad_dur={sc['pause']}[a{i}];")

concat_chain = "".join([f"[a{i}]" for i in range(len(SCENES))]) + f"concat=n={len(SCENES)}:v=0:a=1[outa]"
full_filter = "".join(filter_parts) + concat_chain

master_audio_path = "assets/master_audio.mp3"
concat_cmd = [FFMPEG_PATH, "-y"] + inputs + ["-filter_complex", full_filter, "-map", "[outa]", master_audio_path]
subprocess.run(concat_cmd, stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)
print("Master audio created successfully!")

total_video_duration = sum(sc["duration"] for sc in SCENES)
print(f"Total Video Duration: {total_video_duration:.2f} seconds")

# Load and prepare images
images = {}
for sc in SCENES:
    img = cv2.imread(sc["img_path"])
    if img is not None:
        img = cv2.resize(img, (1920, 1080))
    else:
        img = np.zeros((1080, 1920, 3), dtype=np.uint8)
    images[sc["id"]] = img

import sys
if hasattr(sys.stdout, 'reconfigure'):
    sys.stdout.reconfigure(encoding='utf-8')

FPS = 30
WIDTH = 1920
HEIGHT = 1080
OUTPUT_VIDEO = "scratch_promo_al_nour.mp4"

print(f"Starting Video Render: {OUTPUT_VIDEO} (1080p @ 30fps)...")

ffmpeg_proc = subprocess.Popen([
    FFMPEG_PATH, "-y",
    "-f", "rawvideo",
    "-vcodec", "rawvideo",
    "-s", f"{WIDTH}x{HEIGHT}",
    "-pix_fmt", "bgr24",
    "-r", str(FPS),
    "-i", "-",
    "-i", master_audio_path,
    "-c:v", "libx264",
    "-pix_fmt", "yuv420p",
    "-preset", "medium",
    "-crf", "19",
    "-c:a", "aac",
    "-b:a", "192k",
    "-shortest",
    OUTPUT_VIDEO
], stdin=subprocess.PIPE)

total_frames = int(total_video_duration * FPS)

frame_idx = 0
current_scene_idx = 0
scene_start_frame = 0

for sc in SCENES:
    scene_frames = int(sc["duration"] * FPS)
    bg_img = images[sc["id"]]
    
    for f in range(scene_frames):
        scene_t = f / FPS
        progress = f / max(1, scene_frames)
        
        # 1. Camera Motion: Ken Burns Smooth Zoom / Pan
        scale = 1.0 + progress * 0.08
        M = cv2.getRotationMatrix2D((WIDTH/2, HEIGHT/2), 0, scale)
        # Add subtle pan
        if sc["id"] % 2 == 0:
            M[0, 2] += (progress - 0.5) * 50
        else:
            M[1, 2] += (progress - 0.5) * 40
            
        frame = cv2.warpAffine(bg_img, M, (WIDTH, HEIGHT))
        
        # Dark vignette overlay
        overlay = frame.copy()
        cv2.rectangle(overlay, (0, 0), (WIDTH, HEIGHT), (0, 0, 0), -1)
        cv2.addWeighted(overlay, 0.25, frame, 0.75, 0, frame)
        
        # 2. Scene Specific Motion Graphics
        if sc["id"] == 0:
            # Scene 1: Screen glow and glowing digital timer
            glow_intensity = 0.25 + 0.15 * math.sin(scene_t * 8)
            cv2.circle(frame, (int(WIDTH*0.5), int(HEIGHT*0.65)), 400, (255, 200, 0), -1)
            cv2.addWeighted(overlay, glow_intensity, frame, 1.0 - glow_intensity, 0, frame)
        
        # Convert to PIL for crisp Arabic text and UI drawing
        frame_rgb = cv2.cvtColor(frame, cv2.COLOR_BGR2RGB)
        pil_img = Image.fromarray(frame_rgb)
        draw = ImageDraw.Draw(pil_img, "RGBA")
        
        # Draw Header School Badge (Top Left)
        draw.rounded_rectangle([60, 45, 440, 105], radius=14, fill=(15, 23, 42, 220), outline=(255, 122, 0, 255), width=2)
        txt_school = ar("مدرسة النور • دورة سكراتش")
        draw.text((85, 58), txt_school, font=FONT_SUBTITLE, fill=(255, 255, 255))
        
        # Draw Timer Badge (Top Right)
        cur_sec = int(frame_idx / FPS)
        timer_str = f"{cur_sec//60:02d}:{cur_sec%60:02d} / {int(total_video_duration)//60:02d}:{int(total_video_duration)%60:02d}"
        draw.rounded_rectangle([WIDTH-260, 45, WIDTH-60, 105], radius=14, fill=(15, 23, 42, 220), outline=(255, 255, 255, 80), width=1)
        draw.text((WIDTH-235, 60), timer_str, font=FONT_SUBTITLE, fill=(255, 255, 255))
        
        # Scene 1 Extras: Digital 5 Hours Clock
        if sc["id"] == 0:
            draw.rounded_rectangle([WIDTH//2 - 250, 180, WIDTH//2 + 250, 300], radius=18, fill=(10, 10, 20, 230), outline=(255, 59, 48, 255), width=3)
            h = min(5, int(scene_t * 1.5))
            m = int((scene_t * 58) % 60)
            s = int((scene_t * 95) % 60)
            txt_dig = f"0{h}:{m:02d}:{s:02d}"
            draw.text((WIDTH//2 - 130, 205), txt_dig, font=FONT_DIGITAL, fill=(255, 69, 58))
            draw.text((WIDTH//2 - 110, 150), ar("⚡ عدّاد وقت الشاشة المتواصل"), font=FONT_BADGE, fill=(255, 162, 156))

        # Scene 4 Extras: 4 Learning Cards Animation
        if sc["id"] == 3:
            cards = [
                ("💡  تنمية التفكير المنطقي", 0.6, (255, 159, 10)),
                ("🧠  حل المشكلات والتفكير النقدي", 3.2, (48, 209, 88)),
                ("🎮  ابتكار الألعاب والمشاريع", 6.0, (10, 132, 255)),
                ("✨  تطوير الإبداع والخيال", 8.8, (191, 90, 242))
            ]
            for c_idx, (card_txt, card_t, card_col) in enumerate(cards):
                if scene_t >= card_t:
                    cy = 180 + c_idx * 105
                    draw.rounded_rectangle([250, cy, 950, cy + 85], radius=16, fill=(18, 24, 38, 230), outline=card_col + (255,), width=3)
                    draw.text((280, cy + 20), ar(card_txt), font=FONT_CARD, fill=(255, 255, 255))
                    
        # Scene 5 Extras: 3 School Feature Badges
        if sc["id"] == 4:
            badges = [
                ("بيئة تفاعلية آمنة", 0.8, WIDTH//2 - 400),
                ("إشراف تربوي وتقني", 3.2, WIDTH//2 - 120),
                ("تطبيق عملي في كل جلسة", 5.8, WIDTH//2 + 160)
            ]
            for b_txt, b_t, bx in badges:
                if scene_t >= b_t:
                    draw.rounded_rectangle([bx, 180, bx + 260, 235], radius=25, fill=(16, 185, 129, 235))
                    draw.text((bx + 20, 192), ar("✔ " + b_txt), font=FONT_TINY, fill=(255, 255, 255))

        # Scene 6 Extras: Flame Badge & Prominent Phone Numbers!
        if sc["id"] == 5:
            # Confetti
            for ci in range(25):
                cx = int((ci * 77 + scene_t * 200) % WIDTH)
                cy = int((ci * 43 + scene_t * 350) % (HEIGHT - 200))
                ccol = [(255, 122, 0), (255, 59, 48), (0, 180, 216), (255, 215, 0)][ci % 4]
                draw.rectangle([cx, cy, cx + 8, cy + 12], fill=ccol + (200,))
                
            # Flame Badge
            draw.rounded_rectangle([WIDTH//2 - 270, 170, WIDTH//2 + 270, 235], radius=30, fill=(220, 38, 38, 240))
            draw.text((WIDTH//2 - 210, 185), ar("🔥 المقاعد محدودة! سارعوا بالتسجيل"), font=FONT_SUBTITLE, fill=(255, 255, 255))
            
            # Big Phone Numbers Card
            draw.rounded_rectangle([WIDTH//2 - 420, 260, WIDTH//2 + 420, 560], radius=24, fill=(15, 23, 42, 240), outline=(255, 122, 0, 255), width=4)
            draw.text((WIDTH//2 - 290, 285), ar("سجّلوا طفلكم الآن في دورة سكراتش للصغار"), font=FONT_CARD, fill=(255, 255, 255))
            
            # Phone 1
            draw.rounded_rectangle([WIDTH//2 - 380, 370, WIDTH//2 - 40, 450], radius=16, fill=(255, 122, 0, 240))
            draw.text((WIDTH//2 - 340, 390), "0699686648", font=FONT_CARD, fill=(255, 255, 255))
            # Phone 2
            draw.rounded_rectangle([WIDTH//2 + 40, 370, WIDTH//2 + 380, 450], radius=16, fill=(255, 59, 48, 240))
            draw.text((WIDTH//2 + 80, 390), "0699702242", font=FONT_CARD, fill=(255, 255, 255))
            
            draw.text((WIDTH//2 - 180, 485), ar("«مدرسة النور.. حيث يبدع أطفالنا»"), font=FONT_SUBTITLE, fill=(0, 180, 216))

        # Main Bottom Title Card (for all scenes)
        if sc["id"] != 5: # In scene 6 we already have the big card
            draw.rounded_rectangle([WIDTH//2 - 500, HEIGHT - 230, WIDTH//2 + 500, HEIGHT - 105], radius=20, fill=(15, 23, 42, 230), outline=sc["accent"] + (255,), width=3)
            draw.text((WIDTH//2 - 460, HEIGHT - 215), ar(sc["title"]), font=FONT_TITLE, fill=sc["accent"])
            draw.text((WIDTH//2 - 460, HEIGHT - 160), ar(sc["desc"]), font=FONT_SUBTITLE, fill=(226, 232, 240))

        # Bottom Live Subtitle Ribbon (Exact Spoken Arabic Sentence)
        is_speaking = scene_t < sc["audio_dur"]
        ribbon_bg = (11, 15, 25, 240) if is_speaking else (11, 15, 25, 180)
        ribbon_border = (255, 122, 0, 255) if is_speaking else (255, 255, 255, 40)
        draw.rounded_rectangle([WIDTH//2 - 580, HEIGHT - 85, WIDTH//2 + 580, HEIGHT - 30], radius=26, fill=ribbon_bg, outline=ribbon_border, width=2)
        txt_sub = ar("🎙️ " + sc["subtitle"])
        txt_color = (255, 224, 130) if is_speaking else (148, 163, 184)
        draw.text((WIDTH//2 - 540, HEIGHT - 76), txt_sub, font=FONT_BADGE, fill=txt_color)
        
        # Write back to bgr24 frame for ffmpeg pipe
        out_bgr = cv2.cvtColor(np.array(pil_img), cv2.COLOR_RGB2BGR)
        ffmpeg_proc.stdin.write(out_bgr.tobytes())
        
        frame_idx += 1
        if frame_idx % (FPS * 5) == 0:
            pct = (frame_idx / total_frames) * 100
            print(f"Render progress: {pct:.1f}% ({frame_idx}/{total_frames} frames)")

ffmpeg_proc.stdin.close()
ffmpeg_proc.wait()

print("=" * 60)
print(f"VIDEO RENDER COMPLETE: {OUTPUT_VIDEO}")
file_size_mb = os.path.getsize(OUTPUT_VIDEO) / (1024 * 1024)
print(f"File Size: {file_size_mb:.2f} MB")
print("=" * 60)
