import { db } from "../db.js";

export const registerConference = async (req, res) => {
  try {
    const { userId, conferenceId } = req.body;
    await db.query("INSERT INTO registrations (user_id, conference_id) VALUES (?, ?)", [userId, conferenceId]);
    res.json({ message: "Registration successful" });
  } catch (err) {
    console.log(err);
    res.status(500).json({ error: "Server error" });
  }
};

export const getAllRegistrations = async (req, res) => {
  try {
    const [rows] = await db.query(`
      SELECT users.name, users.email, conferences.title, registrations.created_at
      FROM registrations
      INNER JOIN users ON registrations.user_id = users.id
      INNER JOIN conferences ON registrations.conference_id = conferences.id
    `);
    res.json(rows);
  } catch (err) {
    console.log(err);
    res.status(500).json({ error: "Server error" });
  }
};
