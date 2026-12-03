import type enUS from "../en-US/kit";

// Strings that live *inside* the brand kit (components/handy). ARCHITECTURE.md
// forbids forking the kit, so those components didn't gain an i18n import —
// they gained optional label props defaulting to the English they used to
// hardcode. That keeps the folder portable (drop it in any app and it still
// reads correctly) while letting this app hand them a translation.
//
// It carries the kit's whole label table, so any kit component the app may
// use is already translated; a key the kit adds later keeps its English until
// it is added here.
const kit: typeof enUS = {
  close: "Закрыть",
  more: "Ещё",
  // the small line on a full-page error, before the page's address
  errorCode: "Ошибка {value}",
  // a finished step's accessible name in a row of setup steps
  stepDone: "{label}, готово",
  copy: "Копировать",
  copyKey: "Копировать connection key",
  dismiss: "Скрыть",
  readFullText: "Читать текст полностью",
  loading: "Загрузка",
  recommended: "Рекомендуется",
  caution: "Осторожно",
  // HModeBadge's tooltip. "Expert" stays untranslated (design.md 10.2).
  expertModeTip:
    "Функция режима Expert. Ты видишь её, потому что режим Expert включён в настройках.",
  debugModeTip:
    "Инструмент режима разработчика, только для команды. Остальным он не виден.",

  // "Закреплено", not "Заблокировано": the tip is held open, not locked.
  tipLocked: "Закреплено. Чтобы закрыть, нажми Esc или щёлкни вне подсказки.",
  tipLockedTouch: "Закреплено. Чтобы закрыть, коснись вне подсказки.",

  // Same "{label}: …" shape as the slider labels below, so the label stays
  // in the nominative.
  increase: "{label}: увеличить",
  decrease: "{label}: уменьшить",
  value: "значение",

  // HLabeledSlider builds seven internal aria labels around the slider's own
  // name ("Reset image speed"). It can't assemble them from pieces — English
  // word order isn't Norwegian's — so it takes each finished name as a prop
  // and this is where they're written.
  sliderReset: "{label}: сбросить",
  sliderValue: "{label}: значение",
  sliderEditValue: "{label}: изменить значение",
  sliderMin: "{label}: минимальное значение",
  sliderEditMin: "{label}: изменить минимум",
  sliderMax: "{label}: максимальное значение",
  sliderEditMax: "{label}: изменить максимум",

  sliderMenuValue: "{label}: {value}",

  yes: "Да",
  no: "Нет",

  // "тема", not "режим": the settings toggle already says "Тёмная тема".
  themeToLight: "Включить светлую тему",
  themeToDark: "Включить тёмную тему",
  themeLight: "Светлая тема",
  themeDark: "Тёмная тема",

  // neuter, agreeing with the "устройство" the dot stands for
  connected: "Подключено",
  bluetooth: "Подключено по Bluetooth",
  connecting: "Подключение",
  offline: "Не в сети",
  playhead: "Курсор воспроизведения",
  carouselPrevious: "Перейти к предыдущему слайду",
  carouselNext: "Перейти к следующему слайду",
  chooseFile: "Выбрать файл",
  chooseFiles: "Выбрать файлы",
  chooseFolder: "Выбрать папку",
  dropToOpen: "Отпустите, чтобы открыть",
  dropZone: "Перетащите файлы сюда или нажмите, чтобы выбрать",
  dropZoneTouch: "Коснитесь, чтобы выбрать файлы",
  dropHere: "Перетащите сюда",
  removeFile: "{label}: убрать"
};

export default kit;
