# Aula 4 Switch
Status: Não iniciada
## 🧠 Explicação
Aqui usamos true como parâmetro do switch e fazemos comparações lógicas em cada case.
Essa abordagem é útil quando precisamos lidar com faixas de valores, mas o if...else pode ser mais direto nesses casos.
# 💡 Dicas e Boas Práticas
## 🔹 Use switch para valores fixos ou categóricos
Ele é ideal quando você está comparando variáveis com valores específicos, como dias da semana, categorias ou opções de menu. ^rev-switch-para-valores-fixos
## 🔹 Evite esquecer o break
Sem o break, o código continuará executando os casos subsequentes, comportamento chamado de fall-through. ^rev-encerrar-um-caso-com-break
## 🔹 Utilize o default para cenários não tratados
Sempre que possível, inclua o bloco default para lidar com valores inesperados. ^rev-caso-default
## 🔹 Para faixas de valores, prefira if...else
Embora o switch possa ser usado, o if...else é geralmente mais claro para lidar com comparações lógicas.
# ✅ Resumo da Aula
## 📌 switch
Ideal para comparar uma variável com múltiplos valores fixos.
## 📌 Componentes principais
case, break, default.
## 📌 Quando usar
Quando há várias condições relacionadas a um único valor ou variável.
## 🚀 Prática Recomendada
Pratique implementando diferentes cenários, como classificações, menus e dias da semana!
