import { useEffect, useState } from 'react';

// 모든 화면에서 공유하는 원본 포털 프레임 컴포넌트입니다.
// 화면별 디자인은 public/portal.html의 공통 토큰과 반응형 규칙이 담당합니다.
export function OriginalPortal() {
  const [loaded, setLoaded] = useState(false);
  useEffect(() => { document.title = '우리학교'; }, []);
  return <main className="original-portal">
    {!loaded && <div className="portal-loading">우리학교 포털을 불러오는 중…</div>}
    <iframe title="우리학교 포털" src="/portal.html" className={loaded ? 'portal-frame is-loaded' : 'portal-frame'} onLoad={() => setLoaded(true)} />
  </main>;
}
