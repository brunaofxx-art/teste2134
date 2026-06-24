# 🌦️ API de Clima para StreamElements — Brasil

API gratuita para usar no seu chatbot do StreamElements.  
Funciona com **cidades, bairros, setores e distritos** de todo o Brasil.  
Usa a [Open-Meteo](https://open-meteo.com/) — **100% gratuita, sem chave de API**.

---

## 🚀 Como hospedar no Vercel (5 minutos)

### Passo 1 — Criar conta e instalar o Vercel CLI
1. Acesse [vercel.com](https://vercel.com) e crie uma conta gratuita
2. Instale o Vercel CLI no seu computador:
   ```
   npm install -g vercel
   ```

### Passo 2 — Fazer o deploy
1. Coloque os arquivos em uma pasta (ex: `weather-api`)
2. Abra o terminal nessa pasta
3. Execute:
   ```
   vercel
   ```
4. Siga as perguntas (pode apertar Enter em tudo)
5. Pronto! Você vai receber uma URL tipo:
   ```
   https://weather-api-seuusuario.vercel.app
   ```

---

## 📡 Como usar no StreamElements

### Sintaxe básica
```
$(urlfetch https://SUA-URL.vercel.app/clima?local=BAIRRO,CIDADE)
```

### ✅ Exemplos reais

**Setor Sul em Goiânia:**
```
$(urlfetch https://SUA-URL.vercel.app/clima?local=Setor+Sul,Goiania)
```

**Copacabana no Rio:**
```
$(urlfetch https://SUA-URL.vercel.app/clima?local=Copacabana,Rio+de+Janeiro)
```

**Cidade qualquer:**
```
$(urlfetch https://SUA-URL.vercel.app/clima?local=Uberlandia,MG)
```

**Só com a cidade:**
```
$(urlfetch https://SUA-URL.vercel.app/clima?local=Palmas,TO)
```

---

## 🎮 Configurar Comando no StreamElements

1. Acesse o painel do StreamElements → **Chatbot** → **Comandos**
2. Clique em **Adicionar Comando**
3. Configure assim:

| Campo | Valor |
|-------|-------|
| **Comando** | `!clima` |
| **Resposta** | `$(urlfetch https://SUA-URL.vercel.app/clima?local=$(1),$(2))` |
| **Cooldown** | 10 segundos |

**Uso no chat:**
```
!clima Setor Sul Goiania
!clima Copacabana Rio de Janeiro  
!clima Centro Brasilia
```

### Comando fixo para sua cidade:
```
!climagoiania → $(urlfetch https://SUA-URL.vercel.app/clima?local=Goiania,GO)
```

---

## 📤 Exemplo de resposta

```
Setor Sul, Goiânia: ☀️ 28.3 °C (82.9 °F). Sensação: 31.1 °C (88.0 °F). 
Parcialmente nublado. Vento Norte a 12.4 km/h (7.7 mph). Umidade: 65%. 
Visibilidade: 10 km (6 mi). Pressão: 1013 hPa.
```

---

## 🗺️ Locais que funcionam

| Tipo | Exemplo |
|------|---------|
| Bairro | `Moema,Sao+Paulo` |
| Setor | `Setor+Bueno,Goiania` |
| Setor | `Setor+Oeste,Goiania` |
| Cidade | `Anapolis,GO` |
| Capital | `Brasilia,DF` |
| Interior | `Jatai,GO` |
| Zona rural | `Formosa,GO` |

> **Dica:** Use `+` no lugar de espaço na URL. Ex: `Setor+Sul` = "Setor Sul"

---

## ❓ Dúvidas

**E se o bairro não for reconhecido?**  
A API usa o nome da cidade automaticamente e exibe o bairro no resultado.

**Precisa de chave de API?**  
Não! A Open-Meteo é 100% gratuita.

**Com que frequência atualiza?**  
A cada 15 minutos aproximadamente.
