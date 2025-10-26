import { Telegraf } from "telegraf";
import dotenv from "dotenv";
import mongoose from "mongoose";
import express from "express";
import { User } from "./schemas/user.schema.js";
import tokenModule from "./routes/token.route.js";

dotenv.config();
mongoose.connect(process.env.MONGODB_URI).then(() => {
  console.log("MongoDB ga ulandi");
});

// EXPRESS

const app = express();
app.use(express.json());
app.use("/token",tokenModule);

const PORT = process.env.PORT || 7075;
app.listen(PORT, () => {
  console.log(`Server ${PORT} portda ishga tushdi`);
});

// BOT

const bot = new Telegraf(process.env.BOT_TOKEN);

async function onStart(ctx) {
  User.findOne({ tgId: ctx.from.id }).then(async (user) => {
    if (!user) {
      const newUser = new User({
        tgId: ctx.from.id,
        first_name: ctx.from.first_name,
        username: ctx.from.username,
        language_code: ctx.from.language_code,
      });
      await newUser.save();
      ctx.reply(
        `Xush kelibsiz, ${ctx.from.first_name}! Siz ro'yxatdan o'tdingiz.`
      );
    } else {
      ctx.reply(`Xush kelibsiz, ${ctx.from.first_name}!`);
    }
  });
}

bot.start((ctx) => onStart(ctx));

// bot.command("verify", async (ctx) => {
//   const parts = ctx.message.text.split(" ");
//   const tokenInput = parts[1];

//   if (!tokenInput) {
//     return ctx.reply(
//       "❗ Iltimos, tokenni kiriting. Masalan:\n`/verify TOKEN`",
//       {
//         parse_mode: "Markdown",
//       }
//     );
//   }

//   const tokenDoc = await Token.findOne({ token: tokenInput });

//   if (!tokenDoc) {
//     return ctx.reply("❌ Noto‘g‘ri token!");
//   }

//   if (!tokenDoc.is_active) {
//     return ctx.reply("⚠️ Bu token allaqachon ishlatilgan!");
//   }

//   // deactivate token after use
//   tokenDoc.is_active = false;
//   await tokenDoc.save();

//   // register or confirm user
//   ctx.reply(`✅ Token tasdiqlandi, ${ctx.from.first_name}!`);
// });

bot.launch(() => {
  console.log("Bot ishga tushdi");
});
