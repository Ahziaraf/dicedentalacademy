"""
Video Compression Script for Hero Background Video
This script compresses a video while maintaining good quality
"""

import subprocess
import os
import sys

def get_video_info(input_file):
    """Get video file size"""
    if os.path.exists(input_file):
        size_mb = os.path.getsize(input_file) / (1024 * 1024)
        print(f"Original file size: {size_mb:.2f} MB")
        return size_mb
    else:
        print(f"Error: File '{input_file}' not found!")
        return None

def compress_video(input_file, output_file, quality='medium'):
    """
    Compress video using ffmpeg
    
    Quality options:
    - 'high': CRF 23, 1920x1080 (Best quality, larger file)
    - 'medium': CRF 28, 1280x720 (Balanced - Recommended)
    - 'low': CRF 32, 1280x720 (Smallest file, good quality)
    """
    
    # Quality settings
    settings = {
        'high': {'crf': '23', 'scale': '1920:1080'},
        'medium': {'crf': '28', 'scale': '1280:720'},
        'low': {'crf': '32', 'scale': '1280:720'}
    }
    
    if quality not in settings:
        quality = 'medium'
    
    crf = settings[quality]['crf']
    scale = settings[quality]['scale']
    
    print(f"\nCompressing video with '{quality}' quality settings...")
    print(f"CRF: {crf}, Resolution: {scale}")
    
    # Try to find ffmpeg in common installation locations
    import glob
    
    ffmpeg_paths = ['ffmpeg']  # Try PATH first
    
    # Add WinGet installation paths
    localappdata = os.environ.get('LOCALAPPDATA', '')
    if localappdata:
        winget_links = os.path.join(localappdata, 'Microsoft', 'WinGet', 'Links', 'ffmpeg.exe')
        winget_packages = os.path.join(localappdata, 'Microsoft', 'WinGet', 'Packages')
        
        ffmpeg_paths.append(winget_links)
        
        # Search in WinGet packages directory
        if os.path.exists(winget_packages):
            for root, dirs, files in os.walk(winget_packages):
                if 'ffmpeg.exe' in files:
                    ffmpeg_paths.append(os.path.join(root, 'ffmpeg.exe'))
    
    # Add other common paths
    ffmpeg_paths.extend([
        r'C:\Program Files\FFmpeg\bin\ffmpeg.exe',
        r'C:\ffmpeg\bin\ffmpeg.exe',
        os.path.expanduser(r'~\scoop\apps\ffmpeg\current\bin\ffmpeg.exe'),
    ])
    
    ffmpeg_exe = None
    for path in ffmpeg_paths:
        try:
            if not os.path.exists(path) and path != 'ffmpeg':
                continue
            result = subprocess.run([path, '-version'], capture_output=True, timeout=5, shell=False)
            if result.returncode == 0:
                ffmpeg_exe = path
                print(f"Found FFmpeg at: {path}")
                break
        except Exception as e:
            continue
    
    if not ffmpeg_exe:
        print("\n✗ Error: FFmpeg not found!")
        print("\nTroubleshooting:")
        print("1. Close this terminal completely")
        print("2. Open a NEW PowerShell window")
        print("3. Navigate to your project and run the script again")
        print("\nOr download FFmpeg manually from: https://ffmpeg.org/download.html")
        return False
    
    # FFmpeg command
    command = [
        ffmpeg_exe,
        '-i', input_file,
        '-c:v', 'libx264',          # Video codec
        '-crf', crf,                # Quality (lower = better)
        '-preset', 'slow',          # Encoding speed (slower = better compression)
        '-vf', f'scale={scale}',    # Scale resolution
        '-an',                      # Remove audio (not needed for background)
        '-movflags', '+faststart',  # Enable fast start for web
        '-y',                       # Overwrite output file
        output_file
    ]
    
    try:
        # Run ffmpeg
        result = subprocess.run(command, capture_output=True, text=True)
        
        if result.returncode == 0:
            print("\n✓ Compression successful!")
            
            # Show file sizes
            original_size = os.path.getsize(input_file) / (1024 * 1024)
            compressed_size = os.path.getsize(output_file) / (1024 * 1024)
            reduction = ((original_size - compressed_size) / original_size) * 100
            
            print(f"\nOriginal size: {original_size:.2f} MB")
            print(f"Compressed size: {compressed_size:.2f} MB")
            print(f"Size reduction: {reduction:.1f}%")
            
            return True
        else:
            print(f"\n✗ Error during compression:")
            print(result.stderr)
            return False
            
    except FileNotFoundError:
        print("\n✗ Error: FFmpeg not found!")
        print("\nPlease install FFmpeg:")
        print("  Run: winget install ffmpeg")
        print("  Or download from: https://ffmpeg.org/download.html")
        return False
    except Exception as e:
        print(f"\n✗ Error: {str(e)}")
        return False

def main():
    print("=" * 60)
    print("VIDEO COMPRESSION TOOL")
    print("=" * 60)
    
    # Default file paths
    input_file = "public/bg-video.mp4"
    output_file = "public/bg-video-compressed.mp4"
    
    # Check if custom input provided
    if len(sys.argv) > 1:
        input_file = sys.argv[1]
    
    if len(sys.argv) > 2:
        output_file = sys.argv[2]
    
    # Check if input file exists
    if not os.path.exists(input_file):
        print(f"\n✗ Error: Input file '{input_file}' not found!")
        print("\nUsage: python compress_video.py [input_file] [output_file] [quality]")
        print("Example: python compress_video.py public/bg-video.mp4 public/bg-video-compressed.mp4 medium")
        return
    
    # Get quality setting
    quality = 'medium'
    if len(sys.argv) > 3:
        quality = sys.argv[3].lower()
    
    print(f"\nInput: {input_file}")
    print(f"Output: {output_file}")
    
    # Get original file info
    original_size = get_video_info(input_file)
    if original_size is None:
        return
    
    # Compress video
    success = compress_video(input_file, output_file, quality)
    
    if success:
        print("\n" + "=" * 60)
        print("COMPRESSION COMPLETE!")
        print("=" * 60)
        print(f"\nCompressed video saved to: {output_file}")
        print("\nNext steps:")
        print("1. Test the compressed video quality")
        print("2. If satisfied, replace the original:")
        print(f"   - Delete: {input_file}")
        print(f"   - Rename: {output_file} to bg-video.mp4")
        print("\nQuality options: 'high', 'medium', 'low'")
        print("Run with different quality: python compress_video.py [input] [output] [quality]")

if __name__ == "__main__":
    main()
