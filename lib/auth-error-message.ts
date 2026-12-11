const authErrorMessages: Record<string, string> = {
  invalid_credentials: "El correo o la contraseña no son correctos.",
  "Invalid login credentials": "El correo o la contraseña no son correctos.",
  email_not_confirmed: "Confirma tu correo antes de iniciar sesión.",
  "Email not confirmed": "Confirma tu correo antes de iniciar sesión.",
  user_already_exists:
    "Este correo ya está registrado. Inicia sesión o recupera la contraseña.",
  email_exists:
    "Este correo ya está registrado. Inicia sesión o recupera la contraseña.",
  "User already registered":
    "Este correo ya está registrado. Inicia sesión o recupera la contraseña.",
  weak_password: "La contraseña debe tener al menos 8 caracteres.",
  "Password should be at least 6 characters":
    "La contraseña debe tener al menos 8 caracteres.",
  email_address_invalid:
    "El formato del correo no es válido. Revísalo e inténtalo de nuevo.",
  "New password should be different from the old password.":
    "Elige una contraseña distinta de la anterior.",
  otp_expired: "El enlace ha caducado o no es válido. Solicita uno nuevo.",
  "Token has expired or is invalid":
    "El enlace ha caducado o no es válido. Solicita uno nuevo.",
  over_email_send_rate_limit:
    "Has solicitado demasiados correos. Espera un momento antes de volver a intentarlo.",
  "Email rate limit exceeded":
    "Has solicitado demasiados correos. Espera un momento e inténtalo de nuevo.",
  signup_disabled:
    "El registro está desactivado. Contacta con la persona que administra la plataforma.",
  redirect_to_not_allowed:
    "No se puede abrir el enlace de confirmación. La dirección debe estar permitida en la configuración de Supabase.",
  "Failed to fetch":
    "No se pudo conectar con el servicio de autenticación. Comprueba tu conexión e inténtalo de nuevo.",
  "Network request failed":
    "No se pudo conectar con el servicio de autenticación. Comprueba tu conexión e inténtalo de nuevo.",
};

export function getSafeAuthErrorDetails(error: unknown): string {
  if (!(error instanceof Error)) {
    return `tipo ${typeof error}`;
  }

  const code =
    "code" in error && typeof error.code === "string" ? error.code : undefined;
  const status =
    "status" in error && typeof error.status === "number"
      ? error.status
      : undefined;

  return [
    error.name,
    code ? `código ${code}` : undefined,
    status ? `estado ${status}` : undefined,
  ]
    .filter(Boolean)
    .join(" · ");
}

export function getAuthErrorMessage(
  error: unknown,
  fallback: string,
): string {
  if (error instanceof Error) {
    const code =
      "code" in error && typeof error.code === "string" ? error.code : undefined;
    const knownMessage =
      (code && authErrorMessages[code]) ?? authErrorMessages[error.message];

    if (knownMessage) return knownMessage;

    if ("status" in error && error.status === 401) {
      return "El servicio de autenticación ha rechazado la solicitud. Contacta con quien administra la plataforma.";
    }

    return fallback;
  }

  return fallback;
}
