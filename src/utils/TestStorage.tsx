type QuestionType = 
| {
    id: number,
    type: "single",
    question: string,
    variants: string[],
    rightAnswer: number | null
}
| {
    id: number,
    type: "multiple",
    question: string,
    variants: string[],
    rightAnswer: number[]
}
| {
    id: number,
    type: "text",
    question: string,
    rightAnswer: string
}

export type TestType = {
    id: string,
    name: string,
    description: string,
    questions: QuestionType[]
}

const defaultTests: TestType[] = [
  {
    "id": "js001",
    "name": "Основи JavaScript",
    "description": "Короткий тест із трьох запитань про JavaScript.",
    "questions": [
      {
        "id": 1,
        "type": "single",
        "question": "Який метод додає елемент у кінець масиву?",
        "variants": [
          "pop()",
          "push()",
          "shift()",
          "unshift()"
        ],
        "rightAnswer": 1
      },
      {
        "id": 2,
        "type": "multiple",
        "question": "Які значення мають тип boolean?",
        "variants": [
          "true",
          "false",
          "\"true\"",
          "1"
        ],
        "rightAnswer": [
          0,
          1
        ]
      },
      {
        "id": 3,
        "type": "text",
        "question": "Яке ключове слово оголошує змінну, якій можна повторно присвоїти значення, з областю видимості блоку?",
        "rightAnswer": "let"
      },
      {
        "id": 4,
        "type": "single",
        "question": "Який оператор перевіряє строгу рівність значень?",
        "variants": [
          "==",
          "=",
          "===",
          "!="
        ],
        "rightAnswer": 2
      },
      {
        "id": 5,
        "type": "multiple",
        "question": "Які з наведених типів є примітивними в JavaScript?",
        "variants": [
          "string",
          "number",
          "object",
          "undefined"
        ],
        "rightAnswer": [
          0,
          1,
          3
        ]
      },
      {
        "id": 6,
        "type": "single",
        "question": "Який метод видаляє останній елемент масиву?",
        "variants": [
          "shift()",
          "pop()",
          "slice()",
          "push()"
        ],
        "rightAnswer": 1
      },
      {
        "id": 7,
        "type": "text",
        "question": "Яке ключове слово використовується для повернення значення з функції?",
        "rightAnswer": "return"
      },
      {
        "id": 8,
        "type": "single",
        "question": "Що поверне вираз typeof \"Hello\"?",
        "variants": [
          "text",
          "String",
          "string",
          "object"
        ],
        "rightAnswer": 2
      },
      {
        "id": 9,
        "type": "multiple",
        "question": "Які методи масиву повертають новий масив?",
        "variants": [
          "map()",
          "filter()",
          "forEach()",
          "slice()"
        ],
        "rightAnswer": [
          0,
          1,
          3
        ]
      },
      {
        "id": 10,
        "type": "single",
        "question": "Що виведе console.log(2 + \"3\")?",
        "variants": [
          "5",
          "\"23\"",
          "NaN",
          "undefined"
        ],
        "rightAnswer": 1
      },
      {
        "id": 11,
        "type": "text",
        "question": "Яке ключове слово використовується для оголошення константи?",
        "rightAnswer": "const"
      },
      {
        "id": 12,
        "type": "multiple",
        "question": "Які з наведених значень є falsy в JavaScript?",
        "variants": [
          "0",
          "\"\"",
          "null",
          "[]"
        ],
        "rightAnswer": [
          0,
          1,
          2
        ]
      },
      {
        "id": 13,
        "type": "single",
        "question": "Який метод створює новий масив, перетворюючи кожен елемент початкового?",
        "variants": [
          "filter()",
          "find()",
          "map()",
          "some()"
        ],
        "rightAnswer": 2
      },
      {
        "id": 14,
        "type": "single",
        "question": "Що поверне вираз 5 === \"5\"?",
        "variants": [
          "true",
          "false",
          "undefined",
          "null"
        ],
        "rightAnswer": 1
      },
      {
        "id": 15,
        "type": "multiple",
        "question": "Які способи оголошення функції є правильними?",
        "variants": [
          "function greet() {}",
          "const greet = () => {}",
          "const greet = function() {}",
          "function = greet() {}"
        ],
        "rightAnswer": [
          0,
          1,
          2
        ]
      },
      {
        "id": 16,
        "type": "text",
        "question": "Який метод масиву перевіряє, чи хоча б один елемент відповідає умові?",
        "rightAnswer": "some"
      },
      {
        "id": 17,
        "type": "single",
        "question": "Що повертає метод find(), якщо відповідний елемент не знайдено?",
        "variants": [
          "null",
          "false",
          "undefined",
          "-1"
        ],
        "rightAnswer": 2
      },
      {
        "id": 18,
        "type": "multiple",
        "question": "Які твердження про const є правильними?",
        "variants": [
          "Змінній const не можна повторно присвоїти значення",
          "Об'єкт, оголошений через const, може змінювати свої властивості",
          "const має блочну область видимості",
          "const дозволяє оголосити змінну без початкового значення"
        ],
        "rightAnswer": [
          0,
          1,
          2
        ]
      },
      {
        "id": 19,
        "type": "single",
        "question": "Для чого використовується метод JSON.parse()?",
        "variants": [
          "Для перетворення об'єкта на JSON-рядок",
          "Для перетворення JSON-рядка на JavaScript-значення",
          "Для копіювання масиву",
          "Для видалення властивостей об'єкта"
        ],
        "rightAnswer": 1
      },
      {
        "id": 20,
        "type": "text",
        "question": "Яке ключове слово використовується для очікування результату Promise всередині async-функції?",
        "rightAnswer": "await"
      }
    ]
  },
  {
    "id": "html001",
    "name": "Основи HTML",
    "description": "Перевір свої знання тегів і структури вебсторінки.",
    "questions": [
      {
        "id": 1,
        "type": "single",
        "question": "Який тег створює посилання?",
        "variants": [
          "<p>",
          "<a>",
          "<img>"
        ],
        "rightAnswer": 1
      },
      {
        "id": 2,
        "type": "multiple",
        "question": "Які теги використовують для створення списків?",
        "variants": [
          "<ul>",
          "<div>",
          "<ol>",
          "<span>"
        ],
        "rightAnswer": [
          0,
          2
        ]
      },
      {
        "id": 3,
        "type": "text",
        "question": "Як називається атрибут тега <img>, що задає шлях до зображення?",
        "rightAnswer": "src"
      }
    ]
  },
  {
    "id": "css001",
    "name": "Основи CSS",
    "description": "Три запитання про стилізацію елементів.",
    "questions": [
      {
        "id": 1,
        "type": "single",
        "question": "Яка властивість задає колір тексту?",
        "variants": [
          "background-color",
          "font-size",
          "color"
        ],
        "rightAnswer": 2
      },
      {
        "id": 2,
        "type": "multiple",
        "question": "Які властивості задають відступи елемента?",
        "variants": [
          "margin",
          "padding",
          "color",
          "font-weight"
        ],
        "rightAnswer": [
          0,
          1
        ]
      },
      {
        "id": 3,
        "type": "text",
        "question": "Яке значення властивості display вмикає Flexbox?",
        "rightAnswer": "flex"
      }
    ]
  },
  {
    "id": "math001",
    "name": "Базова математика",
    "description": "Короткі завдання на обчислення та властивості чисел.",
    "questions": [
      {
        "id": 1,
        "type": "single",
        "question": "Скільки буде 7 × 8?",
        "variants": [
          "54",
          "56",
          "64"
        ],
        "rightAnswer": 1
      },
      {
        "id": 2,
        "type": "multiple",
        "question": "Які з наведених чисел є простими?",
        "variants": [
          "2",
          "9",
          "11",
          "15"
        ],
        "rightAnswer": [
          0,
          2
        ]
      },
      {
        "id": 3,
        "type": "text",
        "question": "Скільки буде 144 ÷ 12? Введи число.",
        "rightAnswer": "12"
      }
    ]
  },
  {
    "id": "geo001",
    "name": "Географія світу",
    "description": "Перевір знання столиць, країн та океанів.",
    "questions": [
      {
        "id": 1,
        "type": "single",
        "question": "Яке місто є столицею Італії?",
        "variants": [
          "Мілан",
          "Рим",
          "Венеція"
        ],
        "rightAnswer": 1
      },
      {
        "id": 2,
        "type": "multiple",
        "question": "Які країни розташовані в Південній Америці?",
        "variants": [
          "Бразилія",
          "Іспанія",
          "Аргентина",
          "Японія"
        ],
        "rightAnswer": [
          0,
          2
        ]
      },
      {
        "id": 3,
        "type": "text",
        "question": "Який океан є найбільшим за площею? Напиши лише назву без слова «океан».",
        "rightAnswer": "Тихий"
      }
    ]
  },
  {
    "id": "eng001",
    "name": "Базова англійська",
    "description": "Три запитання на знання англійських слів і граматики.",
    "questions": [
      {
        "id": 1,
        "type": "single",
        "question": "Як перекладається слово «apple»?",
        "variants": [
          "Груша",
          "Яблуко",
          "Слива"
        ],
        "rightAnswer": 1
      },
      {
        "id": 2,
        "type": "multiple",
        "question": "Які слова позначають кольори?",
        "variants": [
          "blue",
          "table",
          "green",
          "window"
        ],
        "rightAnswer": [
          0,
          2
        ]
      },
      {
        "id": 3,
        "type": "text",
        "question": "Встав пропущене слово: She ___ a student.",
        "rightAnswer": "is"
      }
    ]
  }
]

function TestStorage(): TestType[] {
    const tests = localStorage.getItem("QuizoraTests")

    if (tests === null) {
        localStorage.setItem("QuizoraTests", JSON.stringify(defaultTests))
        return defaultTests
    }

    return JSON.parse(tests)
}

function AddTest(NewTest: TestType) {
    const QuizoraTests = TestStorage()

    const UpdatedTests: TestType[] = [
        ...QuizoraTests,
        NewTest
    ]

    localStorage.setItem("QuizoraTests", JSON.stringify(UpdatedTests))
}

function DeleteTest(testId: string) {
    const QuizoraTests = TestStorage()

    const UpdatedTests: TestType[] = QuizoraTests.filter((item) => {
        return item.id !== testId
    })

    localStorage.setItem("QuizoraTests", JSON.stringify(UpdatedTests))
}

export { TestStorage, AddTest, DeleteTest };