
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
// ПОЛУЧЕНИЕ ПАРАМЕТРОВ URL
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

// ==========================================
// ПРОВЕРКА ЭЛЕМЕНТОВ
// ==========================================

if (!catalog || !pageTitle || !pageDescription) {

    console.error("QUANTA LAB: Не найдены элементы каталога.");

} else {

    // ==========================================
    // РЕЖИМЫ ОБУЧЕНИЯ
    // ==========================================

    const modes = {
        theory: "Теория",
        test: "Тесты",
        lab: "Лабораторные работы",
        all: "Изучение темы"
    };

    // ==========================================
    // ССЫЛКА НА СТРАНИЦУ ТЕМЫ
    // ==========================================

    function getTopicLink(topicId, mode) {

        const allowedModes = ["theory", "test", "lab", "all"];

        if (!allowedModes.includes(mode)) {
            mode = "all";
        }

        return "lesson.html?topic=" +
            encodeURIComponent(topicId) +
            "&mode=" +
            encodeURIComponent(mode);
    }

    // ==========================================
    // СОЗДАНИЕ КАРТОЧКИ
    // ==========================================

    function makeCard(title, description, link) {

        return `
            <a class="card" href="${link}">
                <div class="card-icon">⚛</div>

                <h3>${title}</h3>

                <p>${description}</p>

                <span>Открыть →</span>
            </a>
        `;
    }

    // ==========================================
    // ОТОБРАЖЕНИЕ КАРТОЧЕК
    // ==========================================

    function renderCards(items) {

        catalog.innerHTML = items.map(item =>

            makeCard(
                item.name,
                item.description,
                item.link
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

                    description: selectedMode
                        ? modes[selectedMode] || "Изучение темы"
                        : "Теория, тесты и лабораторные работы",

                    link: getTopicLink(
                        topic[0],
                        selectedMode || "all"
                    )

                }))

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

                        description: section.name,

                        link: getTopicLink(
                            topic[0],
                            selectedMode
                        )

                    });

                });

            });

            renderCards(allTopics);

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
