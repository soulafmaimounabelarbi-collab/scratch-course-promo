import asyncio
import edge_tts
import os

# Voice: ar-SA-HamedNeural or ar-EG-ShakirNeural
VOICE = "ar-SA-HamedNeural"

# Arabic texts with accurate diacritics (tashkeel) for flawless pronunciation,
# and removing the long number reading in Scene 6 as requested!
SCENES_AUDIO_PERFECT = [
    {
        "id": "scene1",
        "text": "طِفْلُكَ يَقْضِي خَمْسَ سَاعَاتٍ أَمَامَ الشَّاشَة... فَمَاذَا يَخْرُجُ بَعْدَهَا؟",
        "rate": "+0%"
    },
    {
        "id": "scene2",
        "text": "نُحَاوِلُ تَقْلِيلَ الْوَقْتِ فَيَحْزَن، وَنَتْرُكُهُ فَنَقْلَق! وَالْمُشْكِلَةُ لَيْسَتْ فِي الشَّاشَة، بَلْ فِي طَرِيقَةِ اسْتِخْدَامِهَا.",
        "rate": "+3%"
    },
    {
        "id": "scene3",
        "text": "مَاذَا لَوِ انْتَقَلَ طِفْلُكَ مِنَ اللَّعِبِ بِالأَلْعَاب... إِلَى صِنَاعَتِهَا؟ مَعَ سْكْرَاتْش، يُصْبِحُ وَقْتُ الشَّاشَةِ وَقْتَ إِبْدَاع!",
        "rate": "+2%"
    },
    {
        "id": "scene4",
        "text": "بِكُتَلٍ مُلَوَّنَةٍ بَسِيطَة، يُنَمِّي طِفْلُكَ تَفْكِيرَهُ الْمَنْطِقِي، وَيُتْقِنُ حَلَّ الْمُشْكِلاَت، وَيَبْتَكِرُ أَلْعَابَهُ التَّفَاعُلِيَّة، وَيُطْلِقُ خَيَالَهُ الْبَرْمَجِي!",
        "rate": "+2%"
    },
    {
        "id": "scene5",
        "text": "فِي مَدْرَسَةِ النُّور، بِيئَةٌ تَفَاعُلِيَّةٌ آمِنَة، وَإِشْرَافٌ تَرْبَوِيٌّ وَتَقْنِيٌّ مُتَمَيِّز، وَتَطْبِيقٌ عَمَلِيٌّ فِي كُلِّ جَلْسَة. وَتَخَيَّلْ لَحْظَةً يَقُولُ لَكَ فِيهَا طِفْلُكَ: هَذِهِ لُعْبَتِي أَنَا!",
        "rate": "+2%"
    },
    {
        "id": "scene6",
        # REMOVED the long spelled-out numbers! Now it's punchy, enthusiastic, and tells parents to call the numbers on screen!
        "text": "الْمَقَاعِدُ مَحْدُودَة! سَجِّلُوا طِفْلَكُمُ الآن فِي دَوْرَةِ سْكْرَاتْش لِلصِّغَار بِمَدْرَسَةِ النُّور، وَتَوَاصَلُوا مَعَنَا عَبْرَ الأَرْقَامِ الظَّاهِرَةِ أَمَامَكُمْ... مَدْرَسَةُ النُّور، حَيْثُ يُبْدِعُ أَطْفَالُنَا!",
        "rate": "+3%"
    }
]

async def generate():
    os.makedirs("assets/audio", exist_ok=True)
    for sc in SCENES_AUDIO_PERFECT:
        out = f"assets/audio/{sc['id']}.mp3"
        print(f"Generating perfect audio for {sc['id']} ...")
        comm = edge_tts.Communicate(sc["text"], VOICE, rate=sc["rate"])
        await comm.save(out)
        print(f"Saved: {out}")

if __name__ == "__main__":
    asyncio.run(generate())
