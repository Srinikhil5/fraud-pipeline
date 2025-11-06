import express from "express";
import Alert from "../models/Alert.js";
const router = express.Router();

router.get("/unreviewed", async (req,res)=>{
  try{
    const alerts = await Alert.find({ reviewed: false }).sort({ createdAt: -1 }).limit(100).lean();
    res.json(alerts);
  }catch(e){
    res.status(500).json({error:"server"});
  }
});

router.post("/:id/action", async (req,res)=>{
  try{
    const { action, comment, by } = req.body || {};
    const id = req.params.id;
    const update = {
      reviewed: true,
      analystAction: { action, comment, by: by||"analyst-local", at: new Date() }
    };
    const alert = await Alert.findByIdAndUpdate(id, update, { new: true });
    if (!alert) return res.status(404).json({ error: "not_found" });
    res.json({ success:true, alert });
  }catch(e){
    res.status(500).json({error:"server"});
  }
});

export default router;
