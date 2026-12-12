# Quizora

[Відкрити демоверсію / Live demo](https://quizora-arsen.vercel.app/)

![Проходження тесту «Основи JavaScript» у Quizora](docs/screenshots/quiz-taking.png)

## 🇺🇦 Українською

Quizora — вебзастосунок для створення та проходження тестів. Тести й результати зберігаються локально в браузері за допомогою `localStorage`.

### Можливості

- Перегляд списку тестів та їхнього опису.
- Проходження тестів із переходом між запитаннями.
- Три типи запитань: одна правильна відповідь, кілька правильних відповідей і текстова відповідь.
- Перегляд відсотка правильних відповідей і порівняння своїх відповідей із правильними.
- Збереження останнього та найкращого результатів кожного тесту.
- Створення тестів із перевіркою заповнених полів.
- Додавання та видалення запитань і варіантів відповідей.
- Керування тестами та їх видалення.
- Шість готових тестів на різні теми під час першого запуску.

### Технології

- React
- TypeScript
- React Router
- CSS

### Запуск локально

Потрібні Node.js та npm.

1. Клонуйте репозиторій:

   ```bash
   git clone https://github.com/ArseniyMuska06/quizora.git
   cd quizora
   ```

2. Встановіть залежності:

   ```bash
   npm install
   ```

3. Запустіть сервер розробки:

   ```bash
   npm run dev
   ```

4. Відкрийте адресу, зазначену в терміналі.

### Збирання

Створення production-збірки:

```bash
npm run build
```

Локальний перегляд збірки:

```bash
npm run preview
```

### Зберігання даних

- `QuizoraTests` — тести та їхні запитання.
- `UserStats` — останні й найкращі результати проходження.

Застосунок працює без серверної частини та реєстрації. Дані доступні лише в браузері, де вони були створені, і не синхронізуються між пристроями. Очищення даних сайту видаляє збережені тести та результати.

---

## 🇬🇧 English

Quizora is a web application for creating and taking quizzes. Quizzes and results are stored locally in the browser using `localStorage`.

### Features

- Browse quizzes and view their descriptions.
- Take quizzes and navigate between questions.
- Three question types: single choice, multiple choice, and text answer.
- View the percentage of correct answers and compare your answers with the correct ones.
- Save the latest and best results for each quiz.
- Create quizzes with input validation.
- Add and remove questions and answer options.
- Manage and delete quizzes.
- Six default quizzes on different topics on first launch.

### Technologies

- React
- TypeScript
- React Router
- CSS
- localStorage

### Run locally

Node.js and npm are required.

1. Clone the repository:

   ```bash
   git clone https://github.com/ArseniyMuska06/quizora.git
   cd quizora
   ```

2. Install dependencies:

   ```bash
   npm install
   ```

3. Start the development server:

   ```bash
   npm run dev
   ```

4. Open the address displayed in the terminal.

### Build

Create a production build:

```bash
npm run build
```

Preview the build locally:

```bash
npm run preview
```

### Data storage

- `QuizoraTests` — quizzes and their questions.
- `UserStats` — the latest and best quiz results.

The application runs without a backend or registration. Data is available only in the browser where it was created and is not synced across devices. Clearing site data removes saved quizzes and results.