// for synonyms button using map
const createElements = (arr) => {
  const htmlElements = arr.map((el) => `<span class="btn">${el}</span>`);
  return htmlElements.join(" ");
};

// for space recognition
function pronounceWord(word) {
  const utterance = new SpeechSynthesisUtterance(word);
  utterance.lang = "en-EN"; // English
  window.speechSynthesis.speak(utterance);
}

// for loading
const manageSpinner = (status) => {
  if (status === true) {
    document.getElementById("spinner").classList.remove("hidden");
    document.getElementById("word-container").classList.add("hidden");
  } else {
    document.getElementById("word-container").classList.remove("hidden");
    document.getElementById("spinner").classList.add("hidden");
  }
};

// ==========================================
// 1. Load All Lessons
// ==========================================

const loadLessons = () => {
  fetch("https://openapi.programming-hero.com/api/levels/all")
    .then((res) => res.json())
    .then((json) => {
      displayLessons(json.data);
    });
};

// ==========================================
// 2. Remove Active Class
// ==========================================

const removeActive = () => {
  const lessonButtons = document.querySelectorAll(".lesson-btn");
  // console.log(lessonButtons);

  lessonButtons.forEach((btn) => {
    // console.log(btn);
    btn.classList.remove("active");
  });
};

// ==========================================
// 3. Load Words by Lesson ID
// ==========================================

const loadLevelWord = (id) => {
  manageSpinner(true);
  const url = `https://openapi.programming-hero.com/api/level/${id}`;
  fetch(url)
    .then((res) => res.json())
    .then((json) => {
      // Remove active class from all buttons
      removeActive();

      // Add active class to clicked button
      const clickedButton = document.getElementById(`lesson-btn-${id}`);
      clickedButton.classList.add("active");
      // console.log(clickedButton);

      // Display lesson words
      displayLevelWord(json.data);
    });
};

// {
// "status": true,
// "message": "successfully fetched word details",
// "data": {
// "id": 5,
// "level": 1,
// "word": "Friend",
// "meaning": "বন্ধু",
// "pronunciation": "ফ্রেন্ড",
// "sentence": "He is my best friend.",
// "points": 1,
// "partsOfSpeech": "noun",
// "synonyms": [
// "companion",
// "pal",
// "buddy"
// ]
// }
// }

// ============================================
// 7.load word detail
// ============================================
const loadWordDetail = async (id) => {
  const url = `https://openapi.programming-hero.com/api/word/${id}`;
  const res = await fetch(url);
  const details = await res.json();
  //   console.log(details.data);
  displayDetails(details.data);
};

// ==========================================
// 8. Display word detail
// ==========================================
const displayDetails = (word) => {
  // console.log(word);
  const detailsBox = document.getElementById("details-container");
  detailsBox.innerHTML = `
    <div class="class">
        <h2 class="text-3xl font-bold">${word.word} (<i class="fa-solid fa-microphone-lines"></i> : ${word.pronunciation})</h2>
    </div>
    <div class="class">
        <h2 class="text-xl font-bold">Meaning</h2>
        <p>${word.meaning}</p>
    </div>
    <div class="class">
        <h2 class="text-xl font-bold">Example</h2>
        <p>${word.sentence}</p>
    </div>
    <div class="class">
        <h2 class="text-xl font-bold">সমার্থক শব্দ গুলো</h2>
        <div class="class">${createElements(word.synonyms)}</div>
    </div>
    `;
  document.getElementById("word_modal").showModal();
};

// ==========================================
// 4. Display Lesson Words
// ==========================================

const displayLevelWord = (words) => {
  // 1. Get the container and clear previous content
  const wordContainer = document.getElementById("word-container");
  wordContainer.innerHTML = "";

  // 2. Check if words are available
  if (words.length === 0) {
    wordContainer.innerHTML = `
            <div class="text-center col-span-full py-10 space-y-6 font-bangla">
                <img class="mx-auto" src="./assets/alert-error.png" alt="">
                <p class="font-semibold">আপনি এখনো কোন Lesson Select করেন নি</p>
                <h2 class="text-4xl font-bold">একটি Lesson Select করুন।</h2>
            </div>
        `;
    manageSpinner(false);
    return;
  }

  // 3. Loop through every word
  for (const word of words) {
    // 4. Create a new card
    const card = document.createElement("div");

    card.innerHTML = `
            <div class="bg-white text-center py-10 px-5 rounded-xl shadow-sm space-y-3">

                <h2 class="text-4xl font-bold">
                    ${word.word ? word.word : "শব্দ পাওয়া যায় নি"}
                </h2>

                <p class="text-2xl font-medium">
                    Meaning /Pronounciation
                </p>

                <div class="text-2xl font-semibold font-bangla">
                    "${word.meaning ? word.meaning : "অর্থ পাওয়া যায় নি"}
                    / ${word.pronunciation ? word.pronunciation : "উচ্চারন পাওয়া যায় নি"}"
                </div>

                <div class="flex justify-between items-center">

                    <button
                        onclick="loadWordDetail(${word.id})"
                        class="btn bg-[#1A91FF10] hover:bg-[#1A91FF80]"
                    >
                        <i class="fa-solid fa-circle-info"></i>
                    </button>

                    <button onclick="pronounceWord('${word.word}')" class="btn bg-[#1A91FF10] hover:bg-[#1A91FF80]">
                        <i class="fa-solid fa-volume"></i>
                    </button>

                </div>
            </div>
        `;

    // 5. Append card to container
    wordContainer.append(card);
  }
  manageSpinner(false);
};

// ==========================================
// 5. Display All Lessons
// ==========================================

const displayLessons = (lessons) => {
  // 1. Get the container and clear previous content
  const levelContainer = document.getElementById("level-container");
  levelContainer.innerHTML = "";

  // 2. Loop through every lesson
  lessons.forEach((lesson) => {
    // 3. Create a new button container
    const btnDiv = document.createElement("div");

    btnDiv.innerHTML = `
            <button
                id="lesson-btn-${lesson.level_no}"
                onclick="loadLevelWord(${lesson.level_no})"
                class="btn btn-outline btn-primary lesson-btn">
                <i class="fa-solid fa-book-open"></i>
                Lesson - ${lesson.level_no}
            </button>
        `;

    // 4. Append button to container
    levelContainer.append(btnDiv);
  });
};

// ==========================================
// 6. Call Load Function
// ==========================================

loadLessons();

document.getElementById("btn-search").addEventListener("click", () => {
  removeActive();
  const input = document.getElementById("input-search");
  const searchValue = input.value.trim().toLowerCase();
  console.log(searchValue);

  fetch("https://openapi.programming-hero.com/api/words/all")
    .then((res) => res.json())
    .then((data) => {
      const allWords = data.data;
      //   console.log(allWords);
      const filterWords = allWords.filter((word) =>
        word.word.toLowerCase().includes(searchValue),
      );
      displayLevelWord(filterWords);
    });
});
