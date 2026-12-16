
(function () {
    "use strict";

    const $ = id => document.getElementById(id);
    const params = new URLSearchParams(location.search);

    const topicId =
        params.get("topic") ||
        document.body.dataset.topic ||
        "kinematics";

    const mode = params.get("mode") || "all";

    // ==========================================
    // ВСПОМОГАТЕЛЬНЫЕ ФУНКЦИИ
    // ==========================================

    function setText(id, value) {
        const element = $(id);
        if (element) element.textContent = value ?? "";
    }

    function hide(id) {
        const element = $(id);
        if (element) element.hidden = true;
    }

    function show(id) {
        const element = $(id);
        if (element) element.hidden = false;
    }

    // ==========================================
    // ПРОВЕРКА БАЗЫ ТЕМ
    // ==========================================

    if (!window.TOPICS) {
        setText("lessonTitle", "Ошибка загрузки topics.js");
        setText("shortIntro", "Проверь путь к файлу js/topics.js.");
        return;
    }

    const topic = window.TOPICS[topicId];

    if (!topic) {
        setText("lessonTitle", "Тема не найдена");
        setText("shortIntro", "Тема " + topicId + " отсутствует в topics.js.");

        ["theorySection", "modelSection", "labSection", "testSection"]
            .forEach(hide);

        return;
    }

    // ==========================================
    // 1. ОТОБРАЖЕНИЕ ТЕОРИИ
    // ==========================================

    setText("lessonGroup", topic.group || "");
    setText("lessonTitle", topic.title || "Без названия");
    setText("shortIntro", topic.short || "");
    setText("definition", topic.definition || "Материал пока не добавлен.");
    setText("properties", topic.properties || "Материал пока не добавлен.");
    setText("examples", topic.examples || "Примеры пока не добавлены.");
    setText("solved", topic.solved || "Задача пока не добавлена.");
    setText("summary", topic.summary || "Вывод пока не добавлен.");

    // ==========================================
    // 2. ФОРМУЛЫ
    // ==========================================

    const formulasElement = $("formulas");

    if (formulasElement) {
        formulasElement.innerHTML = "";

        (topic.formulas || []).forEach(item => {
            const block = document.createElement("div");
            block.className = "formula";

            const formula = document.createElement("strong");
            formula.textContent = item[0] || "";

            const description = document.createElement("p");
            description.textContent = item[1] || "";

            block.append(formula, description);
            formulasElement.appendChild(block);
        });

        if (!(topic.formulas || []).length) {
            formulasElement.textContent = "Формулы пока не добавлены.";
        }
    }

    // ==========================================
    // 3. ОБОЗНАЧЕНИЯ
    // ==========================================

    const symbolsElement = $("symbols");

    if (symbolsElement) {
        symbolsElement.innerHTML = "";
        symbolsElement.classList.add("symbols-grid");

        (topic.symbols || []).forEach(item => {
            const card = document.createElement("div");
            card.className = "symbol";

            const symbol = document.createElement("strong");
            symbol.textContent = item[0] || "—";

            const meaning = document.createElement("p");
            meaning.textContent = item[1] || "";

            const unit = document.createElement("small");
            unit.textContent =
                "Единица измерения: " + (item[2] || "не указана");

            card.append(symbol, meaning, unit);
            symbolsElement.appendChild(card);
        });

        if (!(topic.symbols || []).length) {
            symbolsElement.textContent =
                "Обозначения пока не добавлены.";
        }
    }

    // ==========================================
    // 4. ЛАБОРАТОРНЫЕ РАБОТЫ — ВСЕ 15 ТЕМ
    // ==========================================

    const labs = {
        kinematics: {
            name: "Кинематика",
            description: "Исследование равномерного и равноускоренного движения. Изменяй скорость и время, наблюдай за перемещением тела."
        },

        dynamics: {
            name: "Динамика",
            description: "Исследование второго закона Ньютона. Изменяй силу и массу тела, наблюдай за изменением ускорения."
        },

        statics: {
            name: "Статика",
            description: "Исследование равновесия рычага. Изменяй силу и плечо, наблюдай за моментом силы."
        },

        conservation: {
            name: "Законы сохранения",
            description: "Исследование импульса тела. Изменяй массу и скорость, наблюдай за изменением импульса."
        },

        energy: {
            name: "Работа и энергия",
            description: "Исследование механической работы. Изменяй силу и перемещение, рассчитывай работу."
        },

        charge: {
            name: "Электрический заряд",
            description: "Исследование взаимодействия электрических зарядов. Изменяй заряды и расстояние между ними."
        },

        current: {
            name: "Электрический ток",
            description: "Исследование электрической цепи. Изменяй напряжение и сопротивление, наблюдай за силой тока."
        },

        voltage: {
            name: "Напряжение",
            description: "Исследование связи работы электрического поля и величины заряда."
        },

        resistance: {
            name: "Электрическое сопротивление",
            description: "Измерение напряжения и силы тока. Определение сопротивления проводника."
        },

        "ohm-full": {
            name: "Закон Ома для полной цепи",
            description: "Исследование зависимости силы тока от ЭДС источника и полного сопротивления цепи."
        },

        "magnetic-field": {
            name: "Магнитное поле",
            description: "Исследование магнитного поля вокруг проводника с электрическим током."
        },

        "magnetic-induction": {
            name: "Магнитная индукция",
            description: "Исследование магнитной индукции и её влияния на проводник с током."
        },

        ampere: {
            name: "Сила Ампера",
            description: "Исследование действия магнитного поля на проводник с электрическим током."
        },

        lorentz: {
            name: "Сила Лоренца",
            description: "Исследование действия магнитного поля на движущуюся заряженную частицу."
        },

        "electromagnetic-induction": {
            name: "Электромагнитная индукция",
            description: "Исследование возникновения ЭДС индукции при изменении магнитного потока."
        }
    };

    const lab = labs[topicId];

    if (lab) {
        setText("labDescription", lab.description);

        const labLink = $("labLink");

        if (labLink) {
            labLink.href =
                "universal-lab.html?topic=" +
                encodeURIComponent(topicId);

            labLink.style.display = "inline-block";
        }

        setText(
            "model",
            "Физическая установка: " + lab.name + ". " + lab.description
        );
    } else {
        setText("labDescription", "Лабораторная работа не настроена.");
        setText("model", "Физическая модель пока не настроена.");

        const labLink = $("labLink");
        if (labLink) labLink.style.display = "none";
    }

    // ==========================================
    // 5. ПОДГОТОВКА ТЕСТА
    // ==========================================

    const formulas = topic.formulas || [];
    const symbols = topic.symbols || [];

    const formula = index =>
        formulas[index] || [
            "Формула не указана",
            "Описание отсутствует"
        ];

    const symbol = index =>
        symbols[index] || [
            "—",
            "Обозначение не указано",
            "—"
        ];

    function shuffle(array) {
        const result = [...array];

        for (let i = result.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));
            [result[i], result[j]] = [result[j], result[i]];
        }

        return result;
    }

    function makeQuestion(question, correct, wrong) {
        correct = String(correct || "Ответ не указан");

        let answers = [...new Set(
            [correct, ...wrong.map(String)]
                .filter(value => value && value !== "undefined")
        )];

        const fallback = [
            "Физическая величина",
            "Закон сохранения",
            "Единица измерения",
            "Физическое явление"
        ];

        let index = 0;

        while (answers.length < 4) {
            const candidate = fallback[index % fallback.length];

            if (!answers.includes(candidate)) {
                answers.push(candidate);
            }

            index++;
        }

        return {
            question,
            correct,
            options: shuffle(answers.slice(0, 4))
        };
    }

    const questions = [
        makeQuestion(
            "Как называется изучаемая тема?",
            topic.title,
            ["Оптика", "Термодинамика", "Атомная физика"]
        ),

        makeQuestion(
            "Какое определение соответствует данной теме?",
            topic.definition,
            [
                "Раздел физики о тепловых явлениях.",
                "Раздел физики о свете.",
                "Наука о строении атомного ядра."
            ]
        ),

        makeQuestion(
            "Какая первая формула указана в теории?",
            formula(0)[0],
            [formula(1)[0], formula(2)[0], "U = IR"]
        ),

        makeQuestion(
            "Какая вторая формула указана в теории?",
            formula(1)[0],
            [formula(0)[0], formula(2)[0], "F = ma"]
        ),

        makeQuestion(
            "Какая третья формула указана в теории?",
            formula(2)[0],
            [formula(0)[0], formula(1)[0], "A = Fs"]
        ),

        makeQuestion(
            "Что означает обозначение " + symbol(0)[0] + "?",
            symbol(0)[1],
            ["Сила тока", "Масса тела", "Температура"]
        ),

        makeQuestion(
            "В каких единицах измеряется " + symbol(0)[0] + "?",
            symbol(0)[2],
            ["Ньютон", "Джоуль", "Ватт"]
        ),

        makeQuestion(
            "Что выражает первая формула?",
            formula(0)[1],
            [
                "Закон отражения света",
                "Количество теплоты",
                "Плотность вещества"
            ]
        ),

        makeQuestion(
            "Что выражает вторая формула?",
            formula(1)[1],
            [
                "Тепловое расширение",
                "Скорость света в вакууме",
                "Объём тела"
            ]
        ),

        makeQuestion(
            "Что выражает третья формула?",
            formula(2)[1],
            [
                "Закон отражения света",
                "Плотность вещества",
                "Количество теплоты"
            ]
        ),

        makeQuestion(
            "Какое утверждение соответствует теме?",
            topic.properties,
            [
                "Все тела всегда находятся в покое.",
                "Физические величины не имеют единиц.",
                "Все процессы происходят без взаимодействия."
            ]
        ),

        makeQuestion(
            "Какой пример приведён в теории?",
            topic.examples,
            [
                "Образование радуги.",
                "Испарение воды.",
                "Отражение света в зеркале."
            ]
        ),

        makeQuestion(
            "К какому разделу физики относится тема?",
            topic.group,
            ["Оптика", "Термодинамика", "Атомная физика"]
        ),

        makeQuestion(
            "Как называется лабораторная работа по этой теме?",
            lab ? lab.name : "Лабораторная работа не настроена",
            [
                "Изучение оптических явлений",
                "Изучение тепловых процессов",
                "Изучение звуковых волн"
            ]
        ),

        makeQuestion(
            "Для чего выполняется анализ результатов эксперимента?",
            "Чтобы выявить закономерности и сделать выводы.",
            [
                "Чтобы заменить формулы.",
                "Чтобы не выполнять расчёты.",
                "Чтобы перечислить только приборы."
            ]
        )
    ];

    // ==========================================
    // 6. ОТОБРАЖЕНИЕ ТЕСТА
    // ==========================================

    function renderQuiz() {
        const quiz = $("quiz");
        const result = $("quizResult");

        if (!quiz) return;

        quiz.innerHTML = "";

        if (result) result.textContent = "";

        questions.forEach((q, index) => {
            const box = document.createElement("div");
            box.className = "question";
            box.dataset.index = index;

            const title = document.createElement("p");
            title.textContent = (index + 1) + ". " + q.question;

            box.appendChild(title);

            q.options.forEach(option => {
                const label = document.createElement("label");
                label.className = "answer";

                const radio = document.createElement("input");
                radio.type = "radio";
                radio.name = "q" + index;
                radio.value = option;

                label.append(
                    radio,
                    document.createTextNode(" " + option)
                );

                box.appendChild(label);
            });

            quiz.appendChild(box);
        });
    }

    // ==========================================
    // 7. ПРОВЕРКА ОТВЕТОВ
    // ==========================================

    const checkButton = $("checkQuiz");

    if (checkButton) {
        checkButton.onclick = function () {
            let score = 0;
            let unanswered = 0;

            questions.forEach((q, index) => {
                const box = document.querySelector(
                    '.question[data-index="' + index + '"]'
                );

                if (!box) return;

                box.classList.remove("correct", "wrong");

                const selected = box.querySelector(
                    'input[name="q' + index + '"]:checked'
                );

                const feedbackOld = box.querySelector(".feedback");

                if (feedbackOld) feedbackOld.remove();

                const feedback = document.createElement("p");
                feedback.className = "feedback";

                if (!selected) {
                    unanswered++;
                    box.classList.add("wrong");

                    feedback.textContent =
                        "Нет ответа. Правильный ответ: " + q.correct;

                } else if (selected.value === q.correct) {
                    score++;
                    box.classList.add("correct");
                    feedback.textContent = "Правильно!";

                } else {
                    box.classList.add("wrong");

                    feedback.textContent =
                        "Неправильно. Правильный ответ: " + q.correct;
                }

                box.appendChild(feedback);
            });

            setText(
                "quizResult",
                "Результат: " + score + " из 15. " +
                "Правильных ответов: " + score + ". " +
                "Без ответа: " + unanswered + "."
            );
        };
    }

    // ==========================================
    // 8. СБРОС ТЕСТА
    // ==========================================

    const resetButton = $("resetQuiz");

    if (resetButton) {
        resetButton.onclick = function () {
            renderQuiz();
        };
    }

    renderQuiz();

    // ==========================================
    // 9. ПЕРЕКЛЮЧЕНИЕ РЕЖИМОВ
    // ==========================================

    if (mode === "theory") {
        hide("modelSection");
        hide("labSection");
        hide("testSection");
    }

    if (mode === "lab" || mode === "labs") {
        hide("theorySection");
        hide("modelSection");
        hide("testSection");
    }

    if (mode === "test" || mode === "tests") {
        hide("theorySection");
        hide("modelSection");
        hide("labSection");
    }

})();
