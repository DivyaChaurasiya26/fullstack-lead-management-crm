const Lead = require("../models/Lead");

//for creating leads 
const createLead = async (req, res) => {
  try {
    const {
      name,
      email,
      phone,
      company,
      status,
      notes,
    } = req.body;

    const existingLead = await Lead.findOne({
      email,
    });

    if (existingLead) {
      return res.status(400).json({
        message: "Lead already exists",
      });
    }

    const lead = await Lead.create({
      name,
      email,
      phone,
      company,
      status,
      notes,
    });

    res.status(201).json(lead);
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};
//for getting all the laeds 
const getAllLeads = async (req, res) => {
  try {
    const leads = await Lead.find()
      .sort({ createdDate: -1 });

    res.status(200).json(leads);
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};
//for updating leads 
const updateLead = async (req, res) => {
  try {
    const lead = await Lead.findByIdAndUpdate(
      req.params.id,
      req.body,
      {
        new: true,
      }
    );

    if (!lead) {
      return res.status(404).json({
        message: "Lead not found",
      });
    }

    res.status(200).json(lead);
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};
//for deleting leads 
const deleteLead = async (req, res) => {
  try {
    const lead = await Lead.findById(
      req.params.id
    );

    if (!lead) {
      return res.status(404).json({
        message: "Lead not found",
      });
    }

    await lead.deleteOne();

    res.status(200).json({
      message: "Lead deleted successfully",
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

//for searching leads 
const searchLeads = async (req, res) => {
  try {
    const keyword = req.query.keyword;

    const leads = await Lead.find({
      $or: [
        {
          name: {
            $regex: keyword,
            $options: "i",
          },
        },
        {
          email: {
            $regex: keyword,
            $options: "i",
          },
        },
        {
          company: {
            $regex: keyword,
            $options: "i",
          },
        },
      ],
    });

    res.status(200).json(leads);
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

//for exporting 
module.exports = {
  createLead,
  getAllLeads,
  updateLead,
  deleteLead,
  searchLeads,
};