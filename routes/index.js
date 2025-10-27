const express = require('express');
const router = express.Router();

router.get('/', (req, res) => {
  res.redirect('/admin/projects');
});

module.exports = router;
