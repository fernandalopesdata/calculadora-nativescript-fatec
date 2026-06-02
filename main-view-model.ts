<!--
  View (MVVM) — UI declarada em XML nativo.
  O data binding {{ }} liga os elementos ao CalcViewModel.
-->
<Page xmlns="http://schemas.nativescript.org/tns.xsd"
      navigatingTo="navigatingTo"
      actionBarHidden="true"
      class="page">

  <GridLayout rows="2*, *, *, *, *, *" columns="*, *, *, *" class="calc">

    <!-- Visor: expressão acumulada + resultado -->
    <StackLayout row="0" colSpan="4" class="visor-box" verticalAlignment="bottom">
      <Label text="{{ expression }}" class="expr" textWrap="false" />
      <Label text="{{ display }}"
             class="{{ hasError ? 'result error' : 'result' }}"
             textWrap="false" />
    </StackLayout>

    <!-- Linha 1: 7 8 9 ÷ -->
    <Button row="1" col="0" text="7" tap="{{ onDigit }}" class="btn" />
    <Button row="1" col="1" text="8" tap="{{ onDigit }}" class="btn" />
    <Button row="1" col="2" text="9" tap="{{ onDigit }}" class="btn" />
    <Button row="1" col="3" text="÷" tap="{{ onOperator }}" class="btn op" />

    <!-- Linha 2: 4 5 6 × -->
    <Button row="2" col="0" text="4" tap="{{ onDigit }}" class="btn" />
    <Button row="2" col="1" text="5" tap="{{ onDigit }}" class="btn" />
    <Button row="2" col="2" text="6" tap="{{ onDigit }}" class="btn" />
    <Button row="2" col="3" text="×" tap="{{ onOperator }}" class="btn op" />

    <!-- Linha 3: 1 2 3 − -->
    <Button row="3" col="0" text="1" tap="{{ onDigit }}" class="btn" />
    <Button row="3" col="1" text="2" tap="{{ onDigit }}" class="btn" />
    <Button row="3" col="2" text="3" tap="{{ onDigit }}" class="btn" />
    <Button row="3" col="3" text="-" tap="{{ onOperator }}" class="btn op" />

    <!-- Linha 4: 0 . + -->
    <Button row="4" col="0" colSpan="2" text="0" tap="{{ onDigit }}" class="btn zero" />
    <Button row="4" col="2" text="." tap="{{ onDecimal }}" class="btn" />
    <Button row="4" col="3" text="+" tap="{{ onOperator }}" class="btn op" />

    <!-- Linha 5: C = -->
    <Button row="5" col="0" colSpan="3" text="C" tap="{{ onClear }}" class="btn fn" />
    <Button row="5" col="3" text="=" tap="{{ onEquals }}" class="btn op equals" />

  </GridLayout>
</Page>
