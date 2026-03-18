const Contact = require("../models/Contact");

exports.createContact = async (req, res) => {
  const contact = await Contact.create({
    ...req.body,
    userId: req.user.id
  });

  res.json(contact);
};

exports.getContacts = async (req, res) => {
  const contacts = await Contact.find({ userId: req.user.id });
  res.json(contacts);
};

exports.updateContact = async (req, res) => {
  const contact = await Contact.findByIdAndUpdate(
    req.params.id,
    req.body,
    { new: true }
  );

  res.json(contact);
};

exports.deleteContact = async (req, res) => {
  await Contact.findByIdAndDelete(req.params.id);
  res.json({ message: "Contact deleted" });
};