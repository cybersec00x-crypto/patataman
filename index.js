require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');
const Article = require('./models/patata_Sch');

const app = express();
const port = 3000;

app.set('view engine', 'ejs');
app.use(express.static('public'));
app.use(express.urlencoded({ extended: true }));
app.use(express.json({ limit: '5kb' }));

// الصفحة الرئيسية (EJS)
app.get('/', (req, res) => {
  Article.find().sort({ _id: -1 }).limit(20)
    .then((reviews) => res.render('index', { reviews }))
    .catch((err) => {
      console.log(err);
      res.sendStatus(500);
    });
});
app.get('/robots.txt',(req,res) =>{
  res.render('robots.txt');
});
app.get('/sitemap',(req,res) =>{
  res.render('sitemap.xml');
});



// جلب الآراء بصيغة JSON للـ fetch
app.get('/reviews', (req, res) => {
  Article.find().sort({ _id: -1 }).limit(20)
    .then((docs) => res.json(docs))
    .catch((err) => {
      console.log(err);
      res.sendStatus(500);
    });
});

// حفظ رأي جديد
app.post('/', (req, res) => {
  const name = String(req.body.name || '').trim().slice(0, 30);
  const review = String(req.body.review || '').trim().slice(0, 300);

  if (name.length < 2 || review.length < 3) {
    return res.status(400).json({ error: 'Invalid input' });
  }

  const article = new Article({ name, review });
  article.save()
    .then((saved) => res.status(201).json(saved))
    .catch((err) => {
      console.log(err);
      res.sendStatus(500);
    });
});

mongoose.connect(process.env.MONGO_URI)
  .then(() => {
    app.listen(port, () => {
      console.log(`http://localhost:${port}`);
    });
  })
  .catch((err) => {
    console.log(err);
  });
