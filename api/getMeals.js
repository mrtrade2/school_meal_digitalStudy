module.exports = async function handler(req, res) {
  const { ymd } = req.query;
  
  // Vercel 환경변수에서 API 키를 불러옵니다.
  // 환경변수 이름은 Vercel 대시보드에서 NEIS_API_KEY 로 설정해주세요.
  const API_KEY = process.env.NEIS_API_KEY;
  
  // 북악중학교 코드
  const ATPT_OFCDC_SC_CODE = 'B10';
  const SD_SCHUL_CODE = '7121345';
  
  let url = `https://open.neis.go.kr/hub/mealServiceDietInfo?Type=json&ATPT_OFCDC_SC_CODE=${ATPT_OFCDC_SC_CODE}&SD_SCHUL_CODE=${SD_SCHUL_CODE}&MLSV_YMD=${ymd}`;
  
  // API 키가 있으면 URL에 추가합니다.
  if (API_KEY) {
    url += `&KEY=${API_KEY}`;
  }

  try {
    const response = await fetch(url);
    const data = await response.json();
    res.status(200).json(data);
  } catch (error) {
    console.error('API Fetch Error:', error);
    res.status(500).json({ error: 'Failed to fetch meal data' });
  }
}
