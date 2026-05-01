import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import {
  faBars,
  faBookOpen,
  faBuildingColumns,
  faChevronRight,
  faCircleInfo,
  faCoins,
  faEnvelope,
  faGraduationCap,
  faIdCard,
  faLocationDot,
  faMapLocationDot,
  faPhone,
  faSchool,
  faUserGroup,
  faUserTie,
  faUsers,
} from '@fortawesome/free-solid-svg-icons'
import { faFacebookF, faLine } from '@fortawesome/free-brands-svg-icons'
import schoolBuilding from './assets/school-building.jpg'
import schoolLogo from './assets/school-logo.jpg'
import directorImage from './assets/director-rattaphon.jpg'

const basicInfo = [
  { icon: faIdCard, label: 'รหัสโรงเรียน (10 หลัก)', value: '1046030088' },
  { icon: faIdCard, label: 'รหัสโรงเรียน (8 หลัก)', value: '46020049' },
  { icon: faIdCard, label: 'รหัสโรงเรียน (6 หลัก)', value: '030088' },
  {
    icon: faLocationDot,
    label: 'ที่ตั้ง',
    value: 'บ้านเสียว ตำบลหัวงัว อำเภอยางตลาด จังหวัดกาฬสินธุ์',
  },
  { icon: faMapLocationDot, label: 'เนื้อที่', value: '8 ไร่ 2 งาน 81.70 ตารางวา' },
  { icon: faLocationDot, label: 'โรงเรียนห่างจากอำเภอ', value: '10 กิโลเมตร' },
  { icon: faLocationDot, label: 'โรงเรียนห่างจากสำนักงานเขต', value: '42.5 กิโลเมตร' },
]

const studentRows = [
  ['อนุบาล 2', 4, 2, 6],
  ['อนุบาล 3', 8, 9, 17],
  ['ประถมศึกษาปีที่ 1', 16, 10, 26],
  ['ประถมศึกษาปีที่ 2', 12, 9, 21],
  ['ประถมศึกษาปีที่ 3', 10, 15, 25],
  ['ประถมศึกษาปีที่ 4', 9, 12, 21],
  ['ประถมศึกษาปีที่ 5', 8, 10, 18],
  ['ประถมศึกษาปีที่ 6', 15, 9, 24],
]

const adminSections = [
  {
    icon: faGraduationCap,
    title: 'บริหารงานวิชาการ',
    description: 'มุ่งพัฒนาคุณภาพผู้เรียนด้วยหลักสูตรและกระบวนการเรียนรู้',
    tone: 'berry',
  },
  {
    icon: faCoins,
    title: 'บริหารงบประมาณ',
    description: 'บริหารจัดการงบประมาณอย่างโปร่งใสและมีประสิทธิภาพ',
    tone: 'gold',
  },
  {
    icon: faUsers,
    title: 'บริหารงานบุคคล',
    description: 'พัฒนาบุคลากรให้มีความรู้ ความสามารถและจริยธรรม',
    tone: 'navy',
  },
  {
    icon: faBuildingColumns,
    title: 'บริหารงานทั่วไป',
    description: 'สนับสนุนการดำเนินงานของโรงเรียนให้มีประสิทธิภาพและเป็นระบบ',
    tone: 'berry',
  },
]

function SectionTitle({ icon, title, subtitle }) {
  return (
    <div className="section-title">
      <span className="section-icon">
        <FontAwesomeIcon icon={icon} />
      </span>
      <div>
        <h2>{title}</h2>
        {subtitle && <p>{subtitle}</p>}
      </div>
    </div>
  )
}

function App() {
  return (
    <div className="site-shell">
      <header className="topbar">
        <a className="brand" href="#home" aria-label="กลับหน้าแรก">
          <img src={schoolLogo} alt="ตราโรงเรียนบ้านเสียววิทยาสรรพ์" />
          <div>
            <strong>โรงเรียนบ้านเสียววิทยาสรรพ์</strong>
            <span>ศูนย์เครือข่ายพัฒนาคุณภาพการศึกษายางตลาด 1</span>
            <span>สำนักงานเขตพื้นที่การศึกษาประถมศึกษากาฬสินธุ์ เขต 2</span>
          </div>
        </a>

        <nav className="desktop-nav" aria-label="เมนูหลัก">
          <a className="active" href="#home">หน้าแรก</a>
          <a href="#basic">ข้อมูลพื้นฐาน</a>
          <a href="#academic">วิชาการ</a>
          <a href="#budget">งบประมาณ</a>
          <a href="#personnel">บุคลากร</a>
          <a href="#contact">ติดต่อ</a>
        </nav>

        <button className="menu-button" type="button" aria-label="เปิดเมนู">
          <FontAwesomeIcon icon={faBars} />
        </button>
      </header>

      <main>
        <section id="home" className="hero">
          <img className="hero-photo" src={schoolBuilding} alt="อาคารโรงเรียนบ้านเสียววิทยาสรรพ์" />
          <div className="hero-overlay" />
          <div className="hero-content">
            <p className="eyebrow">MAP School</p>
            <h1>โรงเรียนบ้านเสียววิทยาสรรพ์</h1>
            <p className="hero-subtitle">
              ศูนย์เครือข่ายพัฒนาคุณภาพการศึกษายางตลาด 1<br />
              สำนักงานเขตพื้นที่การศึกษาประถมศึกษากาฬสินธุ์ เขต 2
            </p>
            <span className="hero-line" />
            <p className="hero-description">
              มุ่งพัฒนาผู้เรียนให้มีคุณภาพตามมาตรฐานการศึกษา คู่คุณธรรม นำความรู้
              สู่อนาคตที่ดีของชุมชน
            </p>
            <div className="hero-actions">
              <a className="primary-button" href="#basic">
                <FontAwesomeIcon icon={faCircleInfo} />
                ข้อมูลพื้นฐาน
              </a>
              <a className="secondary-button" href="tel:0810345566">
                <FontAwesomeIcon icon={faPhone} />
                ติดต่อโรงเรียน
              </a>
            </div>
          </div>
        </section>

        <section className="quick-stats" aria-label="ข้อมูลสรุปโรงเรียน">
          <article>
            <FontAwesomeIcon icon={faIdCard} />
            <div>
              <span>รหัสโรงเรียน</span>
              <strong>1046030088</strong>
            </div>
          </article>
          <article>
            <FontAwesomeIcon icon={faUserGroup} />
            <div>
              <span>นักเรียน</span>
              <strong>158 คน</strong>
            </div>
          </article>
          <article>
            <FontAwesomeIcon icon={faLocationDot} />
            <div>
              <span>ยางตลาด</span>
              <strong>กาฬสินธุ์</strong>
            </div>
          </article>
          <article>
            <FontAwesomeIcon icon={faUserTie} />
            <div>
              <span>ผู้อำนวยการ</span>
              <strong>นายรัฐพล เมืองชื่น</strong>
            </div>
          </article>
        </section>

        <section className="content-grid" id="basic">
          <article className="card basic-card">
            <SectionTitle icon={faSchool} title="ข้อมูลพื้นฐาน" />
            <div className="info-list">
              {basicInfo.map((item) => (
                <div className="info-row" key={`${item.label}-${item.value}`}>
                  <span className="info-icon"><FontAwesomeIcon icon={item.icon} /></span>
                  <span className="info-label">{item.label}</span>
                  <strong>{item.value}</strong>
                </div>
              ))}
            </div>
          </article>

          <article className="card director-card">
            <SectionTitle icon={faUserTie} title="ผู้บริหารสถานศึกษา" />
            <div className="director-body">
              <img src={directorImage} alt="นายรัฐพล เมืองชื่น ผู้อำนวยการโรงเรียน" />
              <div className="director-info">
                <h3>นายรัฐพล เมืองชื่น</h3>
                <p>วิทยฐานะ<br />ผู้อำนวยการชำนาญการพิเศษ</p>
                <p className="contact-line"><FontAwesomeIcon icon={faPhone} /> 081-034-5566</p>
                <p className="contact-line"><FontAwesomeIcon icon={faEnvelope} /> mrattaphon@gmail.com</p>
              </div>
            </div>
          </article>

          <article className="card student-card">
            <SectionTitle icon={faUserGroup} title="ข้อมูลนักเรียน" subtitle="ปีการศึกษา 2567" />
            <div className="table-wrap">
              <table>
                <thead>
                  <tr>
                    <th>ชั้น</th>
                    <th>ชาย (คน)</th>
                    <th>หญิง (คน)</th>
                    <th>รวม (คน)</th>
                  </tr>
                </thead>
                <tbody>
                  {studentRows.map(([level, male, female, total]) => (
                    <tr key={level}>
                      <td>{level}</td>
                      <td>{male}</td>
                      <td>{female}</td>
                      <td>{total}</td>
                    </tr>
                  ))}
                </tbody>
                <tfoot>
                  <tr>
                    <td>รวม</td>
                    <td>82</td>
                    <td>76</td>
                    <td>158</td>
                  </tr>
                </tfoot>
              </table>
            </div>
            <div className="student-total">รวมทั้งสิ้น 158 คน</div>
          </article>
        </section>

        <section className="admin-panel" id="academic">
          <SectionTitle icon={faBuildingColumns} title="การบริหารงาน" />
          <div className="admin-grid">
            {adminSections.map((section) => (
              <a className="admin-card" href={`#${section.title}`} key={section.title}>
                <span className={`admin-icon ${section.tone}`}>
                  <FontAwesomeIcon icon={section.icon} />
                </span>
                <div>
                  <h3>{section.title}</h3>
                  <p>{section.description}</p>
                </div>
                <FontAwesomeIcon className="arrow" icon={faChevronRight} />
              </a>
            ))}
          </div>
        </section>
      </main>

      <footer id="contact" className="footer">
        <div className="footer-brand">
          <img src={schoolLogo} alt="ตราโรงเรียน" />
          <div>
            <strong>โรงเรียนบ้านเสียววิทยาสรรพ์</strong>
            <span>ศูนย์เครือข่ายพัฒนาคุณภาพการศึกษายางตลาด 1</span>
            <span>สำนักงานเขตพื้นที่การศึกษาประถมศึกษากาฬสินธุ์ เขต 2</span>
          </div>
        </div>
        <div className="footer-contact">
          <span><FontAwesomeIcon icon={faUserTie} /> ผู้ดูแลระบบ : นายทิวากร สีใส</span>
          <span><FontAwesomeIcon icon={faPhone} /> โทร : 085-609-5621</span>
          <span><FontAwesomeIcon icon={faEnvelope} /> อีเมล : thiwakorn.se@gmail.com</span>
        </div>
        <div className="socials" aria-label="ช่องทางติดต่อ">
          <a href="https://www.facebook.com/" aria-label="Facebook"><FontAwesomeIcon icon={faFacebookF} /></a>
          <a href="https://line.me/" aria-label="LINE"><FontAwesomeIcon icon={faLine} /></a>
          <a href="mailto:thiwakorn.se@gmail.com" aria-label="Email"><FontAwesomeIcon icon={faEnvelope} /></a>
        </div>
      </footer>
      <div className="copyright">© 2024 โรงเรียนบ้านเสียววิทยาสรรพ์ สพป.กาฬสินธุ์ เขต 2 | สงวนลิขสิทธิ์</div>
    </div>
  )
}

export default App
