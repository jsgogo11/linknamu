import { connection } from "next/server";
import { profile } from "@/data/profile";
import { getMongoClient } from "@/lib/mongodb";

type ClickDoc = { _id: string; count: number };

const linkIds = new Set(profile.links.map((link) => link.id));

async function getClicksCollection() {
  const clientPromise = getMongoClient();
  if (!clientPromise) return null;
  const client = await clientPromise;
  return client
    .db(process.env.MONGODB_DB ?? "linknamu")
    .collection<ClickDoc>("clicks");
}

const notConfigured = () =>
  Response.json({ error: "MONGODB_URI가 설정되지 않았습니다." }, { status: 503 });

// DB 오류는 Vercel 로그(Logs 탭)에 남기고, 응답에는 오류 종류만 알려줍니다.
function dbError(error: unknown) {
  console.error("[api/clicks] MongoDB 오류:", error);
  const name = error instanceof Error ? error.name : "UnknownError";
  return Response.json({ error: "DB에 연결하지 못했습니다.", name }, { status: 500 });
}

// 모든 링크의 현재 클릭 수를 한 번에 돌려줍니다. 예: { counts: { github: 3 } }
export async function GET() {
  // 빌드 때 미리 만들어두지 않고, 요청할 때마다 최신 값을 읽습니다.
  await connection();

  try {
    const clicks = await getClicksCollection();
    if (!clicks) return notConfigured();

    const docs = await clicks.find({ _id: { $in: [...linkIds] } }).toArray();
    const counts = Object.fromEntries(docs.map((doc) => [doc._id, doc.count]));
    return Response.json({ counts });
  } catch (error) {
    return dbError(error);
  }
}

// 클릭한 링크의 클릭 수를 1 늘립니다. 본문: { linkId: "github" }
export async function POST(request: Request) {
  let linkId: unknown;
  try {
    ({ linkId } = await request.json());
  } catch {
    return Response.json({ error: "잘못된 요청입니다." }, { status: 400 });
  }

  if (typeof linkId !== "string" || !linkIds.has(linkId)) {
    return Response.json({ error: "알 수 없는 링크입니다." }, { status: 400 });
  }

  try {
    const clicks = await getClicksCollection();
    if (!clicks) return notConfigured();

    await clicks.updateOne({ _id: linkId }, { $inc: { count: 1 } }, { upsert: true });
    return Response.json({ ok: true });
  } catch (error) {
    return dbError(error);
  }
}
