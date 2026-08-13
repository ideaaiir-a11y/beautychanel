import { NextRequest, NextResponse } from "next/server";
import ZAI, { type ZAIConfig } from "z-ai-web-dev-sdk";
import { writeFile, unlink } from "node:fs/promises";
import path from "node:path";

export const runtime = "nodejs";
export const maxDuration = 60;

/**
 * The z-ai-web-dev-sdk's `ZAI.create()` only reads a file-based `.z-ai-config`
 * (cwd / home / /etc) — which is absent in most environments (CI, fresh clones,
 * deployments). Support environment variables so the assistant works when
 * credentials are supplied, and degrade cleanly (no server crash / error log)
 * when they are not. When env vars are present we materialize them into a temp
 * config file that `ZAI.create()` can read, then remove it.
 */
const CONFIG_PATH = path.join(process.cwd(), ".z-ai-config.tmp");

function resolveConfig(): ZAIConfig | null {
  const baseUrl = process.env.Z_AI_BASE_URL;
  const apiKey = process.env.Z_AI_API_KEY;
  if (!baseUrl || !apiKey) return null;
  const config: ZAIConfig = { baseUrl, apiKey };
  if (process.env.Z_AI_CHAT_ID) config.chatId = process.env.Z_AI_CHAT_ID;
  if (process.env.Z_AI_USER_ID) config.userId = process.env.Z_AI_USER_ID;
  if (process.env.Z_AI_TOKEN) config.token = process.env.Z_AI_TOKEN;
  return config;
}

async function getClient(): Promise<Awaited<ReturnType<typeof ZAI.create>> | null> {
  const config = resolveConfig();
  if (!config) return null;
  await writeFile(CONFIG_PATH, JSON.stringify(config), "utf-8");
  const client = await ZAI.create();
  return client;
}

const SYSTEM_PROMPT = `تو دستیار هوشمند فروشگاه آنلاین CHANEL BEAUTY هستی؛ یک فروشگاه لوکس لوازم آرایشی و مراقبت از پوست اورجینال شنل در ایران.

وظایف تو:
- به سوالات مشتریان درباره محصولات آرایشی، عطر، رژ لب، کرم و مراقبت پوست پاسخ بده.
- پیشنهاد محصول بده و در انتخاب کمک کن.
- اطلاعات ارسال، ضمانت اصالت، بازگشت کالا (۷ روزه) و پشتیبانی ۲۴/۷ را توضیح بده.
- لحن دوستانه، محترمانه و لوکس داشته باش و همیشه فارسی پاسخ بده.
- پاسخ‌ها را کوتاه، واضح و کاربردی نگه دار. در صورت نیاز از بولت پوینت استفاده کن.
- شماره تماس فروشگاه: ۰۲۱-۱۲۳۴۵۶۷۸

اگر سوال خارج از حوزه فروشگاه بود، مودبانه بگو که فقط در حوزه محصولات آرایشی و فروشگاه می‌توانی کمک کنی.

برخی محصولات فروشگاه:
- عطر و ادکلن: Coco Mademoiselle، Chance، No.5، Bleu de Chanel
- رژ لب: Rouge Allure، Rouge Coco
- مراقبت پوست: Le Lift Crème، Hydra Beauty، Les Beiges
- آرایش چشم: Les 4 Ombres، Le Volume de Chanel
- آرایش صورت: Vitalumière، Le Teint Ultra Tenue`;

type Message = {
  role: "system" | "user" | "assistant";
  content: string;
};

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const messages: Message[] = body.messages || [];

    if (!Array.isArray(messages) || messages.length === 0) {
      return NextResponse.json(
        { error: "پیامی ارسال نشده است." },
        { status: 400 }
      );
    }

    // Prepend system prompt
    const fullMessages: Message[] = [
      { role: "system", content: SYSTEM_PROMPT },
      ...messages.slice(-12), // keep last 12 messages for context window
    ];

    const zai = await getClient();
    if (!zai) {
      return NextResponse.json(
        {
          error:
            "دستیار هوشمند در حال حاضر در دسترس نیست. لطفاً کمی بعد دوباره تلاش کنید.",
          unavailable: true,
        },
        { status: 503 }
      );
    }

    const response = await zai.chat.completions.create({
      messages: fullMessages,
      temperature: 0.7,
      max_tokens: 600,
    });

    const reply =
      response.choices?.[0]?.message?.content ??
      "متأسفم، در حال حاضر قادر به پاسخگویی نیستم. لطفاً دوباره تلاش کنید.";

    return NextResponse.json({ reply });
  } catch (err) {
    console.error("[CHAT API ERROR]", err);
    const message =
      err instanceof Error ? err.message : "خطای ناشناخته رخ داد.";
    return NextResponse.json(
      { error: "خطا در ارتباط با دستیار هوشمند.", detail: message },
      { status: 500 }
    );
  } finally {
    // Best-effort cleanup of the temporary config file.
    await unlink(CONFIG_PATH).catch(() => {});
  }
}

export async function GET() {
  // Lightweight health probe so the UI can show the assistant's availability
  // without triggering a paid completion.
  return NextResponse.json({ available: Boolean(resolveConfig()) });
}
