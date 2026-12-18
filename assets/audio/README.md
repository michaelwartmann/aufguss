# Optional R3.4 local rehearsal audio

No audio files are distributed. The Show starts silent. A user must tap
**Ton an?** / **Sound on?** before any local asset is requested. Missing,
invalid or offline-unavailable MP3s are silently ignored.

Add your own licensed or original files at these exact, case-sensitive paths:

| Effect | File |
|---|---|
| Water hits the stones | pour.mp3 |
| Scent ice strike | ice_smash.mp3 |
| Ladle lifted from rest | ladle.mp3 |
| Start towel opening | towel_unfold.mp3 |
| Start an actual visible wave bout | wave_start.mp3 |
| Applause cue | clap.mp3 |
| End of a round | round_end.mp3 |
| First finale segment | finale.mp3 |

Music slots: `music-welcome.mp3`, `music-pour.mp3`, `music-waving.mp3`,
`music-finale.mp3`. They are independent from effects. A short track is not
looped; the rest of the phase is silent. The track is restarted with each new
matching phase/round and seeks to the phase-relative time on resume. Set an
individual slot to null to disable it in the optional mountShow audioTracks
configuration; replacements must be same-origin MP3s under assets/audio/.

Local music yields to the existing independently opt-in YouTube rehearsal
player; local sound effects can still be enabled. Playback at 4×/16× is silent.
No background playback, voice synth, music files or external audio dependencies
are introduced by R3.4. Keep optional MP3s out of the mandatory SW precache
until those exact files exist; bump the cache revision when adding/replacing
audio to clear old cached responses.
