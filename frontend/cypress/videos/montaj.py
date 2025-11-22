from moviepy.editor import VideoFileClip, AudioFileClip, concatenate_videoclips
import os

def create_montage():
    video_path = "hospital_showcase.cy.js.mp4"
    audio_path = "tanitim.mp3"
    output_path = "Final_Sunum.mp4"

    if not os.path.exists(video_path):
        print(f"Error: Video file not found at {video_path}")
        return
    if not os.path.exists(audio_path):
        print(f"Error: Audio file not found at {audio_path}")
        return

    print("Loading files...")
    video = VideoFileClip(video_path)
    audio = AudioFileClip(audio_path)

    print(f"Video Duration: {video.duration}s")
    print(f"Audio Duration: {audio.duration}s")

    final_video = None

    if audio.duration > video.duration:
        print("Audio is longer. Freezing last frame...")
        # Freeze the last frame
        last_frame = video.to_ImageClip(t=video.duration - 0.1, duration=audio.duration - video.duration)
        last_frame = last_frame.set_fps(video.fps)
        final_video = concatenate_videoclips([video, last_frame])
    else:
        print("Video is longer (or equal). Trimming video...")
        final_video = video.subclip(0, audio.duration)

    # Set the new audio
    final_video = final_video.set_audio(audio)

    print(f"Writing output to {output_path}...")
    final_video.write_videofile(output_path, codec="libx264", audio_codec="aac")
    print("Done!")

    # Close clips to release resources
    video.close()
    audio.close()
    final_video.close()

if __name__ == "__main__":
    create_montage()
