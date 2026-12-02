# 링크나무

내 모든 링크를 한 페이지에 모아두고, 하나의 URL로 공유하는 서비스입니다.

## 시작하기

```bash
npm install
npm run dev
```

http://localhost:3000 에서 확인할 수 있습니다.

## 클릭 수 집계 설정

프로젝트 루트에 `.env.local`을 만들고 MongoDB Atlas 연결 문자열을 넣으세요. (커밋되지 않습니다)

```
MONGODB_URI=mongodb+srv://<user>:<password>@<cluster>/?retryWrites=true&w=majority
# 선택: 기본값은 linknamu
MONGODB_DB=linknamu
```

링크를 클릭하면 `clicks` 컬렉션에 `{ _id: 링크 id, count: 클릭 수 }` 형태로 저장됩니다.

## 프로필·링크 수정

- 이름, 소개, 링크 목록: `src/data/profile.ts`
- 프로필 사진: `public/` 에 이미지를 넣고 `profile.ts`의 `image` 경로를 바꾸세요.
