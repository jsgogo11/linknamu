import { MongoClient } from "mongodb";

const globalForMongo = globalThis as unknown as {
  mongoClientPromise?: Promise<MongoClient>;
};

// 개발 모드의 핫 리로드에서도 연결을 재사용하도록 전역에 보관합니다.
export function getMongoClient(): Promise<MongoClient> | null {
  const uri = process.env.MONGODB_URI;
  if (!uri) return null;

  if (!globalForMongo.mongoClientPromise) {
    globalForMongo.mongoClientPromise = Promise.resolve()
      .then(() => new MongoClient(uri).connect())
      .catch((error) => {
        // 실패한 연결을 계속 재사용하지 않도록 비워서, 다음 요청 때 다시 연결을 시도합니다.
        globalForMongo.mongoClientPromise = undefined;
        throw error;
      });
  }
  return globalForMongo.mongoClientPromise;
}
