/**
 * Model (MVVM) — lógica pura das operações aritméticas.
 *
 * Não conhece a interface, não importa nada do NativeScript:
 * são apenas funções puras, fáceis de testar isoladamente.
 */

export type Operador = "+" | "-" | "×" | "÷";

/**
 * Executa uma operação aritmética entre dois números.
 * Lança Error("Erro") em caso de divisão por zero.
 */
export function operar(a: number, b: number, op: Operador | string): number {
  switch (op) {
    case "+":
      return a + b;
    case "-":
      return a - b;
    case "×":
      return a * b;
    case "÷":
      if (b === 0) {
        throw new Error("Erro");
      }
      return a / b;
    default:
      throw new Error(`Operador inválido: ${op}`);
  }
}

/**
 * Formata um número para exibição no visor:
 * - inteiros sem casas decimais;
 * - decimais com até 8 casas, sem zeros à direita;
 * - valores não finitos viram "Erro".
 */
export function formatar(n: number): string {
  if (!isFinite(n)) {
    return "Erro";
  }
  if (Number.isInteger(n)) {
    return n.toString();
  }
  return parseFloat(n.toFixed(8)).toString();
}
