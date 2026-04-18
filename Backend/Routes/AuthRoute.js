const {Signup} = require("../controllers/AuthControllers");
const router = require("express").Router();
const {Login} = require("../controllers/AuthControllers");
const {userVerification} = require("../Middleware/AuthMiddleware");
 
router.post("/signup", Signup);

router.post("/login", Login);

router.post("/home", userVerification);

module.exports = router;

