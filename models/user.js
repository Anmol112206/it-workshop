const db = require('./database');
const bcrypt = require('bcrypt');

class User {
  // Create a new user
  static create(email, password, callback) {
    const hashedPassword = bcrypt.hashSync(password, 10);
    db.run('INSERT INTO users (email, password) VALUES (?, ?)', [email, hashedPassword], function(err) {
      if (err) {
        return callback(err);
      }
      callback(null, { id: this.lastID, email });
    });
  }

  // Find user by email
  static findByEmail(email, callback) {
    db.get('SELECT * FROM users WHERE email = ?', [email], (err, row) => {
      if (err) {
        return callback(err);
      }
      callback(null, row);
    });
  }

  // Verify password
  static verifyPassword(plainPassword, hashedPassword) {
    return bcrypt.compareSync(plainPassword, hashedPassword);
  }

  // Update OTP
  static updateOTP(email, otp, otpExpiry, callback) {
    db.run('UPDATE users SET otp = ?, otp_expiry = ? WHERE email = ?', [otp, otpExpiry, email], function(err) {
      if (err) {
        return callback(err);
      }
      callback(null, this.changes);
    });
  }

  // Generate 6-digit OTP
  static generateOTP() {
    return Math.floor(100000 + Math.random() * 900000).toString();
  }
}

module.exports = User;