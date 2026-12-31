export interface AuthError {
  code?: string;
  status?: number;
}

/** Messages affichés aux parents. E-mail inconnu et mauvais mot de passe donnent le même. */
export function errorMessage(error: AuthError): string {
  if (error.status === 429) return 'Trop d’essais. Patientez quelques minutes avant de recommencer.';
  switch (error.code) {
    case 'INVALID_EMAIL_OR_PASSWORD': return 'Adresse e-mail ou mot de passe incorrect.';
    case 'USER_ALREADY_EXISTS':
    case 'USER_ALREADY_EXISTS_USE_ANOTHER_EMAIL': return 'Un compte existe déjà avec cette adresse.';
    case 'INVALID_EMAIL': return 'Cette adresse e-mail n’est pas valide.';
    case 'INVALID_PASSWORD': return 'Mot de passe incorrect.';
    case 'INVALID_TOKEN': return 'Ce lien n’est plus valable. Demandez-en un nouveau.';
    case 'CONSENT_REQUIRED': return 'Cochez la case d’accord parental pour créer le compte.';
    default: return 'Une erreur est survenue. Réessayez dans un instant.';
  }
}
