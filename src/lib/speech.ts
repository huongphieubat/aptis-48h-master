const FEMALE = /sonia|libby|maisie|zira|natasha|jenny|aria|michelle|emily|clara|samantha|karen|victoria|moira|tessa|female/i
const MALE = /ryan|thomas|david|mark|william|liam|guy|connor|george|daniel|alex|\bmale\b/i

function rank(v: SpeechSynthesisVoice): number {
  return (v.lang.startsWith('en-GB') ? 4 : v.lang.startsWith('en-US') ? 2 : v.lang.startsWith('en-AU') ? 1 : 0) + (/natural/i.test(v.name) ? 3 : 0)
}

export function pickVoice(gender?: 'female' | 'male'): SpeechSynthesisVoice | undefined {
  const english = window.speechSynthesis
    .getVoices()
    .filter((v) => v.lang.startsWith('en'))
    .sort((a, b) => rank(b) - rank(a))
  if (!gender) return english[0]
  const wanted = gender === 'female' ? FEMALE : MALE
  return english.find((v) => wanted.test(v.name))
}

export function makeUtterance(text: string, rate: number, gender?: 'female' | 'male'): SpeechSynthesisUtterance {
  const u = new SpeechSynthesisUtterance(text)
  const voice = pickVoice(gender)
  u.lang = voice?.lang ?? 'en-GB'
  u.rate = rate
  if (voice) u.voice = voice
  // Máy không có giọng đúng giới thì phân biệt bằng cao độ.
  else if (gender) u.pitch = gender === 'female' ? 1.25 : 0.75
  return u
}
