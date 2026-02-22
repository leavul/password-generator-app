import { PasswordCharOptionsType } from "@/constants/passwordCharOptions";
import { PasswordStrengthLabel } from "@/constants/passwordStrength";

type GetPasswordStrengthLabelType = {
  passwordLength: number;
  selectedPasswordCharOptions: PasswordCharOptionsType;
};

export function getPasswordStrengthLabel({
  passwordLength,
  selectedPasswordCharOptions
}: GetPasswordStrengthLabelType): PasswordStrengthLabel {

  const {
    hasLowercase,
    hasUppercase,
    hasNumbers,
    hasSymbols
  } = selectedPasswordCharOptions;

  const charTypes = [
    hasLowercase,
    hasUppercase,
    hasNumbers,
    hasSymbols
  ].filter(Boolean).length;

  const hasNumberOrSymbol = hasNumbers || hasSymbols;
  const hasNumberAndSymbol = hasNumbers && hasSymbols;

  if (passwordLength <= 0 || charTypes === 0) return undefined;

  if (passwordLength < 8 || charTypes === 1) return 'TOO WEAK';

  if (
    passwordLength >= 12 &&
    charTypes >= 3 &&
    hasNumberAndSymbol
  ) return 'STRONG';

  if (
    passwordLength >= 10 &&
    charTypes >= 2 &&
    hasNumberOrSymbol
  ) return 'MEDIUM';

  return 'WEAK';
}
