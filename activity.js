var mysql = require('mysql');
var con = mysql.createConnection({
  host: "sql6.freesqldatabase.com",
  user: "sql12796676",       // replace with your username
  password: "your_password", // replace with your password
  database: "sql12796676",   // use your DB name
  port: 3306
});

con.connect(function(err) {
  if (err) throw err;
  console.log("✅ Connected to database!");
  // 1. Create table if not exists
  var createTable = `CREATE TABLE IF NOT EXISTS users (
                       id INT AUTO_INCREMENT PRIMARY KEY,
                       name VARCHAR(50),
                       email VARCHAR(100)
                     )`;

  con.query(createTable, function (err, result) {
    if (err) throw err;
    console.log("🎉 Table 'users' is ready!");
    // 2. Insert multiple records
    var insertSQL = "INSERT INTO users (name, email) VALUES ?";
    var values = [
      ['Alice', 'alice@example.com'],
      ['Bob', 'bob@example.com'],
      ['Charlie', 'charlie@example.com']
    ];

    con.query(insertSQL, [values], function (err, result) {
      if (err) throw err;
      console.log("📥 Records inserted: " + result.affectedRows);

      // 3. Select all records
      con.query("SELECT * FROM users", function (err, result, fields) {
        if (err) throw err;
        console.log("📋 All Users:", result);

        // 4. Select with condition
        var conditionSQL = "SELECT * FROM users WHERE name = 'Alice'";
        con.query(conditionSQL, function (err, result) {
          if (err) throw err;
          console.log("🔍 Filtered Result (name = Alice):", result);

          // 5. Update a record
          var updateSQL = "UPDATE users SET email = 'alice.new@example.com' WHERE name = 'Alice'";
          con.query(updateSQL, function (err, result) {
            if (err) throw err;
            console.log("✏️ Records updated: " + result.affectedRows);

            // 6. Delete a record
            var deleteSQL = "DELETE FROM users WHERE name = 'Charlie'";
            con.query(deleteSQL, function (err, result) {
              if (err) throw err;
              console.log("🗑️ Records deleted: " + result.affectedRows);

              // Final select to confirm changes
              con.query("SELECT * FROM users", function (err, result) {
                if (err) throw err;
                console.log("📋 Final Users Table:", result);

                // Close connection after all queries
                con.end();
              });
            });
          });
        });
      });
    });
  });
});
