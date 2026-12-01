/* Monthly scenarios for a 30-person company. Participation, frequency and
   minutes saved per occurrence are editable assumptions for each section. */
window.KarkasValueModels = {
  msg: {
    operation: "Поиск одной договорённости в переписке команды без повторного вопроса коллеге",
    people: 30, monthly: 20, minutes: 3
  },
  tsk: {
    operation: "Проверка срока и следующего шага по задаче в её карточке без отдельного сообщения исполнителю",
    people: 30, monthly: 20, minutes: 4
  },
  emp: {
    operation: "Подготовка руководителя к еженедельному разбору работы отдела по готовой сводке",
    people: 5, monthly: 4, minutes: 30
  },
  let: {
    operation: "Поиск письма, вложения и последнего ответа по вопросу клиента в истории переписки",
    people: 12, monthly: 30, minutes: 5
  },
  tnd: {
    operation: "Подготовка расчёта по одному тендеру с использованием общей ведомости и расценок",
    people: 2, monthly: 8, minutes: 60
  },
  snb: {
    operation: "Сравнение предложений поставщиков по одной закупке в уже собранной таблице цен и условий",
    people: 2, monthly: 45, minutes: 18
  },
  drw: {
    operation: "Подготовка ведомости по одному листу чертежа с учётом времени на проверку распознавания",
    people: 3, monthly: 15, minutes: 35
  },
  tkp: {
    operation: "Подготовка одного технико-коммерческого предложения по готовому расчёту и шаблону",
    people: 5, monthly: 18, minutes: 18
  },
  fin: {
    operation: "Сверка плана и фактических затрат по объекту с разбором отклонений в готовой таблице",
    people: 3, monthly: 20, minutes: 24
  },
  sit: {
    operation: "Поиск договора и согласованной калькуляции в карточке объекта для ответа команде",
    people: 8, monthly: 20, minutes: 7
  },
  req: {
    operation: "Проверка статуса одной заявки и ответственного за следующий шаг без отдельного звонка",
    people: 12, monthly: 20, minutes: 6
  },
  ref: {
    operation: "Поиск нужной расценки, реквизитов или контакта в общем справочнике",
    people: 20, monthly: 20, minutes: 4
  },
  lrn: {
    operation: "Проверка наставником прогресса новичка по программе обучения без опроса по каждому заданию",
    people: 4, monthly: 4, minutes: 15
  },
  iss: {
    operation: "Уточнение статуса одной ошибки или правки по записи в общем реестре",
    people: 5, monthly: 6, minutes: 9
  },
  wg: {
    operation: "Подготовка участника к рабочей встрече по решениям и поручениям из прошлого протокола",
    people: 6, monthly: 4, minutes: 12
  },
  tv: {
    operation: "Подготовка цифр к планёрке через готовую витрину без переноса показателей в слайды",
    people: 2, monthly: 12, minutes: 15
  },
  me: {
    operation: "Сверка сотрудником своего результата перед встречей с руководителем по личному отчёту",
    people: 30, monthly: 4, minutes: 5
  }
};
