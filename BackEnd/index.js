const express = require('express');
const cors = require('cors');
const mysql = require('mysql2/promise');

const app = express();
app.use(cors());
app.use(express.json());

const db = mysql.createPool({
  host: 'localhost',
  user: 'root',
  password: '',
  database: 'mechanic',
});

/* EZEK MÉG A MACSKÁS FELADATRA VANNAK IRVA DE EZ AZ ALAPJA
app.get('/api/bookings', async (req, res) => {
  try {
    const [rows] = await db.query('SELECT * FROM bookings ORDER BY date, time');
    res.send(rows);
  } catch (err) {
    res.status(500).send('Hiba történt az adatbázis lekérdezésekor.');
  }
});

app.post('/api/bookings', async (req, res) => {
  const { name, phone, email, car, service, date, time, description } = req.body;
  try {
    const [result] = await db.query(
      'INSERT INTO bookings (name, phone, email, car, service, date, time, description) VALUES (?, ?, ?, ?, ?, ?, ?, ?)',
      [name, phone, email, car, service, date, time, description]
    );
    res.status(201).send({ id: result.insertId });
  } catch (err) {
    if (err.code === 'ER_DUP_ENTRY') return res.status(409).send('Ez az időpont már foglalt.');
    res.status(500).send('Hiba történt a mentéskor.');
  }
});

app.put('/api/bookings/:id', async (req, res) => {
  const [result] = await db.query('UPDATE bookings SET status = ? WHERE id = ?', [req.body.status, req.params.id]);
  if (result.affectedRows === 0) return res.status(404).send('Nincs ilyen foglalás.');
  res.send({ id: Number(req.params.id), status: req.body.status });
});

app.delete('/api/bookings/:id', async (req, res) => {
  const [result] = await db.query('DELETE FROM bookings WHERE id = ?', [req.params.id]);
  if (result.affectedRows === 0) return res.status(404).send('Nincs ilyen foglalás.');
  res.status(204).send();
});

app.listen(3000, () => console.log('Server is running on port 3000'));
*/