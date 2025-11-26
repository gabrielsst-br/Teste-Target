# 📘 **README – JavaScript Coding Exercises**

This repository contains solutions for **three practical JavaScript exercises** involving:

1. Commission calculation based on sales
2. Stock movement and product creation
3. Interest (late fee) calculation based on due date

Each solution is written in clean JavaScript and can be executed using **Node.js**.

---

---

# 🔹 **1. Sales Commission Calculator**

### 📄 Description

This program reads a JSON with sales records and calculates the commission for each seller according to the rules:

* Sales **under R$100.00** → no commission
* Sales **between R$100.00 and R$499.99** → **1%**
* Sales **from R$500.00 and above** → **5%**

Commissions are summed per seller, and the total is displayed.

---

### ▶️ How to Use

1. Save the script as `comissoes.js`
2. Run in the terminal:

```bash
node comissoes.js
```

The script will output something like:

```
João Silva: R$ 425.62
Maria Souza: R$ 392.45
Carlos Oliveira: R$ 310.25
Ana Lima: R$ 350.40
```

---

---

# 🔹 **2. Stock Movement & Product Creation**

### 📄 Description

This program manages stock movements.
It uses a JSON list of products and allows:

* Updating the stock of an existing product
* Adding a new product when not found
* Applying positive (entry) or negative (exit) movements
* Ensuring **final stock can never be negative**

A new product automatically receives a `codigoProduto` equal to the **last existing one + 1**.

---

### ▶️ How to Use

1. Save the script as `estoque.js`
2. Run:

```bash
node estoque.js
```

Inside the code, you can call:

```javascript
atualizarOuCriarProduto("Caneta Azul", -50);
atualizarOuCriarProduto("Apontador Rosa", 20);
```

The final `data.estoque` array will reflect all movements.

---

### ✔️ Important Rules

* A negative movement may be entered, but
  **if the final stock becomes negative → it is automatically set to 0**
* New products never start with a negative balance

---

---

# 🔹 **3. Late Fee Calculator (2.5% per day)**

### 📄 Description

This script calculates late fees based on:

* Original value
* Due date
* Current date (today)

The fee is **2.5% per day of delay**.

This version includes:

* Brazilian currency formatting (R$)
* Terminal input using `readline`
* Automatic calculation of days in delay

---

### ▶️ How to Use

1. Save the file as `juros.js`
2. Run:

```bash
node juros.js
```

3. Enter the value and due date when prompted:

```
Digite o valor original (ex: 1000): 800
Digite a data de vencimento (formato YYYY-MM-DD): 2025-01-10
```

Output:

```
📅 Dias de atraso: 06
💰 Juros: R$ 150,00
💵 Valor final: R$ 1.150,00
```

---

---

# 📦 Requirements

To run all scripts, you must have:

* **Node.js 14+**
* A terminal (Windows CMD, PowerShell, macOS Terminal, Linux shell)

Check your Node version:

```bash
node -v
```

---

# 🧩 Folder Structure Suggestion

```
/
├── comissoes.js
├── estoque.js
├── juros.js
└── README.md
```
