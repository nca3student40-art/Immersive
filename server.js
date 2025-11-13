const express = require('express');
const path = require('path');
const app = express();

// Railway에서 제공하는 PORT 환경 변수 사용, 기본값은 3000
const PORT = process.env.PORT || 3000;

// 정적 파일 제공 (HTML, CSS, JS, 이미지 등)
app.use(express.static(path.join(__dirname)));

// 메인 라우트
app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'index.html'));
});

// 서버 시작
app.listen(PORT, '0.0.0.0', () => {
  console.log(`🚀 서버가 포트 ${PORT}에서 실행 중입니다`);
  console.log(`🌐 http://localhost:${PORT}`);
});
