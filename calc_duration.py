# Accurate MP3 Frame Duration Calculator
import os

BITRATES = {
    1: {  # MPEG-1
        1: [0, 32, 64, 96, 128, 160, 192, 224, 256, 288, 320, 352, 384, 416, 448],
        2: [0, 32, 48, 56, 64, 80, 96, 112, 128, 160, 192, 224, 256, 320, 384],
        3: [0, 32, 40, 48, 56, 64, 80, 96, 112, 128, 160, 192, 224, 256, 320], # Layer 3
    },
    2: {  # MPEG-2 / 2.5
        3: [0, 8, 16, 24, 32, 40, 48, 56, 64, 80, 96, 112, 128, 144, 160],
    }
}

SAMPLE_RATES = {
    1: [44100, 48000, 32000],
    2: [22050, 24000, 16000],
    2.5: [11025, 12000, 8000]
}

def parse_mp3(file_path):
    with open(file_path, "rb") as f:
        data = f.read()
    
    pos = 0
    total_samples = 0
    sample_rate = 24000 # default fallback
    
    # Skip ID3v2 if present
    if data[:3] == b'ID3':
        size = ((data[6] & 0x7F) << 21) | ((data[7] & 0x7F) << 14) | ((data[8] & 0x7F) << 7) | (data[9] & 0x7F)
        pos = 10 + size

    frame_count = 0
    while pos < len(data) - 4:
        if data[pos] == 0xFF and (data[pos+1] & 0xE0) == 0xE0:
            b1 = data[pos+1]
            b2 = data[pos+2]
            b3 = data[pos+3]
            
            version_id = (b1 >> 3) & 3
            layer_id = (b1 >> 1) & 3
            
            # Map version
            if version_id == 3: version = 1
            elif version_id == 2: version = 2
            elif version_id == 0: version = 2.5
            else:
                pos += 1
                continue
                
            layer = 4 - layer_id if layer_id != 0 else 0
            if layer != 3: # we expect Layer 3
                pos += 1
                continue
                
            br_idx = (b2 >> 4) & 0xF
            sr_idx = (b2 >> 2) & 3
            padding = (b2 >> 1) & 1
            
            if br_idx == 0 or br_idx == 15 or sr_idx == 3:
                pos += 1
                continue
                
            sr_list = SAMPLE_RATES.get(version)
            if not sr_list:
                pos += 1
                continue
            sample_rate = sr_list[sr_idx]
            
            samples_per_frame = 1152 if version == 1 else 576
            total_samples += samples_per_frame
            frame_count += 1
            
            # Approximate frame size
            br = BITRATES.get(version, {}).get(layer, [0]*15)[br_idx] * 1000
            frame_len = int((samples_per_frame / 8 * br) / sample_rate + padding)
            if frame_len <= 4:
                pos += 1
            else:
                pos += frame_len
        else:
            pos += 1
            
    dur = total_samples / sample_rate if sample_rate else 0
    print(f"{os.path.basename(file_path)}: duration = {dur:.2f}s (frames={frame_count}, sample_rate={sample_rate})")
    return dur

for i in range(1, 7):
    parse_mp3(f"assets/audio/scene{i}.mp3")
