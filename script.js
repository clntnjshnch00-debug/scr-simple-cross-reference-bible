
/* ==========================================
   SCR - COMPLETE CROSS-REFERENCE MODULE
   Data source: Open Cross Reference
   ========================================== */

const CROSS_REFERENCE_API =
  "https://bible.helloao.org/api/d/open-cross-ref";

/* Bible book names and API identifiers */
const BOOK_IDS = {
  "Genesis": "GEN",
  "Exodus": "EXO",
  "Leviticus": "LEV",
  "Numbers": "NUM",
  "Deuteronomy": "DEU",
  "Joshua": "JOS",
  "Judges": "JDG",
  "Ruth": "RUT",
  "1 Samuel": "1SA",
  "2 Samuel": "2SA",
  "1 Kings": "1KI",
  "2 Kings": "2KI",
  "1 Chronicles": "1CH",
  "2 Chronicles": "2CH",
  "Ezra": "EZR",
  "Nehemiah": "NEH",
  "Esther": "EST",
  "Job": "JOB",
  "Psalms": "PSA",
  "Proverbs": "PRO",
  "Ecclesiastes": "ECC",
  "Song of Solomon": "SNG",
  "Isaiah": "ISA",
  "Jeremiah": "JER",
  "Lamentations": "LAM",
  "Ezekiel": "EZK",
  "Daniel": "DAN",
  "Hosea": "HOS",
  "Joel": "JOL",
  "Amos": "AMO",
  "Obadiah": "OBA",
  "Jonah": "JON",
  "Micah": "MIC",
  "Nahum": "NAM",
  "Habakkuk": "HAB",
  "Zephaniah": "ZEP",
  "Haggai": "HAG",
  "Zechariah": "ZEC",
  "Malachi": "MAL",
  "Matthew": "MAT",
  "Mark": "MRK",
  "Luke": "LUK",
  "John": "JHN",
  "Acts": "ACT",
  "Romans": "ROM",
  "1 Corinthians": "1CO",
  "2 Corinthians": "2CO",
  "Galatians": "GAL",
  "Ephesians": "EPH",
  "Philippians": "PHP",
  "Colossians": "COL",
  "1 Thessalonians": "1TH",
  "2 Thessalonians": "2TH",
  "1 Timothy": "1TI",
  "2 Timothy": "2TI",
  "Titus": "TIT",
  "Philemon": "PHM",
  "Hebrews": "HEB",
  "James": "JAS",
  "1 Peter": "1PE",
  "2 Peter": "2PE",
  "1 John": "1JN",
  "2 John": "2JN",
  "3 John": "3JN",
  "Jude": "JUD",
  "Revelation": "REV"
};

/* Cache retrieved chapter references */
const crossReferenceCache = {};

/* Retrieve references for a chapter */
async function getCompleteCrossReferences(bookName, chapter) {
  const bookId = BOOK_IDS[bookName];

  if (!bookId) {
    console.error("Unknown Bible book:", bookName);
    return [];
  }

  const cacheKey = `${bookId}-${chapter}`;

  if (crossReferenceCache[cacheKey]) {
    return crossReferenceCache[cacheKey];
  }

  try {
    const url =
      `${CROSS_REFERENCE_API}/${bookId}/${chapter}.json`;

    const response = await fetch(url);

    if (!response.ok) {
      throw new Error(`API error: ${response.status}`);
    }

    const data = await response.json();

    const verses = data.chapter?.content || [];

    const references = [];

    verses.forEach(verse => {
      if (!Array.isArray(verse.references)) return;

      verse.references.forEach(ref => {
        references.push({
          sourceVerse: verse.verse,
          book: ref.book,
          chapter: ref.chapter,
          verse: ref.verse,
          endVerse: ref.endVerse || ref.verse,
          score: ref.score || null
        });
      });
    });

    crossReferenceCache[cacheKey] = references;

    return references;

  } catch (error) {
    console.error("Cross-reference retrieval failed:", error);
    return [];
  }
}

/* Display references for a selected verse */
async function showVerseCrossReferences(
  bookName,
  chapter,
  verseNumber,
  containerId = "crossReferences"
) {
  const container = document.getElementById(containerId);

  if (!container) {
    console.error("Cross-reference container not found.");
    return;
  }

  container.innerHTML = "<p>Loading cross-references...</p>";

  const allReferences =
    await getCompleteCrossReferences(bookName, chapter);

  const verseReferences = allReferences.filter(
    ref => Number(ref.sourceVerse) === Number(verseNumber)
  );

  if (verseReferences.length === 0) {
    container.innerHTML =
      "<p>No cross-references available for this verse.</p>";
    return;
  }

  container.innerHTML = "";

  const heading = document.createElement("h3");
  heading.textContent =
    `Cross References — ${bookName} ${chapter}:${verseNumber}`;

  container.appendChild(heading);

  const list = document.createElement("ul");

  verseReferences.forEach(ref => {
    const item = document.createElement("li");

    const referenceText =
      `${ref.book} ${ref.chapter}:${ref.verse}` +
      (ref.endVerse !== ref.verse ? `-${ref.endVerse}` : "");

    const button = document.createElement("button");

    button.type = "button";
    button.textContent = referenceText;

    button.addEventListener("click", () => {
      if (typeof loadChapter === "function") {
        loadChapter(ref.book, ref.chapter);
      } else {
        console.warn(
          "Connect this button to your existing Bible navigation function."
        );
      }
    });

    item.appendChild(button);
    list.appendChild(item);
  });

  container.appendChild(list);
}

/* Clear cached references if needed */
function clearCrossReferenceCache() {
  Object.keys(crossReferenceCache).forEach(key => {
    delete crossReferenceCache[key];
  });
}
