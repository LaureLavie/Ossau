export const PASSWORD_MIN = 10;
export const PASSWORD_MAX = 128;

/** Message d'erreur en français, ou null si le mot de passe convient. */
export function passwordProblem(password: string): string | null {
  if (password.length < PASSWORD_MIN) return `Le mot de passe doit contenir au moins ${PASSWORD_MIN} caractères.`;
  if (password.length > PASSWORD_MAX) return `Le mot de passe ne doit pas dépasser ${PASSWORD_MAX} caractères.`;
  if (!/[a-zA-Z]/.test(password) || !/\d/.test(password)) return 'Le mot de passe doit mélanger des lettres et des chiffres.';
  return null;
}
