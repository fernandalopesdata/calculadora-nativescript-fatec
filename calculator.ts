import { Observable, EventData, Button } from "@nativescript/core";
import { operar, formatar, Operador } from "./models/calculator";

/**
 * ViewModel (MVVM) — estende Observable.
 *
 * Mantém o estado da calculadora e o expõe via propriedades observáveis
 * (display, expression, hasError). Sempre que o estado muda, chamamos
 * notifyPropertyChange, e o data binding {{ }} atualiza a UI nativa sozinho.
 */
export class CalcViewModel extends Observable {
  private _display = "0";
  private _expression = "";
  private _hasError = false;

  // estado interno de cálculo
  private current = "0";
  private acc: number | null = null;
  private pendingOp: Operador | null = null;
  private justEvaluated = false;

  // ---- Propriedades observáveis (ligadas ao XML) ----
  get display(): string {
    return this._display;
  }
  set display(value: string) {
    if (this._display !== value) {
      this._display = value;
      this.notifyPropertyChange("display", value);
    }
  }

  get expression(): string {
    return this._expression;
  }
  set expression(value: string) {
    if (this._expression !== value) {
      this._expression = value;
      this.notifyPropertyChange("expression", value);
    }
  }

  get hasError(): boolean {
    return this._hasError;
  }
  set hasError(value: boolean) {
    if (this._hasError !== value) {
      this._hasError = value;
      this.notifyPropertyChange("hasError", value);
    }
  }

  // ---- Handlers chamados pelos botões (tap) ----

  /** Dígitos 0-9. Lê o texto do botão tocado. */
  onDigit(args: EventData): void {
    const d = (args.object as Button).text;
    if (this._hasError) this.reset(false);
    if (this.justEvaluated) {
      this.current = "0";
      this.justEvaluated = false;
    }
    this.current = this.current === "0" ? d : this.current + d;
    this.display = this.current;
  }

  /** Ponto decimal. */
  onDecimal(): void {
    if (this._hasError) this.reset(false);
    if (this.justEvaluated) {
      this.current = "0";
      this.justEvaluated = false;
    }
    if (!this.current.includes(".")) {
      this.current += ".";
    }
    this.display = this.current;
  }

  /** Operadores + - × ÷. Permite encadeamento (ex: 5 + 3 × 2). */
  onOperator(args: EventData): void {
    const op = (args.object as Button).text as Operador;
    if (this._hasError) return;

    if (this.pendingOp !== null && !this.justEvaluated) {
      this.compute();
      if (this._hasError) return;
    } else {
      this.acc = parseFloat(this.current);
    }

    this.pendingOp = op;
    this.justEvaluated = false;
    this.current = "0";
    this.expression = `${formatar(this.acc as number)} ${op}`;
  }

  /** Calcula o resultado final. */
  onEquals(): void {
    if (this.pendingOp === null || this._hasError) return;
    const b = formatar(parseFloat(this.current));
    this.expression = `${this.expression} ${b} =`;
    this.compute();
    this.pendingOp = null;
    this.justEvaluated = true;
  }

  /** Botão "C": reset completo. */
  onClear(): void {
    this.reset(true);
  }

  // ---- Auxiliares privados ----

  private compute(): void {
    const b = parseFloat(this.current);
    try {
      const r = operar(this.acc ?? 0, b, this.pendingOp as Operador);
      this.acc = r;
      this.current = formatar(r);
      this.hasError = false;
      this.display = this.current;
    } catch {
      this.showError();
    }
  }

  private showError(): void {
    this.acc = null;
    this.pendingOp = null;
    this.hasError = true;
    this.display = "Erro";
  }

  private reset(clearExpression: boolean): void {
    this.current = "0";
    this.acc = null;
    this.pendingOp = null;
    this.justEvaluated = false;
    this.hasError = false;
    this.display = "0";
    if (clearExpression) {
      this.expression = "";
    }
  }
}
