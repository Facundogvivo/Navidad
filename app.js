function createSnowflake() {
  const snowflake = document.createElement("div");
  snowflake.classList.add("snowflake");
  snowflake.textContent = "❄"; // Puedes usar otros símbolos o iconos
  snowflake.style.left = Math.random() * 100 + "vw";
  snowflake.style.animationDuration = Math.random() * 3 + 2 + "s";
  snowflake.style.fontSize = Math.random() * 10 + 10 + "px";
  document.body.appendChild(snowflake);

  setTimeout(() => {
    snowflake.remove();
  }, 5000); // Tiempo para remover el copo de nieve después de caer
}

setInterval(createSnowflake, 100); // Ajusta la frecuencia de los copos

// Inicializa la escena, la cámara y el renderizador
const scene = new THREE.Scene();

// Cambia el color de fondo a un tono navideño (verde oscuro)
scene.background = new THREE.Color(0xffffff);

const camera = new THREE.PerspectiveCamera(
  75,
  window.innerWidth / window.innerHeight,
  0.1,
  1000
);
const renderer = new THREE.WebGLRenderer();
renderer.setSize(window.innerWidth, window.innerHeight);
document.body.appendChild(renderer.domElement);

// Añade una luz
const ambientLight = new THREE.AmbientLight(0xffffff, 0.5); // Color blanco, intensidad moderada
scene.add(ambientLight);

// Crea un plano (suelo) con colores navideños (rojo y blanco)
const planeGeometry = new THREE.PlaneGeometry(50, 50);
const planeMaterial = new THREE.MeshStandardMaterial({ color: 0xff0000 }); // Rojo navideño
const plane = new THREE.Mesh(planeGeometry, planeMaterial);
plane.rotation.x = -Math.PI / 2; // Gira el plano para que esté en el suelo
scene.add(plane);

// Función para crear un muro con colores navideños (blanco y verde)
function crearMuro(x1, z1, x2, z2, espesor, altura) {
  // Calcula la longitud del muro
  const distancia = Math.sqrt((x2 - x1) ** 2 + (z2 - z1) ** 2);

  // Crea la geometría del muro
  const muroGeometry = new THREE.BoxGeometry(distancia, altura, espesor);
  const muroMaterial = new THREE.MeshStandardMaterial({ color: 0x00c000 }); // Verde navideño
  const muro = new THREE.Mesh(muroGeometry, muroMaterial);

  // Posiciona el muro en el punto medio entre los dos puntos
  muro.position.set((x1 + x2) / 2, altura / 2, (z1 + z2) / 2);

  // Calcula el ángulo de rotación en el eje Y
  const angulo = Math.atan2(z2 - z1, x2 - x1);
  muro.rotation.y = -angulo;

  // Añadir aristas negras
  const edgesGeometry = new THREE.EdgesGeometry(muroGeometry);
  const edgesMaterial = new THREE.LineBasicMaterial({ color: 0x000000 }); // Negro
  const edges = new THREE.LineSegments(edgesGeometry, edgesMaterial);

  // Asegurarse de que las aristas se posicionen y roten igual que el muro
  edges.position.copy(muro.position);
  edges.rotation.copy(muro.rotation);

  // Añadir el muro y las aristas a la escena
  scene.add(muro);
  scene.add(edges);
}

// Crea un muro de (x1, z1) a (x2, z2) con espesor 1 y altura 3
crearMuro(-25, 25, -25, -2.5, 1, 3);
crearMuro(-25, -2.5, 0, -2.5, 1, 3);
crearMuro(0, -2.5, 0, -25, 1, 3);
crearMuro(0, -25, 25, -25, 1, 3);

crearMuro(-20, 25, -20, 2.5, 1, 3);
crearMuro(-20, 2.5, 0, 2.5, 1, 3);
crearMuro(0, 2.5, 0, 25, 1, 3);
crearMuro(0, 25, 25, 25, 1, 3);

crearMuro(5, -20, 25, -20, 1, 3);
crearMuro(5, 20, 5, -20, 1, 3);
crearMuro(5, 20, 25, 20, 1, 3);

crearMuro(25, -25, 25, -20, 1, 3);
crearMuro(25, 20, 25, 25, 1, 3);

// Configura la cámara
camera.position.set(-22.5, 1.7, 25);
camera.lookAt(-22.5, 1.7, 0);

// Función de animación
function animate() {
  requestAnimationFrame(animate);
  renderer.render(scene, camera);
}
animate();

// Acción del botón "Play"
const playForm = document.getElementById("playForm");
playForm.addEventListener("submit", function (event) {
  event.preventDefault();
  document.getElementById("formContainer").style.display = "none"; // Oculta el formulario
  animateCameraForward(); // Inicia la animación de la cámara
});

// Función para animar la cámara hacia adelante
function animateCameraForward() {
  const targetPositionZ = 0; // Posición final de la cámara
  function moveCamera() {
    if (camera.position.z > targetPositionZ) {
      camera.position.z -= 0.05; // Velocidad de avance
      requestAnimationFrame(moveCamera);
    } else {
      document.getElementById("secondFormContainer").style.display = "block"; // Muestra el segundo formulario
    }
  }
  moveCamera();
}

// Acción del botón "Nombre"
const secondForm = document.getElementById("secondForm");
secondForm.addEventListener("submit", function (event) {
  event.preventDefault();
  document.getElementById("secondFormContainer").style.display = "none"; // Oculta el formulario
  animateCameraRight(); // Inicia la animación de la cámara
});

// Función para animar la cámara hacia adelante
function animateCameraRight() {
  camera.lookAt(0, 1.7, 0);
  const targetPositionX = 2.5; // Posición final de la cámara
  function moveCamera1() {
    if (camera.position.x < targetPositionX) {
      camera.position.x += 0.05; // Velocidad de avance
      requestAnimationFrame(moveCamera1);
    } else {
      document.getElementById("thirdFormContainer").style.display = "block"; // Muestra el segundo formulario
    }
  }
  moveCamera1();
}

let generoUsuario;
let nombre;
let nombreFormateado;
let regalo;
let regaloFormateado;

function genero(gen) {
  nombre = document.getElementById("txt_nombre").value;
  nombreFormateado = capitalizeFirstLetter(nombre);
  if (gen === "niño") {
    generoUsuario = "niño";
    document.getElementById("thirdFormContainer").style.display = "none"; // Oculta el formulario
    animateCameraRight1(); // Inicia la animación de la cámara

    // Función para animar la cámara hacia adelante
    function animateCameraRight1() {
      camera.lookAt(2.5, 1.7, 22.5);
      const targetPositionZ = 22.5; // Posición final de la cámara
      function moveCamera2() {
        if (camera.position.z < targetPositionZ) {
          camera.position.z += 0.05; // Velocidad de avance
          requestAnimationFrame(moveCamera2);
        } else {
          document.getElementById("fourthFormContainer").style.display =
            "block"; // Muestra el segundo formulario
          document.getElementById(
            "txt_titulo"
          ).textContent = `${nombreFormateado}, ¿Qué te gustaría pedir?`;
        }
      }
      moveCamera2();
    }
  }
  if (gen === "niña") {
    generoUsuario = "niña";
    document.getElementById("thirdFormContainer").style.display = "none"; // Oculta el formulario
    animateCameraLeft1(); // Inicia la animación de la cámara

    // Función para animar la cámara hacia adelante
    function animateCameraLeft1() {
      camera.lookAt(2.5, 1.7, -22.5);
      const targetPositionZ = -22.5; // Posición final de la cámara
      function moveCamera3() {
        if (camera.position.z > targetPositionZ) {
          camera.position.z -= 0.05; // Velocidad de avance
          requestAnimationFrame(moveCamera3);
        } else {
          document.getElementById("fourthFormContainer").style.display =
            "block"; // Muestra el segundo formulario
          document.getElementById(
            "txt_titulo"
          ).textContent = `${nombreFormateado}, ¿Qué te gustaría pedir?`;
        }
      }
      moveCamera3();
    }
  }
}
function capitalizeFirstLetter(nombre) {
  return nombre.charAt(0).toUpperCase() + nombre.slice(1).toLowerCase();
}
function capitalizeLowerLetter(nombre) {
  return nombre.slice(0).toLowerCase();
}
// Acción del botón "Regalo"
const fourthForm = document.getElementById("fourthForm");
fourthForm.addEventListener("submit", function (event) {
  event.preventDefault();
  document.getElementById("fourthFormContainer").style.display = "none"; // Oculta el formulario
  carta(); // Inicia la animación de la cámara
});

function carta() {
  regalo = document.getElementById("txt_regalo").value;
  regaloFormateado = capitalizeLowerLetter(regalo);
  if (generoUsuario === "niño") {
    animateCameraLeft2(); // Inicia la animación de la cámara

    // Función para animar la cámara hacia adelante
    function animateCameraLeft2() {
      camera.lookAt(22.5, 1.7, 22.5);
      const targetPositionX = 22.5; // Posición final de la cámara
      function moveCamera4() {
        if (camera.position.x < targetPositionX) {
          camera.position.x += 0.05; // Velocidad de avance
          requestAnimationFrame(moveCamera4);
        } else {
          document.getElementById("fifthFormContainer").style.display = "block"; // Muestra el segundo formulario
          document.getElementById(
            "txt_carta_1"
          ).textContent = `Querído viejito pascuero:`;
          document.getElementById(
            "txt_carta_2"
          ).textContent = `Mi nombre es ${nombreFormateado}, este año me he portado muy bien y por eso quería pedirte para esta navidad si me puedes traer de regalo ${regaloFormateado}.`;
          document.getElementById("txt_carta_3").textContent = `Muchas gracias`;
          document.getElementById(
            "txt_carta_4"
          ).textContent = `Atte ${nombreFormateado}`;
        }
      }
      moveCamera4();
    }
  }
  if (generoUsuario === "niña") {
    animateCameraRight2(); // Inicia la animación de la cámara

    // Función para animar la cámara hacia adelante
    function animateCameraRight2() {
      camera.lookAt(22.5, 1.7, -22.5);
      const targetPositionX = 22.5; // Posición final de la cámara
      function moveCamera5() {
        if (camera.position.x < targetPositionX) {
          camera.position.x += 0.05; // Velocidad de avance
          requestAnimationFrame(moveCamera5);
        } else {
          document.getElementById("fifthFormContainer").style.display = "block"; // Muestra el segundo formulario
          document.getElementById(
            "txt_carta_1"
          ).textContent = `Querído viejito pascuero:`;
          document.getElementById(
            "txt_carta_2"
          ).textContent = `Mi nombre es ${nombreFormateado}, este año me he portado muy bien y por eso quería pedirte para esta navidad si me puedes traer de regalo ${regaloFormateado}.`;
          document.getElementById("txt_carta_3").textContent = `Muchas gracias`;
          document.getElementById(
            "txt_carta_4"
          ).textContent = `Atte ${nombreFormateado}`;
        }
      }
      moveCamera5();
    }
  }
}
// Acción del botón "enviar"
const fifthForm = document.getElementById("fifthForm");
fifthForm.addEventListener("submit", function (event) {
  event.preventDefault();
  document.getElementById("fifthFormContainer").style.display = "none"; // Oculta el formulario
  document.getElementById("sixthFormContainer").style.display = "block"; // Muestra el formulario
  document.getElementById(
    "txt_envio"
  ).textContent = `${nombreFormateado}, tu carta ha sido enviada de forma excitosa al polo norte.`;
});
// Ajusta el tamaño del renderizador al cambiar el tamaño de la ventana
window.addEventListener("resize", () => {
  renderer.setSize(window.innerWidth, window.innerHeight);
  camera.aspect = window.innerWidth / window.innerHeight;
  camera.updateProjectionMatrix();
});

const loader = new THREE.TextureLoader();
const texture = loader.load("Imagenes/imagen1.jpg"); // Cambia la ruta a la imagen que quieras usar

const geometry = new THREE.PlaneGeometry(2, 2); // Muro de 5x5

const material = new THREE.MeshBasicMaterial({ map: texture });

const wall = new THREE.Mesh(geometry, material);
wall.position.set(-24.3, 1.7, 15);
// Rotar el muro 90 grados en el eje Y (π/2 radianes)
wall.rotation.y = Math.PI / 2;
scene.add(wall);
// Crear una geometría de muro compartida
const wallGeometry = new THREE.PlaneGeometry(2, 2);

// Crear las texturas
const texture1 = loader.load("Imagenes/Imagen1.jpg");
const texture2 = loader.load("Imagenes/Imagen2.jpg");
const texture3 = loader.load("Imagenes/Imagen3.jpg");
const texture4 = loader.load("Imagenes/Imagen4.jpg");
const texture5 = loader.load("Imagenes/Imagen5.jpg");
const texture6 = loader.load("Imagenes/Imagen6.jpg");
const texture7 = loader.load("Imagenes/Imagen7.jpg");
const texture8 = loader.load("Imagenes/Imagen8.jpg");
const texture9 = loader.load("Imagenes/Imagen9.jpg");
const texture10 = loader.load("Imagenes/Imagen10.jpg");
const texture11 = loader.load("Imagenes/Imagen11.jpg");
const texture12 = loader.load("Imagenes/Imagen12.jpg");
const texture13 = loader.load("Imagenes/Imagen13.jpg");
const texture14 = loader.load("Imagenes/Imagen14.jpg");
const texture15 = loader.load("Imagenes/Imagen15.jpg");
const texture16 = loader.load("Imagenes/Imagen16.jpg");
const texture17 = loader.load("Imagenes/Imagen17.jpg");
const texture18 = loader.load("Imagenes/Imagen18.jpg");
const texture19 = loader.load("Imagenes/Imagen19.jpg");
const texture20 = loader.load("Imagenes/Imagen20.jpg");
const texture21 = loader.load("Imagenes/Imagen21.jpg");
const texture22 = loader.load("Imagenes/Imagen22.jpg");
const texture23 = loader.load("Imagenes/Imagen23.jpg");
const texture24 = loader.load("Imagenes/Imagen24.jpg");
const texture25 = loader.load("Imagenes/Imagen25.jpg");
const texture26 = loader.load("Imagenes/Imagen26.jpg");
const texture27 = loader.load("Imagenes/Imagen27.jpg");

// Crear materiales con diferentes texturas
const material1 = new THREE.MeshBasicMaterial({ map: texture1 });
const material2 = new THREE.MeshBasicMaterial({ map: texture2 });
const material3 = new THREE.MeshBasicMaterial({ map: texture3 });
const material4 = new THREE.MeshBasicMaterial({ map: texture4 });
const material5 = new THREE.MeshBasicMaterial({ map: texture5 });
const material6 = new THREE.MeshBasicMaterial({ map: texture6 });
const material7 = new THREE.MeshBasicMaterial({ map: texture7 });
const material8 = new THREE.MeshBasicMaterial({ map: texture8 });
const material9 = new THREE.MeshBasicMaterial({ map: texture9 });
const material10 = new THREE.MeshBasicMaterial({ map: texture10 });
const material11 = new THREE.MeshBasicMaterial({ map: texture11 });
const material12 = new THREE.MeshBasicMaterial({ map: texture12 });
const material13 = new THREE.MeshBasicMaterial({ map: texture13 });
const material14 = new THREE.MeshBasicMaterial({ map: texture14 });
const material15 = new THREE.MeshBasicMaterial({ map: texture15 });
const material16 = new THREE.MeshBasicMaterial({ map: texture16 });
const material17 = new THREE.MeshBasicMaterial({ map: texture17 });
const material18 = new THREE.MeshBasicMaterial({ map: texture18 });
const material19 = new THREE.MeshBasicMaterial({ map: texture19 });
const material20 = new THREE.MeshBasicMaterial({ map: texture20 });
const material21 = new THREE.MeshBasicMaterial({ map: texture21 });
const material22 = new THREE.MeshBasicMaterial({ map: texture22 });
const material23 = new THREE.MeshBasicMaterial({ map: texture23 });
const material24 = new THREE.MeshBasicMaterial({ map: texture24 });
const material25 = new THREE.MeshBasicMaterial({ map: texture25 });
const material26 = new THREE.MeshBasicMaterial({ map: texture26 });
const material27 = new THREE.MeshBasicMaterial({ map: texture27 });
const material28 = new THREE.MeshBasicMaterial({ map: texture1 });
const material29 = new THREE.MeshBasicMaterial({ map: texture2 });
const material30 = new THREE.MeshBasicMaterial({ map: texture3 });
const material31 = new THREE.MeshBasicMaterial({ map: texture4 });
const material32 = new THREE.MeshBasicMaterial({ map: texture5 });
const material33 = new THREE.MeshBasicMaterial({ map: texture6 });
const material34 = new THREE.MeshBasicMaterial({ map: texture7 });
const material35 = new THREE.MeshBasicMaterial({ map: texture8 });
const material36 = new THREE.MeshBasicMaterial({ map: texture9 });
const material37 = new THREE.MeshBasicMaterial({ map: texture10 });
const material38 = new THREE.MeshBasicMaterial({ map: texture11 });
const material39 = new THREE.MeshBasicMaterial({ map: texture12 });
const material40 = new THREE.MeshBasicMaterial({ map: texture13 });
const material41 = new THREE.MeshBasicMaterial({ map: texture14 });
const material42 = new THREE.MeshBasicMaterial({ map: texture15 });
const material43 = new THREE.MeshBasicMaterial({ map: texture16 });
const material44 = new THREE.MeshBasicMaterial({ map: texture17 });

// Crear muros (meshes) con diferentes materiales
const wall1 = new THREE.Mesh(wallGeometry, material1);
const wall2 = new THREE.Mesh(wallGeometry, material2);
const wall3 = new THREE.Mesh(wallGeometry, material3);
const wall4 = new THREE.Mesh(wallGeometry, material4);
const wall5 = new THREE.Mesh(wallGeometry, material5);
const wall6 = new THREE.Mesh(wallGeometry, material6);
const wall7 = new THREE.Mesh(wallGeometry, material7);
const wall8 = new THREE.Mesh(wallGeometry, material8);
const wall9 = new THREE.Mesh(wallGeometry, material9);
const wall10 = new THREE.Mesh(wallGeometry, material10);
const wall11 = new THREE.Mesh(wallGeometry, material11);
const wall12 = new THREE.Mesh(wallGeometry, material12);
const wall13 = new THREE.Mesh(wallGeometry, material13);
const wall14 = new THREE.Mesh(wallGeometry, material14);
const wall15 = new THREE.Mesh(wallGeometry, material15);
const wall16 = new THREE.Mesh(wallGeometry, material16);
const wall17 = new THREE.Mesh(wallGeometry, material17);
const wall18 = new THREE.Mesh(wallGeometry, material18);
const wall19 = new THREE.Mesh(wallGeometry, material19);
const wall20 = new THREE.Mesh(wallGeometry, material20);
const wall21 = new THREE.Mesh(wallGeometry, material21);
const wall22 = new THREE.Mesh(wallGeometry, material22);
const wall23 = new THREE.Mesh(wallGeometry, material23);
const wall24 = new THREE.Mesh(wallGeometry, material24);
const wall25 = new THREE.Mesh(wallGeometry, material25);
const wall26 = new THREE.Mesh(wallGeometry, material26);
const wall27 = new THREE.Mesh(wallGeometry, material27);
const wall28 = new THREE.Mesh(wallGeometry, material28);
const wall29 = new THREE.Mesh(wallGeometry, material29);
const wall30 = new THREE.Mesh(wallGeometry, material30);
const wall31 = new THREE.Mesh(wallGeometry, material31);
const wall32 = new THREE.Mesh(wallGeometry, material32);
const wall33 = new THREE.Mesh(wallGeometry, material33);
const wall34 = new THREE.Mesh(wallGeometry, material34);
const wall35 = new THREE.Mesh(wallGeometry, material35);
const wall36 = new THREE.Mesh(wallGeometry, material36);
const wall37 = new THREE.Mesh(wallGeometry, material37);
const wall38 = new THREE.Mesh(wallGeometry, material38);
const wall39 = new THREE.Mesh(wallGeometry, material39);
const wall40 = new THREE.Mesh(wallGeometry, material40);
const wall41 = new THREE.Mesh(wallGeometry, material41);
const wall42 = new THREE.Mesh(wallGeometry, material42);
const wall43 = new THREE.Mesh(wallGeometry, material43);
const wall44 = new THREE.Mesh(wallGeometry, material44);

// Posicionar los muros en distintas coordenadas

//Primer pasillo izquierda
wall1.position.set(-24.3, 1.7, 0);
wall2.position.set(-24.3, 1.7, 5);
wall3.position.set(-24.3, 1.7, 10);
wall4.position.set(-24.3, 1.7, 15);
wall5.position.set(-24.3, 1.7, 20);
//Primer pasillo derecha
wall6.position.set(-20.7, 1.7, 5);
wall7.position.set(-20.7, 1.7, 10);
wall8.position.set(-20.7, 1.7, 15);
wall9.position.set(-20.7, 1.7, 20);

//Segundo pasillo izquierda
wall10.position.set(-5, 1.7, -1.8);
wall11.position.set(-10, 1.7, -1.8);
wall12.position.set(-15, 1.7, -1.8);
wall13.position.set(-20, 1.7, -1.8);
//Segundo pasillo derecha
wall14.position.set(-5, 1.7, 1.8);
wall15.position.set(-10, 1.7, 1.8);
wall16.position.set(-15, 1.7, 1.8);

//Pasillo niña izquierda
wall17.position.set(0.7, 1.7, -5);
wall18.position.set(0.7, 1.7, -10);
wall19.position.set(0.7, 1.7, -15);
wall20.position.set(0.7, 1.7, -20);
//Pasillo niña derecha
wall21.position.set(4.3, 1.7, -5);
wall22.position.set(4.3, 1.7, -10);
wall23.position.set(4.3, 1.7, -15);

//Pasillo niña final izquierda
wall24.position.set(5, 1.7, -24.3);
wall25.position.set(10, 1.7, -24.3);
wall26.position.set(15, 1.7, -24.3);
wall27.position.set(20, 1.7, -24.3);
//Pasillo niña final derecha
wall28.position.set(10, 1.7, -20.7);
wall29.position.set(15, 1.7, -20.7);
wall30.position.set(20, 1.7, -20.7);

//Pasillo niño derecha
wall31.position.set(0.7, 1.7, 5);
wall32.position.set(0.7, 1.7, 10);
wall33.position.set(0.7, 1.7, 15);
wall34.position.set(0.7, 1.7, 20);
//Pasillo niño izquierda
wall35.position.set(4.3, 1.7, 5);
wall36.position.set(4.3, 1.7, 10);
wall37.position.set(4.3, 1.7, 15);

//Pasillo niño final derecha
wall38.position.set(5, 1.7, 24.3);
wall39.position.set(10, 1.7, 24.3);
wall40.position.set(15, 1.7, 24.3);
wall41.position.set(20, 1.7, 24.3);
//Pasillo niño final izquierda
wall42.position.set(10, 1.7, 20.7);
wall43.position.set(15, 1.7, 20.7);
wall44.position.set(20, 1.7, 20.7);

// Coordenadas (x, y, z) para el muro 1
// Rotar el muro 90 grados en el eje Y (π/2 radianes)
wall1.rotation.y = Math.PI / 2;
wall2.rotation.y = Math.PI / 2;
wall3.rotation.y = Math.PI / 2;
wall4.rotation.y = Math.PI / 2;
wall5.rotation.y = Math.PI / 2;

wall6.rotation.y = (3 * Math.PI) / 2;
wall7.rotation.y = (3 * Math.PI) / 2;
wall8.rotation.y = (3 * Math.PI) / 2;
wall9.rotation.y = (3 * Math.PI) / 2;

//wall10.rotation.y = Math.PI;
//wall11.rotation.y = Math.PI;
//wall12.rotation.y = Math.PI;
//wall13.rotation.y = Math.PI;

wall14.rotation.y = Math.PI;
wall15.rotation.y = Math.PI;
wall16.rotation.y = Math.PI;

wall17.rotation.y = Math.PI / 2;
wall18.rotation.y = Math.PI / 2;
wall19.rotation.y = Math.PI / 2;
wall20.rotation.y = Math.PI / 2;

wall21.rotation.y = (3 * Math.PI) / 2;
wall22.rotation.y = (3 * Math.PI) / 2;
wall23.rotation.y = (3 * Math.PI) / 2;

//wall24.rotation.y = Math.PI;
//wall25.rotation.y = Math.PI;
//wall26.rotation.y = Math.PI;
//wall27.rotation.y = Math.PI;

wall28.rotation.y = Math.PI;
wall29.rotation.y = Math.PI;
wall30.rotation.y = Math.PI;

wall31.rotation.y = Math.PI / 2;
wall32.rotation.y = Math.PI / 2;
wall33.rotation.y = Math.PI / 2;
wall34.rotation.y = Math.PI / 2;

wall35.rotation.y = (3 * Math.PI) / 2;
wall36.rotation.y = (3 * Math.PI) / 2;
wall37.rotation.y = (3 * Math.PI) / 2;

wall38.rotation.y = Math.PI;
wall39.rotation.y = Math.PI;
wall40.rotation.y = Math.PI;
wall41.rotation.y = Math.PI;

//wall42.rotation.y = Math.PI;
//wall43.rotation.y = Math.PI;
//wall44.rotation.y = Math.PI;

// Añadir los muros a la escena
scene.add(wall1);
scene.add(wall2);
scene.add(wall3);
scene.add(wall4);
scene.add(wall5);
scene.add(wall6);
scene.add(wall7);
scene.add(wall8);
scene.add(wall9);
scene.add(wall10);
scene.add(wall11);
scene.add(wall12);
scene.add(wall13);
scene.add(wall14);
scene.add(wall15);
scene.add(wall16);
scene.add(wall17);
scene.add(wall18);
scene.add(wall19);
scene.add(wall20);
scene.add(wall21);
scene.add(wall22);
scene.add(wall23);
scene.add(wall24);
scene.add(wall25);
scene.add(wall26);
scene.add(wall27);
scene.add(wall28);
scene.add(wall29);
scene.add(wall30);
scene.add(wall31);
scene.add(wall32);
scene.add(wall33);
scene.add(wall34);
scene.add(wall35);
scene.add(wall36);
scene.add(wall37);
scene.add(wall38);
scene.add(wall39);
scene.add(wall40);
scene.add(wall41);
scene.add(wall42);
scene.add(wall43);
scene.add(wall44);

function inicio() {
  // Obtener los valores del formulario
  const nombre = document.getElementById("txt_nombre").value;
  const correo = document.getElementById("txt_correo").value;
  const regalo = document.getElementById("txt_regalo").value;

  // Crear un objeto FormData para enviar al backend
  const formData = new FormData();
  formData.append("txt_nombre", nombre);
  formData.append("txt_correo", correo);
  formData.append("txt_regalo", regalo);

  // Enviar datos a enviar_correo.php
  fetch("enviar_correo.php", {
    method: "POST",
    body: formData,
  })
    .then((response) => {
      if (response.ok) {
        // Redirigir a index.html luego del envío
        window.location.href = "index.html";
      } else {
        alert("Error al enviar la carta.");
      }
    })
    .catch((error) => {
      console.error("Error:", error);
      alert("Ocurrió un error al enviar.");
    });
}
