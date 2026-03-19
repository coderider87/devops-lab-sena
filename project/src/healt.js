// Función simple que simula un "endpoint health"

function healthCheck() {
  return {
    status: "ok",
    message: "El sistema funciona correctamente"
  };
}

// Exportamos la función
module.exports = healthCheck;