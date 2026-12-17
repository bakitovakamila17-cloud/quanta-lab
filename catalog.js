
// ==========================================
// QUANTA LAB — КАТАЛОГ ФИЗИКИ
// ==========================================

// ВСЕ РАЗДЕЛЫ И 15 ТЕМ

const subjects = [
    {
        id: "mechanics",
        name: "Механика",
        topics: [
            ["kinematics", "Кинематика"],
            ["dynamics", "Динамика"],
            ["statics", "Статика"],
            ["conservation", "Законы сохранения"],
            ["energy", "Работа и энергия"]
        ]
    },
    {
        id: "electricity",
        name: "Электрические явления",
        topics: [
            ["charge", "Электрический заряд"],
            ["current", "Электрический ток"],
            ["voltage", "Напряжение"],
            ["resistance", "Электрическое сопротивление"],
            ["ohm-full", "Закон Ома для полной цепи"]
        ]
    },
    {
        id: "magnetism",
        name: "Магнетизм",
        topics: [
            ["magnetic-field", "Магнитное поле"],
            ["magnetic-induction", "Магнитная индукция"],
            ["ampere", "Сила Ампера"],
            ["lorentz", "Сила Лоренца"],
            ["electromagnetic-induction", "Электромагнитная индукция"]
        ]
    }
];

// ==========================================
// ПОЛУЧЕНИЕ ПАРАМЕТРОВ ИЗ URL
// ==========================================

const params = new URLSearchParams(window.location.search);

const selectedSection = params.get("section");
const selectedMode = params.get("mode");

// ==========================================
// HTML-ЭЛЕМЕНТЫ
// ==========================================

const catalog = document.getElementById("catalog");
const pageTitle = document.getElementById("pageTitle");
const pageDescription = document.getElementById("pageDescription");

if (!catalog || !pageTitle || !pageDescription) {
    console.error(
        "QUANTA LAB: Не найдены элементы catalog, pageTitle или pageDescription."
    );
} else {

// ==========================================
// НАЗВАНИЯ РЕЖИМОВ
// ==========================================

const modes = {
    theory: "Теория",
    test: "Тесты",
    lab: "Лабораторные работы",
    all: "Изучение темы"
};

// ==========================================
// СОЗДАНИЕ ССЫЛКИ НА ТЕМУ
// ==========================================

function getTopicLink(topicId, mode) {

    // ЛАБОРАТОРНАЯ РАБОТА:
    // СРАЗУ ОТКРЫВАЕТСЯ ВИРТУАЛЬНАЯ ЛАБОРАТОРИЯ

    if (mode === "lab") {
        return "lessons/universal-lab.html?topic=" +
            encodeURIComponent(topicId);
    }

    // ТЕОРИЯ И ТЕСТЫ:
    // ОСТАЮТСЯ НА СТАРОЙ СТРАНИЦЕ

    if (mode === "theory" || mode === "test") {
        return "lessons/lesson.html?topic=" +
            encodeURIComponent(topicId) +
            "&mode=" + encodeURIComponent(mode);
    }

    // ПОЛНОЕ ИЗУЧЕНИЕ ТЕМЫ

    return "lessons/lesson.html?topic=" +
        encodeURIComponent(topicId) +
        "&mode=all";
}

// ==========================================
// СОЗДАНИЕ КАРТОЧКИ
// ==========================================

function makeCard(title, description, link, mode) {

    let buttonText = "Открыть тему →";

    if (mode === "lab") {
        buttonText = "Открыть лабораторную →";
    }

    if (mode === "theory") {
        buttonText = "Изучить теорию →";
    }

    if (mode === "test") {
        buttonText = "Пройти тест →";
    }

    return `
        <a class="card" href="${link}">
            <div class="card-icon">⚛</div>

            <h3>${title}</h3>

            <p>${description}</p>

            <span>${buttonText}</span>
        </a>
    `;
}

// ==========================================
// ОТОБРАЖЕНИЕ КАРТОЧЕК
// ==========================================

function renderCards(items, mode = "") {

    catalog.innerHTML = items.map(item =>
        makeCard(
            item.name,
            item.description,
            item.link,
            mode
        )
    ).join("");
}

// ==========================================
// 1. ВЫБРАН РАЗДЕЛ ФИЗИКИ
// ==========================================

if (selectedSection) {

    const section = subjects.find(
        item => item.id === selectedSection
    );

    if (section) {

        pageTitle.textContent = section.name;

        pageDescription.textContent =
            selectedMode
                ? modes[selectedMode] || "Выбери тему для изучения."
                : "Выбери тему для изучения.";

        renderCards(

            section.topics.map(topic => ({

                name: topic[1],

                description: selectedMode === "lab"
                    ? "Виртуальная лабораторная работа"
                    : selectedMode === "test"
                        ? "Проверь свои знания"
                        : selectedMode === "theory"
                            ? "Теоретический материал"
                            : "Теория, тест и лабораторная работа",

                link: getTopicLink(
                    topic[0],
                    selectedMode || "all"
                )

            })),

            selectedMode || "all"

        );

    } else {

        pageTitle.textContent = "Раздел не найден";

        pageDescription.textContent =
            "Вернись в каталог и выбери существующий раздел.";

        catalog.innerHTML = "";
    }
}

// ==========================================
// 2. ВЫБРАН ФОРМАТ ОБУЧЕНИЯ
// ==========================================

else if (selectedMode) {

    const modeName = modes[selectedMode];

    if (!modeName) {

        pageTitle.textContent = "Режим не найден";

        pageDescription.textContent =
            "Выбери доступный формат обучения.";

        catalog.innerHTML = "";

    } else {

        pageTitle.textContent = modeName;

        pageDescription.textContent =
            "Выбери тему, с которой хочешь работать.";

        const allTopics = [];

        subjects.forEach(section => {

            section.topics.forEach(topic => {

                allTopics.push({

                    name: topic[1],

                    description:
                        selectedMode === "lab"
                            ? section.name + " — виртуальная лаборатория"
                            : section.name,

                    link: getTopicLink(
                        topic[0],
                        selectedMode
                    )

                });

            });

        });

        renderCards(allTopics, selectedMode);
    }
}

// ==========================================
// 3. ГЛАВНЫЙ КАТАЛОГ
// ==========================================

else {

    pageTitle.textContent = "Разделы физики";

    pageDescription.textContent =
        "Выбери раздел, а затем интересующую тебя тему.";

    renderCards(

        subjects.map(section => ({

            name: section.name,

            description:
                section.topics.length + " отдельных тем",

            link:
                "catalog.html?section=" +
                encodeURIComponent(section.id)

        }))

    );
}

}
