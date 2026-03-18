const healthCheck = require("../src/health");

// Prueba muy básica sin librerías externas
function testHealth() {
  const result = healthCheck();

  if (result.status === "ok") {
    console.log("✅ Test 1 pasado");
  } else {
    console.log("❌ Test 1 falló");
  }

  if (result.message.length > 0) {
    console.log("✅ Test 2 pasado");
  } else {
    console.log("❌ Test 2 falló");
  }
}

// Ejecutar test
testHealth();