const cron = require("node-cron");
const Plant = require("../models/Plant");
const sendWaterReminder = require("../utils/emailService");

// ⏰ RUN EVERY MINUTE (TEST MODE)
cron.schedule("* * * * *", async () => {
  console.log("⏰ Cron running...");

  try {
    const today = new Date().toDateString();

    const plants = await Plant.find().populate("userId");

    for (const plant of plants) {
      console.log(
        "Checking:",
        plant.name,
        plant.userId?.email,
        plant.nextWatering
      );

      if (
        plant.nextWatering &&
        new Date(plant.nextWatering).toDateString() === today
      ) {
        console.log("📩 Sending email for:", plant.name);

        await sendWaterReminder(
          plant.userId.email,
          plant.name
        );
      }
    }

    console.log("✅ Cron cycle finished");
  } catch (err) {
    console.error("❌ Cron error:", err);
  }
});
