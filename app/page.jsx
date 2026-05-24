"use client";

import { useEffect, useMemo, useState } from "react";
import heroReception from "../assets/hero-reception.png";
import heroGrooming from "../assets/hero-grooming-room.png";
import heroBoarding from "../assets/hero-boarding-zone.png";
import serviceWash from "../assets/service-wash-beauty.png";
import serviceFur from "../assets/service-fur-care.png";
import serviceDeworm from "../assets/service-deworm-sterilize.png";
import serviceBoarding from "../assets/service-boarding.png";
import serviceHealth from "../assets/service-health-care.png";

const navItems = [
  ["品牌介绍", "about"],
  ["洗护项目", "services"],
  ["门店环境", "environment"],
  ["技师团队", "team"],
  ["顾客评价", "reviews"],
  ["套餐价格", "prices"]
];

const slides = [
  {
    image: heroReception,
    eyebrow: "Boutique Pet Care",
    title: "萌爪洗护馆",
    copy:
      "现代温馨的宠物养护空间，从进店接待、皮毛评估到洗护美容与寄养托管，让毛孩子被认真照顾。",
    caption: "接待等候区 · 高端宠物门店第一印象",
    primary: ["预约今日档期", "booking"],
    secondary: ["电话咨询 138-0000-0000", "tel:13800000000"],
    stats: [
      ["12+", "项洗前检查"],
      ["1v1", "专属技师陪护"],
      ["全区", "分区消毒管理"]
    ]
  },
  {
    image: heroGrooming,
    eyebrow: "Clean Grooming Room",
    title: "看得见的洁净洗护",
    copy:
      "独立洗护区、分区工具、温和产品与低压安抚流程，让清洁、吹干、梳理和造型更稳定。",
    caption: "洗护操作区 · 明亮洁净的专业护理空间",
    primary: ["查看洗护项目", "services"],
    secondary: ["了解套餐价格", "prices"],
    stats: [
      ["低敏", "温和洗护产品"],
      ["分段", "吹干安抚休息"],
      ["复查", "皮毛状态确认"]
    ]
  },
  {
    image: heroBoarding,
    eyebrow: "Cozy Boarding",
    title: "安心寄养与日间托管",
    copy:
      "舒适套间、空气净化、分时陪玩与专人巡看，适合短时托管、出差寄养和洗护后等待。",
    caption: "寄养托管区 · 温柔安静的休息空间",
    primary: ["咨询寄养档期", "booking"],
    secondary: ["参观门店环境", "environment"],
    stats: [
      ["24h", "环境状态巡看"],
      ["分区", "犬猫独立休息"],
      ["日报", "照片视频反馈"]
    ]
  }
];

const services = [
  {
    title: "宠物洗护美容",
    label: "Grooming",
    image: serviceWash,
    copy: "温和清洁、面部擦洗、吹干梳顺、局部修剪和造型沟通，适合日常清洁与出门前整理。",
    tags: ["低敏香波", "脸部护理", "造型沟通"],
    wide: true
  },
  {
    title: "精细毛发护理",
    label: "Coat Care",
    image: serviceFur,
    copy: "针对长毛、掉毛、毛结和毛躁问题，增加分层梳理、护毛浴和吹干蓬松管理。",
    tags: ["去浮毛", "亮毛护理", "毛结处理"],
    wide: true
  },
  {
    title: "驱虫除菌",
    label: "Hygiene",
    image: serviceDeworm,
    copy: "外部护理、工具消毒、皮毛异味管理和生活用品清洁建议，帮助维持日常卫生。",
    tags: ["外部护理", "除味除菌"]
  },
  {
    title: "宠物寄养托管",
    label: "Boarding",
    image: serviceBoarding,
    copy: "短时托管、日间陪护、独立休息区和定时反馈，适合出差、旅行或临时照看。",
    tags: ["分区休息", "视频反馈"]
  },
  {
    title: "基础健康护理",
    label: "Daily Care",
    image: serviceHealth,
    copy: "耳眼清洁、指甲修剪、脚底毛处理、牙齿清洁提醒和洗后状态复查。",
    tags: ["耳眼清洁", "指甲修剪"]
  }
];

const careSteps = [
  ["入店状态评估", "记录体型、毛量、皮肤敏感、毛结、指甲和耳道情况，确认当日项目。"],
  ["分段低压洗护", "按宠物接受度安排安抚、休息和吹干顺序，减少急促吹风与强制动作。"],
  ["工具一客一消", "梳具、剪刀、台面和浴缸按项目后清洁消毒，降低交叉污染和异味残留。"],
  ["洗后养护建议", "交付毛发状态、梳毛频率、下次洗护周期和居家护理注意事项。"]
];

const environments = [
  [heroReception, "接待等候区", "弧形前台、产品陈列、柔软等候座椅，第一眼就传达干净与亲和。"],
  [heroGrooming, "洗护操作区", "独立浴缸、分区收纳和柔和照明，让护理过程更透明。"],
  [heroBoarding, "寄养托管区", "独立休息套间与安静活动区，兼顾陪伴、卫生和安全感。"]
];

const team = [
  ["林予安", "主理洗护师", "擅长敏感犬洗护、低压吹干和家用梳毛方案，服务前会先确认宠物情绪触发点。", ["敏感犬安抚", "低敏洗护"]],
  ["周昕", "造型美容师", "专注小型犬精修、脸型线条和日常好打理造型，风格自然清爽。", ["小型犬精修", "脸型设计"]],
  ["陈沐", "寄养护理师", "负责寄养托管、喂食记录、环境巡看和日常反馈，熟悉猫咪与小型犬分区照护。", ["寄养托管", "日常反馈"]]
];

const reviews = [
  ["林女士", "柯基主人", "我家狗狗很怕吹风，这次技师一直安抚，还分段休息。回家毛很蓬松，也没有以前洗完就躲起来的情况。"],
  ["周先生", "英短主人", "猫咪洗澡前会先检查皮肤和耳朵，结束后也提醒我耳垢比较多，细节比之前去过的店好很多。"],
  ["陈女士", "比熊主人", "造型沟通很耐心，没有剪得太夸张，脸型干净可爱。技师还教我怎么在家梳毛，后续打理轻松很多。"]
];

const prices = [
  ["日常清洁", "基础洗护", "适合日常清洁、轻度异味和基础梳理。", "98", "元起", ["温和清洁与吹干梳顺", "耳眼清洁、指甲修剪", "小型宠基础洗护起步价"]],
  ["推荐套餐", "深层护理", "适合换季掉毛、毛结、毛躁和皮肤敏感期。", "168", "元起", ["增加去浮毛与分层梳理", "护毛浴与皮毛状态复查", "洗后居家护理建议"], true],
  ["美容造型", "精修造型", "适合小型犬脸型、脚型、尾部和身体线条整理。", "258", "元起", ["洗前造型沟通", "局部精修与线条调整", "交付照片和下次周期"]],
  ["寄养托管", "安心托管", "适合短时照看、日间陪护和出差旅行寄养。", "88", "元起/天", ["分区休息与定时巡看", "喂食饮水记录", "照片视频反馈"]]
];

function imageUrl(image) {
  return image.src ?? image;
}

function hrefFor(target) {
  return target.startsWith("tel:") ? target : `#${target}`;
}

function Header() {
  return (
    <header className="site-header">
      <nav className="nav" aria-label="主导航">
        <a className="brand" href="#top" aria-label="萌爪洗护馆首页">
          <span className="brand-mark" aria-hidden="true">
            <span />
          </span>
          <span className="brand-name">
            <strong>萌爪洗护馆</strong>
            <small>Pet Care Salon</small>
          </span>
        </a>
        <div className="nav-links">
          {navItems.map(([label, id]) => (
            <a href={`#${id}`} key={id}>
              {label}
            </a>
          ))}
        </div>
        <a className="nav-cta" href="#booking">
          在线预约
        </a>
      </nav>
    </header>
  );
}

function Hero() {
  const [active, setActive] = useState(0);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setActive((current) => (current + 1) % slides.length);
    }, 5200);
    return () => window.clearInterval(timer);
  }, []);

  const slide = slides[active];

  return (
    <section className="hero" id="top" aria-label="萌爪洗护馆店内环境轮播">
      {slides.map((item, index) => (
        <article
          className={`hero-slide ${index === active ? "is-active" : ""}`}
          key={item.title}
          style={{
            backgroundImage: `linear-gradient(90deg, rgba(47, 36, 30, .82), rgba(47, 36, 30, .5), rgba(47, 36, 30, .16)), url(${imageUrl(item.image)})`
          }}
        >
          <div className="hero-content">
            <p className="eyebrow">{item.eyebrow}</p>
            <h1>{item.title}</h1>
            <p className="hero-copy">{item.copy}</p>
            <div className="hero-actions">
              <a className="button primary" href={hrefFor(item.primary[1])}>
                {item.primary[0]} <span aria-hidden="true">›</span>
              </a>
              <a className="button soft-button" href={hrefFor(item.secondary[1])}>
                {item.secondary[0]}
              </a>
            </div>
            <div className="hero-metrics" aria-label="门店服务亮点">
              {item.stats.map(([value, label]) => (
                <div className="metric" key={`${value}-${label}`}>
                  <strong>{value}</strong>
                  <span>{label}</span>
                </div>
              ))}
            </div>
          </div>
        </article>
      ))}
      <button className="slide-btn prev" type="button" aria-label="上一张轮播图" onClick={() => setActive((active + slides.length - 1) % slides.length)}>
        ‹
      </button>
      <button className="slide-btn next" type="button" aria-label="下一张轮播图" onClick={() => setActive((active + 1) % slides.length)}>
        ›
      </button>
      <div className="slide-caption">{slide.caption}</div>
      <div className="hero-dots" aria-label="轮播分页">
        {slides.map((item, index) => (
          <button
            className={`hero-dot ${index === active ? "is-active" : ""}`}
            type="button"
            aria-label={`切换到${item.caption.split(" · ")[0]}`}
            key={item.caption}
            onClick={() => setActive(index)}
          />
        ))}
      </div>
    </section>
  );
}

function SectionHead({ kicker, title, children }) {
  return (
    <div className="section-head">
      <div>
        <p className="section-kicker">{kicker}</p>
        <h2>{title}</h2>
      </div>
      <p>{children}</p>
    </div>
  );
}

function About() {
  return (
    <section className="section alt" id="about">
      <div className="section-inner intro-grid">
        <div className="intro-media">
          <img src={imageUrl(heroReception)} alt="萌爪洗护馆前台与等候区" />
          <div className="intro-badge">
            <strong>年轻化门店</strong>
            <span>温柔治愈、亲民专业、干净清爽</span>
          </div>
        </div>
        <div className="intro-copy">
          <p className="section-kicker">Brand Story</p>
          <h2>把宠物洗护做成一件轻松、透明、值得信任的事</h2>
          <p>
            面向城市养宠家庭，主打精细洗护、美容造型、皮毛养护、寄养托管与基础健康护理。空间使用暖米色、浅奶茶色与淡柔粉，减少传统宠物店的嘈杂感。
          </p>
          <ul className="intro-list">
            {[
              ["先评估再护理", "洗前确认皮肤、毛结、耳道、指甲和情绪状态。"],
              ["过程可沟通", "关键节点同步主人，造型风格和护理重点提前确认。"],
              ["产品更温和", "按毛发和皮肤状态选择低敏、保湿或亮毛方案。"],
              ["环境分区管理", "洗护、等待、寄养和消毒区域清晰分开。"]
            ].map(([title, copy]) => (
              <li key={title}>
                <strong>{title}</strong>
                <span>{copy}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

function Services() {
  return (
    <section className="section soft" id="services">
      <div className="section-inner">
        <SectionHead kicker="Services" title="宠物洗护美容项目">
          不同项目对应不同护理重点，让主人一眼了解适合自家宠物的清洁、养护、托管和日常护理方案。
        </SectionHead>
        <div className="service-grid">
          {services.map((service) => (
            <article className={`service-card ${service.wide ? "wide" : ""}`} key={service.title}>
              <img src={imageUrl(service.image)} alt={`${service.title}服务`} />
              <div className="service-body">
                <span className="service-label">{service.label}</span>
                <h3>{service.title}</h3>
                <p>{service.copy}</p>
                <div className="tag-list">
                  {service.tags.map((tag) => (
                    <span className="tag" key={tag}>
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function CareDetails() {
  return (
    <section className="section alt">
      <div className="section-inner">
        <SectionHead kicker="Care Details" title="护理流程更细一点，宠物就更安心一点">
          从洗前评估到交付建议，流程设计围绕宠物情绪、皮毛状态和主人可感知的结果展开。
        </SectionHead>
        <div className="care-strip">
          {careSteps.map(([title, copy], index) => (
            <article className="care-item" key={title}>
              <div className="care-icon" aria-hidden="true">
                {String(index + 1).padStart(2, "0")}
              </div>
              <h3>{title}</h3>
              <p>{copy}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function Environment() {
  return (
    <section className="section soft" id="environment">
      <div className="section-inner">
        <SectionHead kicker="Environment" title="门店环境展示">
          接待、洗护和寄养区域分区清晰，整体空间明亮柔和，让宠物护理更有秩序，也让主人更安心。
        </SectionHead>
        <div className="gallery-grid">
          {environments.map(([image, title, copy], index) => (
            <article className={`environment-card ${index === 0 ? "large" : ""}`} key={title}>
              <img src={imageUrl(image)} alt={`萌爪洗护馆${title}环境`} />
              <div className="environment-info">
                <h3>{title}</h3>
                <p>{copy}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function Team() {
  return (
    <section className="section alt" id="team">
      <div className="section-inner">
        <SectionHead kicker="Team" title="技师团队介绍">
          用稳定手法和耐心沟通照顾不同性格的宠物，把好看建立在舒适和安全之上。
        </SectionHead>
        <div className="team-grid">
          {team.map(([name, role, copy, skills]) => (
            <article className="team-card" key={name}>
              <div className="team-top">
                <div className="team-avatar">{name.slice(0, 1)}</div>
                <div>
                  <h3>{name}</h3>
                  <span>{role}</span>
                </div>
              </div>
              <p>{copy}</p>
              <div className="team-skills">
                {skills.map((skill) => (
                  <span key={skill}>{skill}</span>
                ))}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function Reviews() {
  return (
    <section className="section soft" id="reviews">
      <div className="section-inner">
        <SectionHead kicker="Reviews" title="顾客真实评价">
          评价重点来自门店服务中最容易被主人感知的地方：宠物是否放松、过程是否透明、回家后状态是否稳定。
        </SectionHead>
        <div className="review-grid">
          {reviews.map(([name, pet, copy]) => (
            <article className="review-card" key={name}>
              <div className="stars" aria-label="五星评价">
                ★★★★★
              </div>
              <p>{copy}</p>
              <div className="reviewer">
                <span className="reviewer-mark">{name.slice(0, 1)}</span>
                <div>
                  <strong>{name}</strong>
                  <span>{pet}</span>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function Prices() {
  return (
    <section className="section alt" id="prices">
      <div className="section-inner">
        <SectionHead kicker="Pricing" title="套餐价格展示">
          价格会根据宠物体型、毛量、毛结程度和造型复杂度调整，到店检查后再确认最终方案。
        </SectionHead>
        <div className="price-grid">
          {prices.map(([label, title, copy, value, unit, items, featured]) => (
            <article className={`price-card ${featured ? "featured" : ""}`} key={title}>
              <span className="price-label">{label}</span>
              <h3>{title}</h3>
              <p>{copy}</p>
              <div className="price">
                <strong>{value}</strong>
                <span>{unit}</span>
              </div>
              <ul className="check-list">
                {items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function Booking() {
  const minDate = useMemo(() => new Date().toISOString().split("T")[0], []);
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(event) {
    event.preventDefault();
    setSubmitted(true);
    event.currentTarget.reset();
  }

  return (
    <section className="section soft" id="booking">
      <div className="section-inner booking">
        <aside className="contact-panel">
          <p className="section-kicker">Booking</p>
          <h2>在线预约与联系方式</h2>
          <p>提交预约后，门店会尽快联系确认档期、宠物状态和项目需求。急单建议直接电话咨询，方便确认当天空位。</p>
          <ul className="contact-list">
            <li>
              <strong>联系电话</strong>
              <span>138-0000-0000</span>
            </li>
            <li>
              <strong>营业时间</strong>
              <span>周一至周日 10:00 - 21:00</span>
            </li>
            <li>
              <strong>门店地址</strong>
              <span>上海市静安区萌爪路 88 号 1F</span>
            </li>
            <li>
              <strong>到店建议</strong>
              <span>初次到店请预留 10 分钟做洗前状态评估。</span>
            </li>
          </ul>
        </aside>

        <form className="booking-form" onSubmit={handleSubmit}>
          {submitted && <div className="success-message">已收到预约信息，我们会尽快联系你确认档期。</div>}
          <div className="field">
            <label htmlFor="name">主人姓名</label>
            <input id="name" name="name" type="text" placeholder="例如：王女士" autoComplete="name" />
          </div>
          <div className="field">
            <label htmlFor="phone">联系电话</label>
            <input id="phone" name="phone" type="tel" placeholder="例如：13800000000" autoComplete="tel" />
          </div>
          <div className="field">
            <label htmlFor="pet">宠物类型</label>
            <select id="pet" name="pet" defaultValue="">
              <option value="">请选择</option>
              <option>猫咪</option>
              <option>小型犬</option>
              <option>中型犬</option>
              <option>大型犬</option>
            </select>
          </div>
          <div className="field">
            <label htmlFor="service">预约项目</label>
            <select id="service" name="service" defaultValue="">
              <option value="">请选择</option>
              {services.map((service) => (
                <option key={service.title}>{service.title}</option>
              ))}
            </select>
          </div>
          <div className="field">
            <label htmlFor="date">期望日期</label>
            <input id="date" name="date" type="date" min={minDate} />
          </div>
          <div className="field">
            <label htmlFor="time">期望时段</label>
            <select id="time" name="time" defaultValue="">
              <option value="">请选择</option>
              <option>上午 10:00 - 12:00</option>
              <option>下午 13:00 - 17:00</option>
              <option>晚上 18:00 - 21:00</option>
            </select>
          </div>
          <div className="field full">
            <label htmlFor="message">宠物情况备注</label>
            <textarea id="message" name="message" placeholder="例如：容易紧张、皮肤敏感、毛结较多、需要寄养几天等" />
          </div>
          <div className="form-actions">
            <button className="button primary" type="submit">
              提交预约 <span aria-hidden="true">›</span>
            </button>
            <p className="form-note">提交后门店会在营业时间内联系确认宠物情况、项目内容和可预约档期。</p>
          </div>
        </form>
      </div>
    </section>
  );
}

export default function Home() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <About />
        <Services />
        <CareDetails />
        <Environment />
        <Team />
        <Reviews />
        <Prices />
        <Booking />
      </main>
      <footer className="site-footer">
        <div className="footer-inner">
          <p>© 2026 萌爪洗护馆。宠物洗护、美容造型、养护托管与基础护理。</p>
          <a href="#top">回到顶部</a>
        </div>
      </footer>
    </>
  );
}
