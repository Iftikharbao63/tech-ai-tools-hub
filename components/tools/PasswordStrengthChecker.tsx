"use client";

import { useMemo, useRef, useState } from "react";

/**
 * Password Strength Checker.
 *
 * The password is checked only in this browser tab. It is never sent
 * anywhere, stored, or logged — there is no network request at all.
 * The score is a plain, explainable checklist (length + character variety
 * minus common-pattern deductions), not a claim about any real attacker.
 * The crack-time figure is a rough estimate that assumes an offline attack
 * at 10 billion guesses per second, and says so on the page.
 */

const COMMON_PASSWORDS = new Set([
  "password", "123456", "123456789", "12345678", "12345", "1234567",
  "123123", "111111", "1234567890", "qwerty", "abc123", "password1",
  "1234", "iloveyou", "admin", "welcome", "monkey", "dragon",
  "football", "letmein", "master", "sunshine", "princess", "qwerty123",
  "1qaz2wsx", "000000", "654321", "charlie", "aa123456", "donald",
]);

const SEQUENCES = ["0123456789", "9876543210", "abcdefghijklmnopqrstuvwxyz", "zyxwvutsrqponmlkjihgfedcba", "qwertyuiop", "asdfghjkl", "zxcvbnm"];

// A small local word list for the passphrase generator. Words are chosen
// with crypto.getRandomValues below; nothing is fetched or stored.
const PASSPHRASE_WORDS = [
  "amber", "anchor", "apple", "arrow", "atlas", "autumn", "bamboo", "basket",
  "beacon", "birch", "breeze", "bridge", "candle", "canyon", "cedar", "cloud",
  "cobalt", "comet", "compass", "copper", "coral", "crystal", "dawn", "delta",
  "desert", "diamond", "dolphin", "ember", "falcon", "fern", "fjord", "flint",
  "forest", "garnet", "glacier", "harbor", "hazel", "heron", "horizon", "indigo",
  "island", "jasper", "juniper", "lagoon", "lantern", "laurel", "lemon", "lilac",
  "linden", "magnet", "maple", "marble", "meadow", "meteor", "mist", "mosaic",
  "nectar", "north", "oasis", "ocean", "olive", "onyx", "opal", "orchard",
  "pebble", "pine", "planet", "plum", "quartz", "quiver", "rain", "raven",
  "river", "saffron", "sage", "sapphire", "shadow", "sierra", "silver", "solar",
  "sparrow", "stone", "summit", "sunset", "tide", "timber", "topaz", "tulip",
  "valley", "velvet", "violet", "walnut", "willow", "winter", "zephyr",
  "acorn", "actor", "adventure", "airport", "album", "almond", "alpine", "animal",
  "apricot", "archer", "arena", "armor", "artist", "aspen", "avenue", "badger",
  "bagel", "bakery", "balcony", "balloon", "banana", "banner", "barley", "barn",
  "basin", "battle", "bayou", "beach", "beaver", "berry", "bicycle", "bishop",
  "blanket", "blossom", "blueberry", "bonnet", "bookcase", "border", "bottle", "boulder",
  "bouquet", "breezewood", "brick", "brisket", "bronze", "brook", "bubble", "bucket",
  "butterfly", "button", "cabin", "cactus", "camera", "campfire", "canal", "canvas",
  "captain", "caramel", "carbon", "cardinal", "cargo", "carpet", "carrot", "castle",
  "catalog", "cavern", "celery", "cement", "chalk", "champion", "channel", "chapel",
  "charcoal", "chariot", "cherry", "chestnut", "chimney", "cinnamon", "circle", "citadel",
  "citrus", "cliff", "clover", "cobble", "coconut", "coffee", "coin", "column",
  "comedy", "comfort", "concert", "condor", "cookie", "corridor", "cottage", "cotton",
  "cougar", "country", "courtyard", "coyote", "cradle", "cranberry", "crayon", "creek",
  "cricket", "crimson", "crocus", "crowd", "cruise", "cuckoo", "cupboard", "current",
  "curtain", "cushion", "cypress", "daisy", "dancer", "dandelion", "daylight", "deer",
  "delight", "desertrose", "desk", "dew", "diary", "dinner", "dinosaur", "dipper",
  "discovery", "distance", "doctor", "domino", "donkey", "doorway", "dove", "dragonfly",
  "dream", "driftwood", "drum", "dune", "eagle", "earth", "easel", "echo",
  "eclipse", "elder", "elephant", "elm", "emerald", "engine", "envelope", "ermine",
  "evening", "evergreen", "falconer", "family", "fancy", "farmer", "feather", "festival",
  "fiddle", "field", "fig", "finch", "finger", "firefly", "fisherman", "flame",
  "flannel", "flavor", "fleet", "flock", "flour", "flower", "flute", "foam",
  "fog", "foliage", "footpath", "fortress", "fountain", "fox", "freedom", "frost",
  "garden", "garlic", "gather", "gecko", "gem", "gentle", "ginger", "giraffe",
  "glade", "glass", "globe", "glory", "glove", "glow", "goat", "golden",
  "gondola", "goose", "gorge", "gospel", "gourd", "grace", "grain", "grape",
  "grass", "gravity", "grotto", "grove", "guitar", "gull", "gusto", "habit",
  "hail", "hammer", "hamster", "handful", "happy", "harmony", "harvest", "hat",
  "haven", "hawk", "haystack", "hazelnut", "heather", "hedge", "helmet", "hen",
] as const;

const PASSPHRASE_SYMBOLS = ["!", "@", "#", "$", "%", "&", "*", "?"] as const;

/** Uniform random integer in [0, max), using rejection sampling. */
function secureRandomIndex(max: number): number {
  const limit = Math.floor(0x100000000 / max) * max;
  const values = new Uint32Array(1);
  do {
    crypto.getRandomValues(values);
  } while (values[0] >= limit);
  return values[0] % max;
}

function generatePassphrase(wordCount: number): string {
  const words = Array.from({ length: wordCount }, () => {
    const word = PASSPHRASE_WORDS[secureRandomIndex(PASSPHRASE_WORDS.length)];
    return word.charAt(0).toUpperCase() + word.slice(1);
  });
  const number = secureRandomIndex(100).toString().padStart(2, "0");
  const symbol = PASSPHRASE_SYMBOLS[secureRandomIndex(PASSPHRASE_SYMBOLS.length)];
  return `${words.join("-")}-${number}${symbol}`;
}

type Check = { label: string; passed: boolean; hint: string };

function formatDuration(seconds: number): string {
  if (!Number.isFinite(seconds) || seconds <= 0) return "instantly";
  if (seconds < 1) return "less than a second";
  const plural = (n: number, unit: string) => `${n} ${unit}${n === 1 ? "" : "s"}`;
  // Thresholds sit half a unit below each boundary so rounding can
  // never produce "60 seconds", "24 hours", "365 days", etc.
  if (seconds < 59.5) return plural(Math.round(seconds), "second");
  const minutes = seconds / 60;
  if (minutes < 59.5) return plural(Math.round(minutes), "minute");
  const hours = minutes / 60;
  if (hours < 23.5) return plural(Math.round(hours), "hour");
  const days = hours / 24;
  if (days < 364.5) return plural(Math.round(days), "day");
  const years = days / 365;
  if (years < 99.5) return plural(Math.round(years), "year");
  if (years < 1000000) return `${Math.round(years).toLocaleString()} years`;
  if (years < 1000000000) return "millions of years";
  if (years < 13800000000) return "billions of years";
  return "far longer than the age of the universe";
}

export default function PasswordStrengthChecker() {
  const [password, setPassword] = useState("");
  const [wordCount, setWordCount] = useState(6);
  const [passphrase, setPassphrase] = useState("");
  const [generatorStatus, setGeneratorStatus] = useState("");
  const passwordInputRef = useRef<HTMLInputElement | null>(null);
  const passphraseInputRef = useRef<HTMLInputElement | null>(null);

  const analysis = useMemo(() => {
    if (!password) return null;
    const lower = password.toLowerCase();
    // Count code points, not UTF-16 units, so e.g. 8 emoji count as 8
    // characters (password.length would say 16 and double the estimate).
    const chars = [...password];
    const length = chars.length;
    const hasLower = /\p{Ll}/u.test(password);
    const hasUpper = /\p{Lu}/u.test(password);
    const hasDigit = /[0-9]/.test(password);
    const hasAsciiSymbol = /[!-/:-@\[-`{-~]/.test(password);
    const hasNonAscii = /[^\x00-\x7F]/.test(password);
    const hasSpace = password.includes(" ");
    // Non-ASCII letters are letters, not symbols; only punctuation /
    // symbol characters (any script) count toward the symbol check.
    const hasSymbol = hasAsciiSymbol || /[\p{P}\p{S}]/u.test(password);
    const variety = [hasLower, hasUpper, hasDigit, hasSymbol].filter(Boolean).length;

    // Also catch decorated variants like "Password1!" by stripping trailing
    // digits/symbols before the common-password check.
    const stripped = lower.replace(/[^a-z]+$/g, "");
    const isCommon =
      COMMON_PASSWORDS.has(lower) || COMMON_PASSWORDS.has(password) || COMMON_PASSWORDS.has(stripped);
    const hasSequence = SEQUENCES.some((seq) => {
      for (let i = 0; i + 4 <= seq.length; i++) {
        if (lower.includes(seq.slice(i, i + 4))) return true;
      }
      return false;
    });
    const hasRepeat = chars.some((ch, i) => i >= 2 && ch === chars[i - 1] && ch === chars[i - 2]);
    // Repeated chunk, e.g. "abcabcabc": find the smallest period
    // (<= half the length) that the whole password repeats, allowing a
    // partial final repeat. Only one period is really being guessed.
    let repeatPeriod = 0;
    for (let period = 1; period <= Math.floor(length / 2); period++) {
      if (chars.every((ch, i) => ch === chars[i % period])) { repeatPeriod = period; break; }
    }
    const hasRepeatedChunk = repeatPeriod > 0;
    const effectiveLength = hasRepeatedChunk ? repeatPeriod : length;
    const onlyOneType = variety <= 1 && length > 0;

    const checks: Check[] = [
      { label: "At least 12 characters", passed: length >= 12, hint: "Longer passwords are much harder to guess." },
      { label: "At least 16 characters", passed: length >= 16, hint: "16+ characters is a good target for important accounts." },
      { label: "Lowercase letters", passed: hasLower, hint: "Mixing character types grows the search space." },
      { label: "Uppercase letters", passed: hasUpper, hint: "Mixing character types grows the search space." },
      { label: "Numbers (0–9)", passed: hasDigit, hint: "Mixing character types grows the search space." },
      { label: "Symbols (!, @, #, …)", passed: hasSymbol, hint: "Mixing character types grows the search space." },
      { label: "Not a common password", passed: !isCommon, hint: "Common passwords like “password” or “123456” are tried first." },
      { label: "No obvious sequence (1234, abcd, qwert)", passed: !hasSequence, hint: "Sequences are among the first guesses attackers try." },
      { label: "No character repeated 3+ times in a row", passed: !hasRepeat, hint: "Repeats like “aaa” add almost no strength." },
      { label: "No repeated chunk (abcabc…)", passed: !hasRepeatedChunk, hint: hasRepeatedChunk ? `This is a ${repeatPeriod}-character chunk repeated, so only that chunk really has to be guessed.` : "Repeating a chunk adds almost no strength." },
    ];

    // Score: length up to 60, variety up to 35, length bonus, deductions,
    // so a 20+ character password using all four types can reach 100.
    // A 16-character password using all four types reaches "Strong" (80+),
    // matching the 16+ guidance in the checklist above. A repeated chunk
    // scores on one period only, not on the full repeated length.
    let score = 0;
    score += Math.min(effectiveLength, 20) * 3; // 0–60
    score += variety * 8.75; // 0–35
    if (effectiveLength >= 16) score += 5;
    if (isCommon) score -= 30;
    if (hasSequence) score -= 10;
    if (hasRepeat) score -= 5;
    if (hasRepeatedChunk) score -= 10;
    if (onlyOneType) score -= 10;
    score = Math.max(0, Math.min(100, Math.round(score)));

    const label =
      score < 30 ? "Very weak" : score < 50 ? "Weak" : score < 65 ? "Fair" : score < 80 ? "Good" : "Strong";
    const barColor =
      score < 30 ? "bg-red-500" : score < 50 ? "bg-orange-500" : score < 65 ? "bg-yellow-500" : score < 80 ? "bg-lime-500" : "bg-green-600";

    // Rough crack-time estimate: charset^length guesses at 10 billion/sec.
    let charset = 0;
    if (hasLower) charset += 26;
    if (hasUpper) charset += 26;
    if (hasDigit) charset += 10;
    if (hasAsciiSymbol) charset += 33;
    // A space adds one character to the set (the 33 above already
    // includes it when symbols are present). Without this, a
    // whitespace-only password scored charset 0 yet still earned
    // length points.
    if (hasSpace && !hasAsciiSymbol) charset += 1;
    // Non-ASCII (accents, other scripts, emoji) is counted conservatively
    // as a separate ~33-character set rather than the whole of Unicode,
    // which would flatter the estimate — see the footnote under the result.
    if (hasNonAscii) charset += 33;
    // Log space so very long passwords do not overflow to Infinity
    // (which formatDuration would misreport as "instantly"). Past
    // 2^220 guesses the exact figure is meaningless, so say so directly
    // instead of computing Math.pow at all.
    const log2Guesses = charset > 0 ? effectiveLength * Math.log2(charset) - 1 : 0;
    const crackTime =
      log2Guesses > 220
        ? "far longer than the age of the universe"
        : formatDuration(charset > 0 ? Math.pow(2, log2Guesses) / 10_000_000_000 : 0);
    const hasPattern = isCommon || hasSequence || hasRepeat || hasRepeatedChunk;

    // Nominal entropy: length × log2(charset size). This is an upper bound
    // that only holds if every character was chosen randomly. Common
    // passwords and predictable patterns have far less real entropy.
    const entropyBits = charset > 0 ? effectiveLength * Math.log2(charset) : 0;
    const entropyLabel =
      entropyBits < 40 ? "low" : entropyBits < 60 ? "moderate" : entropyBits < 80 ? "strong" : "very strong";

    return { checks, score, label, barColor, crackTime, variety, charset, entropyBits, entropyLabel, isCommon, hasSequence, hasPattern, length, effectiveLength, hasRepeatedChunk, repeatPeriod, hasNonAscii };
  }, [password]);

  const passphraseEntropy =
    wordCount * Math.log2(PASSPHRASE_WORDS.length) + Math.log2(100) + Math.log2(PASSPHRASE_SYMBOLS.length);

  const handleGenerate = () => {
    try {
      setPassphrase(generatePassphrase(wordCount));
      setGeneratorStatus("A new passphrase was generated locally in your browser.");
    } catch {
      setPassphrase("");
      setGeneratorStatus("Your browser could not generate a passphrase here (its cryptographic random generator was unavailable). Try a current browser, or make one up from random words yourself.");
    }
  };

  const copyPassphrase = async () => {
    if (!passphrase) return;
    try {
      await navigator.clipboard.writeText(passphrase);
      setGeneratorStatus("Passphrase copied. Store it in a password manager, not in a plain note.");
    } catch {
      setGeneratorStatus("Copy was blocked by your browser. Select the passphrase and copy it manually.");
    }
  };

  return (
    <div>
      <label htmlFor="password-input" className="text-sm font-bold text-[#111827]">
        Type a password to check it
      </label>
      <input
        ref={passwordInputRef}
        id="password-input"
        type="password"
        maxLength={256}
        value={password}
        onChange={(e) => setPassword(e.target.value)}
        autoComplete="off"
        autoCapitalize="off"
        autoCorrect="off"
        spellCheck={false}
        placeholder="Type a password — it never leaves this page"
        className="mt-2 w-full rounded-xl border border-[#e5e7eb] bg-white px-4 py-3 font-mono text-base text-slate-900 shadow-sm outline-none placeholder:font-sans focus:border-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-600 focus:ring-offset-2"
      />
      <p className="mt-2 flex items-center gap-2 text-[13px] leading-relaxed text-slate-500">
        <span aria-hidden="true" className="inline-flex h-4 w-4 items-center justify-center rounded-full bg-green-100 text-green-700">✓</span>
        Checked only in your browser. Nothing is sent, stored, or logged. Only the first 256 characters are checked.
      </p>

      {analysis && (
        <div className="mt-5">
          <div className="flex flex-wrap items-baseline justify-between gap-2">
            <p className="text-2xl font-black tracking-tight text-[#111827]">
              {analysis.label}
              <span className="ml-2 text-base font-bold text-slate-500">{analysis.score} / 100</span>
            </p>
            <p className="text-sm text-slate-600">
              Rough crack-time estimate: <strong className="text-[#111827]">{analysis.crackTime}</strong>
              {analysis.hasPattern && (
                <span className="block text-[13px] font-semibold text-red-700">
                  That is the raw brute-force figure — common passwords and patterns are tried first, so a patterned password like this would fall far sooner.
                </span>
              )}
            </p>
          </div>
          <div className="mt-2 h-3 overflow-hidden rounded-full bg-slate-100" role="progressbar" aria-valuenow={analysis.score} aria-valuemin={0} aria-valuemax={100} aria-label={`Password strength ${analysis.score} out of 100`}>
            <div className={`h-full rounded-full transition-all ${analysis.barColor}`} style={{ width: `${analysis.score}%` }} />
          </div>

          <div className="mt-5 rounded-2xl border border-violet-200 bg-violet-50/60 p-4 sm:p-5">
            <p className="text-[13px] font-bold uppercase tracking-widest text-violet-700">Entropy estimate</p>
            <p className="mt-1 text-2xl font-black tracking-tight text-[#111827]">
              About {Math.round(analysis.entropyBits)} bits
              <span className="ml-2 align-middle text-sm font-bold capitalize text-slate-500">{analysis.entropyLabel} if random</span>
            </p>
            <p className="mt-2 text-sm leading-relaxed text-slate-600">
              Entropy is a way of counting possibilities. Each extra bit doubles the number of guesses an
              attacker would need to try, so 60 bits means roughly a quintillion combinations. This estimate uses
              length × log₂(character set) — {analysis.effectiveLength} × log₂({analysis.charset}){analysis.hasRepeatedChunk ? ` (one ${analysis.repeatPeriod}-character chunk, not the full ${analysis.length} repeated characters)` : ""} — and it is an{" "}
              <strong className="text-[#111827]">upper bound</strong>: it only applies if the characters were chosen
              randomly.
              {(analysis.isCommon || analysis.hasSequence || analysis.hasRepeatedChunk) && (
                <> Because this password is common or follows an obvious pattern, its real protection is far lower than the bit count suggests.</>
              )}
              {analysis.hasNonAscii && (
                <> Characters outside plain ASCII (accents, other scripts, emoji) are counted conservatively as one extra set of about 33 possible characters, and each counts as one character — so a row of emoji is not credited with the whole of Unicode.</>
              )}
            </p>
          </div>

          <ul className="mt-5 space-y-2">
            {analysis.checks.map((check) => (
              <li key={check.label} className="flex items-start gap-3 rounded-xl border border-[#e5e7eb] bg-white px-4 py-3">
                <span
                  aria-hidden="true"
                  className={`mt-0.5 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full text-[13px] font-bold ${check.passed ? "bg-green-100 text-green-700" : "bg-red-100 text-red-700"}`}
                >
                  {check.passed ? "✓" : "✕"}
                </span>
                <span>
                  <span className="block text-sm font-semibold text-[#111827]">
                    {check.label} <span className="sr-only">{check.passed ? "(passed)" : "(not passed)"}</span>
                  </span>
                  {!check.passed && <span className="block text-[13px] leading-relaxed text-slate-500">{check.hint}</span>}
                </span>
              </li>
            ))}
          </ul>

          <p className="mt-4 text-[13px] leading-relaxed text-slate-500">
            The crack-time figure is a rough estimate only. It assumes an offline attack trying 10 billion guesses per second through, on average, half of every possible combination of the character types you used. Real attacks are usually smarter — they try common passwords and patterns first, which is why avoiding those matters more than the raw number. A strong password still needs a second factor: turn on two-factor authentication wherever it is offered.
          </p>

          {password && (
            <button
              type="button"
              onClick={() => { setPassword(""); passwordInputRef.current?.focus(); }}
              className="mt-4 rounded-xl border border-[#e5e7eb] bg-white inline-flex min-h-10 items-center px-4 py-2 text-sm font-bold text-slate-700 shadow-sm transition hover:border-blue-300 hover:text-blue-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2"
            >
              Clear the password field
            </button>
          )}
        </div>
      )}

      <section aria-labelledby="passphrase-generator-heading" className="mt-8 rounded-2xl border border-blue-200 bg-[#FAFBFD] p-5 sm:p-6">
        <p className="text-[13px] font-bold uppercase tracking-widest text-blue-700">Make a better one</p>
        <h2 id="passphrase-generator-heading" className="font-display mt-1 text-2xl font-black tracking-tight text-[#111827]">
          Passphrase generator
        </h2>
        <p className="mt-2 text-sm leading-relaxed text-slate-600">
          Random words are easier to remember than random characters. This generator combines randomly chosen
          words with a two-digit number and a symbol, using your browser&apos;s cryptographic random generator
          (<code className="font-mono text-[13px]">crypto.getRandomValues</code>). It runs locally and stores nothing.
        </p>

        <div className="mt-4 flex flex-wrap items-end gap-3">
          <div>
            <label htmlFor="passphrase-word-count" className="text-sm font-bold text-[#111827]">Words</label>
            <select
              id="passphrase-word-count"
              value={wordCount}
              onChange={(e) => { setWordCount(Number(e.target.value)); setPassphrase(""); setGeneratorStatus(""); }}
              className="mt-1 block rounded-xl border border-[#e5e7eb] bg-white px-3 py-2.5 text-base font-semibold text-slate-900 shadow-sm focus:border-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-600 focus:ring-offset-2"
            >
              <option value={4}>4 words (low-value accounts only)</option>
              <option value={5}>5 words</option>
              <option value={6}>6 words (recommended)</option>
            </select>
          </div>
          <button
            type="button"
            onClick={handleGenerate}
            className="rounded-xl bg-[#2563EB] px-4 py-2.5 text-sm font-bold text-white shadow-sm transition hover:bg-blue-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2"
          >
            Generate passphrase
          </button>
          <p className="pb-2 text-[13px] font-medium text-slate-500">
            About {Math.round(passphraseEntropy)} bits of entropy from {PASSPHRASE_WORDS.length} possible words, a number, and a symbol.
          </p>
        </div>

        <label htmlFor="generated-passphrase" className="mt-5 block text-sm font-bold text-[#111827]">
          Generated passphrase
        </label>
        <input
          ref={passphraseInputRef}
          id="generated-passphrase"
          type="text"
          readOnly
          value={passphrase}
          placeholder="Press “Generate passphrase”"
          autoComplete="off"
          spellCheck={false}
          className="mt-2 w-full rounded-xl border border-[#e5e7eb] bg-white px-4 py-3 font-mono text-base text-slate-900 shadow-sm placeholder:font-sans focus:border-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-600 focus:ring-offset-2"
        />
        <div className="mt-3 flex flex-wrap gap-2">
          <button
            type="button"
            onClick={copyPassphrase}
            disabled={!passphrase}
            className="rounded-xl border border-[#e5e7eb] bg-white inline-flex min-h-10 items-center px-4 py-2 text-sm font-bold text-slate-700 shadow-sm transition enabled:hover:border-blue-300 enabled:hover:text-blue-700 disabled:cursor-not-allowed disabled:opacity-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2"
          >
            Copy passphrase
          </button>
          <button
            type="button"
            onClick={() => {
              setPassword(passphrase);
              setGeneratorStatus("Passphrase loaded into the checker above.");
            }}
            disabled={!passphrase}
            className="rounded-xl border border-[#e5e7eb] bg-white inline-flex min-h-10 items-center px-4 py-2 text-sm font-bold text-slate-700 shadow-sm transition enabled:hover:border-blue-300 enabled:hover:text-blue-700 disabled:cursor-not-allowed disabled:opacity-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2"
          >
            Check it above
          </button>
          {passphrase && (
            <button
              type="button"
              onClick={() => {
                setPassphrase("");
                setGeneratorStatus("Generated passphrase cleared from this page.");
                passphraseInputRef.current?.focus();
              }}
              className="rounded-xl border border-[#e5e7eb] bg-white inline-flex min-h-10 items-center px-4 py-2 text-sm font-bold text-slate-700 shadow-sm transition hover:border-blue-300 hover:text-blue-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2"
            >
              Clear generated passphrase
            </button>
          )}
        </div>
        <p className="mt-3 min-h-5 text-[13px] font-medium text-slate-500" aria-live="polite">{generatorStatus}</p>
        <p className="text-[13px] leading-relaxed text-slate-500">
          Use a different passphrase for every important account and save it in a password manager. Generating one
          here does not save it anywhere — if you close the tab without copying it, it is gone.
        </p>
      </section>

      <section aria-labelledby="attackers-try-first-heading" className="mt-6 rounded-2xl border border-[#e5e7eb] bg-white p-5 sm:p-6">
        <h2 id="attackers-try-first-heading" className="font-display text-2xl font-black tracking-tight text-[#111827]">
          What attackers try first
        </h2>
        <p className="mt-2 text-sm leading-relaxed text-slate-600">
          Attackers rarely start by guessing every possible character combination. They start with the choices
          people predictably make:
        </p>
        <ol className="mt-4 space-y-3 text-sm leading-relaxed text-slate-600">
          {[
            ["Passwords from earlier data breaches", "If you reuse a password, a leak from one site can unlock another. Unique passwords stop that chain."],
            ["The most common passwords", "Simple words, number runs, and keyboard walks are tried almost immediately."],
            ["Personal details", "Names, birthdays, pets, teams, and places — especially anything visible on social media."],
            ["Dictionary words with predictable decoration", "A capital first letter, a year or “123” at the end, and swapping “a” for “@” are standard guesses."],
            ["Sequences and repeats", "Patterns such as “abc”, “qwerty”, “111”, and repeated chunks shrink the search dramatically."],
          ].map(([title, detail], index) => (
            <li key={title} className="flex gap-3">
              <span aria-hidden="true" className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-[#2563EB] to-violet-600 text-[13px] font-black text-white">
                {index + 1}
              </span>
              <span><strong className="text-[#111827]">{title}.</strong> {detail}</span>
            </li>
          ))}
        </ol>
        <p className="mt-4 text-sm leading-relaxed text-slate-600">
          The defence is boring but effective: long, random, unique passwords or passphrases, stored in a password
          manager, plus two-factor authentication wherever it is offered.
        </p>
      </section>
    </div>
  );
}
