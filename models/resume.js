const db = require('./database');

class Resume {
  // Create a new resume
  static create(data, callback) {
    const { userEmail, name, email, phone, address, education, skills, languages, photoPath } = data;
    db.run(`
      INSERT INTO resumes (user_email, name, email, phone, address, education, skills, languages, photo_path)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)
    `, [userEmail, name, email, phone, address, JSON.stringify(education), JSON.stringify(skills), JSON.stringify(languages), photoPath], function(err) {
      if (err) {
        return callback(err);
      }
      callback(null, { id: this.lastID });
    });
  }

  // Find resumes by user email
  static findByUserEmail(userEmail, callback) {
    db.all('SELECT * FROM resumes WHERE user_email = ?', [userEmail], (err, rows) => {
      if (err) {
        return callback(err);
      }
      // Parse JSON fields
      const resumes = rows.map(row => ({
        ...row,
        education: JSON.parse(row.education || '[]'),
        skills: JSON.parse(row.skills || '[]'),
        languages: JSON.parse(row.languages || '[]')
      }));
      callback(null, resumes);
    });
  }

  // Find resume by ID
  static findById(id, callback) {
    db.get('SELECT * FROM resumes WHERE id = ?', [id], (err, row) => {
      if (err) {
        return callback(err);
      }
      if (row) {
        row.education = JSON.parse(row.education || '[]');
        row.skills = JSON.parse(row.skills || '[]');
        row.languages = JSON.parse(row.languages || '[]');
      }
      callback(null, row);
    });
  }
}

module.exports = Resume;