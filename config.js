// Настройки приложения «Хатм».
// 1) Вставь сюда firebaseConfig из консоли Firebase (Project settings → Your apps → Web app).
//    Пока здесь null, приложение работает в демо-режиме: всё хранится только на этом устройстве.
// 2) devEmails — почта главного админа (видит и создаёт все группы). Та же почта — в firestore.rules.
window.HATM = {
  firebase: null,
  devEmails: ["aigerimmbakasova@gmail.com"],
  contact: { phone: "+1 862 282 4379", email: "aigerimmbakasova@gmail.com" }
};
