
const express = require('express');
const { Pool } = require('pg');
const app = express();

app.set('view engine', 'ejs');
app.use(express.urlencoded({ extended: true }));

const pool = new Pool({
  user: 'admin',
  host: 'university-db', 
  database: 'university_db',
  password: 'password123',
  port: 5432,
});

const ADMIN_PASSWORD = "admin123";

app.get('/', async (req, res) => {
  const announcements = await pool.query("SELECT * FROM announcements ORDER BY id DESC LIMIT 3");
  res.render('index', { announcements: announcements.rows });
});

app.get('/departments', async (req, res) => {
  const depts = await pool.query("SELECT * FROM departments");
  res.render('departments', { departments: depts.rows });
});

app.get('/announcements', async (req, res) => {
  const anns = await pool.query("SELECT * FROM announcements ORDER BY id DESC");
  res.render('announcements', { announcements: anns.rows });
});

app.get('/admin', async (req, res) => {
  if (req.query.pass !== ADMIN_PASSWORD) {
    return res.send('<h1>Access Denied</h1><form><input type="password" name="pass"><button type="submit">Login</button></form>');
  }
  const anns = await pool.query("SELECT * FROM announcements ORDER BY id DESC");
  res.render('admin', { announcements: anns.rows });
});

app.post('/admin/add', async (req, res) => {
  const { title, content } = req.body;
  await pool.query("INSERT INTO announcements (title, content) VALUES ($1, $2)", [title, content]);
  res.redirect('/admin?pass=' + ADMIN_PASSWORD);
});

app.post('/admin/delete/:id', async (req, res) => {
  await pool.query("DELETE FROM announcements WHERE id = $1", [req.params.id]);
  res.redirect('/admin?pass=' + ADMIN_PASSWORD);
});

app.listen(3000, () => console.log('Server running on port 3000'));
