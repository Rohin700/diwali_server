var express = require("express");
var router = express.Router();
var objwishController = require("../controller/wishControllerr")

router.post("/doSave", objwishController.doSaveDetails);
router.post("/doFetch", objwishController.doFetchDetails);

module.exports = router;