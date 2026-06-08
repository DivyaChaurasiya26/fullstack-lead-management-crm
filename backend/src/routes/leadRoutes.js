//import express
const express = require("express");
const router = express.Router();
//import controller
const {
  createLead,
  getAllLeads,
  updateLead,
  deleteLead,
  searchLeads,
} = require("../controllers/leadController");

router.post("/", createLead);

router.get("/", getAllLeads);

router.get("/search", searchLeads);

router.put("/:id", updateLead);

router.delete("/:id", deleteLead);
module.exports = router;