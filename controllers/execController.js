import { executeCode } from "../services/execService.js";

export function run(req, res) {
  const { code } = req.body;
  try {
    const result = executeCode(code);
    res.json({ success: true, result });
  } catch (err) {
    res.status(500).json({ error: "Execution failed" });
  }
}
