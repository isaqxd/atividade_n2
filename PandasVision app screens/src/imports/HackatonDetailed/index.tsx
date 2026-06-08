import svgPaths from "./svg-hzepceniv9";
import imgInterfaceIllustrations2 from "./d980fbb12f64be5f408b59bc0bc7194d2238fd8e.png";
import imgImage8 from "./89ab6969b4d1e8202e75a9a0e426448b365e9c2a.png";
import { imgInterfaceIllustrations1 } from "./svg-t5mpq";

function SpaceForScroll() {
  return (
    <div className="absolute inset-[97.66%_7.47%_-9.98%_5.6%]" data-name="Space_for_scroll">
      <div className="absolute inset-[2.78%_0_-2.78%_0] rounded-[4px]" data-name="↳ ☁️ Elevation" />
    </div>
  );
}

function Button({ className }: { className?: string }) {
  return (
    <div className={className || "absolute inset-[97.66%_7.47%_-2.09%_5.6%]"} data-name="Button">
      <div className="absolute inset-[2.78%_0_-2.78%_0] rounded-[4px]" data-name="↳ ☁️ Elevation" />
      <div className="absolute bg-[#0e38ca] inset-[2.78%_0_-2.78%_0] rounded-[15px]" data-name="↳ 🎨 Color l Container" />
      <div className="absolute inset-[-36.11%_0_-2.78%_0]" data-name="↳ 📏Guide/icon" />
      <div className="absolute inset-[2.78%_0_-2.78%_0] rounded-[4px]" data-name="↳ 💡States" />
      <p className="[word-break:break-word] absolute font-['Poppins:SemiBold','Noto_Sans:SemiBold',sans-serif] leading-[16px] left-[89px] text-[14px] text-white top-[calc(50%-7px)] tracking-[1.25px] whitespace-nowrap" style={{ fontVariationSettings: '"CTGR" 0, "wdth" 100, "wght" 600' }}>
        Cоздать команду
      </p>
    </div>
  );
}

function Group5() {
  return (
    <div className="absolute contents left-[41px] top-[735px]">
      <p className="[word-break:break-word] absolute font-['Inter:Semi_Bold',sans-serif] font-semibold leading-[normal] left-[53px] not-italic text-[#0d38ce] text-[10px] top-[735px] tracking-[0.1px] whitespace-nowrap">Дизайнер</p>
      <div className="absolute left-[41px] size-[4px] top-[740px]">
        <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 4 4">
          <circle cx="2" cy="2" fill="var(--fill-0, #0D38CE)" id="Ellipse 7" r="2" />
        </svg>
      </div>
    </div>
  );
}

function Group6() {
  return (
    <div className="absolute contents left-[117px] top-[735px]">
      <p className="[word-break:break-word] absolute font-['Inter:Semi_Bold',sans-serif] font-semibold leading-[normal] left-[129px] not-italic text-[#0d38ce] text-[10px] top-[735px] tracking-[0.1px] whitespace-nowrap">Python - разработчик</p>
      <div className="absolute left-[117px] size-[4px] top-[740px]">
        <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 4 4">
          <circle cx="2" cy="2" fill="var(--fill-0, #0D38CE)" id="Ellipse 7" r="2" />
        </svg>
      </div>
    </div>
  );
}

function InfoTags() {
  return (
    <div className="absolute contents left-[41px] top-[735px]" data-name="info_tags">
      <Group5 />
      <Group6 />
    </div>
  );
}

function Image() {
  return (
    <div className="absolute contents inset-[0_79.86%_0_0]" data-name="Image">
      <div className="absolute inset-[-24.14%_68.4%_-37.5%_-11.81%] mask-alpha mask-intersect mask-no-clip mask-no-repeat mask-position-[34px_14px] mask-size-[58px_58px]" style={{ maskImage: `url("${imgInterfaceIllustrations1}")` }} data-name="interface-illustrations 1">
        <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgInterfaceIllustrations2} />
      </div>
    </div>
  );
}

function Content() {
  return (
    <div className="absolute contents inset-[0_50.35%_0_0]" data-name="Content">
      <p className="[word-break:break-word] absolute font-['Inter:Semi_Bold',sans-serif] font-semibold inset-[17.24%_56.25%_48.28%_24.31%] leading-[1.45] not-italic text-[14px] text-black text-left">ITAM - 1</p>
      <p className="[word-break:break-word] absolute font-['Inter:Regular',sans-serif] font-normal inset-[55.17%_50.35%_18.97%_24.31%] leading-[normal] not-italic text-[12px] text-[rgba(0,0,0,0.6)] text-left tracking-[0.12px]">3 человека</p>
      <Image />
    </div>
  );
}

function Ask() {
  return (
    <div className="absolute contents inset-[36.21%_0_25.86%_74.65%]" data-name="ask">
      <div className="absolute border border-[#0d38ce] border-solid inset-[36.21%_0_25.86%_74.65%] rounded-[8px]" />
      <p className="[word-break:break-word] absolute font-['Inter:Semi_Bold',sans-serif] font-semibold inset-[44.83%_6.25%_34.48%_80.9%] leading-[normal] not-italic text-[#0d38ce] text-[10px] text-left tracking-[0.1px] whitespace-nowrap">Запрос</p>
    </div>
  );
}

function Team({ className }: { className?: string }) {
  return (
    <a className={className || "absolute block cursor-pointer h-[58px] left-[41px] top-[659px] w-[288px]"} data-name="team">
      <Content />
      <Ask />
    </a>
  );
}

function Logo() {
  return (
    <div className="absolute left-[312px] size-[24px] top-[601px]" data-name="logo">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 24 24">
        <g id="logo">
          <circle cx="12" cy="12" fill="var(--fill-0, #E4EAFF)" id="Ellipse 3" r="12" />
          <g clipPath="url(#clip0_1_457)" id="Team">
            <path clipRule="evenodd" d={svgPaths.pd33d600} fill="var(--fill-0, #0E38CA)" fillOpacity="0.65" fillRule="evenodd" id="Vector" />
            <g id="Group 103">
              <path d={svgPaths.p123efd00} fill="var(--fill-0, #0E38CA)" id="Vector_2" />
              <path d={svgPaths.p24d7ba00} fill="var(--fill-0, #0E38CA)" id="Vector_3" />
            </g>
          </g>
        </g>
        <defs>
          <clipPath id="clip0_1_457">
            <rect fill="white" height="10" transform="translate(7 7)" width="10" />
          </clipPath>
        </defs>
      </svg>
    </div>
  );
}

function CardTeamNeedPeople() {
  return (
    <div className="absolute contents left-[24px] top-[587px]" data-name="card_team_need_people">
      <div className="absolute bg-white h-[181px] left-[25px] rounded-[12px] top-[587px] w-[327px]" data-name="background" />
      <InfoTags />
      <Team />
      <div className="absolute h-0 left-[24px] top-[641px] w-[327px]">
        <div className="absolute inset-[-0.5px_0_0_0]">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 327 0.5">
            <line id="Line 5" stroke="var(--stroke-0, #B8C8FF)" strokeWidth="0.5" x2="327" y1="0.25" y2="0.25" />
          </svg>
        </div>
      </div>
      <Logo />
      <p className="[word-break:break-word] absolute font-['Inter:Semi_Bold',sans-serif] font-semibold leading-[normal] left-[49px] not-italic text-[#0d38ce] text-[14px] top-[604px] tracking-[0.7px] whitespace-nowrap">Команды с набором</p>
    </div>
  );
}

function Content1() {
  return (
    <div className="[word-break:break-word] absolute contents left-[48px] not-italic top-[461px]" data-name="Content">
      <p className="absolute font-['Inter:Regular',sans-serif] font-normal leading-[normal] left-[48px] text-[12px] text-[rgba(0,0,0,0.6)] top-[490px] tracking-[0.12px] w-[279px]">Lorem ipsum dolor sit amet, consectetur adipiscing elit. Odio amet feugiat ut integer tincidunt sed. Fusce vulputate sed commodo, sed lorem. Mi semper orci, semper vestibulum.</p>
      <p className="absolute font-['Inter:Semi_Bold',sans-serif] font-semibold leading-[1.45] left-[48px] text-[14px] text-black top-[461px] w-[217px]">Мобильная разработка</p>
    </div>
  );
}

function Logo1() {
  return (
    <div className="absolute left-[309px] size-[24px] top-[408px]" data-name="Logo">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 24 24">
        <g id="logo">
          <circle cx="12" cy="12" fill="var(--fill-0, #E4EAFF)" id="Ellipse 3" r="12" />
          <path d={svgPaths.p8da2b00} fill="var(--fill-0, #0D38CE)" id="Vector" />
        </g>
      </svg>
    </div>
  );
}

function CardTracks() {
  return (
    <div className="absolute contents left-[21px] top-[394px]" data-name="card_tracks">
      <div className="absolute bg-white h-[175px] left-[22px] rounded-[12px] top-[394px] w-[327px]" data-name="Background" />
      <Content1 />
      <div className="absolute h-0 left-[21px] top-[448px] w-[327px]">
        <div className="absolute inset-[-0.5px_0_0_0]">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 327 0.5">
            <line id="Line 5" stroke="var(--stroke-0, #B8C8FF)" strokeWidth="0.5" x2="327" y1="0.25" y2="0.25" />
          </svg>
        </div>
      </div>
      <Logo1 />
      <p className="[word-break:break-word] absolute font-['Inter:Semi_Bold',sans-serif] font-semibold leading-[normal] left-[46px] not-italic text-[#0d38ce] text-[14px] top-[411px] tracking-[0.7px] whitespace-nowrap">Треки</p>
    </div>
  );
}

function Group4() {
  return (
    <div className="absolute contents inset-[42.3%_68.8%_56.22%_12.8%]">
      <p className="[word-break:break-word] absolute font-['Inter:Semi_Bold',sans-serif] font-semibold inset-[42.3%_68.8%_56.22%_16%] leading-[normal] not-italic text-[#0d38ce] text-[10px] tracking-[0.1px] whitespace-nowrap">Есть отбор</p>
      <div className="absolute inset-[42.92%_86.13%_56.59%_12.8%]">
        <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 4 4">
          <circle cx="2" cy="2" fill="var(--fill-0, #0D38CE)" id="Ellipse 7" r="2" />
        </svg>
      </div>
    </div>
  );
}

function Group3() {
  return (
    <div className="absolute contents inset-[42.3%_30.93%_56.22%_36.27%]">
      <div className="absolute inset-[42.92%_62.67%_56.59%_36.27%]">
        <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 4 4">
          <circle cx="2" cy="2" fill="var(--fill-0, #0D38CE)" id="Ellipse 7" r="2" />
        </svg>
      </div>
      <p className="[word-break:break-word] absolute font-['Inter:Semi_Bold',sans-serif] font-semibold inset-[42.3%_30.93%_56.22%_39.47%] leading-[normal] not-italic text-[#0d38ce] text-[10px] tracking-[0.1px] whitespace-nowrap">Регистрация до 21.09</p>
    </div>
  );
}

function InfoTegs() {
  return (
    <div className="absolute contents inset-[42.3%_30.93%_56.22%_12.8%]" data-name="info tegs">
      <Group4 />
      <Group3 />
    </div>
  );
}

function Site() {
  return (
    <div className="absolute contents inset-[23.34%_12.27%_73.95%_72.53%]" data-name="Site">
      <div className="absolute border border-[#0d38ce] border-solid inset-[23.34%_12.27%_73.95%_72.53%] rounded-[8px]" />
      <p className="[word-break:break-word] absolute font-['Inter:Semi_Bold',sans-serif] font-semibold inset-[23.95%_16.53%_74.57%_76.8%] leading-[normal] not-italic text-[#0d38ce] text-[10px] tracking-[0.1px] whitespace-nowrap">Сайт</p>
    </div>
  );
}

function Group2() {
  return (
    <div className="absolute contents inset-[29%_69.07%_68.29%_12.27%]">
      <div className="absolute bg-[#e4eaff] inset-[29%_69.07%_68.29%_12.27%] rounded-[8px]" />
      <p className="[word-break:break-word] absolute font-['Inter:Semi_Bold',sans-serif] font-semibold inset-[29.62%_73.33%_68.9%_16.53%] leading-[normal] not-italic text-[#0d38ce] text-[10px] tracking-[0.1px] whitespace-nowrap">Дизайн</p>
    </div>
  );
}

function Group() {
  return (
    <div className="absolute contents inset-[29%_40.27%_68.29%_33.87%]">
      <div className="absolute bg-[#e4eaff] inset-[29%_40.27%_68.29%_33.87%] rounded-[8px]" />
      <p className="[word-break:break-word] absolute font-['Inter:Semi_Bold',sans-serif] font-semibold inset-[29.62%_44.53%_68.9%_38.13%] leading-[normal] not-italic text-[#0d38ce] text-[10px] tracking-[0.1px] whitespace-nowrap">Data Science</p>
    </div>
  );
}

function Group1() {
  return (
    <div className="absolute contents inset-[29%_25.07%_68.29%_62.67%]">
      <div className="absolute bg-[#e4eaff] inset-[29%_25.07%_68.29%_62.67%] rounded-[8px]" />
      <p className="[word-break:break-word] absolute font-['Inter:Semi_Bold',sans-serif] font-semibold inset-[29.62%_29.33%_68.9%_66.93%] leading-[normal] not-italic text-[#0d38ce] text-[10px] tracking-[0.1px] whitespace-nowrap">AR</p>
    </div>
  );
}

function Skills() {
  return (
    <div className="absolute contents inset-[29%_25.07%_68.29%_12.27%]" data-name="Skills">
      <Group2 />
      <Group />
      <Group1 />
    </div>
  );
}

function Logo2() {
  return (
    <div className="absolute left-[313px] size-[24px] top-[128px]" data-name="logo">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 24 24">
        <g id="logo">
          <circle cx="12" cy="12" fill="var(--fill-0, #E4EAFF)" id="Ellipse 3" r="12" />
          <path d={svgPaths.p8da2b00} fill="var(--fill-0, #0D38CE)" id="Vector" />
        </g>
      </svg>
    </div>
  );
}

function RichCardDetailed() {
  return (
    <div className="absolute contents left-[24px] top-[114px]" data-name="rich_card_detailed">
      <div className="absolute bg-white h-[262px] left-[24px] rounded-[12px] top-[114px] w-[327px]" data-name="background" />
      <InfoTegs />
      <p className="[word-break:break-word] absolute font-['Inter:Semi_Bold',sans-serif] font-semibold inset-[22.66%_65.33%_74.51%_12.8%] leading-[1.45] not-italic text-[16px] text-black whitespace-nowrap">More Tech</p>
      <p className="[word-break:break-word] absolute font-['Inter:Regular',sans-serif] font-normal inset-[25.74%_60.8%_72.41%_12.8%] leading-[normal] not-italic text-[12px] text-[rgba(0,0,0,0.6)] tracking-[0.12px] whitespace-nowrap">20 октября 2021</p>
      <p className="[word-break:break-word] absolute font-['Inter:Regular',sans-serif] font-normal inset-[33.31%_12.8%_59.3%_12.8%] leading-[normal] not-italic text-[12px] text-[rgba(0,0,0,0.6)] tracking-[0.12px]">Lorem ipsum dolor sit amet, consectetur adipiscing elit. Odio amet feugiat ut integer tincidunt sed. Fusce vulputate sed commodo, sed lorem. Mi semper orci, semper vestibulum.</p>
      <Site />
      <Skills />
      <div className="absolute h-0 left-[25px] top-[168px] w-[327px]">
        <div className="absolute inset-[-0.5px_0_0_0]">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 327 0.5">
            <line id="Line 5" stroke="var(--stroke-0, #B8C8FF)" strokeWidth="0.5" x2="327" y1="0.25" y2="0.25" />
          </svg>
        </div>
      </div>
      <Logo2 />
      <p className="[word-break:break-word] absolute font-['Inter:Semi_Bold',sans-serif] font-semibold leading-[normal] left-[50px] not-italic text-[#0d38ce] text-[14px] top-[131px] tracking-[0.7px] whitespace-nowrap">Хакатон</p>
    </div>
  );
}

function Logo3() {
  return (
    <div className="absolute contents left-[34px] top-[52px]" data-name="Logo">
      <div className="absolute h-[17.598px] left-[34px] top-[52px] w-[19.577px]" data-name="it">
        <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 19.5771 17.598">
          <g id="it">
            <path d={svgPaths.p1005b100} fill="var(--fill-0, white)" />
            <path d={svgPaths.p1120f180} fill="var(--fill-0, white)" />
          </g>
        </svg>
      </div>
      <div className="absolute h-[17.563px] left-[73.4px] top-[52.04px] w-[23.288px]" data-name="m">
        <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 23.2883 17.5628">
          <path d={svgPaths.p2c86dd00} fill="var(--fill-0, white)" id="m" />
        </svg>
      </div>
      <div className="absolute h-[12.177px] left-[54.04px] top-[57.42px] w-[16.298px]" data-name="л">
        <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16.2983 12.1769">
          <path d={svgPaths.p1bbed000} fill="var(--fill-0, #00B6FF)" id="Ð»" />
        </svg>
      </div>
      <div className="absolute bg-white h-[17.563px] left-[95.41px] top-[52.04px] w-[246.593px]" />
      <p className="[word-break:break-word] absolute font-['Ubuntu:Bold',sans-serif] h-[13px] leading-[0.84] left-[229px] not-italic text-[14.449px] text-black top-[55px] w-[10px]">#</p>
      <p className="[word-break:break-word] absolute font-['Ubuntu:Bold',sans-serif] h-[13px] leading-[0.73] left-[241px] not-italic text-[14.449px] text-black top-[54px] w-[58px]">хакатон</p>
    </div>
  );
}

function Appbar() {
  return (
    <div className="absolute bg-white h-[96px] left-0 overflow-clip top-0 w-[375px]" data-name="Appbar">
      <div className="absolute h-[303px] left-[-33px] top-[-12px] w-[441px]" data-name="image 8">
        <img alt="" className="absolute inset-0 max-w-none object-bottom pointer-events-none size-full" src={imgImage8} />
      </div>
      <Logo3 />
    </div>
  );
}

export default function HackatonDetailed() {
  return (
    <div className="bg-[#e4eaff] relative size-full" data-name="Hackaton_detailed">
      <SpaceForScroll />
      <Button />
      <CardTeamNeedPeople />
      <CardTracks />
      <RichCardDetailed />
      <div className="absolute h-[56px] left-0 top-[756px] w-[375px]" data-name="2. Bottom /C. FAB center cut">
        <div className="absolute inset-[-20.54%_-3.87%_-33.04%_-3.87%]">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 404 86">
            <g filter="url(#filter0_ddd_1_403)" id="Background">
              <path d={svgPaths.p243d3b00} fill="var(--fill-0, #121212)" />
              <path d={svgPaths.p243d3b00} fill="var(--fill-1, white)" />
              <path d={svgPaths.p309d7900} fill="var(--stroke-0, #0D38CE)" fillOpacity="0.15" />
            </g>
            <defs>
              <filter colorInterpolationFilters="sRGB" filterUnits="userSpaceOnUse" height="86" id="filter0_ddd_1_403" width="404" x="0" y="0">
                <feFlood floodOpacity="0" result="BackgroundImageFix" />
                <feColorMatrix in="SourceAlpha" result="hardAlpha" type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0" />
                <feOffset dy="5" />
                <feGaussianBlur stdDeviation="2.5" />
                <feColorMatrix type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0.2 0" />
                <feBlend in2="BackgroundImageFix" mode="normal" result="effect1_dropShadow_1_403" />
                <feColorMatrix in="SourceAlpha" result="hardAlpha" type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0" />
                <feOffset dy="3" />
                <feGaussianBlur stdDeviation="7" />
                <feColorMatrix type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0.12 0" />
                <feBlend in2="effect1_dropShadow_1_403" mode="normal" result="effect2_dropShadow_1_403" />
                <feColorMatrix in="SourceAlpha" result="hardAlpha" type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0" />
                <feOffset dy="8" />
                <feGaussianBlur stdDeviation="5" />
                <feColorMatrix type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0.14 0" />
                <feBlend in2="effect2_dropShadow_1_403" mode="normal" result="effect3_dropShadow_1_403" />
                <feBlend in="SourceGraphic" in2="effect3_dropShadow_1_403" mode="normal" result="shape" />
              </filter>
            </defs>
          </svg>
        </div>
        <div className="absolute inset-[14.29%_44.18%_13.14%_44.53%]" data-name="Button">
          <div className="-translate-x-1/2 -translate-y-1/2 absolute bg-[#0d38ce] left-1/2 rounded-[28px] shadow-[0px_2.903px_3.629px_0px_rgba(0,0,0,0.14),0px_0.726px_7.257px_0px_rgba(0,0,0,0.12),0px_1.451px_2.903px_0px_rgba(0,0,0,0.2)] size-[40.64px] top-1/2" data-name="Background" />
        </div>
        <div className="absolute inset-[32.14%_18.35%_33.04%_77.6%]" data-name="Notifications">
          <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 15.1705 19.5">
            <path d={svgPaths.p1c212f80} fill="var(--fill-0, #0D38CE)" id="Notifications" />
          </svg>
        </div>
        <div className="absolute inset-[35.71%_77.33%_36.73%_17.87%]" data-name="Hackatons">
          <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 18 15.4286">
            <path d={svgPaths.p95d7400} fill="var(--fill-0, #0D38CE)" id="Hackatons" />
          </svg>
        </div>
        <a className="absolute block cursor-pointer inset-[37.5%_48.09%_37.5%_48.18%]" data-name="Profile">
          <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 14 14">
            <path d={svgPaths.p33aaaf00} fill="var(--fill-0, white)" id="Profile" />
          </svg>
        </a>
      </div>
      <Appbar />
    </div>
  );
}