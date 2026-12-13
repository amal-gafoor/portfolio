// Results and audio for the Voice Agent project page (/projects/voice-agent).
// Test 2: real Malayalam speakers. The same audio was given to ElevenLabs and to my agent.

export const AUDIO = "/projects/voice-agent/audio";
export const ZIP = `${AUDIO}/voice-agent-test-audio.zip`;

const clips = (prefix: string, n: number) =>
  Array.from({ length: n }, (_, i) => `${prefix}-${String(i + 1).padStart(2, "0")}.mp3`);

export const voiceAgent = {
  title: "Voice Agent: knowing when the caller has finished",
  tag: "Voice AI · Malayalam",
  intro:
    "I'm building a voice agent that answers phone calls in Malayalam and Manglish and runs fully on a laptop. Understanding the words is not the hardest part. The hard part is knowing when the caller has finished speaking while other people are talking in the background, so the agent replies at the right moment and doesn't wait forever.",
  compared:
    "I compared my agent with ElevenLabs' realtime speech to text (Scribe) on exactly the same audio. Every clip is below, so you can listen to it, download it and run it through ElevenLabs yourself.",

  highlights: [
    { value: "1 of 16", label: "times my agent got stuck with a loud crowd behind the caller (ElevenLabs: 13 of 16)" },
    { value: "1.3 s", label: "to notice the caller stopped, with a loud crowd (ElevenLabs: 2.1 s)" },
    { value: "5 of 6", label: "sentences split correctly in a full call with a loud crowd, on average (ElevenLabs: 1)" },
  ],

  howTested: [
    "Callers are real people speaking Malayalam, taken from public speech datasets. No AI voices.",
    "The background is also real people: a crowd of 4 different voices, or one other person talking loudly.",
    "Each clip was streamed to ElevenLabs at real speed, the way a phone call would arrive.",
    "My agent heard exactly the same audio.",
    "Stuck means the agent still hadn't noticed the caller stopped 4.5 seconds later. On a phone call, that feels like the line went dead.",
  ],

  // Test 1: the caller is silent and only the background is talking. A good agent should not react.
  silent: {
    rows: [
      { situation: "A crowd talks, the caller says nothing", eleven: "Reacted 4 of 4 times", mine: "Reacted 4 of 4 times" },
      { situation: "One other person talks, the caller says nothing", eleven: "Reacted 4 of 4 times", mine: "Reacted 4 of 4 times" },
    ],
    clips: [...clips("silent-crowd", 4), ...clips("silent-other-person", 4)],
  },

  // Test 2: the caller says one sentence and stops, the background keeps going.
  stop: {
    rows: [
      {
        situation: "Loud crowd keeps talking after the caller stops",
        eleven: { wait: "2.09 s", stuck: "13 of 16" },
        mine: { wait: "1.32 s", stuck: "1 of 16" },
        clips: clips("stop-loud-crowd", 16),
      },
      {
        situation: "One other person keeps talking loudly after the caller stops",
        eleven: { wait: "3.32 s", stuck: "9 of 16" },
        mine: { wait: "1.77 s", stuck: "2 of 16" },
        clips: clips("stop-loud-other-person", 16),
      },
    ],
  },

  // Test 3: a whole call of 6 sentences with pauses. The right answer is 6 turns.
  calls: [
    {
      situation: "Full call with a loud crowd all along",
      files: clips("call-loud-crowd", 8),
      eleven: [2, 1, 1, 1, 1, 1, 1, 1],
      mine: [6, 5, 6, 5, 5, 5, 4, 5],
    },
    {
      situation: "Full call with one other loud person all along",
      files: clips("call-loud-other-person", 8),
      eleven: [2, 1, 1, 1, 2, 1, 2, 1],
      mine: [4, 5, 3, 5, 5, 4, 5, 4],
    },
  ],

  unsolved:
    "Neither my agent nor ElevenLabs can tell a background voice from the caller when the caller is silent. Both react every time. Fixing this is what I'm working on next.",

  elevenSettings: [
    "Model: Scribe realtime (scribe_v3_live)",
    "Language: Malayalam, with English as a second language",
    "Background audio filter: on",
    "Turn ends after 1.1 s of silence (VAD commit)",
    "Audio: 16 kHz mono, streamed at real speed",
  ],

  credits: [
    { name: "IMaSC (Malayalam speech corpus)", licence: "CC BY-SA 4.0", url: "https://huggingface.co/datasets/thennal/IMaSC" },
    { name: "OpenSLR 63 (Malayalam speech)", licence: "CC BY-SA 4.0", url: "https://www.openslr.org/63/" },
    { name: "IndicVoices (AI4Bharat)", licence: "CC BY 4.0", url: "https://huggingface.co/datasets/ai4bharat/IndicVoices" },
  ],
};
