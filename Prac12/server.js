const express = require('express');
const path = require('path');
const app = express();
const port = 3000;

// Middleware to parse form data
app.use(express.urlencoded({ extended: true }));
app.use(express.static('public'));

// Serve the calculator form
app.get('/', (req, res) => {
  res.send(`
    <!DOCTYPE html>
    <html lang="en">
    <head>
        <meta charset="UTF-8">
        <meta name="viewport" content="width=device-width, initial-scale=1.0">
        <title>Kids Calculator</title>
        <style>
            body {
                font-family: 'Comic Sans MS', cursive, sans-serif;
                background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
                margin: 0;
                padding: 20px;
                min-height: 100vh;
                display: flex;
                justify-content: center;
                align-items: center;
            }
            
            .calculator-container {
                background: white;
                border-radius: 20px;
                padding: 30px;
                box-shadow: 0 10px 30px rgba(0,0,0,0.2);
                max-width: 400px;
                width: 100%;
                text-align: center;
            }
            
            h1 {
                color: #4a5568;
                margin-bottom: 30px;
                font-size: 2.5em;
                text-shadow: 2px 2px 4px rgba(0,0,0,0.1);
            }
            
            .form-group {
                margin-bottom: 20px;
                text-align: left;
            }
            
            label {
                display: block;
                margin-bottom: 8px;
                font-size: 1.2em;
                color: #2d3748;
                font-weight: bold;
            }
            
            input[type="number"] {
                width: 100%;
                padding: 15px;
                border: 3px solid #e2e8f0;
                border-radius: 10px;
                font-size: 1.1em;
                box-sizing: border-box;
                transition: border-color 0.3s;
            }
            
            input[type="number"]:focus {
                outline: none;
                border-color: #667eea;
            }
            
            .operation-buttons {
                display: grid;
                grid-template-columns: 1fr 1fr;
                gap: 15px;
                margin: 25px 0;
            }
            
            button {
                padding: 15px 20px;
                font-size: 1.3em;
                font-weight: bold;
                border: none;
                border-radius: 10px;
                cursor: pointer;
                transition: all 0.3s;
                font-family: 'Comic Sans MS', cursive, sans-serif;
            }
            
            .add-btn {
                background: #48bb78;
                color: white;
            }
            
            .subtract-btn {
                background: #ed8936;
                color: white;
            }
            
            .multiply-btn {
                background: #667eea;
                color: white;
            }
            
            .divide-btn {
                background: #e53e3e;
                color: white;
            }
            
            button:hover {
                transform: translateY(-2px);
                box-shadow: 0 5px 15px rgba(0,0,0,0.2);
            }
            
            .result {
                margin-top: 25px;
                padding: 20px;
                background: #f7fafc;
                border-radius: 10px;
                border-left: 5px solid #667eea;
            }
            
            .result h2 {
                color: #2d3748;
                margin: 0 0 10px 0;
            }
            
            .result-value {
                font-size: 2em;
                font-weight: bold;
                color: #667eea;
            }
            
            .error {
                color: #e53e3e;
                background: #fed7d7;
                border-left-color: #e53e3e;
            }
            
            .fun-emoji {
                font-size: 2em;
                margin: 0 10px;
            }
        </style>
    </head>
    <body>
        <div class="calculator-container">
            <h1>🧮 Kids Calculator 🧮</h1>
            
            <form id="calculatorForm">
                <div class="form-group">
                    <label for="num1">First Number:</label>
                    <input type="number" id="num1" name="num1" required step="any" placeholder="Enter first number">
                </div>
                
                <div class="form-group">
                    <label for="num2">Second Number:</label>
                    <input type="number" id="num2" name="num2" required step="any" placeholder="Enter second number">
                </div>
                
                <div class="operation-buttons">
                    <button type="button" class="add-btn" onclick="calculate('add')">
                        ➕ Add
                    </button>
                    <button type="button" class="subtract-btn" onclick="calculate('subtract')">
                        ➖ Subtract
                    </button>
                    <button type="button" class="multiply-btn" onclick="calculate('multiply')">
                        ✖️ Multiply
                    </button>
                    <button type="button" class="divide-btn" onclick="calculate('divide')">
                        ➗ Divide
                    </button>
                </div>
            </form>
            
            <div id="result" class="result" style="display: none;">
                <h2>Result:</h2>
                <div id="resultValue" class="result-value"></div>
            </div>
        </div>

        <script>
            async function calculate(operation) {
                const num1 = document.getElementById('num1').value;
                const num2 = document.getElementById('num2').value;
                const resultDiv = document.getElementById('result');
                const resultValue = document.getElementById('resultValue');
                
                // Clear previous results
                resultDiv.classList.remove('error');
                
                try {
                    const response = await fetch('/calculate', {
                        method: 'POST',
                        headers: {
                            'Content-Type': 'application/x-www-form-urlencoded',
                        },
                        body: new URLSearchParams({
                            num1: num1,
                            num2: num2,
                            operation: operation
                        })
                    });
                    
                    const data = await response.json();
                    
                    if (data.success) {
                        resultValue.innerHTML = \`
                            <span class="fun-emoji">\${getOperationEmoji(operation)}</span>
                            \${data.calculation} = \${data.result}
                            <span class="fun-emoji">🎉</span>
                        \`;
                        resultDiv.style.display = 'block';
                    } else {
                        resultValue.textContent = data.error;
                        resultDiv.classList.add('error');
                        resultDiv.style.display = 'block';
                    }
                } catch (error) {
                    resultValue.textContent = 'Something went wrong! Please try again.';
                    resultDiv.classList.add('error');
                    resultDiv.style.display = 'block';
                }
            }
            
            function getOperationEmoji(operation) {
                const emojis = {
                    'add': '🎈',
                    'subtract': '🌟',
                    'multiply': '🚀',
                    'divide': '🎯'
                };
                return emojis[operation] || '✨';
            }
        </script>
    </body>
    </html>
  `);
});

// Handle calculator operations
app.post('/calculate', (req, res) => {
  const { num1, num2, operation } = req.body;
  
  // Validate inputs
  if (!num1 || !num2 || !operation) {
    return res.json({
      success: false,
      error: 'Please fill in both numbers! '
    });
  }
  
  // Convert to numbers and validate
  const number1 = parseFloat(num1);
  const number2 = parseFloat(num2);
  
  if (isNaN(number1) || isNaN(number2)) {
    return res.json({
      success: false,
      error: 'Please enter valid numbers only! No letters allowed! 📝'
    });
  }
  
  let result;
  let calculationString;
  
  try {
    switch (operation) {
      case 'add':
        result = number1 + number2;
        calculationString = `${number1} + ${number2}`;
        break;
      case 'subtract':
        result = number1 - number2;
        calculationString = `${number1} - ${number2}`;
        break;
      case 'multiply':
        result = number1 * number2;
        calculationString = `${number1} × ${number2}`;
        break;
      case 'divide':
        if (number2 === 0) {
          return res.json({
            success: false,
            error: 'Cannot divide by zero! Try a different number! 🤔'
          });
        }
        result = number1 / number2;
        calculationString = `${number1} ÷ ${number2}`;
        break;
      default:
        return res.json({
          success: false,
          error: 'Invalid operation! Please try again! 🎮'
        });
    }
    
    // Round result to avoid floating point issues
    result = Math.round(result * 1000000) / 1000000;
    
    res.json({
      success: true,
      result: result,
      calculation: calculationString
    });
    
  } catch (error) {
    res.json({
      success: false,
      error: 'Something went wrong with the calculation! Try again! 🔧'
    });
  }
});

// Start the server
app.listen(port, () => {
  console.log(`🎉 Kids Calculator server running at http://localhost:${port}`);
  console.log('Open your web browser and go to the address above!');
});

module.exports = app;