
const express = require('express');
const { Pool } = require('pg');
const app = express();

app.set('view engine', 'ejs');
app.use(express.urlencoded({ extended: true }));

const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
  ssl: {
    rejectUnauthorized: false
  }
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
    return res.send(`
      <!DOCTYPE html>
       <html>
        <head>
        <title>Admin Login</title>
         <style>
          body {
          font-family: Arial, sans-serif;
           background-color: #f4f4f9;
           display: flex;
          justify-content: center;
           align-items: center;
          height: 100vh;
           margin: 0;
         }
         .login-box {
            background-color: white;
           padding: 30px;
          border-radius: 8px;
          box-shadow: 0 4px 8px rgba(0,0,0,0.1);
           text-align: center;
           width: 300px;
         }
         h1 { color: #333; margin-bottom: 20px; font-size: 24px; }
           input[type="password"] {
          width: 90%;
          padding: 10px;
          margin-bottom: 15px;
          border: 1px solid #ccc;
          border-radius: 4px;
         }
          button {
            width: 100%;
          padding: 10px;
           background-color: #007bff;
            color: white;
          border: none;
            border-radius: 4px;
           cursor: pointer;
          font-size: 16px;
          }
        button:hover { background-color: #0056b3; }
       </style>
      </head>
      <body>
       <div class="login-box">
         <h1>Admin Login</h1>
        <form method="GET" action="/admin">
           <input type="password" name="pass" placeholder="Enter Password" required>
          <button type="submit">Login</button>
           </form>
      </div>
     </body>
     </html>
    `);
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
