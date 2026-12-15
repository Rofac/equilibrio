/* ================================================================
   CONFIGURACIÓN DE ESTE GIMNASIO (una copia de esta carpeta por cada gimnasio)
   1) "gimnasio": un nombre corto, sin espacios ni acentos (ej: "voltgym"). No cambiarlo después.
   2) Los datos de Firebase: se copian de la consola de Firebase (ver GUIA_FIREBASE.txt).
      Mientras apiKey diga PEGAR_AQUI, el programa funciona en MODO PRUEBA (sin nube, sólo en ese navegador).
   3) "moduloVentas": true sólo si el cliente pagó el módulo Compra/Venta.
   4) Personalización (1.0.2): nombre, color (azul, rojo, naranja, verde, violeta, negro), logo (archivo en iconos/),
      plantilla de datos iniciales ('gimnasio' o 'pilates') y secciones del menú que no usa (ocultar).
      datosAbajo: true pone Datos / Configuración al final del menú (1.0.3).
   ================================================================ */
window.CONFIG_NUBE = {
  gimnasio: 'equilibrio',
  apiKey: 'AIzaSyD-PAYkxkO810vlArn4q8dFFTT61V5tdGk',
  authDomain: 'equilibrio-9177e.firebaseapp.com',
  projectId: 'equilibrio-9177e',
  storageBucket: 'equilibrio-9177e.firebasestorage.app',
  messagingSenderId: '702580551193',
  appId: '1:702580551193:web:14411d9536ac26192d4488',
  moduloVentas: false,
  nombre: 'Equilibrio Espacio Fitness',
  color: 'violeta',
  logo: 'iconos/logo.png',
  plantilla: 'pilates',
  ocultar: ['rutinas', 'ext:/pantalla-rutinas', 'puntos', 'importar', 'caja', 'clases'],
  datosAbajo: true,
};
