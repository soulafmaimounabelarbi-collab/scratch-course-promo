import struct

def get_mp3_duration(filename):
    # Rough estimate or read Xing/Info tag or frame count
    with open(filename, 'rb') as f:
        data = f.read()
    
    # Simple search for MPEG audio frame headers
    # edge-tts generates 48000Hz or 24000Hz stereo/mono MP3s at standard bitrates
    # Let's inspect Xing/Info header or estimate
    xing_idx = data.find(b'Xing')
    if xing_idx == -1:
        xing_idx = data.find(b'Info')
    
    if xing_idx != -1:
        flags = struct.unpack('>I', data[xing_idx+4:xing_idx+8])[0]
        if flags & 1: # frames field is present
            frames = struct.unpack('>I', data[xing_idx+8:xing_idx+12])[0]
            # Standard edge-tts uses 24000 Hz or 48000 Hz with 1152 samples per frame
            # Let's inspect MPEG header right before Xing
            header = struct.unpack('>I', data[xing_idx-32:xing_idx-28])[0] if xing_idx >= 32 else 0
            print(f"{filename}: Xing found, frames={frames}")
            return frames
    print(f"{filename}: size={len(data)}")
    return None

for i in range(1, 7):
    get_mp3_duration(f'assets/audio/scene{i}.mp3')
