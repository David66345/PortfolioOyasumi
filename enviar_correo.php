<!doctype html>
<html>
<head>
<meta charset="utf-8">
<title>Documento sin título</title>
</head>

<body>
	<?php

// Configura aquí tu correo
$destino = "david.real9853@alumnos.udg.mx";

$nombre = $_POST["nombre"];
$correo = $_POST["correo"];
$asunto = $_POST["asunto"];
$mensaje = $_POST["mensaje"];

// Cabeceras
$headers = "From: $correo\r\n";
$headers .= "Reply-To: $correo\r\n";
$headers .= "Content-Type: text/plain; charset=UTF-8\r\n";

$contenido = "Nombre: $nombre\n";
$contenido .= "Correo: $correo\n";
$contenido .= "Asunto: $asunto\n";
$contenido .= "Mensaje:\n$mensaje\n";

if(mail($destino, $asunto, $contenido, $headers)) {
    echo "<h2>Mensaje enviado correctamente. ¡Gracias por contactarme!</h2>";
} else {
    echo "<h2>Error al enviar el mensaje. Inténtalo nuevamente.</h2>";
}

?>

</body>
</html>