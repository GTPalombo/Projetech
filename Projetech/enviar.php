<?php
/**
 * enviar.php — Projetech
 * Processa o formulário de contato e envia e-mail
 * Versão: 2.0.0
 */

// Cabeçalho para requisições AJAX
header("Content-Type: text/plain; charset=UTF-8");

// Permitir apenas POST
if ($_SERVER["REQUEST_METHOD"] !== "POST") {
    http_response_code(405);
    exit("Método não permitido.");
}

// ── Sanitização ──────────────────────────
function sanitize(string $input): string {
    return htmlspecialchars(strip_tags(trim($input)), ENT_QUOTES, "UTF-8");
}

$nome     = sanitize($_POST["nome"]     ?? "");
$email    = sanitize($_POST["email"]    ?? "");
$telefone = sanitize($_POST["telefone"] ?? "");
$empresa  = sanitize($_POST["empresa"]  ?? "");
$servico  = sanitize($_POST["servico"]  ?? "");
$mensagem = sanitize($_POST["mensagem"] ?? "");

// ── Validação ─────────────────────────────
$erros = [];

if (empty($nome))     $erros[] = "Nome é obrigatório.";
if (empty($email) || !filter_var($email, FILTER_VALIDATE_EMAIL))
    $erros[] = "E-mail inválido.";
if (empty($telefone)) $erros[] = "Telefone é obrigatório.";
if (empty($servico))  $erros[] = "Serviço é obrigatório.";
if (empty($mensagem)) $erros[] = "Mensagem é obrigatória.";

if (!empty($erros)) {
    http_response_code(422);
    exit("Erro: " . implode(" | ", $erros));
}

// ── Envio do e-mail ───────────────────────
$destino = "gabrielt.palombo@gmail.com";
$assunto = "Novo contato via site — Projetech";

$corpo  = "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━\n";
$corpo .= "  NOVO CONTATO — PROJETECH\n";
$corpo .= "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━\n\n";
$corpo .= "Nome:     $nome\n";
$corpo .= "E-mail:   $email\n";
$corpo .= "Telefone: $telefone\n";
$corpo .= "Empresa:  " . ($empresa ?: "Não informada") . "\n";
$corpo .= "Serviço:  $servico\n\n";
$corpo .= "Mensagem:\n$mensagem\n\n";
$corpo .= "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━\n";
$corpo .= "Enviado em: " . date("d/m/Y H:i:s") . "\n";

$headers  = "From: Projetech Site <noreply@projetech.com.br>\r\n";
$headers .= "Reply-To: $email\r\n";
$headers .= "X-Mailer: PHP/" . phpversion() . "\r\n";
$headers .= "MIME-Version: 1.0\r\n";
$headers .= "Content-Type: text/plain; charset=UTF-8\r\n";

if (mail($destino, $assunto, $corpo, $headers)) {
    http_response_code(200);
    echo "Mensagem enviada com sucesso!";
} else {
    http_response_code(500);
    echo "Erro ao enviar. Tente novamente mais tarde.";
}
?>
