// Настройки приложения «Хатм».
// 1) Вставь сюда firebaseConfig из консоли Firebase (Project settings → Your apps → Web app).
//    Пока здесь null, приложение работает в демо-режиме: всё хранится только на этом устройстве.
// 2) devEmails — почта главного админа (видит и создаёт все группы). Та же почта — в firestore.rules.
window.HATM = {
  firebase: {
    apiKey: "AIzaSyBuQ-ktjoRy11MDMwJmu9QmTwoSzC446RY",
    authDomain: "hatm-group.firebaseapp.com",
    projectId: "hatm-group",
    storageBucket: "hatm-group.firebasestorage.app",
    messagingSenderId: "739728537415",
    appId: "1:739728537415:web:fb391567182210fba4fe62"
  },
  vapidKey: "BEiTIIbiPoQ6Vvaerw_y8qeqAkKkqrTdM3j5L_T5oaPqTR8xtgtfpIVJ93EtMLlWcLJQ3DyUekrbSiH3u2L6vLY",   // Firebase → Project settings → Cloud Messaging → Web Push certificates
  devEmails: ["aigerimmbakasova@gmail.com"],
  contact: { phone: "+1 862 282 4379", email: "aigerimmbakasova@gmail.com" }
};
