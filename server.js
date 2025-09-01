const express = require("express");
const cors = require("cors");
const app = express();
const PORT = 5000;

app.use(cors());
app.use(express.json());

// Caesar Cipher function
function caesarCipher(text, shift) {
  return text.split("").map(char => {
    if (/[a-z]/.test(char)) {
      return String.fromCharCode((char.charCodeAt(0) - 97 + shift + 26) % 26 + 97);
    } else if (/[A-Z]/.test(char)) {
      return String.fromCharCode((char.charCodeAt(0) - 65 + shift + 26) % 26 + 65);
    } else {
      return char; // non-alphabet characters remain same
    }
  }).join("");
}

// Encrypt API
app.post("/encrypt", (req, res) => {
  const { message, shift } = req.body;
  const encrypted = caesarCipher(message, shift);
  res.json({ encrypted });
});

// Decrypt API
app.post("/decrypt", (req, res) => {
  const { message, shift } = req.body;
  const decrypted = caesarCipher(message, -shift);
  res.json({ decrypted });
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});