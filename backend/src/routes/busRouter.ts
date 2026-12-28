import { Router } from "express";
import { getBusStops, getBusServices } from "../services/ltaService";

const router = Router();

router.get("/stops", async (req, res) => {
  try {
    const data = await getBusStops();
    res.json(data);
  } catch (error) {
    res.status(502).json({
      error: "Unable to retrieve bus stops."
    });
    console.error("Unable to retrieve bus stops: ", error);
  }
});

router.get("/services", async (req, res) => {
  try {
    const data = await getBusServices();
    res.json(data);
  } catch (error) {
    res.status(502).json({
      error: "Unable to retrieve bus services."
    });
    console.error("Unable to retrieve bus services: ", error);
  }
});

export default router;