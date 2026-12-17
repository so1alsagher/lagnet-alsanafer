import { useEffect, useState } from 'react';
import Header from './Header';
import Footer from './Footer';
import MobileNav from './MobileNav';
import ToonHub from './ToonHub';
import Hero from './Hero';
import Reveal from './Reveal';
import MaterialsPage from './pages/MaterialsPage';
import MajorsPage from './pages/MajorsPage';
import MajorPage from './pages/MajorPage';
import ExamsPage from './pages/ExamsPage';
import UniLinksPage from './pages/UniLinksPage';
import OtherSitesPage from './pages/OtherSitesPage';
import MapPage from './pages/MapPage';
import TeachersPage from './pages/TeachersPage';
import TeacherPage from './pages/TeacherPage';
import AboutPage from './pages/AboutPage';
import CoursePage from './pages/CoursePage';
import AdminPage from './pages/AdminPage';

// تنقل بسيط بين الصفحات عن طريق الجزء الأخير من الرابط (#/...)
// لإضافة صفحة جديدة: أنشئ ملفها بمجلد pages وأضف سطر هون.
const ROUTES: Record<string, () => JSX.Element> = {
  '#/materials': MaterialsPage,
  '#/majors': MajorsPage,
  '#/exams': ExamsPage,
  '#/uni-links': UniLinksPage,
  '#/other-sites': OtherSitesPage,
  '#/map': MapPage,
  '#/teachers': TeachersPage,
  '#/about': AboutPage,
};

// الصفحة الرئيسية: الهيرو أول، وبس تنزل شوي بتظهر الأيقونات اللي بتلف بتأثير fade in
function Home() {
  const [hubBg, setHubBg] = useState('#E3F2FE');
  return (
    <div className="home-combined" style={{ '--hub-bg': hubBg } as React.CSSProperties}>
      <Hero />
      <Reveal id="explore">
        <ToonHub onBgChange={setHubBg} />
      </Reveal>
    </div>
  );
}

export default function App() {
  const [route, setRoute] = useState(window.location.hash);

  useEffect(() => {
    const onChange = () => {
      setRoute(window.location.hash);
      window.scrollTo(0, 0);
    };
    window.addEventListener('hashchange', onChange);
    return () => window.removeEventListener('hashchange', onChange);
  }, []);

  // لوحة الأدمن: مخفية (مش مربوطة بأي رابط) وبدون هيدر وفوتر
  if (route === '#/admin') return <AdminPage />;

  const Page = ROUTES[route];
  const courseId = route.startsWith('#/course/') ? decodeURIComponent(route.slice('#/course/'.length)) : null;
  const teacherName = route.startsWith('#/teacher/') ? decodeURIComponent(route.slice('#/teacher/'.length)) : null;
  const majorId = route.startsWith('#/major/') ? decodeURIComponent(route.slice('#/major/'.length)) : null;
  return (
    <>
      <Header route={route} />
      {teacherName ? <TeacherPage name={teacherName} /> : courseId ? <CoursePage key={courseId} id={courseId} /> : majorId ? <MajorPage id={majorId} /> : Page ? <Page /> : <Home />}
      <Footer />
      <MobileNav route={route} />
    </>
  );
}
