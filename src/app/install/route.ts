export function GET() {
  return new Response(`<!DOCTYPE html>
<html lang="es">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="theme-color" content="#0a0a0a">
<link rel="manifest" href="/manifest.json">
<link rel="icon" href="/icons/icon-192.png">
<title>Instalar Workout Tracker</title>
<style>
*{box-sizing:border-box}
body{background:#0a0a0a;color:white;font-family:Arial,sans-serif;text-align:center;margin:0;padding:30px;min-height:100vh;display:grid;place-items:center}
main{width:100%;max-width:420px}
img{width:110px;border-radius:24px}
h1{font-size:30px}
p{color:#aaa;line-height:1.6}
button{background:#a3e635;color:#000;border:0;border-radius:14px;padding:20px;width:100%;font-size:18px;font-weight:bold;cursor:pointer}
button:disabled{opacity:.45;cursor:default}
a{color:#a3e635}
</style>
<script>
let installer = null;

window.addEventListener('beforeinstallprompt', function(e) {
  e.preventDefault();
  installer = e;
  update();
});

function update() {
  const button = document.getElementById('install');
  const status = document.getElementById('status');
  if (!button || !status) return;
  if (window.matchMedia('(display-mode: standalone)').matches) {
    button.disabled = true;
    status.textContent = 'Workout Tracker ya esta instalado.';
  } else if (installer) {
    button.disabled = false;
    status.textContent = 'Todo listo para instalar.';
  }
}

window.addEventListener('appinstalled', function() {
  installer = null;
  document.getElementById('install').disabled = true;
  document.getElementById('status').textContent = '¡Instalacion aceptada! Busca Workout en tu celular.';
});

async function installApp() {
  if (!installer) return;
  const event = installer;
  installer = null;
  document.getElementById('install').disabled = true;
  try {
    await event.prompt();
    const result = await event.userChoice;
    document.getElementById('status').textContent =
      result.outcome === 'accepted'
      ? '¡Instalacion aceptada! Busca Workout en tu celular.'
      : 'Instalacion cancelada. Recarga para volver a intentar.';
  } catch {
    document.getElementById('status').textContent =
      'No se pudo abrir el instalador.';
  }
}
</script>
</head>
<body>
<main>
<img src="/icons/icon-192.png" alt="Workout Tracker">
<h1>WORKOUT <span style="color:#a3e635">TRACKER</span></h1>
<p>Registra. Controla. Progresa.</p>
<p>Tu entrenamiento y tu progreso en una sola aplicacion.</p>
<button id="install" onclick="installApp()" disabled>INSTALAR APLICACION</button>
<p id="status" role="status" style="color:#a3e635;font-size:20px;font-weight:bold">Esperando que Android habilite el instalador.</p>
<a href="/">Abrir Workout Tracker</a>
</main>
<script>update();</script>
</body>
</html>`, {
    headers: {
      'Content-Type': 'text/html; charset=utf-8',
      'Cache-Control': 'no-store'
    }
  });
}

