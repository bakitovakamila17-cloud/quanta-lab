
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
// ПАРАМЕТРЫ СТРАНИЦЫ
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

    console.error("QUANTA LAB: Не найдены необходимые HTML-элементы.");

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

function getTopicLink(topicId) {
    return topicId + ".html";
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
// ВЫВОД КАРТОЧЕК
// ==========================================

function renderCards(items) {

    catalog.innerHTML = items.map(item => {

        return makeCard(
            item.name,
            item.description,
            item.link
        );

    }).join("");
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
            "Выбери тему для изучения.";

        const cards = section.topics.map(topic => {

            return {
                name: topic[1],

                description:
                    "Изучение темы и виртуальная лабораторная работа",

                link: getTopicLink(topic[0])
            };

        });

        renderCards(cards);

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

                    link: getTopicLink(topic[0])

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

    const cards = subjects.map(section => {

        return {

            name: section.name,

            description:
                section.topics.length + " отдельных тем",

            link:
                "catalog.html?section=" +
                encodeURIComponent(section.id)

        };

    });

    renderCards(cards);
}

}
