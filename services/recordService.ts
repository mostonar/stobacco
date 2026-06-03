import { TimeStampProp } from "../hooks/useStobaccoDB";
import { db } from "./configService";

// 데이터 타입 정의 (인터페이스도 export 해서 공유)
export interface TobaccoRecord {
  id: number;
  gabby: number;
  createdAt: number;
}
export interface TobaccoRecordEntity {
  id: number;
  gabby: number;
  created_at: number;
}

export const insertRecord = async (gabby: number, now: number) => {
  const query = "INSERT INTO records (gabby, created_at) VALUES (?, ?)";
  await db.runAsync(query, gabby, now);
};

export const getRecords = async (start_date: number, end_date: number) => {
  const getQuery = "SELECT * FROM records ORDER BY id DESC";
  const cntQuery = "SELECT COUNT(*) as cnt FROM records";
  const [resultEntity, cntResult] = await Promise.all([
    db.getAllAsync<TobaccoRecordEntity>(getQuery),
    db.getFirstAsync<{ cnt: number }>(cntQuery),
  ]);
  const result: TobaccoRecord[] = resultEntity.map((item) => ({
    id: item.id,
    gabby: item.gabby,
    createdAt: item.created_at,
  }));
  return { result, cnt: cntResult };
};

export const getAllParts = async (times: TimeStampProp[]) => {
  const query =
    "SELECT SUM(gabby) as total FROM records WHERE created_at BETWEEN ? AND ? ORDER BY id DESC";
  const promises = [];
  for (const time of times) {
    promises.push(
      db.getFirstAsync<{ total: number }>(query, time.startDate, time.endDate),
    );
  }
  const results = await Promise.all(promises);
  const formattedResults = results.map((row) => row?.total || 0);
  return formattedResults;
};
