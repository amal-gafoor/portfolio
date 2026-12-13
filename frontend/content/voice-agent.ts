// Voice activity detection comparison page (/projects/voice-agent).
// Real Malayalam speakers. The same audio was given to ElevenLabs and to my workflow.

export const AUDIO = "/projects/voice-agent/audio";
export const ZIP = `${AUDIO}/vad-comparison-audio.zip`;

// Time from the caller's last word until the system noticed they had finished.
// null = it never noticed while the audio was playing; afterSpeech says how much audio was left.
export type ClipResult = { file: string; afterSpeech: number; eleven: number | null; mine: number | null };

export const vad = {
  title: "Comparison of Voice Activity Detection for a Good Voice Agent",
  tag: "Voice AI · Malayalam",
  intro: [
    "A voice agent works like a chain of steps: hear the caller, turn speech into text, understand it, decide what to do, reply. Each step can only be as good as the one before it. In a six-step workflow, a great sixth step is no use if the third step is bad.",
    "Voice activity detection is the first step. It decides when the caller is speaking and when they have finished, and it has to ignore everything else: coughs, sneezes, traffic, a crowd or another person talking nearby. If this step gets it wrong, the agent replies too late, cuts the caller off or answers someone who wasn't talking to it.",
    "Here I compare the voice activity detection in ElevenLabs' realtime speech to text with the workflow I built, on exactly the same audio. Next to each result you can play the clip, download it and test it yourself.",
  ],

  elevenSettings: [
    "Model: Scribe realtime (scribe_v3_live)",
    "Language: Malayalam, with English as a second language",
    "Background audio filter: on",
    "Turn ends after 1.1 s of silence (VAD commit)",
    "Audio: 16 kHz mono, streamed at real speed",
  ],

  datasets: [
    { name: "IMaSC (Malayalam speech corpus)", use: "callers", licence: "CC BY-SA 4.0", url: "https://huggingface.co/datasets/thennal/IMaSC" },
    { name: "OpenSLR 63 (Malayalam speech)", use: "callers and background voices", licence: "CC BY-SA 4.0", url: "https://www.openslr.org/63/" },
    { name: "IndicVoices (AI4Bharat)", use: "background voices", licence: "CC BY 4.0", url: "https://huggingface.co/datasets/ai4bharat/IndicVoices" },
  ],

  tableNote:
    "Time to detect the speaker stopped",

  // From voice-agent/benchmarks/2026-12-12_real_voices/clip_times.json (first 5 clips of each situation)
  situations: [
    {
      situation: "A loud crowd keeps talking after the caller stops",
      clips: [
        { file: "stop-loud-crowd-01.mp3", afterSpeech: 5.0, eleven: 2.47, mine: 1.04 },
        { file: "stop-loud-crowd-02.mp3", afterSpeech: 5.12, eleven: null, mine: 1.84 },
        { file: "stop-loud-crowd-03.mp3", afterSpeech: 5.01, eleven: null, mine: 4.17 },
        { file: "stop-loud-crowd-04.mp3", afterSpeech: 5.43, eleven: null, mine: 2.06 },
        { file: "stop-loud-crowd-05.mp3", afterSpeech: 5.11, eleven: null, mine: 0.88 },
      ] as ClipResult[],
    },
    {
      situation: "One other person keeps talking loudly after the caller stops",
      clips: [
        { file: "stop-loud-other-person-01.mp3", afterSpeech: 5.0, eleven: null, mine: null },
        { file: "stop-loud-other-person-02.mp3", afterSpeech: 5.12, eleven: null, mine: 3.21 },
        { file: "stop-loud-other-person-03.mp3", afterSpeech: 5.01, eleven: 1.69, mine: 2.28 },
        { file: "stop-loud-other-person-04.mp3", afterSpeech: 5.43, eleven: null, mine: 0.91 },
        { file: "stop-loud-other-person-05.mp3", afterSpeech: 5.11, eleven: null, mine: 0.88 },
      ] as ClipResult[],
    },
  ],

  // Caller silent, only background voices. From hard_cases A test: both reacted 4 of 4 times.
  background: {
    title: "Only the background is talking",
    note: "Here the caller says nothing at all. Only background voices are heard: a crowd, or one other person talking nearby. A good voice activity detection layer should ignore them and keep waiting.",
    clips: [
      { situation: "A crowd talks, the caller is silent", file: "silent-crowd-01.mp3" },
      { situation: "One other person talks, the caller is silent", file: "silent-other-person-01.mp3" },
    ],
    result: "Failed to recognize",
    failed:
      "Both failed. In every test clip of this kind (4 with a crowd, 4 with one other person), ElevenLabs and my workflow both treated the background voice as the caller. Neither can yet tell whose voice it is. This is what I'm working on next.",
  },

  // Whole call of 6 sentences. First call of each group from hard_cases N test.
  conversation: {
    title: "In a long conversation",
    note: "The caller says 6 sentences with short pauses in between, with loud voices behind them the whole time. Each sentence should be detected as its own turn, so the right answer is 6. Fewer means sentences were merged, and the agent would reply late or not at all.",
    clips: [
      { situation: "6 sentences with a loud crowd all along", file: "call-loud-crowd-01.mp3", eleven: 2, mine: 6 },
      { situation: "6 sentences with one other loud person all along", file: "call-loud-other-person-01.mp3", eleven: 2, mine: 4 },
    ],
  },
};
