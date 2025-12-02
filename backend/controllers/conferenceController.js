import { db } from "../db.js";

export const addConference = async (req, res) => {
  try {
    const { title, description, date, location, image } = req.body;
    await db.query(
      "INSERT INTO conferences (title, description, date, location, image) VALUES (?, ?, ?, ?, ?)",
      [title, description, date, location, image]
    );
    res.json({ message: "Conference added" });
  } catch (err) {
    console.log(err);
    res.status(500).json({ error: "Server error" });
  }
};

export const getConferences = async (req, res) => {
  try {
    const [rows] = await db.query("SELECT * FROM conferences");
    res.json(rows);
  } catch (err) {
    console.log(err);
    res.status(500).json({ error: "Server error" });
  }
};

export const getConference = async (req, res) => {
  try {
    const { id } = req.params;
    const [rows] = await db.query("SELECT * FROM conferences WHERE id = ?", [id]);
    if (rows.length === 0) return res.status(404).json({ error: "Conference not found" });
    res.json(rows[0]);
  } catch (err) {
    console.log(err);
    res.status(500).json({ error: "Server error" });
  }
};

export const deleteConference = async (req, res) => {
  try {
    const { id } = req.params;
    await db.query("DELETE FROM conferences WHERE id = ?", [id]);
    res.json({ message: "Conference deleted" });
  } catch (err) {
    console.log(err);
    res.status(500).json({ error: "Server error" });
  }
};
