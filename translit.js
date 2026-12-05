/*
 * Devanagari -> Roman transliteration (no dependencies).
 *
 *   Translit.convert(text, 'iast')    // standard IAST: namāmīśamīśāna
 *   Translit.convert(text, 'simple')  // easy roman:    namaameeshameeshaana
 *
 * Non-Devanagari characters are passed through unchanged.
 */
(function (global) {
  'use strict';

  // Independent vowels
  const VOWELS = {
    'अ': ['a', 'a'], 'आ': ['ā', 'aa'], 'इ': ['i', 'i'], 'ई': ['ī', 'ee'],
    'उ': ['u', 'u'], 'ऊ': ['ū', 'oo'], 'ऋ': ['ṛ', 'ri'], 'ॠ': ['ṝ', 'ree'],
    'ऌ': ['ḷ', 'lri'], 'ए': ['e', 'e'], 'ऐ': ['ai', 'ai'], 'ओ': ['o', 'o'],
    'औ': ['au', 'au'], 'ऍ': ['e', 'e'], 'ऑ': ['o', 'o'],
  };

  // Dependent vowel signs (matras)
  const MATRAS = {
    'ा': ['ā', 'aa'], 'ि': ['i', 'i'], 'ी': ['ī', 'ee'], 'ु': ['u', 'u'],
    'ू': ['ū', 'oo'], 'ृ': ['ṛ', 'ri'], 'ॄ': ['ṝ', 'ree'], 'ॢ': ['ḷ', 'lri'],
    'े': ['e', 'e'], 'ै': ['ai', 'ai'], 'ो': ['o', 'o'], 'ौ': ['au', 'au'],
    'ॅ': ['e', 'e'], 'ॉ': ['o', 'o'],
  };

  // Consonants: [iast, simple, class]  class is used to choose n/m for anusvara
  const CONSONANTS = {
    'क': ['k', 'k', 'n'], 'ख': ['kh', 'kh', 'n'], 'ग': ['g', 'g', 'n'], 'घ': ['gh', 'gh', 'n'], 'ङ': ['ṅ', 'n', 'n'],
    'च': ['c', 'ch', 'n'], 'छ': ['ch', 'chh', 'n'], 'ज': ['j', 'j', 'n'], 'झ': ['jh', 'jh', 'n'], 'ञ': ['ñ', 'n', 'n'],
    'ट': ['ṭ', 't', 'n'], 'ठ': ['ṭh', 'th', 'n'], 'ड': ['ḍ', 'd', 'n'], 'ढ': ['ḍh', 'dh', 'n'], 'ण': ['ṇ', 'n', 'n'],
    'त': ['t', 't', 'n'], 'थ': ['th', 'th', 'n'], 'द': ['d', 'd', 'n'], 'ध': ['dh', 'dh', 'n'], 'न': ['n', 'n', 'n'],
    'प': ['p', 'p', 'm'], 'फ': ['ph', 'ph', 'm'], 'ब': ['b', 'b', 'm'], 'भ': ['bh', 'bh', 'm'], 'म': ['m', 'm', 'm'],
    'य': ['y', 'y', 'm'], 'र': ['r', 'r', 'm'], 'ल': ['l', 'l', 'm'], 'ळ': ['ḷ', 'l', 'm'], 'व': ['v', 'v', 'm'],
    'श': ['ś', 'sh', 'n'], 'ष': ['ṣ', 'sh', 'n'], 'स': ['s', 's', 'n'], 'ह': ['h', 'h', 'm'],
  };

  // Consonant + nukta (़)
  const NUKTA = {
    'क': ['q', 'q'], 'ख': ['k͟h', 'kh'], 'ग': ['ġ', 'g'], 'ज': ['z', 'z'],
    'ड': ['ṛ', 'r'], 'ढ': ['ṛh', 'rh'], 'फ': ['f', 'f'], 'य': ['ẏ', 'y'],
  };

  // Precomposed nukta letters -> base + nukta
  const PRECOMPOSED = {
    'क़': 'क़', 'ख़': 'ख़', 'ग़': 'ग़', 'ज़': 'ज़',
    'ड़': 'ड़', 'ढ़': 'ढ़', 'फ़': 'फ़', 'य़': 'य़',
  };

  const OTHERS = {
    'ं': null, // anusvara: handled separately
    'ः': ['ḥ', 'h'], 'ँ': ['m̐', 'n'], 'ऽ': ['\'', '\''],
    // Dandas are kept: they read naturally in roman text too.
    '।': ['।', '।'], '॥': ['॥', '॥'], 'ॐ': ['oṃ', 'om'],
    '०': ['0', '0'], '१': ['1', '1'], '२': ['2', '2'], '३': ['3', '3'], '४': ['4', '4'],
    '५': ['5', '5'], '६': ['6', '6'], '७': ['7', '7'], '८': ['8', '8'], '९': ['9', '9'],
    '‌': ['', ''], '‍': ['', ''], // zero-width (non-)joiner
  };

  const VIRAMA = '्';
  const NUKTA_SIGN = '़';

  function convert(text, scheme) {
    const s = scheme === 'simple' ? 1 : 0;
    // Normalise precomposed nukta letters so they go through the consonant path.
    const chars = Array.from(text.replace(/[क़-य़]/g, (c) => PRECOMPOSED[c] || c));
    let out = '';

    for (let i = 0; i < chars.length; i++) {
      const ch = chars[i];

      if (CONSONANTS[ch]) {
        let roman = CONSONANTS[ch][s];
        if (chars[i + 1] === NUKTA_SIGN) {
          if (NUKTA[ch]) roman = NUKTA[ch][s];
          i++;
        }
        out += roman;
        const next = chars[i + 1];
        if (MATRAS[next]) {
          out += MATRAS[next][s];
          i++;
        } else if (next === VIRAMA) {
          i++;
        } else {
          out += 'a'; // inherent vowel
        }
        continue;
      }

      if (VOWELS[ch]) {
        out += VOWELS[ch][s];
        continue;
      }

      if (ch === 'ं') {
        if (s === 0) {
          out += 'ṃ';
        } else {
          // Easy reading: sounds like "n" before most consonants, "m" otherwise.
          const next = CONSONANTS[chars[i + 1]];
          out += next ? next[2] : 'm';
        }
        continue;
      }

      if (OTHERS[ch]) {
        out += OTHERS[ch][s];
        continue;
      }

      // Stray matra/virama/nukta (shouldn't happen in well-formed text): drop it.
      if (MATRAS[ch] || ch === VIRAMA || ch === NUKTA_SIGN) continue;

      out += ch;
    }

    return out;
  }

  global.Translit = { convert: convert };
})(typeof window !== 'undefined' ? window : globalThis);
