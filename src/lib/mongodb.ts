import { MongoClient } from "mongodb";

declare global {
  // 개발 모드 HMR이나 서버리스 재사용 시 연결이 계속 새로 생기지 않도록 전역에 캐시합니다.
  var _mongoClientPromise: Promise<MongoClient> | undefined;
}

/** MONGODB_URI가 없으면 null을 반환합니다 (클릭 수 집계만 꺼지고 페이지는 정상 동작). */
export async function getClicksCollection() {
  const uri = process.env.MONGODB_URI;
  if (!uri) return null;

  if (!global._mongoClientPromise) {
    // DB에 닿지 않을 때 기본값(30초)만큼 요청이 매달리지 않도록 5초로 줄입니다.
    global._mongoClientPromise = new MongoClient(uri, { serverSelectionTimeoutMS: 5000 })
      .connect()
      .catch((error) => {
        // 실패한 연결을 캐시에 남기면 서버를 재시작할 때까지 계속 실패하므로, 다음 요청에서 다시 시도하게 비웁니다.
        global._mongoClientPromise = undefined;
        throw error;
      });
  }
  const client = await global._mongoClientPromise;

  return client
    .db(process.env.MONGODB_DB ?? "linknamu")
    .collection<{ _id: string; count: number }>("clicks");
}
