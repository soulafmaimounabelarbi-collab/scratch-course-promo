import asyncio
import edge_tts
import os

VOICE = "ar-SA-HamedNeural"  # Professional, inspiring Arabic narrator voice

SCENES_AUDIO = [
    {
        "id": "scene1",
        "text": "طفلك يقضي خمس ساعات أمام الشاشة… فماذا يخرج بعدها؟",
        "rate": "+0%"
    },
    {
        "id": "scene2",
        "text": "نحاول تقليل الوقت فيحزن، ونتركه فنقلق. والمشكلة ليست في الشاشة، بل في طريقة استخدامها.",
        "rate": "+5%"
    },
    {
        "id": "scene3",
        "text": "ماذا لو انتقل طفلك من اللعب بالألعاب… إلى صناعتها؟ مع سكراتش، يصبح وقت الشاشة وقت إبداع.",
        "rate": "+0%"
    },
    {
        "id": "scene4",
        "text": "بكتل ملونة بسيطة، ينمّي طفلك تفكيره المنطقي، ويتقن حل المشكلات بتقنيات التفكير النقدي، ويبتكر ألعابه ومشاريعه التفاعلية، ويطلق خياله البرمجي.",
        "rate": "+0%"
    },
    {
        "id": "scene5",
        "text": "في مدرسة النور، بيئة تفاعلية آمنة، وإشراف تربوي وتقني، وتطبيق عملي في كل جلسة. وتخيّل لحظة يقول لك فيها طفلك: هذه لعبتي أنا.",
        "rate": "+0%"
    },
    {
        "id": "scene6",
        "text": "المقاعد محدودة! سجّلوا طفلكم الآن في دورة سكراتش للصغار بمدرسة النور، واتصلوا على: صفر ستة، تسعة وتسعين، ثمانية وستين، ستة وستين، ثمانية وأربعين… أو صفر ستة، تسعة وتسعين، سبعين، اثنين وعشرين، اثنين وأربعين.",
        "rate": "+5%"
    }
]

async def generate_all():
    os.makedirs("assets/audio", exist_ok=True)
    for scene in SCENES_AUDIO:
        out_path = f"assets/audio/{scene['id']}.mp3"
        print(f"Generating voice for {scene['id']} -> {out_path} ...")
        communicate = edge_tts.Communicate(scene["text"], VOICE, rate=scene["rate"])
        await communicate.save(out_path)
        print(f"Done: {scene['id']}")

if __name__ == "__main__":
    asyncio.run(generate_all())
