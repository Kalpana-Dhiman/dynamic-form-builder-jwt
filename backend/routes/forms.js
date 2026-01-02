import express from "express";
import auth from "./auth.js";

const router = express.Router();

// Example test route (keep or remove)
router.get("/", (req, res) => {
  res.json({ message: "Forms route working" });
});



// Get one form
router.get("/:id", auth, async (req, res) => {
  const form = await Form.findById(req.params.id);
  res.json(form);
});

// Submit form
router.post("/:id/submit", auth, async (req, res) => {
  await Submission.create({
    formId: req.params.id,
    userId: req.userId,
    answers: req.body
  });
  res.json({ message: "Form submitted successfully" });
});

export default router;
