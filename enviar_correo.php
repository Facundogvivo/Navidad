<?php
// Verificar que la solicitud sea POST
if ($_SERVER["REQUEST_METHOD"] === "POST") {

    // Validar que todos los campos estén presentes
    if (
        isset($_POST['txt_correo']) &&
        isset($_POST['txt_nombre']) &&
        isset($_POST['txt_regalo'])
    ) {
        // Escapar valores para evitar inyecciones básicas
        $email = filter_var(trim($_POST['txt_correo']), FILTER_SANITIZE_EMAIL);
        $nombre = htmlspecialchars(trim($_POST['txt_nombre']));
        $regalo = htmlspecialchars(trim($_POST['txt_regalo']));

        // Validar correo electrónico
        if (!filter_var($email, FILTER_VALIDATE_EMAIL)) {
            http_response_code(400);
            echo "Correo inválido.";
            exit;
        }

        // Construir el mensaje HTML
        $subject = "Carta al viejito pascuero de " . $nombre;
        $message = "
        <html>
        <head>
            <meta charset='utf-8' />
            <title>Carta al viejito pascuero</title>
            <style>
                /* Estilos para la carta */
                .carta {
                max-width: 600px;
                margin: 0 auto;
                padding: 20px;
                border: 2px solid #d72d2d;
                border-radius: 10px;
                background-color: #fff9f9;
                color: #333;
                line-height: 1.5;
                box-shadow: 0px 0px 10px rgba(0, 0, 0, 0.1);
                }

                /* Títulos y detalles */
                .carta h1 {
                color: #d72d2d;
                font-size: 24px;
                text-align: center;
                margin-bottom: 20px;
                }

                .carta p {
                font-size: 18px;
                }

                .firma {
                margin-top: 20px;
                font-size: 18px;
                font-style: italic;
                text-align: right;
                color: #333;
                }
            </style>
        </head>
        <body>
        <div class='carta'>
                <h1>Carta a Viejito Pascuero</h1>
                <p>Querído viejito pascuero:</p>
                <p style='text-align: justify'>
                    Mi nombre es <strong>" . $nombre . "</strong>, este año me he portado muy bien y por eso quería pedirte para esta navidad si me puedes traer de regalo <strong>" . $regalo . "</strong>.
                </p>
                <p>Muchas gracias</p>
                <p class='firma'>Atte. " . $nombre . "</p>
            </div>
        </body>
        </html>
        ";

        // Encabezados para correo HTML
        $headers = "MIME-Version: 1.0\r\n";
        $headers .= "Content-type: text/html; charset=UTF-8\r\n";
        $headers .= "From: Viejito Pascuero <contacto@facundogonzalezvivo.cl>\r\n";

        // Enviar el correo
        if (mail($email, $subject, $message, $headers)) {
            http_response_code(200);
            echo "Correo enviado correctamente.";
        } else {
            http_response_code(500);
            echo "Error al enviar el correo.";
        }

    } else {
        http_response_code(400);
        echo "Faltan datos del formulario.";
    }

} else {
    http_response_code(405); // Método no permitido
    echo "Método no permitido.";
}
?>