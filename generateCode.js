const bcrypt = require('bcrypt');

const password = 'password123'; // the password you want to hash

// Generate a salt and hash the password
bcrypt.hash(password, 10, (err, hashedPassword) => {
  if (err) throw err;
  console.log('Hashed Password:', hashedPassword);
});
