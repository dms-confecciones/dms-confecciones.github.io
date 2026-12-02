// Configuración de la app de DMS Confecciones.
// Con "firebase: null" la app funciona en MODO DEMOSTRACIÓN (datos de ejemplo solo en el navegador).
// Para activarla de verdad, pega aquí la configuración que entrega Firebase
// (Configuración del proyecto > Tus apps > App web > firebaseConfig).

window.DMS_CONFIG = {
  firebase: null,
  // Ejemplo de cómo debe quedar:
  // firebase: {
  //   apiKey: "…",
  //   authDomain: "dms-confecciones.firebaseapp.com",
  //   projectId: "dms-confecciones",
  //   storageBucket: "dms-confecciones.firebasestorage.app",
  //   messagingSenderId: "1234567890",
  //   appId: "1:1234567890:web:abc123"
  // },

  empresa: "DMS Confecciones",
  sigla: "DMS",                       // va en el cuadro del logo mientras no esté el logo real
  bajada: "Seguimiento de tu pedido",
  encargada: "Carla Cabrera",
  nombrePila: "Carla",
  diasInvitacion: 30,                 // días que dura un código de invitación
  maxMB: 10                           // tamaño máximo por archivo (debe calzar con storage.rules)
};
