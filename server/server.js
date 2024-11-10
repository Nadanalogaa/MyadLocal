const express = require('express')
const app = express()
const path = require('path')
const fs = require('fs')
var https = require('https');
const bodyParser = require("body-parser");
const nodemailer = require("nodemailer");
const generator = require("generate-password");
const multer = require('multer')
//const { findConfigFile } = require('typescript');
//const { parse } = require('csv-parse');
const { google } = require("googleapis");
//const OAuth2 = google.auth.OAuth2;
require("dotenv").config();
const Razorpay = require('razorpay');
//var https = require('https');
var http = require('http');
//const jwt = require('jsonwebtoken');
const crypto = require('crypto');
const cors = require('cors');
var unzipper = require('unzipper');
//const { retail } = require('googleapis/build/src/apis/retail');
const mysql = require('mysql2');
const { userInfo } = require('os');
const bcrypt = require('bcryptjs');

// Accepting CORS for development purpose
app.use(cors({
  origin: 'http://localhost:4300'
}))

// Port
const port = 3000;

// MySQL Database Connection
var connection = mysql.createConnection({
    host     : 'localhost',
    user     : 'root',
    password : 'q2m@123',
    database : 'MyAdLocal'
});

// Https server with SSL certificate credentials
/*
var https = require('https');
var credentials = {
        key: fs.readFileSync('myadlocal.key', 'utf-8'),
        cert: fs.readFileSync('myadlocal_CA_1.pem', 'utf-8'),
        ca: [fs.readFileSync('myadlocal_CA_2.pem', 'utf-8'),
             fs.readFileSync('myadlocal_CA_3.pem', 'utf-8')]};
var httpsServer = https.createServer(credentials, app);
*/

let server = http.Server(app);

// Razor Payment instance
const instance = new Razorpay({
  key_id: "rzp_test_FmQuWkK4OQ2ekn",
  key_secret: "TzwhmJvmSCu8KvC2AKC0fnfw",
});

// Encrypt function
const encrypt = (val) => {
  const encrypted = crypto.publicEncrypt(
    {
      key: RSA_PUBLIC_KEY,
      padding: crypto.constants.RSA_PKCS1_OAEP_PADDING,
      oaepHash: "SHA256"
    },
    Buffer.from(val),
  );
  return encrypted.toString('base64');
};

// E-mail 
process.env.NODE_TLS_REJECT_UNAUTHORIZED = "0";

var transport = nodemailer.createTransport({
  host: "smtp.office365.com",
  port: 587,
  auth: { user: process.env.EMAIL, pass: process.env.PASSWORD},
  secureConnection: true,
  tls: { ciphers: 'SSLv3' }
});

// Multer for file attachments
var upload = multer({ dest: 'upload/'});

// Serving "data" and "media" directories
app.use('/data', express.static(process.cwd() + '/data'))
app.use('/media', express.static(process.cwd() + '/media'))
app.use(express.json());
//app.use(express.urlencoded({ extended: true }));
app.use(
  bodyParser.urlencoded({
    extended: true,
  })
);

// Serve "public" (customer application) and "admin" (Admin application)
app.use(express.static(path.join(__dirname, 'public')))
app.use(express.static(path.join(__dirname, 'admin')))
app.use(express.static(path.join(__dirname, 'media')))
app.use('/media/userguide', express.static(path.join(__dirname, 'media/userguide')));
// Serve "public" (customer application) by default
//app.get('/', (req, res) => {
//  res.sendFile(__dirname + '/public/index.html');
//})

/*
app.get(['/adminlogin', '/admin', '/admin/networkowner', '/admin/retailgroup', 
         '/admin/store', '/admin/screen', '/admin/engineer', '/admin/ticket'], (req, res) => {
  res.sendFile(__dirname + '/admin/index.html');
})
*/

app.get('/api/companyInfo', async (req, res1) => {
    var regNo = req.query.regNo;

    var options = {
        hostname: 'api.companieshouse.gov.uk',
        port: 443,
        path: '/company/' + regNo,
        method: 'GET',
        headers: {
            'Content-Type': 'application/x-www-form-urlencoded',
            'Authorization': 'Basic ' + new Buffer('d537b3df-666c-4f9b-be95-226cf8caafa7' + ':' + '').toString('base64')
        }
    };

    var data = "";
    var req = https.request(options, (res) => {
        res.on('data', (d) => {
          data += d;
        });
        res.on('end', () => {
          var obj = JSON.parse(data);
          console.log(obj);
          var address = obj.registered_office_address.address_line_1 + ', '+ obj.registered_office_address.address_line_2 + ', '+ obj.registered_office_address.country  + ', '+ obj.registered_office_address.locality ;
          res1.send(JSON.stringify({'status': true, 'companyName': obj.company_name,'address':address,'postcode':obj.registered_office_address.postal_code}));
        });
    });

    req.on('error', (e) => {
        console.error(e);
    });

    req.end();
})

app.get('/api/screen', async (req, res) => {
  var result = [];
  connection.query('SELECT ID, SCREEN_TYPE, SCREEN_LOCATION, STORE_NAME, ADDRESS, POST_CODE, COUNTRY,LAT,LON FROM SCREEN ORDER BY ID DESC', function (error, results, fields) {
      if (error) {
          console.log(error);
          res.send(JSON.stringify({status: false}));
          return;
      }
      for(i = 0; i < results.length; i++) {
          result.push({'id': results[i].ID, 'storename': results[i].STORE_NAME, 'screenlocation': results[i].SCREEN_LOCATION, 'screentype': results[i].SCREEN_TYPE, 'phone': results[i].PHONE, 'country': results[i].COUNTRY, 'address': results[i].ADDRESS ,'latidude':results[i].LAT,'longitude':results[i].LON,'postCode':results[i].POST_CODE});
      }
      console.log(results)
      res.send(JSON.stringify(result));
  });
})


// Get Admin Dashboard
app.get('/api/getAdminDashboardData', async (req, res) => {
  var numAdvertisers = 0;
  var numAgencies = 0;
  var numNetworkOwners = 0;
  var numScreens = 0;

  connection.query('SELECT COUNT(ID) AS COUNT FROM ADVERTISER', function (error, results, fields) {
      if(error) {
          console.log(error);
          res.send(JSON.stringify({status: false}));
          return;
      }
      numAdvertisers = results[0].COUNT;

      connection.query('SELECT COUNT(ID) AS COUNT FROM AGENCY', function (error, results, fields) {
          if(error) {
              console.log(error);
              res.send(JSON.stringify({status: false}));
              return;
          }
          numAgencies = results[0].COUNT;
          connection.query('SELECT COUNT(ID) AS COUNT FROM NETWORKOWNER', function (error, results, fields) {
              if(error) {
                  console.log(error);
                  res.send(JSON.stringify({status: false}));
                  return;
              }
              numNetworkOwners = results[0].COUNT;
              res.send(JSON.stringify({numAdvertisers: numAdvertisers, numAgencies: numAgencies, numNetworkOwners: numNetworkOwners, numScreens: numScreens}));
          });
      });
  });
})

// Advertiser/Agency/Network Owner Login Authentication
app.get('/api/login', async (req, res) => {
  connection.query("SELECT ID, PASSWORD, FIRSTNAME, LASTNAME FROM ADVERTISER WHERE EMAIL='" + req.query.username + "'", function (error, results, fields) {
    if(error) {
        console.log(error);
        res.send(JSON.stringify({status: false}));
        return;
    }

    var result = null;
    if(results.length > 0) {
        result = bcrypt.compareSync(req.query.password, results[0].PASSWORD);
    }

    if (result) {
        res.send(JSON.stringify({'status': true, 'authToken': '', 'role': 'advertiser', 'role2': '', 'id': results[0].ID, 'firstName': results[0].FIRSTNAME, 'lastName': results[0].LASTNAME}));
    } 
    else {
        connection.query("SELECT ID, PASSWORD, FIRSTNAME, LASTNAME FROM AGENCY WHERE EMAIL='" + req.query.username + "'", function (error, results, fields) {
            if(error) {
                console.log(error);
                res.send(JSON.stringify({status: false}));
                return;
            }

            if(results.length > 0) {
                var result = bcrypt.compareSync(req.query.password, results[0].PASSWORD);
                if (result) {
                    res.send(JSON.stringify({'status': true, 'authToken': '', 'role': 'agency', 'role2': '', 'id': results[0].ID, 'firstName': results[0].FIRSTNAME, 'lastName': results[0].LASTNAME}));
                } 
                else {
                    res.send(JSON.stringify({'status': false}));
                }
            }
            else {
                connection.query("SELECT ID, PASSWORD, FIRSTNAME, LASTNAME FROM NETWORKOWNER WHERE EMAIL='" + req.query.username + "'", function (error, results, fields) {
                  if(error) {
                      console.log(error);
                      res.send(JSON.stringify({status: false}));
                      return;
                  }
      
                  if(results.length > 0) {
                      var result = bcrypt.compareSync(req.query.password, results[0].PASSWORD);
                      if (result) {
                          res.send(JSON.stringify({'status': true, 'authToken': '', 'role': 'networkowner', 'role2': '', 'id': results[0].ID, 'firstName': results[0].FIRSTNAME, 'lastName': results[0].LASTNAME}));
                      } 
                      else {
                          res.send(JSON.stringify({'status': false}));
                      }
                  }
                  else {
                      res.send(JSON.stringify({'status': false}));
                  }
              });
            }
        });
    }
  });
})

// Admin Login Authentication
app.get('/api/adminlogin', async (req, res) => {
  connection.query("SELECT ID, PASSWORD, FIRSTNAME, LASTNAME FROM ADMIN WHERE EMAIL='" + req.query.username + "'", function (error, results, fields) {
      if(error) {
          console.log(error);
          res.send(JSON.stringify({status: false}));
          return;
      }

      var result = null;
      if(results.length > 0) {
          result = bcrypt.compareSync(req.query.password, results[0].PASSWORD);
      }

      if (result) {
          res.send(JSON.stringify({'status': true, 'authToken': '', 'role': results[0].ROLE, 'role2': results[0].ROLE2, 'id': results[0].ID, 'firstName': results[0].FIRSTNAME, 'lastName': results[0].LASTNAME}));
      } 
      else {
          connection.query("SELECT ID, PASSWORD, FIRSTNAME, LASTNAME FROM STAFF WHERE EMAIL='" + req.query.username + "'", function (error, results, fields) {
              if(error) {
                  console.log(error);
                  res.send(JSON.stringify({status: false}));
                  return;
              }

              if(results.length > 0) {
                  var result = bcrypt.compareSync(req.query.password, results[0].PASSWORD);
                  if (result) {
                      res.send(JSON.stringify({'status': true, 'authToken': '', 'role': 'staff', 'role2': '', 'id': results[0].ID, 'firstName': results[0].FIRSTNAME, 'lastName': results[0].LASTNAME}));
                  } 
                  else {
                      res.send(JSON.stringify({'status': false}));
                  }
              }
              else {
                  res.send(JSON.stringify({'status': false}));
              }
          });
      }
  });
})

// Get Advertisers
app.get('/api/advertiser', async (req, res) => {
    var result = [];
    connection.query('SELECT ID, FIRSTNAME, LASTNAME, COMPANY_TYPE, COMPANY_NAME, REG_NO, VAT_NO, EMAIL, LANDLINE, MOBILE, ADDRESS, PASSWORD FROM ADVERTISER ORDER BY ID DESC', function (error, results, fields) {
        if (error) {
            console.log(error);
            res.send(JSON.stringify({status: false}));
            return;
        }
        for(i = 0; i < results.length; i++) {
            result.push({'id': results[i].ID, 'firstName': results[i].FIRSTNAME, 'lastName': results[i].LASTNAME, 'companyType': results[i].COMPANY_TYPE, 'companyName': results[i].COMPANY_NAME, 'regNumber': results[i].REG_NO, 'vatNumber': results[i].VAT_NO, 'email': results[i].EMAIL, 'landline': results[i].LANDLINE, 'mobile': results[i].MOBILE, 'address': results[i].ADDRESS, 'password':results[i].PASSWORD});
        }
        res.send(JSON.stringify(result));
    });
})

// Add Advertiser
app.post('/api/addadvertiser', upload.single('file'), async (req, res) => {
  var firstName = req.body.firstName;
  var lastName = req.body.lastName;
  var companyType =req.body.companyType;
  var companyName = req.body.companyName;
  var regNumber = req.body.regNumber;
  var vatNumber = req.body.vatNumber;
  var email = req.body.email;
  var landline = req.body.landline;
  var mobile = req.body.mobile;
  var address = req.body.address;

  var values = "'" + firstName + "','" + lastName + "','"  + companyType + "','" + companyName + "','"  + regNumber + "','" + vatNumber + "','"  + email + "','" + landline + "','" + mobile + "','" + address + "', 1";
  connection.query("INSERT INTO ADVERTISER(FIRSTNAME, LASTNAME, COMPANY_TYPE, COMPANY_NAME, REG_NO, VAT_NO, EMAIL, LANDLINE, MOBILE, ADDRESS, INDUSTRY_TYPE) VALUES(" + values + ")", function (error, results, fields) {
      if (error) {
          console.log(error);
          res.send(JSON.stringify({status: false}));
          return;
      }
      res.send(JSON.stringify({status: true}));
  });
})

// Update Advertiser
app.post('/api/updateadvertiser', upload.single('file'), async (req, res) => {
  var id = parseInt(req.body.id);
  var firstName = req.body.firstName;
  var lastName = req.body.lastName;
  var companyType =req.body.companyType;
  var companyName = req.body.companyName;
  var regNumber = req.body.regNumber;
  var vatNumber = req.body.vatNumber;
  var email = req.body.email;
  var landline = req.body.landline;
  var mobile = req.body.mobile;
  var address = req.body.address;
  
  var query = "UPDATE ADVERTISER SET FIRSTNAME='" + firstName + "', LASTNAME='" + lastName + "', COMPANY_TYPE='" + companyType + "', COMPANY_NAME='" + companyName + "', REG_NO='" + regNumber + "', VAT_NO='" + vatNumber + "', EMAIL='" + email + 
                   "', LANDLINE='" + landline  + "', MOBILE='" + mobile + "', ADDRESS='" + address + "' WHERE ID=" + id;
  connection.query(query, function (error, results, fields) {
      if (error) {
          console.log(error);
          res.send(JSON.stringify({status: false}));
          return;
      }
      res.send(JSON.stringify({status: true}));
  });
})

// Delete Advertiser
app.get('/api/deleteadvertiser', async (req, res) => {
    var id = parseInt(req.query.id);
    connection.query("DELETE FROM ADVERTISER WHERE ID=" + id, function (error, results, fields) {
        if (error) {
            console.log(error);
            res.send(JSON.stringify({status: false}));
            return;
        }
        res.send(JSON.stringify({status: true}));
    });
})

// Get Staffs
app.get('/api/staff', async (req, res) => {
    var result = [];
    connection.query('SELECT ID, FIRSTNAME, LASTNAME, EMAIL, PHONE, ADDRESS FROM STAFF ORDER BY ID DESC', function (error, results, fields) {
        if (error) {
            console.log(error);
            res.send(JSON.stringify({status: false}));
            return;
        }
        for(i = 0; i < results.length; i++) {
            result.push({'id': results[i].ID, 'firstName': results[i].FIRSTNAME, 'lastName': results[i].LASTNAME, 'email': results[i].EMAIL, 'phone': results[i].PHONE, 'address': results[i].ADDRESS});
        }
        res.send(JSON.stringify(result));
    });
})

// Add Staff
app.post('/api/addstaff', upload.single('file'), async (req, res) => {
    var firstName = req.body.firstName;
    var lastName = req.body.lastName;
    var email = req.body.email;
    var phone = req.body.phone;
    var address = req.body.address;

    var values = "'" + firstName + "','" + lastName + "','" + email + "','" + phone + "','" + address + "'";
    connection.query("INSERT INTO STAFF(FIRSTNAME, LASTNAME, EMAIL, PHONE, ADDRESS) VALUES(" + values + ")", function (error, results, fields) {
        if (error) {
            console.log(error);
            res.send(JSON.stringify({status: false}));
            return;
        }
        res.send(JSON.stringify({status: true}));
    });
})

// Update Staff
app.post('/api/updatestaff', upload.single('file'), async (req, res) => {
    var id = parseInt(req.body.id);
    var firstName = req.body.firstName;
    var lastName = req.body.lastName;
    var email = req.body.email;
    var phone = req.body.phone;
    var address = req.body.address;

    var query = "UPDATE STAFF SET FIRSTNAME='" + firstName + "', LASTNAME='" + lastName + "', EMAIL='" + email + 
                    "', PHONE='" + phone  + "', ADDRESS='" + address + "' WHERE ID=" + id;
    connection.query(query, function (error, results, fields) {
        if (error) {
            console.log(error);
            res.send(JSON.stringify({status: false}));
            return;
        }
        res.send(JSON.stringify({status: true}));
    });
})

//Delete Staff
app.get('/api/deletestaff', async (req, res) => {
    var id = parseInt(req.query.id);
    connection.query("DELETE FROM STAFF WHERE ID=" + id, function (error, results, fields) {
        if (error) {
            console.log(error);
            res.send(JSON.stringify({status: false}));
            return;
        }
        res.send(JSON.stringify({status: true}));
    });
})

// Get Agencies
app.get('/api/agency', async (req, res) => {
  var result = [];
  connection.query('SELECT ID, FIRSTNAME, LASTNAME, COMPANY_TYPE, COMPANY_NAME, REG_NO, VAT_NO, EMAIL, LANDLINE, MOBILE, ADDRESS, PASSWORD FROM AGENCY', function (error, results, fields) {

      if (error) {
          console.log(error);
          res.send(JSON.stringify({status: false}));
          return;
      }
      for(i = 0; i < results.length; i++) {
         // result.push({'id': results[i].ID, 'firstName': results[i].FIRSTNAME, 'lastName': results[i].LASTNAME, 'email': results[i].EMAIL, 'phone': results[i].PHONE, 'company': results[i].COMPANY, 'address': results[i].ADDRESS});
         result.push({'id': results[i].ID, 'firstName': results[i].FIRSTNAME, 'lastName': results[i].LASTNAME, 'companyType': results[i].COMPANY_TYPE, 'companyName': results[i].COMPANY_NAME, 'regNumber': results[i].REG_NO, 'vatNumber': results[i].VAT_NO, 'email': results[i].EMAIL, 'landline': results[i].LANDLINE, 'mobile': results[i].MOBILE, 'address': results[i].ADDRESS, 'password':results[i].PASSWORD});

        }
      res.send(JSON.stringify(result));
  });
})

// Add Agency
app.post('/api/addagency', upload.single('file'), async (req, res) => {
  var firstName = req.body.firstName;
  var lastName = req.body.lastName;
  var companyType =req.body.companyType;
  var companyName = req.body.companyName;
  var regNumber = req.body.regNumber;
  var vatNumber = req.body.vatNumber;
  var email = req.body.email;
  var landline = req.body.landline;
  var mobile = req.body.mobile;
  var address = req.body.address;

  var values = "'" + firstName + "','" + lastName + "','"  + companyType + "','" + companyName + "','"  + regNumber + "','" + vatNumber + "','" + email + "','" + landline + "','" + mobile + "','" + address + "', 1";
  connection.query("INSERT INTO AGENCY(FIRSTNAME, LASTNAME, COMPANY_TYPE, COMPANY_NAME, REG_NO, VAT_NO, EMAIL, LANDLINE, MOBILE, ADDRESS, INDUSTRY_TYPE) VALUES(" + values + ")", function (error, results, fields) {
      if (error) {
          console.log(error);
          res.send(JSON.stringify({status: false}));
          return;
      }
      res.send(JSON.stringify({status: true}));
  });
})

// Update Agency
app.post('/api/updateagency', upload.single('file'), async (req, res) => {
  var id = parseInt(req.body.id);
  var firstName = req.body.firstName;
  var lastName = req.body.lastName;
 var companyType =req.body.companyType;
  var companyName = req.body.companyName;
  var regNumber = req.body.regNumber;
  var vatNumber = req.body.vatNumber;
  var email = req.body.email;
  var landline = req.body.landline;
  var mobile = req.body.mobile;
  var address = req.body.address;
  
  var query = "UPDATE AGENCY SET FIRSTNAME='" + firstName + "', LASTNAME='" + lastName + "', COMPANY_TYPE='" + companyType + "', COMPANY_NAME='" + companyName + "', REG_NO='" + regNumber + "', VAT_NO='" + vatNumber + "', EMAIL='" + email + 
                   "', LANDLINE ='" + landline  + "', MOBILE='" + mobile + "', ADDRESS='" + address + "' WHERE ID=" + id;
  connection.query(query, function (error, results, fields) {
      if (error) {
          console.log(error);
          res.send(JSON.stringify({status: false}));
          return;
      }
      res.send(JSON.stringify({status: true}));
  });
})

// Delete Agency
app.get('/api/deleteagency', async (req, res) => {
    var id = parseInt(req.query.id);
    connection.query("DELETE FROM AGENCY WHERE ID=" + id, function (error, results, fields) {
        if (error) {
            console.log(error);
            res.send(JSON.stringify({status: false}));
            return;
        }
        res.send(JSON.stringify({status: true}));
    });
})

// Get Network Owners
app.get('/api/networkowner', async (req, res) => {
  var result = [];
  connection.query('SELECT ID, FIRSTNAME, LASTNAME, COMPANY_TYPE, COMPANY_NAME, REG_NO, VAT_NO, EMAIL, LANDLINE, MOBILE, ADDRESS, PASSWORD FROM NETWORKOWNER', function (error, results, fields) {

      if (error) throw error;
      for(i = 0; i < results.length; i++) {
          //result.push({'id': results[i].ID, 'firstName': results[i].FIRSTNAME, 'lastName': results[i].LASTNAME, 'email': results[i].EMAIL, 'phone': results[i].PHONE, 'company': results[i].COMPANY, 'address': results[i].ADDRESS});
          result.push({'id': results[i].ID, 'firstName': results[i].FIRSTNAME, 'lastName': results[i].LASTNAME, 'companyType': results[i].COMPANY_TYPE, 'companyName': results[i].COMPANY_NAME, 'regNumber': results[i].REG_NO, 'vatNumber': results[i].VAT_NO, 'email': results[i].EMAIL, 'landline': results[i].LANDLINE, 'mobile': results[i].MOBILE, 'address': results[i].ADDRESS, 'password':results[i].PASSWORD});

        }
      res.send(JSON.stringify(result));
  });
})

// Add Network Owner
app.post('/api/addnetworkowner', upload.single('file'), async (req, res) => {
  var firstName = req.body.firstName;
  var lastName = req.body.lastName;
  var companyType =req.body.companyType;
  var companyName = req.body.companyName;
  var regNumber = req.body.regNumber;
  var vatNumber = req.body.vatNumber;
  var email = req.body.email;
  var landline = req.body.landline;
  var mobile = req.body.mobile;
  var address = req.body.address;

  var values = "'" + firstName + "','" + lastName + "','"  + companyType + "','" + companyName + "','"  + regNumber + "','" + vatNumber + "','" + email + "','" + landline + "','" + mobile + "','" + address + "', 1";
  connection.query("INSERT INTO NETWORKOWNER(FIRSTNAME, LASTNAME, COMPANY_TYPE, COMPANY_NAME, REG_NO, VAT_NO, EMAIL, LANDLINE, MOBILE, ADDRESS, NETWORKTYPE) VALUES(" + values + ")", function (error, results, fields) {
      if (error) {
          console.log(error);
          res.send(JSON.stringify({status: false}));
          return;
      }
      res.send(JSON.stringify({status: true}));
  });
})

// Update Network Owner
app.post('/api/updatenetworkowner', upload.single('file'), async (req, res) => {
  var id = parseInt(req.body.id);
  var firstName = req.body.firstName;
  var lastName = req.body.lastName;
  var companyType =req.body.companyType;
  var companyName = req.body.companyName;
  var regNumber = req.body.regNumber;
  var vatNumber = req.body.vatNumber;
  var email = req.body.email;
  var landline = req.body.landline;
  var mobile = req.body.mobile;
  var address = req.body.address;
  
  var query = "UPDATE NETWORKOWNER SET FIRSTNAME='" + firstName + "', LASTNAME='" + lastName + "', COMPANY_TYPE='" + companyType + "', COMPANY_NAME='" + companyName + "', REG_NO='" + regNumber + "', VAT_NO='" + vatNumber + "', EMAIL='" + email + 
                   "', LANDLINE ='" + landline  + "', MOBILE ='" + mobile + "', ADDRESS='" + address + "' WHERE ID=" + id;
  connection.query(query, function (error, results, fields) {
      if (error) {
          console.log(error);
          res.send(JSON.stringify({status: false}));
          return;
      }
      res.send(JSON.stringify({status: true}));
  });
})

// Delete Network Owner
app.get('/api/deletenetworkowner', async (req, res) => {
    var id = parseInt(req.query.id);
    connection.query("DELETE FROM NETWORKOWNER WHERE ID=" + id, function (error, results, fields) {
        if (error) {
            console.log(error);
            res.send(JSON.stringify({status: false}));
            return;
        }
        res.send(JSON.stringify({status: true}));
    });
})

// Get Master
app.get('/api/master', async (req, res) => {
  var result = [];
  var Option = req.query.selectedOption;
  console.log('Received selected option:', Option);
connection.query('SELECT ID, NAME FROM '  + Option  , function (error, results, fields) {
      if (error) throw error;
      for(i = 0; i < results.length; i++) {
          result.push({'id': results[i].ID, 'Name': results[i].NAME});
      }
      res.send(JSON.stringify(result));
  });
})


app.post('/api/addmaster', upload.single('file'), async (req, res) => {
  var Option = req.query.selectedOption;
  var Name = req.body.Name;
  
  var values = "'" + Name + "'";
if (Option === 'industrytype') {
  connection.query("INSERT INTO " + Option +"(NAME) VALUES(" + values + ")", function (error, results, fields) {
    if (error) {
        console.log(error);
        res.send(JSON.stringify({status: false}));
        return;
    }
    res.send(JSON.stringify({status: true}));
});
   
  } else if (Option === 'networktype') {
    connection.query("INSERT INTO " + Option +"(NAME) VALUES(" + values + ")", function (error, results, fields) {
      if (error) {
          console.log(error);
          res.send(JSON.stringify({status: false}));
          retur
      }
      res.send(JSON.stringify({status: true}));
  });
 
  }
  else {
    res.status(400).send({ error: 'Invalid option' });
  }

})
//Update Master
app.post('/api/updatemaster', upload.single('file'), async (req, res) => {
  var Option = req.query.selectedOption;
 
  var id = parseInt(req.body.id);
   var Name = req.body.Name;

if (Option === 'industrytype') {
  var query = "UPDATE "   + Option +  " SET NAME='" + Name + "' WHERE ID=" + id;
    connection.query(query, function (error, results, fields) {
        if (error) {
            console.log(error);
            res.send(JSON.stringify({status: false}));
            return;
        }
        res.send(JSON.stringify({status: true}));
    });
   
  } else if (Option === 'networktype') {
    var query = "UPDATE "   + Option +  " SET NAME='" + Name + "' WHERE ID=" + id;
    connection.query(query, function (error, results, fields) {
        if (error) {
            console.log(error);
            res.send(JSON.stringify({status: false}));
            return;
        }
        res.send(JSON.stringify({status: true}));
    });
 
  }
  else {
    res.status(400).send({ error: 'Invalid option' });
  }

})



app.get('/api/deletemaster', async (req, res) => {
 var Option = req.query.selectedOption;
  var id = parseInt(req.query.id);
    // console.log('Deleted ID:', id);
    if (Option === 'industrytype') {
      
    connection.query("DELETE FROM " + Option + " WHERE ID  = " + id, function (error, results, fields) {
        if (error) {
            console.log(error);
            res.send(JSON.stringify({status: false}));
            return;
        }
        res.send(JSON.stringify({status: true}));
    });
  } else if (Option === 'networktype') {
    connection.query("DELETE FROM " + Option + " WHERE ID = " + id, function (error, results, fields) {
      if (error) {
          console.log(error);
          res.send(JSON.stringify({status: false}));
          return;
      }
      res.send(JSON.stringify({status: true}));
  });
 
  }
  else {
    res.status(400).send({ error: 'Invalid option' });
  }
  })



//Upload Pdf File

  app.post('/api/uploadUserGuide', upload.single('file'), async (req, res) => {
   if (!req.file ) {
      return res.status(400).send('No file uploaded.');
    }
 
  const filename = req.file.filename;  
  const sourcePath = path.join(__dirname, './upload', filename);  // Source file path
  const destinationPath = path.join(__dirname, './media/userguide/userguide.pdf');      // Destination file path

  // Copy file from source to destination
 
    fs.copyFile(sourcePath, destinationPath, (err) => {
      if(err) {
       res.send(JSON.stringify({status: false}));
        return;
        }
    res.send(JSON.stringify({status: true}));
  
    });
});
 
//Add Register
app.post('/api/addregister', upload.single('file'), async (req, res) => {

  var firstName = req.body.firstName;
  var lastName = req.body.lastName;
  var userType = req.body.userType;
  var companyType = req.body.companyType;
  var companyName = req.body.companyName;
  var regNumber = req.body.regNumber;
  var vatNumber = req.body.vatNumber;
  var email = req.body.email;
  var landline = req.body.landline;
  var mobile = req.body.mobile;
  var address = req.body.address;

  var values = "'" + firstName + "','" + lastName + "','" + userType + "','" + companyType + "','" + companyName + "','" + regNumber + "','" + vatNumber + "','" + email + "','"  + landline + "','" + mobile + "','" + address + "'";
  connection.query("INSERT INTO REGISTER(FIRSTNAME, LASTNAME, USER_TYPE, COMPANY_TYPE, COMPANY_NAME, REGISTRATION_NUMBER, VAT_NUMBER, EMAIL, LANDLINE_NO, MOBILE_NO, ADDRESS) VALUES(" + values + ")", function (error, results, fields) {
      if (error) {
          console.log(error);
          res.send(JSON.stringify({status: false}));
          return;
      }
      res.send(JSON.stringify({status: true}));
  });
})

//  Registration Page
app.get('/api/registration', async (req, res) => {
  var result = [];

  connection.query('SELECT ID, USER_TYPE, FIRSTNAME, LASTNAME,  COMPANY_TYPE,  COMPANY_NAME, REGISTRATION_NUMBER, VAT_NUMBER, EMAIL, LANDLINE_NO, MOBILE_NO, ADDRESS ,IS_APPROVED FROM REGISTER ', function (error, results, fields) {
      if (error) {
          console.log(error);
          res.send(JSON.stringify({status: false}));
          return;
      }
      for(i = 0; i < results.length; i++) {
          result.push({'id': results[i].ID, 'userType':results[i].USER_TYPE, 'firstName': results[i].FIRSTNAME, 'lastName': results[i].LASTNAME, 'companyType':results[i].COMPANY_TYPE, 'companyName':results[i].COMPANY_NAME,  'regNumber':results[i].REGISTRATION_NUMBER, 'vatNumber':results[i].VAT_NUMBER, 'email': results[i].EMAIL, 'landline': results[i].LANDLINE_NO, 'mobile': results[i].MOBILE_NO, 'address': results[i].ADDRESS, 'is_Approved':results[i].IS_APPROVED});
      }
      res.send(JSON.stringify(result));
  });
})


// Regiatration Approval
app.post('/api/approve-registration', upload.single('file'), async (req, res) => {
  var userType = req.body.userType;
  var firstName = req.body.firstName;
  var lastName = req.body.lastName;
  var companyType = req.body.companyType;
  var companyName = req.body.companyName;
  var regNumber = req.body.regNumber;
  var vatNumber = req.body.vatNumber;
  var email = req.body.email;
  var landline = req.body.landline;
  var mobile = req.body.mobile;
  var address = req.body.address;

  // Generate a random password
  const generatePassword = () => Math.random().toString(36).slice(-8);
  const plainPassword = generatePassword();
  console.log(plainPassword);
 // const hashedPassword = await bcrypt.hash(plainPassword, 10);
  const password = await bcrypt.hash(plainPassword, 10);
  console.log("PASSWORD:", password);
 // var password ="123";
 
  var values = "'" + firstName + "','" + lastName + "','" + companyType + "','" + companyName + "','" + regNumber + "','" + vatNumber + "','" + email + "','" + landline + "','" + mobile + "','" + address + "','" + password + "', 1";
  
  if (userType === 'Advertiser') {
  connection.query("INSERT INTO ADVERTISER(FIRSTNAME, LASTNAME, COMPANY_TYPE, COMPANY_NAME, REG_NO, VAT_NO, EMAIL, LANDLINE, MOBILE, ADDRESS, PASSWORD, INDUSTRY_TYPE) VALUES(" + values + ")", function (error, results, fields) {
      if (error) {
          console.log(error);
          res.send(JSON.stringify({status: false}));
          return;
      }
      res.send(JSON.stringify({status: true}));
  });
}else if (userType === 'Agency') {
  connection.query("INSERT INTO AGENCY(FIRSTNAME, LASTNAME, COMPANY_TYPE, COMPANY_NAME, REG_NO, VAT_NO, EMAIL, LANDLINE, MOBILE, ADDRESS, PASSWORD, INDUSTRY_TYPE) VALUES(" + values + ")", function (error, results, fields) {
    if (error) {
        console.log(error);
        res.send(JSON.stringify({status: false}));
        return;
    }
    res.send(JSON.stringify({status: true}));
});
}else if (userType === 'NetworkOwner') {
  connection.query("INSERT INTO NETWORKOWNER(FIRSTNAME, LASTNAME, COMPANY_TYPE, COMPANY_NAME, REG_NO, VAT_NO, EMAIL, LANDLINE, MOBILE, ADDRESS, PASSWORD, NETWORKTYPE) VALUES(" + values + ")", function (error, results, fields) {
    if (error) {
        console.log(error);
        res.send(JSON.stringify({status: false}));
        return;
    }
    res.send(JSON.stringify({status: true}));
});
}
else {
      res.status(400).send({ error: 'Invalid option' });
    }

// Update REGISTER with approved status
 const query = 'UPDATE REGISTER SET is_approved = 1 WHERE email = ?';
 connection.query(query, [email], (error, results) => {
   if (error) {
    // console.log(error);
    res.send(JSON.stringify({status: false}));
    return;
   }
 });
})

//app.get('*', (req, res) => {
//  res.sendFile(__dirname + '/public/index.html');
//})

server.listen(port, async () => {
  console.log(`MyAdLocal WebServer listening on port ${port}`)
})