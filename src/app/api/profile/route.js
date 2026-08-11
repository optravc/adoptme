import { getPool } from '@/backend/lib/db';

export async function GET() {
  try {
    const pool = getPool();
    const [rows] = await pool.query('SELECT * FROM users WHERE id = ?', [id]);
    return NextResponse.json(rows);
  } catch (error) {
    console.error('Error fetching petsales:', error);
    return NextResponse.json({ error: 'ไม่สามารถดึงข้อมูลได้' }, { status: 500 });
  }
}