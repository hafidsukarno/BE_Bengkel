const express = require("express");
const router = express.Router();

const mechanicController = require("../controllers/mechanic.controller");
const auth = require("../middleware/auth");
const role = require("../middleware/role");
const upload = require("../config/uploadInspection");


router.post(
  "/inspection",
  auth,
  role(["mekanik"]),
  upload.fields([
    { name: "car_icon", maxCount: 1 },
    { name: "part_photo", maxCount: 10 }
  ]),
  mechanicController.createInspection
);


router.get(
  "/inspection",
  auth,
  mechanicController.getInspections
);


router.get(
  "/inspection/:id",
  auth,
  mechanicController.getInspectionDetail
);

router.put(
  "/inspection/:id",
  auth,
  role(["mekanik"]),
  upload.fields([
    { name: "car_icon", maxCount: 1 },
    { name: "part_photo", maxCount: 10 }
  ]),
  mechanicController.updateInspection
);

router.delete(
  "/inspection/:id",
  auth,
  role(["mekanik"]),
  mechanicController.deleteInspection
);

module.exports = router;
