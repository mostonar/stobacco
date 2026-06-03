import * as SQLite from 'expo-sqlite';

// DB 인스턴스를 서비스에서 생성 (동기 방식 사용)
const db = SQLite.openDatabaseSync('stobacco.db');

// 1. DB 테이블 초기화 및 설정
export const initDbService = async () => {
  try {
    await db.execAsync(`
      PRAGMA journal_mode = WAL;
      
      CREATE TABLE IF NOT EXISTS records (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        gabby INTEGER,
        created_at INTEGER
      );

      CREATE TABLE IF NOT EXISTS meta (
        key TEXT PRIMARY KEY,
        value INTEGER
      );
    `);
    console.log('DB 서비스 초기화 완료');
  } catch (error) {
    console.error('DB 초기화 실패:', error);
    throw error;
  }
};

// 2. 시작 날짜 가져오기 (없으면 null 반환)
export const getStartDateFromDB = async (): Promise<number | null> => {
  try {
    const result = await db.getAllAsync<{ value: number }>(
      'SELECT value FROM meta WHERE key = ?',
      ['start_date']
    );

    if (result.length > 0 && result[0].value) {
      return result[0].value;
    }
  } catch (error) {
    console.error('시작 날짜 조회 실패:', error);
    return null;
  }
  try {
    // 시작 날짜가 없으면 현재 시간으로 설정
    const now = Date.now();
    await db.runAsync(
      'INSERT INTO meta (key, value) VALUES (?, ?)',
      ['start_date', now]
    );
    return now;
  } catch (error) {
    console.error('시작 날짜 삽입 실패:', error);
    return null;
  }
};

// 나중에 다른 곳(레코드 훅)에서 쓸 수 있게 db 객체도 export
export { db };