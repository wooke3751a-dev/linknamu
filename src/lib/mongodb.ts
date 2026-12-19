import { MongoClient } from "mongodb";

declare global {
  // 개발 모드 HMR이나 서버리스 재사용 시 연결이 계속 새로 생기지 않도록 전역에 캐시합니다.
  // eslint-disable-next-line no-var
  var _mongoClientPromise: Promise<MongoClient> | undefined;
}

/** MONGODB_URI가 없으면 null을 반환합니다 (클릭 수 집계만 꺼지고 페이지는 정상 동작). */
export async function getClicksCollection() {
  const uri = process.env.MONGODB_URI;
  if (!uri) return null;

  if (!global._mongoClientPromise) {
    global._mongoClientPromise = new MongoClient(uri).connect();
  }
  const client = await global._mongoClientPromise;

  return client
    .db(process.env.MONGODB_DB ?? "linknamu")
    .collection<{ _id: string; count: number }>("clicks");
}
